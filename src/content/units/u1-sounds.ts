import type { Item, Lesson, Unit, Reading } from '../types';

export const unit: Unit = {
  id: 'u1',
  title: { es: 'Los sonidos', en: 'The sounds' },
  subtitle: { es: 'Tonos y pinyin: la base de todo', en: 'Tones and pinyin: the base of everything' },
  lessons: ['l-tones', 'l-sounds'],
};

export const items: Item[] = [
  // ── l-tones ──────────────────────────────────────────────
  {
    id: 'ma1',
    hanzi: '妈',
    pinyin: 'mā',
    kind: 'word',
    meaning: { es: 'mamá', en: 'mom' },
    note: {
      es: 'Tono 1: alto y plano, como sostener una nota al cantar.',
      en: 'Tone 1: high and flat, like holding a sung note.',
    },
  },
  {
    id: 'ma2',
    hanzi: '麻',
    pinyin: 'má',
    kind: 'word',
    meaning: { es: 'cáñamo', en: 'hemp' },
    note: {
      es: 'Tono 2: sube, como cuando preguntas «¿Sí?».',
      en: 'Tone 2: rising, like asking "What?".',
    },
  },
  {
    id: 'ma3',
    hanzi: '马',
    pinyin: 'mǎ',
    kind: 'word',
    meaning: { es: 'caballo', en: 'horse' },
    note: {
      es: 'Tono 3: grave, baja y rebota, como un «Bueeeno…» dudoso.',
      en: 'Tone 3: low, dips and bounces, like a doubtful "Weeell…".',
    },
  },
  {
    id: 'ma4',
    hanzi: '骂',
    pinyin: 'mà',
    kind: 'word',
    meaning: { es: 'regañar', en: 'to scold' },
    note: {
      es: 'Tono 4: cae en seco, como una orden: «¡No!».',
      en: 'Tone 4: sharp fall, like a firm "No!".',
    },
  },
  {
    id: 'ma5',
    hanzi: '吗',
    pinyin: 'ma',
    kind: 'word',
    meaning: { es: '(partícula de pregunta)', en: '(question particle)' },
    note: {
      es: 'Tono neutro: corto y ligero, sin acento. Al final de una frase la convierte en pregunta.',
      en: 'Neutral tone: short and light. At the end of a sentence it turns it into a question.',
    },
  },

  // ── l-sounds ─────────────────────────────────────────────
  {
    id: 'baba',
    hanzi: '爸爸',
    pinyin: 'bà ba',
    kind: 'word',
    meaning: { es: 'papá', en: 'dad' },
    note: {
      es: 'La b del pinyin es tu p española, sin soplo de aire: suena casi «pápa».',
      en: 'Pinyin b is the p of "spy": no puff of air, no voicing.',
    },
  },
  {
    id: 'mama',
    hanzi: '妈妈',
    pinyin: 'mā ma',
    kind: 'word',
    meaning: { es: 'mamá', en: 'mom' },
    note: {
      es: 'La segunda sílaba pierde el tono: corta y ligera.',
      en: 'The second syllable loses its tone: short and light.',
    },
  },
  {
    id: 'hao',
    hanzi: '好',
    pinyin: 'hǎo',
    kind: 'word',
    meaning: { es: 'bueno, bien', en: 'good, well' },
    note: {
      es: 'La h suena como una j española suave: «jao». El carácter une 女 (mujer) y 子 (niño).',
      en: 'The h is breathy and slightly raspy. The character joins 女 (woman) and 子 (child).',
    },
  },
  {
    id: 'hen',
    hanzi: '很',
    pinyin: 'hěn',
    kind: 'word',
    meaning: { es: 'muy', en: 'very' },
    note: {
      es: 'Con adjetivos no se usa «ser/estar»: 很 hace de puente. 很好 = (está) muy bien.',
      en: 'Adjectives need no "to be": 很 is the bridge. 很好 = (is) very good.',
    },
  },
  {
    id: 'chi',
    hanzi: '吃',
    pinyin: 'chī',
    kind: 'word',
    meaning: { es: 'comer', en: 'to eat' },
    note: {
      es: 'ch con la punta de la lengua hacia atrás y un soplo de aire. La i aquí no suena «i»: es solo un zumbido.',
      en: 'ch with the tongue tip curled back. The i here is not "ee": just a buzz.',
    },
  },
  {
    id: 'he',
    hanzi: '喝',
    pinyin: 'hē',
    kind: 'word',
    meaning: { es: 'beber', en: 'to drink' },
    note: {
      es: 'La e sola no es la «e» española: pon la boca para decir «o», pero sin redondear los labios.',
      en: 'The lone e sounds like "uh" in "duh".',
    },
  },
  {
    id: 'qu',
    hanzi: '去',
    pinyin: 'qù',
    kind: 'word',
    meaning: { es: 'ir', en: 'to go' },
    note: {
      es: 'q = «ch» de «chico» con soplo de aire. Y esta u es ü: di «i» con labios de «u».',
      en: 'q = "ch" in "cheese" with the tongue tip down behind the lower teeth. This u is ü: say "ee" with rounded lips.',
    },
  },
  {
    id: 'cha',
    hanzi: '茶',
    pinyin: 'chá',
    kind: 'word',
    meaning: { es: 'té', en: 'tea' },
    note: {
      es: 'Arriba lleva 艹 (hierba): las plantas suelen llevar esta «corona».',
      en: 'On top sits 艹 (grass): plants often wear this "crown".',
    },
  },
  {
    id: 's-mama-hen-hao',
    hanzi: '妈妈很好。',
    pinyin: 'mā ma hěn hǎo',
    kind: 'sentence',
    tokens: ['妈妈', '很', '好'],
    meaning: { es: 'Mamá está muy bien.', en: 'Mom is doing very well.' },
  },
  {
    id: 's-baba-he-cha',
    hanzi: '爸爸喝茶。',
    pinyin: 'bà ba hē chá',
    kind: 'sentence',
    tokens: ['爸爸', '喝', '茶'],
    meaning: { es: 'Papá bebe té.', en: 'Dad drinks tea.' },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-tones',
    glyph: '妈',
    title: { es: 'Los cuatro tonos', en: 'The four tones' },
    subtitle: { es: 'Una sílaba, cinco significados', en: 'One syllable, five meanings' },
    tips: [
      {
        title: { es: 'Buenas noticias', en: 'Good news first' },
        body: {
          es: 'El chino no tiene conjugaciones, ni género, ni artículos, y casi no tiene plurales. **Cada carácter es una sílaba** y casi siempre una idea.\n\nLo nuevo son dos cosas: los **tonos** y los **caracteres**. Empezamos por los tonos, porque son la mitad de cada palabra.',
          en: 'Chinese has no conjugations, no gender, no articles and almost no plurals. **Each character is one syllable** and usually one idea.\n\nTwo things are new: **tones** and **characters**. We start with tones, because they are half of every word.',
        },
      },
      {
        title: { es: 'Cuatro melodías', en: 'Four melodies' },
        art: 'tones',
        body: {
          es: 'La misma sílaba cambia de significado según su melodía. Ya usas estas melodías en español, solo que para expresar emociones:\n\n**1 · ā** alto y plano — sostener una nota\n**2 · á** sube — «¿Sí?»\n**3 · ǎ** grave, baja y rebota — «Bueeeno…»\n**4 · à** cae en seco — «¡No!»',
          en: 'The same syllable changes meaning with its melody. You already use these melodies in English, just to show emotion:\n\n**1 · ā** high and flat — holding a note\n**2 · á** rising — "What?"\n**3 · ǎ** low, dips and bounces — "Weeell…"\n**4 · à** sharp fall — "No!"',
        },
      },
    ],
    items: ['ma1', 'ma2', 'ma3', 'ma4', 'ma5'],
    toneDrills: 6,
    unlocks: 'h-han',
  },
  {
    id: 'l-sounds',
    glyph: '好',
    title: { es: 'Pinyin sin acento extranjero', en: 'Pinyin without the accent' },
    subtitle: { es: 'Las letras que engañan', en: 'The letters that trick you' },
    tips: [
      {
        title: { es: 'Tu ventaja: p, t, k', en: 'b, d, g are not what they seem' },
        body: {
          es: 'En pinyin, **b, d, g** no vibran: son exactamente tus **p, t, k** españolas, sin soplo de aire. 爸爸 bàba suena casi «pápa».\n\nLas **p, t, k** del pinyin llevan un soplo de aire fuerte, como en inglés. Pon la mano delante de la boca: con p, t, k debes notar el aire; con b, d, g, no.',
          en: 'Pinyin **b, d, g** are not voiced: they are the p, t, k of "spy", "sty", "sky" — no puff of air.\n\nPinyin **p, t, k** carry a strong puff of air, like "pie", "tie", "kite". Hold a hand in front of your mouth: you should feel air on p, t, k and none on b, d, g.',
        },
      },
      {
        title: { es: 'h, x, q, j', en: 'h, x, q, j' },
        body: {
          es: '**h** = j española suave: 好 hǎo ≈ «jao».\n**x** = una s dicha sonriendo, entre «s» y «sh».\n**q** = «ch» de «chico» con soplo de aire.\n**j** = esa misma «ch», pero sin aire.',
          en: '**h** = a breathy, slightly raspy h.\n**x** = "sh" said with a smile, tongue tip down.\n**q** = "ch" in "cheese", said with a smile.\n**j** = "j" in "jeep", said with a smile.',
        },
      },
      {
        title: { es: 'zh, ch, sh, r · z, c, s', en: 'zh, ch, sh, r · z, c, s' },
        body: {
          es: '**zh, ch, sh, r**: la punta de la lengua hacia atrás. **sh** como en «show»; **ch** como la tuya, con aire; **zh** = esa «ch» sin aire. La **r** nunca vibra: es esa «sh» con voz.\n\n**z** = «ts» suave (nunca la z española). **c** = «ts» con aire (¡nunca «k»!). **s** = tu s.',
          en: '**zh, ch, sh, r**: curl the tongue tip back. **zh** ≈ "j" in "jump". **r** is never rolled: an English r with the tongue tip curled back.\n\n**z** = "ds" in "kids". **c** = "ts" in "cats" (never "k"!). **s** = as in "see".',
        },
      },
      {
        title: { es: 'Tres vocales con truco', en: 'Three tricky vowels' },
        body: {
          es: '**ü** = di «i» con los labios de «u». Tras j, q, x, y se escribe u: 去 qù.\n\n**e** sola = di «o» sin redondear los labios: 喝 hē.\n\n**i** tras zh, ch, sh, r, z, c, s no suena «i»: mantén la consonante y añade voz, como un zumbido: 吃 chī.',
          en: '**ü** = say "ee" with rounded lips. After j, q, x, y it is written u: 去 qù.\n\n**e** alone = "uh" in "duh": 喝 hē.\n\n**i** after zh, ch, sh, r, z, c, s is not "ee": hold the consonant and add voice, like a buzz: 吃 chī.',
        },
      },
    ],
    items: ['baba', 'mama', 'hao', 'hen', 'chi', 'he', 'qu', 'cha', 's-mama-hen-hao', 's-baba-he-cha'],
    toneDrills: 3,
    unlocks: 'h-tea',
  },
];

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [];
