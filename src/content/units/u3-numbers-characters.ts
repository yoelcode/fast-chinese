import type { Item, Lesson, Unit, Reading } from '../types';

export const unit: Unit = {
  id: 'u3',
  title: { es: 'Números y caracteres', en: 'Numbers and characters' },
  subtitle: { es: 'Contar hasta 99 y leer tus primeros dibujos', en: 'Count to 99 and read your first pictures' },
  lessons: ['l-numbers-1', 'l-numbers-2', 'l-pictures'],
};

const num = (id: string, hanzi: string, pinyin: string, n: number, es: string, en: string, note?: Item['note']): Item => ({
  id,
  hanzi,
  pinyin,
  kind: 'word',
  meaning: { es: `${es} (${n})`, en: `${en} (${n})` },
  ...(note ? { note } : {}),
});

export const items: Item[] = [
  // ── l-numbers-1 ──────────────────────────────────────────
  num('n1', '一', 'yī', 1, 'uno', 'one', {
    es: 'Una raya, un uno. Así de simple.',
    en: 'One stroke, one. That simple.',
  }),
  num('n2', '二', 'èr', 2, 'dos', 'two', {
    es: 'Dos rayas. Suena como «ar» con la lengua hacia atrás.',
    en: 'Two strokes. Sounds like "are" with a falling tone.',
  }),
  num('n3', '三', 'sān', 3, 'tres', 'three', {
    es: 'Tres rayas. A partir de aquí cambian, tranquilo.',
    en: 'Three strokes. After this they change, do not worry.',
  }),
  num('n4', '四', 'sì', 4, 'cuatro', 'four', {
    es: 'Una caja con cuatro lados. La i tras s no suena «i»: deja la lengua en la s y añade voz, como un zumbido.',
    en: 'A box with four sides. The i after s is just a buzz: "sz".',
  }),
  num('n5', '五', 'wǔ', 5, 'cinco', 'five', {
    es: 'Suena «u» con tono 3. 五 tiene forma de un 5 anguloso.',
    en: 'Sounds like "oo" with tone 3. 五 looks like a boxy 5.',
  }),

  // ── l-numbers-2 ──────────────────────────────────────────
  num('n6', '六', 'liù', 6, 'seis', 'six', {
    es: 'Suena «liou» en una sola sílaba, cayendo. Es un número de la suerte: todo fluye.',
    en: 'Sounds like "lyoh", falling. A lucky number: things flow.',
  }),
  num('n7', '七', 'qī', 7, 'siete', 'seven', {
    es: 'q = «ch» con aire: «chi» alto y plano. Parece un 7 boca abajo.',
    en: 'q = "ch" with a smile: a high flat "chee". Looks like an upside-down 7.',
  }),
  num('n8', '八', 'bā', 8, 'ocho', 'eight', {
    es: 'El número de la suerte: suena parecido a «prosperar» (发 fā).',
    en: 'The luckiest number: it rhymes with "to prosper" (发 fā).',
  }),
  num('n9', '九', 'jiǔ', 9, 'nueve', 'nine', {
    es: 'Suena igual que «mucho tiempo» (久): símbolo de larga duración.',
    en: 'Sounds the same as "a long time" (久): a symbol of lasting.',
  }),
  num('n10', '十', 'shí', 10, 'diez', 'ten', {
    es: 'Una cruz: como la X romana, girada.',
    en: 'A cross: like the Roman X, rotated.',
  }),
  {
    id: 's-11',
    hanzi: '十一',
    pinyin: 'shí yī',
    kind: 'sentence',
    tokens: ['十', '一'],
    meaning: { es: 'once (11)', en: 'eleven (11)' },
  },
  {
    id: 's-20',
    hanzi: '二十',
    pinyin: 'èr shí',
    kind: 'sentence',
    tokens: ['二', '十'],
    meaning: { es: 'veinte (20)', en: 'twenty (20)' },
  },
  {
    id: 's-35',
    hanzi: '三十五',
    pinyin: 'sān shí wǔ',
    kind: 'sentence',
    tokens: ['三', '十', '五'],
    meaning: { es: 'treinta y cinco (35)', en: 'thirty-five (35)' },
  },
  {
    id: 's-99',
    hanzi: '九十九',
    pinyin: 'jiǔ shí jiǔ',
    kind: 'sentence',
    tokens: ['九', '十', '九'],
    meaning: { es: 'noventa y nueve (99)', en: 'ninety-nine (99)' },
  },

  // ── l-pictures ───────────────────────────────────────────
  {
    id: 'kou',
    hanzi: '口',
    pinyin: 'kǒu',
    kind: 'word',
    picto: 'mouth',
    meaning: { es: 'boca', en: 'mouth' },
    note: {
      es: 'Una boca abierta. Verás 口 en caracteres sobre hablar y comer: 吃, 喝, 吗.',
      en: 'An open mouth. You will see 口 in characters about speaking and eating: 吃, 喝, 吗.',
    },
  },
  {
    id: 'ri',
    hanzi: '日',
    pinyin: 'rì',
    kind: 'word',
    picto: 'sun',
    meaning: { es: 'sol, día', en: 'sun, day' },
    note: {
      es: 'El sol con un punto en el centro, que acabó siendo cuadrado.',
      en: 'The sun with a dot in the middle, which ended up square.',
    },
  },
  {
    id: 'yue',
    hanzi: '月',
    pinyin: 'yuè',
    kind: 'word',
    picto: 'moon',
    meaning: { es: 'luna, mes', en: 'moon, month' },
    note: {
      es: 'Una luna creciente. Un mes es una luna.',
      en: 'A crescent moon. A month is one moon.',
    },
  },
  {
    id: 'shan',
    hanzi: '山',
    pinyin: 'shān',
    kind: 'word',
    picto: 'mountain',
    meaning: { es: 'montaña', en: 'mountain' },
    note: {
      es: 'Tres picos, el del centro más alto.',
      en: 'Three peaks, the middle one tallest.',
    },
  },
  {
    id: 'mu',
    hanzi: '木',
    pinyin: 'mù',
    kind: 'word',
    picto: 'tree',
    meaning: { es: 'árbol, madera', en: 'tree, wood' },
    note: {
      es: 'Tronco, ramas y raíces. Dos árboles 林 son un bosque.',
      en: 'Trunk, branches and roots. Two trees 林 make a forest.',
    },
  },
  {
    id: 'huo',
    hanzi: '火',
    pinyin: 'huǒ',
    kind: 'word',
    picto: 'fire',
    meaning: { es: 'fuego', en: 'fire' },
    note: {
      es: 'Una llama con dos chispas a los lados.',
      en: 'A flame with two sparks at its sides.',
    },
  },
  {
    id: 'shui',
    hanzi: '水',
    pinyin: 'shuǐ',
    kind: 'word',
    picto: 'water',
    meaning: { es: 'agua', en: 'water' },
    note: {
      es: 'Una corriente en el centro y salpicaduras a los lados.',
      en: 'A stream in the middle with splashes at the sides.',
    },
  },
  {
    id: 'ming',
    hanzi: '明',
    pinyin: 'míng',
    kind: 'word',
    picto: 'bright',
    meaning: { es: 'brillante, claro', en: 'bright, clear' },
    note: {
      es: '日 (sol) + 月 (luna): las dos luces del cielo juntas. Casi nunca va solo.',
      en: '日 (sun) + 月 (moon): the two lights of the sky together. Rarely used alone.',
    },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-numbers-1',
    glyph: '一',
    title: { es: 'Del uno al cinco', en: 'One to five' },
    subtitle: { es: 'Los tres primeros ya los sabes', en: 'You already know the first three' },
    tips: [
      {
        title: { es: 'Tus primeros caracteres', en: 'Your first characters' },
        body: {
          es: '一, 二, 三: una, dos y tres rayas. Ya sabes leer tres caracteres.\n\nAl escribir, las rayas horizontales van **de izquierda a derecha** y el carácter se construye **de arriba abajo**. Ese orden hace que la mano memorice la forma.',
          en: '一, 二, 三: one, two and three strokes. You can already read three characters.\n\nWhen writing, horizontal strokes go **left to right** and the character is built **top to bottom**. That order lets your hand memorise the shape.',
        },
      },
    ],
    items: ['n1', 'n2', 'n3', 'n4', 'n5'],
    write: ['一', '二', '三', '五'],
    toneDrills: 3,
    unlocks: 'h-song',
  },
  {
    id: 'l-numbers-2',
    glyph: '十',
    title: { es: 'Hasta el 99', en: 'Up to 99' },
    subtitle: { es: 'Diez palabras para contarlo todo', en: 'Ten words to count everything' },
    tips: [
      {
        title: { es: 'Números por piezas', en: 'Numbers built from blocks' },
        art: 'blocks',
        body: {
          es: 'No hay «once», «veinte» ni «treinta» que memorizar. Todo se monta con piezas:\n\n**11** = diez-uno · **20** = dos-diez · **35** = tres-diez-cinco\n\nCon diez palabras cuentas hasta 99.',
          en: 'There is no "eleven", "twenty" or "thirty" to memorise. Everything is built from blocks:\n\n**11** = ten-one · **20** = two-ten · **35** = three-ten-five\n\nTen words take you to 99.',
        },
        examples: [
          { hanzi: '十一', pinyin: 'shí yī', meaning: { es: '10 + 1 = 11', en: '10 + 1 = 11' } },
          { hanzi: '二十', pinyin: 'èr shí', meaning: { es: '2 × 10 = 20', en: '2 × 10 = 20' } },
        ],
      },
    ],
    items: ['n6', 'n7', 'n8', 'n9', 'n10', 's-11', 's-20', 's-35', 's-99'],
    write: ['六', '八', '十'],
    toneDrills: 3,
    unlocks: 'h-tang',
  },
  {
    id: 'l-pictures',
    glyph: '山',
    title: { es: 'Caracteres que son dibujos', en: 'Characters that are pictures' },
    subtitle: { es: 'Sol, luna, montaña, árbol', en: 'Sun, moon, mountain, tree' },
    tips: [
      {
        title: { es: 'Nacieron como dibujos', en: 'They began as drawings' },
        body: {
          es: 'Hace más de 3000 años, muchos de los primeros caracteres eran dibujos de lo que nombraban. Con los siglos se hicieron más cuadrados, pero el dibujo sigue ahí.\n\n**Mira primero el dibujo, luego el carácter.** Una imagen se recuerda mucho mejor que unos trazos sueltos.',
          en: 'More than 3,000 years ago, many of the first characters were drawings of what they named. Over the centuries they became squarer, but the drawing is still there.\n\n**Look at the picture first, then the character.** An image sticks far better than loose strokes.',
        },
      },
      {
        title: { es: 'Piezas que se combinan', en: 'Pieces that combine' },
        art: 'compound',
        body: {
          es: 'La mayoría de los caracteres se forman combinando piezas sencillas. Aprende las piezas y los caracteres nuevos dejarán de ser garabatos.\n\nOjo: varias de estas piezas ya casi no se usan solas. Hoy «sol» es 太阳 (tàiyáng) y «árbol» es 树 (shù); 日 y 木 viven dentro de otras palabras.',
          en: 'Most characters are made by combining simple pieces. Learn the pieces and new characters stop being scribbles.\n\nNote: several of these pieces are rarely used alone today. "Sun" is now 太阳 (tàiyáng) and "tree" is 树 (shù); 日 and 木 live on inside other words.',
        },
        examples: [
          { hanzi: '明', pinyin: 'míng', meaning: { es: '日 sol + 月 luna = brillante', en: '日 sun + 月 moon = bright' } },
          { hanzi: '林', pinyin: 'lín', meaning: { es: '木 árbol + 木 árbol = bosque', en: '木 tree + 木 tree = forest' } },
          { hanzi: '休', pinyin: 'xiū', meaning: { es: '人 persona + 木 árbol = descansar', en: '人 person + 木 tree = to rest' } },
        ],
      },
    ],
    items: ['kou', 'ri', 'yue', 'shan', 'mu', 'huo', 'shui', 'ming'],
    write: ['口', '山', '木', '日'],
    unlocks: 'h-oracle',
  },
];

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [];
