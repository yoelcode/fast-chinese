import { HistoryArt } from '../art/HistoryArt';
import { getHistory } from '../content';
import { useT } from '../i18n/ui';
import { Confetti } from '../ui/Confetti';
import { IconFlame, IconStar } from '../ui/icons';
import type { SessionOutcome } from './Session';

interface CompleteProps {
  result: SessionOutcome;
  onDone: (historyId?: string) => void;
}

/** The reward screen: seal stamp, stars, numbers, streak and the unlocked history card. */
export function Complete({ result, onDone }: CompleteProps) {
  const { t, l } = useT();
  const { outcome } = result;
  const percent = Math.round(result.accuracy * 100);
  const card = result.type === 'lesson' && result.outcome.unlockedHistory ? getHistory(result.outcome.unlockedHistory) : undefined;
  const stars = result.type === 'lesson' ? result.outcome.stars : 0;

  return (
    <div className="session complete">
      <Confetti />
      <div className="step-body complete-body">
        <div className="seal" aria-hidden="true" lang="zh-Hans">
          {result.type === 'lesson' ? '好' : '记'}
        </div>
        <h1 className="complete-title">{result.type === 'lesson' ? t('lessonComplete') : t('reviewComplete')}</h1>

        {result.type === 'lesson' && (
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
          <div className="stat">
            <span className="stat-value">{percent}%</span>
            <span className="stat-label">{t('accuracy')}</span>
          </div>
          {result.type === 'lesson' ? (
            <div className="stat">
              <span className="stat-value">{result.outcome.newWords}</span>
              <span className="stat-label">{t('newWords')}</span>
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

        {result.type === 'lesson' && result.outcome.newWords > 0 && <p className="hint">{t('reviewTomorrow')}</p>}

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
