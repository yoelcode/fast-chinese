import type { Item, L10n, Lesson, Unit, Reading, ReadingLine } from '../types';

export const unit: Unit = {
  id: 'u4',
  title: { es: 'Sobrevivir', en: 'Survival' },
  subtitle: { es: 'Comprar, pedir ayuda y responder', en: 'Buy things, ask for help and answer' },
  lessons: ['l-shopping', 'l-help', 'l-yes-no'],
};

export const items: Item[] = [
  {
    id: 'yao',
    hanzi: '要',
    pinyin: 'yào',
    kind: 'word',
    meaning: { es: 'querer', en: 'to want' },
    note: {
      es: 'La palabra para pedir cualquier cosa: 我要 + lo que quieres.',
      en: 'The word for ordering anything: 我要 + what you want.',
    },
  },
  {
    id: 'zhege',
    hanzi: '这个',
    pinyin: 'zhè ge',
    kind: 'word',
    meaning: { es: 'esto, este', en: 'this, this one' },
    note: {
      es: 'Señala y di 这个: funciona en cualquier tienda o restaurante.',
      en: 'Point and say 这个: it works in any shop or restaurant.',
    },
  },
  {
    id: 'nage',
    hanzi: '那个',
    pinyin: 'nà ge',
    kind: 'word',
    meaning: { es: 'eso, ese, aquel', en: 'that, that one' },
    note: {
      es: 'Lo que está lejos. 这 = aquí cerca, 那 = allí.',
      en: 'What is further away. 这 = near here, 那 = over there.',
    },
  },
  {
    id: 'duoshao',
    hanzi: '多少',
    pinyin: 'duō shao',
    kind: 'word',
    meaning: { es: 'cuánto', en: 'how much, how many' },
    note: {
      es: '多 (mucho) + 少 (poco): «¿mucho o poco?» = ¿cuánto?',
      en: '多 (many) + 少 (few): "many or few?" = how much?',
    },
  },
  {
    id: 'qian',
    hanzi: '钱',
    pinyin: 'qián',
    kind: 'word',
    meaning: { es: 'dinero', en: 'money' },
    note: {
      es: 'La izquierda 钅 es «metal»: las monedas eran de metal.',
      en: 'The left part 钅 means "metal": coins were made of metal.',
    },
  },
  {
    id: 'you',
    hanzi: '有',
    pinyin: 'yǒu',
    kind: 'word',
    meaning: { es: 'tener, haber', en: 'to have, there is' },
    note: {
      es: 'Un solo verbo para «tener» y «hay».',
      en: 'One verb for both "to have" and "there is".',
    },
  },
  {
    id: 'meiyou',
    hanzi: '没有',
    pinyin: 'méi yǒu',
    kind: 'word',
    meaning: { es: 'no tener, no hay', en: 'not have, there is no' },
    note: {
      es: 'La única excepción: 有 se niega con 没, nunca con 不.',
      en: 'The one exception: 有 is negated with 没, never with 不.',
    },
  },
  {
    id: 's-wo-yao-zhege',
    hanzi: '我要这个。',
    pinyin: 'wǒ yào zhè ge',
    kind: 'sentence',
    tokens: ['我', '要', '这个'],
    meaning: { es: 'Quiero esto.', en: 'I want this one.' },
  },
  {
    id: 's-zhege-duoshao-qian',
    hanzi: '这个多少钱？',
    pinyin: 'zhè ge duō shao qián',
    kind: 'sentence',
    tokens: ['这个', '多少', '钱'],
    meaning: { es: '¿Cuánto cuesta esto?', en: 'How much is this?' },
  },
  {
    id: 's-wo-meiyou-qian',
    hanzi: '我没有钱。',
    pinyin: 'wǒ méi yǒu qián',
    kind: 'sentence',
    tokens: ['我', '没有', '钱'],
    meaning: { es: 'No tengo dinero.', en: 'I have no money.' },
  },
  {
    id: 's-wo-yao-he-cha',
    hanzi: '我要喝茶。',
    pinyin: 'wǒ yào hē chá',
    kind: 'sentence',
    tokens: ['我', '要', '喝', '茶'],
    meaning: { es: 'Quiero beber té.', en: 'I want to drink tea.' },
  },
  {
    id: 's-ni-yao-zhege-ma',
    hanzi: '你要这个吗？',
    pinyin: 'nǐ yào zhè ge ma',
    kind: 'sentence',
    tokens: ['你', '要', '这个', '吗'],
    meaning: { es: '¿Quieres esto?', en: 'Do you want this one?' },
  },

  // ── l-help ───────────────────────────────────────────────
  {
    id: 'qing',
    hanzi: '请',
    pinyin: 'qǐng',
    kind: 'word',
    meaning: { es: 'por favor', en: 'please' },
    note: {
      es: 'Abre cualquier petición: 请 + verbo. Suena «ching» (q = ch con soplo de aire), en tercer tono.',
      en: 'Opens any request: 请 + verb. Sounds like "ching" said with a smile, with a dipping tone.',
    },
  },
  {
    id: 'bang',
    hanzi: '帮',
    pinyin: 'bāng',
    kind: 'word',
    meaning: { es: 'ayudar', en: 'to help' },
    note: {
      es: 'b = tu p, sin aire: suena «pang», alto y plano. 帮我 = ayúdame: «me» va detrás, sin más.',
      en: 'b is the unaspirated p of "spy": "bahng", high and flat. 帮我 = help me.',
    },
  },
  {
    id: 'dong',
    hanzi: '懂',
    pinyin: 'dǒng',
    kind: 'word',
    meaning: { es: 'entender', en: 'to understand' },
    note: {
      es: 'A la izquierda 忄, el «corazón»: piensa que entender se siente por dentro. 我不懂 es tu frase salvavidas.',
      en: 'On the left, 忄 "heart": think of understanding as something you feel inside. 我不懂 is your lifeline.',
    },
  },
  {
    id: 'hui',
    hanzi: '会',
    pinyin: 'huì',
    kind: 'word',
    meaning: { es: 'saber (hacer)', en: 'can, know how to' },
    note: {
      es: 'Saber hacer algo que se aprende: un idioma, nadar, conducir. Suena «juei» (h = jota suave), cayendo.',
      en: 'Know how to do something you learned: a language, swimming, driving. Sounds like "hway", falling.',
    },
  },
  {
    id: 'shuo',
    hanzi: '说',
    pinyin: 'shuō',
    kind: 'word',
    meaning: { es: 'hablar, decir', en: 'to speak, to say' },
    note: {
      es: 'A la izquierda 讠, «palabra»: la misma pieza que en 请 y 谢谢. 说中文 = hablar chino.',
      en: 'On the left, 讠 "speech": the same piece as in 请 and 谢谢. 说中文 = to speak Chinese.',
    },
  },
  {
    id: 'zhongwen',
    hanzi: '中文',
    pinyin: 'Zhōng wén',
    kind: 'word',
    meaning: { es: 'chino (idioma)', en: 'Chinese (language)' },
    note: {
      es: 'El 中 de 中国 + 文, «escritura, lengua»: el idioma chino.',
      en: 'The 中 of 中国 + 文 "writing, language": the Chinese language.',
    },
  },
  {
    id: 'yidian',
    hanzi: '一点',
    pinyin: 'yì diǎn',
    kind: 'word',
    meaning: { es: 'un poco', en: 'a little' },
    note: {
      es: 'Literalmente «un punto». Aquí 一 se dice yì porque le sigue un tercer tono (en Pekín oirás 一点儿, con «r» final).',
      en: 'Literally "one dot". Here 一 is said yì because a third tone follows (in Beijing you will hear 一点儿, with a final "r").',
    },
  },
  {
    id: 's-qing-bang-wo',
    hanzi: '请帮我。',
    pinyin: 'qǐng bāng wǒ',
    kind: 'sentence',
    tokens: ['请', '帮', '我'],
    meaning: { es: 'Ayúdeme, por favor.', en: 'Please help me.' },
  },
  {
    id: 's-wo-bu-dong',
    hanzi: '我不懂。',
    pinyin: 'wǒ bù dǒng',
    kind: 'sentence',
    tokens: ['我', '不', '懂'],
    meaning: { es: 'No entiendo.', en: "I don't understand." },
  },
  {
    id: 's-wo-hui-shuo-yidian-zhongwen',
    hanzi: '我会说一点中文。',
    pinyin: 'wǒ huì shuō yì diǎn Zhōng wén',
    kind: 'sentence',
    tokens: ['我', '会', '说', '一点', '中文'],
    meaning: { es: 'Hablo un poco de chino.', en: 'I speak a little Chinese.' },
  },
  {
    id: 's-ni-hui-shuo-zhongwen-ma',
    hanzi: '你会说中文吗？',
    pinyin: 'nǐ huì shuō Zhōng wén ma',
    kind: 'sentence',
    tokens: ['你', '会', '说', '中文', '吗'],
    meaning: { es: '¿Hablas chino?', en: 'Do you speak Chinese?' },
  },

  // ── l-yes-no ─────────────────────────────────────────────
  {
    id: 'dui',
    hanzi: '对',
    pinyin: 'duì',
    kind: 'word',
    meaning: { es: 'correcto, eso es', en: 'right, correct' },
    note: {
      es: 'Para confirmar un dato: «eso es». Ya conoces el carácter: abre 对不起.',
      en: 'Confirms a fact: "that\'s right". You already know the character: it opens 对不起.',
    },
  },
  {
    id: 'keyi',
    hanzi: '可以',
    pinyin: 'kě yǐ',
    kind: 'word',
    meaning: { es: 'poder (permiso)', en: 'may, be allowed' },
    note: {
      es: 'Para pedir permiso: 可以吗？ = ¿se puede? Dos terceros tonos seguidos: se dice «ké yǐ».',
      en: 'For asking permission: 可以吗？ = is that OK? Two third tones in a row: say "ké yǐ".',
    },
  },
  {
    id: 'xing',
    hanzi: '行',
    pinyin: 'xíng',
    kind: 'word',
    meaning: { es: 'vale, de acuerdo', en: 'OK, that works' },
    note: {
      es: 'Nació como el dibujo de un cruce de caminos. 行！ = ¡vale!; 不行 = no, no se puede.',
      en: "It began as a drawing of a crossroads. 行！ = OK!; 不行 = no, that's not OK.",
    },
  },
  {
    id: 'meiwenti',
    hanzi: '没问题',
    pinyin: 'méi wèn tí',
    kind: 'word',
    meaning: { es: 'no hay problema', en: 'no problem' },
    note: {
      es: '问题 es a la vez «pregunta» y «problema». El mismo 没 de 没有 y 没关系.',
      en: '问题 means both "question" and "problem". The same 没 as in 没有 and 没关系.',
    },
  },
  {
    id: 'zhidao',
    hanzi: '知道',
    pinyin: 'zhī dao',
    kind: 'word',
    meaning: { es: 'saber (un dato)', en: 'to know (a fact)' },
    note: {
      es: '知 junta 矢 (flecha) y 口 (boca): piensa en una respuesta que sale disparada. 我知道 = lo sé.',
      en: '知 joins 矢 (arrow) and 口 (mouth): picture an answer shooting out. 我知道 = I know.',
    },
  },
  {
    id: 'keneng',
    hanzi: '可能',
    pinyin: 'kě néng',
    kind: 'word',
    meaning: { es: 'quizás, posible', en: 'maybe, possibly' },
    note: {
      es: '可 (poder) + 能 (ser capaz): «puede ser». Va delante del verbo: 他可能是中国人 = quizás es chino.',
      en: '可 (can) + 能 (able): "could be". It goes before the verb: 他可能是中国人 = he may be Chinese.',
    },
  },
  {
    id: 's-dui-wo-shi-xibanya-ren',
    hanzi: '对，我是西班牙人。',
    pinyin: 'duì wǒ shì Xī bān yá rén',
    kind: 'sentence',
    tokens: ['对', '我', '是', '西班牙', '人'],
    meaning: { es: 'Sí, soy español.', en: "Yes, I'm Spanish." },
  },
  {
    id: 's-keyi-ma',
    hanzi: '可以吗？',
    pinyin: 'kě yǐ ma',
    kind: 'sentence',
    tokens: ['可以', '吗'],
    meaning: { es: '¿Se puede?', en: 'Is that OK?' },
  },
  {
    id: 's-wo-bu-zhidao',
    hanzi: '我不知道。',
    pinyin: 'wǒ bù zhī dao',
    kind: 'sentence',
    tokens: ['我', '不', '知道'],
    meaning: { es: 'No lo sé.', en: "I don't know." },
  },
  {
    id: 's-meiwenti-wo-bang-ni',
    hanzi: '没问题，我帮你！',
    pinyin: 'méi wèn tí wǒ bāng nǐ',
    kind: 'sentence',
    tokens: ['没问题', '我', '帮', '你'],
    meaning: { es: '¡No hay problema, te ayudo!', en: "No problem, I'll help you!" },
  },
  {
    id: 's-ni-yao-he-cha-ma',
    hanzi: '你要喝茶吗？',
    pinyin: 'nǐ yào hē chá ma',
    kind: 'sentence',
    tokens: ['你', '要', '喝', '茶', '吗'],
    meaning: { es: '¿Quieres beber té?', en: 'Do you want to drink some tea?' },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-shopping',
    glyph: '钱',
    title: { es: 'Quiero esto', en: 'I want this one' },
    subtitle: { es: 'Comprar con siete palabras', en: 'Shopping with seven words' },
    tips: [
      {
        title: { es: 'El kit de supervivencia', en: 'The survival kit' },
        body: {
          es: 'Con **这个** (esto), **要** (querer) y **多少钱** (¿cuánto cuesta?) puedes comprar en cualquier sitio señalando con el dedo.\n\nLas preguntas no cambian el orden: la palabra que pregunta va **donde iría la respuesta**.',
          en: 'With **这个** (this), **要** (want) and **多少钱** (how much?) you can buy anywhere just by pointing.\n\nQuestions keep the word order: the question word sits **where the answer would go**.',
        },
        examples: [
          { hanzi: '这个多少钱？', pinyin: 'zhè ge duō shao qián', meaning: { es: '¿Cuánto cuesta esto?', en: 'How much is this?' } },
          {
            hanzi: '这个十块钱。',
            pinyin: 'zhè ge shí kuài qián',
            meaning: { es: 'Diez yuanes (块 kuài = «yuan» coloquial).', en: 'Ten yuan (块 kuài = everyday "yuan").' },
          },
        ],
      },
    ],
    items: [
      'yao',
      'zhege',
      'nage',
      'duoshao',
      'qian',
      'you',
      'meiyou',
      's-wo-yao-zhege',
      's-zhege-duoshao-qian',
      's-wo-meiyou-qian',
      's-wo-yao-he-cha',
      's-ni-yao-zhege-ma',
    ],
    write: ['有', '个'],
    unlocks: 'h-ming',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-ni-yao-zhege-ma' },
          { speaker: 'b', item: 's-zhege-duoshao-qian', gap: { wrong: ['s-ta-shi-wo-mama', 's-ta-ye-shi-zhongguo-ren'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-zhege-duoshao-qian' },
          { speaker: 'b', item: 's-35' },
          { speaker: 'a', item: 's-wo-yao-zhege', gap: { wrong: ['s-ni-hao-ma', 's-ta-shi-wo-baba'] } },
        ],
      },
    ],
  },
  {
    id: 'l-help',
    glyph: '请',
    title: { es: 'Pedir ayuda', en: 'Asking for help' },
    subtitle: { es: 'Las frases que te salvan', en: 'The phrases that rescue you' },
    tips: [
      {
        title: { es: '会: saber hacer', en: '会: know how to' },
        body: {
          es: '**会** es «saber hacer» algo que se aprende: 我**会**说中文 = sé hablar chino. Para negar, **不 delante**, como con casi todos los verbos (有 es la excepción): 我**不会**说 (no sé hablarlo), 我**不懂** (no entiendo).\n\nOjo con 不会: 会 es cuarto tono, así que 不 sube y se dice **bú huì**.',
          en: '**会** means "know how to": a skill you learned. 我**会**说中文 = I can speak Chinese. To negate, put **不 in front**, as with almost every verb (有 is the exception): 我**不会**说 (I can\'t speak it), 我**不懂** (I don\'t understand).\n\nWatch 不会: 会 is a fourth tone, so 不 rises and is said **bú huì**.',
        },
        examples: [
          {
            hanzi: '我不会说中文。',
            pinyin: 'wǒ bú huì shuō Zhōng wén',
            meaning: { es: 'No sé hablar chino.', en: "I can't speak Chinese." },
          },
          { hanzi: '我会说一点。', pinyin: 'wǒ huì shuō yì diǎn', meaning: { es: 'Hablo un poco.', en: 'I speak a little.' } },
        ],
      },
    ],
    items: [
      'qing',
      'bang',
      'dong',
      'hui',
      'shuo',
      'zhongwen',
      'yidian',
      's-qing-bang-wo',
      's-wo-bu-dong',
      's-wo-hui-shuo-yidian-zhongwen',
      's-ni-hui-shuo-zhongwen-ma',
    ],
    write: ['中', '文', '不'],
    toneDrills: 3,
    unlocks: 'h-pinyin',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-ni-hui-shuo-zhongwen-ma' },
          { speaker: 'b', item: 's-wo-hui-shuo-yidian-zhongwen', gap: { wrong: ['s-wo-meiyou-qian', 's-wo-yao-zhege'] } },
        ],
      },
    ],
  },
  {
    id: 'l-yes-no',
    glyph: '对',
    title: { es: 'Sí, no, quizás', en: 'Yes, no, maybe' },
    subtitle: { es: 'Contestar sin decir «sí»', en: 'Answering without a word for "yes"' },
    tips: [
      {
        title: { es: 'No hay «sí»', en: 'There is no "yes"' },
        body: {
          es: 'El chino **no tiene una palabra única para «sí»**. Se contesta **con el verbo de la pregunta**: ¿会? — 会. Para decir que no, **不 + verbo**: 不会.\n\nPara confirmar un dato sirve **对**, «eso es»: 你是西班牙人吗？ — 对。',
          en: 'Chinese has **no single word for "yes"**. You answer **with the verb of the question**: 会? — 会. To say no, use **不 + verb**: 不会.\n\nTo confirm a fact, use **对**, "that\'s right": 你是西班牙人吗？ — 对。',
        },
        examples: [
          { hanzi: '你会说中文吗？', pinyin: 'nǐ huì shuō Zhōng wén ma', meaning: { es: '¿Hablas chino?', en: 'Do you speak Chinese?' } },
          { hanzi: '会。', pinyin: 'huì', meaning: { es: 'Sí (sé hablarlo).', en: 'Yes (I can).' } },
          { hanzi: '不会。', pinyin: 'bú huì', meaning: { es: 'No (no sé).', en: "No (I can't)." } },
        ],
      },
      {
        title: { es: 'Tres maneras de saber', en: 'Three kinds of knowing' },
        body: {
          es: 'En español, «saber» sirve para casi todo. El chino lo reparte en tres palabras:\n\n**知道** saber un dato · **会** saber hacer algo · **懂** entender',
          en: 'English uses "know" for facts, skills and understanding alike. Chinese uses three words:\n\n**知道** know a fact · **会** know how to · **懂** understand',
        },
        examples: [
          { hanzi: '我知道。', pinyin: 'wǒ zhī dao', meaning: { es: 'Lo sé.', en: 'I know.' } },
          { hanzi: '我会说中文。', pinyin: 'wǒ huì shuō Zhōng wén', meaning: { es: 'Sé hablar chino.', en: 'I can speak Chinese.' } },
          { hanzi: '我不懂。', pinyin: 'wǒ bù dǒng', meaning: { es: 'No entiendo.', en: "I don't understand." } },
        ],
      },
    ],
    items: [
      'dui',
      'keyi',
      'xing',
      'meiwenti',
      'zhidao',
      'keneng',
      's-dui-wo-shi-xibanya-ren',
      's-keyi-ma',
      's-wo-bu-zhidao',
      's-meiwenti-wo-bang-ni',
      's-ni-yao-he-cha-ma',
    ],
    write: ['对', '可', '知'],
    toneDrills: 2,
    unlocks: 'h-wall',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-qing-bang-wo' },
          { speaker: 'b', item: 's-meiwenti-wo-bang-ni', gap: { wrong: ['s-dui-wo-shi-xibanya-ren', 's-wo-yao-he-cha'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-keyi-ma' },
          { speaker: 'b', item: 'xing', gap: { wrong: ['nihao', 's-dui-wo-shi-xibanya-ren'] } },
        ],
      },
    ],
    rolePlay: {
      scene: {
        es: 'Estás en un mercado de Pekín y te gusta algo de un puesto. La vendedora te habla.',
        en: 'You are at a market in Beijing and something on a stall catches your eye. The seller talks to you.',
      },
      you: 'b',
      lines: [
        { speaker: 'a', item: 's-ni-hui-shuo-zhongwen-ma' },
        { speaker: 'b', item: 's-wo-hui-shuo-yidian-zhongwen' },
        { speaker: 'a', item: 's-ni-yao-zhege-ma' },
        { speaker: 'b', item: 's-zhege-duoshao-qian' },
        { speaker: 'a', item: 's-35' },
        { speaker: 'b', item: 's-wo-yao-zhege' },
      ],
    },
  },
];

