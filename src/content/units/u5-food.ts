import type { Item, L10n, Lesson, Reading, ReadingLine, Unit } from '../types';

/**
 * Unit 5: Eating and drinking (factory/work-orders/WO-008-unit-5-food.md).
 * Lessons, in order: l-food, l-ordering, l-paying.
 */
export const unit: Unit = {
  id: 'u5',
  title: { es: 'Comer y beber', en: 'Eating and drinking' },
  subtitle: { es: 'Pedir en un restaurante y pagar', en: 'Ordering in a restaurant and paying' },
  lessons: ['l-food', 'l-ordering', 'l-paying'],
};

export const items: Item[] = [
  // ── l-food ───────────────────────────────────────────────
  {
    id: 'fan',
    hanzi: '饭',
    pinyin: 'fàn',
    kind: 'word',
    meaning: { es: 'comida', en: 'meal, food' },
    note: {
      es: 'A la izquierda, 饣 (comida). 吃饭, «comer arroz», es simplemente comer: cualquier comida del día.',
      en: 'On the left, 饣 (food). 吃饭, "eat rice", simply means to have a meal, any meal of the day.',
    },
  },
  {
    id: 'mifan',
    hanzi: '米饭',
    pinyin: 'mǐ fàn',
    kind: 'word',
    meaning: { es: 'arroz (cocido)', en: '(cooked) rice' },
    note: {
      es: '米 es el grano crudo; 米饭, el arroz ya cocido que llega a la mesa.',
      en: '米 is the raw grain; 米饭 is the cooked rice that reaches the table.',
    },
  },
  {
    id: 'miantiao',
    hanzi: '面条',
    pinyin: 'miàn tiáo',
    kind: 'word',
    meaning: { es: 'fideos', en: 'noodles' },
    note: {
      es: 'Literalmente «tiras (条) de harina (面)». Ojo: 面 solo también significa «cara».',
      en: 'Literally "strips (条) of flour (面)". Careful: 面 on its own can also mean "face".',
    },
  },
  {
    id: 'cai',
    hanzi: '菜',
    pinyin: 'cài',
    kind: 'word',
    meaning: { es: 'plato; verdura', en: 'dish; vegetables' },
    note: {
      es: 'Arriba lleva 艹 (hierba), como 茶: primero fue la verdura, hoy es cualquier plato. c = «ts» con aire: «tsai».',
      en: 'On top sits 艹 (grass), as in 茶: first it meant greens, now any dish. c = "ts" in "cats": "tsai".',
    },
  },
  {
    id: 'rou',
    hanzi: '肉',
    pinyin: 'ròu',
    kind: 'word',
    meaning: { es: 'carne', en: 'meat' },
    note: {
      es: 'Piensa en un filete con dos vetas de grasa. La r no vibra: es una «sh» con voz.',
      en: 'Think of a steak with two streaks of fat. The r is an English r with the tongue tip curled back.',
    },
  },
  {
    id: 'jiaozi',
    hanzi: '饺子',
    pinyin: 'jiǎo zi',
    kind: 'word',
    meaning: { es: 'jiaozi (empanadillas)', en: 'dumplings' },
    note: {
      es: 'Las empanadillas clásicas del norte de China, imprescindibles en Año Nuevo. j = «ch» sin aire: «chiao-tse».',
      en: "Northern China's classic dumplings, a must at New Year. j = \"j\" in \"jeep\": \"jyow-dzuh\".",
    },
  },
  {
    id: 'haochi',
    hanzi: '好吃',
    pinyin: 'hǎo chī',
    kind: 'word',
    meaning: { es: 'rico, sabroso', en: 'tasty, delicious' },
    note: {
      es: '好 (bueno) + 吃 (comer): «bueno de comer». Si es una bebida, se dice 好喝.',
      en: '好 (good) + 吃 (eat): "good to eat". For a drink, say 好喝.',
    },
  },
  {
    id: 'e-hungry',
    hanzi: '饿',
    pinyin: 'è',
    kind: 'word',
    meaning: { es: 'tener hambre', en: 'hungry' },
    note: {
      es: '饣 (comida) + 我 (yo): piensa en «¡comida para mí!». La e sola, como en 喝, pero cayendo.',
      en: '饣 (food) + 我 (me): think "feed me!". A falling "uh!", like the e in 喝.',
    },
  },
  {
    id: 's-wo-hen-e',
    hanzi: '我很饿。',
    pinyin: 'wǒ hěn è',
    kind: 'sentence',
    tokens: ['我', '很', '饿'],
    meaning: { es: 'Tengo mucha hambre.', en: "I'm really hungry." },
  },
  {
    id: 's-jiaozi-hen-haochi',
    hanzi: '饺子很好吃。',
    pinyin: 'jiǎo zi hěn hǎo chī',
    kind: 'sentence',
    tokens: ['饺子', '很', '好吃'],
    meaning: { es: 'Los jiaozi están muy ricos.', en: 'The dumplings are delicious.' },
  },
  {
    id: 's-wo-bu-chi-rou',
    hanzi: '我不吃肉。',
    pinyin: 'wǒ bù chī ròu',
    kind: 'sentence',
    tokens: ['我', '不', '吃', '肉'],
    meaning: { es: 'No como carne.', en: "I don't eat meat." },
  },
  {
    id: 's-women-qu-chi-fan',
    hanzi: '我们去吃饭。',
    pinyin: 'wǒ men qù chī fàn',
    kind: 'sentence',
    tokens: ['我们', '去', '吃', '饭'],
    meaning: { es: 'Vamos a comer.', en: "Let's go eat." },
  },

  // ── l-ordering ───────────────────────────────────────────
  {
    id: 'fuwuyuan',
    hanzi: '服务员',
    pinyin: 'fú wù yuán',
    kind: 'word',
    meaning: { es: 'camarero', en: 'waiter, server' },
    note: {
      es: '服务 (servir) + 员 (empleado): «el que sirve». Se dice en voz alta para llamar al camarero.',
      en: '服务 (to serve) + 员 (staff member): "the one who serves". Call it out to get a server\'s attention.',
    },
  },
  {
    id: 'caidan',
    hanzi: '菜单',
    pinyin: 'cài dān',
    kind: 'word',
    meaning: { es: 'carta, menú', en: 'menu' },
    note: {
      es: '菜 (plato) + 单 (lista): la lista de platos. Ese 单 volverá en 买单, la cuenta.',
      en: '菜 (dish) + 单 (list): the list of dishes. This 单 comes back in 买单, the check.',
    },
  },
  {
    id: 'lai',
    hanzi: '来',
    pinyin: 'lái',
    kind: 'word',
    meaning: { es: 'venir; póngame', en: "to come; I'll have" },
    note: {
      es: 'Significa «venir», pero al pedir es nuestro «póngame»: 来一杯茶 ≈ «póngame un té».',
      en: 'It means "to come", but when ordering it is "I\'ll have": 来一杯茶 ≈ "a tea, please".',
    },
  },
  {
    id: 'yige',
    hanzi: '一个',
    pinyin: 'yí ge',
    kind: 'word',
    meaning: { es: 'un, una (de algo)', en: 'a, one (of something)' },
    note: {
      es: '个 es el clasificador comodín: vale para casi todo. 一 cambia de tono: yí delante de un cuarto tono (一个: 个 es gè); delante de los demás tonos, yì (一杯 yì bēi, 一碗 yì wǎn).',
      en: '个 is the all-purpose measure word: it fits almost anything. 一 changes tone: yí before a fourth tone (一个: 个 is gè), and yì before any other tone (一杯 yì bēi, 一碗 yì wǎn).',
    },
  },
  {
    id: 'liang',
    hanzi: '两',
    pinyin: 'liǎng',
    kind: 'word',
    meaning: { es: 'dos (de algo)', en: 'two (of something)' },
    note: {
      es: '«Dos» cuando cuentas cosas: 两杯, nunca 二杯. 二 se queda para contar en voz alta y para números como 二十.',
      en: '"Two" when counting things: 两杯, never 二杯. 二 stays for counting out loud and for numbers like 二十.',
    },
  },
  {
    id: 'bei-cup',
    hanzi: '杯',
    pinyin: 'bēi',
    kind: 'word',
    meaning: { es: 'vaso, taza (clasificador)', en: 'cup, glass (measure word)' },
    note: {
      es: 'A la izquierda, 木 (madera): piensa en una taza de madera. Para todo lo que se bebe: 一杯茶, 一杯水.',
      en: 'On the left, 木 (wood): picture a wooden cup. For anything you drink: 一杯茶, 一杯水.',
    },
  },
  {
    id: 'wan-bowl',
    hanzi: '碗',
    pinyin: 'wǎn',
    kind: 'word',
    meaning: { es: 'cuenco (clasificador)', en: 'bowl (measure word)' },
    note: {
      es: 'A la izquierda, 石 (piedra): piensa en un cuenco de piedra. Suena «uan», como «Juan» sin la jota.',
      en: 'On the left, 石 (stone): picture a stone bowl. Sounds like "wahn", with a dipping tone.',
    },
  },
  {
    id: 'pijiu',
    hanzi: '啤酒',
    pinyin: 'pí jiǔ',
    kind: 'word',
    meaning: { es: 'cerveza', en: 'beer' },
    note: {
      es: '啤 imita el sonido de «beer»; 酒 es cualquier bebida alcohólica (fíjate en 氵, agua). Y 酒 suena igual que 九.',
      en: '啤 copies the sound of "beer"; 酒 is any alcoholic drink (note 氵, water). And 酒 sounds just like 九.',
    },
  },
  {
    id: 's-fuwuyuan-caidan',
    hanzi: '服务员，菜单！',
    pinyin: 'fú wù yuán cài dān',
    kind: 'sentence',
    tokens: ['服务员', '菜单'],
    meaning: { es: '¡Camarero, la carta!', en: 'Excuse me! The menu, please.' },
  },
  {
    id: 's-lai-yi-wan-miantiao',
    hanzi: '来一碗面条。',
    pinyin: 'lái yì wǎn miàn tiáo',
    kind: 'sentence',
    tokens: ['来', '一', '碗', '面条'],
    meaning: { es: 'Póngame un cuenco de fideos.', en: "I'll have a bowl of noodles." },
  },
  {
    id: 's-lai-liang-bei-pijiu',
    hanzi: '来两杯啤酒。',
    pinyin: 'lái liǎng bēi pí jiǔ',
    kind: 'sentence',
    tokens: ['来', '两', '杯', '啤酒'],
    meaning: { es: 'Dos cervezas, por favor.', en: 'Two beers, please.' },
  },
  {
    id: 's-wo-yao-liang-wan-mifan',
    hanzi: '我要两碗米饭。',
    pinyin: 'wǒ yào liǎng wǎn mǐ fàn',
    kind: 'sentence',
    tokens: ['我', '要', '两', '碗', '米饭'],
    meaning: { es: 'Quiero dos cuencos de arroz.', en: 'I want two bowls of rice.' },
  },

  // ── l-paying ─────────────────────────────────────────────
  {
    id: 'kuai-yuan',
    hanzi: '块',
    pinyin: 'kuài',
    kind: 'word',
    meaning: { es: 'yuan (hablado)', en: 'yuan (spoken)' },
    note: {
      es: 'Literalmente «trozo». Es el yuan de la calle, como decir «pavos» en vez de euros. Por escrito verás 元.',
      en: 'Literally "chunk". The everyday word for yuan, like "bucks" for dollars. In writing you will see 元.',
    },
  },
  {
    id: 'yigong',
    hanzi: '一共',
    pinyin: 'yí gòng',
    kind: 'word',
    meaning: { es: 'en total', en: 'in total' },
    note: {
      es: '一 (uno) + 共 (juntos): «todo junto». Otra vez 一 sube a yí delante de un cuarto tono.',
      en: '一 (one) + 共 (together): "all together". Again 一 rises to yí before a fourth tone.',
    },
  },
  {
    id: 'maidan',
    hanzi: '买单',
    pinyin: 'mǎi dān',
    kind: 'word',
    meaning: { es: 'pagar la cuenta', en: 'to pay the check' },
    note: {
      es: '买 (comprar) + 单 (nota), el mismo 单 de 菜单. Di 服务员，买单！ y te traen la cuenta.',
      en: '买 (buy) + 单 (slip), the same 单 as in 菜单. Say 服务员，买单！ and the check arrives.',
    },
  },
  {
    id: 'tai',
    hanzi: '太',
    pinyin: 'tài',
    kind: 'word',
    meaning: { es: 'demasiado', en: 'too (much)' },
    note: {
      es: 'Piensa en 大 (grande) con un punto más: más que grande, demasiado. De momento, úsalo en el marco 太…了.',
      en: 'Think of 大 (big) with one extra dot: bigger than big, too much. For now, use it in the frame 太…了.',
    },
  },
  {
    id: 'gui',
    hanzi: '贵',
    pinyin: 'guì',
    kind: 'word',
    meaning: { es: 'caro', en: 'expensive' },
    note: {
      es: 'Abajo lleva 贝, una concha: en la China antigua las conchas servían de dinero. Muchas conchas, caro.',
      en: 'At the bottom is 贝, a shell: in ancient China cowrie shells served as money. Lots of shells, expensive.',
    },
  },
  {
    id: 'xianjin',
    hanzi: '现金',
    pinyin: 'xiàn jīn',
    kind: 'word',
    meaning: { es: 'efectivo', en: 'cash' },
    note: {
      es: '现 (presente, a mano) + 金 (oro, dinero): el dinero contante y sonante.',
      en: '现 (present, on hand) + 金 (gold, money): cold, hard cash.',
    },
  },
  {
    id: 'weixin',
    hanzi: '微信',
    pinyin: 'Wēi xìn',
    kind: 'word',
    meaning: { es: 'WeChat (pago con el móvil)', en: 'WeChat (mobile pay)' },
    note: {
      es: '微 (micro) + 信 (mensaje). Mensajes, redes sociales y monedero en una sola app.',
      en: '微 (micro) + 信 (message). Chat, social network and wallet in one app.',
    },
  },
  {
    id: 'le',
    hanzi: '了',
    pinyin: 'le',
    kind: 'word',
    meaning: { es: '(partícula: 太…了; cambio, algo hecho)', en: '(particle: 太…了; change, done)' },
    note: {
      es: 'En el curso lo ves primero en el marco 太…了: 太贵了 = «¡es carísimo!», 太好了 = «¡genial!». Más en general marca un cambio o algo ya hecho: 我知道了 = «vale, entendido»; 我已经吃了 = «ya he comido». Sin tono: corto y ligero.',
      en: 'In the course you first meet it in the frame 太…了: 太贵了 = "way too expensive!", 太好了 = "great!". More generally it marks a change or something done: 我知道了 = "got it"; 我已经吃了 = "I\'ve already eaten". Toneless: short and light.',
    },
  },
  {
    id: 's-yigong-duoshao-qian',
    hanzi: '一共多少钱？',
    pinyin: 'yí gòng duō shao qián',
    kind: 'sentence',
    tokens: ['一共', '多少', '钱'],
    meaning: { es: '¿Cuánto es en total?', en: 'How much is it in total?' },
  },
  {
    id: 's-tai-gui-le',
    hanzi: '太贵了！',
    pinyin: 'tài guì le',
    kind: 'sentence',
    tokens: ['太', '贵', '了'],
    meaning: { es: '¡Es carísimo!', en: "That's too expensive!" },
  },
  {
    id: 's-fuwuyuan-maidan',
    hanzi: '服务员，买单！',
    pinyin: 'fú wù yuán mǎi dān',
    kind: 'sentence',
    tokens: ['服务员', '买单'],
    meaning: { es: '¡Camarero, la cuenta!', en: 'Excuse me! Check, please.' },
  },
  {
    id: 's-wo-meiyou-xianjin',
    hanzi: '我没有现金。',
    pinyin: 'wǒ méi yǒu xiàn jīn',
    kind: 'sentence',
    tokens: ['我', '没有', '现金'],
    meaning: { es: 'No llevo efectivo.', en: "I don't have any cash." },
  },
];

