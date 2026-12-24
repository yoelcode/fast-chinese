import { useEffect, useRef, useState } from 'react';
import type { Item } from '../content';
import { micStatus, recordSyllable } from '../engine/mic';
import { syllables, toneOf } from '../engine/pinyin';
import { analyseSyllable, passesFor, type Tone } from '../engine/pitch';
import { canRecognize, listen, stopSpeaking, type ListenError } from '../engine/speech';
import { equivalents, matchesSpeech } from '../engine/speechMatch';
import { knownVoice, rememberVoice } from '../engine/voiceRange';
import type { StringKey } from '../i18n/ui';

/**
 * How a spoken answer is checked.
 * melody  its tone, by pitch (one syllable, with the text in view)
 * words   its words, by speech recognition, which cannot hear a wrong tone
 * self    by the learner: no microphone or no recogniser
 * The two microphone checks never run together: Android gives the microphone to one at a time.
 */
export type VoiceMode = 'melody' | 'words' | 'self';

export interface Melody {
  target: Tone;
  /** The voice, in semitones. */
  contour: number[];
  /** The tone it sounded like, when it was not the target. */
  heard: Tone | null;
}

export interface VoiceCheck {
  mode: VoiceMode;
  phase: 'idle' | 'listening' | 'missed';
  /** What the recogniser understood, when it was not the answer. */
  heard: string | null;
  notice: StringKey | null;
  melody: Melody | null;
  start: () => void;
  /** The learner has finished speaking: check it now. */
  stop: () => void;
  /** Stop listening and forget what was said. */
  cancel: () => void;
}

/**
 * Only lone syllables. In longer words natives themselves bend the tones too
 * much for a fair verdict: see the result of WO-018 before trying again.
 */
function hasCheckableMelody(pinyin: string): boolean {
  const all = syllables(pinyin);
  return all.length === 1 && toneOf(all[0]) !== 5;
}

function firstMode(item: Item, wantMelody: boolean): VoiceMode {
  if (wantMelody && hasCheckableMelody(item.pinyin) && micStatus() === 'ok') return 'melody';
  return canRecognize() ? 'words' : 'self';
}

/**
 * Listens to one answer at a time; `onRight` fires when it is the expected one.
 * Once `locked` (answered some other way) it stops listening and says nothing more.
 */
export function useVoiceCheck(item: Item, wantMelody: boolean, locked: boolean, onRight: () => void): VoiceCheck {
  const [mode, setMode] = useState<VoiceMode>(() => firstMode(item, wantMelody));
  const [phase, setPhase] = useState<VoiceCheck['phase']>('idle');
  const [heard, setHeard] = useState<string | null>(null);
  const [notice, setNotice] = useState<StringKey | null>(null);
  const [melody, setMelody] = useState<Melody | null>(null);
  const session = useRef<{ stop(): void } | null>(null);
  /** Goes up whenever the current recording no longer matters. */
  const turn = useRef(0);
  const right = useRef(onRight);
  right.current = onRight;

  const cancel = () => {
    turn.current++;
    session.current?.stop();
    setPhase('idle');
  };

  useEffect(() => {
    if (locked) cancel();
    return cancel;
  }, [locked]);

  const giveUp = (denied: boolean) => {
    setNotice(denied ? 'micDenied' : null);
    setMode('self');
    setPhase('idle');
  };

  const start = () => {
    if (phase === 'listening' || mode === 'self') return;
    stopSpeaking(); // or the microphone hears the model
    setPhase('listening');
    const mine = ++turn.current;
    const stale = () => mine !== turn.current;
    setHeard(null);
    setNotice(null);
    setMelody(null);

    if (mode === 'melody') {
      const s = recordSyllable();
      session.current = s;
      s.result.then(
        ({ samples, sampleRate }) => {
          if (stale()) return;
          const { contour, guess, middle } = analyseSyllable(samples, sampleRate, knownVoice());
          if (!guess) {
            setNotice('trainerNoVoice');
            setPhase('missed');
            return;
          }
          const target = toneOf(item.pinyin) as Tone;
          if (middle !== null && guess.clear) rememberVoice(middle, guess.clear);
          const good = passesFor(guess, target);
          setMelody({ target, contour, heard: good ? null : guess.tone });
          setPhase(good ? 'idle' : 'missed');
          if (good) right.current();
        },
        (err: unknown) => !stale() && giveUp(err === 'denied'),
      );
      return;
    }

    const s = listen();
    session.current = s;
    s.result.then(
      (alternatives) => {
        if (stale()) return;
        if (equivalents(item).some((hanzi) => matchesSpeech(hanzi, alternatives))) {
          setPhase('idle');
          right.current();
        } else {
          setHeard(alternatives[0]);
          setPhase('missed');
        }
      },
      (err: ListenError) => {
        if (stale()) return;
        if (err === 'nothing') {
          setNotice('heardNothing');
          setPhase('missed');
        } else giveUp(err === 'denied');
      },
    );
  };

  return { mode, phase, heard, notice, melody, start, stop: () => session.current?.stop(), cancel };
}
