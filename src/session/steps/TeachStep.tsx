import { useEffect, useState } from 'react';
import { Picto } from '../../art/Pictos';
import { hanziChars } from '../../content';
import { useT } from '../../i18n/ui';
import { AudioButton, usePlay } from '../../ui/audio';
import { IconPen } from '../../ui/icons';
import { StrokeBox } from '../../ui/StrokeBox';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

export function TeachStep({ step, onAnswer }: StepProps<'teach'>) {
  const { t, l } = useT();
  const play = usePlay();
  const { item } = step;
  const [strokes, setStrokes] = useState(false);
  const chars = hanziChars(item.hanzi);
  const canShowStrokes = chars.length <= 3;

  useEffect(() => {
    const id = window.setTimeout(() => void play(item.hanzi), 250);
    return () => window.clearTimeout(id);
  }, [item.hanzi, play]);

  return (
    <>
      <div className="step-body step-teach">
        <span className="eyebrow">{t('newWord')}</span>
        {item.picto && <Picto picto={item.picto} hanzi={item.hanzi} />}
        <div className="teach-word">
          <Word hanzi={item.hanzi} pinyin={item.pinyin} size={chars.length > 3 ? 'lg' : 'xl'} />
          <AudioButton text={item.hanzi} label={t('listen')} size="md" />
        </div>
        <p className="teach-meaning">{l(item.meaning)}</p>
        {item.note && <p className="teach-note">{l(item.note)}</p>}
        {canShowStrokes && (
          <>
            <button type="button" className="chip" onClick={() => setStrokes((s) => !s)} aria-expanded={strokes}>
              <IconPen size={16} />
              {strokes ? t('hideStrokes') : t('strokes')}
            </button>
            {strokes && (
              <div className="teach-strokes">
                {chars.map((ch, i) => (
                  <StrokeBox key={`${ch}-${i}`} char={ch} mode="animate" size={chars.length === 1 ? 170 : 110} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div className="step-footer">
        <button type="button" className="btn btn-primary" autoFocus onClick={() => onAnswer('skip')}>
          {t('continue')}
        </button>
      </div>
    </>
  );
}
