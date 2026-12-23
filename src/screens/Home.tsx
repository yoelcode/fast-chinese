import { useState } from 'react';
import { getLesson, lessonItems, readingsAfter, units, type Lesson } from '../content';
import { primeSpeech } from '../engine/speech';
import { dueCards } from '../engine/srs';
import { applyUpdate, useUpdateReady } from '../engine/update';
import { useT } from '../i18n/ui';
import { currentStreak, isLessonUnlocked, isReadingUnlocked, nextLessonId, todayXp, useStore } from '../state/store';
import { IconBook, IconCheck, IconDownload, IconFlame, IconLock, IconReview, IconStar } from '../ui/icons';
import { Sheet } from '../ui/Sheet';
import { Word, Zh } from '../ui/Word';

interface HomeProps {
  onStartLesson: (lessonId: string) => void;
  onStartReview: () => void;
  onStartReading: (readingId: string) => void;
  onStartTest: (unitId: string) => void;
}

function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} / 3`}>
      {[1, 2, 3].map((k) => (
        <span key={k} className={`star ${k <= n ? 'star-on' : ''}`}>
          <IconStar size={14} filled={k <= n} />
        </span>
      ))}
    </span>
  );
}

function GoalRing({ value, goal }: { value: number; goal: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const ratio = Math.min(1, value / goal);
  return (
    <svg className={`ring ${ratio >= 1 ? 'ring-done' : ''}`} width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
      <circle cx="34" cy="34" r={r} className="ring-track" />
      <circle cx="34" cy="34" r={r} className="ring-value" strokeDasharray={c} strokeDashoffset={c * (1 - ratio)} transform="rotate(-90 34 34)" />
      {ratio >= 1 ? (
        <path d="m25 34.500 6 6 12-12.500" className="ring-check" />
      ) : (
        <text x="34" y="39" textAnchor="middle" className="ring-text">
          {value}
        </text>
      )}
    </svg>
  );
}

export function Home({ onStartLesson, onStartReview, onStartReading, onStartTest }: HomeProps) {
  const { t, l } = useT();
  const state = useStore();
  const [open, setOpen] = useState<Lesson | null>(null);
  const updateReady = useUpdateReady();
  const [lockedHint, setLockedHint] = useState<string | null>(null);

  const streak = currentStreak(state);
  const xp = todayXp(state);
  const goal = state.settings.dailyGoal;
  const due = dueCards(state.cards, Date.now()).length;
  const nextId = nextLessonId(state);

  const pickReading = (id: string, after: string) => {
    if (isReadingUnlocked(state, after)) {
      primeSpeech();
      onStartReading(id);
    } else {
      setLockedHint(id);
      window.setTimeout(() => setLockedHint((h) => (h === id ? null : h)), 2200);
    }
  };

  const pick = (lesson: Lesson) => {
    if (isLessonUnlocked(state, lesson.id)) {
      setOpen(lesson);
    } else {
      setLockedHint(lesson.id);
      window.setTimeout(() => setLockedHint((id) => (id === lesson.id ? null : id)), 2200);
    }
  };

  const openItems = open ? lessonItems(open) : [];
  const openWords = openItems.filter((i) => i.kind === 'word');
  const openSentences = openItems.filter((i) => i.kind === 'sentence');

  return (
    <div className="screen">
      <header className="top">
        <h1 className="brand">
          <span className="brand-seal" lang="zh-Hans" aria-hidden="true">
            中
          </span>
          {t('appName')}
        </h1>
        <span className={`streak-pill ${streak > 0 ? 'is-on' : ''}`} title={streak === 1 ? t('streakOne') : t('streakDays', { n: streak })}>
          <IconFlame size={18} />
          {streak}
        </span>
      </header>

      {updateReady && (
        <button type="button" className="card review-cta update-cta" onClick={applyUpdate}>
          <IconDownload size={22} />
          <span>{t('updateReady')}</span>
          <span className="review-cta-arrow">{t('updateApply')}</span>
        </button>
      )}

      <section className="card today">
        <GoalRing value={xp} goal={goal} />
        <div className="today-text">
          <span className="eyebrow">{t('dailyGoal')}</span>
          <strong className="today-title">{xp >= goal ? t('goalDone') : t('xpToday', { xp, goal })}</strong>
          <span className="today-sub">
            {streak === 0 ? t('streakNone') : streak === 1 ? t('streakOne') : t('streakDays', { n: streak })}
          </span>
        </div>
      </section>

      {due > 0 && (
        <button
          type="button"
          className="card review-cta"
          onClick={() => {
            primeSpeech();
            onStartReview();
          }}
        >
          <IconReview size={22} />
          <span>{due === 1 ? t('reviewDueOne') : t('reviewDue', { n: due })}</span>
          <span className="review-cta-arrow" aria-hidden="true">
            →
          </span>
        </button>
      )}

      {state.settings.knowsSome && Object.keys(state.lessons).length < 3 && <p className="card knows-tip">{t('knowsSomeTip')}</p>}

      {units.map((unit, u) => (
        <section key={unit.id} className={`unit ${unit.comingSoon ? 'unit-soon' : ''}`}>
          <div className="unit-head">
            <span className="eyebrow">{t('unit', { n: u + 1 })}</span>
            <h2 className="unit-title">{l(unit.title)}</h2>
            <p className="unit-sub">{unit.comingSoon ? t('comingSoon') : l(unit.subtitle)}</p>
            {!unit.comingSoon && u > 0 && unit.lessons.some((id) => !state.lessons[id]) && (
              <button
                type="button"
                className="chip unit-test"
                onClick={() => {
                  primeSpeech();
                  onStartTest(unit.id);
                }}
              >
                {t('testOut')}
              </button>
            )}
          </div>
          {!unit.comingSoon && (
            <ol className="path">
              {unit.lessons.map((id) => {
                const lesson = getLesson(id);
                const done = state.lessons[id];
                const unlocked = isLessonUnlocked(state, id);
                const current = id === nextId && unlocked;
                const readingNodes = readingsAfter(id).map((r) => {
                  const rDone = state.readings[r.id];
                  const rOpen = isReadingUnlocked(state, id);
                  return (
                    <li key={r.id} className="path-item">
                      <button
                        type="button"
                        className={`lesson lesson-reading ${rDone ? 'is-done' : ''} ${rOpen ? '' : 'is-locked'}`}
                        onClick={() => pickReading(r.id, id)}
                        aria-disabled={!rOpen}
                      >
                        <span className="lesson-node">
                          {rOpen ? <IconBook size={22} /> : <IconLock size={20} />}
                          {rDone && (
                            <span className="lesson-tick">
                              <IconCheck size={12} />
                            </span>
                          )}
                        </span>
                        <span className="lesson-text">
                          <span className="lesson-title">{l(r.title)}</span>
                          <span className="lesson-sub">{lockedHint === r.id ? t('locked') : t('readingSub', { n: r.questions.length })}</span>
                        </span>
                        {rDone && <Stars n={rDone.stars} />}
                      </button>
                    </li>
                  );
                });
                return [
                  <li key={id} className="path-item">
                    <button
                      type="button"
                      className={`lesson ${done ? 'is-done' : ''} ${current ? 'is-current' : ''} ${unlocked ? '' : 'is-locked'}`}
                      onClick={() => pick(lesson)}
                      aria-disabled={!unlocked}
                    >
                      <span className={`lesson-node ${lesson.glyph.length > 1 ? 'is-pair' : ''}`}>
                        {unlocked ? <Zh>{lesson.glyph}</Zh> : <IconLock size={20} />}
                        {done && (
                          <span className="lesson-tick">
                            <IconCheck size={12} />
                          </span>
                        )}
                      </span>
                      <span className="lesson-text">
                        <span className="lesson-title">{l(lesson.title)}</span>
                        <span className="lesson-sub">{lockedHint === id ? t('locked') : l(lesson.subtitle)}</span>
                      </span>
                      {done ? <Stars n={done.stars} /> : current ? <span className="lesson-go">{t('start')}</span> : null}
                    </button>
                  </li>,
                  ...readingNodes,
                ];
              })}
            </ol>
          )}
        </section>
      ))}

      {nextId === null && <p className="hint center">{t('allDone')}</p>}

      {open && (
        <Sheet onClose={() => setOpen(null)} label={l(open.title)}>
          <div className="lesson-sheet-head">
            <span className={`lesson-node lesson-node-lg ${open.glyph.length > 1 ? 'is-pair' : ''}`}>
              <Zh>{open.glyph}</Zh>
            </span>
            <div>
              <h2 className="sheet-title">{l(open.title)}</h2>
              <p className="sheet-text">
                {[
                  openWords.length > 0 ? t('lessonWords', { n: openWords.length }) : null,
                  openSentences.length > 0 ? t('lessonSentences', { n: openSentences.length }) : null,
                  t('lessonMinutes', { n: Math.max(3, Math.round(openItems.length * 0.6)) }),
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          </div>
          <span className="eyebrow">{t('youWillLearn')}</span>
          <ul className="preview">
            {openWords.slice(0, 8).map((item) => (
              <li key={item.id} className="preview-item">
                <Word hanzi={item.hanzi} pinyin={item.pinyin} size="sm" />
              </li>
            ))}
          </ul>
          <div className="sheet-actions">
            <button
              type="button"
              className="btn btn-primary"
              autoFocus
              onClick={() => {
                const id = open.id;
                primeSpeech();
                setOpen(null);
                onStartLesson(id);
              }}
            >
              {state.lessons[open.id] ? t('practiceAgain') : t('start')}
            </button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