export const lessons: Lesson[] = [
  {
    id: 'l-food',
    glyph: '饭',
    title: { es: 'La comida', en: 'Food' },
    subtitle: { es: 'Ocho palabras para la mesa', en: 'Eight words for the table' },
    tips: [
      {
        title: { es: 'Comer arroz', en: 'Eating rice' },
        body: {
          es: 'En chino no se «come» sin más: se **come arroz**. 吃饭 es comer en general, sea lo que sea lo que haya en el plato.\n\n**好 + verbo** = «bueno de…»: 好吃 es rico de comer y 好喝, rico de beber. En español «rico» vale para las dos cosas; en chino eliges según **comas o bebas**.',
          en: 'In Chinese you do not just eat: you **eat rice**. 吃饭 means having a meal, whatever is on the plate.\n\n**好 + verb** = "good to…": 好吃 is good to eat and 好喝 is good to drink. English says "delicious" for both; Chinese picks by **eating or drinking**.',
        },
        examples: [
          { hanzi: '吃饭', pinyin: 'chī fàn', meaning: { es: 'comer (literalmente «comer arroz»)', en: 'to have a meal (literally "eat rice")' } },
          { hanzi: '好吃', pinyin: 'hǎo chī', meaning: { es: 'rico (de comer)', en: 'tasty (food)' } },
          { hanzi: '好喝', pinyin: 'hǎo hē', meaning: { es: 'rico (de beber)', en: 'tasty (drinks)' } },
        ],
      },
    ],
    items: [
      'fan',
      'mifan',
      'miantiao',
      'cai',
      'rou',
      'jiaozi',
      'haochi',
      'e-hungry',
      's-wo-hen-e',
      's-jiaozi-hen-haochi',
      's-wo-bu-chi-rou',
      's-women-qu-chi-fan',
    ],
    write: ['米', '肉', '饭'],
    unlocks: 'h-chopsticks',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-wo-hen-e' },
          { speaker: 'b', item: 's-women-qu-chi-fan', gap: { wrong: ['s-wo-hui-shuo-yidian-zhongwen', 's-dui-wo-shi-xibanya-ren'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-ni-yao-zhege-ma' },
          { speaker: 'b', item: 's-wo-bu-chi-rou', gap: { wrong: ['s-ni-hui-shuo-zhongwen-ma', 's-ta-shi-wo-mama'] } },
        ],
      },
    ],
  },
  {
    id: 'l-ordering',
    glyph: '来',
    title: { es: 'Pedir en el restaurante', en: 'Ordering' },
    subtitle: { es: 'Número + clasificador + cosa', en: 'Number + measure word + thing' },
    tips: [
      {
        title: { es: 'Un vaso de…', en: 'A glass of…' },
        body: {
          es: 'En español dices «un vaso de agua», «dos platos de arroz». El chino hace lo mismo con todo: **número + clasificador + cosa**. Si no hay uno especial, usa el comodín **个**.\n\nDelante de un clasificador, «dos» es **两**, nunca 二: 两杯, 两碗, 两个.',
          en: 'English says "a glass of water", "two bowls of rice". Chinese does this with everything: **number + measure word + thing**. When there is no special one, use the all-purpose **个**.\n\nBefore a measure word, "two" is **两**, never 二: 两杯, 两碗, 两个.',
        },
        examples: [
          { hanzi: '一杯茶', pinyin: 'yì bēi chá', meaning: { es: 'un té (una taza)', en: 'a cup of tea' } },
          { hanzi: '两碗米饭', pinyin: 'liǎng wǎn mǐ fàn', meaning: { es: 'dos cuencos de arroz', en: 'two bowls of rice' } },
          { hanzi: '一个人', pinyin: 'yí ge rén', meaning: { es: 'una persona', en: 'one person' } },
        ],
      },
    ],
    items: [
      'fuwuyuan',
      'caidan',
      'lai',
      'yige',
      'liang',
      'bei-cup',
      'wan-bowl',
      'pijiu',
      's-fuwuyuan-caidan',
      's-lai-yi-wan-miantiao',
      's-lai-liang-bei-pijiu',
      's-wo-yao-liang-wan-mifan',
    ],
    write: ['来', '杯'],
    toneDrills: 3,
    unlocks: 'h-noodles',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 'nihao' },
          { speaker: 'b', item: 's-lai-yi-wan-miantiao', gap: { wrong: ['s-dui-wo-shi-xibanya-ren', 's-meiwenti-wo-bang-ni'] } },
          { speaker: 'a', item: 'hao' },
        ],
      },
    ],
  },
  {
    id: 'l-paying',
    glyph: '块',
    title: { es: 'Pagar', en: 'Paying' },
    subtitle: { es: 'La cuenta, por favor', en: 'Check, please' },
    tips: [
      {
        title: { es: 'El marco 太…了', en: 'The 太…了 frame' },
        body: {
          es: 'Para quejarte, mete el adjetivo en el marco **太 … 了**: 太贵了 = ¡es carísimo! Aquí no hace falta 很: 太 ocupa su sitio.\n\nCon algo bueno, el marco **es un elogio**: 太好了 = ¡genial! Por ahora aprende 了 **solo dentro de este marco**.',
          en: 'To complain, put the adjective in the frame **太 … 了**: 太贵了 = that is way too expensive! No 很 needed: 太 takes its place.\n\nWith something good, the frame **is praise**: 太好了 = great! For now, learn 了 **only inside this frame**.',
        },
        examples: [
          { hanzi: '太贵了！', pinyin: 'tài guì le', meaning: { es: '¡Es carísimo!', en: 'Too expensive!' } },
          { hanzi: '太好了！', pinyin: 'tài hǎo le', meaning: { es: '¡Genial!', en: 'Great!' } },
          { hanzi: '太好吃了！', pinyin: 'tài hǎo chī le', meaning: { es: '¡Está buenísimo!', en: 'This is so good!' } },
        ],
      },
      {
        title: { es: 'Se paga con el móvil', en: 'Pay by phone' },
        body: {
          es: 'En China casi todo se paga con el móvil: escaneas un código QR con **微信** (WeChat) o con 支付宝 (Alipay), desde un restaurante hasta un puesto de fruta.\n\nHoy un turista puede vincular su tarjeta extranjera a estas apps. Aun así, lleva algo de **现金** por si acaso.',
          en: 'In China almost everything is paid by phone: you scan a QR code with **微信** (WeChat) or 支付宝 (Alipay), from restaurants to fruit stalls.\n\nToday visitors can link a foreign card to these apps. Still, carry a little **现金** just in case.',
        },
      },
    ],
    items: [
      'kuai-yuan',
      'yigong',
      'maidan',
      'tai',
      'gui',
      'xianjin',
      'weixin',
      'le',
      's-yigong-duoshao-qian',
      's-tai-gui-le',
      's-fuwuyuan-maidan',
      's-wo-meiyou-xianjin',
    ],
    write: ['太', '块'],
    unlocks: 'h-paper-money',
    dialogues: [
      {
        lines: [
          { speaker: 'a', item: 's-yigong-duoshao-qian' },
          { speaker: 'b', item: 's-99' },
          { speaker: 'a', item: 's-tai-gui-le', gap: { wrong: ['s-wo-hen-e', 's-wo-bu-chi-rou'] } },
        ],
      },
      {
        lines: [
          { speaker: 'a', item: 's-fuwuyuan-maidan' },
          { speaker: 'b', item: 's-99' },
          { speaker: 'a', item: 's-wo-meiyou-xianjin', gap: { wrong: ['s-women-qu-chi-fan', 's-wo-yao-liang-wan-mifan'] } },
        ],
      },
    ],
    rolePlay: {
      scene: {
        es: 'Has terminado de comer en un restaurante de Pekín y no llevas efectivo. Pides la cuenta.',
        en: 'You have finished your meal at a restaurant in Beijing and have no cash on you. You ask for the check.',
      },
      you: 'b',
      lines: [
        { speaker: 'b', item: 's-fuwuyuan-maidan' },
        { speaker: 'a', item: 's-99' },
        { speaker: 'b', item: 's-wo-meiyou-xianjin' },
        { speaker: 'a', item: 'meiguanxi' },
        { speaker: 'b', item: 'xiexie' },
        { speaker: 'a', item: 'bukeqi' },
      ],
    },
  },
];

