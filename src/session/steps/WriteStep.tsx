import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/ui';
import { AudioButton } from '../../ui/audio';
import { StrokeBox, type StrokeBoxHandle } from '../../ui/StrokeBox';
import { Pinyin } from '../../ui/Word';
import type { StepProps } from '../types';

function useBoxSize(): number {
  const [size, setSize] = useState(() => Math.min(280, window.innerWidth - 72, Math.max(180, window.innerHeight - 400)));
  useEffect(() => {
    const onResize = () => setSize(Math.min(280, window.innerWidth - 72, Math.max(180, window.innerHeight - 400)));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

export function WriteStep({ step, locked, onAnswer }: StepProps<'write'>) {
  const { t, l } = useT();
  const box = useRef<StrokeBoxHandle>(null);
  const size = useBoxSize();
  const { item, char, pinyin } = step;
  // A character inside a longer word is prompted by its sound, a whole word by its meaning.
  const whole = item.hanzi === char;

  return (
    <>
      <div className="step-body step-write">
        <h2 className="question">{t('qWrite')}</h2>
        <div className="write-prompt">
          <Pinyin text={pinyin} className="write-pinyin" />
          {whole && <span className="write-meaning">{l(item.meaning)}</span>}
          <AudioButton text={char} label={t('listen')} size="sm" />
        </div>
        <StrokeBox ref={box} char={char} mode="quiz" size={size} onComplete={() => onAnswer('correct')} />
        <p className="hint">{t('writeHint')}</p>
        {!locked && (
          <button type="button" className="chip" onClick={() => box.current?.animate()}>
            {t('watchFirst')}
          </button>
        )}
      </div>
      {!locked && (
        <div className="step-footer">
          <button type="button" className="btn btn-ghost" onClick={() => onAnswer('skip')}>
            {t('skip')}
          </button>
        </div>
      )}
    </>
  );
}
