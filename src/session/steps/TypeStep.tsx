import { useState } from 'react';
import { checkPinyin, type PinyinCheck } from '../../engine/pinyin';
import { useT } from '../../i18n/ui';
import { AudioButton } from '../../ui/audio';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

/** See the characters and the meaning, hear them if needed, and type the pinyin. */
export function TypeStep({ step, locked, onAnswer }: StepProps<'type'>) {
  const { t, l } = useT();
  const { item } = step;
  const [value, setValue] = useState('');
  const [verdict, setVerdict] = useState<PinyinCheck | null>(null);

  const check = () => {
    if (locked || !value.trim()) return;
    const v = checkPinyin(value, item.pinyin);
    setVerdict(v);
    onAnswer(v === 'exact' || v === 'toneless' ? 'correct' : 'wrong');
  };

  return (
    <>
      <div className="step-body step-type">
        <h2 className="question">{t('qType')}</h2>
        <div className="prompt">
          <Word hanzi={item.hanzi} size="lg" bare />
          <p className="today-sub">{l(item.meaning)}</p>
          <AudioButton text={item.hanzi} label={t('listen')} size="md" />
        </div>
        <form
          className="type-form"
          onSubmit={(e) => {
            e.preventDefault();
            check();
          }}
        >
          <input
            className={`search type-input ${verdict ? `is-${verdict}` : ''}`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={locked}
            autoFocus
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="done"
            lang="zh-Latn"
            placeholder="ni hao · ni3 hao3"
            aria-label={t('qType')}
          />
        </form>
        <p className="hint center">{verdict === 'toneless' ? t('typeAddTones') : verdict === 'tones-wrong' ? t('typeTonesWrong') : t('typeHint')}</p>
      </div>
      {!locked && (
        <div className="step-footer">
          <button type="button" className="btn btn-primary" disabled={!value.trim()} onClick={check}>
            {t('check')}
          </button>
        </div>
      )}
    </>
  );
}
