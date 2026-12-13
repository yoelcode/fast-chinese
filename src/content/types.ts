/**
 * Content schema. Everything a learner sees in a lesson is data that follows
 * these types — lesson authors never touch the UI code.
 * Rules for authors live in factory/specs/content-spec.md and are enforced by
 * src/content/content.test.ts.
 */

export type Lang = 'es' | 'en';

/** A text in both supported interface languages. */
export interface L10n {
  es: string;
  en: string;
}

export type PictoKey =
  | 'person'
  | 'mouth'
  | 'sun'
  | 'moon'
  | 'mountain'
  | 'tree'
  | 'fire'
  | 'water'
  | 'bright';

export type TipArt = 'tones' | 'blocks' | 'compound' | 'sandhi';

/** A word, expression or sentence the learner must remember. */
export interface Item {
  /** Stable unique id. Never rename: progress is stored against it. */
  id: string;
  /** Simplified characters. Sentences may end with Chinese punctuation. */
  hanzi: string;
  /** One tone-marked syllable per character, separated by spaces: "nǐ hǎo". */
  pinyin: string;
  meaning: L10n;
  kind: 'word' | 'sentence';
  /** Sentences only: the words in order. Joined, they must equal `hanzi` minus punctuation. */
  tokens?: string[];
  /** Mnemonic, literal meaning or usage tip shown when the item is taught. */
  note?: L10n;
  /** Illustration shown on the teaching card. */
  picto?: PictoKey;
}

/** An explanation card shown before the practice starts. */
export interface Tip {
  title: L10n;
  body: L10n;
  art?: TipArt;
  /** Small examples rendered as hanzi + pinyin + meaning rows. */
  examples?: { hanzi: string; pinyin: string; meaning: L10n }[];
}

export interface Lesson {
  id: string;
  /** One or two characters shown inside the lesson node. */
  glyph: string;
  title: L10n;
  subtitle: L10n;
  tips: Tip[];
  /** Ids of new items, in teaching order. */
  items: string[];
  /** Characters practised stroke by stroke. Each must appear in the lesson items. */
  write?: string[];
  /** How many "which tone did you hear?" drills to add (single-syllable items only). */
  toneDrills?: number;
  /** History card unlocked on first completion. */
  unlocks: string;
}

export interface Unit {
  id: string;
  title: L10n;
  subtitle: L10n;
  lessons: string[];
  /** Planned but not yet authored: rendered as "coming soon". */
  comingSoon?: boolean;
}

export type HistoryArt =
  | 'oracle'
  | 'confucius'
  | 'qin'
  | 'han'
  | 'silk'
  | 'tang'
  | 'tea'
  | 'song'
  | 'ming';

export interface HistoryCard {
  id: string;
  art: HistoryArt;
  era: L10n;
  title: L10n;
  /** Two or three short paragraphs. */
  body: L10n[];
  /** A word worth keeping from this story. */
  keyword: { hanzi: string; pinyin: string; meaning: L10n };
}
