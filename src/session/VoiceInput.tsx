import { useT } from '../i18n/ui';
import { IconMic } from '../ui/icons';
import { toneHint } from '../ui/toneHint';
import type { VoiceCheck } from './useVoiceCheck';

/** The microphone button and, under it, what is happening or what was heard. */
export function VoiceInput({ check, idleHint, small = false }: { check: VoiceCheck; idleHint: string; small?: boolean }) {
  const { t } = useT();
  const { phase, heard, notice, melody } = check;
  const listening = phase === 'listening';
  const wrongTone = phase === 'missed' && melody?.heard;
  return (
    <>
      {wrongTone && (
        <div className="trainer-msg is-bad" role="status">
          <p>
            <strong>{t('trainerHeard', { n: wrongTone })}</strong>
          </p>
          <p>{t(toneHint(melody.target, wrongTone))}</p>
        </div>
      )}
      <button
        type="button"
        className={`mic ${small ? 'mic-small' : ''} ${listening ? 'is-listening' : ''}`}
        onClick={listening ? check.stop : check.start}
        aria-label={t('tapToSpeak')}
      >
        <IconMic size={small ? 26 : 34} />
      </button>
      <p className="hint voice-hint" aria-live="polite">
        {listening && t('listening')}
        {phase === 'idle' && idleHint}
        {wrongTone && t('tapToRepeat')}
        {phase === 'missed' && heard && (
          <>
            {t('heard')}{' '}
            <span className="zh" lang="zh-Hans">
              {heard}
            </span>
            . {t('tryAgain')}.
          </>
        )}
        {phase === 'missed' && !heard && !melody && notice && t(notice)}
      </p>
    </>
  );
}
