/**
 * Decides when a learner starts and stops saying one syllable. Pure code over
 * chunks of sound, so it is tested without a microphone; mic.ts feeds it.
 *
 * Phones differ a lot in how loud they record (an iPhone can be ten times
 * quieter than a laptop), so "voice" means clearly louder than this room, not
 * louder than a fixed level.
 */

/** Voice is at least this many times louder than the room. */
const OVER_ROOM = 3.5;
/** Limits for that threshold: the hiss of a silent room, and a room as loud as speech. */
const [MIN_LEVEL, MAX_LEVEL] = [0.0035, 0.02];
/** Silence after the voice that ends the recording. Natives creak a third tone for almost as long. */
const TAIL_MS = 500;
/** Anything shorter is a click or the tap on the button, not a syllable. */
const SHORTEST_MS = 110;
/** Time to read the word and get ready, before giving up. */
const WAIT_MS = 6000;
/** Longest syllable, counted from when the voice starts. */
const VOICE_MS = 2500;
/** Kept from just before the voice: soft beginnings are below the threshold. */
const LEAD_MS = 130;

export const LONGEST_MS = WAIT_MS + VOICE_MS;

export const loudness = (chunk: Float32Array): number => {
  let sum = 0;
  for (let i = 0; i < chunk.length; i++) sum += chunk[i] * chunk[i];
  return Math.sqrt(sum / chunk.length);
};

export class SpeechGate {
  private chunks: Float32Array[] = [];
  private room = Infinity;
  /** Index of the first chunk with voice, or -1. */
  private start = -1;
  private voicedMs = 0;
  private silentMs = 0;
  private elapsed = 0;

  constructor(private sampleRate: number) {}

  /** Whether a chunk this loud is voice, by what has been heard of the room so far. */
  isVoice(level: number): boolean {
    return level > Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, this.room * OVER_ROOM));
  }

  /** Takes the next chunk (which must not be reused by the caller) and says what is going on. */
  push(chunk: Float32Array): 'waiting' | 'speaking' | 'done' {
    const ms = (chunk.length / this.sampleRate) * 1000;
    const level = loudness(chunk);
    // A microphone that is still starting delivers pure zeros: that is not the room.
    if (level > 1e-5) this.room = Math.min(this.room, level);
    this.chunks.push(chunk);
    this.elapsed += ms;

    if (this.isVoice(level)) {
      if (this.start < 0) this.start = this.chunks.length - 1;
      this.voicedMs += ms;
      this.silentMs = 0;
    } else if (this.start >= 0) {
      this.silentMs += ms;
      if (this.silentMs >= TAIL_MS) {
        if (this.voicedMs >= SHORTEST_MS) return 'done';
        this.start = -1;
        this.voicedMs = this.silentMs = 0;
      }
    }
    if (this.start < 0) return this.elapsed >= WAIT_MS ? 'done' : 'waiting';
    return (this.chunks.length - this.start) * ms >= VOICE_MS ? 'done' : 'speaking';
  }

  /** The sound from just before the voice to the end; empty when nobody spoke. */
  samples(): Float32Array {
    if (this.start < 0) return new Float32Array(0);
    const lead = Math.ceil(((LEAD_MS / 1000) * this.sampleRate) / this.chunks[0].length);
    const kept = this.chunks.slice(Math.max(0, this.start - lead));
    const out = new Float32Array(kept.reduce((n, c) => n + c.length, 0));
    let at = 0;
    for (const c of kept) {
      out.set(c, at);
      at += c.length;
    }
    return out;
  }
}
