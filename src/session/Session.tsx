import { useEffect, useMemo, useRef, useState } from 'react';
import { getLesson, getUnit, itemsUpTo, lessonOrder, type Item } from '../content';
import { coverage, essentialEntries, exampleFor, formatPercent, frequencyIfLoaded, knownWords, practiceCards, solidWords } from '../engine/essentials';
import { buildEssentials, buildLesson, buildReview, buildUnitTest, isGraded, shuffle, silenced, UNIT_TEST_PASS, type Step } from '../engine/exercises';
import { toneOf } from '../engine/pinyin';
import { sfx } from '../engine/sfx';
import { onSpeechProblem, stopSpeaking } from '../engine/speech';
import { dueCards } from '../engine/srs';
import { useT } from '../i18n/ui';
import {
  completeEssentials,
  completeLesson,
  completeReview,
  completeUnitTest,
  getState,
  type EssentialsOutcome,
  type LessonOutcome,
  type ReadingOutcome,
  type UnitTestOutcome,
  type ReviewOutcome,
} from '../state/store';
import { AudioButton, preloadAudio, usePlay } from '../ui/audio';
import { IconCheck, IconClose } from '../ui/icons';
import { Sheet } from '../ui/Sheet';
import { Word } from '../ui/Word';
import { Complete } from './Complete';
import { BuildStep } from './steps/BuildStep';
import { ChooseStep } from './steps/ChooseStep';
import { DialogueStep } from './steps/DialogueStep';
import { MatchStep } from './steps/MatchStep';
import { TypeStep } from './steps/TypeStep';
import { RolePlayStep } from './steps/RolePlayStep';
import { SpeakStep } from './steps/SpeakStep';
import { TeachStep } from './steps/TeachStep';
import { TipStep } from './steps/TipStep';
import { ToneStep } from './steps/ToneStep';
import { WriteStep } from './steps/WriteStep';
import type { AnswerExtra, Result } from './types';

export type SessionSource =
  | { type: 'lesson'; lessonId: string }
  | { type: 'review' }
  | { type: 'test'; unitId: string }
  /** Learn these Essentials words (item ids). */
  | { type: 'essentials'; words: string[] }
  /** Review the known Essentials words and their sentences. */
  | { type: 'essentials-review' };

export type SessionOutcome =
  | { type: 'lesson'; lessonId: string; accuracy: number; outcome: LessonOutcome }
  /** `coverage`: the share of speech known well, before and after; null when it did not grow or could not be measured. */
  | { type: 'review'; accuracy: number; outcome: ReviewOutcome; coverage: { before: number; after: number } | null }
  | { type: 'reading'; readingId: string; accuracy: number; outcome: ReadingOutcome }
  | { type: 'test'; unitId: string; accuracy: number; outcome: UnitTestOutcome }
  /** `coverage` counts words seen (new words are not known well yet); null only if the frequency table never loaded. */
  | { type: 'essentials'; accuracy: number; outcome: EssentialsOutcome; coverage: { before: number; after: number } | null };

interface SessionProps {
  source: SessionSource;
  /** Leave the session. `historyId` asks the app to open that history card. */
  onExit: (historyId?: string) => void;
}

/** How many times a missed step comes back before we let it go. */
const MAX_RETRIES = 2;

function learnedItems(): Item[] {
  const s = getState();
  const done = lessonOrder.filter((id) => s.lessons[id]);
  const last = done[done.length - 1];
  return last ? itemsUpTo(last).filter((i) => s.cards[i.id]) : [];
}

/** Course items learned plus the Essentials words and sentences with a card: the pool for wrong options. */
function learnedWithEssentials(): Item[] {
  const { cards } = getState();
  const out = new Map(learnedItems().map((i) => [i.id, i]));
  for (const { word, example } of essentialEntries()) {
    if (cards[word.id]) out.set(word.id, word);
    if (cards[example.id]) out.set(example.id, example);
  }
  return [...out.values()];
}

function buildQueue(source: SessionSource): Step[] {
  const { settings, cards } = getState();
  const opts = { speaking: settings.speaking, writing: settings.writing };
  if (source.type === 'lesson') return buildLesson(getLesson(source.lessonId), opts);
  if (source.type === 'test') return buildUnitTest(getUnit(source.unitId), opts);
  if (source.type === 'essentials') return buildEssentials(source.words, cards, opts);
  if (source.type === 'essentials-review') return buildReview(practiceCards(essentialEntries(), cards), learnedWithEssentials(), opts);
  return buildReview(dueCards(cards, Date.now()), learnedItems(), opts);
}

function stepItem(step: Step): Item | null {
  return 'item' in step ? step.item : null;
}

