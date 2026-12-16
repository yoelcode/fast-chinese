import { useEffect, useState } from 'react';
import { HistoryArt } from '../art/HistoryArt';
import { getHistory } from '../content';
import { formatPercent } from '../engine/essentials';
import { UNIT_TEST_PASS } from '../engine/exercises';
import { useT } from '../i18n/ui';
import { Confetti } from '../ui/Confetti';
import { IconFlame, IconStar } from '../ui/icons';
import type { SessionOutcome } from './Session';

interface CompleteProps {
  result: SessionOutcome;
  onDone: (historyId?: string) => void;
}

/** Counts from `from` to `to` once, easing out; jumps straight there when motion is reduced. */
function useCountUp(from: number, to: number, ms = 1100, delay = 450): number {
  const [value, setValue] = useState(from);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / ms));
      setValue(from + (to - from) * (1 - (1 - p) ** 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, ms, delay]);
  return value;
}

/** «Cobertura 38 % → 41 %»: the share of speech the learner has now seen, or now knows well, counting up. */
function CoverageGain({ before, after, label }: { before: number; after: number; label: string }) {
  const { lang } = useT();
  const shown = useCountUp(before, after);
  return (
    <p className="coverage-gain">
      <span className="eyebrow">{label}</span>
      <span className="sr-only">
        {formatPercent(before, lang)} → {formatPercent(after, lang)}
      </span>
      <span className="coverage-gain-nums" aria-hidden="true">
        <span className="coverage-gain-from">{formatPercent(before, lang)}</span>
        <span className="coverage-gain-arrow">→</span>
        <strong>{formatPercent(shown, lang)}</strong>
      </span>
    </p>
  );
}

/** The reward screen: seal stamp, stars, numbers, streak and the unlocked history card. */
export function Complete({ result, onDone }: CompleteProps) {
  const { t, l } = useT();
  const { outcome } = result;
  const percent = Math.round(result.accuracy * 100);
  const unlockedId =
    result.type === 'lesson' ? result.outcome.unlockedHistory : result.type === 'test' ? result.outcome.unlockedHistory[0] : null;
  const card = unlockedId ? getHistory(unlockedId) : undefined;
  const failedTest = result.type === 'test' && !result.outcome.passed;
  const stars = result.type === 'lesson' || result.type === 'reading' || result.type === 'essentials' ? result.outcome.stars : 0;
  const newWords = result.type === 'lesson' || result.type === 'essentials' ? result.outcome.newWords : 0;
  const seal = { lesson: '好', review: '记', reading: '读', test: failedTest ? '练' : '过', essentials: '词' }[result.type];
  const title = {
    essentials: t('essentialsComplete'),
    lesson: t('lessonComplete'),
    review: t('reviewComplete'),
    reading: t('readingComplete'),
    test: failedTest ? t('testFailed') : t('testPassed'),
  }[result.type];

  return (
    <div className="session complete">
      {!failedTest && <Confetti />}
      <div className="step-body complete-body">
        <div className="seal" aria-hidden="true" lang="zh-Hans">
          {seal}
        </div>
        <h1 className="complete-title">{title}</h1>

        {result.type === 'essentials' && result.coverage && <CoverageGain {...result.coverage} label={t('coverageGainSeen')} />}
        {result.type === 'review' && result.coverage && <CoverageGain {...result.coverage} label={t('coverageGainSolid')} />}

        {stars > 0 && (
          <div className="stars stars-lg" aria-label={`${stars} / 3`}>
            {[1, 2, 3].map((n) => (
              <span key={n} className={`star ${n <= stars ? 'star-on' : ''}`} style={{ animationDelay: `${0.25 + n * 0.14}s` }}>
                <IconStar size={38} filled={n <= stars} />
              </span>
            ))}
          </div>
        )}

        <div className="stat-row">
          <div className="stat">
            <span className="stat-value">+{outcome.xp}</span>
            <span className="stat-label">XP</span>
          </div>
          {result.type !== 'reading' && (
            <div className="stat">
              <span className="stat-value">{percent}%</span>
              <span className="stat-label">{t('accuracy')}</span>
            </div>
          )}
          {result.type === 'lesson' || result.type === 'essentials' ? (
            <div className="stat">
              <span className="stat-value">{newWords}</span>
              <span className="stat-label">{t('newWords')}</span>
            </div>
          ) : result.type === 'test' ? (
            <div className="stat">
              <span className="stat-value">{result.outcome.skipped}</span>
              <span className="stat-label">{t('lessonsSkipped')}</span>
            </div>
          ) : result.type === 'reading' ? (
            <div className="stat">
              <span className="stat-value">
                {result.outcome.correct}/{result.outcome.questions}
              </span>
              <span className="stat-label">{t('answersRight')}</span>
            </div>
          ) : (
            <div className="stat">
              <span className="stat-value">
                {result.outcome.remembered}/{result.outcome.reviewed}
              </span>
              <span className="stat-label">{t('remembered')}</span>
            </div>
          )}
        </div>

        {(outcome.streakGrew || outcome.goalReached) && (
          <p className="complete-streak">
            <IconFlame size={20} />
            {outcome.streakGrew ? t('streakGrewToast', { n: outcome.streak }) : t('goalReachedToast')}
          </p>
        )}

        {newWords > 0 && <p className="hint">{t('reviewTomorrow')}</p>}
        {failedTest && <p className="hint">{t('testFailedHint', { n: Math.round(UNIT_TEST_PASS * 100) })}</p>}

        {card && (
          <button type="button" className="unlock-card" onClick={() => onDone(card.id)}>
            <HistoryArt art={card.art} className="unlock-art" />
            <span className="unlock-text">
              <span className="eyebrow">{t('unlocked')}</span>
              <span className="unlock-title">{l(card.title)}</span>
              <span className="unlock-cta">{t('readNow')} →</span>
            </span>
          </button>
        )}
      </div>
      <div className="step-footer">
        <button type="button" className="btn btn-primary" autoFocus onClick={() => onDone()}>
          {t('continue')}
        </button>
      </div>
    </div>
  );
}
