import { NATIVE_TONES, type Tone } from '../engine/pitch';
import { useT } from '../i18n/ui';

const W = 300;
const H = 150;
const PAD = 20;
const ST_RANGE = 8; // semitones above and below the centre line
/**
 * Where each tone sits in the voice, in semitones from its middle. Curves carry
 * no height of their own (see pitch.ts), and a first tone drawn in the middle
 * would contradict the advice to keep it high.
 */
const HEIGHT: Record<Tone, number> = { 1: 4, 2: 0.5, 3: -1.5, 4: 0 };

const y = (st: number) => H / 2 - (Math.max(-ST_RANGE, Math.min(ST_RANGE, st)) / ST_RANGE) * (H / 2 - 10);
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

/** Learner's pitch (semitones around its mean) drawn over the tone as natives say it. */
export function ContourChart({ target, contour, live = [] }: { target: Tone; contour: number[]; live?: number[] }) {
  const { t } = useT();
  const path = (values: number[]) =>
    values.map((v, i) => `${i === 0 ? 'M' : 'L'}${PAD + (i * (W - 2 * PAD)) / (values.length - 1)} ${y(v + HEIGHT[target])}`).join(' ');
  const voice = (values: number[]) => {
    if (values.length < 2) return '';
    const m = mean(values);
    return path(values.map((v) => v - m));
  };
  return (
    <>
      <svg className="contour-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="10" x2={W - 10} y1={H * f} y2={H * f} className="art-guide" />
        ))}
        <path d={path(NATIVE_TONES[target].pitch)} className={`contour-target tone-stroke-${target}`} />
        {contour.length > 1 ? <path d={voice(contour)} className="contour-voice" /> : <path d={voice(live)} className="contour-voice is-live" />}
      </svg>
      <p className="chart-key">
        <span>
          <svg viewBox="0 0 26 10" aria-hidden="true">
            <path d="M6 5H20" className={`contour-target tone-stroke-${target}`} />
          </svg>
          {t('chartModel')}
        </span>
        <span>
          <svg viewBox="0 0 26 10" aria-hidden="true">
            <path d="M3 5H23" className="contour-voice" />
          </svg>
          {t('you')}
        </span>
      </p>
    </>
  );
}
