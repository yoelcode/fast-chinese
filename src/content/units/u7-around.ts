import type { Item, L10n, Lesson, Reading, ReadingLine, Unit } from '../types';

/**
 * Unit 7: Getting around (factory/work-orders/WO-011-unit-7-getting-around.md).
 * Lessons, in order: l-where, l-directions, l-transport.
 * Reuses only words from units 1–6 plus its own.
 * Erhua words (哪儿, 这儿, 那儿) are written as standard pinyin writes them, with
 * 儿 merged into the syllable before it: 'nǎr'. Word cards show nǎr above 哪 and
 * nothing above 儿 (see charSyllables in src/engine/pinyin.ts).
 */
export const unit: Unit = {
  id: 'u7',
  title: { es: 'Moverse', en: 'Getting around' },
  subtitle: { es: 'Direcciones, transporte y lugares', en: 'Directions, transport and places' },
  lessons: ['l-where', 'l-directions', 'l-transport'],
};

export const items: Item[] = [
  // ── l-where ──────────────────────────────────────────────
  {
    id: 'zai',
    hanzi: '在',
    pinyin: 'zài',
    kind: 'word',
    meaning: { es: 'estar (en un sitio)', en: 'to be at, in' },
    note: {
      es: 'El «estar» de los lugares: 我在中国 = estoy en China. Ya lo viste en 现在, «el momento en que estás». z = «ts» suave: «tsái», cayendo.',
      en: 'To be at a place: 我在中国 = I am in China. You met it in 现在, "the moment you are in". Pinyin z is the "ds" in "kids": "dzai", falling.',
    },
  },
  {
    id: 'nar-where',
    hanzi: '哪儿',
    pinyin: 'nǎr',
    kind: 'word',
    meaning: { es: '¿dónde?', en: 'where?' },
    note: {
      es: '哪 = 口 (boca) + 那 (allí): la boca que pregunta «¿allí, dónde?». 儿 no es otra sílaba: solo curva la lengua al final, «nar». En el sur, y por escrito, se dice 哪里 (nǎ lǐ).',
      en: '哪 = 口 (mouth) + 那 (there): the mouth asking "there… where?". 儿 is not an extra syllable: just curl the tongue at the end, "nar". In the south, and in writing, people use 哪里 (nǎ lǐ).',
    },
  },
  {
    id: 'zher',
    hanzi: '这儿',
    pinyin: 'zhèr',
    kind: 'word',
    meaning: { es: 'aquí', en: 'here' },
    note: {
      es: 'El 这 de 这个 (esto) + 儿: «aquí». zh = «ch» sin aire y con la lengua hacia atrás: «cher», cayendo.',
      en: 'The 这 of 这个 (this) + 儿: "here". Sounds like "jer" with the tongue tip curled back, falling.',
    },
  },
  {
    id: 'nar-there',
    hanzi: '那儿',
    pinyin: 'nàr',
    kind: 'word',
    meaning: { es: 'allí', en: 'there' },
    note: {
      es: 'El 那 de 那个 (eso) + 儿: «allí». Ojo al tono: 那儿 cae (nàr) y 哪儿 baja y sube (nǎr). La pregunta va en el tono.',
      en: 'The 那 of 那个 (that) + 儿: "there". Mind the tone: 那儿 falls (nàr), 哪儿 dips and rises (nǎr). The question is in the tone.',
    },
  },
  {
    id: 'cesuo',
    hanzi: '厕所',
    pinyin: 'cè suǒ',
    kind: 'word',
    meaning: { es: 'baño, aseo', en: 'restroom, toilet' },
    note: {
      es: '厕 (retrete) + 所 (lugar): «el sitio del retrete». c = «ts» con aire: «tsé suo».',
      en: '厕 (latrine) + 所 (place): "the latrine place". Pinyin c is the "ts" in "cats": "tsuh swoh".',
    },
  },
  {
    id: 'jiudian',
    hanzi: '酒店',
    pinyin: 'jiǔ diàn',
    kind: 'word',
    meaning: { es: 'hotel', en: 'hotel' },
    note: {
      es: '酒 (alcohol, el de 啤酒) + 店 (tienda): antes era la taberna; hoy es el hotel, sobre todo si es grande.',
      en: '酒 (alcohol, as in 啤酒) + 店 (shop): once a tavern, today a hotel, especially a big one.',
    },
  },
  {
    id: 'yuan-far',
    hanzi: '远',
    pinyin: 'yuǎn',
    kind: 'word',
    meaning: { es: 'lejos', en: 'far' },
    note: {
      es: 'Abajo a la izquierda, 辶: la pieza de «caminar», la misma de 这. Mucho camino: lejos.',
      en: 'At the bottom left, 辶: the "walking" piece, also in 这. A long walk: far.',
    },
  },
  {
    id: 'jin-near',
    hanzi: '近',
    pinyin: 'jìn',
    kind: 'word',
    meaning: { es: 'cerca', en: 'near, close' },
    note: {
      es: 'También lleva 辶 (caminar): poco camino, cerca. 远 y 近 son pareja: apréndelas juntas. j = «ch» sin aire: «chin», cayendo.',
      en: 'It also has 辶 (walking): a short walk, near. 远 and 近 are a pair: learn them together. Pinyin j is the "j" in "jeep": "jeen", falling.',
    },
  },
  {
    id: 's-cesuo-zai-nar',
    hanzi: '厕所在哪儿？',
    pinyin: 'cè suǒ zài nǎr',
    kind: 'sentence',
    tokens: ['厕所', '在', '哪儿'],
    meaning: { es: '¿Dónde está el baño?', en: 'Where is the restroom?' },
  },
  {
    id: 's-jiudian-zai-nar',
    hanzi: '酒店在那儿。',
    pinyin: 'jiǔ diàn zài nàr',
    kind: 'sentence',
    tokens: ['酒店', '在', '那儿'],
    meaning: { es: 'El hotel está allí.', en: 'The hotel is over there.' },
  },
  {
    id: 's-jiudian-yuan-ma',
    hanzi: '酒店远吗？',
    pinyin: 'jiǔ diàn yuǎn ma',
    kind: 'sentence',
    tokens: ['酒店', '远', '吗'],
    meaning: { es: '¿Está lejos el hotel?', en: 'Is the hotel far?' },
  },
  {
    id: 's-bu-yuan-hen-jin',
    hanzi: '不远，很近。',
    pinyin: 'bù yuǎn hěn jìn',
    kind: 'sentence',
    tokens: ['不', '远', '很', '近'],
    meaning: { es: 'No está lejos, está muy cerca.', en: "It's not far, it's really close." },
  },

  // ── l-directions ─────────────────────────────────────────
  {
    id: 'zuo-left',
    hanzi: '左',
    pinyin: 'zuǒ',
    kind: 'word',
    meaning: { es: 'izquierda', en: 'left' },
    note: {
      es: 'Arriba, una mano; abajo, 工 (herramienta). Piensa en la izquierda sujetando la herramienta mientras la derecha trabaja. «tsuǒ», bajando y subiendo.',
      en: 'On top, a hand; below, 工 (a tool). Picture your left hand holding the tool while the right one works. Pinyin z is "ds": "dzwoh".',
    },
  },
  {
    id: 'you-right',
    hanzi: '右',
    pinyin: 'yòu',
    kind: 'word',
    meaning: { es: 'derecha', en: 'right' },
    note: {
      es: 'La misma forma de mano que en 左, pero con 口 (boca) debajo: piensa en la mano con la que comes, la derecha. Suena «iou», cayendo.',
      en: 'The same hand shape as in 左, with 口 (mouth) underneath: think of the hand that feeds you, the right one. Sounds like "yo!", falling.',
    },
  },
  {
    id: 'qian-front',
    hanzi: '前',
    pinyin: 'qián',
    kind: 'word',
    meaning: { es: 'delante', en: 'front, ahead' },
    note: {
      es: 'Delante, y también «antes». Suena exactamente igual que 钱 (dinero): solo cambia la escritura. q = «ch» con aire: «chién».',
      en: 'In front, and also "before". Sounds exactly like 钱 (money): only the writing differs. Pinyin q is "ch" with a smile: "chyen".',
    },
  },
  {
    id: 'hou-back',
    hanzi: '后',
    pinyin: 'hòu',
    kind: 'word',
    meaning: { es: 'detrás; después', en: 'behind; after' },
    note: {
      es: 'Detrás, y también «después». Es la pareja de 前: 前 delante, 后 detrás. h = jota suave: «jou», cayendo.',
      en: 'Behind, and also "after". It pairs with 前: 前 in front, 后 behind. Sounds like "hoe!", said sharply.',
    },
  },
  {
    id: 'wang-toward',
    hanzi: '往',
    pinyin: 'wǎng',
    kind: 'word',
    meaning: { es: 'hacia', en: 'toward' },
    note: {
      es: 'A la izquierda, 彳, la pieza de los pasos, la misma de 行. 往左走 encadena tres terceros tonos: como en 你好, los dos primeros suben solos.',
      en: 'On the left, 彳, the "steps" piece, also in 行. 往左走 strings three third tones together: as in 你好, the first two rise by themselves.',
    },
  },
  {
    id: 'zou',
    hanzi: '走',
    pinyin: 'zǒu',
    kind: 'word',
    meaning: { es: 'andar, ir', en: 'to walk, to go' },
    note: {
      es: 'Abajo se ve un pie en marcha. Es andar, pero también «irse»: 走！ a secas = ¡vámonos! «tsou», bajando y subiendo.',
      en: 'At the bottom is a foot on the move. It means to walk, and also to leave: 走！ on its own = let\'s go! Pinyin z is "ds": "dzoh".',
    },
  },
  {
    id: 'yizhi',
    hanzi: '一直',
    pinyin: 'yì zhí',
    kind: 'word',
    meaning: { es: 'todo recto; todo el rato', en: 'straight on; all along' },
    note: {
      es: '一 (uno) + 直 (recto): sin desviarte. 一 se dice yì porque le sigue un segundo tono. Ojo: también significa «todo el rato»: 我一直很忙.',
      en: '一 (one) + 直 (straight): without turning off. 一 is said yì because a second tone follows. It also means "all along": 我一直很忙.',
    },
  },
  {
    id: 'dao-arrive',
    hanzi: '到',
    pinyin: 'dào',
    kind: 'word',
    meaning: { es: 'llegar a', en: 'to arrive, to reach' },
    note: {
      es: '到了！ = ¡ya hemos llegado!, lo que dice el taxista al parar. Apréndelo en bloque, como 太…了; los otros usos de 了 llegarán más adelante. d = tu t: «tao».',
      en: '到了！ = here we are!, what the taxi driver says as he stops. Learn it as a chunk, like 太…了; the other uses of 了 come later. Pinyin d is the t in "sty".',
    },
  },
  {
    id: 's-wang-zuo-zou',
    hanzi: '往左走。',
    pinyin: 'wǎng zuǒ zǒu',
    kind: 'sentence',
    tokens: ['往', '左', '走'],
    meaning: { es: 'Gira a la izquierda.', en: 'Turn left.' },
  },
  {
    id: 's-yizhi-wang-qian-zou',
    hanzi: '一直往前走。',
    pinyin: 'yì zhí wǎng qián zǒu',
    kind: 'sentence',
    tokens: ['一直', '往', '前', '走'],
    meaning: { es: 'Sigue todo recto.', en: 'Go straight ahead.' },
  },
  {
    id: 's-wang-you-zou-bu-yuan',
    hanzi: '往右走，不远。',
    pinyin: 'wǎng yòu zǒu bù yuǎn',
    kind: 'sentence',
    tokens: ['往', '右', '走', '不', '远'],
    meaning: { es: 'Gira a la derecha, no está lejos.', en: "Turn right, it's not far." },
  },
  {
    id: 's-dao-le',
    hanzi: '到了！',
    pinyin: 'dào le',
    kind: 'sentence',
    tokens: ['到', '了'],
    meaning: { es: '¡Ya hemos llegado!', en: 'Here we are!' },
  },

  // ── l-transport ──────────────────────────────────────────
  {
    id: 'che',
    hanzi: '车',
    pinyin: 'chē',
    kind: 'word',
    meaning: { es: 'coche, vehículo', en: 'car, vehicle' },
    note: {
      es: 'Empezó como el dibujo de un carro visto desde arriba: el eje y sus dos ruedas. Hoy es cualquier vehículo. ch con la lengua hacia atrás y aire: «che».',
      en: 'It began as a drawing of a cart seen from above: the axle and its two wheels. Today it means any vehicle. ch with the tongue tip curled back: "chuh".',
    },
  },
  {
    id: 'zuo-sit',
    hanzi: '坐',
    pinyin: 'zuò',
    kind: 'word',
    meaning: { es: 'sentarse; ir en', en: 'to sit; to ride, take' },
    note: {
      es: 'Dos personas 人 sentadas en el suelo 土. Primero «sentarse»; con un vehículo, «ir en»: 坐地铁 = ir en metro. Ojo: 坐 cae (zuò); 左 baja y sube (zuǒ).',
      en: 'Two people 人 sitting on the ground 土. First "to sit"; with a vehicle, "to ride": 坐地铁 = take the subway. Careful: 坐 falls (zuò); 左 dips and rises (zuǒ).',
    },
  },
  {
    id: 'ditie',
    hanzi: '地铁',
    pinyin: 'dì tiě',
    kind: 'word',
    meaning: { es: 'metro', en: 'subway' },
    note: {
      es: '地 (tierra) + 铁 (hierro): «el hierro bajo tierra». d = tu t de siempre; t = una t con un soplo de aire.',
      en: '地 (ground) + 铁 (iron): "the iron under the ground". Pinyin d is the t in "sty"; t is the English t: "dee tyeh".',
    },
  },
  {
    id: 'chuzuche',
    hanzi: '出租车',
    pinyin: 'chū zū chē',
    kind: 'word',
    meaning: { es: 'taxi', en: 'taxi, cab' },
    note: {
      es: '出租 (alquilar) + 车 (coche): «coche de alquiler». Lo verás escrito en muchos taxis.',
      en: '出租 (to rent out) + 车 (car): "car for hire". You will see it written on many taxis.',
    },
  },
  {
    id: 'jichang',
    hanzi: '机场',
    pinyin: 'jī chǎng',
    kind: 'word',
    meaning: { es: 'aeropuerto', en: 'airport' },
    note: {
      es: '机 (máquina, avión: 飞机) + 场 (explanada): «la explanada de los aviones».',
      en: '机 (machine, plane: 飞机) + 场 (open ground): "the field for planes".',
    },
  },
  {
    id: 'huochezhan',
    hanzi: '火车站',
    pinyin: 'huǒ chē zhàn',
    kind: 'word',
    meaning: { es: 'estación de tren', en: 'train station' },
    note: {
      es: 'Ya conoces 火 (fuego): 火车, «vehículo de fuego», es el tren, por las primeras locomotoras de vapor. Más 站, estación.',
      en: 'You know 火 (fire): 火车, "fire vehicle", is a train, after the first steam engines. Add 站, station.',
    },
  },
  {
    id: 'zenme',
    hanzi: '怎么',
    pinyin: 'zěn me',
    kind: 'word',
    meaning: { es: '¿cómo?', en: 'how?' },
    note: {
      es: 'Va justo delante del verbo: 怎么去？ = ¿cómo se va? 么 es ligero, sin tono: «tsén me».',
      en: 'It goes right before the verb: 怎么去？ = how do I get there? 么 is light and toneless: "dzuhn muh".',
    },
  },
  {
    id: 'dache',
    hanzi: '打车',
    pinyin: 'dǎ chē',
    kind: 'word',
    meaning: { es: 'coger un taxi', en: 'to take a taxi' },
    note: {
      es: 'A la izquierda de 打, 扌 (mano): levanta la mano y para un coche. Vale igual si lo pides con el móvil.',
      en: 'On the left of 打, 扌 (hand): raise your hand and stop a car. It works just as well when you book by app.',
    },
  },
  {
    id: 's-wo-zuo-ditie-qu',
    hanzi: '我坐地铁去。',
    pinyin: 'wǒ zuò dì tiě qù',
    kind: 'sentence',
    tokens: ['我', '坐', '地铁', '去'],
    meaning: { es: 'Voy en metro.', en: "I'll take the subway." },
  },
  {
    id: 's-qu-jichang-zenme-zou',
    hanzi: '去机场怎么走？',
    pinyin: 'qù jī chǎng zěn me zǒu',
    kind: 'sentence',
    tokens: ['去', '机场', '怎么', '走'],
    meaning: { es: '¿Cómo se va al aeropuerto?', en: 'How do I get to the airport?' },
  },
  {
    id: 's-women-dache-qu-jiudian',
    hanzi: '我们打车去酒店。',
    pinyin: 'wǒ men dǎ chē qù jiǔ diàn',
    kind: 'sentence',
    tokens: ['我们', '打车', '去', '酒店'],
    meaning: { es: 'Vamos al hotel en taxi.', en: "We're taking a taxi to the hotel." },
  },
  {
    id: 's-huochezhan-zai-nar',
    hanzi: '火车站在哪儿？',
    pinyin: 'huǒ chē zhàn zài nǎr',
    kind: 'sentence',
    tokens: ['火车站', '在', '哪儿'],
    meaning: { es: '¿Dónde está la estación de tren?', en: 'Where is the train station?' },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-where',
    glyph: '在',
    title: { es: '¿Dónde está?', en: 'Where is it?' },
    subtitle: { es: '在, el «estar» de los lugares', en: '在: saying where things are' },
    tips: [
      {
        title: { es: 'Ser y estar', en: 'What it is, where it is' },
        body: {
          es: '**是** es «ser»: 我是西班牙人. Para decir **dónde está** algo, el chino cambia de verbo, igual que tú cambias a «estar»: **在**. 酒店**在**那儿 = el hotel está allí.\n\nLa pregunta no cambia el orden: **哪儿** va donde iría la respuesta. 厕所在哪儿？ es, palabra por palabra, «¿el baño está dónde?».',
          en: 'English uses "is" both for what something is and for where it is. Chinese splits them: **是** for what it is (我是西班牙人), **在** for **where it is**: 酒店**在**那儿 = the hotel is over there.\n\nThe question keeps the word order: **哪儿** sits where the answer would go. 厕所在哪儿？ is, word for word, "restroom is-at where?".',
        },
        examples: [
          { hanzi: '厕所在哪儿？', pinyin: 'cè suǒ zài nǎr', meaning: { es: '¿Dónde está el baño?', en: 'Where is the restroom?' } },
          { hanzi: '厕所在这儿。', pinyin: 'cè suǒ zài zhèr', meaning: { es: 'El baño está aquí.', en: 'The restroom is here.' } },
          { hanzi: '我是西班牙人。', pinyin: 'wǒ shì Xī bān yá rén', meaning: { es: 'Soy español. (ser: 是)', en: "I'm Spanish. (what: 是)" } },
        ],
      },
    ],
    items: [
      'zai',
      'nar-where',
      'zher',
      'nar-there',
      'cesuo',
      'jiudian',
      'yuan-far',
      'jin-near',
      's-cesuo-zai-nar',
      's-jiudian-zai-nar',
      's-jiudian-yuan-ma',
      's-bu-yuan-hen-jin',
    ],
    write: ['在', '远', '近'],
    toneDrills: 2,
    unlocks: 'h-marco-polo',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-jiudian-yuan-ma' },
          { speaker: 'b', item: 's-bu-yuan-hen-jin', gap: { wrong: ['s-jintian-xingqi-wu', 's-jiaozi-hen-haochi'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-cesuo-zai-nar' },
          { speaker: 'b', item: 'nar-there', gap: { wrong: ['mingtian', 'xianjin'] } },
          { speaker: 'a', item: 'xiexie' },
        ],
      },
    ],
  },
  {
    id: 'l-directions',
    glyph: '左',
    title: { es: 'Izquierda, derecha', en: 'Directions' },
    subtitle: { es: 'Recto, a la izquierda y ¡ya hemos llegado!', en: 'Left, right, straight ahead, and here we are' },
    tips: [
      {
        title: { es: 'Hacia… y anda', en: 'Toward… and go' },
        body: {
          es: 'Donde tú dices «gira a la izquierda», el chino dice «**hacia la izquierda anda**»: **往 + dirección + 走**. 往左走, 往右走, 往前走.\n\nPara «sigue todo recto», pon **一直** delante: 一直往前走. Y cuando por fin llegas: **到了！**',
          en: 'Where English says "turn left", Chinese says "**toward the left, go**": **往 + direction + 走**. 往左走, 往右走, 往前走.\n\nFor "keep going straight", put **一直** in front: 一直往前走. And when you finally get there: **到了！**',
        },
        examples: [
          { hanzi: '往右走。', pinyin: 'wǎng yòu zǒu', meaning: { es: 'Gira a la derecha.', en: 'Turn right.' } },
          { hanzi: '往后走。', pinyin: 'wǎng hòu zǒu', meaning: { es: 'Vuelve hacia atrás.', en: 'Go back.' } },
          { hanzi: '一直往前走。', pinyin: 'yì zhí wǎng qián zǒu', meaning: { es: 'Sigue todo recto.', en: 'Go straight ahead.' } },
        ],
      },
    ],
    items: [
      'zuo-left',
      'you-right',
      'qian-front',
      'hou-back',
      'wang-toward',
      'zou',
      'yizhi',
      'dao-arrive',
      's-wang-zuo-zou',
      's-yizhi-wang-qian-zou',
      's-wang-you-zou-bu-yuan',
      's-dao-le',
    ],
    write: ['左', '右', '走'],
    toneDrills: 3,
    unlocks: 'h-compass',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-cesuo-zai-nar' },
          { speaker: 'b', item: 's-wang-you-zou-bu-yuan', gap: { wrong: ['s-tai-gui-le', 's-fuwuyuan-maidan'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-jiudian-yuan-ma' },
          { speaker: 'b', item: 's-bu-yuan-hen-jin' },
          { speaker: 'b', item: 's-dao-le', gap: { wrong: ['s-wo-bu-chi-rou', 's-ni-shengri-ji-yue-ji-hao'] } },
        ],
      },
    ],
  },
  {
    id: 'l-transport',
    glyph: '车',
    title: { es: 'En metro, en taxi', en: 'Transport' },
    subtitle: { es: 'Metro, taxi, tren y aeropuerto', en: 'Subway, taxi, train and airport' },
    tips: [
      {
        title: { es: 'Primero el vehículo', en: 'Vehicle first' },
        body: {
          es: 'En español el medio va al final: «voy al aeropuerto **en metro**». En chino va **delante**, antes del 去: **坐 + vehículo + 去 + lugar**. 我坐地铁去机场.\n\nPara preguntar el camino, **怎么** justo delante del verbo: 去机场**怎么**走？ = ¿cómo se va al aeropuerto?',
          en: 'English puts the vehicle last: "I\'m going to the airport **by subway**". Chinese puts it **first**, before 去: **坐 + vehicle + 去 + place**. 我坐地铁去机场.\n\nTo ask the way, put **怎么** right before the verb: 去机场**怎么**走？ = how do I get to the airport?',
        },
        examples: [
          { hanzi: '我坐地铁去机场。', pinyin: 'wǒ zuò dì tiě qù jī chǎng', meaning: { es: 'Voy al aeropuerto en metro.', en: "I'm taking the subway to the airport." } },
          { hanzi: '我坐出租车去。', pinyin: 'wǒ zuò chū zū chē qù', meaning: { es: 'Voy en taxi.', en: "I'm going by taxi." } },
          { hanzi: '去火车站怎么走？', pinyin: 'qù huǒ chē zhàn zěn me zǒu', meaning: { es: '¿Cómo se va a la estación de tren?', en: 'How do I get to the train station?' } },
        ],
      },
    ],
    items: [
      'che',
      'zuo-sit',
      'ditie',
      'chuzuche',
      'jichang',
      'huochezhan',
      'zenme',
      'dache',
      's-wo-zuo-ditie-qu',
      's-qu-jichang-zenme-zou',
      's-women-dache-qu-jiudian',
      's-huochezhan-zai-nar',
    ],
    write: ['车', '火', '坐'],
    toneDrills: 2,
    unlocks: 'h-grand-canal',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-women-dache-qu-jiudian' },
          { speaker: 'b', item: 's-wo-zuo-ditie-qu', gap: { wrong: ['s-jiaozi-hen-haochi', 's-mingtian-shi-wo-shengri'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 'nihao' },
          { speaker: 'b', item: 's-huochezhan-zai-nar', gap: { wrong: ['s-wo-zuo-ditie-qu', 's-bu-yuan-hen-jin'] } },
          { speaker: 'a', item: 's-yizhi-wang-qian-zou' },
        ],
      },
    ],
    rolePlay: {
      scene: {
        es: 'Vas por la calle con la maleta. Ya has saludado a un señor y ahora le preguntas por la estación de tren y por el baño.',
        en: 'You are out on the street with your suitcase. You have just said hello to a man; now ask him for the train station and the restroom.',
      },
      you: 'b',
      lines: [
        { speaker: 'b', item: 's-huochezhan-zai-nar' },
        { speaker: 'a', item: 's-yizhi-wang-qian-zou' },
        { speaker: 'b', item: 's-cesuo-zai-nar' },
        { speaker: 'a', item: 's-wang-you-zou-bu-yuan' },
        { speaker: 'b', item: 'xiexie' },
        { speaker: 'a', item: 'bukeqi' },
      ],
    },
  },
];

