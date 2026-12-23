import { useEffect, useState } from 'react';
import { stopSpeaking } from '../../engine/speech';
import { useT } from '../../i18n/ui';
import { AudioButton, usePlay } from '../../ui/audio';
import { ContourChart } from '../../ui/ContourChart';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';
import { useVoiceCheck } from '../useVoiceCheck';
import { VoiceInput } from '../VoiceInput';

/**
 * Speaking. Reading aloud, the learner copies the model; a lone syllable is
 * checked by its tone, anything longer by its words. From memory (`recall`) only the meaning is shown: the
 * answer stays hidden until it is said or given up.
 */
export function SpeakStep({ step, locked, onAnswer }: StepProps<'speak'>) {
  const { t, l } = useT();
  const play = usePlay();
  const { item, recall } = step;
  const check = useVoiceCheck(item, !recall, locked, () => onAnswer('correct', { toneOnly: check.mode === 'melody' }));
  /** Checking yourself: the answer is out, and the learner says whether they had it. */
  const [revealed, setRevealed] = useState(false);
  const self = check.mode === 'self';

  useEffect(() => {
    if (recall) return;
    const id = window.setTimeout(() => void play(item.hanzi), 300);
    return () => {
      window.clearTimeout(id);
      stopSpeaking();
    };
  }, [item.hanzi, play, recall]);

  const reveal = () => {
    setRevealed(true);
    void play(item.hanzi);
  };

  const idleHint = recall ? t('sayFromMemory') : t(check.mode === 'melody' ? 'checksMelody' : 'checksWords');
  // Once answered, the feedback bar shows it.
  const visible = !recall || (revealed && !locked);

  return (
    <>
      <div className={`step-body step-speak ${recall ? 'is-recall' : ''}`}>
        <h2 className="question">{t(recall ? 'qSpeakRecall' : 'qSpeak')}</h2>
        {recall && <p className="speak-prompt">{l(item.meaning)}</p>}
        {visible && (
          <div className="teach-word">
            <Word hanzi={item.hanzi} pinyin={item.pinyin} size="lg" />
            <AudioButton text={item.hanzi} label={t('listen')} size="md" />
          </div>
        )}
        {!recall && <p className="teach-meaning">{l(item.meaning)}</p>}

        {check.melody && <ContourChart target={check.melody.target} contour={check.melody.contour} />}
        {self ? (
          <p className="hint">{check.notice ? t(check.notice) : t(recall ? (revealed ? 'didYouSayIt' : 'selfRecall') : 'selfCheck')}</p>
        ) : (
          !locked && <VoiceInput check={check} idleHint={idleHint} />
        )}
      </div>
      {!locked && (
        <div className="step-footer step-footer-stack">
          {self && !recall && (
            <button type="button" className="btn btn-primary" onClick={() => onAnswer('correct')}>
              {t('iSaidIt')}
            </button>
          )}
          {self && recall && !revealed && (
            <button type="button" className="btn btn-primary" onClick={reveal}>
              {t('seeAnswer')}
            </button>
          )}
          {self && recall && revealed && (
            <>
              <button type="button" className="btn btn-primary" onClick={() => onAnswer('correct')}>
                {t('saidRight')}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => onAnswer('wrong', { gaveUp: true })}>
                {t('saidWrong')}
              </button>
            </>
          )}
          {!(self && revealed) && (
            <div className="footer-row">
              {recall && !self ? (
                <button type="button" className="btn btn-ghost" onClick={() => onAnswer('wrong', { gaveUp: true })}>
                  {t('seeAnswer')}
                </button>
              ) : (
                <button type="button" className="btn btn-ghost" onClick={() => onAnswer('skip')}>
                  {t('skip')}
                </button>
              )}
              <button type="button" className="btn btn-ghost" onClick={() => onAnswer('skip', { muteSpeaking: true })}>
                {t('cantSpeak')}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
