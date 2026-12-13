import { findItem } from '../content';
import { primeSpeech } from '../engine/speech';
import { DAY, dueCards, strength, type Card } from '../engine/srs';
import { useT, type Translator } from '../i18n/ui';
import { useStore } from '../state/store';
import { usePlay } from '../ui/audio';
import { Word } from '../ui/Word';

function when(card: Card, now: number, t: Translator['t']): string {
  const diff = card.due - now;
  if (diff <= 0) return t('now');
  if (diff < 60 * 60 * 1000) return t('inMinutes', { n: Math.max(1, Math.round(diff / 60000)) });
  if (diff < DAY) return t('inHours', { n: Math.round(diff / (60 * 60 * 1000)) });
  const days = Math.round(diff / DAY);
  return days === 1 ? t('tomorrow') : t('inDays', { n: days });
}

export function Review({ onStartReview }: { onStartReview: () => void }) {
  const { t, l } = useT();
  const state = useStore();
  const play = usePlay();
  const now = Date.now();
  const cards = Object.values(state.cards);
  const due = dueCards(state.cards, now);
  const upcoming = cards.filter((c) => c.due > now).sort((a, b) => a.due - b.due);
  const bank = [...cards].sort((a, b) => a.due - b.due);

  return (
    <div className="screen">
      <header className="top">
        <h1 className="page-title">{t('reviewTitle')}</h1>
      </header>

      <section className="card review-hero">
        {due.length > 0 ? (
          <>
            <span className="review-count">{due.length}</span>
            <span className="review-count-label">{t('dueNow')}</span>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                primeSpeech();
                onStartReview();
              }}
            >
              {t('startReview')}
            </button>
          </>
        ) : (
          <>
            <span className="seal seal-sm" lang="zh-Hans" aria-hidden="true">
              好
            </span>
            <strong className="review-ok">{cards.length === 0 ? t('noWordsYet') : t('nothingDue')}</strong>
            {upcoming[0] && <span className="today-sub">{t('nextReview', { when: when(upcoming[0], now, t) })}</span>}
          </>
        )}
        <p className="hint">{t('reviewLead')}</p>
      </section>

      {bank.length > 0 && (
        <section>
          <h2 className="section-title">
            {t('wordBank')} <span className="count">{bank.length}</span>
          </h2>
          <ul className="bank">
            {bank.map((card) => {
              const item = findItem(card.id);
              if (!item) return null;
              const s = strength(card);
              return (
                <li key={card.id}>
                  <button type="button" className="bank-row" onClick={() => void play(item.hanzi)}>
                    <Word hanzi={item.hanzi} pinyin={item.pinyin} size="sm" />
                    <span className="bank-meaning">{l(item.meaning)}</span>
                    <span className="bank-meta">
                      <span className="bars" aria-hidden="true">
                        {[1, 2, 3, 4].map((n) => (
                          <span key={n} className={`bar ${n <= s ? 'bar-on' : ''}`} />
                        ))}
                      </span>
                      <span className="bank-when">{when(card, now, t)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
