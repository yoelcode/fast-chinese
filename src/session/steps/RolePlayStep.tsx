import { useEffect, useRef, useState } from 'react';
import type { Item } from '../../content';
import { sfx } from '../../engine/sfx';
import { stopSpeaking } from '../../engine/speech';
import { useT } from '../../i18n/ui';
import { AudioButton, usePlay } from '../../ui/audio';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';
import { useVoiceCheck } from '../useVoiceCheck';
import { VoiceInput } from '../VoiceInput';

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
/** Longest wait for one line, so a silent device never stalls the conversation. */
const lineCap = (hanzi: string) => 2200 + 450 * hanzi.length;

/**
 * A conversation out loud. The app speaks the other person's lines; at each of
 * the learner's turns it shows what to say in their language and listens.
 * Not graded: getting to the end is the point, and it ends with a count.
 */
export function RolePlayStep({ step, onAnswer }: StepProps<'roleplay'>) {
  const { t, l } = useT();
  const play = usePlay();
  const { scene, you, lines } = step;
  const [started, setStarted] = useState(false);
  /** Lines already said; the next one is whose turn it is. */
  const [at, setAt] = useState(0);
  const [helped, setHelped] = useState(0);
  const end = useRef<HTMLDivElement>(null);

  const done = at >= lines.length;
  const yourTurn = started && !done && lines[at].speaker === you;
  const yours = lines.filter((line) => line.speaker === you).length;

  // The other person's turn: speak it and move on.
  useEffect(() => {
    if (!started || done || yourTurn) return;
    let live = true;
    void (async () => {
      await wait(350);
      if (!live) return;
      const text = lines[at].item.hanzi;
      await Promise.race([Promise.all([play(text), wait(900)]), wait(lineCap(text))]);
      if (live) setAt(at + 1);
    })();
    return () => {
      live = false;
      stopSpeaking();
    };
  }, [started, at, done, yourTurn, lines, play]);

  useEffect(() => {
    if (done) sfx.correct();
  }, [done]);
  // Braces matter: recent Chrome returns a promise here, which React would take for a clean-up function.
  useEffect(() => {
    void end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [at, started]);

  const next = (needed: boolean) => {
    if (needed) setHelped((n) => n + 1);
    setAt((i) => i + 1);
  };

  return (
    <>
      <div className="step-body step-roleplay">
        <h2 className="question">{t('qRolePlay')}</h2>
        <p className="lead roleplay-scene">{l(scene)}</p>
        {!started && <p className="hint">{t('rolePlayHow')}</p>}

        {started && (
          <ol className="dialogue" aria-live="polite">
            {lines.slice(0, yourTurn ? at : at + 1).map((line, i) => (
              <li key={i} className={`bubble ${line.speaker === you ? 'bubble-b' : 'bubble-a'} ${i === at ? 'is-speaking' : ''}`}>
                <span className="sr-only">{t(line.speaker === you ? 'you' : 'otherPerson')}: </span>
                <Word hanzi={line.item.hanzi} pinyin={line.item.pinyin} size="md" />
                <div className="roleplay-under">
                  <span className="bubble-meaning">{l(line.item.meaning)}</span>
                  {(yourTurn || done) && <AudioButton text={line.item.hanzi} label={t('listen')} size="sm" />}
                </div>
              </li>
            ))}
          </ol>
        )}
        {yourTurn && <Turn key={at} item={lines[at].item} onDone={next} onMute={() => onAnswer('skip', { muteSpeaking: true })} />}
        {done && (
          <p className="roleplay-result" role="status">
            <strong>{t('rolePlayDone')}</strong>
            <span>{helped === 0 ? t('rolePlayAll') : helped < yours ? t('rolePlaySome', { n: yours - helped, total: yours }) : t('rolePlayNone')}</span>
          </p>
        )}
        <div ref={end} className="roleplay-end" />
      </div>
      {(!started || done) && (
        <div className="step-footer step-footer-stack">
          <button type="button" className="btn btn-primary" autoFocus onClick={() => (done ? onAnswer('skip') : setStarted(true))}>
            {t(done ? 'continue' : 'start')}
          </button>
          {!started && (
            <button type="button" className="btn btn-ghost" onClick={() => onAnswer('skip', { muteSpeaking: true })}>
              {t('cantSpeak')}
            </button>
          )}
        </div>
      )}
    </>
  );
}

/** One line of the learner's: its meaning, the microphone, and a way out. */
function Turn({ item, onDone, onMute }: { item: Item; onDone: (needed: boolean) => void; onMute: () => void }) {
  const { t, l } = useT();
  const play = usePlay();
  const [revealed, setRevealed] = useState(false);
  const check = useVoiceCheck(item, false, false, () => onDone(revealed));
  const self = check.mode === 'self';

  useEffect(() => () => stopSpeaking(), []);

  const reveal = () => {
    check.cancel(); // or the microphone hears the model
    setRevealed(true);
    void play(item.hanzi);
  };

  return (
    <div className="roleplay-turn">
      <div className="bubble bubble-b is-blank">
        <span className="roleplay-your-turn">{t('sayThis')}</span>
        <span className="roleplay-cue">{l(item.meaning)}</span>
        {revealed && (
          <>
            <Word hanzi={item.hanzi} pinyin={item.pinyin} size="md" />
            <AudioButton text={item.hanzi} label={t('listen')} size="sm" />
          </>
        )}
      </div>
      <div className="roleplay-controls">
        {self ? (
          <p className="hint">{check.notice ? t(check.notice) : t(revealed ? 'didYouSayIt' : 'selfRecall')}</p>
        ) : (
          <VoiceInput check={check} idleHint={t(revealed ? 'nowYouSayIt' : 'sayInChinese')} small />
        )}
        <div className="footer-row">
          {!revealed && (
            <button type="button" className={self ? 'btn btn-primary' : 'btn btn-ghost'} onClick={reveal}>
              {t('seeAnswer')}
            </button>
          )}
          {revealed && !self && (
            <button type="button" className="btn btn-ghost" onClick={() => onDone(true)}>
              {t('continue')}
            </button>
          )}
          {revealed && self && (
            <>
              <button type="button" className="btn btn-primary" onClick={() => onDone(false)}>
                {t('saidRight')}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => onDone(true)}>
                {t('saidWrong')}
              </button>
            </>
          )}
          {!revealed && (
            <button type="button" className="btn btn-ghost" onClick={onMute}>
              {t('cantSpeak')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
