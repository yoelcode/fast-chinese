import { isInstalled, isIOS } from '../engine/platform';
import type { StringKey } from '../i18n/ui';
import { IconMore, IconShare } from './icons';

/** iPhone has no install button for web apps: these are the taps that do it. */
export function InstallHint({ t }: { t: (key: StringKey) => string }) {
  if (!isIOS || isInstalled()) return null;
  return (
    <section className="card install-hint" aria-label={t('installTitle')}>
      <strong>{t('installTitle')}</strong>
      <p className="install-why">{t('installWhy')}</p>
      <ol>
        <li>
          {t('installStep1')} <IconShare size={18} />
          <br />
          {t('installStep1b')} <IconMore size={18} />
        </li>
        <li>{t('installStep2')}</li>
        <li>{t('installStep3')}</li>
      </ol>
    </section>
  );
}
