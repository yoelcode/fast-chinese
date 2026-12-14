import { useMemo, useState } from 'react';
import { pinyinFor } from '../../content';
import { sentenceTokenPinyin } from '../../engine/reading';
import { useT } from '../../i18n/ui';
import { usePlay } from '../../ui/audio';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

export function BuildStep({ step, locked, onAnswer }: StepProps<'build'>) {
  const { t, l } = useT();
  const play = usePlay();
  const { item, tiles } = step;
  // Tones as spoken in this sentence (一碗 yì wǎn); distractors use the dictionary reading.
  const spoken = useMemo(() => sentenceTokenPinyin(item), [item]);
  /** Indexes into `tiles`, in the order the learner placed them. */
  const [placed, setPlaced] = useState<number[]>([]);

  const add = (i: number) => {
    if (locked || placed.includes(i)) return;
    setPlaced((p) => [...p, i]);
    void play(tiles[i]);
  };
  const remove = (i: number) => {
    if (locked) return;
    setPlaced((p) => p.filter((x) => x !== i));
  };
  const check = () => {
    const built = placed.map((i) => tiles[i]).join('');
    onAnswer(built === (item.tokens ?? []).join('') ? 'correct' : 'wrong');
  };

  const tile = (i: number) => <Word hanzi={tiles[i]} pinyin={spoken.get(tiles[i]) ?? pinyinFor(tiles[i])} size="sm" />;

  return (
    <>
      <div className="step-body step-build">
        <h2 className="question">{t('qBuild')}</h2>
        <p className="prompt-meaning">{l(item.meaning)}</p>

        <div className="build-answer" aria-live="polite">
          {placed.length === 0 && <span className="build-placeholder">{t('tapTiles')}</span>}
          {placed.map((i) => (
            <button key={i} type="button" className="tile tile-placed" disabled={locked} onClick={() => remove(i)}>
              {tile(i)}
            </button>
          ))}
        </div>

        <div className="build-bank">
          {tiles.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`tile ${placed.includes(i) ? 'tile-used' : ''}`}
              disabled={locked || placed.includes(i)}
              onClick={() => add(i)}
            >
              {tile(i)}
            </button>
          ))}
        </div>
      </div>
      {!locked && (
        <div className="step-footer">
          <button type="button" className="btn btn-primary" disabled={placed.length === 0} onClick={check}>
            {t('check')}
          </button>
        </div>
      )}
    </>
  );
}
