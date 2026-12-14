import { useEffect, useRef, useState } from 'react';
import { ToneGlyph } from '../art/ToneArt';
import { items, type Item } from '../content';
import { shuffle } from '../engine/exercises';
import { micStatus, recordSyllable, type MicError, type RecordingSession } from '../engine/mic';
import { toneOf } from '../engine/pinyin';
import { analyseSyllable, TONE_SHAPES, type Tone, type ToneGuess } from '../engine/pitch';
import { sfx } from '../engine/sfx';
import { stopSpeaking } from '../engine/speech';
import { useT } from '../i18n/ui';
import { awardPracticeXp, useStore } from '../state/store';
import { AudioButton } from '../ui/audio';
import { IconClose, IconMic } from '../ui/icons';
import { Word } from '../ui/Word';

/** Single-syllable words with a full tone: the material for the trainer. */
function deckFor(known: Set<string>, everything: boolean): Item[] {
  const pool = items.filter((i) => i.kind === 'word' && Array.from(i.hanzi).length === 1 && toneOf(i.pinyin) !== 5);
  const learned = pool.filter((i) => known.has(i.id));
  // The four "ma" syllables of the first lesson are always there to start with.
  const base = everything || learned.length < 4 ? pool : learned;
  return shuffle(base);
}

type Phase = 'idle' | 'listening' | 'result';

interface Attempt {
  contour: number[];
  guess: ToneGuess | null;
}

const W = 300;
const H = 150;
const ST_PER_LEVEL = 2.5;
const ST_RANGE = 7; // semitones above and below the centre line

/** Learner's pitch (semitones around its mean) drawn over the target tone shape. */
function ContourChart({ target, contour, live }: { target: Tone; contour: number[]; live: number[] }) {
  const y = (st: number) => H / 2 - (Math.max(-ST_RANGE, Math.min(ST_RANGE, st)) / ST_RANGE) * (H / 2 - 10);
  const shape = TONE_SHAPES[target];
  const shapeMean = shape.reduce((a, b) => a + b, 0) / shape.length;
  const targetPath = shape
    .map((lvl, i) => `${i === 0 ? 'M' : 'L'}${20 + (i * (W - 40)) / (shape.length - 1)} ${y((lvl - shapeMean) * ST_PER_LEVEL)}`)
    .join(' ');
  const line = (values: number[]) => {
    if (values.length < 2) return '';
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    return values.map((v, i) => `${i === 0 ? 'M' : 'L'}${20 + (i * (W - 40)) / (values.length - 1)} ${y(v - mean)}`).join(' ');
  };
  return (
    <svg className="contour-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="10" x2={W - 10} y1={H * f} y2={H * f} className="art-guide" />
      ))}
      <path d={targetPath} className={`contour-target tone-stroke-${target}`} />
      {contour.length > 1 ? <path d={line(contour)} className="contour-voice" /> : <path d={line(live)} className="contour-voice is-live" />}
    </svg>
  );
}

