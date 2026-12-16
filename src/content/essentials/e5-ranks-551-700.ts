import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 551–700: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-016-essentials-to-1000.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── 551 待 ──
  {
    id: 'dai-stay',
    hanzi: '待',
    pinyin: 'dāi',
    kind: 'word',
    meaning: { es: 'quedarse (en un sitio)', en: 'to stay (somewhere)' },
    note: {
      es: 'Coloquial: 待在家 = quedarse en casa. En 等待 (esperar) y 对待 (tratar) se lee dài.',
      en: 'Casual: 待在家 = stay at home. In 等待 (to wait) and 对待 (to treat) it is read dài.',
    },
    say: '呆',
  },
  {
    id: 's-wo-jintian-zai-jia-dai-zhe',
    hanzi: '我今天在家待着。',
    pinyin: 'wǒ jīn tiān zài jiā dāi zhe',
    kind: 'sentence',
    tokens: ['我', '今天', '在', '家', '待', '着'],
    meaning: { es: 'Hoy me quedo en casa.', en: "I'm staying home today." },
  },
  // ── 552 变成 ──
  {
    id: 'biancheng',
    hanzi: '变成',
    pinyin: 'biàn chéng',
    kind: 'word',
    meaning: { es: 'transformarse en', en: 'to turn into' },
    note: {
      es: '变 (cambiar) + 成 (llegar a ser): cambiar hasta ser otra cosa. Lo que sale va detrás: 变成冰 = convertirse en hielo.',
      en: '变 (change) + 成 (become): change until it is something else. The result goes after it: 变成冰 = turn into ice.',
    },
  },
  {
    id: 's-shui-biancheng-bing-le',
    hanzi: '水变成冰了。',
    pinyin: 'shuǐ biàn chéng bīng le',
    kind: 'sentence',
    tokens: ['水', '变成', '冰', '了'],
    meaning: { es: 'El agua se ha convertido en hielo.', en: 'The water has turned to ice.' },
  },
  // ── 553 倒 ──
  {
    id: 'dao-pour',
    hanzi: '倒',
    pinyin: 'dào',
    kind: 'word',
    meaning: { es: 'echar, servir (un líquido)', en: 'to pour' },
    note: {
      es: '倒水 = echar agua, 倒茶 = servir té. Con tercer tono, dǎo, es «caerse»: 摔倒 = caerse al suelo.',
      en: '倒水 = pour water, 倒茶 = pour tea. With third tone, dǎo, it means "to fall": 摔倒 = to fall over.',
    },
    say: '到',
  },
  {
    id: 's-wo-gei-ni-dao-bei-shui',
    hanzi: '我给你倒杯水。',
    pinyin: 'wǒ gěi nǐ dào bēi shuǐ',
    kind: 'sentence',
    tokens: ['我', '给', '你', '倒', '杯', '水'],
    meaning: { es: 'Te pongo un vaso de agua.', en: 'Let me pour you a glass of water.' },
  },
  // ── 554 离 ──
  {
    id: 'li-from',
    hanzi: '离',
    pinyin: 'lí',
    kind: 'word',
    meaning: { es: 'a (cierta distancia) de', en: '(distance) from' },
    note: {
      es: 'Para distancias: A 离 B 远 = A está lejos de B. Para el punto de partida se usa 从.',
      en: 'For distances: A 离 B 远 = A is far from B. For a starting point, use 从.',
    },
  },
  {
    id: 's-jichang-li-zher-yuan-ma',
    hanzi: '机场离这儿远吗？',
    pinyin: 'jī chǎng lí zhè r yuǎn ma',
    kind: 'sentence',
    tokens: ['机场', '离', '这儿', '远', '吗'],
    meaning: { es: '¿El aeropuerto está lejos de aquí?', en: 'Is the airport far from here?' },
  },
  // ── 555 解释 ──
  {
    id: 'jieshi',
    hanzi: '解释',
    pinyin: 'jiě shì',
    kind: 'word',
    meaning: { es: 'explicar', en: 'to explain' },
    note: {
      es: '解 es «desatar» y 释, «soltar»: piensa en deshacer el nudo de un asunto. 你解释一下 = explícamelo.',
      en: '解 means "untie" and 释 "release": think of undoing the knot in a matter. 你解释一下 = explain it to me.',
    },
  },
  {
    id: 's-wo-keyi-jieshi',
    hanzi: '我可以解释！',
    pinyin: 'wǒ kě yǐ jiě shì',
    kind: 'sentence',
    tokens: ['我', '可以', '解释'],
    meaning: { es: '¡Puedo explicarlo!', en: 'I can explain!' },
  },
  // ── 557 万 ──
  {
    id: 'wan-tenthousand',
    hanzi: '万',
    pinyin: 'wàn',
    kind: 'word',
    meaning: { es: 'diez mil', en: 'ten thousand' },
    note: {
      es: 'El chino cuenta de diez mil en diez mil: 十万 = 100.000, 一百万 = un millón. Piensa en 万 como una «decena de millar».',
      en: 'Chinese counts in ten-thousands: 十万 = 100,000, 一百万 = one million. Think of 万 as a "myriad".',
    },
  },
  {
    id: 's-yi-wan-kuai-tai-gui-le',
    hanzi: '一万块？太贵了！',
    pinyin: 'yí wàn kuài tài guì le',
    kind: 'sentence',
    tokens: ['一', '万', '块', '太', '贵', '了'],
    meaning: { es: '¿Diez mil yuanes? ¡Es carísimo!', en: "Ten thousand yuan? That's way too expensive!" },
  },
  // ── 558 联系 ──
  {
    id: 'lianxi',
    hanzi: '联系',
    pinyin: 'lián xì',
    kind: 'word',
    meaning: { es: 'contactar; contacto', en: 'to contact; contact' },
    note: {
      es: 'Vale para llamar, escribir o mandar un WeChat: 我联系你 = ya te digo algo.',
      en: "Covers calling, texting or a WeChat message: 我联系你 = I'll be in touch.",
    },
  },
  {
    id: 's-wo-mingtian-lianxi-ni',
    hanzi: '我明天联系你。',
    pinyin: 'wǒ míng tiān lián xì nǐ',
    kind: 'sentence',
    tokens: ['我', '明天', '联系', '你'],
    meaning: { es: 'Mañana me pongo en contacto contigo.', en: "I'll get in touch tomorrow." },
  },
  // ── 559 派 ──
  {
    id: 'pai-send',
    hanzi: '派',
    pinyin: 'pài',
    kind: 'word',
    meaning: { es: 'mandar (a alguien)', en: 'to send (someone)' },
    note: {
      es: 'Para personas, no para cartas: 派人去 = mandar a alguien. Una carta se manda con 寄; un mensaje, con 发.',
      en: 'For people, not letters: 派人去 = send someone. A letter is sent with 寄, a message with 发.',
    },
  },
  {
    id: 's-gongsi-pai-wo-qu-zhongguo',
    hanzi: '公司派我去中国。',
    pinyin: 'gōng sī pài wǒ qù Zhōng guó',
    kind: 'sentence',
    tokens: ['公司', '派', '我', '去', '中国'],
    meaning: { es: 'La empresa me manda a China.', en: 'My company is sending me to China.' },
  },
  // ── 560 关 ──
  {
    id: 'guan-close',
    hanzi: '关',
    pinyin: 'guān',
    kind: 'word',
    meaning: { es: 'cerrar; apagar', en: 'to close; to turn off' },
    note: {
      es: 'Lo contrario de 开: 开门 / 关门 = abrir / cerrar la puerta; 开灯 / 关灯 = encender / apagar la luz.',
      en: 'The opposite of 开: 开门 / 关门 = open / close the door; 开灯 / 关灯 = lights on / off.',
    },
  },
  {
    id: 's-bie-guan-men',
    hanzi: '别关门！',
    pinyin: 'bié guān mén',
    kind: 'sentence',
    tokens: ['别', '关', '门'],
    meaning: { es: '¡No cierres la puerta!', en: "Don't close the door!" },
  },
  // ── 561 证明 ──
  {
    id: 'zhengming',
    hanzi: '证明',
    pinyin: 'zhèng míng',
    kind: 'word',
    meaning: { es: 'demostrar; prueba', en: 'to prove; proof' },
    note: {
      es: '证 (dar fe) + 明 (claro): dejarlo claro. 证明给我看 = demuéstramelo.',
      en: '证 (attest) + 明 (clear): make it clear. 证明给我看 = prove it to me.',
    },
  },
  {
    id: 's-ni-zenme-zhengming',
    hanzi: '你怎么证明？',
    pinyin: 'nǐ zěn me zhèng míng',
    kind: 'sentence',
    tokens: ['你', '怎么', '证明'],
    meaning: { es: '¿Y cómo lo demuestras?', en: 'How can you prove it?' },
  },
  // ── 562 句 ──
  {
    id: 'ju-sentence',
    hanzi: '句',
    pinyin: 'jù',
    kind: 'word',
    meaning: { es: '(clasificador) frases', en: '(measure word) sentences' },
    note: {
      es: 'Cuenta frases y cosas dichas: 一句话 = una frase. 句子 = oración.',
      en: 'Counts sentences and things said: 一句话 = one sentence. 句子 = a sentence.',
    },
  },
  {
    id: 's-wo-jiu-shuo-yi-ju',
    hanzi: '我就说一句。',
    pinyin: 'wǒ jiù shuō yí jù',
    kind: 'sentence',
    tokens: ['我', '就', '说', '一', '句'],
    meaning: { es: 'Déjame decir solo una cosa.', en: 'Let me say just one thing.' },
  },
  // ── 564 生命 ──
  {
    id: 'shengming',
    hanzi: '生命',
    pinyin: 'shēng mìng',
    kind: 'word',
    meaning: { es: 'vida (estar vivo)', en: 'life (being alive)' },
    note: {
      es: 'La vida que se tiene o se pierde. La vida de cada día es 生活: 我的生活 = mi día a día.',
      en: 'The life you have or lose. Day-to-day life is 生活: 我的生活 = my daily life.',
    },
  },
  {
    id: 's-shengming-zhiyou-yi-ci',
    hanzi: '生命只有一次。',
    pinyin: 'shēng mìng zhǐ yǒu yí cì',
    kind: 'sentence',
    tokens: ['生命', '只有', '一', '次'],
    meaning: { es: 'Solo se vive una vez.', en: 'You only live once.' },
  },
  // ── 565 有点 ──
  {
    id: 'youdian',
    hanzi: '有点',
    pinyin: 'yǒu diǎn',
    kind: 'word',
    meaning: { es: 'un poco (para lo malo)', en: 'a bit (for bad things)' },
    note: {
      es: 'Va delante: 有点贵 = algo caro. 一点 va detrás y pide más o menos: 便宜一点 = un poco más barato.',
      en: 'Goes before: 有点贵 = a bit pricey. 一点 goes after, asking for more or less: 便宜一点 = a bit cheaper.',
    },
  },
  {
    id: 's-wo-youdian-lei',
    hanzi: '我有点累。',
    pinyin: 'wǒ yǒu diǎn lèi',
    kind: 'sentence',
    tokens: ['我', '有点', '累'],
    meaning: { es: 'Estoy un poco cansado.', en: "I'm a bit tired." },
  },
  // ── 566 靠 ──
  {
    id: 'kao-lean',
    hanzi: '靠',
    pinyin: 'kào',
    kind: 'word',
    meaning: { es: 'apoyarse en; contar con', en: 'to lean on; to rely on' },
    note: {
      es: 'También es «junto a»: 靠窗 = junto a la ventana, muy útil en el avión o en el tren. Ojo: 靠！ a secas es una palabrota.',
      en: 'It also means "next to": 靠窗 = by the window, handy on planes and trains. Careful: 靠！ on its own is a swear word.',
    },
  },
  {
    id: 's-wo-zhineng-kao-ziji',
    hanzi: '我只能靠自己。',
    pinyin: 'wǒ zhǐ néng kào zì jǐ',
    kind: 'sentence',
    tokens: ['我', '只能', '靠', '自己'],
    meaning: { es: 'Solo puedo contar conmigo mismo.', en: 'I can only rely on myself.' },
  },
  // ── 567 解决 ──
  {
    id: 'jiejue',
    hanzi: '解决',
    pinyin: 'jiě jué',
    kind: 'word',
    meaning: { es: 'resolver, solucionar', en: 'to solve, to sort out' },
    note: {
      es: 'Va con los problemas: 解决问题 = resolver un problema. 怎么解决？ = ¿cómo lo arreglamos?',
      en: 'Goes with problems: 解决问题 = solve a problem. 怎么解决？ = how do we sort it out?',
    },
  },
  {
    id: 's-wenti-jiejue-le',
    hanzi: '问题解决了。',
    pinyin: 'wèn tí jiě jué le',
    kind: 'sentence',
    tokens: ['问题', '解决', '了'],
    meaning: { es: 'Problema resuelto.', en: 'Problem solved.' },
  },
  // ── 568 办公室 ──
  {
    id: 'bangongshi',
    hanzi: '办公室',
    pinyin: 'bàn gōng shì',
    kind: 'word',
    meaning: { es: 'oficina, despacho', en: 'office' },
    note: {
      es: '办 (gestionar) + 公 (lo público) + 室 (sala): la sala donde se despachan los asuntos.',
      en: '办 (handle) + 公 (public business) + 室 (room): the room where business gets done.',
    },
  },
  {
    id: 's-wo-zai-bangongshi',
    hanzi: '我在办公室。',
    pinyin: 'wǒ zài bàn gōng shì',
    kind: 'sentence',
    tokens: ['我', '在', '办公室'],
    meaning: { es: 'Estoy en la oficina.', en: "I'm at the office." },
  },
  // ── 569 难道 ──
  {
    id: 'nandao',
    hanzi: '难道',
    pinyin: 'nán dào',
    kind: 'word',
    meaning: { es: '¿acaso…?, ¿es que…?', en: 'you mean…?, surely not…?' },
    note: {
      es: 'Abre una pregunta que espera un «no» sorprendido: 难道你忘了？ = ¿es que se te ha olvidado?',
      en: 'Opens a question that expects a shocked "no": 难道你忘了？ = don\'t tell me you forgot?',
    },
  },
  {
    id: 's-nandao-ni-bu-zhidao',
    hanzi: '难道你不知道？',
    pinyin: 'nán dào nǐ bù zhī dao',
    kind: 'sentence',
    tokens: ['难道', '你', '不', '知道'],
    meaning: { es: '¿Es que no lo sabías?', en: "You mean you didn't know?" },
  },
  // ── 570 作为 ──
  {
    id: 'zuowei',
    hanzi: '作为',
    pinyin: 'zuò wéi',
    kind: 'word',
    meaning: { es: 'como (en calidad de)', en: 'as (in the role of)' },
    note: {
      es: '作为 + un papel, al principio de la frase: 作为老师… = como profesor… El 为 va en segundo tono.',
      en: '作为 + a role, at the start of a sentence: 作为老师… = as a teacher… The 为 is second tone.',
    },
  },
  {
    id: 's-zuowei-pengyou-wo-xiang-bang-ni',
    hanzi: '作为朋友，我想帮你。',
    pinyin: 'zuò wéi péng you wǒ xiǎng bāng nǐ',
    kind: 'sentence',
    tokens: ['作为', '朋友', '我', '想', '帮', '你'],
    meaning: { es: 'Como amigo, quiero ayudarte.', en: 'As a friend, I want to help you.' },
  },
  // ── 571 奇怪 ──
  {
    id: 'qiguai',
    hanzi: '奇怪',
    pinyin: 'qí guài',
    kind: 'word',
    meaning: { es: 'raro, extraño', en: 'strange, weird' },
    note: {
      es: '奇 (insólito) + 怪 (raro). 真奇怪 = ¡qué raro!',
      en: '奇 (unusual) + 怪 (odd). 真奇怪 = how weird!',
    },
  },
  {
    id: 's-qiguai-ta-zenme-hai-mei-lai',
    hanzi: '奇怪，他怎么还没来？',
    pinyin: 'qí guài tā zěn me hái méi lái',
    kind: 'sentence',
    tokens: ['奇怪', '他', '怎么', '还', '没', '来'],
    meaning: { es: 'Qué raro, ¿cómo es que aún no ha llegado?', en: "Weird, why isn't he here yet?" },
  },
  // ── 572 生 ──
  {
    id: 'sheng-born',
    hanzi: '生',
    pinyin: 'shēng',
    kind: 'word',
    meaning: { es: 'nacer; tener (un hijo)', en: 'to be born; to have (a baby)' },
    note: {
      es: 'Ya lo has visto en 生日: el día en que naciste. También es «crudo»: 生肉 = carne cruda.',
      en: 'You have seen it in 生日, the day you were born. It also means "raw": 生肉 = raw meat.',
    },
  },
  {
    id: 's-ni-shi-na-nian-sheng-de',
    hanzi: '你是哪年生的？',
    pinyin: 'nǐ shì nǎ nián shēng de',
    kind: 'sentence',
    tokens: ['你', '是', '哪', '年', '生', '的'],
    meaning: { es: '¿En qué año naciste?', en: 'What year were you born?' },
  },
  // ── 573 由 ──
  {
    id: 'you-up-to',
    hanzi: '由',
    pinyin: 'yóu',
    kind: 'word',
    meaning: { es: 'en manos de (alguien)', en: 'up to (someone)' },
    note: {
      es: 'Dice quién se encarga: 由你决定 = decides tú; 由我来 = déjamelo a mí.',
      en: "Says who is in charge: 由你决定 = it's your call; 由我来 = leave it to me.",
    },
  },
  {
    id: 's-you-ni-jueding',
    hanzi: '由你决定。',
    pinyin: 'yóu nǐ jué dìng',
    kind: 'sentence',
    tokens: ['由', '你', '决定'],
    meaning: { es: 'Tú decides.', en: "It's up to you." },
  },
  // ── 574 男 ──
  {
    id: 'nan-male',
    hanzi: '男',
    pinyin: 'nán',
    kind: 'word',
    meaning: { es: 'masculino, de hombres', en: "male, men's" },
    note: {
      es: 'Arriba 田 (campo), abajo 力 (fuerza): el que trabaja el campo. Lo verás en la puerta de los baños, junto a 女.',
      en: 'Field 田 on top, strength 力 below: the one who works the fields. You will see it on restroom doors, next to 女.',
    },
  },
  {
    id: 's-nan-cesuo-zai-nar',
    hanzi: '男厕所在哪儿？',
    pinyin: 'nán cè suǒ zài nǎ r',
    kind: 'sentence',
    tokens: ['男', '厕所', '在', '哪儿'],
    meaning: { es: '¿Dónde está el baño de hombres?', en: "Where's the men's room?" },
  },
  // ── 575 极了 ──
  {
    id: 'jile',
    hanzi: '极了',
    pinyin: 'jí le',
    kind: 'word',
    meaning: { es: 'muchísimo (tras un adjetivo)', en: 'extremely (after an adjective)' },
    note: {
      es: 'Va detrás: 好极了 = ¡estupendo!, 累极了 = muerto de cansancio. 极 es el extremo, el polo.',
      en: 'Goes after: 好极了 = excellent!, 累极了 = dead tired. 极 is the extreme, a pole.',
    },
  },
  {
    id: 's-zhege-cai-haochi-jile',
    hanzi: '这个菜好吃极了。',
    pinyin: 'zhè ge cài hǎo chī jí le',
    kind: 'sentence',
    tokens: ['这个', '菜', '好吃', '极了'],
    meaning: { es: 'Este plato está buenísimo.', en: 'This dish is absolutely delicious.' },
  },
  // ── 576 同意 ──
  {
    id: 'tongyi',
    hanzi: '同意',
    pinyin: 'tóng yì',
    kind: 'word',
    meaning: { es: 'estar de acuerdo', en: 'to agree' },
    note: {
      es: '同 (igual) + 意 (idea): tener la misma idea. 我同意 = estoy de acuerdo.',
      en: '同 (same) + 意 (idea): to share the same idea. 我同意 = I agree.',
    },
  },
  {
    id: 's-ni-tongyi-ma',
    hanzi: '你同意吗？',
    pinyin: 'nǐ tóng yì ma',
    kind: 'sentence',
    tokens: ['你', '同意', '吗'],
    meaning: { es: '¿Estás de acuerdo?', en: 'Do you agree?' },
  },
  // ── 578 游戏 ──
  {
    id: 'youxi',
    hanzi: '游戏',
    pinyin: 'yóu xì',
    kind: 'word',
    meaning: { es: 'juego', en: 'game' },
    note: {
      es: '游 (pasear) + 戏 (juego, teatro). Vale para el parchís y para los videojuegos: 玩游戏 = jugar.',
      en: '游 (roam) + 戏 (play, show). Covers board games and video games: 玩游戏 = to play games.',
    },
  },
  {
    id: 's-women-wan-ge-youxi-ba',
    hanzi: '我们玩个游戏吧。',
    pinyin: 'wǒ men wán ge yóu xì ba',
    kind: 'sentence',
    tokens: ['我们', '玩', '个', '游戏', '吧'],
    meaning: { es: 'Juguemos a algo.', en: "Let's play a game." },
  },
  // ── 579 帮忙 ──
  {
    id: 'bangmang',
    hanzi: '帮忙',
    pinyin: 'bāng máng',
    kind: 'word',
    meaning: { es: 'echar una mano', en: 'to lend a hand' },
    note: {
      es: 'Ojo: no lleva objeto detrás. Se dice 帮我 o 帮我个忙 (hazme un favor), nunca 帮忙我.',
      en: 'Careful: it takes no object after it. Say 帮我 or 帮我个忙 (do me a favor), never 帮忙我.',
    },
  },
  {
    id: 's-yao-wo-bangmang-ma',
    hanzi: '要我帮忙吗？',
    pinyin: 'yào wǒ bāng máng ma',
    kind: 'sentence',
    tokens: ['要', '我', '帮忙', '吗'],
    meaning: { es: '¿Te echo una mano?', en: 'Do you want me to help?' },
  },
  // ── 580 指 ──
  {
    id: 'zhi-point',
    hanzi: '指',
    pinyin: 'zhǐ',
    kind: 'word',
    meaning: { es: 'señalar; referirse a', en: 'to point at; to mean' },
    note: {
      es: 'Lleva 扌 (mano): señalar con el dedo. 手指 = dedo. 你指的是… = te refieres a…',
      en: 'It has 扌 (hand): pointing with a finger. 手指 = finger. 你指的是… = you mean…',
    },
  },
  {
    id: 's-ni-zhi-de-shi-shei',
    hanzi: '你指的是谁？',
    pinyin: 'nǐ zhǐ de shì shéi',
    kind: 'sentence',
    tokens: ['你', '指', '的', '是', '谁'],
    meaning: { es: '¿A quién te refieres?', en: 'Who do you mean?' },
  },
  // ── 581 危险 ──
  {
    id: 'weixian',
    hanzi: '危险',
    pinyin: 'wēi xiǎn',
    kind: 'word',
    meaning: { es: 'peligroso; peligro', en: 'dangerous; danger' },
    note: {
      es: 'Lo verás en carteles: 危险！ = ¡peligro! Lo contrario es 安全, seguro.',
      en: 'You will see it on signs: 危险！ = danger! The opposite is 安全, safe.',
    },
  },
  {
    id: 's-xiaoxin-weixian',
    hanzi: '小心，危险！',
    pinyin: 'xiǎo xīn wēi xiǎn',
    kind: 'sentence',
    tokens: ['小心', '危险'],
    meaning: { es: '¡Cuidado, es peligroso!', en: "Careful, it's dangerous!" },
  },
  // ── 582 讨厌 ──
  {
    id: 'taoyan',
    hanzi: '讨厌',
    pinyin: 'tǎo yàn',
    kind: 'word',
    meaning: { es: 'no soportar; ¡qué pesado!', en: "can't stand; so annoying!" },
    note: {
      es: 'Más suave que «odiar». Dicho entre risas, 讨厌！ es un «¡qué tonto eres!» casi cariñoso.',
      en: 'Milder than "hate". Said with a laugh, 讨厌！ is a teasing "oh, stop it!".',
    },
  },
  {
    id: 's-wo-taoyan-deng-ren',
    hanzi: '我讨厌等人。',
    pinyin: 'wǒ tǎo yàn děng rén',
    kind: 'sentence',
    tokens: ['我', '讨厌', '等', '人'],
    meaning: { es: 'No soporto esperar a la gente.', en: "I can't stand waiting for people." },
  },
  // ── 583 曾经 ──
  {
    id: 'cengjing',
    hanzi: '曾经',
    pinyin: 'céng jīng',
    kind: 'word',
    meaning: { es: 'en otro tiempo, alguna vez', en: 'once, at one time' },
    note: {
      es: 'Para algo que pasó alguna vez en el pasado. Suele ir con 过: 我曾经去过 = una vez estuve allí.',
      en: 'For something that happened at some point in the past. Often with 过: 我曾经去过 = I went there once.',
    },
  },
  {
    id: 's-wo-cengjing-zhu-zai-zhongguo',
    hanzi: '我曾经住在中国。',
    pinyin: 'wǒ céng jīng zhù zài Zhōng guó',
    kind: 'sentence',
    tokens: ['我', '曾经', '住', '在', '中国'],
    meaning: { es: 'Hubo un tiempo en que viví en China.', en: 'I once lived in China.' },
  },
  // ── 584 眼睛 ──
  {
    id: 'yanjing',
    hanzi: '眼睛',
    pinyin: 'yǎn jing',
    kind: 'word',
    meaning: { es: 'ojo, ojos', en: 'eye, eyes' },
    note: {
      es: 'A la izquierda de 眼 y de 睛 está 目, el ojo antiguo. El 睛 va átono: yǎn jing.',
      en: 'On the left of both 眼 and 睛 is 目, the old character for eye. 睛 is light: yǎn jing.',
    },
  },
  {
    id: 's-ta-de-yanjing-hen-piaoliang',
    hanzi: '她的眼睛很漂亮。',
    pinyin: 'tā de yǎn jing hěn piào liang',
    kind: 'sentence',
    tokens: ['她', '的', '眼睛', '很', '漂亮'],
    meaning: { es: 'Tiene unos ojos preciosos.', en: 'She has beautiful eyes.' },
  },
  // ── 585 外面 ──
  {
    id: 'waimian',
    hanzi: '外面',
    pinyin: 'wài miàn',
    kind: 'word',
    meaning: { es: 'fuera', en: 'outside' },
    note: {
      es: '外 (fuera) + 面 (lado). Su pareja es 里面, dentro.',
      en: '外 (out) + 面 (side). Its partner is 里面, inside.',
    },
  },
  {
    id: 's-waimian-hen-leng',
    hanzi: '外面很冷。',
    pinyin: 'wài miàn hěn lěng',
    kind: 'sentence',
    tokens: ['外面', '很', '冷'],
    meaning: { es: 'Fuera hace mucho frío.', en: "It's cold outside." },
  },
  // ── 587 国家 ──
  {
    id: 'guojia',
    hanzi: '国家',
    pinyin: 'guó jiā',
    kind: 'word',
    meaning: { es: 'país', en: 'country' },
    note: {
      es: '国 (país) + 家 (casa, familia): piensa en el país como una gran familia. Ya conoces 国 de 中国 y 美国.',
      en: '国 (country) + 家 (home, family): think of the country as one big family. You know 国 from 中国 and 美国.',
    },
  },
  {
    id: 's-ni-quguo-ji-ge-guojia',
    hanzi: '你去过几个国家？',
    pinyin: 'nǐ qù guo jǐ ge guó jiā',
    kind: 'sentence',
    tokens: ['你', '去', '过', '几', '个', '国家'],
    meaning: { es: '¿En cuántos países has estado?', en: 'How many countries have you been to?' },
  },
  // ── 588 看上去 ──
  {
    id: 'kanshangqu',
    hanzi: '看上去',
    pinyin: 'kàn shang qu',
    kind: 'word',
    meaning: { es: 'tener pinta de', en: 'to look (+ adjective)' },
    note: {
      es: 'Para lo que se ve por fuera: 看上去很贵 = tiene pinta de caro. 上去 va átono: kàn shang qu.',
      en: 'For how things look: 看上去很贵 = it looks expensive. 上去 is light: kàn shang qu.',
    },
  },
  {
    id: 's-ni-kanshangqu-hen-lei',
    hanzi: '你看上去很累。',
    pinyin: 'nǐ kàn shang qu hěn lèi',
    kind: 'sentence',
    tokens: ['你', '看上去', '很', '累'],
    meaning: { es: 'Tienes cara de cansado.', en: 'You look tired.' },
  },
  // ── 589 总统 ──
  {
    id: 'zongtong',
    hanzi: '总统',
    pinyin: 'zǒng tǒng',
    kind: 'word',
    meaning: { es: 'presidente (de un país)', en: 'president (of a country)' },
    note: {
      es: '总 (todo) + 统 (gobernar). El jefe del Estado chino lleva otro título: 主席.',
      en: '总 (all) + 统 (govern). The Chinese head of state has a different title: 主席.',
    },
  },
  {
    id: 's-ta-xiang-dang-zongtong',
    hanzi: '他想当总统。',
    pinyin: 'tā xiǎng dāng zǒng tǒng',
    kind: 'sentence',
    tokens: ['他', '想', '当', '总统'],
    meaning: { es: 'Quiere ser presidente.', en: 'He wants to be president.' },
  },
  // ── 590 间 ──
  {
    id: 'jian-room',
    hanzi: '间',
    pinyin: 'jiān',
    kind: 'word',
    meaning: { es: '(clasificador) habitaciones', en: '(measure word) rooms' },
    note: {
      es: 'Cuenta cuartos: 一间房 = una habitación. Está en 时间 (tiempo) y 房间 (cuarto): el hueco entre dos cosas.',
      en: 'Counts rooms: 一间房 = a room. It is in 时间 (time) and 房间 (room): the gap between two things.',
    },
  },
  {
    id: 's-wo-yao-yi-jian-fang',
    hanzi: '我要一间房。',
    pinyin: 'wǒ yào yì jiān fáng',
    kind: 'sentence',
    tokens: ['我', '要', '一', '间', '房'],
    meaning: { es: 'Quería una habitación.', en: "I'd like a room." },
  },
  // ── 591 伤害 ──
  {
    id: 'shanghai-harm',
    hanzi: '伤害',
    pinyin: 'shāng hài',
    kind: 'word',
    meaning: { es: 'hacer daño', en: 'to hurt, to harm' },
    note: {
      es: 'Para el cuerpo y para los sentimientos: 你伤害了我 = me has hecho daño.',
      en: 'For body and feelings alike: 你伤害了我 = you hurt me.',
    },
  },
  {
    id: 's-wo-bu-xiang-shanghai-ni',
    hanzi: '我不想伤害你。',
    pinyin: 'wǒ bù xiǎng shāng hài nǐ',
    kind: 'sentence',
    tokens: ['我', '不', '想', '伤害', '你'],
    meaning: { es: 'No quiero hacerte daño.', en: "I don't want to hurt you." },
  },
  // ── 592 控制 ──
  {
    id: 'kongzhi',
    hanzi: '控制',
    pinyin: 'kòng zhì',
    kind: 'word',
    meaning: { es: 'controlar', en: 'to control' },
    note: {
      es: '控 lleva 扌 (mano): piensa en sujetar algo con la mano. 控制不了 = no poder controlar.',
      en: "控 has 扌 (hand): think of holding something in check. 控制不了 = can't control.",
    },
  },
  {
    id: 's-ni-kongzhi-yixia-ziji',
    hanzi: '你控制一下自己！',
    pinyin: 'nǐ kòng zhì yí xià zì jǐ',
    kind: 'sentence',
    tokens: ['你', '控制', '一下', '自己'],
    meaning: { es: '¡Contrólate un poco!', en: 'Get a grip on yourself!' },
  },
  // ── 593 最近 ──
  {
    id: 'zuijin',
    hanzi: '最近',
    pinyin: 'zuì jìn',
    kind: 'word',
    meaning: { es: 'últimamente', en: 'lately, recently' },
    note: {
      es: '最 (el más) + 近 (cerca): lo más cercano en el tiempo. 最近怎么样？ = ¿qué tal últimamente?',
      en: '最 (most) + 近 (near): the nearest in time. 最近怎么样？ = how have you been lately?',
    },
  },
  {
    id: 's-ni-zuijin-mang-ma',
    hanzi: '你最近忙吗？',
    pinyin: 'nǐ zuì jìn máng ma',
    kind: 'sentence',
    tokens: ['你', '最近', '忙', '吗'],
    meaning: { es: '¿Estás liado últimamente?', en: 'Have you been busy lately?' },
  },
  // ── 594 声音 ──
  {
    id: 'shengyin',
    hanzi: '声音',
    pinyin: 'shēng yīn',
    kind: 'word',
    meaning: { es: 'sonido; voz', en: 'sound; voice' },
    note: {
      es: 'Cualquier cosa que suene: una voz, un ruido, la música. 我听到一个声音 = he oído algo.',
      en: 'Anything you can hear: a voice, a noise, music. 我听到一个声音 = I heard something.',
    },
  },
  {
    id: 's-shengyin-tai-da-le',
    hanzi: '声音太大了。',
    pinyin: 'shēng yīn tài dà le',
    kind: 'sentence',
    tokens: ['声音', '太', '大', '了'],
    meaning: { es: 'Está demasiado alto.', en: "It's too loud." },
  },
  // ── 595 糟 ──
  {
    id: 'zao-ohno',
    hanzi: '糟',
    pinyin: 'zāo',
    kind: 'word',
    meaning: { es: '¡ay, no! (糟了)', en: 'oh no! (糟了)' },
    note: {
      es: 'Casi siempre en 糟了！, cuando te das cuenta de que algo ha salido mal. Más largo: 糟糕.',
      en: 'Mostly in 糟了！, when you realize something has gone wrong. Longer form: 糟糕.',
    },
  },
  {
    id: 's-zao-le-wo-wang-le',
    hanzi: '糟了，我忘了！',
    pinyin: 'zāo le wǒ wàng le',
    kind: 'sentence',
    tokens: ['糟', '了', '我', '忘', '了'],
    meaning: { es: '¡Ay, no! ¡Se me ha olvidado!', en: 'Oh no, I forgot!' },
  },
  // ── 596 快乐 ──
  {
    id: 'kuaile',
    hanzi: '快乐',
    pinyin: 'kuài lè',
    kind: 'word',
    meaning: { es: 'feliz (en felicitaciones)', en: 'happy (in greetings)' },
    note: {
      es: 'Para desear: 生日快乐 = feliz cumpleaños, 新年快乐 = feliz año nuevo. Para «estoy contento» se dice 高兴.',
      en: 'For wishes: 生日快乐 = happy birthday, 新年快乐 = happy new year. For "I\'m glad", say 高兴.',
    },
  },
  {
    id: 's-shengri-kuaile',
    hanzi: '生日快乐！',
    pinyin: 'shēng rì kuài lè',
    kind: 'sentence',
    tokens: ['生日', '快乐'],
    meaning: { es: '¡Feliz cumpleaños!', en: 'Happy birthday!' },
  },
  // ── 597 偷 ──
  {
    id: 'tou-steal',
    hanzi: '偷',
    pinyin: 'tōu',
    kind: 'word',
    meaning: { es: 'robar (a escondidas)', en: 'to steal' },
    note: {
      es: 'Lleva 亻 (persona): piensa en alguien que se lleva algo sin que lo veas. 小偷 = ladrón, carterista.',
      en: 'It has 亻 (person): think of someone taking things unseen. 小偷 = thief, pickpocket.',
    },
  },
  {
    id: 's-shei-tou-le-wo-de-che',
    hanzi: '谁偷了我的车？',
    pinyin: 'shéi tōu le wǒ de chē',
    kind: 'sentence',
    tokens: ['谁', '偷', '了', '我', '的', '车'],
    meaning: { es: '¿Quién me ha robado el coche?', en: 'Who stole my car?' },
  },
  // ── 598 首 ──
  {
    id: 'shou-song',
    hanzi: '首',
    pinyin: 'shǒu',
    kind: 'word',
    meaning: { es: '(clasificador) canciones', en: '(measure word) songs' },
    note: {
      es: 'Cuenta canciones y poemas: 一首歌. Su sentido original es «cabeza»: 首都 = capital.',
      en: 'Counts songs and poems: 一首歌. Its original meaning is "head": 首都 = capital city.',
    },
  },
  {
    id: 's-wo-hen-xihuan-zhe-shou-ge',
    hanzi: '我很喜欢这首歌。',
    pinyin: 'wǒ hěn xǐ huan zhè shǒu gē',
    kind: 'sentence',
    tokens: ['我', '很', '喜欢', '这', '首', '歌'],
    meaning: { es: 'Me gusta mucho esta canción.', en: 'I really like this song.' },
  },
  // ── 599 可爱 ──
  {
    id: 'keai',
    hanzi: '可爱',
    pinyin: 'kě ài',
    kind: 'word',
    meaning: { es: 'mono, adorable', en: 'cute' },
    note: {
      es: '可 (digno de) + 爱 (amor): «digno de amor». Vale para niños, mascotas y cosas.',
      en: '可 (worth) + 爱 (love): "worth loving". Use it for kids, pets and things.',
    },
  },
  {
    id: 's-ni-nuer-hao-keai',
    hanzi: '你女儿好可爱！',
    pinyin: 'nǐ nǚ ér hǎo kě ài',
    kind: 'sentence',
    tokens: ['你', '女儿', '好', '可爱'],
    meaning: { es: '¡Qué mona es tu hija!', en: 'Your daughter is so cute!' },
  },
  // ── 604 醒 ──
  {
    id: 'xing-wake',
    hanzi: '醒',
    pinyin: 'xǐng',
    kind: 'word',
    meaning: { es: 'despertarse', en: 'to wake up' },
    note: {
      es: 'Lleva 酉 (vasija de vino): al principio era «despejarse de la borrachera». Hoy, 醒了 = ya está despierto.',
      en: 'It has 酉 (wine jar): it first meant "to sober up". Today 醒了 = awake.',
    },
  },
  {
    id: 's-ni-xing-le',
    hanzi: '你醒了？',
    pinyin: 'nǐ xǐng le',
    kind: 'sentence',
    tokens: ['你', '醒', '了'],
    meaning: { es: '¿Ya estás despierto?', en: "Oh, you're awake?" },
  },
  // ── 606 完成 ──
  {
    id: 'wancheng',
    hanzi: '完成',
    pinyin: 'wán chéng',
    kind: 'word',
    meaning: { es: 'completar, llevar a cabo', en: 'to complete, to accomplish' },
    note: {
      es: 'Más que acabar (完): es sacar adelante lo que te tocaba. 完成任务 = cumplir la misión.',
      en: 'More than just finishing (完): getting the job done. 完成任务 = complete the mission.',
    },
  },
  {
    id: 's-wo-zhongyu-wancheng-le',
    hanzi: '我终于完成了！',
    pinyin: 'wǒ zhōng yú wán chéng le',
    kind: 'sentence',
    tokens: ['我', '终于', '完成', '了'],
    meaning: { es: '¡Por fin lo he terminado!', en: "I've finally finished it!" },
  },
  // ── 607 部 ──
  {
    id: 'bu-measure',
    hanzi: '部',
    pinyin: 'bù',
    kind: 'word',
    meaning: { es: '(clasificador) películas, móviles', en: '(measure word) movies, phones' },
    note: {
      es: 'Cuenta películas, series y aparatos: 一部电影, 一部手机.',
      en: 'Counts movies, series and devices: 一部电影, 一部手机.',
    },
  },
  {
    id: 's-zhe-bu-dianying-hen-haokan',
    hanzi: '这部电影很好看。',
    pinyin: 'zhè bù diàn yǐng hěn hǎo kàn',
    kind: 'sentence',
    tokens: ['这', '部', '电影', '很', '好看'],
    meaning: { es: 'Esta película está muy bien.', en: 'This movie is really good.' },
  },
  // ── 608 昨晚 ──
  {
    id: 'zuowan',
    hanzi: '昨晚',
    pinyin: 'zuó wǎn',
    kind: 'word',
    meaning: { es: 'anoche', en: 'last night' },
    note: {
      es: '昨 (ayer) + 晚 (noche). Igual que 今晚 (esta noche) y 昨天 (ayer).',
      en: '昨 (yesterday) + 晚 (evening). Like 今晚 (tonight) and 昨天 (yesterday).',
    },
  },
  {
    id: 's-zuowan-ni-qu-nar-le',
    hanzi: '昨晚你去哪儿了？',
    pinyin: 'zuó wǎn nǐ qù nǎ r le',
    kind: 'sentence',
    tokens: ['昨晚', '你', '去', '哪儿', '了'],
    meaning: { es: '¿Adónde fuiste anoche?', en: 'Where did you go last night?' },
  },
  // ── 610 医院 ──
  {
    id: 'yiyuan',
    hanzi: '医院',
    pinyin: 'yī yuàn',
    kind: 'word',
    meaning: { es: 'hospital', en: 'hospital' },
    note: {
      es: '医 (medicina) + 院 (patio, centro). Ya conoces 医 de 医生, médico.',
      en: '医 (medicine) + 院 (courtyard, institution). You know 医 from 医生, doctor.',
    },
  },
  {
    id: 's-yiyuan-zai-nar',
    hanzi: '医院在哪儿？',
    pinyin: 'yī yuàn zài nǎ r',
    kind: 'sentence',
    tokens: ['医院', '在', '哪儿'],
    meaning: { es: '¿Dónde está el hospital?', en: "Where's the hospital?" },
  },
  // ── 611 不行 ──
  {
    id: 'buxing',
    hanzi: '不行',
    pinyin: 'bù xíng',
    kind: 'word',
    meaning: { es: 'no puede ser, no vale', en: "no way, that won't do" },
    note: {
      es: 'Lo contrario de 行 (vale). También es «estar fatal»: 我不行了 = no puedo más.',
      en: 'The opposite of 行 (OK). It also means "done for": 我不行了 = I can\'t go on.',
    },
  },
  {
    id: 's-zheyang-buxing',
    hanzi: '这样不行。',
    pinyin: 'zhè yàng bù xíng',
    kind: 'sentence',
    tokens: ['这样', '不行'],
    meaning: { es: 'Así no vale.', en: "That won't do." },
  },
  // ── 613 而已 ──
  {
    id: 'eryi',
    hanzi: '而已',
    pinyin: 'ér yǐ',
    kind: 'word',
    meaning: { es: '(al final) y ya está', en: "(at the end) that's all" },
    note: {
      es: 'Va al final y le quita importancia a lo dicho: 只是…而已 = solo…, nada más.',
      en: "Goes at the end and plays things down: 只是…而已 = just…, that's all.",
    },
  },
  {
    id: 's-wo-zhishi-wenwen-eryi',
    hanzi: '我只是问问而已。',
    pinyin: 'wǒ zhǐ shì wèn wen ér yǐ',
    kind: 'sentence',
    tokens: ['我', '只是', '问问', '而已'],
    meaning: { es: 'Solo preguntaba, nada más.', en: "I was only asking, that's all." },
  },
  // ── 614 上面 ──
  {
    id: 'shangmian',
    hanzi: '上面',
    pinyin: 'shàng miàn',
    kind: 'word',
    meaning: { es: 'encima (de)', en: 'on top (of)' },
    note: {
      es: '上 + 面 (lado). Detrás de un nombre: 桌子上面 = encima de la mesa. Al hablar se acorta: 桌子上.',
      en: '上 + 面 (side). After a noun: 桌子上面 = on the table. In speech it is often cut to 桌子上.',
    },
  },
  {
    id: 's-shu-zai-zhuozi-shangmian',
    hanzi: '书在桌子上面。',
    pinyin: 'shū zài zhuō zi shàng miàn',
    kind: 'sentence',
    tokens: ['书', '在', '桌子', '上面'],
    meaning: { es: 'El libro está encima de la mesa.', en: 'The book is on the table.' },
  },
  // ── 615 样子 ──
  {
    id: 'yangzi',
    hanzi: '样子',
    pinyin: 'yàng zi',
    kind: 'word',
    meaning: { es: 'aspecto, pinta', en: 'look, appearance' },
    note: {
      es: '样 = forma, modelo. 他的样子 = su aspecto; 看样子… = por lo que parece…',
      en: '样 = shape, pattern. 他的样子 = how he looks; 看样子… = by the looks of it…',
    },
  },
  {
    id: 's-wo-xihuan-ni-xiao-de-yangzi',
    hanzi: '我喜欢你笑的样子。',
    pinyin: 'wǒ xǐ huan nǐ xiào de yàng zi',
    kind: 'sentence',
    tokens: ['我', '喜欢', '你', '笑', '的', '样子'],
    meaning: { es: 'Me gusta cómo sonríes.', en: 'I like the way you smile.' },
  },
  // ── 616 少 ──
  {
    id: 'shao-few',
    hanzi: '少',
    pinyin: 'shǎo',
    kind: 'word',
    meaning: { es: 'poco, pocos', en: 'few, little' },
    note: {
      es: 'Lo contrario de 多. Juntos, 多少 = «¿cuánto?»: literalmente «mucho-poco».',
      en: 'The opposite of 多. Together, 多少 = "how much?": literally "much-little".',
    },
  },
  {
    id: 's-jintian-ren-hen-shao',
    hanzi: '今天人很少。',
    pinyin: 'jīn tiān rén hěn shǎo',
    kind: 'sentence',
    tokens: ['今天', '人', '很', '少'],
    meaning: { es: 'Hoy hay poca gente.', en: "There aren't many people today." },
  },
  // ── 617 有趣 ──
  {
    id: 'youqu',
    hanzi: '有趣',
    pinyin: 'yǒu qù',
    kind: 'word',
    meaning: { es: 'interesante, curioso', en: 'interesting, amusing' },
    note: {
      es: '有 (tener) + 趣 (gracia): «que tiene gracia». Al hablar se oye más 有意思.',
      en: '有 (have) + 趣 (fun): "having some fun in it". In everyday speech 有意思 is more common.',
    },
  },
  {
    id: 's-zhe-ben-shu-hen-youqu',
    hanzi: '这本书很有趣。',
    pinyin: 'zhè běn shū hěn yǒu qù',
    kind: 'sentence',
    tokens: ['这', '本', '书', '很', '有趣'],
    meaning: { es: 'Este libro es muy interesante.', en: 'This book is really interesting.' },
  },
  // ── 618 提 ──
  {
    id: 'ti-mention',
    hanzi: '提',
    pinyin: 'tí',
    kind: 'word',
    meaning: { es: 'mencionar; levantar', en: 'to mention; to lift' },
    note: {
      es: 'Lleva 扌 (mano): llevar algo colgando de la mano, como una bolsa. De ahí, «sacar un tema».',
      en: 'It has 扌 (hand): carrying something by the handle, like a bag. Hence "to bring up a topic".',
    },
  },
  {
    id: 's-ni-bie-zai-ti-le',
    hanzi: '你别再提了。',
    pinyin: 'nǐ bié zài tí le',
    kind: 'sentence',
    tokens: ['你', '别', '再', '提', '了'],
    meaning: { es: 'No vuelvas a sacar el tema.', en: "Don't bring it up again." },
  },
  // ── 619 没关系 (course word `meiguanxi`) ──
  {
    id: 's-meiguanxi-wo-deng-ni',
    hanzi: '没关系，我等你。',
    pinyin: 'méi guān xi wǒ děng nǐ',
    kind: 'sentence',
    tokens: ['没关系', '我', '等', '你'],
    meaning: { es: 'No pasa nada, te espero.', en: "It's fine, I'll wait for you." },
  },
  // ── 622 真的 ──
  {
    id: 'zhende',
    hanzi: '真的',
    pinyin: 'zhēn de',
    kind: 'word',
    meaning: { es: '¿en serio?; de verdad', en: 'really?; for real' },
    note: {
      es: '真 (verdad) + 的. 真的吗？ = ¿en serio? Solo, 真的！ = ¡que sí, de verdad!',
      en: "真 (true) + 的. 真的吗？ = really? On its own, 真的！ = it's true, honestly!",
    },
  },
  {
    id: 's-zhende-ma',
    hanzi: '真的吗？',
    pinyin: 'zhēn de ma',
    kind: 'sentence',
    tokens: ['真的', '吗'],
    meaning: { es: '¿En serio?', en: 'Really?' },
  },
  // ── 623 部分 ──
  {
    id: 'bufen',
    hanzi: '部分',
    pinyin: 'bù fen',
    kind: 'word',
    meaning: { es: 'parte', en: 'part' },
    note: {
      es: '部 (sección) + 分 (dividir). 一部分 = una parte; 大部分 = la mayor parte.',
      en: '部 (section) + 分 (divide). 一部分 = a part; 大部分 = most of it.',
    },
  },
  {
    id: 's-zhe-bufen-wo-bu-dong',
    hanzi: '这部分我不懂。',
    pinyin: 'zhè bù fen wǒ bù dǒng',
    kind: 'sentence',
    tokens: ['这', '部分', '我', '不', '懂'],
    meaning: { es: 'Esta parte no la entiendo.', en: "I don't get this part." },
  },
  // ── 624 要求 ──
  {
    id: 'yaoqiu',
    hanzi: '要求',
    pinyin: 'yāo qiú',
    kind: 'word',
    meaning: { es: 'exigir; requisito', en: 'to demand; requirement' },
    note: {
      es: 'Ojo: aquí 要 se lee yāo, en primer tono, no yào.',
      en: 'Note: 要 is read yāo here, first tone, not yào.',
    },
  },
  {
    id: 's-ni-de-yaoqiu-tai-gao-le',
    hanzi: '你的要求太高了。',
    pinyin: 'nǐ de yāo qiú tài gāo le',
    kind: 'sentence',
    tokens: ['你', '的', '要求', '太', '高', '了'],
    meaning: { es: 'Pides demasiado.', en: "You're asking too much." },
  },
  // ── 625 糟糕 ──
  {
    id: 'zaogao',
    hanzi: '糟糕',
    pinyin: 'zāo gāo',
    kind: 'word',
    meaning: { es: 'fatal, desastroso', en: 'terrible, awful' },
    note: {
      es: 'Para lo que sale mal: 太糟糕了 = ¡qué desastre! Solo, 糟糕！ es como 糟了: ¡ay, no!',
      en: 'For things that go wrong: 太糟糕了 = what a disaster! On its own, 糟糕！ is like 糟了: oh no!',
    },
  },
  {
    id: 's-jintian-zhen-zaogao',
    hanzi: '今天真糟糕。',
    pinyin: 'jīn tiān zhēn zāo gāo',
    kind: 'sentence',
    tokens: ['今天', '真', '糟糕'],
    meaning: { es: 'Hoy ha sido un día horrible.', en: "Today's been awful." },
  },
  // ── 626 除了 ──
  {
    id: 'chule',
    hanzi: '除了',
    pinyin: 'chú le',
    kind: 'word',
    meaning: { es: 'aparte de, excepto', en: 'except, apart from' },
    note: {
      es: 'Con 都 es «excepto»: 除了我都去了. Con 还 o 也 es «además de»: 除了中文，我还学… = además de chino, estudio…',
      en: 'With 都 it means "except": 除了我都去了. With 还 or 也 it means "besides": 除了中文，我还学… = besides Chinese, I also study…',
    },
  },
  {
    id: 's-chule-wo-dajia-dou-qu-le',
    hanzi: '除了我，大家都去了。',
    pinyin: 'chú le wǒ dà jiā dōu qù le',
    kind: 'sentence',
    tokens: ['除了', '我', '大家', '都', '去', '了'],
    meaning: { es: 'Fueron todos menos yo.', en: 'Everyone went except me.' },
  },
  // ── 627 容易 ──
  {
    id: 'rongyi',
    hanzi: '容易',
    pinyin: 'róng yì',
    kind: 'word',
    meaning: { es: 'fácil', en: 'easy' },
    note: {
      es: '不容易 = no es fácil, y también un elogio: «tiene mérito».',
      en: '不容易 = it isn\'t easy, and also praise: "that took some doing".',
    },
  },
  {
    id: 's-zhege-hen-rongyi',
    hanzi: '这个很容易。',
    pinyin: 'zhè ge hěn róng yì',
    kind: 'sentence',
    tokens: ['这个', '很', '容易'],
    meaning: { es: 'Esto es muy fácil.', en: 'This is really easy.' },
  },
  // ── 628 保持 ──
  {
    id: 'baochi',
    hanzi: '保持',
    pinyin: 'bǎo chí',
    kind: 'word',
    meaning: { es: 'mantener', en: 'to keep, to maintain' },
    note: {
      es: 'Mantener algo como está: 保持安静 = guardar silencio.',
      en: 'Keep something as it is: 保持安静 = keep quiet.',
    },
  },
  {
    id: 's-baochi-lianxi',
    hanzi: '保持联系！',
    pinyin: 'bǎo chí lián xì',
    kind: 'sentence',
    tokens: ['保持', '联系'],
    meaning: { es: '¡Seguimos en contacto!', en: "Let's keep in touch!" },
  },
  // ── 629 虽然 ──
  {
    id: 'suiran',
    hanzi: '虽然',
    pinyin: 'suī rán',
    kind: 'word',
    meaning: { es: 'aunque', en: 'although' },
    note: {
      es: 'En chino van en pareja: 虽然…但是… En español sobra el «pero»: aunque es caro, está buenísimo.',
      en: 'In Chinese they come as a pair: 虽然…但是… In English you drop the "but": although it\'s pricey, it\'s great.',
    },
  },
  {
    id: 's-suiran-hen-gui-danshi-hen-haochi',
    hanzi: '虽然很贵，但是很好吃。',
    pinyin: 'suī rán hěn guì dàn shì hěn hǎo chī',
    kind: 'sentence',
    tokens: ['虽然', '很', '贵', '但是', '很', '好吃'],
    meaning: { es: 'Aunque es caro, está buenísimo.', en: "Although it's pricey, it's delicious." },
  },
  // ── 630 办 ──
  {
    id: 'ban-handle',
    hanzi: '办',
    pinyin: 'bàn',
    kind: 'word',
    meaning: { es: 'encargarse de; tramitar', en: 'to handle, to take care of' },
    note: {
      es: 'Para gestiones y papeleo: 办签证 = tramitar el visado. 怎么办？ = ¿y ahora qué hacemos?',
      en: 'For errands and paperwork: 办签证 = get a visa. 怎么办？ = what do we do now?',
    },
  },
  {
    id: 's-zhe-jian-shi-wo-lai-ban',
    hanzi: '这件事我来办。',
    pinyin: 'zhè jiàn shì wǒ lái bàn',
    kind: 'sentence',
    tokens: ['这', '件', '事', '我', '来', '办'],
    meaning: { es: 'De esto me encargo yo.', en: "I'll take care of this." },
  },
  // ── 631 教 ──
  {
    id: 'jiao-teach',
    hanzi: '教',
    pinyin: 'jiāo',
    kind: 'word',
    meaning: { es: 'enseñar', en: 'to teach' },
    note: {
      es: '教我 = enséñame. En 教室 (aula) y 教授 (profesor de universidad) se lee jiào.',
      en: '教我 = teach me. In 教室 (classroom) and 教授 (professor) it is read jiào.',
    },
    say: '交',
  },
  {
    id: 's-ni-neng-jiao-wo-ma',
    hanzi: '你能教我吗？',
    pinyin: 'nǐ néng jiāo wǒ ma',
    kind: 'sentence',
    tokens: ['你', '能', '教', '我', '吗'],
    meaning: { es: '¿Me puedes enseñar?', en: 'Can you teach me?' },
  },
  // ── 632 想到 ──
  {
    id: 'xiangdao',
    hanzi: '想到',
    pinyin: 'xiǎng dào',
    kind: 'word',
    meaning: { es: 'ocurrírsele; pensar en', en: 'to think of' },
    note: {
      es: '想 (pensar) + 到 (llegar): que el pensamiento llegue. 没想到！ = ¡quién lo iba a decir!',
      en: '想 (think) + 到 (reach): the thought gets there. 没想到！ = who would have thought!',
    },
  },
  {
    id: 's-wo-mei-xiangdao',
    hanzi: '我没想到。',
    pinyin: 'wǒ méi xiǎng dào',
    kind: 'sentence',
    tokens: ['我', '没', '想到'],
    meaning: { es: 'No me lo esperaba.', en: "I didn't see that coming." },
  },
  // ── 633 理解 ──
  {
    id: 'lijie',
    hanzi: '理解',
    pinyin: 'lǐ jiě',
    kind: 'word',
    meaning: { es: 'comprender (a alguien)', en: 'to understand (someone)' },
    note: {
      es: 'Más que entender las palabras (懂): ponerse en el lugar del otro.',
      en: 'More than getting the words (懂): seeing it from the other side.',
    },
  },
  {
    id: 's-wo-lijie-ni',
    hanzi: '我理解你。',
    pinyin: 'wǒ lǐ jiě nǐ',
    kind: 'sentence',
    tokens: ['我', '理解', '你'],
    meaning: { es: 'Te comprendo.', en: 'I understand how you feel.' },
  },
  // ── 635 加 ──
  {
    id: 'jia-add',
    hanzi: '加',
    pinyin: 'jiā',
    kind: 'word',
    meaning: { es: 'añadir, sumar', en: 'to add' },
    note: {
      es: '一加一 = uno más uno. 加油！ = ¡ánimo!, literalmente «echa gasolina».',
      en: '一加一 = one plus one. 加油！ = go for it!, literally "add fuel".',
    },
  },
  {
    id: 's-wo-xiang-jia-ni-weixin',
    hanzi: '我想加你微信。',
    pinyin: 'wǒ xiǎng jiā nǐ Wēi xìn',
    kind: 'sentence',
    tokens: ['我', '想', '加', '你', '微信'],
    meaning: { es: '¿Te puedo añadir en WeChat?', en: 'Can I add you on WeChat?' },
  },
  // ── 636 脸 ──
  {
    id: 'lian-face',
    hanzi: '脸',
    pinyin: 'liǎn',
    kind: 'word',
    meaning: { es: 'cara', en: 'face' },
    note: {
      es: 'Lleva 月, que aquí es la carne (肉), como en muchas partes del cuerpo. 丢脸 = quedar en ridículo, «perder la cara».',
      en: 'It has 月, which here stands for flesh (肉), as in many body parts. 丢脸 = to lose face.',
    },
  },
  {
    id: 's-ni-de-lian-zenme-hong-le',
    hanzi: '你的脸怎么红了？',
    pinyin: 'nǐ de liǎn zěn me hóng le',
    kind: 'sentence',
    tokens: ['你', '的', '脸', '怎么', '红', '了'],
    meaning: { es: '¿Por qué tienes la cara roja?', en: 'Why is your face red?' },
  },
  // ── 637 简单 ──
  {
    id: 'jiandan',
    hanzi: '简单',
    pinyin: 'jiǎn dān',
    kind: 'word',
    meaning: { es: 'sencillo, simple', en: 'simple' },
    note: {
      es: 'Lo contrario de 复杂, complicado. 很简单 = está chupado.',
      en: "The opposite of 复杂, complicated. 很简单 = it's a piece of cake.",
    },
  },
  {
    id: 's-zhege-wenti-hen-jiandan',
    hanzi: '这个问题很简单。',
    pinyin: 'zhè ge wèn tí hěn jiǎn dān',
    kind: 'sentence',
    tokens: ['这个', '问题', '很', '简单'],
    meaning: { es: 'Es una pregunta muy sencilla.', en: "That's a simple question." },
  },
  // ── 638 不同 ──
  {
    id: 'butong',
    hanzi: '不同',
    pinyin: 'bù tóng',
    kind: 'word',
    meaning: { es: 'distinto, diferente', en: 'different' },
    note: {
      es: 'Para comparar: 不同的国家 = países distintos. En la conversación se oye mucho 不一样.',
      en: 'For comparing: 不同的国家 = different countries. In conversation 不一样 is very common.',
    },
  },
  {
    id: 's-zhe-liang-ge-you-shenme-butong',
    hanzi: '这两个有什么不同？',
    pinyin: 'zhè liǎng ge yǒu shén me bù tóng',
    kind: 'sentence',
    tokens: ['这', '两', '个', '有', '什么', '不同'],
    meaning: { es: '¿Qué diferencia hay entre estos dos?', en: "What's the difference between these two?" },
  },
  // ── 640 父母 ──
  {
    id: 'fumu',
    hanzi: '父母',
    pinyin: 'fù mǔ',
    kind: 'word',
    meaning: { es: 'padres (padre y madre)', en: 'parents' },
    note: {
      es: '父 (padre) + 母 (madre). Ya conoces 父亲. En casa se dice 爸妈.',
      en: '父 (father) + 母 (mother). You know 父亲. At home people say 爸妈.',
    },
  },
  {
    id: 's-wo-fumu-zhu-zai-xibanya',
    hanzi: '我父母住在西班牙。',
    pinyin: 'wǒ fù mǔ zhù zài Xī bān yá',
    kind: 'sentence',
    tokens: ['我', '父母', '住', '在', '西班牙'],
    meaning: { es: 'Mis padres viven en España.', en: 'My parents live in Spain.' },
  },
  // ── 641 重 ──
  {
    id: 'zhong-heavy',
    hanzi: '重',
    pinyin: 'zhòng',
    kind: 'word',
    meaning: { es: 'pesado', en: 'heavy' },
    note: {
      es: 'También es «grave»: 病得很重 = muy enfermo. En 重新 (de nuevo) se lee chóng.',
      en: 'It also means "serious": 病得很重 = very ill. In 重新 (again) it is read chóng.',
    },
    say: '众',
  },
  {
    id: 's-zhege-xiangzi-hen-zhong',
    hanzi: '这个箱子很重。',
    pinyin: 'zhè ge xiāng zi hěn zhòng',
    kind: 'sentence',
    tokens: ['这个', '箱子', '很', '重'],
    meaning: { es: 'Esta maleta pesa mucho.', en: 'This suitcase is really heavy.' },
  },
  // ── 644 事实 ──
  {
    id: 'shishi',
    hanzi: '事实',
    pinyin: 'shì shí',
    kind: 'word',
    meaning: { es: 'hecho, realidad', en: 'fact' },
    note: {
      es: '事 (asunto) + 实 (real). 其实 (en realidad) lleva el mismo 实.',
      en: '事 (matter) + 实 (real). 其实 (actually) has the same 实.',
    },
  },
  {
    id: 's-zhe-shi-shishi',
    hanzi: '这是事实。',
    pinyin: 'zhè shì shì shí',
    kind: 'sentence',
    tokens: ['这', '是', '事实'],
    meaning: { es: 'Es un hecho.', en: "It's a fact." },
  },
  // ── 645 飞机 ──
  {
    id: 'feiji',
    hanzi: '飞机',
    pinyin: 'fēi jī',
    kind: 'word',
    meaning: { es: 'avión', en: 'plane' },
    note: {
      es: '飞 (volar) + 机 (máquina): «máquina voladora». El mismo 机 está en 手机 y 机场.',
      en: '飞 (fly) + 机 (machine): "flying machine". The same 机 is in 手机 and 机场.',
    },
  },
  {
    id: 's-feiji-ji-dian-dao',
    hanzi: '飞机几点到？',
    pinyin: 'fēi jī jǐ diǎn dào',
    kind: 'sentence',
    tokens: ['飞机', '几', '点', '到'],
    meaning: { es: '¿A qué hora llega el avión?', en: 'What time does the plane land?' },
  },
  // ── 646 家庭 ──
  {
    id: 'jiating',
    hanzi: '家庭',
    pinyin: 'jiā tíng',
    kind: 'word',
    meaning: { es: 'familia (como hogar)', en: 'family, household' },
    note: {
      es: '家 (casa) + 庭 (patio): la familia como hogar. Para «mi familia» se suele decir 我家 o 家人.',
      en: '家 (home) + 庭 (courtyard): the family as a household. For "my family" people usually say 我家 or 家人.',
    },
  },
  {
    id: 's-jiating-bi-gongzuo-zhongyao',
    hanzi: '家庭比工作重要。',
    pinyin: 'jiā tíng bǐ gōng zuò zhòng yào',
    kind: 'sentence',
    tokens: ['家庭', '比', '工作', '重要'],
    meaning: { es: 'La familia es más importante que el trabajo.', en: 'Family matters more than work.' },
  },
  // ── 648 装 ──
  {
    id: 'zhuang-pretend',
    hanzi: '装',
    pinyin: 'zhuāng',
    kind: 'word',
    meaning: { es: 'fingir; meter, cargar', en: 'to pretend; to pack, to load' },
    note: {
      es: '装病 = hacerse el enfermo; 装东西 = meter cosas (en una bolsa).',
      en: '装病 = to fake being ill; 装东西 = to pack things (into a bag).',
    },
  },
  {
    id: 's-bie-zhuang-le',
    hanzi: '别装了！',
    pinyin: 'bié zhuāng le',
    kind: 'sentence',
    tokens: ['别', '装', '了'],
    meaning: { es: '¡Deja de fingir!', en: 'Stop pretending!' },
  },
  // ── 649 秘密 ──
  {
    id: 'mimi',
    hanzi: '秘密',
    pinyin: 'mì mì',
    kind: 'word',
    meaning: { es: 'secreto', en: 'secret' },
    note: {
      es: '秘 y 密 quieren decir lo mismo, «oculto»: doble secreto. 这是秘密 = es un secreto.',
      en: '秘 and 密 both mean "hidden": a double secret. 这是秘密 = it\'s a secret.',
    },
  },
  {
    id: 's-zhe-shi-women-de-mimi',
    hanzi: '这是我们的秘密。',
    pinyin: 'zhè shì wǒ men de mì mì',
    kind: 'sentence',
    tokens: ['这', '是', '我们', '的', '秘密'],
    meaning: { es: 'Es nuestro secreto.', en: "It's our secret." },
  },
  // ── 652 打开 ──
  {
    id: 'dakai',
    hanzi: '打开',
    pinyin: 'dǎ kāi',
    kind: 'word',
    meaning: { es: 'abrir (algo cerrado)', en: 'to open (up)' },
    note: {
      es: '打 + 开: más concreto que 开 solo. Vale para cajas, puertas y aparatos: 打开电视 = encender la tele.',
      en: '打 + 开: more hands-on than 开 alone. Works for boxes, doors and devices: 打开电视 = turn on the TV.',
    },
  },
  {
    id: 's-ni-neng-dakai-chuanghu-ma',
    hanzi: '你能打开窗户吗？',
    pinyin: 'nǐ néng dǎ kāi chuāng hu ma',
    kind: 'sentence',
    tokens: ['你', '能', '打开', '窗户', '吗'],
    meaning: { es: '¿Puedes abrir la ventana?', en: 'Can you open the window?' },
  },
  // ── 654 检查 ──
  {
    id: 'jiancha',
    hanzi: '检查',
    pinyin: 'jiǎn chá',
    kind: 'word',
    meaning: { es: 'revisar; revisión', en: 'to check; check-up' },
    note: {
      es: 'En el médico, en el aeropuerto, en un examen: 检查一下 = échale un vistazo.',
      en: "At the doctor's, at the airport, in an exam: 检查一下 = give it a check.",
    },
  },
  {
    id: 's-wo-qu-yiyuan-jiancha-yixia',
    hanzi: '我去医院检查一下。',
    pinyin: 'wǒ qù yī yuàn jiǎn chá yí xià',
    kind: 'sentence',
    tokens: ['我', '去', '医院', '检查', '一下'],
    meaning: { es: 'Voy al hospital a hacerme una revisión.', en: "I'm going to the hospital for a check-up." },
  },
  // ── 655 早上 (course word `zaoshang`) ──
  {
    id: 's-wo-zaoshang-he-kafei',
    hanzi: '我早上喝咖啡。',
    pinyin: 'wǒ zǎo shang hē kā fēi',
    kind: 'sentence',
    tokens: ['我', '早上', '喝', '咖啡'],
    meaning: { es: 'Por las mañanas tomo café.', en: 'I have coffee in the morning.' },
  },
  // ── 656 玩笑 ──
  {
    id: 'wanxiao',
    hanzi: '玩笑',
    pinyin: 'wán xiào',
    kind: 'word',
    meaning: { es: 'broma', en: 'joke' },
    note: {
      es: 'Casi siempre con 开: 开玩笑 = bromear; 开个玩笑 = gastar una broma.',
      en: 'Almost always with 开: 开玩笑 = to joke; 开个玩笑 = to make a joke.',
    },
  },
  {
    id: 's-bie-shengqi-kai-ge-wanxiao',
    hanzi: '别生气，开个玩笑。',
    pinyin: 'bié shēng qì kāi ge wán xiào',
    kind: 'sentence',
    tokens: ['别', '生气', '开', '个', '玩笑'],
    meaning: { es: 'No te enfades, es broma.', en: "Don't be mad, I'm only joking." },
  },
  // ── 657 任务 ──
  {
    id: 'renwu',
    hanzi: '任务',
    pinyin: 'rèn wu',
    kind: 'word',
    meaning: { es: 'tarea, misión', en: 'task, mission' },
    note: {
      es: 'Lo que te han encargado: 我的任务 = mi tarea. El 务 va átono.',
      en: 'Something you have been given to do: 我的任务 = my task. 务 is light.',
    },
  },
  {
    id: 's-jintian-de-renwu-wancheng-le',
    hanzi: '今天的任务完成了。',
    pinyin: 'jīn tiān de rèn wu wán chéng le',
    kind: 'sentence',
    tokens: ['今天', '的', '任务', '完成', '了'],
    meaning: { es: 'La tarea de hoy, hecha.', en: "Today's task is done." },
  },
  // ── 660 转 ──
  {
    id: 'zhuan-turn',
    hanzi: '转',
    pinyin: 'zhuǎn',
    kind: 'word',
    meaning: { es: 'girar', en: 'to turn' },
    note: {
      es: 'Para direcciones: 往左转 = gira a la izquierda. Con cuarto tono, zhuàn, es «dar vueltas»: 转圈.',
      en: 'For directions: 往左转 = turn left. With fourth tone, zhuàn, it means "to spin": 转圈 = go round in circles.',
    },
  },
  {
    id: 's-wang-you-zhuan',
    hanzi: '往右转。',
    pinyin: 'wǎng yòu zhuǎn',
    kind: 'sentence',
    tokens: ['往', '右', '转'],
    meaning: { es: 'Gira a la derecha.', en: 'Turn right.' },
  },
  // ── 662 直到 ──
  {
    id: 'zhidao-until',
    hanzi: '直到',
    pinyin: 'zhí dào',
    kind: 'word',
    meaning: { es: 'hasta (que)', en: 'until' },
    note: {
      es: '直 (recto, sin parar) + 到 (llegar): hasta llegar a ese punto. 直到现在 = hasta ahora.',
      en: '直 (straight, nonstop) + 到 (reach): all the way up to. 直到现在 = up to now.',
    },
  },
  {
    id: 's-zhidao-jintian-wo-hai-jide',
    hanzi: '直到今天我还记得。',
    pinyin: 'zhí dào jīn tiān wǒ hái jì de',
    kind: 'sentence',
    tokens: ['直到', '今天', '我', '还', '记得'],
    meaning: { es: 'Todavía hoy lo recuerdo.', en: 'I still remember it to this day.' },
  },
  // ── 663 紧张 ──
  {
    id: 'jinzhang',
    hanzi: '紧张',
    pinyin: 'jǐn zhāng',
    kind: 'word',
    meaning: { es: 'nervioso; tenso', en: 'nervous; tense' },
    note: {
      es: '紧 (apretado) + 张 (tensar, como un arco). 我很紧张 = estoy muy nervioso.',
      en: "紧 (tight) + 张 (to draw, like a bow). 我很紧张 = I'm really nervous.",
    },
  },
  {
    id: 's-bie-jinzhang',
    hanzi: '别紧张！',
    pinyin: 'bié jǐn zhāng',
    kind: 'sentence',
    tokens: ['别', '紧张'],
    meaning: { es: '¡No te pongas nervioso!', en: "Don't be nervous!" },
  },
  // ── 664 二 (course word `n2`) ──
  {
    id: 's-wo-zhu-er-lou',
    hanzi: '我住二楼。',
    pinyin: 'wǒ zhù èr lóu',
    kind: 'sentence',
    tokens: ['我', '住', '二', '楼'],
    meaning: { es: 'Vivo en el primer piso.', en: 'I live on the second floor.' },
    note: {
      es: 'En China la planta baja es 一楼, así que 二楼 es nuestro primer piso.',
      en: 'In China the ground floor is 一楼, so 二楼 is the second floor, as in the US.',
    },
  },
  // ── 665 简直 ──
  {
    id: 'jianzhi',
    hanzi: '简直',
    pinyin: 'jiǎn zhí',
    kind: 'word',
    meaning: { es: 'es que…; prácticamente (exagerando)', en: 'simply; practically (exaggerating)' },
    note: {
      es: 'Exagera lo que sigue: 简直不敢相信 = no me lo puedo creer.',
      en: "Exaggerates what follows: 简直不敢相信 = I just can't believe it.",
    },
  },
  {
    id: 's-zhe-jianzhi-tai-bang-le',
    hanzi: '这简直太棒了！',
    pinyin: 'zhè jiǎn zhí tài bàng le',
    kind: 'sentence',
    tokens: ['这', '简直', '太', '棒', '了'],
    meaning: { es: '¡Esto es una pasada!', en: 'This is just amazing!' },
  },
  // ── 666 放弃 ──
  {
    id: 'fangqi',
    hanzi: '放弃',
    pinyin: 'fàng qì',
    kind: 'word',
    meaning: { es: 'rendirse; dejar', en: 'to give up' },
    note: {
      es: '放 (soltar) + 弃 (abandonar). 我不会放弃 = no me voy a rendir.',
      en: "放 (let go) + 弃 (abandon). 我不会放弃 = I won't give up.",
    },
  },
  {
    id: 's-bie-fangqi',
    hanzi: '别放弃！',
    pinyin: 'bié fàng qì',
    kind: 'sentence',
    tokens: ['别', '放弃'],
    meaning: { es: '¡No te rindas!', en: "Don't give up!" },
  },
  // ── 668 电视 ──
  {
    id: 'dianshi',
    hanzi: '电视',
    pinyin: 'diàn shì',
    kind: 'word',
    meaning: { es: 'tele, televisión', en: 'TV, television' },
    note: {
      es: '电 (electricidad) + 视 (mirar). El mismo 电 está en 电话 y 电影.',
      en: '电 (electric) + 视 (look). The same 电 is in 电话 and 电影.',
    },
  },
  {
    id: 's-wo-zai-kan-dianshi',
    hanzi: '我在看电视。',
    pinyin: 'wǒ zài kàn diàn shì',
    kind: 'sentence',
    tokens: ['我', '在', '看', '电视'],
    meaning: { es: 'Estoy viendo la tele.', en: "I'm watching TV." },
  },
  // ── 669 强 ──
  {
    id: 'qiang-strong',
    hanzi: '强',
    pinyin: 'qiáng',
    kind: 'word',
    meaning: { es: 'fuerte; mejor (que otro)', en: 'strong; better (than)' },
    note: {
      es: '比我强 = mejor que yo. Lleva 弓 (arco): piensa en un brazo fuerte que tensa el arco.',
      en: '比我强 = better than me. It has 弓 (bow): think of a strong arm drawing a bow.',
    },
  },
  {
    id: 's-ta-bi-wo-qiang',
    hanzi: '他比我强。',
    pinyin: 'tā bǐ wǒ qiáng',
    kind: 'sentence',
    tokens: ['他', '比', '我', '强'],
    meaning: { es: 'Es mejor que yo.', en: "He's better than me." },
  },
  // ── 670 不好意思 ──
  {
    id: 'buhaoyisi',
    hanzi: '不好意思',
    pinyin: 'bù hǎo yì si',
    kind: 'word',
    meaning: { es: 'perdona; qué corte', en: 'excuse me; how embarrassing' },
    note: {
      es: 'Más ligero que 对不起: para molestias pequeñas, para llamar la atención o cuando te da vergüenza.',
      en: "Lighter than 对不起: for small bothers, to get someone's attention, or when you feel awkward.",
    },
  },
  {
    id: 's-buhaoyisi-wo-lai-wan-le',
    hanzi: '不好意思，我来晚了。',
    pinyin: 'bù hǎo yì si wǒ lái wǎn le',
    kind: 'sentence',
    tokens: ['不好意思', '我', '来', '晚', '了'],
    meaning: { es: 'Perdona, llego tarde.', en: "Sorry I'm late." },
  },
  // ── 671 大概 ──
  {
    id: 'dagai',
    hanzi: '大概',
    pinyin: 'dà gài',
    kind: 'word',
    meaning: { es: 'más o menos; seguramente', en: 'about; probably' },
    note: {
      es: 'Con números, «más o menos»: 大概十个. Delante de un verbo, «seguramente»: 他大概不来了.',
      en: 'With numbers, "about": 大概十个. Before a verb, "probably": 他大概不来了.',
    },
  },
  {
    id: 's-dagai-wu-fenzhong',
    hanzi: '大概五分钟。',
    pinyin: 'dà gài wǔ fēn zhōng',
    kind: 'sentence',
    tokens: ['大概', '五', '分钟'],
    meaning: { es: 'Unos cinco minutos.', en: 'About five minutes.' },
  },
  // ── 672 的确 ──
  {
    id: 'dique',
    hanzi: '的确',
    pinyin: 'dí què',
    kind: 'word',
    meaning: { es: 'en efecto', en: 'indeed' },
    note: {
      es: 'Ojo: aquí 的 se lee dí, no de. Confirma lo dicho: 的确如此 = así es.',
      en: 'Note: 的 is read dí here, not de. It confirms: 的确如此 = so it is.',
    },
  },
  {
    id: 's-ta-dique-hen-mang',
    hanzi: '他的确很忙。',
    pinyin: 'tā dí què hěn máng',
    kind: 'sentence',
    tokens: ['他', '的确', '很', '忙'],
    meaning: { es: 'La verdad es que está muy liado.', en: 'He really is busy.' },
  },
  // ── 674 药 ──
  {
    id: 'yao-medicine',
    hanzi: '药',
    pinyin: 'yào',
    kind: 'word',
    meaning: { es: 'medicina, medicamento', en: 'medicine' },
    note: {
      es: 'Lleva 艹 (hierba): las medicinas eran plantas. Y en chino la medicina se «come»: 吃药 = tomar la medicina.',
      en: 'It has 艹 (grass): medicine used to be herbs. And in Chinese you "eat" medicine: 吃药 = take medicine.',
    },
  },
  {
    id: 's-ni-chi-yao-le-ma',
    hanzi: '你吃药了吗？',
    pinyin: 'nǐ chī yào le ma',
    kind: 'sentence',
    tokens: ['你', '吃', '药', '了', '吗'],
    meaning: { es: '¿Te has tomado la medicina?', en: 'Have you taken your medicine?' },
  },
  // ── 675 回到 ──
  {
    id: 'huidao',
    hanzi: '回到',
    pinyin: 'huí dào',
    kind: 'word',
    meaning: { es: 'volver a (un sitio)', en: 'to get back to' },
    note: {
      es: '回 (volver) + 到 (llegar): detrás va el destino. 回到家 = llegar a casa.',
      en: '回 (return) + 到 (arrive): the place comes after it. 回到家 = get back home.',
    },
  },
  {
    id: 's-wo-gang-huidao-jia',
    hanzi: '我刚回到家。',
    pinyin: 'wǒ gāng huí dào jiā',
    kind: 'sentence',
    tokens: ['我', '刚', '回到', '家'],
    meaning: { es: 'Acabo de llegar a casa.', en: 'I just got home.' },
  },
  // ── 676 男孩 ──
  {
    id: 'nanhai',
    hanzi: '男孩',
    pinyin: 'nán hái',
    kind: 'word',
    meaning: { es: 'chico, niño', en: 'boy' },
    note: {
      es: '男 + 孩 (niño). Su pareja es 女孩, chica.',
      en: '男 + 孩 (child). Its partner is 女孩, girl.',
    },
  },
  {
    id: 's-shi-nanhai-haishi-nuhai',
    hanzi: '是男孩还是女孩？',
    pinyin: 'shì nán hái hái shi nǚ hái',
    kind: 'sentence',
    tokens: ['是', '男孩', '还是', '女孩'],
    meaning: { es: '¿Es niño o niña?', en: 'Is it a boy or a girl?' },
  },
  // ── 677 音乐 ──
  {
    id: 'yinyue',
    hanzi: '音乐',
    pinyin: 'yīn yuè',
    kind: 'word',
    meaning: { es: 'música', en: 'music' },
    note: {
      es: '音 (sonido) + 乐 (música, aquí yuè). El mismo 乐 se lee lè en 快乐, feliz.',
      en: '音 (sound) + 乐 (music, read yuè here). The same 乐 is read lè in 快乐, happy.',
    },
  },
  {
    id: 's-wo-xihuan-ting-yinyue',
    hanzi: '我喜欢听音乐。',
    pinyin: 'wǒ xǐ huan tīng yīn yuè',
    kind: 'sentence',
    tokens: ['我', '喜欢', '听', '音乐'],
    meaning: { es: 'Me gusta escuchar música.', en: 'I like listening to music.' },
  },
  // ── 678 身体 ──
  {
    id: 'shenti',
    hanzi: '身体',
    pinyin: 'shēn tǐ',
    kind: 'word',
    meaning: { es: 'cuerpo; salud', en: 'body; health' },
    note: {
      es: '身体好 = estar bien de salud. Al despedirte de alguien mayor: 注意身体 = cuídate.',
      en: '身体好 = in good health. When leaving an older person: 注意身体 = take care of yourself.',
    },
  },
  {
    id: 's-shenti-zui-zhongyao',
    hanzi: '身体最重要。',
    pinyin: 'shēn tǐ zuì zhòng yào',
    kind: 'sentence',
    tokens: ['身体', '最', '重要'],
    meaning: { es: 'La salud es lo primero.', en: 'Your health comes first.' },
  },
  // ── 679 血 ──
  {
    id: 'xue-blood',
    hanzi: '血',
    pinyin: 'xuè',
    kind: 'word',
    meaning: { es: 'sangre', en: 'blood' },
    note: {
      es: 'Se lee xuè. Al hablar, cuando va sola, también oirás xiě: 流了点儿血 = ha sangrado un poco. 流血 = sangrar; 血型 = grupo sanguíneo.',
      en: 'Read xuè. In casual speech, on its own, you will also hear xiě: 流了点儿血 = bled a little. 流血 = to bleed; 血型 = blood type.',
    },
  },
  {
    id: 's-ni-liu-xue-le',
    hanzi: '你流血了！',
    pinyin: 'nǐ liú xuè le',
    kind: 'sentence',
    tokens: ['你', '流', '血', '了'],
    meaning: { es: '¡Estás sangrando!', en: "You're bleeding!" },
  },
  // ── 680 留下 ──
  {
    id: 'liuxia',
    hanzi: '留下',
    pinyin: 'liú xià',
    kind: 'word',
    meaning: { es: 'dejar (atrás)', en: 'to leave (behind)' },
    note: {
      es: '留 (quedar) + 下: lo que se queda cuando tú te vas. 留下来 = quedarse.',
      en: '留 (stay) + 下: what stays when you go. 留下来 = to stay on.',
    },
  },
  {
    id: 's-qing-liuxia-ni-de-dianhua',
    hanzi: '请留下你的电话。',
    pinyin: 'qǐng liú xià nǐ de diàn huà',
    kind: 'sentence',
    tokens: ['请', '留下', '你', '的', '电话'],
    meaning: { es: 'Déjame tu teléfono, por favor.', en: 'Please leave your number.' },
  },
  // ── 681 方式 ──
  {
    id: 'fangshi',
    hanzi: '方式',
    pinyin: 'fāng shì',
    kind: 'word',
    meaning: { es: 'manera, forma', en: 'way, manner' },
    note: {
      es: '联系方式 = datos de contacto: lo verás en todos los formularios.',
      en: '联系方式 = contact details: you will see it on every form.',
    },
  },
  {
    id: 's-zhe-shi-wo-de-lianxi-fangshi',
    hanzi: '这是我的联系方式。',
    pinyin: 'zhè shì wǒ de lián xì fāng shì',
    kind: 'sentence',
    tokens: ['这', '是', '我', '的', '联系', '方式'],
    meaning: { es: 'Estos son mis datos de contacto.', en: 'Here are my contact details.' },
  },
  // ── 682 伤 ──
  {
    id: 'shang-wound',
    hanzi: '伤',
    pinyin: 'shāng',
    kind: 'word',
    meaning: { es: 'herida; herido', en: 'wound; injured' },
    note: {
      es: '受伤 = hacerse daño; 伤心 = triste, «corazón herido».',
      en: '受伤 = to get hurt; 伤心 = sad, a "wounded heart".',
    },
  },
  {
    id: 's-ta-shang-de-hen-zhong',
    hanzi: '他伤得很重。',
    pinyin: 'tā shāng de hěn zhòng',
    kind: 'sentence',
    tokens: ['他', '伤', '得', '很', '重'],
    meaning: { es: 'Está malherido.', en: "He's badly hurt." },
  },
  // ── 683 怪 ──
  {
    id: 'guai-blame',
    hanzi: '怪',
    pinyin: 'guài',
    kind: 'word',
    meaning: { es: 'culpar; raro', en: 'to blame; strange' },
    note: {
      es: 'Lleva 忄 (corazón): piensa en algo que te deja inquieto. 怪不得 = ¡con razón!',
      en: 'It has 忄 (heart): think of something that unsettles you. 怪不得 = no wonder!',
    },
  },
  {
    id: 's-bie-guai-wo',
    hanzi: '别怪我！',
    pinyin: 'bié guài wǒ',
    kind: 'sentence',
    tokens: ['别', '怪', '我'],
    meaning: { es: '¡No me eches la culpa!', en: "Don't blame me!" },
  },
  // ── 684 美元 ──
  {
    id: 'meiyuan',
    hanzi: '美元',
    pinyin: 'měi yuán',
    kind: 'word',
    meaning: { es: 'dólar (estadounidense)', en: 'US dollar' },
    note: {
      es: '美 de 美国 + 元 (unidad de moneda). La moneda china es el 人民币; al hablar, 块.',
      en: "美 from 美国 + 元 (unit of money). China's currency is the 人民币; in speech, 块.",
    },
  },
  {
    id: 's-ni-you-meiyuan-ma',
    hanzi: '你有美元吗？',
    pinyin: 'nǐ yǒu měi yuán ma',
    kind: 'sentence',
    tokens: ['你', '有', '美元', '吗'],
    meaning: { es: '¿Tienes dólares?', en: 'Do you have dollars?' },
  },
  // ── 686 读 ──
  {
    id: 'du-read',
    hanzi: '读',
    pinyin: 'dú',
    kind: 'word',
    meaning: { es: 'leer (en voz alta); estudiar', en: 'to read (aloud); to study' },
    note: {
      es: 'Lleva 讠 (habla): leer en voz alta. También «estudiar en»: 读大学 = estudiar en la universidad.',
      en: 'It has 讠 (speech): reading aloud. It also means "to study at": 读大学 = go to university.',
    },
  },
  {
    id: 's-zhege-zi-zenme-du',
    hanzi: '这个字怎么读？',
    pinyin: 'zhè ge zì zěn me dú',
    kind: 'sentence',
    tokens: ['这个', '字', '怎么', '读'],
    meaning: { es: '¿Cómo se lee este carácter?', en: 'How do you read this character?' },
  },
  // ── 687 这边 ──
  {
    id: 'zhebian',
    hanzi: '这边',
    pinyin: 'zhè biān',
    kind: 'word',
    meaning: { es: 'por aquí, este lado', en: 'this side, over here' },
    note: {
      es: '这 + 边 (lado). Su pareja es 那边, por allí.',
      en: '这 + 边 (side). Its partner is 那边, over there.',
    },
  },
  {
    id: 's-qing-zhebian-zou',
    hanzi: '请这边走。',
    pinyin: 'qǐng zhè biān zǒu',
    kind: 'sentence',
    tokens: ['请', '这边', '走'],
    meaning: { es: 'Por aquí, por favor.', en: 'This way, please.' },
  },
  // ── 688 重新 ──
  {
    id: 'chongxin',
    hanzi: '重新',
    pinyin: 'chóng xīn',
    kind: 'word',
    meaning: { es: 'de nuevo, desde cero', en: 'again, from scratch' },
    note: {
      es: 'Aquí 重 se lee chóng: «otra vez». 重新说一遍 = dilo otra vez desde el principio.',
      en: 'Here 重 is read chóng, "again". 重新说一遍 = say it again from the start.',
    },
  },
  {
    id: 's-women-chongxin-kaishi-ba',
    hanzi: '我们重新开始吧。',
    pinyin: 'wǒ men chóng xīn kāi shǐ ba',
    kind: 'sentence',
    tokens: ['我们', '重新', '开始', '吧'],
    meaning: { es: 'Empecemos de cero.', en: "Let's start over." },
  },
  // ── 689 瞧 ──
  {
    id: 'qiao-look',
    hanzi: '瞧',
    pinyin: 'qiáo',
    kind: 'word',
    meaning: { es: 'mirar (coloquial)', en: 'to look (casual)' },
    note: {
      es: 'Igual que 看, pero más del norte y más de andar por casa. 瞧你！ = ¡mírate!',
      en: 'Same as 看, but more northern and homely. 瞧你！ = look at you!',
    },
  },
  {
    id: 's-ni-qiao-ta-lai-le',
    hanzi: '你瞧，他来了。',
    pinyin: 'nǐ qiáo tā lái le',
    kind: 'sentence',
    tokens: ['你', '瞧', '他', '来', '了'],
    meaning: { es: 'Mira, ya viene.', en: 'Look, here he comes.' },
  },
  // ── 690 疯狂 ──
  {
    id: 'fengkuang',
    hanzi: '疯狂',
    pinyin: 'fēng kuáng',
    kind: 'word',
    meaning: { es: 'de locos, desenfrenado', en: 'crazy, wild' },
    note: {
      es: '疯 (loco) + 狂 (desatado). 疯 lleva 疒, el radical de las enfermedades.',
      en: '疯 (mad) + 狂 (wild). 疯 has 疒, the illness radical.',
    },
  },
  {
    id: 's-zhe-tai-fengkuang-le',
    hanzi: '这太疯狂了！',
    pinyin: 'zhè tài fēng kuáng le',
    kind: 'sentence',
    tokens: ['这', '太', '疯狂', '了'],
    meaning: { es: '¡Esto es una locura!', en: 'This is insane!' },
  },
  // ── 691 收到 ──
  {
    id: 'shoudao',
    hanzi: '收到',
    pinyin: 'shōu dào',
    kind: 'word',
    meaning: { es: 'recibir (algo enviado)', en: 'to receive (something sent)' },
    note: {
      es: '收 (recoger) + 到 (llegar). Solo, 收到！ = «¡recibido!», como por radio.',
      en: '收 (collect) + 到 (arrive). On its own, 收到！ = "got it!", like on a radio.',
    },
  },
  {
    id: 's-ni-shoudao-wo-de-xinxi-le-ma',
    hanzi: '你收到我的信息了吗？',
    pinyin: 'nǐ shōu dào wǒ de xìn xī le ma',
    kind: 'sentence',
    tokens: ['你', '收到', '我', '的', '信息', '了', '吗'],
    meaning: { es: '¿Te ha llegado mi mensaje?', en: 'Did you get my message?' },
  },
  // ── 692 其中 ──
  {
    id: 'qizhong',
    hanzi: '其中',
    pinyin: 'qí zhōng',
    kind: 'word',
    meaning: { es: 'entre ellos, de ellos', en: 'among them, of them' },
    note: {
      es: 'Va delante de lo que eliges de un grupo: 其中一个 = uno de ellos.',
      en: 'Goes before what you pick out of a group: 其中一个 = one of them.',
    },
  },
  {
    id: 's-qizhong-yige-shi-wo-de',
    hanzi: '其中一个是我的。',
    pinyin: 'qí zhōng yí ge shì wǒ de',
    kind: 'sentence',
    tokens: ['其中', '一个', '是', '我', '的'],
    meaning: { es: 'Uno de ellos es mío.', en: 'One of them is mine.' },
  },
  // ── 693 片 ──
  {
    id: 'pian-slice',
    hanzi: '片',
    pinyin: 'piàn',
    kind: 'word',
    meaning: { es: '(clasificador) rebanadas, pastillas', en: '(measure word) slices, tablets' },
    note: {
      es: 'Cuenta cosas finas: 一片面包 = una rebanada de pan; 两片药 = dos pastillas. Su forma es la mitad de 木: un tronco partido.',
      en: 'Counts thin things: 一片面包 = a slice of bread; 两片药 = two tablets. Its shape is half of 木: a split log.',
    },
  },
  {
    id: 's-zhege-yao-yi-ci-chi-liang-pian',
    hanzi: '这个药一次吃两片。',
    pinyin: 'zhè ge yào yí cì chī liǎng piàn',
    kind: 'sentence',
    tokens: ['这个', '药', '一', '次', '吃', '两', '片'],
    meaning: { es: 'De esta medicina, dos pastillas cada vez.', en: 'Take two tablets of this at a time.' },
  },
  // ── 694 想法 ──
  {
    id: 'xiangfa',
    hanzi: '想法',
    pinyin: 'xiǎng fǎ',
    kind: 'word',
    meaning: { es: 'opinión, lo que piensas', en: 'view, what you think' },
    note: {
      es: '想 (pensar) + 法 (manera): tu manera de pensar. 我有个想法 = tengo una idea.',
      en: "想 (think) + 法 (way): your way of thinking. 我有个想法 = I've got an idea.",
    },
  },
  {
    id: 's-ni-you-shenme-xiangfa',
    hanzi: '你有什么想法？',
    pinyin: 'nǐ yǒu shén me xiǎng fǎ',
    kind: 'sentence',
    tokens: ['你', '有', '什么', '想法'],
    meaning: { es: '¿Tú qué piensas?', en: 'What are your thoughts?' },
  },
  // ── 696 家里 ──
  {
    id: 'jiali',
    hanzi: '家里',
    pinyin: 'jiā lǐ',
    kind: 'word',
    meaning: { es: 'en casa; la familia', en: 'at home; the family' },
    note: {
      es: '家 + 里 (dentro): «dentro de casa». 我家里人 = mi familia.',
      en: '家 + 里 (inside): "inside the home". 我家里人 = my family.',
    },
  },
  {
    id: 's-jiali-mei-ren',
    hanzi: '家里没人。',
    pinyin: 'jiā lǐ méi rén',
    kind: 'sentence',
    tokens: ['家里', '没', '人'],
    meaning: { es: 'No hay nadie en casa.', en: "Nobody's home." },
  },
  // ── 697 黑 ──
  {
    id: 'hei-black',
    hanzi: '黑',
    pinyin: 'hēi',
    kind: 'word',
    meaning: { es: 'negro; oscuro', en: 'black; dark' },
    note: {
      es: 'Es el color del hollín: abajo lleva 灬, el fuego. 天黑了 = ya es de noche.',
      en: "It is the color of soot: at the bottom is 灬, fire. 天黑了 = it's dark already.",
    },
  },
  {
    id: 's-wo-de-mao-shi-hei-de',
    hanzi: '我的猫是黑的。',
    pinyin: 'wǒ de māo shì hēi de',
    kind: 'sentence',
    tokens: ['我', '的', '猫', '是', '黑', '的'],
    meaning: { es: 'Mi gato es negro.', en: 'My cat is black.' },
  },
  // ── 699 还要 ──
  {
    id: 'haiyao',
    hanzi: '还要',
    pinyin: 'hái yào',
    kind: 'word',
    meaning: { es: 'querer algo más; aún tener que', en: 'to want more; still need to' },
    note: {
      es: '还 (todavía) + 要 (querer, tener que). 我还要一个 = quiero otro.',
      en: '还 (still) + 要 (want, need). 我还要一个 = I want another one.',
    },
  },
  {
    id: 's-ni-hai-yao-shenme',
    hanzi: '你还要什么？',
    pinyin: 'nǐ hái yào shén me',
    kind: 'sentence',
    tokens: ['你', '还要', '什么'],
    meaning: { es: '¿Quieres algo más?', en: 'Anything else?' },
  },
];

