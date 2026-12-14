import type HanziWriter from 'hanzi-writer';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

/** Stroke data is copied to public/hanzi by `npm run sync:hanzi`, one file per character. */
export function hanziDataUrl(char: string): string {
  const hex = char.codePointAt(0)!.toString(16);
  return `${import.meta.env.BASE_URL}hanzi/${hex}.json`;
}

function cssVar(name: string, fallback: string): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

export interface StrokeBoxHandle {
  /** Plays the stroke-order animation (and restarts the quiz afterwards in quiz mode). */
  animate(): void;
}

interface StrokeBoxProps {
  char: string;
  mode: 'animate' | 'quiz';
  size?: number;
  /** Quiz mode: called once every stroke has been drawn. */
  onComplete?: (mistakes: number) => void;
}

/** A practice square that animates a character or lets the learner draw it stroke by stroke. */
export const StrokeBox = forwardRef<StrokeBoxHandle, StrokeBoxProps>(function StrokeBox(
  { char, mode, size = 260, onComplete },
  ref,
) {
  const host = useRef<HTMLDivElement>(null);
  const writer = useRef<HanziWriter | null>(null);
  const done = useRef(onComplete);
  done.current = onComplete;
  const [missing, setMissing] = useState(false);

  const startQuiz = () => {
    void writer.current?.quiz({
      onComplete: (summary) => done.current?.(summary.totalMistakes),
    });
  };

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    setMissing(false);
    el.innerHTML = '';
    let cancelled = false;
    let w: HanziWriter | null = null;
    // Loaded on first use, so the library stays out of the start-up bundle.
    void import('hanzi-writer').then(({ default: Writer }) => {
      if (cancelled) return;
      w = Writer.create(el, char, {
        width: size,
        height: size,
        padding: size * 0.06,
        showOutline: true,
        showCharacter: mode === 'animate',
        strokeColor: cssVar('--ink', '#1c1917'),
        outlineColor: cssVar('--line-strong', '#d9d2c5'),
        drawingColor: cssVar('--ink', '#1c1917'),
        highlightColor: cssVar('--accent', '#c8372d'),
        drawingWidth: 28,
        strokeAnimationSpeed: 1.1,
        delayBetweenStrokes: 180,
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        charDataLoader: (c, onLoad, onError) => {
          fetch(hanziDataUrl(c))
            .then((r) => {
              if (!r.ok) throw new Error(String(r.status));
              return r.json();
            })
            .then(onLoad)
            .catch((e) => {
              setMissing(true);
              onError(e);
            });
        },
      });
      writer.current = w;
      if (mode === 'quiz') startQuiz();
      else void w.animateCharacter();
    });
    return () => {
      cancelled = true;
      void w?.cancelQuiz();
      writer.current = null;
      el.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [char, mode, size]);

  useImperativeHandle(ref, () => ({
    animate() {
      const w = writer.current;
      if (!w) return;
      if (mode === 'quiz') {
        void w.cancelQuiz();
        void w.animateCharacter({
          onComplete: () => {
            setTimeout(() => {
              void w.hideCharacter();
              startQuiz();
            }, 500);
          },
        });
      } else {
        void w.animateCharacter();
      }
    },
  }));

  return (
    <div className="stroke-box" style={{ width: size, height: size }}>
      <svg className="stroke-grid" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 0V100M0 50H100M0 0 100 100M100 0 0 100" />
      </svg>
      <div ref={host} className="stroke-host" />
      {missing && (
        <span className="stroke-fallback" lang="zh-Hans">
          {char}
        </span>
      )}
    </div>
  );
});
