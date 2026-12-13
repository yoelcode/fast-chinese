import { useEffect, useState } from 'react';
import { useT } from '../../i18n/ui';
import { AudioButton, usePlay } from '../../ui/audio';
import { IconEye } from '../../ui/icons';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

export function ChooseStep({ step, locked, onAnswer }: StepProps<'choose'>) {
  const { t, l } = useT();
  const play = usePlay();
  const { item, mode, options, hint } = step;
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const byEar = mode === 'listen' || mode === 'listen-hanzi';
  const hanziOptions = mode === 'recall' || mode === 'listen-hanzi';
  const showPinyin = hint || revealed || locked;

  useEffect(() => {
    if (!byEar) return;
    const id = window.setTimeout(() => void play(item.hanzi), 300);
    return () => window.clearTimeout(id);
  }, [byEar, item.hanzi, play]);

  const answer = (id: string) => {
    if (locked) return;
    setPicked(id);
    onAnswer(id === item.id ? 'correct' : 'wrong');
  };

  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) answer(options[n - 1].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const question = { read: 'qRead', recall: 'qRecall', listen: 'qListen', 'listen-hanzi': 'qListenHanzi' } as const;

  return (
    <div className="step-body step-choose">
      <h2 className="question">{t(question[mode])}</h2>

      <div className="prompt">
        {mode === 'read' && (
          <>
            <Word hanzi={item.hanzi} pinyin={item.pinyin} size="lg" bare={!showPinyin} />
            {!showPinyin && (
              <button type="button" className="chip" onClick={() => setRevealed(true)}>
                <IconEye size={16} />
                {t('showPinyin')}
              </button>
            )}
          </>
        )}
        {mode === 'recall' && <p className="prompt-meaning">{l(item.meaning)}</p>}
        {byEar && <AudioButton text={item.hanzi} label={t('listen')} size="lg" />}
      </div>

      <div className={`options ${hanziOptions ? 'options-grid' : 'options-list'}`}>
        {options.map((opt) => {
          const state =
            locked && opt.id === item.id ? 'is-correct' : locked && opt.id === picked ? 'is-wrong' : locked ? 'is-dim' : '';
          return (
            <button key={opt.id} type="button" className={`option ${state}`} disabled={locked} onClick={() => answer(opt.id)}>
              {hanziOptions ? (
                <Word hanzi={opt.hanzi} pinyin={opt.pinyin} size="md" bare={!showPinyin} />
              ) : (
                <span className="option-text">{l(opt.meaning)}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