export const essentials: Essential[] = [
  { word: 'dai-stay', example: 's-wo-jintian-zai-jia-dai-zhe' }, // 551 待 · 我今天在家待着。
  { word: 'biancheng', example: 's-shui-biancheng-bing-le' }, // 552 变成 · 水变成冰了。
  { word: 'dao-pour', example: 's-wo-gei-ni-dao-bei-shui' }, // 553 倒 · 我给你倒杯水。
  { word: 'li-from', example: 's-jichang-li-zher-yuan-ma' }, // 554 离 · 机场离这儿远吗？
  { word: 'jieshi', example: 's-wo-keyi-jieshi' }, // 555 解释 · 我可以解释！
  { word: 'wang-toward', example: 's-wang-zuo-zou' }, // 556 往 · 往左走。
  { word: 'wan-tenthousand', example: 's-yi-wan-kuai-tai-gui-le' }, // 557 万 · 一万块？太贵了！
  { word: 'lianxi', example: 's-wo-mingtian-lianxi-ni' }, // 558 联系 · 我明天联系你。
  { word: 'pai-send', example: 's-gongsi-pai-wo-qu-zhongguo' }, // 559 派 · 公司派我去中国。
  { word: 'guan-close', example: 's-bie-guan-men' }, // 560 关 · 别关门！
  { word: 'zhengming', example: 's-ni-zenme-zhengming' }, // 561 证明 · 你怎么证明？
  { word: 'ju-sentence', example: 's-wo-jiu-shuo-yi-ju' }, // 562 句 · 我就说一句。
  { word: 'n5', example: 's-jintian-xingqi-wu' }, // 563 五 · 今天星期五。
  { word: 'shengming', example: 's-shengming-zhiyou-yi-ci' }, // 564 生命 · 生命只有一次。
  { word: 'youdian', example: 's-wo-youdian-lei' }, // 565 有点 · 我有点累。
  { word: 'kao-lean', example: 's-wo-zhineng-kao-ziji' }, // 566 靠 · 我只能靠自己。
  { word: 'jiejue', example: 's-wenti-jiejue-le' }, // 567 解决 · 问题解决了。
  { word: 'bangongshi', example: 's-wo-zai-bangongshi' }, // 568 办公室 · 我在办公室。
  { word: 'nandao', example: 's-nandao-ni-bu-zhidao' }, // 569 难道 · 难道你不知道？
  { word: 'zuowei', example: 's-zuowei-pengyou-wo-xiang-bang-ni' }, // 570 作为 · 作为朋友，我想帮你。
  { word: 'qiguai', example: 's-qiguai-ta-zenme-hai-mei-lai' }, // 571 奇怪 · 奇怪，他怎么还没来？
  { word: 'sheng-born', example: 's-ni-shi-na-nian-sheng-de' }, // 572 生 · 你是哪年生的？
  { word: 'you-up-to', example: 's-you-ni-jueding' }, // 573 由 · 由你决定。
  { word: 'nan-male', example: 's-nan-cesuo-zai-nar' }, // 574 男 · 男厕所在哪儿？
  { word: 'jile', example: 's-zhege-cai-haochi-jile' }, // 575 极了 · 这个菜好吃极了。
  { word: 'tongyi', example: 's-ni-tongyi-ma' }, // 576 同意 · 你同意吗？
  { word: 'youxi', example: 's-women-wan-ge-youxi-ba' }, // 578 游戏 · 我们玩个游戏吧。
  { word: 'bangmang', example: 's-yao-wo-bangmang-ma' }, // 579 帮忙 · 要我帮忙吗？
  { word: 'zhi-point', example: 's-ni-zhi-de-shi-shei' }, // 580 指 · 你指的是谁？
  { word: 'weixian', example: 's-xiaoxin-weixian' }, // 581 危险 · 小心，危险！
  { word: 'taoyan', example: 's-wo-taoyan-deng-ren' }, // 582 讨厌 · 我讨厌等人。
  { word: 'cengjing', example: 's-wo-cengjing-zhu-zai-zhongguo' }, // 583 曾经 · 我曾经住在中国。
  { word: 'yanjing', example: 's-ta-de-yanjing-hen-piaoliang' }, // 584 眼睛 · 她的眼睛很漂亮。
  { word: 'waimian', example: 's-waimian-hen-leng' }, // 585 外面 · 外面很冷。
  { word: 'guojia', example: 's-ni-quguo-ji-ge-guojia' }, // 587 国家 · 你去过几个国家？
  { word: 'kanshangqu', example: 's-ni-kanshangqu-hen-lei' }, // 588 看上去 · 你看上去很累。
  { word: 'zongtong', example: 's-ta-xiang-dang-zongtong' }, // 589 总统 · 他想当总统。
  { word: 'jian-room', example: 's-wo-yao-yi-jian-fang' }, // 590 间 · 我要一间房。
  { word: 'shanghai-harm', example: 's-wo-bu-xiang-shanghai-ni' }, // 591 伤害 · 我不想伤害你。
  { word: 'kongzhi', example: 's-ni-kongzhi-yixia-ziji' }, // 592 控制 · 你控制一下自己！
  { word: 'zuijin', example: 's-ni-zuijin-mang-ma' }, // 593 最近 · 你最近忙吗？
  { word: 'shengyin', example: 's-shengyin-tai-da-le' }, // 594 声音 · 声音太大了。
  { word: 'zao-ohno', example: 's-zao-le-wo-wang-le' }, // 595 糟 · 糟了，我忘了！
  { word: 'kuaile', example: 's-shengri-kuaile' }, // 596 快乐 · 生日快乐！
  { word: 'tou-steal', example: 's-shei-tou-le-wo-de-che' }, // 597 偷 · 谁偷了我的车？
  { word: 'shou-song', example: 's-wo-hen-xihuan-zhe-shou-ge' }, // 598 首 · 我很喜欢这首歌。
  { word: 'keai', example: 's-ni-nuer-hao-keai' }, // 599 可爱 · 你女儿好可爱！
  { word: 'xing-wake', example: 's-ni-xing-le' }, // 604 醒 · 你醒了？
  { word: 'fen', example: 's-cha-wu-fen-ba-dian' }, // 605 分 · 差五分八点。
  { word: 'wancheng', example: 's-wo-zhongyu-wancheng-le' }, // 606 完成 · 我终于完成了！
  { word: 'bu-measure', example: 's-zhe-bu-dianying-hen-haokan' }, // 607 部 · 这部电影很好看。
  { word: 'zuowan', example: 's-zuowan-ni-qu-nar-le' }, // 608 昨晚 · 昨晚你去哪儿了？
  { word: 'yiyuan', example: 's-yiyuan-zai-nar' }, // 610 医院 · 医院在哪儿？
  { word: 'buxing', example: 's-zheyang-buxing' }, // 611 不行 · 这样不行。
  { word: 'ban', example: 's-xianzai-san-dian-ban' }, // 612 半 · 现在三点半。
  { word: 'eryi', example: 's-wo-zhishi-wenwen-eryi' }, // 613 而已 · 我只是问问而已。
  { word: 'shangmian', example: 's-shu-zai-zhuozi-shangmian' }, // 614 上面 · 书在桌子上面。
  { word: 'yangzi', example: 's-wo-xihuan-ni-xiao-de-yangzi' }, // 615 样子 · 我喜欢你笑的样子。
  { word: 'shao-few', example: 's-jintian-ren-hen-shao' }, // 616 少 · 今天人很少。
  { word: 'youqu', example: 's-zhe-ben-shu-hen-youqu' }, // 617 有趣 · 这本书很有趣。
  { word: 'ti-mention', example: 's-ni-bie-zai-ti-le' }, // 618 提 · 你别再提了。
  { word: 'meiguanxi', example: 's-meiguanxi-wo-deng-ni' }, // 619 没关系 · 没关系，我等你。
  { word: 'zhende', example: 's-zhende-ma' }, // 622 真的 · 真的吗？
  { word: 'bufen', example: 's-zhe-bufen-wo-bu-dong' }, // 623 部分 · 这部分我不懂。
  { word: 'yaoqiu', example: 's-ni-de-yaoqiu-tai-gao-le' }, // 624 要求 · 你的要求太高了。
  { word: 'zaogao', example: 's-jintian-zhen-zaogao' }, // 625 糟糕 · 今天真糟糕。
  { word: 'chule', example: 's-chule-wo-dajia-dou-qu-le' }, // 626 除了 · 除了我，大家都去了。
  { word: 'rongyi', example: 's-zhege-hen-rongyi' }, // 627 容易 · 这个很容易。
  { word: 'baochi', example: 's-baochi-lianxi' }, // 628 保持 · 保持联系！
  { word: 'suiran', example: 's-suiran-hen-gui-danshi-hen-haochi' }, // 629 虽然 · 虽然很贵，但是很好吃。
  { word: 'ban-handle', example: 's-zhe-jian-shi-wo-lai-ban' }, // 630 办 · 这件事我来办。
  { word: 'jiao-teach', example: 's-ni-neng-jiao-wo-ma' }, // 631 教 · 你能教我吗？
  { word: 'xiangdao', example: 's-wo-mei-xiangdao' }, // 632 想到 · 我没想到。
  { word: 'lijie', example: 's-wo-lijie-ni' }, // 633 理解 · 我理解你。
  { word: 'jia-add', example: 's-wo-xiang-jia-ni-weixin' }, // 635 加 · 我想加你微信。
  { word: 'lian-face', example: 's-ni-de-lian-zenme-hong-le' }, // 636 脸 · 你的脸怎么红了？
  { word: 'jiandan', example: 's-zhege-wenti-hen-jiandan' }, // 637 简单 · 这个问题很简单。
  { word: 'butong', example: 's-zhe-liang-ge-you-shenme-butong' }, // 638 不同 · 这两个有什么不同？
  { word: 'fumu', example: 's-wo-fumu-zhu-zai-xibanya' }, // 640 父母 · 我父母住在西班牙。
  { word: 'zhong-heavy', example: 's-zhege-xiangzi-hen-zhong' }, // 641 重 · 这个箱子很重。
  { word: 'shishi', example: 's-zhe-shi-shishi' }, // 644 事实 · 这是事实。
  { word: 'feiji', example: 's-feiji-ji-dian-dao' }, // 645 飞机 · 飞机几点到？
  { word: 'jiating', example: 's-jiating-bi-gongzuo-zhongyao' }, // 646 家庭 · 家庭比工作重要。
  { word: 'zhuang-pretend', example: 's-bie-zhuang-le' }, // 648 装 · 别装了！
  { word: 'mimi', example: 's-zhe-shi-women-de-mimi' }, // 649 秘密 · 这是我们的秘密。
  { word: 'dakai', example: 's-ni-neng-dakai-chuanghu-ma' }, // 652 打开 · 你能打开窗户吗？
  { word: 'jiancha', example: 's-wo-qu-yiyuan-jiancha-yixia' }, // 654 检查 · 我去医院检查一下。
  { word: 'zaoshang', example: 's-wo-zaoshang-he-kafei' }, // 655 早上 · 我早上喝咖啡。
  { word: 'wanxiao', example: 's-bie-shengqi-kai-ge-wanxiao' }, // 656 玩笑 · 别生气，开个玩笑。
  { word: 'renwu', example: 's-jintian-de-renwu-wancheng-le' }, // 657 任务 · 今天的任务完成了。
  { word: 'zhuan-turn', example: 's-wang-you-zhuan' }, // 660 转 · 往右转。
  { word: 'zhidao-until', example: 's-zhidao-jintian-wo-hai-jide' }, // 662 直到 · 直到今天我还记得。
  { word: 'jinzhang', example: 's-bie-jinzhang' }, // 663 紧张 · 别紧张！
  { word: 'n2', example: 's-wo-zhu-er-lou' }, // 664 二 · 我住二楼。
  { word: 'jianzhi', example: 's-zhe-jianzhi-tai-bang-le' }, // 665 简直 · 这简直太棒了！
  { word: 'fangqi', example: 's-bie-fangqi' }, // 666 放弃 · 别放弃！
  { word: 'dianshi', example: 's-wo-zai-kan-dianshi' }, // 668 电视 · 我在看电视。
  { word: 'qiang-strong', example: 's-ta-bi-wo-qiang' }, // 669 强 · 他比我强。
  { word: 'buhaoyisi', example: 's-buhaoyisi-wo-lai-wan-le' }, // 670 不好意思 · 不好意思，我来晚了。
  { word: 'dagai', example: 's-dagai-wu-fenzhong' }, // 671 大概 · 大概五分钟。
  { word: 'dique', example: 's-ta-dique-hen-mang' }, // 672 的确 · 他的确很忙。
  { word: 'yao-medicine', example: 's-ni-chi-yao-le-ma' }, // 674 药 · 你吃药了吗？
  { word: 'huidao', example: 's-wo-gang-huidao-jia' }, // 675 回到 · 我刚回到家。
  { word: 'nanhai', example: 's-shi-nanhai-haishi-nuhai' }, // 676 男孩 · 是男孩还是女孩？
  { word: 'yinyue', example: 's-wo-xihuan-ting-yinyue' }, // 677 音乐 · 我喜欢听音乐。
  { word: 'shenti', example: 's-shenti-zui-zhongyao' }, // 678 身体 · 身体最重要。
  { word: 'xue-blood', example: 's-ni-liu-xue-le' }, // 679 血 · 你流血了！
  { word: 'liuxia', example: 's-qing-liuxia-ni-de-dianhua' }, // 680 留下 · 请留下你的电话。
  { word: 'fangshi', example: 's-zhe-shi-wo-de-lianxi-fangshi' }, // 681 方式 · 这是我的联系方式。
  { word: 'shang-wound', example: 's-ta-shang-de-hen-zhong' }, // 682 伤 · 他伤得很重。
  { word: 'guai-blame', example: 's-bie-guai-wo' }, // 683 怪 · 别怪我！
  { word: 'meiyuan', example: 's-ni-you-meiyuan-ma' }, // 684 美元 · 你有美元吗？
  { word: 'du-read', example: 's-zhege-zi-zenme-du' }, // 686 读 · 这个字怎么读？
  { word: 'zhebian', example: 's-qing-zhebian-zou' }, // 687 这边 · 请这边走。
  { word: 'chongxin', example: 's-women-chongxin-kaishi-ba' }, // 688 重新 · 我们重新开始吧。
  { word: 'qiao-look', example: 's-ni-qiao-ta-lai-le' }, // 689 瞧 · 你瞧，他来了。
  { word: 'fengkuang', example: 's-zhe-tai-fengkuang-le' }, // 690 疯狂 · 这太疯狂了！
  { word: 'shoudao', example: 's-ni-shoudao-wo-de-xinxi-le-ma' }, // 691 收到 · 你收到我的信息了吗？
  { word: 'qizhong', example: 's-qizhong-yige-shi-wo-de' }, // 692 其中 · 其中一个是我的。
  { word: 'pian-slice', example: 's-zhege-yao-yi-ci-chi-liang-pian' }, // 693 片 · 这个药一次吃两片。
  { word: 'xiangfa', example: 's-ni-you-shenme-xiangfa' }, // 694 想法 · 你有什么想法？
  { word: 'jiali', example: 's-jiali-mei-ren' }, // 696 家里 · 家里没人。
  { word: 'hei-black', example: 's-wo-de-mao-shi-hei-de' }, // 697 黑 · 我的猫是黑的。
  { word: 'haiyao', example: 's-ni-hai-yao-shenme' }, // 699 还要 · 你还要什么？
];