// ── Readings ──────────────────────────────────────────────

const LUCIA: L10n = { es: 'Lucía', en: 'Lucía' };
const WANG: L10n = { es: 'Wang', en: 'Wang' };
const WAITER: L10n = { es: 'Camarero', en: 'Server' };

function line(speaker: L10n | null, tokens: string, es: string, en: string): ReadingLine {
  return { ...(speaker ? { speaker } : {}), tokens: tokens.trim().split(/\s+/), translation: { es, en } };
}

/** Graded readings for this unit's lessons (see factory/specs/content-spec.md). */
export const readings: Reading[] = [
  {
    id: 'r-hungry',
    after: 'l-food',
    title: { es: '¡Qué hambre!', en: "I'm starving!" },
    intro: {
      es: 'Es mediodía en Pekín. Lucía y su amigo Wang salen de clase.',
      en: 'It is noon in Beijing. Lucía and her friend Wang are leaving class.',
    },
    lines: [
      line(LUCIA, '我 很 饿 ！', '¡Tengo mucha hambre!', "I'm really hungry!"),
      line(WANG, '我 也 很 饿 。 我们 去 吃 饭 ！', 'Yo también. ¡Vamos a comer!', "Me too. Let's go eat!"),
      line(WANG, '你 吃 饺子 吗 ？', '(En el restaurante.) ¿Te apetecen unos jiaozi?', '(At the restaurant.) Do you want dumplings?'),
      line(LUCIA, '饺子 有 肉 吗 ？', '¿Los jiaozi llevan carne?', 'Do the dumplings have meat?'),
      line(WANG, '有 。', 'Sí, llevan.', 'Yes, they do.'),
      line(LUCIA, '我 不 吃 肉 。', 'Yo no como carne.', "I don't eat meat."),
      line(WANG, '没关系 。 这个 有 菜 ， 没有 肉 。', '(Señala otro plato.) No pasa nada. Este lleva verdura, sin carne.', "(He points at another dish.) It's OK. This one has vegetables, no meat."),
      line(LUCIA, '很 好吃 ！', '(Un rato después.) ¡Está muy rico!', '(A little later.) This is delicious!'),
    ],
    questions: [
      {
        question: { es: '¿Por qué Lucía no come jiaozi?', en: "Why doesn't Lucía have the dumplings?" },
        options: [
          { es: 'Porque llevan carne', en: 'They have meat in them' },
          { es: 'Porque no tiene hambre', en: "She isn't hungry" },
          { es: 'Porque son caros', en: "They're expensive" },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué tiene el plato que señala Wang?', en: 'What is in the dish Wang points at?' },
        options: [
          { es: 'Verdura', en: 'Vegetables' },
          { es: 'Carne', en: 'Meat' },
          { es: 'Fideos', en: 'Noodles' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-restaurant',
    after: 'l-ordering',
    title: { es: 'En el restaurante', en: 'At the restaurant' },
    intro: {
      es: 'Lucía y Wang se sientan en un restaurante pequeño lleno de gente.',
      en: 'Lucía and Wang sit down in a small, busy restaurant.',
    },
    lines: [
      line(WANG, '服务员 ！ 有 菜单 吗 ？', '¡Camarero! ¿Tienen carta?', 'Excuse me! Do you have a menu?'),
      line(WAITER, '有 。', '(Les trae la carta.) Sí, aquí tiene.', '(He brings the menu.) Yes, here you go.'),
      line(LUCIA, '来 一个 这个 。', '(Señala una foto.) Póngame uno de estos.', "(She points at a photo.) I'll have one of these."),
      line(WANG, '我 要 面条 。', 'Yo quiero fideos.', 'I want noodles.'),
      line(WAITER, '喝 茶 吗 ？', '¿Quieren té?', 'Would you like tea?'),
      line(WANG, '我 喝 茶 。', 'Yo, té.', "I'll have tea."),
      line(LUCIA, '我 不 喝 茶 。 来 两 杯 啤酒 ！', 'Yo no quiero té. ¡Dos cervezas!', "No tea for me. Two beers!"),
      line(WANG, '两 杯 ？', '¿Dos?', 'Two?'),
      line(LUCIA, '两 杯 ！ 谢谢 ！', '(Sonríe.) ¡Dos! Gracias.', '(She smiles.) Two! Thanks.'),
    ],
    questions: [
      {
        question: { es: '¿Qué pide Wang para beber?', en: 'What does Wang order to drink?' },
        options: [
          { es: 'Té', en: 'Tea' },
          { es: 'Cerveza', en: 'Beer' },
          { es: 'Agua', en: 'Water' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Cuántas cervezas pide Lucía?', en: 'How many beers does Lucía order?' },
        options: [
          { es: 'Dos', en: 'Two' },
          { es: 'Una', en: 'One' },
          { es: 'Ninguna', en: 'None' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué pide Wang para comer?', en: 'What does Wang order to eat?' },
        options: [
          { es: 'Fideos', en: 'Noodles' },
          { es: 'Jiaozi', en: 'Dumplings' },
          { es: 'Arroz', en: 'Rice' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-bill',
    after: 'l-paying',
    title: { es: 'La cuenta', en: 'The check' },
    intro: {
      es: 'Lucía y Wang han terminado de comer y quieren pagar.',
      en: 'Lucía and Wang have finished eating and want to pay.',
    },
    lines: [
      line(LUCIA, '服务员 ， 买单 ！', '¡Camarero, la cuenta!', 'Check, please!'),
      line(LUCIA, '一共 多少 钱 ？', '¿Cuánto es en total?', 'How much is it in total?'),
      line(WAITER, '九十九 块 。', 'Noventa y nueve yuanes.', 'Ninety-nine yuan.'),
      line(LUCIA, '九十九 ？ 太 贵 了 ！', '¿Noventa y nueve? ¡Es carísimo!', "Ninety-nine? That's way too much!"),
      line(WANG, '啤酒 很 贵 。', '(Riéndose.) La cerveza es cara.', '(Laughing.) Beer is expensive.'),
      line(LUCIA, '我 没有 现金 。', '(Busca en el bolso.) No llevo efectivo.', "(She looks in her bag.) I don't have any cash."),
      line(WAITER, '没关系 。 有 微信 吗 ？', 'No pasa nada. ¿Tiene WeChat?', "It's OK. Do you have WeChat?"),
      line(LUCIA, '有 ！ 谢谢 ！', '¡Sí! ¡Gracias!', 'Yes! Thanks!'),
    ],
    questions: [
      {
        question: { es: '¿Cuánto es la cuenta?', en: 'How much is the check?' },
        options: [
          { es: '99 yuanes', en: '99 yuan' },
          { es: '35 yuanes', en: '35 yuan' },
          { es: '20 yuanes', en: '20 yuan' },
        ],
        answer: 0,
      },
      {
        question: { es: 'Según Wang, ¿qué es caro?', en: 'According to Wang, what is expensive?' },
        options: [
          { es: 'La cerveza', en: 'The beer' },
          { es: 'Los fideos', en: 'The noodles' },
          { es: 'El té', en: 'The tea' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Cómo puede pagar Lucía?', en: 'How can Lucía pay?' },
        options: [
          { es: 'Con WeChat', en: 'With WeChat' },
          { es: 'En efectivo', en: 'In cash' },
          { es: 'No puede pagar', en: "She can't pay" },
        ],
        answer: 0,
      },
    ],
  },
];
