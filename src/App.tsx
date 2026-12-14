import { useCallback, useEffect, useState } from 'react';
import { setSfxEnabled } from './engine/sfx';
import { useT } from './i18n/ui';
import { History } from './screens/History';
import { Home } from './screens/Home';
import { Onboarding } from './screens/Onboarding';
import { Profile } from './screens/Profile';
import { Reader } from './screens/Reader';
import { ToneTrainer } from './screens/ToneTrainer';
import { Review } from './screens/Review';
import { Session, type SessionSource } from './session/Session';
import { useStore } from './state/store';
import { IconPath, IconReview, IconScroll, IconUser } from './ui/icons';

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

  const clearHistoryToOpen = useCallback(() => setHistoryToOpen(null), []);

  if (!state.onboarded) return <Onboarding />;

  if (trainer) return <ToneTrainer onExit={() => setTrainer(false)} />;

  if (readingId) return <Reader key={readingId} readingId={readingId} onExit={() => setReadingId(null)} />;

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
      {tab === 'history' && <History openId={historyToOpen} onOpened={clearHistoryToOpen} />}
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
