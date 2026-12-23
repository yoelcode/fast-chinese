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
  /**
   * Words only: what the speech engine reads instead of `hanzi`, for a
   * character that voices may read with the wrong tone when it stands alone.
   * Use a homophone with one single reading: 差 (chà) is spoken as 岔.
   */
  say?: string;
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
  /** Short exchanges where the learner picks the missing reply. One is played per session. */
  dialogues?: Dialogue[];
  /** A conversation at the end of a unit where the learner says one side aloud, from memory. */
  rolePlay?: RolePlay;
}

/** One turn of a lesson dialogue. */
export interface DialogueLine {
  /** Who speaks: 'a' is shown on the left, 'b' on the right. */
  speaker: 'a' | 'b';
  /** Item id of what is said: a sentence or fixed expression taught in this lesson or earlier. */
  item: string;
  /**
   * Marks the line the learner completes, with the two wrong replies offered
   * beside it (item ids). Exactly one line per dialogue has it.
   */
  gap?: { wrong: [string, string] };
}

/** Two or three turns between two people; meaning comes from the exchange. */
export interface Dialogue {
  lines: DialogueLine[];
}

/**
 * A whole exchange played out loud. The app says one side; for each line of the
 * other side the learner sees only its meaning and says the Chinese from memory.
 */
export interface RolePlay {
  /** The situation, in one sentence. */
  scene: L10n;
  /** The speaker the learner plays. */
  you: 'a' | 'b';
  /** Four to six turns; every `item` is a sentence or expression already taught. */
  lines: { speaker: 'a' | 'b'; item: string }[];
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
  | 'ming'
  | 'pinyin'
  | 'wall'
  | 'chopsticks'
  | 'noodles'
  | 'money'
  | 'zodiac'
  | 'clock'
  | 'mooncake'
  | 'caravan'
  | 'compass'
  | 'canal';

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

/** One line of a graded reading: a sentence of narration or a turn in a dialogue. */
export interface ReadingLine {
  /** Who speaks, for dialogues. Omit for narration. */
  speaker?: L10n;
  /**
   * Words and punctuation in order. Every word must be the characters of an item
   * taught up to the reading's lesson: pinyin and meanings come from that item.
   */
  tokens: string[];
  translation: L10n;
}

export interface ReadingQuestion {
  question: L10n;
  /** Three answers in the learner's language; shuffled on screen. */
  options: L10n[];
  /** Index of the right answer in `options`. */
  answer: number;
}

/** A short story or dialogue that only uses words the learner already knows. */
export interface Reading {
  /** Stable unique id. Never rename: progress is stored against it. */
  id: string;
  /** Unlocked when this lesson is completed; only words taught up to it may appear. */
  after: string;
  title: L10n;
  /** One sentence of context shown before the text. */
  intro: L10n;
  lines: ReadingLine[];
  questions: ReadingQuestion[];
}

/**
 * One entry of the Essentials list: the most frequent words of spoken Mandarin,
 * practised in a mode of their own, outside the lesson path. The list is in
 * frequency order; a word's rank comes from src/content/frequency.ts.
 */
export interface Essential {
  /** Item id of the word: a course item, or a word defined in src/content/essentials/. */
  word: string;
  /** Item id of a short sentence that shows the word in everyday use. */
  example: string;
}
