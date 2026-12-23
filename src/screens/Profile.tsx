import { useMemo, useRef, useState, type ReactNode } from 'react';
import { findItem, hanziChars, lessonOrder, type Lang } from '../content';
import { coverage, formatPercent, solidWords } from '../engine/essentials';
import { isInstalled, isIOS } from '../engine/platform';
import { strength } from '../engine/srs';
import { canRecognize, NORMAL_RATE, speakChecked, speechInfo, type SpeakOutcome } from '../engine/speech';
import { applyUpdate, checkForUpdate, useUpdateReady, type UpdateCheck } from '../engine/update';
import { SLOW_RATE } from '../ui/audio';
import { useT } from '../i18n/ui';
import {
  currentStreak,
  exportProgress,
  importProgress,
  levelOf,
  resetProgress,
  updateSettings,
  useStore,
  type Settings,
} from '../state/store';
import { useEssentials } from '../ui/essentials';
import { useFrequency } from '../ui/frequency';
import { IconDownload } from '../ui/icons';
import { InstallHint } from '../ui/InstallHint';
import { Sheet } from '../ui/Sheet';

const UPDATE_TEXT = { checking: 'updateChecking', latest: 'updateLatest', downloading: 'updateDownloading', failed: 'updateFailed' } as const;

/** Which version this is, and the button that brings the next one. */
function AppVersion() {
  const { t, lang } = useT();
  const ready = useUpdateReady();
  const [status, setStatus] = useState<UpdateCheck | 'checking' | null>(null);
  const date = new Date(__BUILT_AT__).toLocaleString(lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).replaceAll(' ', '\u00a0');

  const check = async () => {
    setStatus('checking');
    setStatus(await checkForUpdate());
  };

  return (
    <>
      <InstallHint t={t} />
      <section className="card rows" id="app-update">
        {ready ? (
          <button type="button" className="row row-btn row-update" onClick={applyUpdate}>
            <IconDownload size={20} />
            <span>{t('updateReady')}</span>
            <span className="review-cta-arrow">{t('updateApply')}</span>
          </button>
        ) : (
          <button type="button" className="row row-btn" onClick={() => void check()} disabled={status === 'checking'}>
            {t('updateCheck')}
          </button>
        )}
      </section>
      <div className="note install-why" role="status">
        {!ready && status && <p>{t(UPDATE_TEXT[status])}</p>}
        <p>{t('version', { v: __APP_VERSION__, date })}</p>
      </div>
    </>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="row">
      <span>{label}</span>
      <input type="checkbox" className="switch" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="row">
      <span>{label}</span>
      <div className="segmented" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={String(o.value)} type="button" className={o.value === value ? 'is-active' : ''} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Profile() {
  const { t, lang } = useT();
  const state = useStore();
  const { settings } = state;
  const freq = useFrequency();
  const ready = useEssentials() === 'ready';
  // `ready` is a dependency on purpose: Essentials cards only resolve once their content has loaded.
  const knownHanzi = useMemo(() => solidWords(state.cards), [state.cards, ready]);
  const file = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [test, setTest] = useState<SpeakOutcome | 'running' | null>(null);

  const runAudioTest = async () => {
    setTest('running');
    setTest(await speakChecked('你好', settings.slowAudio ? SLOW_RATE : NORMAL_RATE));
  };
  const info = speechInfo();

  const { level, into, span } = levelOf(state.xp);
  const set = (patch: Partial<Settings>) => updateSettings(patch);
  const lessonsDone = lessonOrder.filter((id) => state.lessons[id]).length;

  /** Each character met so far, with the strength of the strongest word that contains it. */
  const known = new Map<string, number>();
  for (const card of Object.values(state.cards)) {
    const item = findItem(card.id);
    if (!item) continue;
    for (const ch of hanziChars(item.hanzi)) known.set(ch, Math.max(known.get(ch) ?? 0, strength(card)));
  }

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fast-chinese-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const upload = async (f: File | undefined) => {
    if (!f) return;
    setMessage(importProgress(await f.text()) ? t('importOk') : t('importBad'));
  };

  return (
    <div className="screen">
      <header className="top">
        <h1 className="page-title">{t('tabProfile')}</h1>
      </header>

      <section className="card level-card">
        <div className="level-head">
          <strong className="level-name">{t('level', { n: level })}</strong>
          <span className="today-sub">{t('xpTotal', { n: state.xp })}</span>
        </div>
        <div className="progress progress-thin">
          <div className="progress-fill" style={{ width: `${(into / span) * 100}%` }} />
        </div>
        <span className="today-sub">{t('toNext', { n: span - into, level: level + 1 })}</span>
      </section>

      <section className="stat-grid">
        <div className="card stat">
          <span className="stat-value">{currentStreak(state)}</span>
          <span className="stat-label">{t('statStreak')}</span>
        </div>
        <div className="card stat">
          <span className="stat-value">{state.streak.best}</span>
          <span className="stat-label">{t('statBest')}</span>
        </div>
        <div className="card stat">
          <span className="stat-value">{Object.keys(state.cards).length}</span>
          <span className="stat-label">{t('statWords')}</span>
        </div>
        <div className="card stat">
          <span className="stat-value">
            {lessonsDone}/{lessonOrder.length}
          </span>
          <span className="stat-label">{t('statLessons')}</span>
        </div>
        <div className="card stat">
          <span className="stat-value">{freq && ready ? formatPercent(coverage(knownHanzi, freq), lang) : '–'}</span>
          <span className="stat-label">{t('coverage')}</span>
        </div>
      </section>

      {known.size > 0 && (
        <>
          <h2 className="section-title">
            {t('yourCharacters')} <span className="count">{known.size}</span>
          </h2>
          <section className="card char-grid" lang="zh-Hans" aria-label={t('yourCharacters')}>
            {[...known].map(([ch, s]) => (
              <span key={ch} className={`char-cell char-s${s}`}>
                {ch}
              </span>
            ))}
          </section>
          <p className="note">{t('charactersHint')}</p>
        </>
      )}

      <h2 className="section-title">{t('settings')}</h2>
      <section className="card rows">
        <Segmented<Lang>
          label={t('language')}
          value={settings.lang}
          options={[
            { value: 'es', label: 'Español' },
            { value: 'en', label: 'English' },
          ]}
          onChange={(lang) => set({ lang })}
        />
        <Segmented<number>
          label={t('dailyGoal')}
          value={settings.dailyGoal}
          options={[
            { value: 15, label: '15' },
            { value: 30, label: '30' },
            { value: 50, label: '50' },
          ]}
          onChange={(dailyGoal) => set({ dailyGoal })}
        />
        <Toggle label={t('setSpeaking')} checked={settings.speaking} onChange={(speaking) => set({ speaking })} />
        <Toggle label={t('setWriting')} checked={settings.writing} onChange={(writing) => set({ writing })} />
        <Toggle label={t('setSound')} checked={settings.sound} onChange={(sound) => set({ sound })} />
        <Toggle label={t('setSlow')} checked={settings.slowAudio} onChange={(slowAudio) => set({ slowAudio })} />
      </section>

      <section className="card rows" id="audio-test">
        <button type="button" className="row row-btn" onClick={() => void runAudioTest()} disabled={test === 'running'}>
          {t('audioTest')}
        </button>
      </section>
      {test && (
        <div className="note audio-report" role="status">
          <p>{test === 'running' ? t('audioTesting') : test === 'ok' ? t('audioOk') : t('audioFailed', { code: test })}</p>
          {test !== 'running' && info.lastSource === 'clip' && <p>{t('audioRecorded')}</p>}
          {test !== 'running' && info.lastSource === 'device' && (
            <>
              <p>{info.chosen ? t('audioVoice', { name: info.chosen }) : t('audioNoVoice', { n: info.voices })}</p>
              {(test !== 'ok' || !info.chosen) && <p>{t('audioHowTo')}</p>}
            </>
          )}
        </div>
      )}
      {settings.speaking && !canRecognize() && <p className="note">{t(isIOS && isInstalled() ? 'micInfoInstalled' : 'micInfo')}</p>}

      <h2 className="section-title">{t('data')}</h2>
      <section className="card rows">
        <button type="button" className="row row-btn" onClick={download}>
          {t('exportData')}
        </button>
        <button type="button" className="row row-btn" onClick={() => file.current?.click()}>
          {t('importData')}
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            void upload(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        <button type="button" className="row row-btn row-danger" onClick={() => setConfirmReset(true)}>
          {t('resetData')}
        </button>
      </section>
      {message && (
        <p className="note" role="status">
          {message}
        </p>
      )}

      <h2 className="section-title">{t('versionTitle')}</h2>
      <AppVersion />

      <h2 className="section-title">{t('testing')}</h2>
      <section className="card rows">
        <Toggle label={t('unlockAll')} checked={settings.unlockAll} onChange={(unlockAll) => set({ unlockAll })} />
      </section>

      <p className="note">
        {t('voiceCredits')}{' '}
        <a href="https://github.com/hugolpz/audio-cmn" target="_blank" rel="noreferrer">
          {t('voiceSource')}
        </a>
        {' · '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
          {t('voiceLicence')}
        </a>
      </p>

      {confirmReset && (
        <Sheet onClose={() => setConfirmReset(false)} label={t('resetData')}>
          <h2 className="sheet-title">{t('resetData')}</h2>
          <p className="sheet-text">{t('resetConfirm')}</p>
          <div className="sheet-actions">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
            >
              {t('resetYes')}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
              {t('cancel')}
            </button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
