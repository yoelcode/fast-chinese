import type { Tone } from '../engine/pinyin';

/** Pitch contours on a 0–100 box (y grows downwards: 10 = high voice, 90 = low voice). */
const CONTOURS: Record<1 | 2 | 3 | 4, string> = {
  1: 'M12 18 H88',
  2: 'M14 62 Q52 56 86 14',
  3: 'M12 52 Q40 104 58 78 T88 34',
  4: 'M16 12 Q46 34 84 88',
};

const MARKS: Record<1 | 2 | 3 | 4, string> = { 1: 'ā', 2: 'á', 3: 'ǎ', 4: 'à' };

/** One tone contour, used inside buttons and legends. */
export function ToneGlyph({ tone, size = 44 }: { tone: Tone; size?: number }) {
  if (tone === 5) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="56" r="9" className="tone-fill-5" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path d={CONTOURS[tone]} className={`tone-stroke tone-stroke-${tone}`} />
    </svg>
  );
}

/** The four tones side by side on a shared pitch scale. */
export function ToneChart() {
  const tones = [1, 2, 3, 4] as const;
  return (
    <svg className="art tone-chart" viewBox="0 0 440 170" role="img" aria-label="ā á ǎ à">
      {[18, 54, 90].map((y) => (
        <line key={y} x1="8" x2="432" y1={y + 10} y2={y + 10} className="art-guide" />
      ))}
      {tones.map((tone, i) => (
        <g key={tone} transform={`translate(${12 + i * 106} 10)`}>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <path d={CONTOURS[tone]} className={`tone-stroke tone-stroke-${tone}`} />
          </svg>
          <text x="50" y="128" textAnchor="middle" className={`art-label tone-text-${tone}`}>
            {MARKS[tone]}
          </text>
          <text x="50" y="150" textAnchor="middle" className="art-caption">
            {tone}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** nǐ hǎo → ní hǎo: the first of two third tones becomes a second tone. */
export function SandhiArt() {
  return (
    <div className="art sandhi">
      <div className="sandhi-pair">
        <ToneGlyph tone={3} size={52} />
        <ToneGlyph tone={3} size={52} />
        <span className="sandhi-text">
          <span className="tone-3">nǐ</span> <span className="tone-3">hǎo</span>
        </span>
      </div>
      <span className="sandhi-arrow" aria-hidden="true">
        →
      </span>
      <div className="sandhi-pair">
        <ToneGlyph tone={2} size={52} />
        <ToneGlyph tone={3} size={52} />
        <span className="sandhi-text">
          <span className="tone-2">ní</span> <span className="tone-3">hǎo</span>
        </span>
      </div>
    </div>
  );
}
