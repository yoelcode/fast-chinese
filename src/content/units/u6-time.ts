import type { Item, L10n, Lesson, Reading, ReadingLine, Unit } from '../types';

/**
 * Unit 6: Time (factory/work-orders/WO-009-unit-6-time.md).
 * Lessons, in order: l-today, l-clock, l-dates.
 * Reuses only words from units 1–4 (l-tones … l-shopping) plus its own.
 */
export const unit: Unit = {
  id: 'u6',
  title: { es: 'El tiempo', en: 'Time' },
  subtitle: { es: 'Hoy, mañana, horas y fechas', en: 'Today, tomorrow, hours and dates' },
  lessons: ['l-today', 'l-clock', 'l-dates'],
};

export const items: Item[] = [
  // ── l-today ──────────────────────────────────────────────
  {
    id: 'jintian',
    hanzi: '今天',
    pinyin: 'jīn tiān',
    kind: 'word',
    meaning: { es: 'hoy', en: 'today' },
    note: {
      es: '今 (ahora) + 天 (día): «el día de ahora». La j es tu «ch» sin aire: «chin tien».',
      en: '今 (now) + 天 (day): "the day of now". Pinyin j is the "j" of "jeep", said with a smile.',
    },
  },
  {
    id: 'mingtian',
    hanzi: '明天',
    pinyin: 'míng tiān',
    kind: 'word',
    meaning: { es: 'mañana', en: 'tomorrow' },
    note: {
      es: 'Ya conoces 明: sol 日 + luna 月, «claro». 明天 es el día que viene cuando vuelve a clarear.',
      en: 'You already know 明: sun 日 + moon 月, "bright". 明天 is the day that comes when it gets light again.',
    },
  },
  {
    id: 'zuotian',
    hanzi: '昨天',
    pinyin: 'zuó tiān',
    kind: 'word',
    meaning: { es: 'ayer', en: 'yesterday' },
    note: {
      es: 'Como 明, 昨 lleva 日 (día) a la izquierda. La z es una «ts» suave: «tsuó».',
      en: 'Like 明, 昨 has 日 (day) on its left. Pinyin z is the "ds" in "kids": "dzwoh".',
    },
  },
  {
    id: 'xianzai',
    hanzi: '现在',
    pinyin: 'xiàn zài',
    kind: 'word',
    meaning: { es: 'ahora', en: 'now' },
    note: {
      es: '现 (presente) + 在 (estar): el momento en el que estás. Las dos sílabas caen: «sién tsái».',
      en: '现 (present) + 在 (to be at): the moment you are in. Both syllables fall: "shyen dzai".',
    },
  },
  {
    id: 'zaoshang',
    hanzi: '早上',
    pinyin: 'zǎo shang',
    kind: 'word',
    meaning: { es: 'por la mañana', en: 'morning' },
    note: {
      es: '早 (temprano) lleva el sol 日 arriba, recién salido. 早上好 = buenos días.',
      en: '早 (early) has the sun 日 on top, just risen. 早上好 = good morning.',
    },
  },
  {
    id: 'wanshang',
    hanzi: '晚上',
    pinyin: 'wǎn shang',
    kind: 'word',
    meaning: { es: 'por la noche', en: 'evening' },
    note: {
      es: '晚 (tarde) lleva 日 (sol) a la izquierda: la hora en que el sol se va. Cubre la tarde-noche, desde que oscurece.',
      en: '晚 (late) has 日 (sun) on its left: the hour the sun leaves. 晚上好 = good evening.',
    },
  },
  {
    id: 'mang',
    hanzi: '忙',
    pinyin: 'máng',
    kind: 'word',
    meaning: { es: 'ocupado, liado', en: 'busy' },
    note: {
      es: 'Truco para recordarlo: 忄 (corazón) + 亡 (perder), tan liado que pierdes la cabeza. Como 好, va con 很: 我很忙.',
      en: 'A memory trick: 忄 (heart) + 亡 (lose), so busy you lose your mind. Like 好, it takes 很: 我很忙.',
    },
  },
  {
    id: 's-wo-mingtian-qu-zhongguo',
    hanzi: '我明天去中国。',
    pinyin: 'wǒ míng tiān qù Zhōng guó',
    kind: 'sentence',
    tokens: ['我', '明天', '去', '中国'],
    meaning: { es: 'Mañana me voy a China.', en: "I'm going to China tomorrow." },
  },
  {
    id: 's-ni-xianzai-mang-ma',
    hanzi: '你现在忙吗？',
    pinyin: 'nǐ xiàn zài máng ma',
    kind: 'sentence',
    tokens: ['你', '现在', '忙', '吗'],
    meaning: { es: '¿Estás liado ahora?', en: 'Are you busy right now?' },
  },
  {
    id: 's-jintian-wo-hen-mang',
    hanzi: '今天我很忙。',
    pinyin: 'jīn tiān wǒ hěn máng',
    kind: 'sentence',
    tokens: ['今天', '我', '很', '忙'],
    meaning: { es: 'Hoy estoy muy liado.', en: "I'm very busy today." },
  },
  {
    id: 's-wo-wanshang-bu-he-cha',
    hanzi: '我晚上不喝茶。',
    pinyin: 'wǒ wǎn shang bù hē chá',
    kind: 'sentence',
    tokens: ['我', '晚上', '不', '喝', '茶'],
    meaning: { es: 'Por la noche no tomo té.', en: "I don't drink tea in the evening." },
  },

  // ── l-clock ──────────────────────────────────────────────
  {
    id: 'dian',
    hanzi: '点',
    pinyin: 'diǎn',
    kind: 'word',
    meaning: { es: 'en punto, hora', en: "o'clock" },
    note: {
      es: '点 es «punto»: piensa en 三点 como «el punto tres» de la esfera. La d es tu t, sin aire: «tién».',
      en: '点 means "dot, point": think of 三点 as "point three" on the clock face. Pinyin d is the t in "sty".',
    },
  },
  {
    id: 'fen',
    hanzi: '分',
    pinyin: 'fēn',
    kind: 'word',
    meaning: { es: 'minuto', en: 'minute' },
    note: {
      es: 'Un cuchillo 刀 que parte algo en dos 八: 分 es «dividir». La hora, dividida en minutos.',
      en: 'A knife 刀 splitting something in two 八: 分 means "divide". The hour, divided into minutes.',
    },
  },
  {
    id: 'ban',
    hanzi: '半',
    pinyin: 'bàn',
    kind: 'word',
    meaning: { es: 'y media, mitad', en: 'half' },
    note: {
      es: 'En la hora va detrás, como en español: 三点半 = «tres y media». La b es tu p sin aire: «pan», cayendo.',
      en: 'It goes after the hour: 三点半 = "three and a half" = half past three. Pinyin b is the p in "spy".',
    },
  },
  {
    id: 'ji',
    hanzi: '几',
    pinyin: 'jǐ',
    kind: 'word',
    meaning: { es: 'cuántos (pocos)', en: 'how many (few)' },
    note: {
      es: 'Pregunta por números pequeños, como la hora: 几点？ = ¿qué hora? Para precios y cantidades grandes, 多少. Para la hora y la fecha, siempre 几: 几点, 几号.',
      en: 'Asks about small numbers, like the hour: 几点？ = what time? For prices and big amounts, use 多少. For the time and the date it is always 几: 几点, 几号.',
    },
  },
  {
    id: 'liangdian',
    hanzi: '两点',
    pinyin: 'liǎng diǎn',
    kind: 'word',
    meaning: { es: 'las dos', en: "two o'clock" },
    note: {
      es: 'Para «dos» de algo se usa 两, no 二: son las 两点, nunca 二点. 二 queda para contar: 十二点 = las doce.',
      en: 'For "two of something" Chinese uses 两, not 二: two o\'clock is 两点, never 二点. 二 is for counting: 十二点 = twelve o\'clock.',
    },
  },
  {
    id: 'cha-short',
    hanzi: '差',
    pinyin: 'chà',
    kind: 'word',
    // Alone, 差 can be voiced chā; 岔 is always chà.
    say: '岔',
    meaning: { es: 'menos (faltan)', en: 'to (the hour)' },
    note: {
      es: '«Faltar»: 差五分八点 = faltan cinco para las ocho, las ocho menos cinco. ch con la lengua hacia atrás y aire.',
      en: '"To be short of": 差五分八点 = five short of eight, five to eight. ch with the tongue tip curled back.',
    },
  },
  {
    id: 's-xianzai-ji-dian',
    hanzi: '现在几点？',
    pinyin: 'xiàn zài jǐ diǎn',
    kind: 'sentence',
    tokens: ['现在', '几', '点'],
    meaning: { es: '¿Qué hora es?', en: 'What time is it?' },
  },
  {
    id: 's-xianzai-san-dian-ban',
    hanzi: '现在三点半。',
    pinyin: 'xiàn zài sān diǎn bàn',
    kind: 'sentence',
    tokens: ['现在', '三', '点', '半'],
    meaning: { es: 'Son las tres y media.', en: "It's half past three." },
  },
  {
    id: 's-ba-dian-shi-fen',
    hanzi: '八点十分。',
    pinyin: 'bā diǎn shí fēn',
    kind: 'sentence',
    tokens: ['八', '点', '十', '分'],
    meaning: { es: 'Las ocho y diez.', en: 'Ten past eight.' },
  },
  {
    id: 's-cha-wu-fen-ba-dian',
    hanzi: '差五分八点。',
    pinyin: 'chà wǔ fēn bā diǎn',
    kind: 'sentence',
    tokens: ['差', '五', '分', '八', '点'],
    meaning: { es: 'Las ocho menos cinco.', en: 'Five to eight.' },
  },

  // ── l-dates ──────────────────────────────────────────────
  {
    id: 'xingqi',
    hanzi: '星期',
    pinyin: 'xīng qī',
    kind: 'word',
    meaning: { es: 'semana', en: 'week' },
    note: {
      es: '星 es «estrella». Para recordarlo, piensa en los astros que dan nombre a cinco días de la semana: lunes (Luna), martes (Marte), miércoles (Mercurio)…',
      en: '星 means "star". To remember it, think of the seven heavenly bodies behind the English day names: Sunday (Sun), Monday (Moon)…',
    },
  },
  {
    id: 'xingqiyi',
    hanzi: '星期一',
    pinyin: 'xīng qī yī',
    kind: 'word',
    meaning: { es: 'lunes', en: 'Monday' },
    note: {
      es: 'Los días se numeran: semana + 1 = lunes, + 2 = martes… Aquí 一 no cambia de tono: yī.',
      en: 'Days are numbered: week + 1 = Monday, + 2 = Tuesday… Here 一 keeps its first tone: yī.',
    },
  },
  {
    id: 'xingqitian',
    hanzi: '星期天',
    pinyin: 'xīng qī tiān',
    kind: 'word',
    meaning: { es: 'domingo', en: 'Sunday' },
    note: {
      es: 'El único día sin número: lleva 天 (día). También verás 星期日.',
      en: 'The only day without a number: it takes 天 (day). You will also see 星期日.',
    },
  },
  {
    id: 'hao-date',
    hanzi: '号',
    pinyin: 'hào',
    kind: 'word',
    meaning: { es: 'día (del mes)', en: 'day of the month' },
    note: {
      es: 'El número del día: 五号 = el día cinco. La h es una jota suave: «jao», cayendo.',
      en: 'The date number: 五号 = the 5th. Same sound as 好 but falling: "how!".',
    },
  },
  {
    id: 'nian',
    hanzi: '年',
    pinyin: 'nián',
    kind: 'word',
    meaning: { es: 'año', en: 'year' },
    note: {
      es: 'En los huesos oraculares parece una persona bajo una espiga de grano: una cosecha, un año.',
      en: 'On the oracle bones it looks like a person under a stalk of grain: one harvest, one year.',
    },
  },
  {
    id: 'shengri',
    hanzi: '生日',
    pinyin: 'shēng rì',
    kind: 'word',
    meaning: { es: 'cumpleaños', en: 'birthday' },
    note: {
      es: '生 (nacer) + 日 (día): el día en que naciste.',
      en: '生 (to be born) + 日 (day): the day you were born.',
    },
  },
  {
    id: 's-jintian-ji-hao',
    hanzi: '今天几号？',
    pinyin: 'jīn tiān jǐ hào',
    kind: 'sentence',
    tokens: ['今天', '几', '号'],
    meaning: { es: '¿A cuántos estamos hoy?', en: "What's the date today?" },
  },
  {
    id: 's-jintian-xingqi-wu',
    hanzi: '今天星期五。',
    pinyin: 'jīn tiān xīng qī wǔ',
    kind: 'sentence',
    tokens: ['今天', '星期', '五'],
    meaning: { es: 'Hoy es viernes.', en: 'Today is Friday.' },
  },
  {
    id: 's-ni-shengri-ji-yue-ji-hao',
    hanzi: '你生日几月几号？',
    pinyin: 'nǐ shēng rì jǐ yuè jǐ hào',
    kind: 'sentence',
    tokens: ['你', '生日', '几', '月', '几', '号'],
    meaning: { es: '¿Cuándo es tu cumpleaños?', en: 'When is your birthday?' },
  },
  {
    id: 's-mingtian-shi-wo-shengri',
    hanzi: '明天是我生日！',
    pinyin: 'míng tiān shì wǒ shēng rì',
    kind: 'sentence',
    tokens: ['明天', '是', '我', '生日'],
    meaning: { es: '¡Mañana es mi cumpleaños!', en: "Tomorrow is my birthday!" },
  },
  {
    id: 's-mingtian-women-qu-chi-fan',
    hanzi: '明天我们去吃饭！',
    pinyin: 'míng tiān wǒ men qù chī fàn',
    kind: 'sentence',
    tokens: ['明天', '我们', '去', '吃', '饭'],
    meaning: { es: '¡Mañana vamos a comer!', en: "Let's go eat tomorrow!" },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-today',
    glyph: '今',
    title: { es: 'Hoy y mañana', en: 'Today and tomorrow' },
    subtitle: { es: 'Las palabras de tiempo van delante', en: 'Time words come first' },
    tips: [
      {
        title: { es: 'El cuándo va delante', en: 'When comes first' },
        body: {
          es: 'En español el tiempo puede ir al final: «voy mañana». En chino, la palabra de tiempo va **antes del verbo**: 我**明天**去. O al principio de todo: **明天**我去.\n\nAl final, nunca. Y como el verbo no cambia (去 vale para «voy» y para «iré»), es esa palabra la que dice **cuándo**.',
          en: 'In English the time usually goes at the end: "I\'m going tomorrow". In Chinese the time word goes **before the verb**: 我**明天**去. Or right at the start: **明天**我去.\n\nNever at the end. And since the verb never changes (去 is both "go" and "will go"), that word alone tells you **when**.',
        },
        examples: [
          { hanzi: '我明天去。', pinyin: 'wǒ míng tiān qù', meaning: { es: 'Voy mañana.', en: "I'm going tomorrow." } },
          { hanzi: '明天我去。', pinyin: 'míng tiān wǒ qù', meaning: { es: 'Mañana voy.', en: "Tomorrow I'm going." } },
        ],
      },
    ],
    items: [
      'jintian',
      'mingtian',
      'zuotian',
      'xianzai',
      'zaoshang',
      'wanshang',
      'mang',
      's-wo-mingtian-qu-zhongguo',
      's-ni-xianzai-mang-ma',
      's-jintian-wo-hen-mang',
      's-wo-wanshang-bu-he-cha',
    ],
    write: ['今', '天', '明'],
    unlocks: 'h-zodiac',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-ni-xianzai-mang-ma' },
          { speaker: 'b', item: 's-jintian-wo-hen-mang', gap: { wrong: ['s-wo-wanshang-bu-he-cha', 's-jiaozi-hen-haochi'] } },
        ],
      },
    ],
  },
  {
    id: 'l-clock',
    glyph: '点',
    title: { es: '¿Qué hora es?', en: 'What time is it?' },
    subtitle: { es: 'Horas, minutos y medias', en: 'Hours, minutes and half past' },
    tips: [
      {
        title: { es: 'La hora por piezas', en: 'Telling time in blocks' },
        body: {
          es: 'La hora se monta como los números: **número + 点** y, si hace falta, **número + 分**. 八点十分 = las ocho y diez. Para «y media», **半** detrás: 三点半.\n\nPara preguntar, pon **几** donde iría el número: 现在几点？ Y sin verbo: 现在三点 = «son las tres».',
          en: 'Clock time is built like numbers: **number + 点**, then **number + 分** if needed. 八点十分 = ten past eight. For half past, put **半** after: 三点半.\n\nTo ask, put **几** where the number would go: 现在几点？ No verb needed: 现在三点 = "it\'s three".',
        },
        examples: [
          { hanzi: '两点', pinyin: 'liǎng diǎn', meaning: { es: 'las dos (nunca 二点)', en: "two o'clock (never 二点)" } },
          { hanzi: '十二点', pinyin: 'shí èr diǎn', meaning: { es: 'las doce', en: "twelve o'clock" } },
          { hanzi: '九点半', pinyin: 'jiǔ diǎn bàn', meaning: { es: 'las nueve y media', en: 'half past nine' } },
        ],
      },
    ],
    items: [
      'dian',
      'fen',
      'ban',
      'ji',
      'liangdian',
      'cha-short',
      's-xianzai-ji-dian',
      's-xianzai-san-dian-ban',
      's-ba-dian-shi-fen',
      's-cha-wu-fen-ba-dian',
    ],
    write: ['点', '分', '半'],
    toneDrills: 3,
    unlocks: 'h-su-song',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-xianzai-ji-dian' },
          { speaker: 'b', item: 's-xianzai-san-dian-ban', gap: { wrong: ['s-wo-mingtian-qu-zhongguo', 's-wo-meiyou-xianjin'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-xianzai-ji-dian' },
          { speaker: 'b', item: 's-cha-wu-fen-ba-dian', gap: { wrong: ['s-yigong-duoshao-qian', 's-wo-wanshang-bu-he-cha'] } },
          { speaker: 'a', item: 'xiexie' },
        ],
      },
    ],
  },
  {
    id: 'l-dates',
    glyph: '号',
    title: { es: 'Días y fechas', en: 'Days and dates' },
    subtitle: { es: 'La semana, el mes y tu cumpleaños', en: 'The week, the month and your birthday' },
    tips: [
      {
        title: { es: 'De grande a pequeño', en: 'From big to small' },
        body: {
          es: 'Meses y días de la semana **se numeran**: 一月 es enero y 十二月, diciembre; 星期一 es lunes, 星期六 sábado, y solo el domingo va aparte: 星期天.\n\nLas fechas van **de lo grande a lo pequeño**, al revés que en español: **年 → 月 → 号 → 星期**. «Lunes, 5 de mayo» se dice 五月五号星期一.',
          en: 'Months and weekdays are **numbered**: 一月 is January and 十二月 December; 星期一 is Monday, 星期六 Saturday, and only Sunday breaks the pattern: 星期天.\n\nDates go **from big to small**, with the weekday last: **年 → 月 → 号 → 星期**. "Monday, May 5" is 五月五号星期一.',
        },
        examples: [
          { hanzi: '一月', pinyin: 'yī yuè', meaning: { es: 'enero', en: 'January' } },
          { hanzi: '星期六', pinyin: 'xīng qī liù', meaning: { es: 'sábado', en: 'Saturday' } },
          {
            hanzi: '五月五号星期一',
            pinyin: 'wǔ yuè wǔ hào xīng qī yī',
            meaning: { es: 'lunes, 5 de mayo', en: 'Monday, May 5' },
          },
        ],
      },
    ],
    items: [
      'xingqi',
      'xingqiyi',
      'xingqitian',
      'hao-date',
      'nian',
      'shengri',
      's-jintian-ji-hao',
      's-jintian-xingqi-wu',
      's-ni-shengri-ji-yue-ji-hao',
      's-mingtian-shi-wo-shengri',
      's-mingtian-women-qu-chi-fan',
    ],
    write: ['年', '号', '生'],
    toneDrills: 2,
    unlocks: 'h-moon-festival',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-ni-shengri-ji-yue-ji-hao' },
          { speaker: 'b', item: 's-mingtian-shi-wo-shengri', gap: { wrong: ['s-jintian-xingqi-wu', 's-xianzai-san-dian-ban'] } },
        ],
      },
    ],
    rolePlay: {
      scene: {
        es: 'Estás en la biblioteca con un amigo chino y te has quedado sin batería en el móvil. Se acerca tu cumpleaños y te gustaría celebrarlo con él.',
        en: 'You are at the library with a Chinese friend and your phone has died. Your birthday is coming up and you would like to celebrate with him.',
      },
      you: 'b',
      lines: [
        { speaker: 'b', item: 's-xianzai-ji-dian' },
        { speaker: 'a', item: 's-cha-wu-fen-ba-dian' },
        { speaker: 'b', item: 's-ni-xianzai-mang-ma' },
        { speaker: 'a', item: 's-jintian-wo-hen-mang' },
        { speaker: 'b', item: 's-mingtian-shi-wo-shengri' },
        { speaker: 'a', item: 's-mingtian-women-qu-chi-fan' },
      ],
    },
  },
];

