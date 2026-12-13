import type { Item, Lesson, Unit } from '../types';

export const unit: Unit = {
  id: 'u4',
  title: { es: 'Sobrevivir', en: 'Survival' },
  subtitle: { es: 'Pedir, comprar y preguntar precios', en: 'Ask for things, buy and check prices' },
  lessons: ['l-shopping'],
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
    ],
    write: ['有', '个'],
    unlocks: 'h-ming',
  },
];

/** Units on the roadmap (factory/roadmap.md). Shown as "coming soon". */
export const upcoming: Unit[] = [
  {
    id: 'u5',
    title: { es: 'Comer y beber', en: 'Eating and drinking' },
    subtitle: { es: 'Pedir en un restaurante', en: 'Ordering in a restaurant' },
    lessons: [],
    comingSoon: true,
  },
  {
    id: 'u6',
    title: { es: 'El tiempo', en: 'Time' },
    subtitle: { es: 'Hoy, mañana, horas y fechas', en: 'Today, tomorrow, hours and dates' },
    lessons: [],
    comingSoon: true,
  },
  {
    id: 'u7',
    title: { es: 'Moverse', en: 'Getting around' },
    subtitle: { es: 'Direcciones, transporte y lugares', en: 'Directions, transport and places' },
    lessons: [],
    comingSoon: true,
  },
];
