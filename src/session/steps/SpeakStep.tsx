import { useEffect, useRef, useState } from 'react';
import { canRecognize, listen, type ListenError, type ListenSession } from '../../engine/speech';
import { matchesSpeech } from '../../engine/speechMatch';
import { useT } from '../../i18n/ui';
import { AudioButton, usePlay } from '../../ui/audio';
import { IconMic } from '../../ui/icons';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

type Phase = 'idle' | 'listening' | 'missed';

export function SpeakStep({ step, locked, onAnswer }: StepProps<'speak'>) {
  const { t, l } = useT();
  const play = usePlay();
  const { item } = step;
  /** Without recognition (or permission) the step becomes listen-and-repeat. */
  const [selfCheck, setSelfCheck] = useState(() => !canRecognize());
  const [phase, setPhase] = useState<Phase>('idle');
  const [heard, setHeard] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const session = useRef<ListenSession | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    const id = window.setTimeout(() => void play(item.hanzi), 300);
    return () => {
      alive.current = false;
      window.clearTimeout(id);
      session.current?.stop();
    };
  }, [item.hanzi, play]);

  const record = () => {
    if (locked || phase === 'listening') return;
    setPhase('listening');
    setHeard(null);
    setNotice(null);
    const s = listen();
    session.current = s;
    s.result
      .then((alternatives) => {
        if (!alive.current) return;
        if (matchesSpeech(item.hanzi, alternatives)) {
          setPhase('idle');
          onAnswer('correct');
        } else {
          setHeard(alternatives[0]);
          setPhase('missed');
        }
      })
      .catch((err: ListenError) => {
        if (!alive.current) return;
        if (err === 'nothing') {
          setNotice(t('heardNothing'));
          setPhase('missed');
        } else {
          setNotice(err === 'denied' ? t('micDenied') : null);
          setSelfCheck(true);
          setPhase('idle');
        }
      });
  };

  return (
    <>
      <div className="step-body step-speak">
        <h2 className="question">{t('qSpeak')}</h2>
        <div className="teach-word">
          <Word hanzi={item.hanzi} pinyin={item.pinyin} size="lg" />
          <AudioButton text={item.hanzi} label={t('listen')} size="md" />
        </div>
        <p className="teach-meaning">{l(item.meaning)}</p>

        {selfCheck ? (
          <p className="hint">{notice ?? t('selfCheck')}</p>
        ) : (
          <>
            <button
              type="button"
              className={`mic ${phase === 'listening' ? 'is-listening' : ''}`}
              onClick={phase === 'listening' ? () => session.current?.stop() : record}
              disabled={locked}
              aria-label={t('tapToSpeak')}
            >
              <IconMic size={34} />
            </button>
            <p className="hint" aria-live="polite">
              {phase === 'listening' && t('listening')}
              {phase === 'idle' && t('tapToSpeak')}
              {phase === 'missed' &&
                (heard ? (
                  <>
                    {t('heard')}{' '}
                    <span className="zh" lang="zh-Hans">
                      {heard}
                    </span>
                    . {t('tryAgain')}.
                  </>
                ) : (
                  notice
                ))}
            </p>
          </>
        )}
      </div>
      {!locked && (
        <div className="step-footer step-footer-stack">
          {selfCheck && (
            <button type="button" className="btn btn-primary" onClick={() => onAnswer('correct')}>
              {t('iSaidIt')}
            </button>
          )}
          <div className="footer-row">
            <button type="button" className="btn btn-ghost" onClick={() => onAnswer('skip')}>
              {t('skip')}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => onAnswer('skip', { muteSpeaking: true })}>
              {t('cantSpeak')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