// ── Graded readings ─────────────────────────────────────────

const LUCIA: L10n = { es: 'Lucía', en: 'Lucía' };
const WANG: L10n = { es: 'Wang', en: 'Wang' };
const ANA: L10n = { es: 'Ana', en: 'Ana' };
const LI: L10n = { es: 'Li', en: 'Li' };

function line(speaker: L10n | null, tokens: string, es: string, en: string): ReadingLine {
  return { ...(speaker ? { speaker } : {}), tokens: tokens.trim().split(/\s+/), translation: { es, en } };
}

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [
  {
    id: 'r-busy',
    after: 'l-today',
    title: { es: '¿Estás liado?', en: 'Busy?' },
    intro: {
      es: 'Lucía quiere quedar con Wang, un compañero de clase, y busca un hueco.',
      en: 'Lucía wants to meet up with Wang, a classmate, and looks for a free moment.',
    },
    lines: [
      line(LUCIA, '你好 ！ 你 现在 忙 吗 ？', '¡Hola! ¿Estás liado ahora?', 'Hi! Are you busy right now?'),
      line(WANG, '对不起 ， 我 现在 很 忙 。', 'Lo siento, ahora estoy muy liado.', "Sorry, I'm really busy right now."),
      line(LUCIA, '你 今天 晚上 忙 吗 ？', '¿Y esta noche?', 'And this evening?'),
      line(WANG, '晚上 我 也 很 忙 。', 'Esta noche también estoy muy liado.', "I'm very busy this evening too."),
      line(LUCIA, '明天 早上 ？', '¿Mañana por la mañana?', 'Tomorrow morning?'),
      line(WANG, '明天 早上 我 去 美国 ！', '¡Mañana por la mañana me voy a Estados Unidos!', "Tomorrow morning I'm going to the US!"),
      line(LUCIA, '我 也 去 美国 ！', '(Se echa a reír.) ¡Yo también me voy a Estados Unidos!', "(She bursts out laughing.) I'm going to the US too!"),
    ],
    questions: [
      {
        question: { es: '¿Qué hace Wang mañana por la mañana?', en: 'What is Wang doing tomorrow morning?' },
        options: [
          { es: 'Se va a Estados Unidos', en: 'Going to the US' },
          { es: 'Toma té con Lucía', en: 'Having tea with Lucía' },
          { es: 'Trabaja en casa', en: 'Working at home' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Está Wang ocupado esta noche?', en: 'Is Wang busy this evening?' },
        options: [
          { es: 'Sí, muy ocupado', en: 'Yes, very busy' },
          { es: 'No, está libre', en: "No, he's free" },
          { es: 'No lo dice', en: "He doesn't say" },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué sorpresa hay al final?', en: 'What is the surprise at the end?' },
        options: [
          { es: 'Lucía también va a Estados Unidos', en: 'Lucía is going to the US too' },
          { es: 'Lucía es china', en: 'Lucía is Chinese' },
          { es: 'Wang no va a Estados Unidos', en: "Wang isn't going to the US" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-no-watch',
    after: 'l-clock',
    title: { es: 'Sin reloj', en: 'No watch' },
    intro: {
      es: 'Li está leyendo en el parque y no lleva reloj. Le pregunta la hora a Ana, su vecina.',
      en: "Li is reading in the park and isn't wearing a watch. He asks his neighbor Ana for the time.",
    },
    lines: [
      line(LI, '你好 ！ 现在 几 点 ？', '¡Hola! ¿Qué hora es?', 'Hi! What time is it?'),
      line(ANA, '现在 两点 。', 'Son las dos.', "It's two o'clock."),
      line(LI, '两点 ？ 好 。 我 三 点 去 喝 茶 。', '¿Las dos? Vale. A las tres me voy a tomar un té.', "Two? OK. I'm going for tea at three."),
      line(
        ANA,
        '对不起 ！ 不 是 两点 。 现在 差 五 分 三 点 ！',
        '(Vuelve a mirar el reloj.) ¡Perdona! No son las dos. ¡Son las tres menos cinco!',
        "(She checks her watch again.) Sorry! It's not two. It's five to three!",
      ),
      line(LI, '差 五 分 三 点 ？！ 再见 ！', '¿Las tres menos cinco? ¡Adiós!', 'Five to three?! Bye!'),
      line(ANA, '再见 ！', '¡Adiós!', 'Bye!'),
    ],
    questions: [
      {
        question: { es: '¿A qué hora va Li a tomar té?', en: 'What time is Li going for tea?' },
        options: [
          { es: 'A las tres', en: 'At three' },
          { es: 'A las dos', en: 'At two' },
          { es: 'A las dos y media', en: 'At half past two' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué hora es de verdad?', en: 'What time is it really?' },
        options: [
          { es: 'Las tres menos cinco', en: 'Five to three' },
          { es: 'Las dos', en: "Two o'clock" },
          { es: 'Las tres y cinco', en: 'Five past three' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-birthday',
    after: 'l-dates',
    title: { es: 'Un cumpleaños olvidado', en: 'A forgotten birthday' },
    intro: {
      es: 'Wang lleva semanas muy liado con los exámenes. Lucía le pregunta algo en la cafetería.',
      en: 'Wang has been swamped with exams for weeks. Lucía asks him something in the cafeteria.',
    },
    lines: [
      line(LUCIA, '你 生日 几 月 几 号 ？', 'Oye, ¿cuándo es tu cumpleaños?', 'Hey, when is your birthday?'),
      line(WANG, '五 月 十 号 。 今天 几 号 ？', 'El 10 de mayo. ¿A cuántos estamos hoy?', "May 10. What's the date today?"),
      line(LUCIA, '今天 五 月 十 号 。', 'Hoy es 10 de mayo.', 'Today is May 10.'),
      line(WANG, '今天 是 我 生日 ！', '(Se queda de piedra.) ¡Hoy es mi cumpleaños!', "(He freezes.) Today is my birthday!"),
      line(LUCIA, '今天 星期 六 ， 我 不 忙 。', 'Hoy es sábado y no estoy liada.', "Today is Saturday and I'm not busy."),
      line(WANG, '我 也 不 忙 ！', '¡Yo tampoco!', "Neither am I!"),
      line(LUCIA, '我们 去 喝 茶 ！', '¡Vamos a tomar un té!', "Let's go for tea!"),
      line(WANG, '好 ！ 谢谢 ！', '¡Vale! ¡Gracias!', 'OK! Thanks!'),
    ],
    questions: [
      {
        question: { es: '¿Cuándo es el cumpleaños de Wang?', en: "When is Wang's birthday?" },
        options: [
          { es: 'El 10 de mayo', en: 'May 10' },
          { es: 'El 5 de octubre', en: 'October 5' },
          { es: 'El 11 de mayo', en: 'May 11' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué día de la semana es hoy?', en: 'What day of the week is it today?' },
        options: [
          { es: 'Sábado', en: 'Saturday' },
          { es: 'Domingo', en: 'Sunday' },
          { es: 'Viernes', en: 'Friday' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué descubre Wang?', en: 'What does Wang find out?' },
        options: [
          { es: 'Que hoy es su cumpleaños', en: 'That today is his birthday' },
          { es: 'Que mañana es su cumpleaños', en: 'That tomorrow is his birthday' },
          { es: 'Que Lucía está liada', en: 'That Lucía is busy' },
        ],
        answer: 0,
      },
    ],
  },
];