/** Units on the roadmap (factory/roadmap.md). Shown as "coming soon". */
export const upcoming: Unit[] = [
  {
    id: 'u8',
    title: { es: 'Familia y gente', en: 'Family and people' },
    subtitle: { es: 'Tu familia, describir a alguien, la edad', en: 'Your family, describing people, age' },
    lessons: [],
    comingSoon: true,
  },
];

// ── Graded readings ─────────────────────────────────────────

const LUCIA: L10n = { es: 'Lucía', en: 'Lucía' };
const WANG: L10n = { es: 'Wang', en: 'Wang' };
const SELLER: L10n = { es: 'Vendedora', en: 'Seller' };
const PABLO: L10n = { es: 'Pablo', en: 'Pablo' };
const MAN: L10n = { es: 'Señor', en: 'Man' };

function line(speaker: L10n | null, tokens: string, es: string, en: string): ReadingLine {
  return { ...(speaker ? { speaker } : {}), tokens: tokens.trim().split(/\s+/), translation: { es, en } };
}

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [
  {
    id: 'r-too-fast',
    after: 'l-help',
    title: { es: 'Demasiado rápido', en: 'Too fast' },
    intro: {
      es: 'Lucía vuelve al mercado de Pekín, pero hoy la vendedora habla a toda velocidad.',
      en: 'Lucía is back at the market in Beijing, but today the seller is talking at full speed.',
    },
    lines: [
      line(SELLER, '你好 ！ 你 要 茶 吗 ？', '(Muy deprisa.) ¡Hola! ¿Quieres té?', '(Very fast.) Hello! Do you want some tea?'),
      line(LUCIA, '对不起 ， 我 不 懂 。', 'Perdone, no entiendo.', "Sorry, I don't understand."),
      line(SELLER, '你 会 说 中文 吗 ？', '¿Hablas chino?', 'Do you speak Chinese?'),
      line(LUCIA, '我 会 说 一点 。 我 是 西班牙 人 。', 'Un poco. Soy española.', "A little. I'm Spanish."),
      line(
        SELLER,
        '西班牙 人 ？ 他 也 是 西班牙 人 ！',
        '(Señala a un chico que está comprando.) ¿Española? ¡Él también es español!',
        '(She points at a young man who is shopping.) Spanish? He is Spanish too!',
      ),
      line(SELLER, '请 帮 她 ！', '¡Ayúdala, por favor!', 'Please help her!'),
      line(PABLO, '好 ！', '¡Claro!', 'Sure!'),
      line(
        LUCIA,
        '我 要 这个 茶 。 谢谢 ！',
        '(Pablo se lo explica todo en español.) Quiero este té. ¡Gracias!',
        '(Pablo explains everything to her in Spanish.) I want this tea. Thank you!',
      ),
      line(SELLER, '不客气 ！ 再见 ！', '¡De nada! ¡Adiós!', "You're welcome! Bye!"),
    ],
    questions: [
      {
        question: { es: '¿Cuánto chino habla Lucía?', en: 'How much Chinese does Lucía speak?' },
        options: [
          { es: 'Un poco', en: 'A little' },
          { es: 'Nada', en: 'None' },
          { es: 'Muy bien', en: 'Very well' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿De dónde es Pablo?', en: 'Where is Pablo from?' },
        options: [
          { es: 'De España', en: 'Spain' },
          { es: 'De China', en: 'China' },
          { es: 'De Estados Unidos', en: 'The United States' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué le pide la vendedora a Pablo?', en: 'What does the seller ask Pablo to do?' },
        options: [
          { es: 'Que ayude a Lucía', en: 'Help Lucía' },
          { es: 'Que compre té', en: 'Buy some tea' },
          { es: 'Que hable más despacio', en: 'Speak more slowly' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-next-table',
    after: 'l-yes-no',
    title: { es: 'La mesa de al lado', en: 'The next table' },
    intro: {
      es: 'Lucía y su amigo Wang están en una tetería. En la mesa de al lado, un señor bebe té solo.',
      en: 'Lucía and her friend Wang are in a tea house. At the next table, a man is drinking tea alone.',
    },
    lines: [
      line(LUCIA, '他 是 中国 人 吗 ？', '(En voz baja.) ¿Es chino?', '(Quietly.) Is he Chinese?'),
      line(WANG, '我 不 知道 。 可能 是 。', 'No lo sé. Puede ser.', "I don't know. Maybe."),
      line(
        LUCIA,
        '你好 ！ 可以 吗 ？',
        '(Se acerca y señala la silla libre.) ¡Hola! ¿Se puede?',
        '(She goes over and points at the empty chair.) Hello! May I?',
      ),
      line(MAN, '可以 ！ 没问题 。', '¡Claro! No hay problema.', 'Sure! No problem.'),
      line(LUCIA, '你 是 中国 人 吗 ？', '¿Eres chino?', 'Are you Chinese?'),
      line(MAN, '不 是 ， 我 是 西班牙 人 。 你 也 是 西班牙 人 吗 ？', 'No, soy español. ¿Tú también eres española?', "No, I'm Spanish. Are you Spanish too?"),
      line(LUCIA, '对 ！', '¡Sí!', 'Yes!'),
      line(MAN, '喝 茶 吗 ？', '(Los dos se echan a reír.) ¿Un té?', '(They both burst out laughing.) Some tea?'),
      line(LUCIA, '行 ！ 谢谢 ！', '¡Vale! ¡Gracias!', 'OK! Thanks!'),
    ],
    questions: [
      {
        question: { es: '¿De dónde es el señor?', en: 'Where is the man from?' },
        options: [
          { es: 'De España', en: 'Spain' },
          { es: 'De China', en: 'China' },
          { es: 'De Estados Unidos', en: 'The United States' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué dice Wang al principio?', en: 'What does Wang say at first?' },
        options: [
          { es: 'Que no lo sabe; quizás es chino', en: "He doesn't know; maybe he's Chinese" },
          { es: 'Que seguro que es chino', en: "He's sure he's Chinese" },
          { es: 'Que es español', en: "He's Spanish" },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué le ofrece el señor a Lucía?', en: 'What does the man offer Lucía?' },
        options: [
          { es: 'Té', en: 'Tea' },
          { es: 'Agua', en: 'Water' },
          { es: 'Dinero', en: 'Money' },
        ],
        answer: 0,
      },
    ],
  },
];
