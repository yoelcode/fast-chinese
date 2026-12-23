import { useCallback } from 'react';
import { spokenForm } from '../content';
import { spokenText } from '../engine/essentials';
import { NORMAL_RATE, preloadClips, speak } from '../engine/speech';
import { useStore } from '../state/store';
import { IconSound } from './icons';

export const SLOW_RATE = 0.6;

/** Fetches the voice of these texts before they are needed. */
export function preloadAudio(texts: string[]): void {
  preloadClips(texts.map((text) => spokenForm(spokenText(text))));
}

/** Returns a function that says Chinese text at the learner's chosen speed. */
export function usePlay(): (text: string) => Promise<void> {
  const slow = useStore().settings.slowAudio;
  // A bare particle (了, 吗) is said inside its example sentence: voices misread it alone.
  return useCallback((text: string) => speak(spokenForm(spokenText(text)), slow ? SLOW_RATE : NORMAL_RATE), [slow]);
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
