import { useEffect, useRef, useState } from 'react';
import { hanziChars } from '../../content';
import { stopSpeaking } from '../../engine/speech';
import { useT } from '../../i18n/ui';
import { usePlay } from '../../ui/audio';
import { IconSound } from '../../ui/icons';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** Time to read a line even when there is no sound. */
const MIN_LINE_MS = 700;
const PAUSE_MS = 250;
/** Longest wait for one line, so a silent or stuck speech engine never stalls the step. */
const lineCap = (hanzi: string) => 1800 + 450 * hanziChars(hanzi).length;

/**
 * A short exchange shown as chat bubbles. Lines appear and are spoken one at a
 * time up to the gap; the learner picks the reply; then the whole exchange
 * plays through so the right reply is heard in its place.
 */
export function DialogueStep({ step, locked, onAnswer }: StepProps<'dialogue'>) {
  const { t } = useT();
  const play = usePlay();
  const { item, lines, gap, options, hint } = step;
  /** Lines visible so far (the gap counts once the learner is asked). */
  const [shown, setShown] = useState(0);
  const [ready, setReady] = useState(false);
  const [speaking, setSpeaking] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  /** Bumped to cancel whatever sequence is running. */
  const run = useRef(0);

  /** Speaks lines `from`..`to`-1 in order. False if cancelled on the way. */
  const sequence = async (id: number, from: number, to: number, reveal: boolean): Promise<boolean> => {
    for (let i = from; i < to; i++) {
      if (run.current !== id) return false;
      if (reveal) setShown(i + 1);
      setSpeaking(i);
      const text = lines[i].item.hanzi;
      await Promise.race([Promise.all([play(text), wait(MIN_LINE_MS)]), wait(lineCap(text))]);
      if (run.current !== id) return false;
      await wait(PAUSE_MS);
    }
    if (run.current !== id) return false;
    setSpeaking(null);
    return true;
  };

  const stop = () => {
    run.current++;
    stopSpeaking();
    setSpeaking(null);
  };

  // Up to the gap, line by line.
  useEffect(() => {
    const id = ++run.current;
    void (async () => {
      await wait(300); // let the step slide in first
      if (await sequence(id, 0, gap, true)) {
        setShown(gap + 1);
        setReady(true);
      }
    })();
    return () => {
      run.current++;
      stopSpeaking();
    };
    // Once per step: a retried dialogue is a new step with a new key.
  }, []);

  // After the answer: every line, from the top.
  useEffect(() => {
    if (!locked) return;
    setShown(lines.length);
    setReady(true);
    const id = ++run.current;
    stopSpeaking();
    void (async () => {
      await wait(450); // after the answer chime
      await sequence(id, 0, lines.length, false);
    })();
  }, [locked]);

  const answer = (id: string) => {
    if (locked || !ready) return;
    setPicked(id);
    onAnswer(id === item.id ? 'correct' : 'wrong');
  };

  useEffect(() => {
    if (locked || !ready) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) answer(options[n - 1].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const replay = () => {
    if (speaking !== null) return stop();
    const id = ++run.current;
    void sequence(id, 0, locked ? lines.length : gap, false);
  };

  return (
    <div className="step-body step-dialogue">
      <h2 className="question">{t('qDialogue')}</h2>

      <ol className="dialogue" aria-live="polite">
        {lines.map((line, i) => {
          const visible = i === gap ? ready || locked : i < shown;
          if (!visible) return null;
          const blank = i === gap && !locked;
          return (
            <li
              key={i}
              className={`bubble bubble-${line.speaker} ${i === gap ? 'bubble-gap' : ''} ${blank ? 'is-blank' : ''} ${speaking === i ? 'is-speaking' : ''}`}
            >
              <span className="sr-only">{t(line.speaker === 'a' ? 'speakerA' : 'speakerB')}: </span>
              {blank ? (
                <span className="bubble-blank">{t('yourTurn')}</span>
              ) : (
                <Word hanzi={line.item.hanzi} pinyin={line.item.pinyin} size="md" bare={!hint} />
              )}
            </li>
          );
        })}
      </ol>

      {ready && (
        <>
          <button type="button" className="chip dialogue-replay" onClick={replay}>
            <IconSound size={16} />
            {speaking === null ? t('listenAgain') : t('stopListening')}
          </button>

          <div className="options options-list dialogue-options">
            {options.map((opt) => {
              const state =
                locked && opt.id === item.id ? 'is-correct' : locked && opt.id === picked ? 'is-wrong' : locked ? 'is-dim' : '';
              return (
                <button key={opt.id} type="button" className={`option ${state}`} disabled={locked} onClick={() => answer(opt.id)}>
                  <Word hanzi={opt.hanzi} pinyin={opt.pinyin} size="md" bare={!hint} />
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