/** Every Chinese text a step may say. */
function stepTexts(step: Step): string[] {
  if (step.kind === 'tip') return (step.tip.examples ?? []).map((ex) => ex.hanzi);
  if (step.kind === 'match') return step.items.map((i) => i.hanzi);
  if (step.kind === 'roleplay' || step.kind === 'dialogue') return step.lines.map((l) => l.item.hanzi);
  if (step.kind === 'build') return [step.item.hanzi, ...step.tiles];
  return step.kind === 'write' ? [step.char] : [step.item.hanzi];
}

export function Session({ source, onExit }: SessionProps) {
  const { t, l } = useT();
  const play = usePlay();
  const [queue, setQueue] = useState<Step[]>(() => buildQueue(source));
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<Result | null>(null);
  /** How the last answer came about, for the wording of the feedback. */
  const [how, setHow] = useState<AnswerExtra>({});
  const [quitting, setQuitting] = useState(false);
  const [finished, setFinished] = useState<SessionOutcome | null>(null);

  /** First-attempt result per original step, and per item for the review scheduler. */
  const firstTry = useRef(new Map<string, boolean>());
  const itemResult = useRef(new Map<string, boolean>());
  const retries = useRef(new Map<string, number>());

  const step = queue[index];
  const total = queue.length;
  const progress = total === 0 ? 1 : (index + (feedback ? 1 : 0)) / total;

  useEffect(() => () => stopSpeaking(), []);

  // The whole session's voice, up front: it plays at once and survives losing the connection.
  useEffect(() => preloadAudio(queue.flatMap(stepTexts)), []);

  const [soundProblem, setSoundProblem] = useState<null | 'short' | 'open' | 'dismissed'>(null);
  useEffect(() => onSpeechProblem(() => setSoundProblem((s) => s ?? 'short')), []);

  const finish = () => {
    const tries = [...firstTry.current.values()];
    const accuracy = tries.length === 0 ? 1 : tries.filter(Boolean).length / tries.length;
    sfx.complete();
    if (source.type === 'lesson') {
      setFinished({ type: 'lesson', lessonId: source.lessonId, accuracy, outcome: completeLesson(source.lessonId, accuracy) });
    } else if (source.type === 'test') {
      const unit = getUnit(source.unitId);
      setFinished({ type: 'test', unitId: unit.id, accuracy, outcome: completeUnitTest(unit.lessons, accuracy, UNIT_TEST_PASS) });
    } else if (source.type === 'essentials') {
      // The Essentials screen loaded the table before the session started.
      const freq = frequencyIfLoaded();
      const share = () => (freq ? coverage(knownWords(getState().cards), freq) : 0);
      const before = share();
      const examples = source.words.flatMap((id) => exampleFor(id) ?? []);
      const outcome = completeEssentials(source.words, examples, accuracy);
      setFinished({ type: 'essentials', accuracy, outcome, coverage: freq ? { before, after: share() } : null });
    } else {
      const results = [...itemResult.current].map(([id, correct]) => ({ id, correct }));
      // A review is where words become known well, so it shows that coverage growing.
      const freq = frequencyIfLoaded();
      const share = () => (freq ? coverage(solidWords(getState().cards), freq) : 0);
      const before = share();
      const outcome = completeReview(results);
      const after = share();
      // Shown only when the rounded number moves: «0 % → 0 %» is no reward.
      const grew = after > before && formatPercent(after, 'en') !== formatPercent(before, 'en');
      setFinished({ type: 'review', accuracy, outcome, coverage: freq && grew ? { before, after } : null });
    }
  };

  const advance = (nextQueue: Step[] = queue) => {
    setFeedback(null);
    if (index + 1 >= nextQueue.length) finish();
    else setIndex(index + 1);
  };

  const onAnswer = (result: Result, extra?: AnswerExtra) => {
    if (!step || feedback) return;
    const origin = step.key.split('~')[0];

    if (result === 'skip') {
      let next = queue;
      if (extra?.muteSpeaking) {
        next = [...queue.slice(0, index + 1), ...silenced(queue.slice(index + (step.kind === 'speak' && step.recall ? 0 : 1)), learnedWithEssentials())];
        setQueue(next);
      }
      advance(next);
      return;
    }

    const correct = result === 'correct';
    if (isGraded(step)) {
      if (!firstTry.current.has(origin)) firstTry.current.set(origin, correct);
      const item = stepItem(step);
      if (item && !itemResult.current.has(item.id)) itemResult.current.set(item.id, correct);
    }

    if (correct) sfx.correct();
    else if (!extra?.gaveUp) sfx.wrong();

    if (!correct) {
      const count = retries.current.get(origin) ?? 0;
      if (count < MAX_RETRIES) {
        retries.current.set(origin, count + 1);
        const again: Step =
          step.kind === 'choose' || step.kind === 'dialogue'
            ? { ...step, key: `${origin}~${count + 1}`, options: shuffle(step.options) }
            : { ...step, key: `${origin}~${count + 1}` };
        setQueue((q) => [...q, again]);
      }
    }

    const item = stepItem(step);
    // Reading aloud already heard the model; said from memory, it is heard now to compare; a dialogue plays itself through after the answer.
    if (item && !(step.kind === 'speak' && !step.recall) && step.kind !== 'dialogue') {
      window.setTimeout(() => void play(step.kind === 'write' ? step.char : item.hanzi), correct ? 350 : 500);
    }
    setHow(extra ?? {});
    setFeedback(result);
  };

  // Stable reference for children that keep the callback in effects.
  const answerRef = useRef(onAnswer);
  answerRef.current = onAnswer;
  const handleAnswer = useMemo(() => (r: Result, e?: AnswerExtra) => answerRef.current(r, e), []);

  if (finished) {
    return <Complete result={finished} onDone={onExit} />;
  }

  if (!step) {
    // Nothing to do (for example a review opened with no due cards).
    return (
      <div className="session">
        <div className="step-body">
          <p className="hint">{t('nothingDue')}</p>
        </div>
        <div className="step-footer">
          <button type="button" className="btn btn-primary" onClick={() => onExit()}>
            {t('continue')}
          </button>
        </div>
      </div>
    );
  }

  const locked = feedback !== null;
  const item = stepItem(step);
  const title =
    source.type === 'lesson'
      ? l(getLesson(source.lessonId).title)
      : source.type === 'test'
        ? l(getUnit(source.unitId).title)
        : source.type === 'review'
          ? t('reviewTitle')
          : t('essentials');

  return (
    <div className="session">
      <header className="session-head">
        <button type="button" className="icon-btn" aria-label={t('close')} onClick={() => setQuitting(true)}>
          <IconClose />
        </button>
        <div
          className="progress"
          role="progressbar"
          aria-label={title}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <div className="progress-fill" style={{ width: `${Math.max(4, progress * 100)}%` }} />
        </div>
      </header>

      {(soundProblem === 'short' || soundProblem === 'open') && (
        <button
          type="button"
          className="sound-problem"
          aria-expanded={soundProblem === 'open'}
          onClick={() => setSoundProblem(soundProblem === 'short' ? 'open' : 'dismissed')}
        >
          {soundProblem === 'short' ? t('audioProblem') : t('audioHowTo')}
        </button>
      )}

      <main className="session-main" key={step.key}>
        {step.kind === 'tip' && <TipStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'teach' && <TeachStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'choose' && <ChooseStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'tone' && <ToneStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'build' && <BuildStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'write' && <WriteStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'speak' && <SpeakStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'roleplay' && <RolePlayStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'match' && <MatchStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'type' && <TypeStep step={step} locked={locked} onAnswer={handleAnswer} />}
        {step.kind === 'dialogue' && <DialogueStep step={step} locked={locked} onAnswer={handleAnswer} />}

        {feedback && (
          <div className={`feedback ${feedback === 'correct' ? 'feedback-ok' : how.gaveUp ? 'feedback-plain' : 'feedback-bad'}`} role="status">
            <div className="feedback-text">
              <p className="feedback-title">
                {feedback === 'correct' && <IconCheck size={20} />}
                {t(feedback === 'correct' ? (how.toneOnly ? 'correctTone' : 'correct') : how.gaveUp ? 'saidLikeThis' : 'almost')}
              </p>
              {item && (
                <div className="feedback-item">
                  <Word hanzi={item.hanzi} pinyin={item.pinyin} size="sm" />
                  <span className="feedback-meaning">
                    {l(item.meaning)}
                    {step.kind === 'tone' && ` · ${t('toneN', { n: toneOf(item.pinyin) })}`}
                  </span>
                  <AudioButton text={item.hanzi} label={t('listen')} size="sm" />
                </div>
              )}
            </div>
            <button type="button" className="btn btn-primary" autoFocus onClick={() => advance()}>
              {t('continue')}
            </button>
          </div>
        )}
      </main>

      {quitting && (
        <Sheet onClose={() => setQuitting(false)} label={t('quitTitle')}>
          <h2 className="sheet-title">{t('quitTitle')}</h2>
          <p className="sheet-text">{t('quitBody')}</p>
          <div className="sheet-actions">
            <button type="button" className="btn btn-primary" onClick={() => setQuitting(false)}>
              {t('quitStay')}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => onExit()}>
              {t('quitLeave')}
            </button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
