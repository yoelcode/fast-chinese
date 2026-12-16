import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 701–850: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-016-essentials-to-1000.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── 701 后面 ──
  {
    id: 'houmian',
    hanzi: '后面',
    pinyin: 'hòu miàn',
    kind: 'word',
    meaning: { es: 'detrás, al fondo', en: 'behind, at the back' },
    note: {
      es: '后 (detrás) + 面 (lado), como en 里面. Lo contrario es 前面, delante.',
      en: '后 (behind) + 面 (side), as in 里面. The opposite is 前面, in front.',
    },
  },
  {
    id: 's-cesuo-zai-houmian',
    hanzi: '厕所在后面。',
    pinyin: 'cè suǒ zài hòu miàn',
    kind: 'sentence',
    tokens: ['厕所', '在', '后面'],
    meaning: { es: 'El servicio está al fondo.', en: 'The restroom is at the back.' },
  },
  // ── 703 带来 ──
  {
    id: 'dailai',
    hanzi: '带来',
    pinyin: 'dài lái',
    kind: 'word',
    meaning: { es: 'traer; dar (suerte, problemas)', en: 'to bring; bring about' },
    note: {
      es: '带 (llevar encima) + 来 (hacia aquí). También para cosas que no se tocan: 带来好运 = traer suerte.',
      en: '带 (carry) + 来 (toward here). It works for intangibles too: 带来好运 = to bring luck.',
    },
  },
  {
    id: 's-ni-gei-wo-dailai-le-haoyun',
    hanzi: '你给我带来了好运！',
    pinyin: 'nǐ gěi wǒ dài lái le hǎo yùn',
    kind: 'sentence',
    tokens: ['你', '给', '我', '带来', '了', '好运'],
    meaning: { es: '¡Me has traído suerte!', en: 'You\'ve brought me luck!' },
  },
  // ── 704 昨天 ──
  {
    id: 's-ni-zuotian-zenme-mei-lai',
    hanzi: '你昨天怎么没来？',
    pinyin: 'nǐ zuó tiān zěn me méi lái',
    kind: 'sentence',
    tokens: ['你', '昨天', '怎么', '没', '来'],
    meaning: { es: '¿Por qué no viniste ayer?', en: 'Why didn\'t you come yesterday?' },
  },
  // ── 705 不好 ──
  {
    id: 'buhao',
    hanzi: '不好',
    pinyin: 'bù hǎo',
    kind: 'word',
    meaning: { es: 'no está bien, malo', en: 'not good, bad' },
    note: {
      es: '不 + 好. Ojo: 不好意思 es otra cosa, «perdona, qué apuro».',
      en: '不 + 好. Careful: 不好意思 is something else, "sorry, how embarrassing".',
    },
  },
  {
    id: 's-zheyang-buhao',
    hanzi: '这样不好。',
    pinyin: 'zhè yàng bù hǎo',
    kind: 'sentence',
    tokens: ['这样', '不好'],
    meaning: { es: 'Así no está bien.', en: 'That\'s not good.' },
  },
  // ── 706 抓住 ──
  {
    id: 'zhuazhu',
    hanzi: '抓住',
    pinyin: 'zhuā zhù',
    kind: 'word',
    meaning: { es: 'atrapar, agarrar sin soltar', en: 'to catch, hold on to' },
    note: {
      es: '抓 (agarrar) + 住 (fijo). Detrás de un verbo, 住 dice que algo se queda sujeto: 记住 = quedarse con algo en la memoria.',
      en: '抓 (grab) + 住 (fixed). After a verb, 住 says something stays put: 记住 = to commit to memory.',
    },
  },
  {
    id: 's-zhuazhu-wo-de-shou',
    hanzi: '抓住我的手！',
    pinyin: 'zhuā zhù wǒ de shǒu',
    kind: 'sentence',
    tokens: ['抓住', '我', '的', '手'],
    meaning: { es: '¡Agárrate a mi mano!', en: 'Grab my hand!' },
  },
  // ── 708 点儿 ──
  {
    id: 'dianr',
    hanzi: '点儿',
    pinyin: 'diǎn r',
    kind: 'word',
    meaning: { es: 'un poco (más)', en: 'a bit (more)' },
    note: {
      es: 'Es 一点儿 sin el 一, con la «r» de Pekín. Detrás de un adjetivo: 快点儿 = más rápido, 大点儿 = un poco más grande.',
      en: 'It is 一点儿 without the 一, with Beijing\'s "r". After an adjective: 快点儿 = faster, 大点儿 = a bit bigger.',
    },
  },
  {
    id: 's-ni-kuai-dianr',
    hanzi: '你快点儿！',
    pinyin: 'nǐ kuài diǎn r',
    kind: 'sentence',
    tokens: ['你', '快', '点儿'],
    meaning: { es: '¡Date prisa!', en: 'Hurry up!' },
  },
  // ── 710 来自 ──
  {
    id: 'laizi',
    hanzi: '来自',
    pinyin: 'lái zì',
    kind: 'word',
    meaning: { es: 'venir de, ser de', en: 'to come from' },
    note: {
      es: '来 (venir) + 自 (desde). Más formal que 我是…人: es la frase típica de las presentaciones.',
      en: '来 (come) + 自 (from). More formal than 我是…人: the classic line for introductions.',
    },
  },
  {
    id: 's-wo-laizi-xibanya',
    hanzi: '我来自西班牙。',
    pinyin: 'wǒ lái zì Xī bān yá',
    kind: 'sentence',
    tokens: ['我', '来自', '西班牙'],
    meaning: { es: 'Soy de España.', en: 'I\'m from Spain.' },
  },
  // ── 711 越 ──
  {
    id: 'yue-more',
    hanzi: '越',
    pinyin: 'yuè',
    kind: 'word',
    meaning: { es: 'cuanto más…', en: 'the more…' },
    note: {
      es: 'Va en pareja: 越…越… = cuanto más…, más…. Y 越来越 = cada vez más: 越来越好 = cada vez mejor.',
      en: 'It comes in pairs: 越…越… = the more…, the more…. And 越来越 = more and more: 越来越好 = better and better.',
    },
  },
  {
    id: 's-yue-kuai-yue-hao',
    hanzi: '越快越好。',
    pinyin: 'yuè kuài yuè hǎo',
    kind: 'sentence',
    tokens: ['越', '快', '越', '好'],
    meaning: { es: 'Cuanto antes, mejor.', en: 'The sooner, the better.' },
  },
  // ── 712 大学 ──
  {
    id: 'daxue',
    hanzi: '大学',
    pinyin: 'dà xué',
    kind: 'word',
    meaning: { es: 'universidad', en: 'university, college' },
    note: {
      es: '大 (grande) + 学 (estudiar). 上大学 = ir a la universidad; 大学生 = universitario.',
      en: '大 (big) + 学 (study). 上大学 = to go to college; 大学生 = college student.',
    },
  },
  {
    id: 's-ni-zai-nar-shang-daxue',
    hanzi: '你在哪儿上大学？',
    pinyin: 'nǐ zài nǎ r shàng dà xué',
    kind: 'sentence',
    tokens: ['你', '在', '哪儿', '上', '大学'],
    meaning: { es: '¿En qué universidad estudias?', en: 'Where do you go to college?' },
  },
  // ── 713 照顾 ──
  {
    id: 'zhaogu',
    hanzi: '照顾',
    pinyin: 'zhào gù',
    kind: 'word',
    meaning: { es: 'cuidar (de)', en: 'to look after' },
    note: {
      es: 'Cuidar de personas: 照顾孩子 = cuidar de los niños. 照顾好自己 es la despedida cariñosa: «cuídate».',
      en: 'To look after people: 照顾孩子 = to look after the kids. 照顾好自己 is the caring goodbye: "take care of yourself".',
    },
  },
  {
    id: 's-zhaogu-hao-ziji',
    hanzi: '照顾好自己。',
    pinyin: 'zhào gù hǎo zì jǐ',
    kind: 'sentence',
    tokens: ['照顾', '好', '自己'],
    meaning: { es: 'Cuídate mucho.', en: 'Take care of yourself.' },
  },
  // ── 714 太太 ──
  {
    id: 'taitai',
    hanzi: '太太',
    pinyin: 'tài tai',
    kind: 'word',
    meaning: { es: 'esposa; señora (de)', en: 'wife; Mrs.' },
    note: {
      es: '我太太 = mi mujer; 王太太 = la señora Wang. Más formal que 老婆.',
      en: '我太太 = my wife; 王太太 = Mrs. Wang. More formal than 老婆.',
    },
  },
  {
    id: 's-zhe-shi-wo-taitai',
    hanzi: '这是我太太。',
    pinyin: 'zhè shì wǒ tài tai',
    kind: 'sentence',
    tokens: ['这', '是', '我', '太太'],
    meaning: { es: 'Esta es mi mujer.', en: 'This is my wife.' },
  },
  // ── 715 聪明 ──
  {
    id: 'congming',
    hanzi: '聪明',
    pinyin: 'cōng ming',
    kind: 'word',
    meaning: { es: 'listo, inteligente', en: 'clever, smart' },
    note: {
      es: 'Piensa en 聪 (oído fino: lleva 耳, oreja) + 明 (claro): lo oye todo y lo entiende todo.',
      en: 'Think of 聪 (sharp hearing: it has 耳, ear) + 明 (clear): hears everything, gets everything.',
    },
  },
  {
    id: 's-ni-zhen-congming',
    hanzi: '你真聪明！',
    pinyin: 'nǐ zhēn cōng ming',
    kind: 'sentence',
    tokens: ['你', '真', '聪明'],
    meaning: { es: '¡Qué listo eres!', en: 'You\'re so smart!' },
  },
  // ── 716 本来 ──
  {
    id: 'benlai',
    hanzi: '本来',
    pinyin: 'běn lái',
    kind: 'word',
    meaning: { es: 'en un principio, al principio', en: 'originally, at first' },
    note: {
      es: 'Lo que iba a ser antes de que algo cambiara: 我本来想去… = yo iba a ir (pero…).',
      en: 'What was meant to be, before something changed: 我本来想去… = I was going to go (but…).',
    },
  },
  {
    id: 's-wo-benlai-bu-xiang-lai',
    hanzi: '我本来不想来。',
    pinyin: 'wǒ běn lái bù xiǎng lái',
    kind: 'sentence',
    tokens: ['我', '本来', '不', '想', '来'],
    meaning: { es: 'En un principio no quería venir.', en: 'I didn\'t want to come at first.' },
  },
  // ── 717 加油 ──
  {
    id: 'jiayou',
    hanzi: '加油',
    pinyin: 'jiā yóu',
    kind: 'word',
    meaning: { es: '¡ánimo!; echar gasolina', en: 'go for it!; to refuel' },
    note: {
      es: 'Literalmente «echar aceite»: lo que se grita para animar a alguien, del partido al examen.',
      en: 'Literally "add oil": what you shout to cheer someone on, from a match to an exam.',
    },
  },
  {
    id: 's-jiayou-ni-keyi-de',
    hanzi: '加油，你可以的！',
    pinyin: 'jiā yóu nǐ kě yǐ de',
    kind: 'sentence',
    tokens: ['加油', '你', '可以', '的'],
    meaning: { es: '¡Ánimo, tú puedes!', en: 'Come on, you can do it!' },
  },
  // ── 718 实际上 ──
  {
    id: 'shijishang',
    hanzi: '实际上',
    pinyin: 'shí jì shàng',
    kind: 'word',
    meaning: { es: 'de hecho, en la práctica', en: 'in fact, in practice' },
    note: {
      es: '实际 (la realidad) + 上 (en). Más formal que 其实, que dice lo mismo en la calle.',
      en: '实际 (reality) + 上 (on). More formal than 其实, which says the same in everyday talk.',
    },
  },
  {
    id: 's-shijishang-wo-ye-bu-zhidao',
    hanzi: '实际上，我也不知道。',
    pinyin: 'shí jì shàng wǒ yě bù zhī dao',
    kind: 'sentence',
    tokens: ['实际上', '我', '也', '不', '知道'],
    meaning: { es: 'En realidad, yo tampoco lo sé.', en: 'Actually, I don\'t know either.' },
  },
  // ── 719 甜 ──
  {
    id: 'tian-sweet',
    hanzi: '甜',
    pinyin: 'tián',
    kind: 'word',
    meaning: { es: 'dulce', en: 'sweet' },
    note: {
      es: '舌 (lengua) + 甘 (dulce): lo que la lengua saborea con gusto. También vale para una sonrisa o una voz.',
      en: '舌 (tongue) + 甘 (sweet): what the tongue enjoys. It also works for a smile or a voice.',
    },
  },
  {
    id: 's-kafei-tai-tian-le',
    hanzi: '咖啡太甜了。',
    pinyin: 'kā fēi tài tián le',
    kind: 'sentence',
    tokens: ['咖啡', '太', '甜', '了'],
    meaning: { es: 'El café está demasiado dulce.', en: 'The coffee is too sweet.' },
  },
  // ── 720 怕 ──
  {
    id: 'pa-fear',
    hanzi: '怕',
    pinyin: 'pà',
    kind: 'word',
    meaning: { es: 'tener miedo de, temer', en: 'to be scared of, to fear' },
    note: {
      es: 'A la izquierda, 忄: el corazón, donde se siente el miedo. 别怕 = no tengas miedo; 恐怕 = me temo que.',
      en: 'On the left is 忄, the heart, where fear is felt. 别怕 = don\'t be afraid; 恐怕 = I\'m afraid that.',
    },
  },
  {
    id: 's-wo-pa-gou',
    hanzi: '我怕狗。',
    pinyin: 'wǒ pà gǒu',
    kind: 'sentence',
    tokens: ['我', '怕', '狗'],
    meaning: { es: 'Me dan miedo los perros.', en: 'I\'m scared of dogs.' },
  },
  // ── 721 多久 ──
  {
    id: 'duojiu',
    hanzi: '多久',
    pinyin: 'duō jiǔ',
    kind: 'word',
    meaning: { es: '¿cuánto tiempo?', en: 'how long?' },
    note: {
      es: '多 (cuánto) + 久 (mucho tiempo). Pregunta por la duración; para la hora del reloj, 几点.',
      en: '多 (how) + 久 (a long time). It asks about duration; for clock time, use 几点.',
    },
  },
  {
    id: 's-zuo-ditie-yao-duojiu',
    hanzi: '坐地铁要多久？',
    pinyin: 'zuò dì tiě yào duō jiǔ',
    kind: 'sentence',
    tokens: ['坐', '地铁', '要', '多久'],
    meaning: { es: '¿Cuánto se tarda en metro?', en: 'How long does it take by subway?' },
  },
  // ── 723 直接 ──
  {
    id: 'zhijie',
    hanzi: '直接',
    pinyin: 'zhí jiē',
    kind: 'word',
    meaning: { es: 'directamente, sin rodeos', en: 'directly, straight' },
    note: {
      es: '直 (recto) + 接 (unir): sin pasos en medio. 直接说吧 = dilo sin rodeos.',
      en: '直 (straight) + 接 (connect): nothing in between. 直接说吧 = just say it.',
    },
  },
  {
    id: 's-women-zhijie-qu-jichang-ba',
    hanzi: '我们直接去机场吧。',
    pinyin: 'wǒ men zhí jiē qù jī chǎng ba',
    kind: 'sentence',
    tokens: ['我们', '直接', '去', '机场', '吧'],
    meaning: { es: 'Vamos directos al aeropuerto.', en: 'Let\'s go straight to the airport.' },
  },
  // ── 725 记 ──
  {
    id: 'ji-note',
    hanzi: '记',
    pinyin: 'jì',
    kind: 'word',
    meaning: { es: 'apuntar; memorizar', en: 'to note down; to memorize' },
    note: {
      es: 'Lleva 讠 (palabra): guardar palabras, en papel o en la cabeza. 记住 = quedarse con algo; 记得 = acordarse.',
      en: 'It carries 讠 (word): keeping words, on paper or in your head. 记住 = to memorize; 记得 = to remember.',
    },
  },
  {
    id: 's-ni-ji-yixia-wo-de-dianhua',
    hanzi: '你记一下我的电话。',
    pinyin: 'nǐ jì yí xià wǒ de diàn huà',
    kind: 'sentence',
    tokens: ['你', '记', '一下', '我', '的', '电话'],
    meaning: { es: 'Apúntate mi número.', en: 'Take down my number.' },
  },
  // ── 726 突然 ──
  {
    id: 'turan',
    hanzi: '突然',
    pinyin: 'tū rán',
    kind: 'word',
    meaning: { es: 'de repente', en: 'suddenly' },
    note: {
      es: 'Sin aviso. También es adjetivo: 太突然了 = ¡qué repentino!',
      en: 'Without warning. It is also an adjective: 太突然了 = this is so sudden!',
    },
  },
  {
    id: 's-ta-turan-bu-shuohua-le',
    hanzi: '他突然不说话了。',
    pinyin: 'tā tū rán bù shuō huà le',
    kind: 'sentence',
    tokens: ['他', '突然', '不', '说话', '了'],
    meaning: { es: 'De repente se calló.', en: 'He suddenly went quiet.' },
  },
  // ── 727 啥 ──
  {
    id: 'sha-what',
    hanzi: '啥',
    pinyin: 'shá',
    kind: 'word',
    meaning: { es: '¿qué? (coloquial)', en: 'what? (casual)' },
    note: {
      es: 'El 什么 de la charla relajada; muy del norte, y también de Shanghái: 干啥？ = ¿qué haces?',
      en: 'The 什么 of relaxed talk; very common in the north, and in Shanghai too: 干啥？ = what are you doing?',
    },
  },
  {
    id: 's-ni-shuo-sha',
    hanzi: '你说啥？',
    pinyin: 'nǐ shuō shá',
    kind: 'sentence',
    tokens: ['你', '说', '啥'],
    meaning: { es: '¿Qué dices?', en: 'What did you say?' },
  },
  // ── 729 声 ──
  {
    id: 'sheng-voice',
    hanzi: '声',
    pinyin: 'shēng',
    kind: 'word',
    meaning: { es: 'voz, ruido', en: 'voice, noise' },
    note: {
      es: '大声 = en voz alta; 小声 = en voz baja. 说一声 = avisar.',
      en: '大声 = loudly; 小声 = quietly. 说一声 = to let someone know.',
    },
  },
  {
    id: 's-xiao-dianr-sheng',
    hanzi: '小点儿声！',
    pinyin: 'xiǎo diǎn r shēng',
    kind: 'sentence',
    tokens: ['小', '点儿', '声'],
    meaning: { es: '¡Baja la voz!', en: 'Keep your voice down!' },
  },
  // ── 730 除非 ──
  {
    id: 'chufei',
    hanzi: '除非',
    pinyin: 'chú fēi',
    kind: 'word',
    meaning: { es: 'a menos que', en: 'unless' },
    note: {
      es: '除 (quitar, como en 除了) + 非 (no): la única salida. La otra mitad de la frase suele ser negativa, con 不 o con 不然 («si no»).',
      en: '除 (remove, as in 除了) + 非 (not): the only way out. The other half of the sentence is usually negative, with 不 or with 不然 ("otherwise").',
    },
  },
  {
    id: 's-wo-bu-qu-chufei-ni-ye-qu',
    hanzi: '我不去，除非你也去。',
    pinyin: 'wǒ bú qù chú fēi nǐ yě qù',
    kind: 'sentence',
    tokens: ['我', '不', '去', '除非', '你', '也', '去'],
    meaning: { es: 'Yo no voy, a menos que vayas tú también.', en: 'I\'m not going unless you go too.' },
  },
  // ── 731 集 ──
  {
    id: 'ji-episode',
    hanzi: '集',
    pinyin: 'jí',
    kind: 'word',
    meaning: { es: 'capítulo (de una serie)', en: 'episode' },
    note: {
      es: 'El clasificador de las series: 第一集 = el primer capítulo. Está en todas las conversaciones sobre series.',
      en: 'The measure word for TV episodes: 第一集 = episode one.',
    },
  },
  {
    id: 's-wo-jintian-kan-le-wu-ji',
    hanzi: '我今天看了五集。',
    pinyin: 'wǒ jīn tiān kàn le wǔ jí',
    kind: 'sentence',
    tokens: ['我', '今天', '看', '了', '五', '集'],
    meaning: { es: 'Hoy me he visto cinco capítulos.', en: 'I watched five episodes today.' },
  },
  // ── 732 店 ──
  {
    id: 'dian-shop',
    hanzi: '店',
    pinyin: 'diàn',
    kind: 'word',
    meaning: { es: 'tienda, local', en: 'shop, store' },
    note: {
      es: 'Se cuenta con 家: 这家店. Lo verás en 酒店 (hotel) y en 饭店 (restaurante).',
      en: 'It is counted with 家: 这家店. You will see it in 酒店 (hotel) and 饭店 (restaurant).',
    },
  },
  {
    id: 's-zhe-jia-dian-bucuo',
    hanzi: '这家店不错。',
    pinyin: 'zhè jiā diàn bú cuò',
    kind: 'sentence',
    tokens: ['这', '家', '店', '不错'],
    meaning: { es: 'Este sitio no está nada mal.', en: 'This place is pretty good.' },
  },
  // ── 733 酷 ──
  {
    id: 'ku-cool',
    hanzi: '酷',
    pinyin: 'kù',
    kind: 'word',
    meaning: { es: 'guay', en: 'cool' },
    note: {
      es: 'Préstamo del inglés «cool»: suena «ku». Su sentido de siempre, que sigue vivo, es «cruel» o «extremo», como en 残酷 (cruel).',
      en: 'A loan from English "cool", said "koo". Its older sense, still alive, is "cruel" or "extreme", as in 残酷 (cruel).',
    },
  },
  {
    id: 's-tai-ku-le',
    hanzi: '太酷了！',
    pinyin: 'tài kù le',
    kind: 'sentence',
    tokens: ['太', '酷', '了'],
    meaning: { es: '¡Qué guay!', en: 'So cool!' },
  },
  // ── 734 正常 ──
  {
    id: 'zhengchang',
    hanzi: '正常',
    pinyin: 'zhèng cháng',
    kind: 'word',
    meaning: { es: 'normal', en: 'normal' },
    note: {
      es: '正 (correcto) + 常 (habitual). 不正常 = raro, que no es normal.',
      en: '正 (right) + 常 (usual). 不正常 = not normal, odd.',
    },
  },
  {
    id: 's-zhe-hen-zhengchang',
    hanzi: '这很正常。',
    pinyin: 'zhè hěn zhèng cháng',
    kind: 'sentence',
    tokens: ['这', '很', '正常'],
    meaning: { es: 'Es normal.', en: 'That\'s normal.' },
  },
  // ── 736 终于 ──
  {
    id: 'zhongyu',
    hanzi: '终于',
    pinyin: 'zhōng yú',
    kind: 'word',
    meaning: { es: 'por fin', en: 'at last, finally' },
    note: {
      es: 'Con alivio, después de esperar. Para el último paso de una lista se usa 最后.',
      en: 'With relief, after a wait. For the last step in a list, use 最后.',
    },
  },
  {
    id: 's-ni-zhongyu-lai-le',
    hanzi: '你终于来了！',
    pinyin: 'nǐ zhōng yú lái le',
    kind: 'sentence',
    tokens: ['你', '终于', '来', '了'],
    meaning: { es: '¡Por fin has llegado!', en: 'You\'re finally here!' },
  },
  // ── 739 船 ──
  {
    id: 'chuan-boat',
    hanzi: '船',
    pinyin: 'chuán',
    kind: 'word',
    meaning: { es: 'barco', en: 'boat, ship' },
    note: {
      es: 'A la izquierda, 舟: el dibujo antiguo de una barca. 坐船 = ir en barco.',
      en: 'On the left is 舟, an old drawing of a boat. 坐船 = to go by boat.',
    },
  },
  {
    id: 's-women-zuo-chuan-qu-ba',
    hanzi: '我们坐船去吧。',
    pinyin: 'wǒ men zuò chuán qù ba',
    kind: 'sentence',
    tokens: ['我们', '坐', '船', '去', '吧'],
    meaning: { es: 'Vamos en barco.', en: 'Let\'s go by boat.' },
  },
  // ── 740 付 ──
  {
    id: 'fu-pay',
    hanzi: '付',
    pinyin: 'fù',
    kind: 'word',
    meaning: { es: 'pagar', en: 'to pay' },
    note: {
      es: 'Una mano (寸) que da algo a una persona (亻). 付钱 = pagar; 我来付 = pago yo.',
      en: 'A hand (寸) handing something to a person (亻). 付钱 = to pay; 我来付 = my treat.',
    },
  },
  {
    id: 's-keyi-yong-shouji-fu-ma',
    hanzi: '可以用手机付吗？',
    pinyin: 'kě yǐ yòng shǒu jī fù ma',
    kind: 'sentence',
    tokens: ['可以', '用', '手机', '付', '吗'],
    meaning: { es: '¿Puedo pagar con el móvil?', en: 'Can I pay with my phone?' },
  },
  // ── 741 派对 ──
  {
    id: 'paidui',
    hanzi: '派对',
    pinyin: 'pài duì',
    kind: 'word',
    meaning: { es: 'fiesta', en: 'party' },
    note: {
      es: 'Suena como el inglés «party»: los caracteres solo imitan el sonido.',
      en: 'Sounds like English "party": the characters only copy the sound.',
    },
  },
  {
    id: 's-jinwan-you-ge-paidui',
    hanzi: '今晚有个派对。',
    pinyin: 'jīn wǎn yǒu ge pài duì',
    kind: 'sentence',
    tokens: ['今晚', '有', '个', '派对'],
    meaning: { es: 'Esta noche hay una fiesta.', en: 'There\'s a party tonight.' },
  },
  // ── 742 遍 ──
  {
    id: 'bian-times',
    hanzi: '遍',
    pinyin: 'biàn',
    kind: 'word',
    meaning: { es: 'vez (de principio a fin)', en: 'time (all the way through)' },
    note: {
      es: '次 cuenta veces; 遍 cuenta veces completas, de principio a fin. 再说一遍 = repítelo.',
      en: '次 counts times; 遍 counts full run-throughs, start to finish. 再说一遍 = say it again.',
    },
  },
  {
    id: 's-zhege-dianying-wo-kan-le-san-bian',
    hanzi: '这个电影我看了三遍。',
    pinyin: 'zhè ge diàn yǐng wǒ kàn le sān biàn',
    kind: 'sentence',
    tokens: ['这个', '电影', '我', '看', '了', '三', '遍'],
    meaning: { es: 'Esta película la he visto tres veces.', en: 'I\'ve seen this movie three times.' },
  },
  // ── 743 步 ──
  {
    id: 'bu-step',
    hanzi: '步',
    pinyin: 'bù',
    kind: 'word',
    meaning: { es: 'paso', en: 'step' },
    note: {
      es: '一步一步来 = paso a paso. 散步 = dar un paseo.',
      en: '一步一步来 = one step at a time. 散步 = to go for a walk.',
    },
  },
  {
    id: 's-yi-bu-yi-bu-lai',
    hanzi: '一步一步来。',
    pinyin: 'yí bù yí bù lái',
    kind: 'sentence',
    tokens: ['一', '步', '一', '步', '来'],
    meaning: { es: 'Paso a paso.', en: 'One step at a time.' },
  },
  // ── 744 不再 ──
  {
    id: 'buzai',
    hanzi: '不再',
    pinyin: 'bú zài',
    kind: 'word',
    meaning: { es: 'ya no (más)', en: 'no longer' },
    note: {
      es: '不 + 再 (otra vez): «no otra vez». Suena más firme y definitivo que un simple 不…了.',
      en: '不 + 再 (again): "not again". It sounds firmer and more final than a plain 不…了.',
    },
  },
  {
    id: 's-wo-buzai-xiangxin-ni-le',
    hanzi: '我不再相信你了。',
    pinyin: 'wǒ bú zài xiāng xìn nǐ le',
    kind: 'sentence',
    tokens: ['我', '不再', '相信', '你', '了'],
    meaning: { es: 'Ya no me fío de ti.', en: 'I don\'t trust you anymore.' },
  },
  // ── 745 鬼 ──
  {
    id: 'gui-ghost',
    hanzi: '鬼',
    pinyin: 'guǐ',
    kind: 'word',
    meaning: { es: 'fantasma', en: 'ghost' },
    note: {
      es: 'Detrás de otra palabra es «el que siempre…»: 小气鬼 = rácano; 酒鬼 = borracho.',
      en: 'After another word it means "someone who always…": 小气鬼 = cheapskate; 酒鬼 = drunk.',
    },
  },
  {
    id: 's-ni-pa-gui-ma',
    hanzi: '你怕鬼吗？',
    pinyin: 'nǐ pà guǐ ma',
    kind: 'sentence',
    tokens: ['你', '怕', '鬼', '吗'],
    meaning: { es: '¿Te dan miedo los fantasmas?', en: 'Are you scared of ghosts?' },
  },
  // ── 746 咖啡 ──
  {
    id: 'kafei',
    hanzi: '咖啡',
    pinyin: 'kā fēi',
    kind: 'word',
    meaning: { es: 'café', en: 'coffee' },
    note: {
      es: 'Suena como «café»: los caracteres solo imitan el sonido. El 口 de cada uno suele marcar un sonido prestado, como en 啤酒.',
      en: 'Sounds like "café": the characters only copy the sound. The 口 on each often marks a borrowed sound, as in 啤酒.',
    },
  },
  {
    id: 's-ni-he-kafei-ma',
    hanzi: '你喝咖啡吗？',
    pinyin: 'nǐ hē kā fēi ma',
    kind: 'sentence',
    tokens: ['你', '喝', '咖啡', '吗'],
    meaning: { es: '¿Tomas café?', en: 'Do you drink coffee?' },
  },
  // ── 747 傻 ──
  {
    id: 'sha-silly',
    hanzi: '傻',
    pinyin: 'shǎ',
    kind: 'word',
    meaning: { es: 'tonto', en: 'silly, foolish' },
    note: {
      es: '别傻了 = no seas tonto. 傻瓜 = tontorrón, muchas veces dicho con cariño.',
      en: '别傻了 = don\'t be silly. 傻瓜 = silly goose, often said fondly.',
    },
  },
  {
    id: 's-bie-sha-le',
    hanzi: '别傻了！',
    pinyin: 'bié shǎ le',
    kind: 'sentence',
    tokens: ['别', '傻', '了'],
    meaning: { es: '¡No seas tonto!', en: 'Don\'t be silly!' },
  },
  // ── 749 想象 ──
  {
    id: 'xiangxiang-imagine',
    hanzi: '想象',
    pinyin: 'xiǎng xiàng',
    kind: 'word',
    meaning: { es: 'imaginar', en: 'to imagine' },
    note: {
      es: '想 (pensar) + 象 (imagen; 象 también es «elefante»). 比我想象的… = más… de lo que imaginaba.',
      en: '想 (think) + 象 (image; 象 is also "elephant"). 比我想象的… = more… than I imagined.',
    },
  },
  {
    id: 's-zhongwen-bi-wo-xiangxiang-de-nan',
    hanzi: '中文比我想象的难。',
    pinyin: 'Zhōng wén bǐ wǒ xiǎng xiàng de nán',
    kind: 'sentence',
    tokens: ['中文', '比', '我', '想象', '的', '难'],
    meaning: { es: 'El chino es más difícil de lo que me imaginaba.', en: 'Chinese is harder than I imagined.' },
  },
  // ── 750 冷静 ──
  {
    id: 'lengjing',
    hanzi: '冷静',
    pinyin: 'lěng jìng',
    kind: 'word',
    meaning: { es: 'tranquilo, sereno', en: 'calm, cool-headed' },
    note: {
      es: '冷 (frío) + 静 (quieto): cabeza fría. Es lo que se le dice a alguien alterado.',
      en: '冷 (cold) + 静 (still): a cool head. What you say to someone who is upset.',
    },
  },
  {
    id: 's-lengjing-dianr',
    hanzi: '冷静点儿！',
    pinyin: 'lěng jìng diǎn r',
    kind: 'sentence',
    tokens: ['冷静', '点儿'],
    meaning: { es: '¡Tranquilízate!', en: 'Calm down!' },
  },
  // ── 751 方法 ──
  {
    id: 'fangfa',
    hanzi: '方法',
    pinyin: 'fāng fǎ',
    kind: 'word',
    meaning: { es: 'método', en: 'method' },
    note: {
      es: 'La manera de hacer algo, paso a paso. Para «una salida» a un problema se dice más 办法.',
      en: 'The way to do something, step by step. For "a way out" of a problem, 办法 is more common.',
    },
  },
  {
    id: 's-xue-zhongwen-you-shenme-hao-fangfa',
    hanzi: '学中文有什么好方法？',
    pinyin: 'xué Zhōng wén yǒu shén me hǎo fāng fǎ',
    kind: 'sentence',
    tokens: ['学', '中文', '有', '什么', '好', '方法'],
    meaning: { es: '¿Hay algún buen método para aprender chino?', en: 'Is there a good way to learn Chinese?' },
  },
  // ── 752 犯 ──
  {
    id: 'fan-commit',
    hanzi: '犯',
    pinyin: 'fàn',
    kind: 'word',
    meaning: { es: 'cometer (un error, un delito)', en: 'to commit (a mistake, a crime)' },
    note: {
      es: 'Lleva 犭, el radical de los animales: piensa en saltarse las normas como una fiera. 犯错 = equivocarse.',
      en: 'It carries 犭, the animal radical: think of breaking the rules like a wild beast. 犯错 = to make a mistake.',
    },
  },
  {
    id: 's-wo-fan-le-ge-cuo',
    hanzi: '我犯了个错。',
    pinyin: 'wǒ fàn le ge cuò',
    kind: 'sentence',
    tokens: ['我', '犯', '了', '个', '错'],
    meaning: { es: 'He cometido un error.', en: 'I made a mistake.' },
  },
  // ── 753 扔 ──
  {
    id: 'reng',
    hanzi: '扔',
    pinyin: 'rēng',
    kind: 'word',
    meaning: { es: 'tirar, lanzar', en: 'to throw (away)' },
    note: {
      es: 'Lleva 扌 (mano). Vale para lanzar y para tirar a la basura: 扔给我 = tíramelo.',
      en: 'It carries 扌 (hand). It means both throw and throw away: 扔给我 = toss it to me.',
    },
  },
  {
    id: 's-ba-ta-reng-le-ba',
    hanzi: '把它扔了吧。',
    pinyin: 'bǎ tā rēng le ba',
    kind: 'sentence',
    tokens: ['把', '它', '扔', '了', '吧'],
    meaning: { es: 'Tíralo a la basura.', en: 'Just throw it away.' },
  },
  // ── 754 祝 ──
  {
    id: 'zhu-wish',
    hanzi: '祝',
    pinyin: 'zhù',
    kind: 'word',
    meaning: { es: 'desear (a alguien)', en: 'to wish (someone)' },
    note: {
      es: 'Para felicitar: 祝你… = te deseo…; 祝你好运 = ¡suerte! Lleva 礻, el altar: empezó siendo la palabra del que reza.',
      en: 'For good wishes: 祝你… = I wish you…; 祝你好运 = good luck! It carries 礻, the altar: it began as the words of the one praying.',
    },
  },
  {
    id: 's-zhu-ni-wan-de-kaixin',
    hanzi: '祝你玩得开心！',
    pinyin: 'zhù nǐ wán de kāi xīn',
    kind: 'sentence',
    tokens: ['祝', '你', '玩', '得', '开心'],
    meaning: { es: '¡Que lo pases muy bien!', en: 'Have a great time!' },
  },
  // ── 755 能力 ──
  {
    id: 'nengli',
    hanzi: '能力',
    pinyin: 'néng lì',
    kind: 'word',
    meaning: { es: 'capacidad', en: 'ability' },
    note: {
      es: '能 (poder) + 力 (fuerza). 有能力 = ser capaz, valer.',
      en: '能 (can) + 力 (strength). 有能力 = to be capable.',
    },
  },
  {
    id: 's-ta-hen-you-nengli',
    hanzi: '他很有能力。',
    pinyin: 'tā hěn yǒu néng lì',
    kind: 'sentence',
    tokens: ['他', '很', '有', '能力'],
    meaning: { es: 'Es muy capaz.', en: 'He\'s very capable.' },
  },
  // ── 756 完美 ──
  {
    id: 'wanmei',
    hanzi: '完美',
    pinyin: 'wán měi',
    kind: 'word',
    meaning: { es: 'perfecto', en: 'perfect' },
    note: {
      es: '完 (completo) + 美 (bonito): bonito de principio a fin.',
      en: '完 (complete) + 美 (beautiful): beautiful all the way through.',
    },
  },
  {
    id: 's-meiyou-ren-shi-wanmei-de',
    hanzi: '没有人是完美的。',
    pinyin: 'méi yǒu rén shì wán měi de',
    kind: 'sentence',
    tokens: ['没有', '人', '是', '完美', '的'],
    meaning: { es: 'Nadie es perfecto.', en: 'Nobody is perfect.' },
  },
  // ── 758 口 ──
  {
    id: 's-ni-jia-you-ji-kou-ren',
    hanzi: '你家有几口人？',
    pinyin: 'nǐ jiā yǒu jǐ kǒu rén',
    kind: 'sentence',
    tokens: ['你', '家', '有', '几', '口', '人'],
    meaning: { es: '¿Cuántos sois en tu familia?', en: 'How many people are in your family?' },
    note: {
      es: 'Aquí 口 cuenta a los de la familia: 我家有三口人 = en casa somos tres.',
      en: 'Here 口 counts family members: 我家有三口人 = there are three of us at home.',
    },
  },
  // ── 759 目标 ──
  {
    id: 'mubiao',
    hanzi: '目标',
    pinyin: 'mù biāo',
    kind: 'word',
    meaning: { es: 'objetivo, meta', en: 'goal, target' },
    note: {
      es: '目 (ojo) + 标 (marca): la marca en la que pones el ojo.',
      en: '目 (eye) + 标 (mark): the mark you set your eye on.',
    },
  },
  {
    id: 's-ni-de-mubiao-shi-shenme',
    hanzi: '你的目标是什么？',
    pinyin: 'nǐ de mù biāo shì shén me',
    kind: 'sentence',
    tokens: ['你', '的', '目标', '是', '什么'],
    meaning: { es: '¿Cuál es tu objetivo?', en: 'What\'s your goal?' },
  },
  // ── 761 日 ──
  {
    id: 's-jintian-shi-wu-yue-yi-ri',
    hanzi: '今天是五月一日。',
    pinyin: 'jīn tiān shì wǔ yuè yī rì',
    kind: 'sentence',
    tokens: ['今天', '是', '五', '月', '一', '日'],
    meaning: { es: 'Hoy es uno de mayo.', en: 'Today is May 1st.' },
    note: {
      es: 'Al hablar se dice 号: 五月一号. 日 es la forma escrita, la de carteles, billetes y noticias.',
      en: 'In speech you say 号: 五月一号. 日 is the written form, on signs, tickets and the news.',
    },
  },
  // ── 762 有关 ──
  {
    id: 'yougan',
    hanzi: '有关',
    pinyin: 'yǒu guān',
    kind: 'word',
    meaning: { es: 'tener que ver (con)', en: 'to have to do (with)' },
    note: {
      es: 'Se dice 跟…有关: 跟你有关 = tiene que ver contigo. Lo contrario: 跟你没关系.',
      en: 'Say 跟…有关: 跟你有关 = it concerns you. The opposite: 跟你没关系.',
    },
  },
  {
    id: 's-zhe-gen-ta-yougan',
    hanzi: '这跟他有关。',
    pinyin: 'zhè gēn tā yǒu guān',
    kind: 'sentence',
    tokens: ['这', '跟', '他', '有关'],
    meaning: { es: 'Esto tiene que ver con él.', en: 'This has to do with him.' },
  },
  // ── 763 精神 ──
  {
    id: 'jingshen',
    hanzi: '精神',
    pinyin: 'jīng shen',
    kind: 'word',
    meaning: { es: 'energía, vitalidad', en: 'energy, liveliness' },
    note: {
      es: '没精神 = estar sin energía. Con shén en tono pleno es «espíritu, mente»: 精神病 = enfermedad mental.',
      en: '没精神 = to feel listless. With a full-tone shén it means "spirit, mind": 精神病 = mental illness.',
    },
  },
  {
    id: 's-wo-jintian-mei-jingshen',
    hanzi: '我今天没精神。',
    pinyin: 'wǒ jīn tiān méi jīng shen',
    kind: 'sentence',
    tokens: ['我', '今天', '没', '精神'],
    meaning: { es: 'Hoy no tengo energía.', en: 'I have no energy today.' },
  },
  // ── 764 另外 ──
  {
    id: 'lingwai',
    hanzi: '另外',
    pinyin: 'lìng wài',
    kind: 'word',
    meaning: { es: 'además; otro', en: 'besides; other' },
    note: {
      es: 'Al principio de la frase = «además»: 另外，… Delante de un sustantivo = «otro»: 另外一个人 = otra persona.',
      en: 'At the start of a sentence = "also, besides": 另外，… Before a noun = "other": 另外一个人 = another person.',
    },
  },
  {
    id: 's-lingwai-haiyou-yige-wenti',
    hanzi: '另外，还有一个问题。',
    pinyin: 'lìng wài hái yǒu yí ge wèn tí',
    kind: 'sentence',
    tokens: ['另外', '还有', '一个', '问题'],
    meaning: { es: 'Además, hay otro problema.', en: 'Also, there\'s one more problem.' },
  },
  // ── 765 放松 ──
  {
    id: 'fangsong',
    hanzi: '放松',
    pinyin: 'fàng sōng',
    kind: 'word',
    meaning: { es: 'relajarse', en: 'to relax' },
    note: {
      es: '放 (soltar) + 松 (flojo): soltar la tensión.',
      en: '放 (let go) + 松 (loose): let the tension go.',
    },
  },
  {
    id: 's-zhoumo-wo-xiang-fangsong-yixia',
    hanzi: '周末我想放松一下。',
    pinyin: 'zhōu mò wǒ xiǎng fàng sōng yí xià',
    kind: 'sentence',
    tokens: ['周末', '我', '想', '放松', '一下'],
    meaning: { es: 'El fin de semana quiero desconectar.', en: 'I want to unwind this weekend.' },
  },
  // ── 766 丢 ──
  {
    id: 'diu',
    hanzi: '丢',
    pinyin: 'diū',
    kind: 'word',
    meaning: { es: 'perder (algo)', en: 'to lose (something)' },
    note: {
      es: 'Perder una cosa. Perder un partido es otra palabra: 输.',
      en: 'To lose a thing. Losing a game is another word: 输.',
    },
  },
  {
    id: 's-wo-ba-yaoshi-diu-le',
    hanzi: '我把钥匙丢了。',
    pinyin: 'wǒ bǎ yào shi diū le',
    kind: 'sentence',
    tokens: ['我', '把', '钥匙', '丢', '了'],
    meaning: { es: 'He perdido las llaves.', en: 'I\'ve lost my keys.' },
  },
  // ── 767 休息 ──
  {
    id: 'xiuxi',
    hanzi: '休息',
    pinyin: 'xiū xi',
    kind: 'word',
    meaning: { es: 'descansar', en: 'to rest' },
    note: {
      es: '休 es una persona 亻 apoyada en un árbol 木: así se descansa.',
      en: '休 is a person 亻 leaning on a tree 木: that\'s how you rest.',
    },
  },
  {
    id: 's-women-xiuxi-yixia-ba',
    hanzi: '我们休息一下吧。',
    pinyin: 'wǒ men xiū xi yí xià ba',
    kind: 'sentence',
    tokens: ['我们', '休息', '一下', '吧'],
    meaning: { es: 'Descansemos un poco.', en: 'Let\'s take a break.' },
  },
  // ── 768 每天 ──
  {
    id: 'meitian',
    hanzi: '每天',
    pinyin: 'měi tiān',
    kind: 'word',
    meaning: { es: 'cada día', en: 'every day' },
    note: {
      es: '每 (cada) + 天 (día). Suele llevar 都 detrás: 我每天都… = todos los días…',
      en: '每 (every) + 天 (day). It usually takes 都 after it: 我每天都… = every day I…',
    },
  },
  {
    id: 's-wo-meitian-dou-xue-zhongwen',
    hanzi: '我每天都学中文。',
    pinyin: 'wǒ měi tiān dōu xué Zhōng wén',
    kind: 'sentence',
    tokens: ['我', '每天', '都', '学', '中文'],
    meaning: { es: 'Estudio chino todos los días.', en: 'I study Chinese every day.' },
  },
  // ── 769 回答 ──
  {
    id: 'huida',
    hanzi: '回答',
    pinyin: 'huí dá',
    kind: 'word',
    meaning: { es: 'responder', en: 'to answer' },
    note: {
      es: '回 (devolver) + 答 (contestar): devolver una respuesta.',
      en: '回 (give back) + 答 (reply): give an answer back.',
    },
  },
  {
    id: 's-ni-hai-mei-huida-wo',
    hanzi: '你还没回答我。',
    pinyin: 'nǐ hái méi huí dá wǒ',
    kind: 'sentence',
    tokens: ['你', '还', '没', '回答', '我'],
    meaning: { es: 'Todavía no me has contestado.', en: 'You still haven\'t answered me.' },
  },
  // ── 771 负责 ──
  {
    id: 'fuze',
    hanzi: '负责',
    pinyin: 'fù zé',
    kind: 'word',
    meaning: { es: 'encargarse, ser responsable', en: 'to be in charge, responsible' },
    note: {
      es: '负 (cargar) + 责 (deber): cargar con el deber. 我负责 = me encargo yo.',
      en: '负 (carry) + 责 (duty): to carry the duty. 我负责 = I\'m in charge.',
    },
  },
  {
    id: 's-shei-fuze-zhege',
    hanzi: '谁负责这个？',
    pinyin: 'shéi fù zé zhè ge',
    kind: 'sentence',
    tokens: ['谁', '负责', '这个'],
    meaning: { es: '¿Quién se encarga de esto?', en: 'Who\'s in charge of this?' },
  },
  // ── 772 命 ──
  {
    id: 'ming-fate',
    hanzi: '命',
    pinyin: 'mìng',
    kind: 'word',
    meaning: { es: 'vida; destino', en: 'life; fate' },
    note: {
      es: 'La vida que tienes y la suerte que te toca: 救命！ = ¡socorro!, literalmente «salva una vida». 命好 = nacer con estrella.',
      en: 'Your life and the lot you get: 救命！ = help!, literally "save a life". 命好 = to be born lucky.',
    },
  },
  {
    id: 's-ta-ming-zhen-hao',
    hanzi: '他命真好。',
    pinyin: 'tā mìng zhēn hǎo',
    kind: 'sentence',
    tokens: ['他', '命', '真', '好'],
    meaning: { es: 'Ha nacido con estrella.', en: 'He was born lucky.' },
  },
  // ── 773 外 ──
  {
    id: 'wai-outside',
    hanzi: '外',
    pinyin: 'wài',
    kind: 'word',
    meaning: { es: 'fuera de; extranjero', en: 'outside of; foreign' },
    note: {
      es: 'Detrás de un lugar: 门外 = al otro lado de la puerta. Delante de otra palabra es «extranjero»: 外国人 = extranjero. «Fuera» a secas es 外面.',
      en: 'After a place: 门外 = outside the door. Before another word it means "foreign": 外国人 = foreigner. Plain "outside" is 外面.',
    },
  },
  {
    id: 's-wo-zai-men-wai-deng-ni',
    hanzi: '我在门外等你。',
    pinyin: 'wǒ zài mén wài děng nǐ',
    kind: 'sentence',
    tokens: ['我', '在', '门', '外', '等', '你'],
    meaning: { es: 'Te espero en la puerta.', en: 'I\'ll wait for you outside the door.' },
  },
  // ── 774 碰 ──
  {
    id: 'peng-touch',
    hanzi: '碰',
    pinyin: 'pèng',
    kind: 'word',
    meaning: { es: 'tocar, chocar con', en: 'to touch, bump into' },
    note: {
      es: 'Lleva 石 (piedra): piensa en dos piedras que chocan. 碰到 = encontrarse con alguien por casualidad.',
      en: 'It carries 石 (stone): think of two stones knocking together. 碰到 = to run into someone.',
    },
  },
  {
    id: 's-bie-peng-zhege',
    hanzi: '别碰这个。',
    pinyin: 'bié pèng zhè ge',
    kind: 'sentence',
    tokens: ['别', '碰', '这个'],
    meaning: { es: 'No toques esto.', en: 'Don\'t touch this.' },
  },
  // ── 775 介意 ──
  {
    id: 'jieyi',
    hanzi: '介意',
    pinyin: 'jiè yì',
    kind: 'word',
    meaning: { es: 'importar (molestar)', en: 'to mind' },
    note: {
      es: '你介意吗？ = ¿te importa? La respuesta amable: 不介意.',
      en: '你介意吗？ = do you mind? The kind reply: 不介意.',
    },
  },
  {
    id: 's-ni-jieyi-ma',
    hanzi: '你介意吗？',
    pinyin: 'nǐ jiè yì ma',
    kind: 'sentence',
    tokens: ['你', '介意', '吗'],
    meaning: { es: '¿Te importa?', en: 'Do you mind?' },
  },
  // ── 776 梦 ──
  {
    id: 'meng-dream',
    hanzi: '梦',
    pinyin: 'mèng',
    kind: 'word',
    meaning: { es: 'sueño (al dormir)', en: 'dream' },
    note: {
      es: 'Abajo lleva 夕 (anochecer): piensa en lo que llega con la noche. Soñar es «hacer un sueño»: 做梦.',
      en: 'At the bottom is 夕 (dusk): think of what comes with the night. To dream is "to make a dream": 做梦.',
    },
  },
  {
    id: 's-wo-zuo-le-yige-meng',
    hanzi: '我做了一个梦。',
    pinyin: 'wǒ zuò le yí ge mèng',
    kind: 'sentence',
    tokens: ['我', '做', '了', '一个', '梦'],
    meaning: { es: 'He tenido un sueño.', en: 'I had a dream.' },
  },
  // ── 777 试试 ──
  {
    id: 'shishi-try',
    hanzi: '试试',
    pinyin: 'shì shi',
    kind: 'word',
    meaning: { es: 'probar a ver', en: 'to give it a go' },
    note: {
      es: 'Verbo doblado = «un poco, a ver qué tal», como 看看 o 等等. 试试这件 = pruébate este.',
      en: 'A doubled verb softens it, like 看看 or 等等. 试试这件 = try this one on.',
    },
  },
  {
    id: 's-wo-neng-shishi-ma',
    hanzi: '我能试试吗？',
    pinyin: 'wǒ néng shì shi ma',
    kind: 'sentence',
    tokens: ['我', '能', '试试', '吗'],
    meaning: { es: '¿Puedo probar?', en: 'Can I try?' },
  },
  // ── 778 那天 ──
  {
    id: 'natian',
    hanzi: '那天',
    pinyin: 'nà tiān',
    kind: 'word',
    meaning: { es: 'ese día, aquel día', en: 'that day' },
    note: {
      es: '那 (aquel) + 天 (día). Va delante del verbo: 那天我… o 我那天… = aquel día yo…',
      en: '那 (that) + 天 (day). It goes before the verb: 那天我… or 我那天… = that day I…',
    },
  },
  {
    id: 's-natian-wo-bu-zai-jia',
    hanzi: '那天我不在家。',
    pinyin: 'nà tiān wǒ bú zài jiā',
    kind: 'sentence',
    tokens: ['那天', '我', '不', '在', '家'],
    meaning: { es: 'Aquel día no estaba en casa.', en: 'I wasn\'t home that day.' },
  },
  // ── 779 系统 ──
  {
    id: 'xitong',
    hanzi: '系统',
    pinyin: 'xì tǒng',
    kind: 'word',
    meaning: { es: 'sistema', en: 'system' },
    note: {
      es: 'Lo oirás en el banco y en la taquilla: 系统坏了 = el sistema no funciona.',
      en: 'You will hear it at banks and ticket counters: 系统坏了 = the system is down.',
    },
  },
  {
    id: 's-xitong-huai-le',
    hanzi: '系统坏了。',
    pinyin: 'xì tǒng huài le',
    kind: 'sentence',
    tokens: ['系统', '坏', '了'],
    meaning: { es: 'El sistema no funciona.', en: 'The system is down.' },
  },
  // ── 780 睡觉 ──
  {
    id: 'shuijiao',
    hanzi: '睡觉',
    pinyin: 'shuì jiào',
    kind: 'word',
    meaning: { es: 'dormir; irse a la cama', en: 'to sleep; go to bed' },
    note: {
      es: '觉 aquí se lee jiào, no jué como en 觉得.',
      en: '觉 is read jiào here, not jué as in 觉得.',
    },
  },
  {
    id: 's-wo-yao-shuijiao-le',
    hanzi: '我要睡觉了。',
    pinyin: 'wǒ yào shuì jiào le',
    kind: 'sentence',
    tokens: ['我', '要', '睡觉', '了'],
    meaning: { es: 'Me voy a dormir.', en: 'I\'m off to bed.' },
  },
  // ── 783 礼物 ──
  {
    id: 'liwu',
    hanzi: '礼物',
    pinyin: 'lǐ wù',
    kind: 'word',
    meaning: { es: 'regalo', en: 'gift, present' },
    note: {
      es: '礼 (cortesía) + 物 (cosa). Nunca regales un reloj de pared o de mesa: 送钟 suena igual que 送终, «acompañar a un moribundo».',
      en: '礼 (courtesy) + 物 (thing). Never give a clock: 送钟 sounds just like 送终, "to attend someone dying".',
    },
  },
  {
    id: 's-zhe-shi-gei-ni-de-liwu',
    hanzi: '这是给你的礼物。',
    pinyin: 'zhè shì gěi nǐ de lǐ wù',
    kind: 'sentence',
    tokens: ['这', '是', '给', '你', '的', '礼物'],
    meaning: { es: 'Esto es un regalo para ti.', en: 'This is a present for you.' },
  },
  // ── 784 那种 ──
  {
    id: 'nazhong',
    hanzi: '那种',
    pinyin: 'nà zhǒng',
    kind: 'word',
    meaning: { es: 'ese tipo de', en: 'that kind of' },
    note: {
      es: 'La pareja de 这种; 种 se lee zhǒng. 那种人 = esa clase de gente.',
      en: 'The partner of 这种; 种 is read zhǒng. 那种人 = that sort of person.',
    },
  },
  {
    id: 's-wo-bu-xihuan-nazhong-ren',
    hanzi: '我不喜欢那种人。',
    pinyin: 'wǒ bù xǐ huan nà zhǒng rén',
    kind: 'sentence',
    tokens: ['我', '不', '喜欢', '那种', '人'],
    meaning: { es: 'No me gusta esa clase de gente.', en: 'I don\'t like people like that.' },
  },
  // ── 785 戴 ──
  {
    id: 'dai-wear',
    hanzi: '戴',
    pinyin: 'dài',
    kind: 'word',
    meaning: { es: 'llevar puesto (gafas, gorro…)', en: 'to wear (glasses, hats…)' },
    note: {
      es: 'Para lo que no es ropa: gafas, reloj, gorro, anillo. La ropa y los zapatos van con 穿.',
      en: 'For things that aren\'t clothes: glasses, watches, hats, rings. Clothes and shoes take 穿.',
    },
  },
  {
    id: 's-ni-dai-maozi-hen-haokan',
    hanzi: '你戴帽子很好看。',
    pinyin: 'nǐ dài mào zi hěn hǎo kàn',
    kind: 'sentence',
    tokens: ['你', '戴', '帽子', '很', '好看'],
    meaning: { es: 'Te queda bien el gorro.', en: 'You look good in a hat.' },
  },
  // ── 786 各位 ──
  {
    id: 'gewei',
    hanzi: '各位',
    pinyin: 'gè wèi',
    kind: 'word',
    meaning: { es: 'todos (al hablar a un grupo)', en: 'everyone (addressing a group)' },
    note: {
      es: '各 (cada) + 位 (persona, con respeto). Para dirigirse a un público.',
      en: '各 (each) + 位 (person, politely). For addressing an audience.',
    },
  },
  {
    id: 's-gewei-wanshang-hao',
    hanzi: '各位，晚上好！',
    pinyin: 'gè wèi wǎn shang hǎo',
    kind: 'sentence',
    tokens: ['各位', '晚上', '好'],
    meaning: { es: '¡Buenas noches a todos!', en: 'Good evening, everyone!' },
  },
  // ── 787 错误 ──
  {
    id: 'cuowu',
    hanzi: '错误',
    pinyin: 'cuò wù',
    kind: 'word',
    meaning: { es: 'fallo, error', en: 'error' },
    note: {
      es: 'Es un sustantivo: 这是个错误 = esto es un error. Para decir «está mal» basta con 错.',
      en: 'A noun: 这是个错误 = this is a mistake. For "that\'s wrong", plain 错 will do.',
    },
  },
  {
    id: 's-zhe-shi-ge-cuowu',
    hanzi: '这是个错误。',
    pinyin: 'zhè shì ge cuò wù',
    kind: 'sentence',
    tokens: ['这', '是', '个', '错误'],
    meaning: { es: 'Esto es un error.', en: 'This is a mistake.' },
  },
  // ── 789 随便 ──
  {
    id: 'suibian',
    hanzi: '随便',
    pinyin: 'suí biàn',
    kind: 'word',
    meaning: { es: 'como quieras, lo que sea', en: 'whatever, as you like' },
    note: {
      es: '随便坐 = siéntate donde quieras. Ojo: 随便你 puede sonar a «haz lo que te dé la gana».',
      en: '随便坐 = sit anywhere. Careful: 随便你 can sound like "suit yourself".',
    },
  },
  {
    id: 's-suibian-zuo-ba',
    hanzi: '随便坐吧。',
    pinyin: 'suí biàn zuò ba',
    kind: 'sentence',
    tokens: ['随便', '坐', '吧'],
    meaning: { es: 'Siéntate donde quieras.', en: 'Sit wherever you like.' },
  },
  // ── 790 头发 ──
  {
    id: 'toufa',
    hanzi: '头发',
    pinyin: 'tóu fa',
    kind: 'word',
    meaning: { es: 'pelo (de la cabeza)', en: 'hair (on the head)' },
    note: {
      es: '头 (cabeza) + 发 (pelo, átono). Solo el de la cabeza; el del cuerpo es 毛.',
      en: '头 (head) + 发 (hair, toneless). Only head hair; body hair is 毛.',
    },
  },
  {
    id: 's-wo-yao-xi-toufa',
    hanzi: '我要洗头发。',
    pinyin: 'wǒ yào xǐ tóu fa',
    kind: 'sentence',
    tokens: ['我', '要', '洗', '头发'],
    meaning: { es: 'Tengo que lavarme el pelo.', en: 'I need to wash my hair.' },
  },
  // ── 791 藏 ──
  {
    id: 'cang-hide',
    hanzi: '藏',
    pinyin: 'cáng',
    kind: 'word',
    meaning: { es: 'esconder(se)', en: 'to hide' },
    note: {
      es: 'Leído zàng es otra palabra: 西藏 = Tíbet.',
      en: 'Read zàng it is another word: 西藏 = Tibet.',
    },
  },
  {
    id: 's-ni-ba-qian-cang-nar-le',
    hanzi: '你把钱藏哪儿了？',
    pinyin: 'nǐ bǎ qián cáng nǎ r le',
    kind: 'sentence',
    tokens: ['你', '把', '钱', '藏', '哪儿', '了'],
    meaning: { es: '¿Dónde has escondido el dinero?', en: 'Where did you hide the money?' },
  },
  // ── 792 关心 ──
  {
    id: 'guanxin',
    hanzi: '关心',
    pinyin: 'guān xīn',
    kind: 'word',
    meaning: { es: 'interesarse por (alguien)', en: 'to care about' },
    note: {
      es: '关 (atañer) + 心 (corazón): que algo te llega al corazón. Es interés y cariño; 担心 es preocupación con miedo.',
      en: '关 (concern) + 心 (heart). It is care and interest; 担心 is worry with fear in it.',
    },
  },
  {
    id: 's-xiexie-guanxin',
    hanzi: '谢谢关心！',
    pinyin: 'xiè xie guān xīn',
    kind: 'sentence',
    tokens: ['谢谢', '关心'],
    meaning: { es: '¡Gracias por preocuparte!', en: 'Thanks for caring!' },
  },
  // ── 794 干吗 ──
  {
    id: 'ganma',
    hanzi: '干吗',
    pinyin: 'gàn má',
    kind: 'word',
    meaning: { es: '¿para qué?, ¿qué haces?', en: 'what for?, what are you up to?' },
    note: {
      es: 'Coloquial: 你干吗？ = ¿qué haces? o ¿y eso por qué? También se escribe 干嘛.',
      en: 'Casual: 你干吗？ = what are you doing? or why that? Also written 干嘛.',
    },
  },
  {
    id: 's-ni-ganma-bu-zao-shuo',
    hanzi: '你干吗不早说？',
    pinyin: 'nǐ gàn má bù zǎo shuō',
    kind: 'sentence',
    tokens: ['你', '干吗', '不', '早', '说'],
    meaning: { es: '¿Por qué no lo has dicho antes?', en: 'Why didn\'t you say so earlier?' },
  },
  // ── 795 兴趣 ──
  {
    id: 'xingqu',
    hanzi: '兴趣',
    pinyin: 'xìng qù',
    kind: 'word',
    meaning: { es: 'interés', en: 'interest' },
    note: {
      es: '对…有兴趣 = interesarse por…; 没兴趣 = no me interesa. 兴 se lee xìng, como en 高兴.',
      en: '对…有兴趣 = to be interested in…; 没兴趣 = not interested. 兴 is xìng, as in 高兴.',
    },
  },
  {
    id: 's-wo-dui-zhege-mei-xingqu',
    hanzi: '我对这个没兴趣。',
    pinyin: 'wǒ duì zhè ge méi xìng qù',
    kind: 'sentence',
    tokens: ['我', '对', '这个', '没', '兴趣'],
    meaning: { es: 'Esto no me interesa.', en: 'I\'m not interested in this.' },
  },
  // ── 797 报告 ──
  {
    id: 'baogao',
    hanzi: '报告',
    pinyin: 'bào gào',
    kind: 'word',
    meaning: { es: 'informe', en: 'report' },
    note: {
      es: '报 (informar) + 告 (decir, el de 告诉). 写报告 = hacer un informe.',
      en: '报 (report) + 告 (tell, as in 告诉). 写报告 = to write a report.',
    },
  },
  {
    id: 's-wo-yao-xie-baogao',
    hanzi: '我要写报告。',
    pinyin: 'wǒ yào xiě bào gào',
    kind: 'sentence',
    tokens: ['我', '要', '写', '报告'],
    meaning: { es: 'Tengo que hacer un informe.', en: 'I have to write a report.' },
  },
  // ── 798 从没 ──
  {
    id: 'congmei',
    hanzi: '从没',
    pinyin: 'cóng méi',
    kind: 'word',
    meaning: { es: 'nunca (antes)', en: 'never (before)' },
    note: {
      es: 'Es 从来没 en corto, y va con 过: 我从没去过 = nunca he ido.',
      en: 'Short for 从来没, and it takes 过: 我从没去过 = I\'ve never been.',
    },
  },
  {
    id: 's-wo-congmei-chi-guo-zhege',
    hanzi: '我从没吃过这个。',
    pinyin: 'wǒ cóng méi chī guo zhè ge',
    kind: 'sentence',
    tokens: ['我', '从没', '吃', '过', '这个'],
    meaning: { es: 'Nunca he probado esto.', en: 'I\'ve never had this before.' },
  },
  // ── 799 替 ──
  {
    id: 'ti-for',
    hanzi: '替',
    pinyin: 'tì',
    kind: 'word',
    meaning: { es: 'en lugar de, de parte de', en: 'in place of, on behalf of' },
    note: {
      es: '我替你去 = voy yo en tu lugar. 替我谢谢他 = dale las gracias de mi parte.',
      en: '我替你去 = I\'ll go instead of you. 替我谢谢他 = thank him for me.',
    },
  },
  {
    id: 's-ti-wo-xiexie-ta',
    hanzi: '替我谢谢他。',
    pinyin: 'tì wǒ xiè xie tā',
    kind: 'sentence',
    tokens: ['替', '我', '谢谢', '他'],
    meaning: { es: 'Dale las gracias de mi parte.', en: 'Thank him for me.' },
  },
  // ── 800 面 ──
  {
    id: 'mian-noodles',
    hanzi: '面',
    pinyin: 'miàn',
    kind: 'word',
    meaning: { es: 'fideos; cara, lado', en: 'noodles; face, side' },
    note: {
      es: 'Dos palabras en una: en simplificado, 面 (cara) y 麵 (harina, fideos) se escriben igual. 吃面 = comer fideos.',
      en: 'Two words in one: simplified Chinese writes 面 (face) and 麵 (flour, noodles) the same way. 吃面 = to eat noodles.',
    },
  },
  {
    id: 's-wo-xiang-chi-mian',
    hanzi: '我想吃面。',
    pinyin: 'wǒ xiǎng chī miàn',
    kind: 'sentence',
    tokens: ['我', '想', '吃', '面'],
    meaning: { es: 'Me apetecen unos fideos.', en: 'I feel like noodles.' },
  },
  // ── 801 经历 ──
  {
    id: 'jingli',
    hanzi: '经历',
    pinyin: 'jīng lì',
    kind: 'word',
    meaning: { es: 'vivir, pasar por; vivencia', en: 'to go through; experience' },
    note: {
      es: 'Lo que has vivido en persona. La experiencia como saber, la del currículum, es 经验.',
      en: 'What you have lived through. Experience as know-how, the kind on a résumé, is 经验.',
    },
  },
  {
    id: 's-wo-jingli-le-henduo',
    hanzi: '我经历了很多。',
    pinyin: 'wǒ jīng lì le hěn duō',
    kind: 'sentence',
    tokens: ['我', '经历', '了', '很多'],
    meaning: { es: 'He pasado por mucho.', en: 'I\'ve been through a lot.' },
  },
  // ── 802 六 ──
  {
    id: 's-women-liu-dian-jian',
    hanzi: '我们六点见。',
    pinyin: 'wǒ men liù diǎn jiàn',
    kind: 'sentence',
    tokens: ['我们', '六', '点', '见'],
    meaning: { es: 'Nos vemos a las seis.', en: 'See you at six.' },
  },
  // ── 803 飞 ──
  {
    id: 'fei-fly',
    hanzi: '飞',
    pinyin: 'fēi',
    kind: 'word',
    meaning: { es: 'volar', en: 'to fly' },
    note: {
      es: 'Piensa en el ala de un pájaro. 飞机 = «máquina voladora», el avión.',
      en: 'Think of a bird\'s wing. 飞机 = "flying machine", a plane.',
    },
  },
  {
    id: 's-wo-mingtian-fei-meiguo',
    hanzi: '我明天飞美国。',
    pinyin: 'wǒ míng tiān fēi Měi guó',
    kind: 'sentence',
    tokens: ['我', '明天', '飞', '美国'],
    meaning: { es: 'Mañana vuelo a Estados Unidos.', en: 'I\'m flying to the US tomorrow.' },
  },
  // ── 804 老师 ──
  {
    id: 'laoshi',
    hanzi: '老师',
    pinyin: 'lǎo shī',
    kind: 'word',
    meaning: { es: 'profesor, profesora', en: 'teacher' },
    note: {
      es: '老 aquí no es «viejo», es respeto. Se usa como tratamiento: 王老师 = profesor Wang.',
      en: '老 here isn\'t "old": it shows respect. It is used as a title: 王老师 = Teacher Wang.',
    },
  },
  {
    id: 's-ta-shi-wo-de-zhongwen-laoshi',
    hanzi: '她是我的中文老师。',
    pinyin: 'tā shì wǒ de Zhōng wén lǎo shī',
    kind: 'sentence',
    tokens: ['她', '是', '我', '的', '中文', '老师'],
    meaning: { es: 'Es mi profesora de chino.', en: 'She\'s my Chinese teacher.' },
  },
  // ── 805 气 ──
  {
    id: 'qi-air',
    hanzi: '气',
    pinyin: 'qì',
    kind: 'word',
    meaning: { es: 'aire; enfado', en: 'air; anger' },
    note: {
      es: 'El aire, el aliento y el enfado: 天气 = el tiempo; 生气 = enfadarse; 气死我了 = ¡me saca de quicio!',
      en: 'Air, breath and anger: 天气 = weather; 生气 = to get angry; 气死我了 = it drives me mad!',
    },
  },
  {
    id: 's-bie-qi-le',
    hanzi: '别气了。',
    pinyin: 'bié qì le',
    kind: 'sentence',
    tokens: ['别', '气', '了'],
    meaning: { es: 'No te enfades.', en: 'Don\'t be mad.' },
  },
  // ── 806 不用 ──
  {
    id: 'buyong',
    hanzi: '不用',
    pinyin: 'bú yòng',
    kind: 'word',
    meaning: { es: 'no hace falta', en: 'no need' },
    note: {
      es: '不 + 用 (usar). 不用谢 = de nada. 不 se dice bú porque 用 es cuarto tono.',
      en: '不 + 用 (use). 不用谢 = you\'re welcome. 不 is said bú because 用 is fourth tone.',
    },
  },
  {
    id: 's-buyong-le-xiexie',
    hanzi: '不用了，谢谢。',
    pinyin: 'bú yòng le xiè xie',
    kind: 'sentence',
    tokens: ['不用', '了', '谢谢'],
    meaning: { es: 'No hace falta, gracias.', en: 'No need, thanks.' },
  },
  // ── 807 小孩 ──
  {
    id: 'xiaohai',
    hanzi: '小孩',
    pinyin: 'xiǎo hái',
    kind: 'word',
    meaning: { es: 'crío, niño pequeño', en: 'little kid' },
    note: {
      es: 'Más coloquial que 孩子. En el norte, 小孩儿.',
      en: 'More casual than 孩子. In the north, 小孩儿.',
    },
  },
  {
    id: 's-ni-jia-xiaohai-ji-sui-le',
    hanzi: '你家小孩几岁了？',
    pinyin: 'nǐ jiā xiǎo hái jǐ suì le',
    kind: 'sentence',
    tokens: ['你', '家', '小孩', '几', '岁', '了'],
    meaning: { es: '¿Cuántos años tiene tu niño?', en: 'How old is your kid?' },
  },
  // ── 810 自由 ──
  {
    id: 'ziyou',
    hanzi: '自由',
    pinyin: 'zì yóu',
    kind: 'word',
    meaning: { es: 'libre; libertad', en: 'free; freedom' },
    note: {
      es: 'Libre para hacer lo que quieras. «Gratis» es otra palabra: 免费.',
      en: 'Free to do as you like. "Free of charge" is another word: 免费.',
    },
  },
  {
    id: 's-wo-ziyou-le',
    hanzi: '我自由了！',
    pinyin: 'wǒ zì yóu le',
    kind: 'sentence',
    tokens: ['我', '自由', '了'],
    meaning: { es: '¡Soy libre!', en: 'I\'m free!' },
  },
  // ── 811 支持 ──
  {
    id: 'zhichi',
    hanzi: '支持',
    pinyin: 'zhī chí',
    kind: 'word',
    meaning: { es: 'apoyar', en: 'to support' },
    note: {
      es: '支 (sostener) + 持 (agarrar). 我支持你 = estoy contigo.',
      en: '支 (prop up) + 持 (hold). 我支持你 = I\'ve got your back.',
    },
  },
  {
    id: 's-wo-zhichi-ni',
    hanzi: '我支持你！',
    pinyin: 'wǒ zhī chí nǐ',
    kind: 'sentence',
    tokens: ['我', '支持', '你'],
    meaning: { es: '¡Cuentas conmigo!', en: 'I\'m with you!' },
  },
  // ── 812 星期 ──
  {
    id: 's-jintian-xingqi-ji',
    hanzi: '今天星期几？',
    pinyin: 'jīn tiān xīng qī jǐ',
    kind: 'sentence',
    tokens: ['今天', '星期', '几'],
    meaning: { es: '¿Qué día es hoy?', en: 'What day is it today?' },
  },
  // ── 813 脚 ──
  {
    id: 'jiao-foot',
    hanzi: '脚',
    pinyin: 'jiǎo',
    kind: 'word',
    meaning: { es: 'pie', en: 'foot' },
    note: {
      es: 'El 月 de la izquierda es carne, el cuerpo, como en 脸 y 腿. 脚 es el pie; la pierna es 腿.',
      en: 'The 月 on the left means flesh, the body, as in 脸 and 腿. 脚 is the foot; the leg is 腿.',
    },
  },
  {
    id: 's-wo-de-jiao-hao-teng',
    hanzi: '我的脚好疼。',
    pinyin: 'wǒ de jiǎo hǎo téng',
    kind: 'sentence',
    tokens: ['我', '的', '脚', '好', '疼'],
    meaning: { es: 'Me duelen mucho los pies.', en: 'My feet really hurt.' },
  },
  // ── 814 很快 ──
  {
    id: 'henkuai',
    hanzi: '很快',
    pinyin: 'hěn kuài',
    kind: 'word',
    meaning: { es: 'muy pronto, rápido', en: 'very soon, fast' },
    note: {
      es: 'Delante del verbo es «pronto»: 我很快就回来. Detrás de 得 es «muy rápido»: 他跑得很快.',
      en: 'Before a verb it means "soon": 我很快就回来. After 得 it means "very fast": 他跑得很快.',
    },
  },
  {
    id: 's-wo-henkuai-jiu-huilai',
    hanzi: '我很快就回来。',
    pinyin: 'wǒ hěn kuài jiù huí lai',
    kind: 'sentence',
    tokens: ['我', '很快', '就', '回来'],
    meaning: { es: 'Vuelvo enseguida.', en: 'I\'ll be right back.' },
  },
  // ── 816 生气 ──
  {
    id: 'shengqi',
    hanzi: '生气',
    pinyin: 'shēng qì',
    kind: 'word',
    meaning: { es: 'enfadarse', en: 'to get angry' },
    note: {
      es: '生 (generar) + 气 (aire, enfado): echar humo. 别生气 = no te enfades.',
      en: '生 (produce) + 气 (air, anger): to fume. 别生气 = don\'t be mad.',
    },
  },
  {
    id: 's-ni-shengqi-le-ma',
    hanzi: '你生气了吗？',
    pinyin: 'nǐ shēng qì le ma',
    kind: 'sentence',
    tokens: ['你', '生气', '了', '吗'],
    meaning: { es: '¿Te has enfadado?', en: 'Are you angry?' },
  },
  // ── 817 建议 ──
  {
    id: 'jianyi',
    hanzi: '建议',
    pinyin: 'jiàn yì',
    kind: 'word',
    meaning: { es: 'sugerir; consejo', en: 'to suggest; suggestion' },
    note: {
      es: 'Verbo y sustantivo. Para pedir consejo: 你有什么建议？',
      en: 'Verb and noun. To ask for advice: 你有什么建议？',
    },
  },
  {
    id: 's-ni-you-shenme-jianyi',
    hanzi: '你有什么建议？',
    pinyin: 'nǐ yǒu shén me jiàn yì',
    kind: 'sentence',
    tokens: ['你', '有', '什么', '建议'],
    meaning: { es: '¿Qué me recomiendas?', en: 'What would you suggest?' },
  },
  // ── 818 做到 ──
  {
    id: 'zuodao',
    hanzi: '做到',
    pinyin: 'zuò dào',
    kind: 'word',
    meaning: { es: 'lograr (hacer)', en: 'to manage to do' },
    note: {
      es: '做 (hacer) + 到 (llegar): hacer algo hasta el final. 我做到了！ = ¡lo he conseguido!',
      en: '做 (do) + 到 (reach): to see something through. 我做到了！ = I did it!',
    },
  },
  {
    id: 's-wo-zuodao-le',
    hanzi: '我做到了！',
    pinyin: 'wǒ zuò dào le',
    kind: 'sentence',
    tokens: ['我', '做到', '了'],
    meaning: { es: '¡Lo he conseguido!', en: 'I did it!' },
  },
  // ── 819 套 ──
  {
    id: 'tao-set',
    hanzi: '套',
    pinyin: 'tào',
    kind: 'word',
    meaning: { es: 'juego, conjunto (clasificador)', en: 'set (measure word)' },
    note: {
      es: 'Para lo que va en conjunto: 一套衣服 = un conjunto de ropa; 一套房子 = un piso.',
      en: 'For things that come as a set: 一套衣服 = an outfit; 一套房子 = an apartment.',
    },
  },
  {
    id: 's-wo-xiang-mai-yi-tao-fangzi',
    hanzi: '我想买一套房子。',
    pinyin: 'wǒ xiǎng mǎi yí tào fáng zi',
    kind: 'sentence',
    tokens: ['我', '想', '买', '一', '套', '房子'],
    meaning: { es: 'Quiero comprarme un piso.', en: 'I want to buy an apartment.' },
  },
  // ── 820 哭 ──
  {
    id: 'ku-cry',
    hanzi: '哭',
    pinyin: 'kū',
    kind: 'word',
    meaning: { es: 'llorar', en: 'to cry' },
    note: {
      es: 'Arriba, dos bocas 口 abiertas: piensa en un llanto a gritos. 别哭了 = no llores.',
      en: 'Two open mouths 口 on top: think of loud sobbing. 别哭了 = don\'t cry.',
    },
  },
  {
    id: 's-ni-zenme-ku-le',
    hanzi: '你怎么哭了？',
    pinyin: 'nǐ zěn me kū le',
    kind: 'sentence',
    tokens: ['你', '怎么', '哭', '了'],
    meaning: { es: '¿Por qué lloras?', en: 'Why are you crying?' },
  },
  // ── 823 晚安 ──
  {
    id: 'wanan',
    hanzi: '晚安',
    pinyin: 'wǎn ān',
    kind: 'word',
    meaning: { es: 'buenas noches (al irse a dormir)', en: 'good night' },
    note: {
      es: '晚 (noche) + 安 (paz). Solo para despedirse antes de dormir; para saludar por la noche, 晚上好.',
      en: '晚 (night) + 安 (peace). Only when going to bed; to greet someone in the evening, 晚上好.',
    },
  },
  {
    id: 's-wanan-mingtian-jian',
    hanzi: '晚安，明天见！',
    pinyin: 'wǎn ān míng tiān jiàn',
    kind: 'sentence',
    tokens: ['晚安', '明天', '见'],
    meaning: { es: '¡Buenas noches, hasta mañana!', en: 'Good night, see you tomorrow!' },
  },
  // ── 825 画 ──
  {
    id: 'hua-draw',
    hanzi: '画',
    pinyin: 'huà',
    kind: 'word',
    meaning: { es: 'dibujar; cuadro', en: 'to draw; painting' },
    note: {
      es: 'Verbo y sustantivo: 画画 = dibujar, pintar; 你画得真好 = ¡qué bien dibujas!',
      en: 'Verb and noun: 画画 = to draw, to paint; 你画得真好 = you draw really well!',
    },
  },
  {
    id: 's-zhe-zhang-hua-zhen-piaoliang',
    hanzi: '这张画真漂亮！',
    pinyin: 'zhè zhāng huà zhēn piào liang',
    kind: 'sentence',
    tokens: ['这', '张', '画', '真', '漂亮'],
    meaning: { es: '¡Qué cuadro tan bonito!', en: 'What a beautiful painting!' },
  },
  // ── 826 病 ──
  {
    id: 'bing-ill',
    hanzi: '病',
    pinyin: 'bìng',
    kind: 'word',
    meaning: { es: 'enfermedad; enfermo', en: 'illness; sick' },
    note: {
      es: 'Lleva 疒, el radical de las enfermedades: en su origen, un enfermo tumbado en la cama. 生病 = ponerse enfermo; 看病 = ir al médico.',
      en: 'It carries 疒, the sickness radical: originally a sick person lying in bed. 生病 = to get sick; 看病 = to see a doctor.',
    },
  },
  {
    id: 's-ta-bing-le',
    hanzi: '他病了。',
    pinyin: 'tā bìng le',
    kind: 'sentence',
    tokens: ['他', '病', '了'],
    meaning: { es: 'Está enfermo.', en: 'He\'s sick.' },
  },
  // ── 827 线 ──
  {
    id: 'xian-line',
    hanzi: '线',
    pinyin: 'xiàn',
    kind: 'word',
    meaning: { es: 'hilo; línea', en: 'thread; line' },
    note: {
      es: 'Lleva 纟 (seda): primero fue el hilo. En el metro, 二号线 = la línea 2.',
      en: 'It carries 纟 (silk): it was a thread first. On the subway, 二号线 = Line 2.',
    },
  },
  {
    id: 's-women-zuo-ji-hao-xian',
    hanzi: '我们坐几号线？',
    pinyin: 'wǒ men zuò jǐ hào xiàn',
    kind: 'sentence',
    tokens: ['我们', '坐', '几', '号', '线'],
    meaning: { es: '¿Qué línea cogemos?', en: 'Which line do we take?' },
  },
  // ── 828 光 ──
  {
    id: 'guang-light',
    hanzi: '光',
    pinyin: 'guāng',
    kind: 'word',
    meaning: { es: 'luz; hasta no dejar nada', en: 'light; all used up' },
    note: {
      es: 'La luz. Detrás de un verbo, «hasta no dejar nada»: 吃光了 = me lo he comido todo.',
      en: 'Light. After a verb, "down to nothing": 吃光了 = I ate it all up.',
    },
  },
  {
    id: 's-wo-de-qian-dou-hua-guang-le',
    hanzi: '我的钱都花光了。',
    pinyin: 'wǒ de qián dōu huā guāng le',
    kind: 'sentence',
    tokens: ['我', '的', '钱', '都', '花', '光', '了'],
    meaning: { es: 'Me he gastado todo el dinero.', en: 'I\'ve spent all my money.' },
  },
  // ── 829 安排 ──
  {
    id: 'anpai',
    hanzi: '安排',
    pinyin: 'ān pái',
    kind: 'word',
    meaning: { es: 'organizar, arreglar', en: 'to arrange, plan' },
    note: {
      es: '安 (poner en su sitio) + 排 (poner en fila). 我来安排 = déjamelo a mí.',
      en: '安 (settle) + 排 (line up). 我来安排 = leave it to me.',
    },
  },
  {
    id: 's-wo-lai-anpai',
    hanzi: '我来安排。',
    pinyin: 'wǒ lái ān pái',
    kind: 'sentence',
    tokens: ['我', '来', '安排'],
    meaning: { es: 'Yo me encargo de organizarlo.', en: 'I\'ll arrange it.' },
  },
  // ── 831 年轻 ──
  {
    id: 'nianqing',
    hanzi: '年轻',
    pinyin: 'nián qīng',
    kind: 'word',
    meaning: { es: 'joven', en: 'young' },
    note: {
      es: '年 (años) + 轻 (ligero): «ligero de años». 年轻人 = los jóvenes.',
      en: '年 (years) + 轻 (light): "light in years". 年轻人 = young people.',
    },
  },
  {
    id: 's-ta-hai-hen-nianqing',
    hanzi: '她还很年轻。',
    pinyin: 'tā hái hěn nián qīng',
    kind: 'sentence',
    tokens: ['她', '还', '很', '年轻'],
    meaning: { es: 'Todavía es muy joven.', en: 'She\'s still very young.' },
  },
  // ── 833 下面 ──
  {
    id: 'xiamian',
    hanzi: '下面',
    pinyin: 'xià miàn',
    kind: 'word',
    meaning: { es: 'debajo', en: 'underneath, below' },
    note: {
      es: '下 (abajo) + 面 (lado), como 里面 y 后面. También es «a continuación»: 下面我们…',
      en: '下 (down) + 面 (side), like 里面 and 后面. It also means "next": 下面我们… = next, we…',
    },
  },
  {
    id: 's-yaoshi-zai-zhuozi-xiamian',
    hanzi: '钥匙在桌子下面。',
    pinyin: 'yào shi zài zhuō zi xià miàn',
    kind: 'sentence',
    tokens: ['钥匙', '在', '桌子', '下面'],
    meaning: { es: 'Las llaves están debajo de la mesa.', en: 'The keys are under the table.' },
  },
  // ── 834 姑娘 ──
  {
    id: 'guniang',
    hanzi: '姑娘',
    pinyin: 'gū niang',
    kind: 'word',
    meaning: { es: 'muchacha', en: 'young woman, gal' },
    note: {
      es: 'Más cálido, y algo más del norte, que 女孩. 小姑娘 = niña.',
      en: 'Warmer, and a little more northern, than 女孩. 小姑娘 = little girl.',
    },
  },
  {
    id: 's-ta-shi-ge-hao-guniang',
    hanzi: '她是个好姑娘。',
    pinyin: 'tā shì ge hǎo gū niang',
    kind: 'sentence',
    tokens: ['她', '是', '个', '好', '姑娘'],
    meaning: { es: 'Es una buena chica.', en: 'She\'s a good girl.' },
  },
  // ── 835 道 ──
  {
    id: 'dao-measure',
    hanzi: '道',
    pinyin: 'dào',
    kind: 'word',
    meaning: { es: 'clasificador (platos, preguntas); camino', en: 'measure word (dishes, questions); way' },
    note: {
      es: 'Cuenta platos y preguntas: 一道菜, 一道题. También es «el camino»: el 道 del taoísmo, 道教.',
      en: 'Counts dishes and questions: 一道菜, 一道题. It is also "the way": the Tao of Taoism, 道教.',
    },
  },
  {
    id: 's-zhe-dao-cai-jiao-shenme',
    hanzi: '这道菜叫什么？',
    pinyin: 'zhè dào cài jiào shén me',
    kind: 'sentence',
    tokens: ['这', '道', '菜', '叫', '什么'],
    meaning: { es: '¿Cómo se llama este plato?', en: 'What\'s this dish called?' },
  },
  // ── 836 按 ──
  {
    id: 'an-press',
    hanzi: '按',
    pinyin: 'àn',
    kind: 'word',
    meaning: { es: 'pulsar, apretar', en: 'to press, push (a button)' },
    note: {
      es: 'Lleva 扌 (mano). También es «según»: 按时 = a su hora.',
      en: 'It carries 扌 (hand). It also means "according to": 按时 = on time.',
    },
  },
  {
    id: 's-an-yixia-zher',
    hanzi: '按一下这儿。',
    pinyin: 'àn yí xià zhè r',
    kind: 'sentence',
    tokens: ['按', '一下', '这儿'],
    meaning: { es: 'Pulsa aquí.', en: 'Press here.' },
  },
  // ── 837 钥匙 ──
  {
    id: 'yaoshi',
    hanzi: '钥匙',
    pinyin: 'yào shi',
    kind: 'word',
    meaning: { es: 'llave', en: 'key' },
    note: {
      es: '钥 lleva 钅 (metal). 一把钥匙 = una llave: se cuenta con 把, el clasificador de lo que se agarra.',
      en: '钥 carries 钅 (metal). 一把钥匙 = a key: it is counted with 把, the measure word for things you grip.',
    },
  },
  {
    id: 's-wo-de-yaoshi-ne',
    hanzi: '我的钥匙呢？',
    pinyin: 'wǒ de yào shi ne',
    kind: 'sentence',
    tokens: ['我', '的', '钥匙', '呢'],
    meaning: { es: '¿Dónde están mis llaves?', en: 'Where are my keys?' },
  },
  // ── 839 包 ──
  {
    id: 'bao-bag',
    hanzi: '包',
    pinyin: 'bāo',
    kind: 'word',
    meaning: { es: 'bolso, bolsa; envolver', en: 'bag; to wrap' },
    note: {
      es: 'Piensa en algo envuelto. 包子 = bollo relleno al vapor; 钱包 = cartera; 打包 = para llevar.',
      en: 'Think of something wrapped. 包子 = steamed bun; 钱包 = wallet; 打包 = to go.',
    },
  },
  {
    id: 's-ni-de-bao-zhen-haokan',
    hanzi: '你的包真好看！',
    pinyin: 'nǐ de bāo zhēn hǎo kàn',
    kind: 'sentence',
    tokens: ['你', '的', '包', '真', '好看'],
    meaning: { es: '¡Qué bolso tan bonito!', en: 'What a nice bag!' },
  },
  // ── 840 腿 ──
  {
    id: 'tui-leg',
    hanzi: '腿',
    pinyin: 'tuǐ',
    kind: 'word',
    meaning: { es: 'pierna', en: 'leg' },
    note: {
      es: 'El 月 de la izquierda es el cuerpo, como en 脚. Piensa en 退 (retroceder): las piernas que van y vuelven.',
      en: 'The 月 on the left is the body, as in 脚. Think of 退 (step back): legs going back and forth.',
    },
  },
  {
    id: 's-wo-de-tui-hao-lei',
    hanzi: '我的腿好累。',
    pinyin: 'wǒ de tuǐ hǎo lèi',
    kind: 'sentence',
    tokens: ['我', '的', '腿', '好', '累'],
    meaning: { es: 'Tengo las piernas muy cansadas.', en: 'My legs are so tired.' },
  },
  // ── 842 选手 ──
  {
    id: 'xuanshou',
    hanzi: '选手',
    pinyin: 'xuǎn shǒu',
    kind: 'word',
    meaning: { es: 'concursante, jugador', en: 'contestant, player' },
    note: {
      es: '选 (elegir) + 手 (persona hábil, como en 歌手). Lo oirás en concursos de la tele y en deporte.',
      en: '选 (choose) + 手 (skilled person, as in 歌手). You will hear it on TV contests and in sports.',
    },
  },
  {
    id: 's-zhege-xuanshou-hen-lihai',
    hanzi: '这个选手很厉害。',
    pinyin: 'zhè ge xuǎn shǒu hěn lì hai',
    kind: 'sentence',
    tokens: ['这个', '选手', '很', '厉害'],
    meaning: { es: 'Este jugador es buenísimo.', en: 'This player is amazing.' },
  },
  // ── 843 信息 ──
  {
    id: 'xinxi',
    hanzi: '信息',
    pinyin: 'xìn xī',
    kind: 'word',
    meaning: { es: 'información; mensaje (de móvil)', en: 'information; text message' },
    note: {
      es: '发信息 = mandar un mensaje. 信 (carta, aviso) + 息 (noticia): las noticias que te llegan.',
      en: '发信息 = to send a text. 信 (letter, message) + 息 (news): news that reaches you.',
    },
  },
  {
    id: 's-wo-gei-ni-fa-xinxi',
    hanzi: '我给你发信息。',
    pinyin: 'wǒ gěi nǐ fā xìn xī',
    kind: 'sentence',
    tokens: ['我', '给', '你', '发', '信息'],
    meaning: { es: 'Te mando un mensaje.', en: 'I\'ll text you.' },
  },
  // ── 844 整 ──
  {
    id: 'zheng-whole',
    hanzi: '整',
    pinyin: 'zhěng',
    kind: 'word',
    meaning: { es: 'entero; en punto', en: 'whole; sharp (time)' },
    note: {
      es: '一整天 = el día entero. Tras la hora: 八点整 = las ocho en punto.',
      en: '一整天 = the whole day. After a time: 八点整 = eight sharp.',
    },
  },
  {
    id: 's-xianzai-ba-dian-zheng',
    hanzi: '现在八点整。',
    pinyin: 'xiàn zài bā diǎn zhěng',
    kind: 'sentence',
    tokens: ['现在', '八', '点', '整'],
    meaning: { es: 'Son las ocho en punto.', en: 'It\'s eight o\'clock sharp.' },
  },
  // ── 846 哥哥 ──
  {
    id: 'gege',
    hanzi: '哥哥',
    pinyin: 'gē ge',
    kind: 'word',
    meaning: { es: 'hermano mayor', en: 'older brother' },
    note: {
      es: 'El chino distingue mayor y menor: 哥哥, 弟弟 (hermano menor), 姐姐 (hermana mayor), 妹妹 (hermana menor).',
      en: 'Chinese marks older and younger: 哥哥, 弟弟 (younger brother), 姐姐 (older sister), 妹妹 (younger sister).',
    },
  },
  {
    id: 's-wo-you-yige-gege',
    hanzi: '我有一个哥哥。',
    pinyin: 'wǒ yǒu yí ge gē ge',
    kind: 'sentence',
    tokens: ['我', '有', '一个', '哥哥'],
    meaning: { es: 'Tengo un hermano mayor.', en: 'I have an older brother.' },
  },
  // ── 848 必要 ──
  {
    id: 'biyao',
    hanzi: '必要',
    pinyin: 'bì yào',
    kind: 'word',
    meaning: { es: 'necesario', en: 'necessary' },
    note: {
      es: 'Sobre todo con 没: 没必要 = no hace falta, no merece la pena.',
      en: 'Mostly with 没 (and in 有必要吗？): 没必要 = there\'s no need, it\'s not worth it.',
    },
  },
  {
    id: 's-mei-biyao-zheyang',
    hanzi: '没必要这样。',
    pinyin: 'méi bì yào zhè yàng',
    kind: 'sentence',
    tokens: ['没', '必要', '这样'],
    meaning: { es: 'No hace falta ponerse así.', en: 'There\'s no need for that.' },
  },
  // ── 849 身边 ──
  {
    id: 'shenbian',
    hanzi: '身边',
    pinyin: 'shēn biān',
    kind: 'word',
    meaning: { es: 'al lado (de alguien)', en: 'by (someone\'s) side' },
    note: {
      es: '身 (cuerpo) + 边 (lado). 在你身边 = a tu lado.',
      en: '身 (body) + 边 (side). 在你身边 = by your side.',
    },
  },
  {
    id: 's-wo-hui-yizhi-zai-ni-shenbian',
    hanzi: '我会一直在你身边。',
    pinyin: 'wǒ huì yì zhí zài nǐ shēn biān',
    kind: 'sentence',
    tokens: ['我', '会', '一直', '在', '你', '身边'],
    meaning: { es: 'Siempre estaré a tu lado.', en: 'I\'ll always be by your side.' },
  },
];

