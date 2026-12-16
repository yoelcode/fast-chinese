import { useCallback } from 'react';
import { spokenForm } from '../content';
import { spokenText } from '../engine/essentials';
import { speak } from '../engine/speech';
import { useStore } from '../state/store';
import { IconSound } from './icons';

/** Returns a function that says Chinese text at the learner's chosen speed. */
export function usePlay(): (text: string) => Promise<void> {
  const slow = useStore().settings.slowAudio;
  // A bare particle (了, 吗) is said inside its example sentence: voices misread it alone.
  return useCallback((text: string) => speak(spokenForm(spokenText(text)), slow ? 0.6 : 0.85), [slow]);
}

interface AudioButtonProps {
  text: string;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export function AudioButton({ text, label, size = 'md' }: AudioButtonProps) {
  const play = usePlay();
  return (
    <button type="button" className={`audio-btn audio-${size}`} aria-label={label} onClick={() => void play(text)}>
      <IconSound size={size === 'lg' ? 34 : size === 'md' ? 22 : 18} />
    </button>
  );
}
