import { useState } from 'react';
import { getLesson, lessonItems, units, type Lesson } from '../content';
import { primeSpeech } from '../engine/speech';
import { dueCards } from '../engine/srs';
import { useT } from '../i18n/ui';
import { currentStreak, isLessonUnlocked, nextLessonId, todayXp, useStore } from '../state/store';
import { IconCheck, IconFlame, IconLock, IconReview, IconStar } from '../ui/icons';
import { Sheet } from '../ui/Sheet';
import { Word, Zh } from '../ui/Word';

interface HomeProps {
  onStartLesson: (lessonId: string) => void;
  onStartReview: () => void;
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

export function Home({ onStartLesson, onStartReview }: HomeProps) {
  const { t, l } = useT();
  const state = useStore();
  const [open, setOpen] = useState<Lesson | null>(null);
  const [lockedHint, setLockedHint] = useState<string | null>(null);

  const streak = currentStreak(state);
  const xp = todayXp(state);
  const goal = state.settings.dailyGoal;
  const due = dueCards(state.cards, Date.now()).length;
  const nextId = nextLessonId(state);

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

      {units.map((unit, u) => (
        <section key={unit.id} className={`unit ${unit.comingSoon ? 'unit-soon' : ''}`}>
          <div className="unit-head">
            <span className="eyebrow">{t('unit', { n: u + 1 })}</span>
            <h2 className="unit-title">{l(unit.title)}</h2>
            <p className="unit-sub">{unit.comingSoon ? t('comingSoon') : l(unit.subtitle)}</p>
          </div>
          {!unit.comingSoon && (
            <ol className="path">
              {unit.lessons.map((id) => {
                const lesson = getLesson(id);
                const done = state.lessons[id];
                const unlocked = isLessonUnlocked(state, id);
                const current = id === nextId && unlocked;
                return (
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
                      {done ? (
                        <span className="stars" aria-label={`${done.stars} / 3`}>
                          {[1, 2, 3].map((n) => (
                            <span key={n} className={`star ${n <= done.stars ? 'star-on' : ''}`}>
                              <IconStar size={14} filled={n <= done.stars} />
                            </span>
                          ))}
                        </span>
                      ) : current ? (
                        <span className="lesson-go">{t('start')}</span>
                      ) : null}
                    </button>
                  </li>
                );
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