export const essentials: Essential[] = [
  { word: 'houmian', example: 's-cesuo-zai-houmian' }, // 701 后面 · 厕所在后面。
  { word: 'dailai', example: 's-ni-gei-wo-dailai-le-haoyun' }, // 703 带来 · 你给我带来了好运！
  { word: 'zuotian', example: 's-ni-zuotian-zenme-mei-lai' }, // 704 昨天 · 你昨天怎么没来？
  { word: 'buhao', example: 's-zheyang-buhao' }, // 705 不好 · 这样不好。
  { word: 'zhuazhu', example: 's-zhuazhu-wo-de-shou' }, // 706 抓住 · 抓住我的手！
  { word: 'dianr', example: 's-ni-kuai-dianr' }, // 708 点儿 · 你快点儿！
  { word: 'laizi', example: 's-wo-laizi-xibanya' }, // 710 来自 · 我来自西班牙。
  { word: 'yue-more', example: 's-yue-kuai-yue-hao' }, // 711 越 · 越快越好。
  { word: 'daxue', example: 's-ni-zai-nar-shang-daxue' }, // 712 大学 · 你在哪儿上大学？
  { word: 'zhaogu', example: 's-zhaogu-hao-ziji' }, // 713 照顾 · 照顾好自己。
  { word: 'taitai', example: 's-zhe-shi-wo-taitai' }, // 714 太太 · 这是我太太。
  { word: 'congming', example: 's-ni-zhen-congming' }, // 715 聪明 · 你真聪明！
  { word: 'benlai', example: 's-wo-benlai-bu-xiang-lai' }, // 716 本来 · 我本来不想来。
  { word: 'jiayou', example: 's-jiayou-ni-keyi-de' }, // 717 加油 · 加油，你可以的！
  { word: 'shijishang', example: 's-shijishang-wo-ye-bu-zhidao' }, // 718 实际上 · 实际上，我也不知道。
  { word: 'tian-sweet', example: 's-kafei-tai-tian-le' }, // 719 甜 · 咖啡太甜了。
  { word: 'pa-fear', example: 's-wo-pa-gou' }, // 720 怕 · 我怕狗。
  { word: 'duojiu', example: 's-zuo-ditie-yao-duojiu' }, // 721 多久 · 坐地铁要多久？
  { word: 'zhijie', example: 's-women-zhijie-qu-jichang-ba' }, // 723 直接 · 我们直接去机场吧。
  { word: 'ji-note', example: 's-ni-ji-yixia-wo-de-dianhua' }, // 725 记 · 你记一下我的电话。
  { word: 'turan', example: 's-ta-turan-bu-shuohua-le' }, // 726 突然 · 他突然不说话了。
  { word: 'sha-what', example: 's-ni-shuo-sha' }, // 727 啥 · 你说啥？
  { word: 'sheng-voice', example: 's-xiao-dianr-sheng' }, // 729 声 · 小点儿声！
  { word: 'chufei', example: 's-wo-bu-qu-chufei-ni-ye-qu' }, // 730 除非 · 我不去，除非你也去。
  { word: 'ji-episode', example: 's-wo-jintian-kan-le-wu-ji' }, // 731 集 · 我今天看了五集。
  { word: 'dian-shop', example: 's-zhe-jia-dian-bucuo' }, // 732 店 · 这家店不错。
  { word: 'ku-cool', example: 's-tai-ku-le' }, // 733 酷 · 太酷了！
  { word: 'zhengchang', example: 's-zhe-hen-zhengchang' }, // 734 正常 · 这很正常。
  { word: 'zhongyu', example: 's-ni-zhongyu-lai-le' }, // 736 终于 · 你终于来了！
  { word: 'chuan-boat', example: 's-women-zuo-chuan-qu-ba' }, // 739 船 · 我们坐船去吧。
  { word: 'fu-pay', example: 's-keyi-yong-shouji-fu-ma' }, // 740 付 · 可以用手机付吗？
  { word: 'paidui', example: 's-jinwan-you-ge-paidui' }, // 741 派对 · 今晚有个派对。
  { word: 'bian-times', example: 's-zhege-dianying-wo-kan-le-san-bian' }, // 742 遍 · 这个电影我看了三遍。
  { word: 'bu-step', example: 's-yi-bu-yi-bu-lai' }, // 743 步 · 一步一步来。
  { word: 'buzai', example: 's-wo-buzai-xiangxin-ni-le' }, // 744 不再 · 我不再相信你了。
  { word: 'gui-ghost', example: 's-ni-pa-gui-ma' }, // 745 鬼 · 你怕鬼吗？
  { word: 'kafei', example: 's-ni-he-kafei-ma' }, // 746 咖啡 · 你喝咖啡吗？
  { word: 'sha-silly', example: 's-bie-sha-le' }, // 747 傻 · 别傻了！
  { word: 'xiangxiang-imagine', example: 's-zhongwen-bi-wo-xiangxiang-de-nan' }, // 749 想象 · 中文比我想象的难。
  { word: 'lengjing', example: 's-lengjing-dianr' }, // 750 冷静 · 冷静点儿！
  { word: 'fangfa', example: 's-xue-zhongwen-you-shenme-hao-fangfa' }, // 751 方法 · 学中文有什么好方法？
  { word: 'fan-commit', example: 's-wo-fan-le-ge-cuo' }, // 752 犯 · 我犯了个错。
  { word: 'reng', example: 's-ba-ta-reng-le-ba' }, // 753 扔 · 把它扔了吧。
  { word: 'zhu-wish', example: 's-zhu-ni-wan-de-kaixin' }, // 754 祝 · 祝你玩得开心！
  { word: 'nengli', example: 's-ta-hen-you-nengli' }, // 755 能力 · 他很有能力。
  { word: 'wanmei', example: 's-meiyou-ren-shi-wanmei-de' }, // 756 完美 · 没有人是完美的。
  { word: 'kou', example: 's-ni-jia-you-ji-kou-ren' }, // 758 口 · 你家有几口人？
  { word: 'mubiao', example: 's-ni-de-mubiao-shi-shenme' }, // 759 目标 · 你的目标是什么？
  { word: 'ri', example: 's-jintian-shi-wu-yue-yi-ri' }, // 761 日 · 今天是五月一日。
  { word: 'yougan', example: 's-zhe-gen-ta-yougan' }, // 762 有关 · 这跟他有关。
  { word: 'jingshen', example: 's-wo-jintian-mei-jingshen' }, // 763 精神 · 我今天没精神。
  { word: 'lingwai', example: 's-lingwai-haiyou-yige-wenti' }, // 764 另外 · 另外，还有一个问题。
  { word: 'fangsong', example: 's-zhoumo-wo-xiang-fangsong-yixia' }, // 765 放松 · 周末我想放松一下。
  { word: 'diu', example: 's-wo-ba-yaoshi-diu-le' }, // 766 丢 · 我把钥匙丢了。
  { word: 'xiuxi', example: 's-women-xiuxi-yixia-ba' }, // 767 休息 · 我们休息一下吧。
  { word: 'meitian', example: 's-wo-meitian-dou-xue-zhongwen' }, // 768 每天 · 我每天都学中文。
  { word: 'huida', example: 's-ni-hai-mei-huida-wo' }, // 769 回答 · 你还没回答我。
  { word: 'fuze', example: 's-shei-fuze-zhege' }, // 771 负责 · 谁负责这个？
  { word: 'ming-fate', example: 's-ta-ming-zhen-hao' }, // 772 命 · 他命真好。
  { word: 'wai-outside', example: 's-wo-zai-men-wai-deng-ni' }, // 773 外 · 我在门外等你。
  { word: 'peng-touch', example: 's-bie-peng-zhege' }, // 774 碰 · 别碰这个。
  { word: 'jieyi', example: 's-ni-jieyi-ma' }, // 775 介意 · 你介意吗？
  { word: 'meng-dream', example: 's-wo-zuo-le-yige-meng' }, // 776 梦 · 我做了一个梦。
  { word: 'shishi-try', example: 's-wo-neng-shishi-ma' }, // 777 试试 · 我能试试吗？
  { word: 'natian', example: 's-natian-wo-bu-zai-jia' }, // 778 那天 · 那天我不在家。
  { word: 'xitong', example: 's-xitong-huai-le' }, // 779 系统 · 系统坏了。
  { word: 'shuijiao', example: 's-wo-yao-shuijiao-le' }, // 780 睡觉 · 我要睡觉了。
  { word: 'liwu', example: 's-zhe-shi-gei-ni-de-liwu' }, // 783 礼物 · 这是给你的礼物。
  { word: 'nazhong', example: 's-wo-bu-xihuan-nazhong-ren' }, // 784 那种 · 我不喜欢那种人。
  { word: 'dai-wear', example: 's-ni-dai-maozi-hen-haokan' }, // 785 戴 · 你戴帽子很好看。
  { word: 'gewei', example: 's-gewei-wanshang-hao' }, // 786 各位 · 各位，晚上好！
  { word: 'cuowu', example: 's-zhe-shi-ge-cuowu' }, // 787 错误 · 这是个错误。
  { word: 'suibian', example: 's-suibian-zuo-ba' }, // 789 随便 · 随便坐吧。
  { word: 'toufa', example: 's-wo-yao-xi-toufa' }, // 790 头发 · 我要洗头发。
  { word: 'cang-hide', example: 's-ni-ba-qian-cang-nar-le' }, // 791 藏 · 你把钱藏哪儿了？
  { word: 'guanxin', example: 's-xiexie-guanxin' }, // 792 关心 · 谢谢关心！
  { word: 'ganma', example: 's-ni-ganma-bu-zao-shuo' }, // 794 干吗 · 你干吗不早说？
  { word: 'xingqu', example: 's-wo-dui-zhege-mei-xingqu' }, // 795 兴趣 · 我对这个没兴趣。
  { word: 'baogao', example: 's-wo-yao-xie-baogao' }, // 797 报告 · 我要写报告。
  { word: 'congmei', example: 's-wo-congmei-chi-guo-zhege' }, // 798 从没 · 我从没吃过这个。
  { word: 'ti-for', example: 's-ti-wo-xiexie-ta' }, // 799 替 · 替我谢谢他。
  { word: 'mian-noodles', example: 's-wo-xiang-chi-mian' }, // 800 面 · 我想吃面。
  { word: 'jingli', example: 's-wo-jingli-le-henduo' }, // 801 经历 · 我经历了很多。
  { word: 'n6', example: 's-women-liu-dian-jian' }, // 802 六 · 我们六点见。
  { word: 'fei-fly', example: 's-wo-mingtian-fei-meiguo' }, // 803 飞 · 我明天飞美国。
  { word: 'laoshi', example: 's-ta-shi-wo-de-zhongwen-laoshi' }, // 804 老师 · 她是我的中文老师。
  { word: 'qi-air', example: 's-bie-qi-le' }, // 805 气 · 别气了。
  { word: 'buyong', example: 's-buyong-le-xiexie' }, // 806 不用 · 不用了，谢谢。
  { word: 'xiaohai', example: 's-ni-jia-xiaohai-ji-sui-le' }, // 807 小孩 · 你家小孩几岁了？
  { word: 'ziyou', example: 's-wo-ziyou-le' }, // 810 自由 · 我自由了！
  { word: 'zhichi', example: 's-wo-zhichi-ni' }, // 811 支持 · 我支持你！
  { word: 'xingqi', example: 's-jintian-xingqi-ji' }, // 812 星期 · 今天星期几？
  { word: 'jiao-foot', example: 's-wo-de-jiao-hao-teng' }, // 813 脚 · 我的脚好疼。
  { word: 'henkuai', example: 's-wo-henkuai-jiu-huilai' }, // 814 很快 · 我很快就回来。
  { word: 'shengqi', example: 's-ni-shengqi-le-ma' }, // 816 生气 · 你生气了吗？
  { word: 'jianyi', example: 's-ni-you-shenme-jianyi' }, // 817 建议 · 你有什么建议？
  { word: 'zuodao', example: 's-wo-zuodao-le' }, // 818 做到 · 我做到了！
  { word: 'tao-set', example: 's-wo-xiang-mai-yi-tao-fangzi' }, // 819 套 · 我想买一套房子。
  { word: 'ku-cry', example: 's-ni-zenme-ku-le' }, // 820 哭 · 你怎么哭了？
  { word: 'shengri', example: 's-mingtian-shi-wo-shengri' }, // 822 生日 · 明天是我生日！
  { word: 'wanan', example: 's-wanan-mingtian-jian' }, // 823 晚安 · 晚安，明天见！
  { word: 'hua-draw', example: 's-zhe-zhang-hua-zhen-piaoliang' }, // 825 画 · 这张画真漂亮！
  { word: 'bing-ill', example: 's-ta-bing-le' }, // 826 病 · 他病了。
  { word: 'xian-line', example: 's-women-zuo-ji-hao-xian' }, // 827 线 · 我们坐几号线？
  { word: 'guang-light', example: 's-wo-de-qian-dou-hua-guang-le' }, // 828 光 · 我的钱都花光了。
  { word: 'anpai', example: 's-wo-lai-anpai' }, // 829 安排 · 我来安排。
  { word: 'nianqing', example: 's-ta-hai-hen-nianqing' }, // 831 年轻 · 她还很年轻。
  { word: 'xiamian', example: 's-yaoshi-zai-zhuozi-xiamian' }, // 833 下面 · 钥匙在桌子下面。
  { word: 'guniang', example: 's-ta-shi-ge-hao-guniang' }, // 834 姑娘 · 她是个好姑娘。
  { word: 'dao-measure', example: 's-zhe-dao-cai-jiao-shenme' }, // 835 道 · 这道菜叫什么？
  { word: 'an-press', example: 's-an-yixia-zher' }, // 836 按 · 按一下这儿。
  { word: 'yaoshi', example: 's-wo-de-yaoshi-ne' }, // 837 钥匙 · 我的钥匙呢？
  { word: 'bao-bag', example: 's-ni-de-bao-zhen-haokan' }, // 839 包 · 你的包真好看！
  { word: 'tui-leg', example: 's-wo-de-tui-hao-lei' }, // 840 腿 · 我的腿好累。
  { word: 'xuanshou', example: 's-zhege-xuanshou-hen-lihai' }, // 842 选手 · 这个选手很厉害。
  { word: 'xinxi', example: 's-wo-gei-ni-fa-xinxi' }, // 843 信息 · 我给你发信息。
  { word: 'zheng-whole', example: 's-xianzai-ba-dian-zheng' }, // 844 整 · 现在八点整。
  { word: 'gege', example: 's-wo-you-yige-gege' }, // 846 哥哥 · 我有一个哥哥。
  { word: 'biyao', example: 's-mei-biyao-zheyang' }, // 848 必要 · 没必要这样。
  { word: 'shenbian', example: 's-wo-hui-yizhi-zai-ni-shenbian' }, // 849 身边 · 我会一直在你身边。
];