export function ToneTrainer({ onExit }: { onExit: () => void }) {
  const { t, l } = useT();
  const state = useStore();
  // The deck is fixed for the visit: learning new words mid-session must not reshuffle it.
  const [deck] = useState(() => deckFor(new Set(Object.keys(state.cards)), state.settings.unlockAll));
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [live, setLive] = useState<number[]>([]);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState<MicError | null>(() => {
    const s = micStatus();
    return s === 'ok' ? null : s;
  });
  const [score, setScore] = useState({ right: 0, tries: 0 });
  const session = useRef<RecordingSession | null>(null);

  const item = deck[index % deck.length];
  const target = toneOf(item.pinyin) as Tone;

  useEffect(
    () => () => {
      session.current?.stop();
      stopSpeaking();
    },
    [],
  );

  const record = async () => {
    stopSpeaking();
    setAttempt(null);
    setLive([]);
    setPhase('listening');
    const pitches: number[] = [];
    let ref = 0;
    const s = recordSyllable({
      onLevel: setLevel,
      onPitch: (hz) => {
        if (hz === null) return;
        ref ||= hz;
        pitches.push(12 * Math.log2(hz / ref));
        setLive([...pitches]);
      },
    });
    session.current = s;
    try {
      const rec = await s.result;
      const { contour, guess } = analyseSyllable(rec.samples, rec.sampleRate);
      setAttempt({ contour, guess });
      if (guess) {
        const right = guess.tone === target;
        right ? sfx.correct() : sfx.wrong();
        setScore((sc) => ({ right: sc.right + (right ? 1 : 0), tries: sc.tries + 1 }));
      }
    } catch (e) {
      setError(e as MicError);
    } finally {
      session.current = null;
      setLevel(0);
      setPhase('result');
    }
  };

  const next = () => {
    setIndex(index + 1);
    setAttempt(null);
    setLive([]);
    setPhase('idle');
  };

  const leave = () => {
    session.current?.stop();
    // A point per tone recognised, capped so the trainer complements lessons rather than replacing them.
    if (score.right > 0) awardPracticeXp(Math.min(10, score.right));
    onExit();
  };

  const guess = attempt?.guess ?? null;
  const right = guess?.tone === target;

  return (
    <div className="session trainer">
      <header className="session-head">
        <button type="button" className="icon-btn" aria-label={t('close')} onClick={leave}>
          <IconClose />
        </button>
        <span className="reader-head-title">{t('toneTrainer')}</span>
        <span className="trainer-score" aria-label={t('answersRight')}>
          {score.right}/{score.tries}
        </span>
      </header>

      <main className="step-body trainer-body">
        <p className="question">{t('trainerAsk')}</p>

        <div className="trainer-target">
          <Word hanzi={item.hanzi} pinyin={item.pinyin} size="xl" />
          <div className="trainer-target-side">
            <ToneGlyph tone={target} size={56} />
            <span className="today-sub">{l(item.meaning)}</span>
            <AudioButton text={item.hanzi} label={t('listen')} size="md" />
          </div>
        </div>

        <ContourChart target={target} contour={attempt?.contour ?? []} live={live} />

        {error ? (
          <p className="note trainer-msg">{t(error === 'insecure' ? 'micInsecure' : error === 'denied' ? 'micDenied' : 'micUnavailable')}</p>
        ) : phase === 'result' && attempt ? (
          <div className={`trainer-msg ${guess ? (right ? 'is-ok' : 'is-bad') : ''}`} role="status">
            {!guess ? (
              <p>{t('trainerNoVoice')}</p>
            ) : right ? (
              <p>
                <strong>{t('trainerRight', { n: target })}</strong>
              </p>
            ) : (
              <>
                <p>
                  <strong>{t('trainerHeard', { n: guess.tone })}</strong>
                </p>
                <p>{t(`trainerHint${target}`)}</p>
              </>
            )}
          </div>
        ) : (
          <p className="hint center">{t('trainerLegend')}</p>
        )}
      </main>

      <div className="step-footer">
        {error ? (
          <button type="button" className="btn btn-primary" onClick={next}>
            {t('trainerNext')}
          </button>
        ) : phase === 'listening' ? (
          <button type="button" className="btn btn-primary trainer-rec is-on" onClick={() => session.current?.stop()}>
            <span className="rec-level" style={{ transform: `scale(${1 + level * 0.6})` }} aria-hidden="true" />
            <IconMic size={20} />
            {t('trainerListening')}
          </button>
        ) : (
          <div className="footer-row">
            <button type="button" className="btn btn-primary trainer-rec" onClick={() => void record()}>
              <IconMic size={20} />
              {phase === 'result' ? t('trainerAgain') : t('trainerSpeak')}
            </button>
            {phase === 'result' && (
              <button type="button" className="btn btn-ghost" onClick={next}>
                {t('trainerNext')}
              </button>
            )}
          </div>
        )}
        <p className="hint center trainer-disclaimer">{t('trainerDisclaimer')}</p>
      </div>
    </div>
  );
}
