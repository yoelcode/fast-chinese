import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { loadEssentials } from './content';
import { loadFrequency } from './engine/essentials';
import { setSfxEnabled } from './engine/sfx';
import { useT } from './i18n/ui';
import { Home } from './screens/Home';
import { Onboarding } from './screens/Onboarding';
import { Profile } from './screens/Profile';
import { Review } from './screens/Review';
import { Session, type SessionSource } from './session/Session';
import { useStore } from './state/store';
import { useEssentialsSettled } from './ui/essentials';
import { IconPath, IconReview, IconScroll, IconUser } from './ui/icons';

// The Essentials content is its own chunk, fetched at once: reviews may hold its words.
void loadEssentials().catch(() => undefined);

// Screens a learner opens now and then load on demand, keeping start-up light.
const loadHistory = () => import('./screens/History');
const loadReader = () => import('./screens/Reader');
const loadTrainer = () => import('./screens/ToneTrainer');
const loadEssentialsScreen = () => import('./screens/Essentials');
const History = lazy(() => loadHistory().then((m) => ({ default: m.History })));
const Reader = lazy(() => loadReader().then((m) => ({ default: m.Reader })));
const ToneTrainer = lazy(() => loadTrainer().then((m) => ({ default: m.ToneTrainer })));
// The screen and the frequency table arrive together, so it opens with its numbers in place.
const Essentials = lazy(() =>
  Promise.all([loadEssentialsScreen(), loadFrequency(), loadEssentials().catch(() => undefined)]).then(([m]) => ({ default: m.Essentials })),
);

type Tab = 'learn' | 'review' | 'history' | 'profile';

const TABS = [
  { id: 'learn', label: 'tabLearn', Icon: IconPath },
  { id: 'review', label: 'tabReview', Icon: IconReview },
  { id: 'history', label: 'tabHistory', Icon: IconScroll },
  { id: 'profile', label: 'tabProfile', Icon: IconUser },
] as const;

export function App() {
  const state = useStore();
  const { t } = useT();
  const [tab, setTab] = useState<Tab>('learn');
  const [session, setSession] = useState<SessionSource | null>(null);
  const [historyToOpen, setHistoryToOpen] = useState<string | null>(null);
  const [readingId, setReadingId] = useState<string | null>(null);
  const [trainer, setTrainer] = useState(false);
  const [essentials, setEssentials] = useState(false);
  const essentialsSettled = useEssentialsSettled();

  useEffect(() => {
    setSfxEnabled(state.settings.sound);
  }, [state.settings.sound]);

  useEffect(() => {
    document.documentElement.lang = state.settings.lang;
  }, [state.settings.lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, session, readingId, trainer, essentials]);

  // Fetch the on-demand screens once the first screen is up, so they open instantly (and offline).
  useEffect(() => {
    const id = setTimeout(() => {
      void loadHistory();
      void loadReader();
      void loadTrainer();
      void loadEssentialsScreen();
      void loadFrequency().catch(() => undefined);
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  const clearHistoryToOpen = useCallback(() => setHistoryToOpen(null), []);

  if (!state.onboarded) return <Onboarding />;

  if (trainer)
    return (
      <Suspense fallback={null}>
        <ToneTrainer onExit={() => setTrainer(false)} />
      </Suspense>
    );

  if (readingId)
    return (
      <Suspense fallback={null}>
        <Reader key={readingId} readingId={readingId} onExit={() => setReadingId(null)} />
      </Suspense>
    );

  if (session) {
    // A session builds its queue once, on mount: wait until a learner's
    // Essentials cards resolve (a blink, the content loads at start-up).
    if (!essentialsSettled) return null;
    return (
      <Session
        key={session.type === 'lesson' ? session.lessonId : session.type === 'test' ? `test-${session.unitId}` : session.type}
        source={session}
        onExit={(historyId) => {
          setSession(null);
          if (historyId) {
            setHistoryToOpen(historyId);
            setTab('history');
          }
        }}
      />
    );
  }

  // After an Essentials session the learner comes back here, to see the number grow.
  if (essentials)
    return (
      <Suspense fallback={null}>
        <Essentials
          onExit={() => setEssentials(false)}
          onLearn={(words) => setSession({ type: 'essentials', words })}
          onPractise={() => setSession({ type: 'essentials-review' })}
        />
      </Suspense>
    );

  return (
    <div className="app">
      {tab === 'learn' && (
        <Home
          onStartLesson={(lessonId) => setSession({ type: 'lesson', lessonId })}
          onStartReview={() => setSession({ type: 'review' })}
          onStartReading={setReadingId}
          onStartTest={(unitId) => setSession({ type: 'test', unitId })}
        />
      )}
      {tab === 'review' && (
        <Review onStartReview={() => setSession({ type: 'review' })} onOpenTrainer={() => setTrainer(true)} onOpenEssentials={() => setEssentials(true)} />
      )}
      {tab === 'history' && (
        <Suspense fallback={null}>
          <History openId={historyToOpen} onOpened={clearHistoryToOpen} />
        </Suspense>
      )}
      {tab === 'profile' && <Profile />}

      <nav className="tabbar" aria-label={t('appName')}>
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} type="button" className={`tab ${tab === id ? 'is-active' : ''}`} aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
            <Icon size={24} />
            <span>{t(label)}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
