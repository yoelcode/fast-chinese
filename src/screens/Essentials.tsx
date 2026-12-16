import { useMemo, useState } from 'react';
import {
  coverage,
  currentTier,
  essentialEntries,
  formatPercent,
  frequencyPer,
  knownWords,
  nextToLearn,
  PRACTICE_MIN,
  solidWords,
  tiers,
  type EssentialEntry,
  type FrequencyTable,
  type Tier,
} from '../engine/essentials';
import { primeSpeech } from '../engine/speech';
import { useT } from '../i18n/ui';
import { useStore } from '../state/store';
import { AudioButton } from '../ui/audio';
import { CoverageBar } from '../ui/CoverageBar';
import { useFrequency } from '../ui/frequency';
import { IconClose, IconInfo } from '../ui/icons';
import { Sheet } from '../ui/Sheet';
import { Word } from '../ui/Word';

interface EssentialsProps {
  onExit: () => void;
  /** Start a session that teaches these word ids. */
  onLearn: (wordIds: string[]) => void;
  onPractise: () => void;
}

/** The most frequent words of spoken Mandarin, the share of speech they cover, and the way to learn the next ones. */
export function Essentials({ onExit, onLearn, onPractise }: EssentialsProps) {
  const freq = useFrequency();
  if (!freq) return null; // App loads the table together with this screen: only a blink.
  return <EssentialsScreen freq={freq} onExit={onExit} onLearn={onLearn} onPractise={onPractise} />;
}

function EssentialsScreen({ freq, onExit, onLearn, onPractise }: EssentialsProps & { freq: FrequencyTable }) {
  const { t, lang } = useT();
  const { cards } = useStore();
  const list = essentialEntries();
  // Seen words decide what to teach next; words known well (consolidated in review) are what the meter counts.
  const known = useMemo(() => knownWords(cards), [cards]);
  const solid = useMemo(() => solidWords(cards), [cards]);
  const share = coverage(solid, freq);
  const seenShare = coverage(known, freq);
  const tierList = tiers(list, solid, freq);
  const [selected, setSelected] = useState(() => currentTier(tiers(list, known, freq)));
  const [about, setAbout] = useState(false);
  const [open, setOpen] = useState<EssentialEntry | null>(null);

  const next = nextToLearn(list, known);
  const knownCount = list.filter((e) => known.has(e.word.hanzi)).length;
  const tier = tierList[Math.min(selected, tierList.length - 1)];
  const tierLabel = (x: Tier) => (x.all ? t('tierAll', { n: x.size }) : t('tierTop', { n: x.size }));

  return (
    <div className="session essentials">
      <header className="session-head">
        <button type="button" className="icon-btn" aria-label={t('close')} onClick={onExit}>
          <IconClose />
        </button>
        <h1 className="reader-head-title">{t('essentials')}</h1>
        <button type="button" className="icon-btn" aria-label={t('coverageAbout')} onClick={() => setAbout(true)}>
          <IconInfo />
        </button>
      </header>

      <main className="essentials-body">
        <section className="card review-hero coverage-hero">
          <span className="review-count">{formatPercent(share, lang)}</span>
          <span className="coverage-lead">{t('coverageLead')}</span>
          <CoverageBar solid={share} seen={seenShare} className="coverage-bar" />
          {seenShare > share && <p className="hint coverage-seen">{t('coverageSeen', { p: formatPercent(seenShare, lang) })}</p>}
          {next.length > 0 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                primeSpeech();
                onLearn(next.map((w) => w.id));
              }}
            >
              {next.length === 1 ? t('learnWord') : t('learnWords', { n: next.length })}
            </button>
          ) : (
            <p className="hint">{t('essentialsAllKnown')}</p>
          )}
          {knownCount >= PRACTICE_MIN && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                primeSpeech();
                onPractise();
              }}
            >
              {t('practiseEssentials')}
            </button>
          )}
        </section>

        <h2 className="section-title">{t('byFrequency')}</h2>
        <section className="card rows tier-list">
          {tierList.map((x, i) => (
            <button
              key={x.size}
              type="button"
              className={`row tier-row ${i === selected ? 'is-active' : ''}`}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              <span className="tier-text">
                <span>{tierLabel(x)}</span>
                <span className="today-sub">{t('tierShare', { p: formatPercent(x.share, lang) })}</span>
              </span>
              <span className="tier-count">
                {x.known}/{x.size}
              </span>
            </button>
          ))}
        </section>

        <h2 className="section-title">
          {tierLabel(tier)} <span className="count">{tier.known}/{tier.size}</span>
        </h2>
        <section className="card word-tiles">
          {list.slice(0, tier.size).map((e) => {
            const stage = solid.has(e.word.hanzi) ? 'known' : known.has(e.word.hanzi) ? 'seen' : 'new';
            const stageLabel = { known: t('wordKnown'), seen: t('wordSeen'), new: t('wordUnknown') }[stage];
            return (
              <button
                key={e.word.id}
                type="button"
                className={`word-tile ${stage === 'new' ? '' : `is-${stage}`}`}
                lang="zh-Hans"
                aria-label={`${e.word.hanzi}, ${e.word.pinyin}, ${e.word.meaning[lang]} (${stageLabel})`}
                onClick={() => setOpen(e)}
              >
                {e.word.hanzi}
              </button>
            );
          })}
        </section>
      </main>

      {about && (
        <Sheet onClose={() => setAbout(false)} label={t('coverageAbout')}>
          <h2 className="sheet-title">{t('coverageAbout')}</h2>
          <p className="sheet-text">{t('coverageInfoWords')}</p>
          <p className="sheet-text">{t('coverageInfoStages')}</p>
          <p className="sheet-text">{t('coverageInfoGoal')}</p>
          <p className="sheet-text">{t('coverageInfoLeftOut')}</p>
          <p className="hint">{t('coverageInfoSource')}</p>
          <div className="sheet-actions">
            <button type="button" className="btn btn-primary" onClick={() => setAbout(false)}>
              {t('close')}
            </button>
          </div>
        </Sheet>
      )}

      {open && <WordSheet entry={open} freq={freq} onClose={() => setOpen(null)} />}
    </div>
  );
}

function WordSheet({ entry, freq, onClose }: { entry: EssentialEntry; freq: FrequencyTable; onClose: () => void }) {
  const { t, l, lang } = useT();
  const { word, example } = entry;
  const rank = freq.rank.get(word.hanzi);
  const often = frequencyPer(freq.perMillion.get(word.hanzi) ?? 0);
  const number = (n: number) => n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-US');
  return (
    <Sheet onClose={onClose} label={word.hanzi}>
      <div className="reader-word-sheet">
        <Word hanzi={word.hanzi} pinyin={word.pinyin} size={Array.from(word.hanzi).length > 3 ? 'md' : 'lg'} />
        <p className="reader-word-meaning">{l(word.meaning)}</p>
        {rank && <p className="hint">{t('wordRank', { rank, n: often.n, per: number(often.per) })}</p>}
        {word.note && <p className="sheet-text">{l(word.note)}</p>}
        <AudioButton text={word.hanzi} label={t('listen')} size="md" />
      </div>
      <div className="essential-example">
        <span className="eyebrow">{t('inASentence')}</span>
        <div className="essential-example-row">
          <Word hanzi={example.hanzi} pinyin={example.pinyin} size="sm" />
          <AudioButton text={example.hanzi} label={t('listen')} size="sm" />
        </div>
        <p className="essential-example-meaning">{l(example.meaning)}</p>
      </div>
      <div className="sheet-actions">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          {t('close')}
        </button>
      </div>
    </Sheet>
  );
}
