import type { Step } from '../engine/exercises';

export type Result = 'correct' | 'wrong' | 'skip';

export interface AnswerExtra {
  /** The learner cannot speak right now: drop the remaining speaking steps. */
  muteSpeaking?: boolean;
  /** Asked to see the answer: it comes back later like a miss, but nothing was said wrong. */
  gaveUp?: boolean;
  /** Only the tone was checked, so only the tone is called right. */
  toneOnly?: boolean;
}

export interface StepProps<K extends Step['kind']> {
  step: Extract<Step, { kind: K }>;
  /** True once the step has been answered: inputs freeze, the feedback bar shows. */
  locked: boolean;
  onAnswer: (result: Result, extra?: AnswerExtra) => void;
}
