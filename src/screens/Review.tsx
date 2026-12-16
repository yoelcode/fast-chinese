import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { essentialItems, findItem, getItem, getLesson, lessonOrder, type Item } from '../content';
import { coverage, formatPercent, knownWords } from '../engine/essentials';
import { stripTones } from '../engine/pinyin';
import { primeSpeech } from '../engine/speech';
import { DAY, dueCards, strength, type Card } from '../engine/srs';
import { useT, type Translator } from '../i18n/ui';
import { useStore } from '../state/store';
import { AudioButton, usePlay } from '../ui/audio';
import { useEssentials } from '../ui/essentials';
import { useFrequency } from '../ui/frequency';
import { IconChevron, IconEye, IconMic } from '../ui/icons';
import { Sheet } from '../ui/Sheet';
import { Word } from '../ui/Word';

function when(card: Card, now: number, t: Translator['t']): string {
  const diff = card.due - now;
  if (diff <= 0) return t('now');
  if (diff < 60 * 60 * 1000) return t('inMinutes', { n: Math.max(1, Math.round(diff / 60000)) });
  if (diff < DAY) return t('inHours', { n: Math.round(diff / (60 * 60 * 1000)) });
  const days = Math.round(diff / DAY);
  return days === 1 ? t('tomorrow') : t('inDays', { n: days });
}

