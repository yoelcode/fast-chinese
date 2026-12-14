import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { setSfxEnabled } from './engine/sfx';
import { useT } from './i18n/ui';
import { Home } from './screens/Home';
import { Onboarding } from './screens/Onboarding';
import { Profile } from './screens/Profile';
import { Review } from './screens/Review';
import { Session, type SessionSource } from './session/Session';
import { useStore } from './state/store';
import { IconPath, IconReview, IconScroll, IconUser } from './ui/icons';

// Screens a learner opens now and then load on demand, keeping start-up light.
const loadHistory = () => import('./screens/History');
const loadReader = () => import('./screens/Reader');
const loadTrainer = () => import('./screens/ToneTrainer');
const History = lazy(() => loadHistory().then((m) => ({ default: m.History })));
const Reader = lazy(() => loadReader().then((m) => ({ default: m.Reader })));
const ToneTrainer = lazy(() => loadTrainer().then((m) => ({ default: m.ToneTrainer })));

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

  useEffect(() => {
    setSfxEnabled(state.settings.sound);
  }, [state.settings.sound]);

  useEffect(() => {
    document.documentElement.lang = state.settings.lang;
  }, [state.settings.lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, session, readingId, trainer]);

  // Fetch the on-demand screens once the first screen is up, so they open instantly (and offline).
  useEffect(() => {
    const id = setTimeout(() => {
      void loadHistory();
      void loadReader();
      void loadTrainer();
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
    return (
      <Session
        key={session.type === 'lesson' ? session.lessonId : session.type === 'test' ? `test-${session.unitId}` : 'review'}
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
      {tab === 'review' && <Review onStartReview={() => setSession({ type: 'review' })} onOpenTrainer={() => setTrainer(true)} />}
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
