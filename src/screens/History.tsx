import { useEffect, useState } from 'react';
import { HistoryArt } from '../art/HistoryArt';
import { history, lessons, type HistoryCard } from '../content';
import { useT } from '../i18n/ui';
import { useStore } from '../state/store';
import { AudioButton } from '../ui/audio';
import { IconLock } from '../ui/icons';
import { Sheet } from '../ui/Sheet';
import { Word } from '../ui/Word';

interface HistoryProps {
  /** Card to open straight away (coming from a lesson reward). */
  openId?: string | null;
  onOpened?: () => void;
}

export function History({ openId, onOpened }: HistoryProps) {
  const { t, l } = useT();
  const state = useStore();
  const [open, setOpen] = useState<HistoryCard | null>(null);
  const unlocked = (id: string) => state.settings.unlockAll || state.history.includes(id);
  const count = history.filter((h) => unlocked(h.id)).length;

  useEffect(() => {
    if (!openId) return;
    const card = history.find((h) => h.id === openId);
    if (card) setOpen(card);
    onOpened?.();
  }, [openId, onOpened]);

  return (
    <div className="screen">
      <header className="top">
        <h1 className="page-title">{t('historyTitle')}</h1>
        <span className="count-pill">{t('chaptersCount', { n: count, total: history.length })}</span>
      </header>
      <p className="lead">{t('historyLead')}</p>

      <ol className="timeline">
        {history.map((card) => {
          const isOpen = unlocked(card.id);
          const source = lessons.find((ls) => ls.unlocks === card.id);
          return (
            <li key={card.id} className={`timeline-item ${isOpen ? '' : 'is-locked'}`}>
              <span className="timeline-dot" aria-hidden="true" />
              {isOpen ? (
                <button type="button" className="card history-card" onClick={() => setOpen(card)}>
                  <HistoryArt art={card.art} className="history-thumb" />
                  <span className="history-text">
                    <span className="eyebrow">{l(card.era)}</span>
                    <span className="history-title">{l(card.title)}</span>
                  </span>
                </button>
              ) : (
                <div className="card history-card history-locked">
                  <span className="history-lock">
                    <IconLock size={20} />
                  </span>
                  <span className="history-text">
                    <span className="eyebrow">{l(card.era)}</span>
                    <span className="history-title">{source ? t('unlockWith', { lesson: l(source.title) }) : '…'}</span>
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {open && (
        <Sheet onClose={() => setOpen(null)} tall label={l(open.title)}>
          <article className="story">
            <HistoryArt art={open.art} className="story-art" />
            <span className="eyebrow">{l(open.era)}</span>
            <h2 className="story-title">{l(open.title)}</h2>
            {open.body.map((p, i) => (
              <p key={i} className="story-p">
                {l(p)}
              </p>
            ))}
            <div className="keyword">
              <span className="eyebrow">{t('keyword')}</span>
              <div className="keyword-row">
                <Word hanzi={open.keyword.hanzi} pinyin={open.keyword.pinyin} size="md" />
                <span className="keyword-meaning">{l(open.keyword.meaning)}</span>
                <AudioButton text={open.keyword.hanzi} label={t('listen')} size="sm" />
              </div>
            </div>
          </article>
          <div className="sheet-actions">
            <button type="button" className="btn btn-primary" onClick={() => setOpen(null)}>
              {t('close')}
            </button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
