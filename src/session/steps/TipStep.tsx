import { TipArt } from '../../art/TipArt';
import { useT } from '../../i18n/ui';
import { AudioButton } from '../../ui/audio';
import { Rich } from '../../ui/Rich';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

export function TipStep({ step, onAnswer }: StepProps<'tip'>) {
  const { t, l } = useT();
  const { tip } = step;
  return (
    <>
      <div className="step-body step-tip">
        {tip.art && <TipArt art={tip.art} />}
        <h2 className="tip-title">{l(tip.title)}</h2>
        <Rich text={l(tip.body)} className="tip-body" />
        {tip.examples && (
          <ul className="examples">
            {tip.examples.map((ex) => (
              <li key={ex.hanzi} className="example">
                <Word hanzi={ex.hanzi} pinyin={ex.pinyin} size="md" />
                <span className="example-meaning">{l(ex.meaning)}</span>
                <AudioButton text={ex.hanzi} label={t('listen')} size="sm" />
              </li>
            ))}
          </ul>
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
