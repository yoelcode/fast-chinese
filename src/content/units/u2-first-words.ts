import type { Item, Lesson, Unit, Reading } from '../types';

export const unit: Unit = {
  id: 'u2',
  title: { es: 'Primeras palabras', en: 'First words' },
  subtitle: { es: 'Saludar, presentarte y decir de dónde eres', en: 'Greet, introduce yourself, say where you are from' },
  lessons: ['l-hello', 'l-people', 'l-countries'],
};

export const items: Item[] = [
  // ── l-hello ──────────────────────────────────────────────
  {
    id: 'nihao',
    hanzi: '你好',
    pinyin: 'nǐ hǎo',
    kind: 'word',
    meaning: { es: 'hola', en: 'hello' },
    note: {
      es: 'Literalmente «tú bien». Dos terceros tonos seguidos: el primero sube, se dice «ní hǎo».',
      en: 'Literally "you good". Two third tones in a row: the first one rises, so say "ní hǎo".',
    },
  },
  {
    id: 'xiexie',
    hanzi: '谢谢',
    pinyin: 'xiè xie',
    kind: 'word',
    meaning: { es: 'gracias', en: 'thank you' },
    note: {
      es: 'Recuerda: x = una s sonriendo. Algo como «sie-sie», cayendo.',
      en: 'Remember: x = "sh" with a smile. Roughly "shyeh-shyeh", falling.',
    },
  },
  {
    id: 'bukeqi',
    hanzi: '不客气',
    pinyin: 'bú kè qi',
    kind: 'word',
    meaning: { es: 'de nada', en: "you're welcome" },
    note: {
      es: 'Literalmente «no (seas) cortés»: no hace falta tanta ceremonia.',
      en: 'Literally "don\'t (be) polite": no need for ceremony.',
    },
  },
  {
    id: 'zaijian',
    hanzi: '再见',
    pinyin: 'zài jiàn',
    kind: 'word',
    meaning: { es: 'adiós', en: 'goodbye' },
    note: {
      es: 'Literalmente «otra vez ver»: igual que «hasta la vista».',
      en: 'Literally "again see": just like "see you again".',
    },
  },
  {
    id: 'duibuqi',
    hanzi: '对不起',
    pinyin: 'duì bu qǐ',
    kind: 'word',
    meaning: { es: 'perdón, lo siento', en: 'sorry' },
    note: {
      es: 'Para disculparte de verdad. Apréndela como un solo bloque.',
      en: 'A real apology. Learn it as one single chunk.',
    },
  },
  {
    id: 'meiguanxi',
    hanzi: '没关系',
    pinyin: 'méi guān xi',
    kind: 'word',
    meaning: { es: 'no pasa nada', en: "it's OK, never mind" },
    note: {
      es: 'La respuesta natural a 对不起. Literalmente «no hay relación».',
      en: 'The natural reply to 对不起. Literally "there is no relation".',
    },
  },
  {
    id: 's-ni-hao-ma',
    hanzi: '你好吗？',
    pinyin: 'nǐ hǎo ma',
    kind: 'sentence',
    tokens: ['你', '好', '吗'],
    meaning: { es: '¿Cómo estás?', en: 'How are you?' },
  },
  {
    id: 's-xiexie-mama',
    hanzi: '谢谢妈妈！',
    pinyin: 'xiè xie mā ma',
    kind: 'sentence',
    tokens: ['谢谢', '妈妈'],
    meaning: { es: '¡Gracias, mamá!', en: 'Thanks, Mom!' },
  },

  // ── l-people ─────────────────────────────────────────────
  {
    id: 'wo',
    hanzi: '我',
    pinyin: 'wǒ',
    kind: 'word',
    meaning: { es: 'yo', en: 'I, me' },
    note: {
      es: 'Sirve para «yo», «me» y «mí»: los pronombres nunca cambian de forma.',
      en: 'One form for "I" and "me": pronouns never change.',
    },
  },
  {
    id: 'ni',
    hanzi: '你',
    pinyin: 'nǐ',
    kind: 'word',
    meaning: { es: 'tú', en: 'you' },
    note: {
      es: 'La parte izquierda 亻 es «persona»: aparece en muchos caracteres sobre gente.',
      en: 'The left part 亻 means "person": it shows up in many characters about people.',
    },
  },
  {
    id: 'ta-he',
    hanzi: '他',
    pinyin: 'tā',
    kind: 'word',
    meaning: { es: 'él', en: 'he' },
    note: {
      es: 'Con 亻 (persona) a la izquierda.',
      en: 'With 亻 (person) on the left.',
    },
  },
  {
    id: 'ta-she',
    hanzi: '她',
    pinyin: 'tā',
    kind: 'word',
    meaning: { es: 'ella', en: 'she' },
    note: {
      es: 'Suena igual que 他. Solo cambia la escritura: aquí la izquierda es 女 (mujer).',
      en: 'Sounds exactly like 他. Only the writing differs: the left part is 女 (woman).',
    },
  },
  {
    id: 'women',
    hanzi: '我们',
    pinyin: 'wǒ men',
    kind: 'word',
    meaning: { es: 'nosotros', en: 'we, us' },
    note: {
      es: '们 hace el plural de las personas: 你们 (vosotros / ustedes), 他们 (ellos).',
      en: '们 makes people plural: 你们 (you all), 他们 (they).',
    },
  },
  {
    id: 'shi',
    hanzi: '是',
    pinyin: 'shì',
    kind: 'word',
    meaning: { es: 'ser', en: 'to be' },
    note: {
      es: 'Sin conjugación: 我是, 你是, 他是. Se usa con sustantivos, no con adjetivos.',
      en: 'No conjugation: 我是, 你是, 他是. Used with nouns, not adjectives.',
    },
  },
  {
    id: 's-ta-shi-wo-baba',
    hanzi: '他是我爸爸。',
    pinyin: 'tā shì wǒ bà ba',
    kind: 'sentence',
    tokens: ['他', '是', '我', '爸爸'],
    meaning: { es: 'Él es mi papá.', en: 'He is my dad.' },
  },
  {
    id: 's-ta-shi-wo-mama',
    hanzi: '她是我妈妈。',
    pinyin: 'tā shì wǒ mā ma',
    kind: 'sentence',
    tokens: ['她', '是', '我', '妈妈'],
    meaning: { es: 'Ella es mi mamá.', en: 'She is my mom.' },
  },
  {
    id: 's-women-hen-hao',
    hanzi: '我们很好。',
    pinyin: 'wǒ men hěn hǎo',
    kind: 'sentence',
    tokens: ['我们', '很', '好'],
    meaning: { es: 'Estamos muy bien.', en: 'We are very well.' },
  },
  {
    id: 's-wo-hen-hao',
    hanzi: '我很好。',
    pinyin: 'wǒ hěn hǎo',
    kind: 'sentence',
    tokens: ['我', '很', '好'],
    meaning: { es: 'Estoy bien.', en: "I'm fine." },
  },

  // ── l-countries ──────────────────────────────────────────
  {
    id: 'bu',
    hanzi: '不',
    pinyin: 'bù',
    kind: 'word',
    meaning: { es: 'no', en: 'not, no' },
    note: {
      es: 'Va delante del verbo. Ante otro cuarto tono sube: 不是 se dice «bú shì».',
      en: 'Goes before the verb. Before another fourth tone it rises: 不是 is said "bú shì".',
    },
  },
  {
    id: 'ren',
    hanzi: '人',
    pinyin: 'rén',
    kind: 'word',
    meaning: { es: 'persona', en: 'person' },
    picto: 'person',
    note: {
      es: 'Nació como una persona vista de perfil; hoy parece alguien caminando. País + 人 = nacionalidad.',
      en: 'It began as a person seen in profile; today it looks like someone walking. Country + 人 = nationality.',
    },
  },
  {
    id: 'zhongguo',
    hanzi: '中国',
    pinyin: 'Zhōng guó',
    kind: 'word',
    meaning: { es: 'China', en: 'China' },
    note: {
      es: '中 (centro: imagina una flecha clavada en el centro de la diana) + 国 (país) = «el país del centro».',
      en: '中 (middle: picture an arrow through the centre of a target) + 国 (country) = "the Middle Kingdom".',
    },
  },
  {
    id: 'xibanya',
    hanzi: '西班牙',
    pinyin: 'Xī bān yá',
    kind: 'word',
    meaning: { es: 'España', en: 'Spain' },
    note: {
      es: 'Los caracteres solo imitan el sonido: «Si-pan-ya» ≈ España.',
      en: 'The characters only copy the sound: "Shee-ban-ya" ≈ España.',
    },
  },
  {
    id: 'meiguo',
    hanzi: '美国',
    pinyin: 'Měi guó',
    kind: 'word',
    meaning: { es: 'Estados Unidos', en: 'United States' },
    note: {
      es: '美 (bello) + 国 (país). «Měi» imita la «me» de América.',
      en: '美 (beautiful) + 国 (country). "Měi" copies the "me" in America.',
    },
  },
  {
    id: 'ye',
    hanzi: '也',
    pinyin: 'yě',
    kind: 'word',
    meaning: { es: 'también', en: 'also, too' },
    note: {
      es: 'Siempre delante del verbo, nunca al final: 我也是 = yo también (lo soy).',
      en: 'Always before the verb, never at the end: 我也是 = me too.',
    },
  },
  {
    id: 's-wo-shi-xibanya-ren',
    hanzi: '我是西班牙人。',
    pinyin: 'wǒ shì Xī bān yá rén',
    kind: 'sentence',
    tokens: ['我', '是', '西班牙', '人'],
    meaning: { es: 'Soy español.', en: 'I am Spanish.' },
  },
  {
    id: 's-wo-bu-shi-zhongguo-ren',
    hanzi: '我不是中国人。',
    pinyin: 'wǒ bú shì Zhōng guó rén',
    kind: 'sentence',
    tokens: ['我', '不', '是', '中国', '人'],
    meaning: { es: 'No soy chino.', en: 'I am not Chinese.' },
  },
  {
    id: 's-ni-shi-meiguo-ren-ma',
    hanzi: '你是美国人吗？',
    pinyin: 'nǐ shì Měi guó rén ma',
    kind: 'sentence',
    tokens: ['你', '是', '美国', '人', '吗'],
    meaning: { es: '¿Eres estadounidense?', en: 'Are you American?' },
  },
  {
    id: 's-ta-ye-shi-zhongguo-ren',
    hanzi: '他也是中国人。',
    pinyin: 'tā yě shì Zhōng guó rén',
    kind: 'sentence',
    tokens: ['他', '也', '是', '中国', '人'],
    meaning: { es: 'Él también es chino.', en: 'He is Chinese too.' },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-hello',
    glyph: '你好',
    title: { es: 'Hola y gracias', en: 'Hello and thank you' },
    subtitle: { es: 'Seis expresiones que usarás cada día', en: 'Six expressions you will use every day' },
    tips: [
      {
        title: { es: 'Aprende en bloques', en: 'Learn in chunks' },
        body: {
          es: 'Las expresiones más usadas se aprenden enteras, como una sola palabra. No las traduzcas pieza a pieza: **oye, repite en voz alta y úsalas**.\n\nRepetir en voz alta justo después del audio (hacer de «sombra») es uno de los trucos más rápidos para fijar la pronunciación.',
          en: 'The most common expressions are learned whole, like single words. Do not translate them piece by piece: **listen, repeat aloud and use them**.\n\nRepeating aloud right after the audio ("shadowing") is one of the fastest ways to lock in pronunciation.',
        },
      },
      {
        title: { es: 'Dos terceros tonos', en: 'Two third tones' },
        art: 'sandhi',
        body: {
          es: 'Cuando dos terceros tonos van seguidos, el primero se convierte en segundo. Se escribe **nǐ hǎo**, pero se dice **ní hǎo**. Tu oído lo hará solo si imitas el audio.',
          en: 'When two third tones meet, the first becomes a second tone. It is written **nǐ hǎo** but said **ní hǎo**. Your ear will do it by itself if you copy the audio.',
        },
      },
    ],
    items: ['nihao', 'xiexie', 'bukeqi', 'zaijian', 'duibuqi', 'meiguanxi', 's-ni-hao-ma', 's-xiexie-mama'],
    write: ['好'],
    unlocks: 'h-confucius',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 'xiexie' },
          { speaker: 'b', item: 'bukeqi', gap: { wrong: ['duibuqi', 'nihao'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 'duibuqi' },
          { speaker: 'b', item: 'meiguanxi', gap: { wrong: ['bukeqi', 'nihao'] } },
        ],
      },
    ],
  },
  {
    id: 'l-people',
    glyph: '我',
    title: { es: 'Yo, tú, él, ella', en: 'I, you, he, she' },
    subtitle: { es: 'Pronombres y el verbo ser', en: 'Pronouns and the verb to be' },
    tips: [
      {
        title: { es: 'Gramática de bolsillo', en: 'Pocket-size grammar' },
        body: {
          es: 'El orden es el del español: **sujeto + verbo + objeto**.\n\nLos verbos no se conjugan nunca: 是 vale para soy, eres, es, somos… Y «mi papá» puede ser simplemente 我爸爸: con la familia no hace falta nada más.',
          en: 'Word order is the same as English: **subject + verb + object**.\n\nVerbs never conjugate: 是 covers am, are, is… And "my dad" can simply be 我爸爸: with family, nothing else is needed.',
        },
      },
    ],
    items: [
      'wo',
      'ni',
      'ta-he',
      'ta-she',
      'women',
      'shi',
      's-ta-shi-wo-baba',
      's-ta-shi-wo-mama',
      's-women-hen-hao',
      's-wo-hen-hao',
    ],
    write: ['我', '他'],
    toneDrills: 2,
    unlocks: 'h-qin',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 'nihao' },
          { speaker: 'b', item: 's-ni-hao-ma' },
          { speaker: 'a', item: 's-wo-hen-hao', gap: { wrong: ['s-ta-shi-wo-baba', 's-ta-shi-wo-mama'] } },
        ],
      },
    ],
  },
  {
    id: 'l-countries',
    glyph: '中国',
    title: { es: '¿De dónde eres?', en: 'Where are you from?' },
    subtitle: { es: 'Países, negar y preguntar', en: 'Countries, negatives and questions' },
    tips: [
      {
        title: { es: 'Negar y preguntar', en: 'Negatives and questions' },
        body: {
          es: 'Para **negar**, pon 不 delante del verbo: 我**不**是.\n\nPara **preguntar** (sí o no), deja la frase igual y añade 吗 al final: 你是中国人**吗**？ Sin cambiar el orden y sin signo de apertura.',
          en: 'To **negate**, put 不 before the verb: 我**不**是.\n\nTo ask a **yes/no question**, keep the sentence as it is and add 吗 at the end: 你是中国人**吗**？ No change in word order.',
        },
      },
    ],
    items: [
      'bu',
      'ren',
      'zhongguo',
      'xibanya',
      'meiguo',
      'ye',
      's-wo-shi-xibanya-ren',
      's-wo-bu-shi-zhongguo-ren',
      's-ni-shi-meiguo-ren-ma',
      's-ta-ye-shi-zhongguo-ren',
    ],
    write: ['人', '中'],
    unlocks: 'h-silk',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-ni-shi-meiguo-ren-ma' },
          { speaker: 'b', item: 's-wo-shi-xibanya-ren', gap: { wrong: ['s-ta-ye-shi-zhongguo-ren', 's-wo-bu-shi-zhongguo-ren'] } },
        ],
      },
    ],
    rolePlay: {
      scene: {
        es: 'Primer día de clase en Pekín. Vienes de España y una compañera se acerca a saludarte.',
        en: 'First day of class in Beijing. You are from Spain, and a classmate comes over to say hello.',
      },
      you: 'b',
      lines: [
        { speaker: 'a', item: 'nihao' },
        { speaker: 'b', item: 'nihao' },
        { speaker: 'a', item: 's-ni-shi-meiguo-ren-ma' },
        { speaker: 'b', item: 's-wo-shi-xibanya-ren' },
      ],
    },
  },
];

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [];
