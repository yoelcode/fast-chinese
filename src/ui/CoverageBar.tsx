import { formatPercent } from '../engine/essentials';
import { useT } from '../i18n/ui';

interface CoverageBarProps {
  /** Share of speech (0–1) of the words known well; null while it is still loading. */
  solid: number | null;
  /** Share of speech (0–1) of every word seen, known well or not. */
  seen: number | null;
  className?: string;
}

/** Coverage as a bar: the words known well, in front of a lighter layer for the words only seen. */
export function CoverageBar({ solid, seen, className = '' }: CoverageBarProps) {
  const { t, lang } = useT();
  const width = (share: number | null) => `${Math.min(100, (share ?? 0) * 100)}%`;
  return (
    <span
      className={`progress progress-thin coverage-progress ${className}`}
      role="progressbar"
      aria-label={t('coverage')}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={solid === null ? undefined : Math.round(solid * 100)}
      aria-valuetext={solid === null ? undefined : formatPercent(solid, lang)}
    >
      <span className="progress-fill progress-fill-seen" style={{ width: width(seen) }} />
      <span className="progress-fill" style={{ width: width(solid) }} />
    </span>
  );
}