/** Lowercase, no accents, no tone marks, no spaces: so "nihao", "ni hao" and "nǐ hǎo" all match. */
const fold = (text: string) =>
  stripTones(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[\s'’]/g, '')
    .toLowerCase();

function matches(item: Item, query: string): boolean {
  if (!query) return true;
  const q = fold(query);
  return (
    item.hanzi.includes(query.trim()) ||
    fold(item.pinyin).includes(q) ||
    fold(item.meaning.es).includes(q) ||
    fold(item.meaning.en).includes(q)
  );
}

/** Every item in course order, for the "everything" phrasebook view. The Essentials' own items follow once loaded. */
const courseItems: Item[] = lessonOrder.flatMap((id) => getLesson(id).items.map(getItem));

/** Full-screen card to show a word or sentence to someone, for example a waiter. */
function ShowCard({ item, onClose }: { item: Item; onClose: () => void }) {
  const { l } = useT();
  const chars = Array.from(item.hanzi).length;
  const perLine = chars <= 4 ? chars : Math.ceil(chars / 2);
  const size = `min(${Math.floor(84 / perLine)}vw, ${chars <= 2 ? 180 : 120}px)`;
  return createPortal(
    <button type="button" className="show-card" onClick={onClose}>
      <span className="show-zh" lang="zh-Hans" style={{ fontSize: size }}>
        {item.hanzi}
      </span>
      <span className="show-py" lang="zh-Latn">
        {item.pinyin}
      </span>
      <span className="show-meaning">{l(item.meaning)}</span>
    </button>,
    document.body,
  );
}

interface ReviewProps {
  onStartReview: () => void;
  onOpenTrainer: () => void;
  onOpenEssentials: () => void;
}

/** The way into the Essentials: how much of spoken Chinese the learner's words already cover. */
function EssentialsCard({ onOpen }: { onOpen: () => void }) {
  const { t, lang } = useT();
  const { cards } = useStore();
  const freq = useFrequency();
  const ready = useEssentials() === 'ready';
  // `ready` is a dependency on purpose: Essentials cards only resolve once their content has loaded.
  const known = useMemo(() => knownWords(cards), [cards, ready]);
  // Until the frequency table and the Essentials words arrive (a moment after start-up) the number is a dash.
  const share = freq && ready ? coverage(known, freq) : null;
  return (
    <button type="button" className="card essentials-card" onClick={onOpen}>
      <span className="essentials-card-head">
        <span className="tool-text">
          <strong>{t('essentials')}</strong>
          <span className="today-sub">{t('essentialsSub')}</span>
        </span>
        <span className="essentials-card-num">{share === null ? '–' : formatPercent(share, lang)}</span>
        <IconChevron size={18} />
      </span>
      <span
        className="progress progress-thin"
        role="progressbar"
        aria-label={t('coverage')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={share === null ? undefined : Math.round(share * 100)}
      >
        <span className="progress-fill" style={{ width: `${(share ?? 0) * 100}%` }} />
      </span>
    </button>
  );
}

export function Review({ onStartReview, onOpenTrainer, onOpenEssentials }: ReviewProps) {
  const { t, l } = useT();
  const state = useStore();
  const play = usePlay();
  const essentialsStatus = useEssentials();
  const [query, setQuery] = useState('');
  // New learners see the whole course: it is already a usable phrasebook.
  const [scope, setScope] = useState<'mine' | 'all'>(() => (Object.keys(state.cards).length === 0 ? 'all' : 'mine'));
  const [open, setOpen] = useState<Item | null>(null);
  const [showing, setShowing] = useState<Item | null>(null);
  const now = Date.now();
  const cards = Object.values(state.cards);
  const due = dueCards(state.cards, now);
  const upcoming = cards.filter((c) => c.due > now).sort((a, b) => a.due - b.due);

  const list = useMemo(() => {
    // Cards whose item has not loaded yet (an Essentials word, at start-up) are skipped until it has.
    const source =
      scope === 'all'
        ? [...courseItems, ...essentialItems]
        : [...cards].sort((a, b) => a.due - b.due).flatMap((c) => findItem(c.id) ?? []);
    return source.filter((item) => matches(item, query));
  }, [scope, cards, query, essentialsStatus]);

  return (
    <div className="screen">
      <header className="top">
        <h1 className="page-title">{t('reviewTitle')}</h1>
      </header>

      <EssentialsCard onOpen={onOpenEssentials} />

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

      <h2 className="section-title">{t('practiceTools')}</h2>
      <button type="button" className="card tool-card" onClick={onOpenTrainer}>
        <span className="tool-icon" aria-hidden="true">
          <IconMic size={22} />
        </span>
        <span className="tool-text">
          <strong>{t('toneTrainer')}</strong>
          <span className="today-sub">{t('toneTrainerSub')}</span>
        </span>
        <IconChevron size={18} />
      </button>

      <section>
        <h2 className="section-title">
          {scope === 'mine' ? t('wordBank') : t('phrasebook')} <span className="count">{list.length}</span>
        </h2>
        <div className="bank-tools">
          <input
            className="search"
            type="search"
            inputMode="search"
            placeholder={t('searchWords')}
            aria-label={t('searchWords')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="segmented" role="group" aria-label={t('phrasebook')}>
            {(['mine', 'all'] as const).map((s) => (
              <button key={s} type="button" className={scope === s ? 'is-active' : ''} aria-pressed={scope === s} onClick={() => setScope(s)}>
                {s === 'mine' ? t('scopeMine') : t('scopeAll')}
              </button>
            ))}
          </div>
        </div>
        <p className="hint">{t('phrasebookHint')}</p>
        {list.length === 0 && <p className="hint center">{query ? t('noMatches') : scope === 'mine' && cards.length > 0 ? null : t('noWordsYet')}</p>}
        <ul className="bank">
          {list.map((item) => {
            const card = state.cards[item.id];
            const s = card ? strength(card) : 0;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="bank-row"
                  onClick={() => {
                    setOpen(item);
                    void play(item.hanzi);
                  }}
                >
                  <Word hanzi={item.hanzi} pinyin={item.pinyin} size="sm" />
                  <span className="bank-meaning">{l(item.meaning)}</span>
                  {card && (
                    <span className="bank-meta">
                      <span className="bars" aria-hidden="true">
                        {[1, 2, 3, 4].map((n) => (
                          <span key={n} className={`bar ${n <= s ? 'bar-on' : ''}`} />
                        ))}
                      </span>
                      <span className="bank-when">{when(card, now, t)}</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {open && (
        <Sheet onClose={() => setOpen(null)} label={open.hanzi}>
          <div className="reader-word-sheet">
            <Word hanzi={open.hanzi} pinyin={open.pinyin} size={Array.from(open.hanzi).length > 5 ? 'md' : 'lg'} />
            <p className="reader-word-meaning">{l(open.meaning)}</p>
            {open.note && <p className="sheet-text">{l(open.note)}</p>}
            <AudioButton text={open.hanzi} label={t('listen')} size="md" />
          </div>
          <div className="sheet-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setShowing(open);
                setOpen(null);
              }}
            >
              <IconEye size={18} />
              {t('showIt')}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(null)}>
              {t('close')}
            </button>
          </div>
        </Sheet>
      )}

      {showing && <ShowCard item={showing} onClose={() => setShowing(null)} />}
    </div>
  );
}
