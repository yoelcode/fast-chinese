import { useEffect, useMemo, useState } from 'react';
import { shuffle } from '../../engine/exercises';
import { sfx } from '../../engine/sfx';
import { useT } from '../../i18n/ui';
import { usePlay } from '../../ui/audio';
import { Word } from '../../ui/Word';
import type { StepProps } from '../types';

export function MatchStep({ step, locked, onAnswer }: StepProps<'match'>) {
  const { t, l } = useT();
  const play = usePlay();
  const left = step.items;
  const right = useMemo(() => shuffle(step.items), [step.items]);
  const [a, setA] = useState<string | null>(null);
  const [b, setB] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [miss, setMiss] = useState(false);

  useEffect(() => {
    if (!a || !b) return;
    if (a === b) {
      sfx.tap();
      setMatched((m) => [...m, a]);
      setA(null);
      setB(null);
      return;
    }
    setMiss(true);
    const id = window.setTimeout(() => {
      setMiss(false);
      setA(null);
      setB(null);
    }, 550);
    return () => window.clearTimeout(id);
  }, [a, b]);

  useEffect(() => {
    if (matched.length !== left.length || locked) return;
    const id = window.setTimeout(() => onAnswer('correct'), 250);
    return () => window.clearTimeout(id);
  }, [matched.length, left.length, locked, onAnswer]);

  const cls = (id: string, selected: string | null) =>
    `option match-cell ${matched.includes(id) ? 'is-matched' : ''} ${selected === id ? (miss ? 'is-wrong' : 'is-selected') : ''}`;

  return (
    <div className="step-body step-match">
      <h2 className="question">{t('qMatch')}</h2>
      <div className="match">
        <div className="match-col">
          {left.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cls(item.id, a)}
              disabled={matched.includes(item.id) || miss}
              onClick={() => {
                setA(item.id);
                void play(item.hanzi);
              }}
            >
              <Word hanzi={item.hanzi} pinyin={item.pinyin} size="sm" />
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cls(item.id, b)}
              disabled={matched.includes(item.id) || miss}
              onClick={() => setB(item.id)}
            >
              <span className="option-text">{l(item.meaning)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
