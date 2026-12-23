import { useState } from 'react';
import type { Lang } from '../content';
import { translate, type StringKey } from '../i18n/ui';
import { finishOnboarding, updateSettings, useStore } from '../state/store';
import { IconCheck } from '../ui/icons';
import { InstallHint } from '../ui/InstallHint';

const GOALS: { xp: number; minutes: number; label: StringKey }[] = [
  { xp: 15, minutes: 5, label: 'goalCasual' },
  { xp: 30, minutes: 10, label: 'goalRegular' },
  { xp: 50, minutes: 20, label: 'goalIntense' },
];

export function Onboarding() {
  const lang = useStore().settings.lang;
  const [goal, setGoal] = useState(30);
  const [knowsSome, setKnowsSome] = useState(false);
  const t = (key: StringKey, vars?: Record<string, string | number>) => translate(lang, key, vars);
  const setLang = (next: Lang) => updateSettings({ lang: next });

  return (
    <div className="onboarding">
      <div className="onboarding-body">
        <div className="seal seal-hero" lang="zh-Hans" aria-hidden="true">
          中
        </div>
        <h1 className="onboarding-title">{t('obTitle')}</h1>
        <p className="lead">{t('obLead')}</p>

        <InstallHint t={t} />

        <ul className="points">
          {(['obPoint1', 'obPoint2', 'obPoint3'] as const).map((k) => (
            <li key={k}>
              <IconCheck size={18} />
              {t(k)}
            </li>
          ))}
        </ul>

        <span className="eyebrow">{t('obLanguage')}</span>
        <div className="segmented segmented-wide" role="group" aria-label={t('obLanguage')}>
          <button type="button" className={lang === 'es' ? 'is-active' : ''} aria-pressed={lang === 'es'} onClick={() => setLang('es')}>
            Español
          </button>
          <button type="button" className={lang === 'en' ? 'is-active' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
            English
          </button>
        </div>

        <span className="eyebrow">{t('obLevel')}</span>
        <div className="segmented segmented-wide" role="group" aria-label={t('obLevel')}>
          <button type="button" className={!knowsSome ? 'is-active' : ''} aria-pressed={!knowsSome} onClick={() => setKnowsSome(false)}>
            {t('obLevelZero')}
          </button>
          <button type="button" className={knowsSome ? 'is-active' : ''} aria-pressed={knowsSome} onClick={() => setKnowsSome(true)}>
            {t('obLevelSome')}
          </button>
        </div>

        <span className="eyebrow">{t('obGoal')}</span>
        <div className="goal-options" role="group" aria-label={t('obGoal')}>
          {GOALS.map((g) => (
            <button key={g.xp} type="button" className={`goal-option ${goal === g.xp ? 'is-active' : ''}`} aria-pressed={goal === g.xp} onClick={() => setGoal(g.xp)}>
              <strong>{t(g.label)}</strong>
              <span>{t('goalMinutes', { n: g.minutes })}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="step-footer">
        <button type="button" className="btn btn-primary" onClick={() => finishOnboarding(lang, goal, knowsSome)}>
          {t('obStart')}
        </button>
      </div>
    </div>
  );
}
