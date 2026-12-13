import { useEffect, useState } from 'react';
import { ToneGlyph } from '../../art/ToneArt';
import { stripTones, toneOf, withTone, type Tone } from '../../engine/pinyin';
import { useT } from '../../i18n/ui';
import { AudioButton, usePlay } from '../../ui/audio';
import type { StepProps } from '../types';

const TONES: Tone[] = [1, 2, 3, 4];

export function ToneStep({ step, locked, onAnswer }: StepProps<'tone'>) {
  const { t } = useT();
  const play = usePlay();
  const { item } = step;
  const answer = toneOf(item.pinyin);
  const bare = stripTones(item.pinyin);
  const [picked, setPicked] = useState<Tone | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => void play(item.hanzi), 300);
    return () => window.clearTimeout(id);
  }, [item.hanzi, play]);

  const choose = (tone: Tone) => {
    if (locked) return;
    setPicked(tone);
    onAnswer(tone === answer ? 'correct' : 'wrong');
  };

  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) choose(n as Tone);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="step-body step-tone">
      <h2 className="question">{t('qTone')}</h2>
      <div className="prompt">
        <AudioButton text={item.hanzi} label={t('listen')} size="lg" />
        <p className="tone-bare" lang="zh-Latn">
          {bare}
        </p>
      </div>
      <div className="options options-grid">
        {TONES.map((tone) => {
          const state = locked && tone === answer ? 'is-correct' : locked && tone === picked ? 'is-wrong' : locked ? 'is-dim' : '';
          return (
            <button
              key={tone}
              type="button"
              className={`option option-tone ${state}`}
              disabled={locked}
              onClick={() => choose(tone)}
              aria-label={t('toneN', { n: tone })}
            >
              <ToneGlyph tone={tone} size={46} />
              <span className={`tone-option-text tone-${tone}`} lang="zh-Latn">
                {withTone(bare, tone)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