// ── Graded readings ─────────────────────────────────────────

const LUCIA: L10n = { es: 'Lucía', en: 'Lucía' };
const WANG: L10n = { es: 'Wang', en: 'Wang' };
const ANA: L10n = { es: 'Ana', en: 'Ana' };
const LI: L10n = { es: 'Li', en: 'Li' };
const MAN: L10n = { es: 'Señor', en: 'Man' };

function line(speaker: L10n | null, tokens: string, es: string, en: string): ReadingLine {
  return { ...(speaker ? { speaker } : {}), tokens: tokens.trim().split(/\s+/), translation: { es, en } };
}

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [
  {
    id: 'r-hotel',
    after: 'l-where',
    title: { es: '¿Dónde está el hotel?', en: 'Where is the hotel?' },
    intro: {
      es: 'Lucía pasa el fin de semana en Shanghái. Sale de la estación con la maleta y busca su hotel.',
      en: 'Lucía is spending the weekend in Shanghai. She leaves the station with her suitcase, looking for her hotel.',
    },
    lines: [
      line(LUCIA, '你好 ！ 酒店 在 哪儿 ？', '¡Hola! ¿Dónde está el hotel?', 'Hello! Where is the hotel?'),
      line(MAN, '酒店 ？ 很 近 。', '¿El hotel? Está muy cerca.', "The hotel? It's really close."),
      line(LUCIA, '在 那儿 吗 ？', '(Señala el final de la calle.) ¿Está allí?', '(She points to the end of the street.) Is it over there?'),
      line(MAN, '不 在 那儿 。 在 这儿 ！', '(Se ríe y señala detrás de ella.) No está allí. ¡Está aquí!', '(He laughs and points behind her.) Not over there. It\'s here!'),
      line(LUCIA, '这儿 ？', '(Se da la vuelta.) ¿Aquí?', '(She turns around.) Here?'),
      line(LUCIA, '太 近 了 ！ 谢谢 ！', '(El hotel está justo detrás de ella.) ¡Pero si está aquí mismo! ¡Gracias!', "(The hotel is right behind her.) It's right here! Thanks!"),
      line(MAN, '不客气 。', 'De nada.', "You're welcome."),
    ],
    questions: [
      {
        question: { es: '¿Dónde está el hotel?', en: 'Where is the hotel?' },
        options: [
          { es: 'Justo detrás de Lucía', en: 'Right behind Lucía' },
          { es: 'Al final de la calle', en: 'At the end of the street' },
          { es: 'Lejos de la estación', en: 'Far from the station' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué hace el señor cuando Lucía señala el final de la calle?', en: 'What does the man do when Lucía points to the end of the street?' },
        options: [
          { es: 'Se ríe y señala detrás de ella', en: 'He laughs and points behind her' },
          { es: 'Le dice que no lo sabe', en: "He says he doesn't know" },
          { es: 'Le dice que sí, que está allí', en: "He says yes, it's there" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-restroom',
    after: 'l-directions',
    title: { es: 'Con prisa', en: 'In a hurry' },
    intro: {
      es: 'Ana pasea con su vecino Li por un parque enorme. De repente, se para en seco.',
      en: 'Ana is walking with her neighbor Li in a huge park. Suddenly she stops dead.',
    },
    lines: [
      line(ANA, '厕所 在 哪儿 ？', '¿Dónde está el baño?', 'Where is the restroom?'),
      line(
        LI,
        '一直 往 前 走 ， 往 左 走 ， 往 右 走 …',
        'Sigue todo recto, gira a la izquierda, luego a la derecha…',
        'Go straight ahead, turn left, then right…',
      ),
      line(ANA, '远 吗 ？', '¿Está lejos?', 'Is it far?'),
      line(LI, '很 远 。', 'Bastante lejos.', "It's pretty far."),
      line(ANA, '太 远 了 ！', '¡Demasiado lejos!', "That's too far!"),
      line(LI, '走 ！ 我 也 去 ！', '¡Vamos! ¡Yo también voy!', "Let's go! I'm coming too!"),
      line(LI, '到 了 ！', '(Diez minutos después, sin aliento.) ¡Ya hemos llegado!', '(Ten minutes later, out of breath.) Here we are!'),
    ],
    questions: [
      {
        question: { es: '¿Qué busca Ana?', en: 'What is Ana looking for?' },
        options: [
          { es: 'El baño', en: 'The restroom' },
          { es: 'Un hotel', en: 'A hotel' },
          { es: 'Una tetería', en: 'A tea house' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Está cerca?', en: 'Is it close?' },
        options: [
          { es: 'No, está bastante lejos', en: "No, it's pretty far" },
          { es: 'Sí, muy cerca', en: 'Yes, very close' },
          { es: 'Está justo detrás de ellos', en: "It's right behind them" },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué hace Li?', en: 'What does Li do?' },
        options: [
          { es: 'Va con Ana', en: 'He goes with Ana' },
          { es: 'Se va a casa', en: 'He goes home' },
          { es: 'Se toma un té', en: 'He has some tea' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-airport',
    after: 'l-transport',
    title: { es: 'Un vuelo muy temprano', en: 'A very early flight' },
    intro: {
      es: 'Lucía vuelve mañana a España de vacaciones. Le pregunta a Wang cómo llegar al aeropuerto.',
      en: 'Lucía is flying home to Spain for the holidays tomorrow. She asks Wang how to get to the airport.',
    },
    lines: [
      line(
        LUCIA,
        '我 明天 早上 五 点 去 机场 。 去 机场 怎么 走 ？',
        'Mañana a las cinco de la mañana me voy al aeropuerto. ¿Cómo se va?',
        "Tomorrow at five in the morning I'm going to the airport. How do I get there?",
      ),
      line(WANG, '坐 地铁 。', 'En metro.', 'By subway.'),
      line(LUCIA, '早上 五 点 有 地铁 吗 ？', '¿Hay metro a las cinco de la mañana?', 'Is there a subway at five in the morning?'),
      line(WANG, '没有 。 你 打车 去 。', '(Lo piensa.) No. Coge un taxi.', '(He thinks.) No. Take a taxi.'),
      line(LUCIA, '打车 太 贵 了 ！', '¡El taxi es carísimo!', 'A taxi is way too expensive!'),
      line(WANG, '没关系 ， 我 有 车 。 我 帮 你 ！', 'No pasa nada, tengo coche. ¡Te ayudo yo!', "Don't worry, I have a car. I'll help you!"),
      line(LUCIA, '太 好 了 ！ 谢谢 ！', '¡Genial! ¡Gracias!', 'Great! Thanks!'),
      line(WANG, '不客气 。 明天 四 点 半 ！', '(Sonríe.) De nada. ¡Mañana a las cuatro y media!', "(He smiles.) You're welcome. Tomorrow at four thirty!"),
      line(LUCIA, '四 点 半 ？！', '¿¡A las cuatro y media!?', 'Four thirty?!'),
    ],
    questions: [
      {
        question: { es: '¿Por qué no va Lucía en metro?', en: "Why doesn't Lucía take the subway?" },
        options: [
          { es: 'A las cinco de la mañana no hay metro', en: "There's no subway at five in the morning" },
          { es: 'El metro es muy caro', en: 'The subway is very expensive' },
          { es: 'No sabe dónde está el metro', en: "She doesn't know where the subway is" },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Cómo va a ir Lucía al aeropuerto?', en: 'How will Lucía get to the airport?' },
        options: [
          { es: 'En el coche de Wang', en: "In Wang's car" },
          { es: 'En taxi', en: 'By taxi' },
          { es: 'En tren', en: 'By train' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿A qué hora quedan?', en: 'What time do they plan to meet?' },
        options: [
          { es: 'A las cuatro y media', en: 'At four thirty' },
          { es: 'A las cinco', en: 'At five' },
          { es: 'A las cinco y media', en: 'At five thirty' },
        ],
        answer: 0,
      },
    ],
  },
];
