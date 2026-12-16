import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 401–550: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-016-essentials-to-1000.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── 401 从来 ──
  {
    id: 'conglai',
    hanzi: '从来',
    pinyin: 'cóng lái',
    kind: 'word',
    meaning: { es: 'desde siempre; nunca (con 不/没)', en: 'always, all along; never (with 不/没)' },
    note: {
      es: '从 (desde) + 来: «desde siempre». Va con negación: 从来不 = nunca (por costumbre), 从来没 = nunca (hasta hoy).',
      en: '从 (from) + 来 (come): "all along". With a negative: 从来不 = never (as a habit), 从来没 = never (so far).',
    },
  },
  {
    id: 's-wo-conglai-mei-qu-guo-zhongguo',
    hanzi: '我从来没去过中国。',
    pinyin: 'wǒ cóng lái méi qù guo Zhōng guó',
    kind: 'sentence',
    tokens: ['我', '从来', '没', '去', '过', '中国'],
    meaning: { es: 'Nunca he estado en China.', en: "I've never been to China." },
  },
  // ── 402 总是 ──
  {
    id: 'zongshi',
    hanzi: '总是',
    pinyin: 'zǒng shì',
    kind: 'word',
    meaning: { es: 'siempre (por costumbre)', en: 'always, all the time' },
    note: {
      es: 'La forma larga de 总, con el mismo sentido. Muchas veces suena a queja, como nuestro «siempre igual».',
      en: 'The full form of 总, same meaning. It often sounds like a complaint.',
    },
  },
  {
    id: 's-ta-zongshi-chidao',
    hanzi: '他总是迟到。',
    pinyin: 'tā zǒng shì chí dào',
    kind: 'sentence',
    tokens: ['他', '总是', '迟到'],
    meaning: { es: 'Siempre llega tarde.', en: "He's always late." },
  },
  // ── 403 嘴 ──
  {
    id: 'zui-mouth',
    hanzi: '嘴',
    pinyin: 'zuǐ',
    kind: 'word',
    meaning: { es: 'boca (palabra de diario)', en: 'mouth (everyday word)' },
    note: {
      es: '口 es la boca escrita y el radical; la boca de la cara, al hablar, es 嘴. 闭嘴！ = ¡cállate! (muy brusco).',
      en: '口 is the written form and the radical; the mouth on your face, in speech, is 嘴. 闭嘴！ = shut up! (very rude).',
    },
  },
  {
    id: 's-ni-zui-zhen-tian',
    hanzi: '你嘴真甜！',
    pinyin: 'nǐ zuǐ zhēn tián',
    kind: 'sentence',
    tokens: ['你', '嘴', '真', '甜'],
    meaning: { es: '¡Qué zalamero eres!', en: "You're such a sweet-talker!" },
  },
  // ── 404 跳 ──
  {
    id: 'tiao-jump',
    hanzi: '跳',
    pinyin: 'tiào',
    kind: 'word',
    meaning: { es: 'saltar', en: 'to jump' },
    note: {
      es: 'A la izquierda, 足 (pie), como en 跑. 跳舞 = bailar, literalmente «saltar baile».',
      en: 'On the left is 足 (foot), as in 跑. 跳舞 = to dance, literally "jump a dance".',
    },
  },
  {
    id: 's-ta-tiao-de-hen-gao',
    hanzi: '他跳得很高。',
    pinyin: 'tā tiào de hěn gāo',
    kind: 'sentence',
    tokens: ['他', '跳', '得', '很', '高'],
    meaning: { es: 'Salta muy alto.', en: 'He can jump really high.' },
  },
  // ── 405 拜托 ──
  {
    id: 'baituo',
    hanzi: '拜托',
    pinyin: 'bài tuō',
    kind: 'word',
    meaning: { es: '¡porfa! (un favor); ¡anda ya!', en: "I'm asking you! (a favor); come on!" },
    note: {
      es: 'Para pedir un favor: 拜托你了 = «cuento contigo». Solo y con fastidio, 拜托！ es «¡anda ya!».',
      en: 'To ask a favor: 拜托你了 = "I\'m counting on you". Said alone with a sigh, 拜托！ = "oh, come on!".',
    },
  },
  {
    id: 's-baituo-ni-le',
    hanzi: '拜托你了！',
    pinyin: 'bài tuō nǐ le',
    kind: 'sentence',
    tokens: ['拜托', '你', '了'],
    meaning: { es: '¡Cuento contigo!', en: "I'm counting on you!" },
  },
  // ── 406 女儿 ──
  {
    id: 'nuer',
    hanzi: '女儿',
    pinyin: 'nǚ ér',
    kind: 'word',
    meaning: { es: 'hija', en: 'daughter' },
    note: {
      es: '女 (mujer) + 儿 (niño). Ya conoces 儿子, «hijo».',
      en: '女 (female) + 儿 (child). You know 儿子, "son".',
    },
  },
  {
    id: 's-wo-nuer-wu-sui',
    hanzi: '我女儿五岁。',
    pinyin: 'wǒ nǚ ér wǔ suì',
    kind: 'sentence',
    tokens: ['我', '女儿', '五', '岁'],
    meaning: { es: 'Mi hija tiene cinco años.', en: 'My daughter is five.' },
  },
  // ── 407 抓 ──
  {
    id: 'zhua',
    hanzi: '抓',
    pinyin: 'zhuā',
    kind: 'word',
    meaning: { es: 'agarrar, pillar', en: 'to grab, catch' },
    note: {
      es: '扌 (mano) + 爪 (garra): piensa en una mano que agarra como una zarpa.',
      en: '扌 (hand) + 爪 (claw): think of a hand grabbing like a claw.',
    },
  },
  {
    id: 's-ta-bei-zhua-le',
    hanzi: '他被抓了。',
    pinyin: 'tā bèi zhuā le',
    kind: 'sentence',
    tokens: ['他', '被', '抓', '了'],
    meaning: { es: 'Lo han pillado.', en: 'He got caught.' },
  },
  // ── 408 小姐 ──
  {
    id: 'xiaojie',
    hanzi: '小姐',
    pinyin: 'xiǎo jiě',
    kind: 'word',
    meaning: { es: 'señorita', en: 'miss, young lady' },
    note: {
      es: '小 (pequeña) + 姐 (hermana mayor). 王小姐 = la señorita Wang. Para llamar a una camarera, mejor 服务员: 小姐 a secas puede sonar mal.',
      en: '小 (little) + 姐 (older sister). 王小姐 = Miss Wang. To call a waitress, use 服务员: a bare 小姐 can sound off.',
    },
  },
  {
    id: 's-zhang-xiaojie-zai-ma',
    hanzi: '张小姐在吗？',
    pinyin: 'Zhāng xiǎo jiě zài ma',
    kind: 'sentence',
    tokens: ['张', '小姐', '在', '吗'],
    meaning: { es: '¿Está la señorita Zhang?', en: 'Is Ms. Zhang in?' },
  },
  // ── 409 动 ──
  {
    id: 'dong-move',
    hanzi: '动',
    pinyin: 'dòng',
    kind: 'word',
    meaning: { es: 'moverse', en: 'to move' },
    note: {
      es: 'A la derecha, 力 (fuerza): moverse cuesta fuerza. Está en 动物, «animal»: lo que se mueve.',
      en: 'On the right is 力 (strength): moving takes strength. It is in 动物, "animal": the thing that moves.',
    },
  },
  {
    id: 's-bie-dong',
    hanzi: '别动！',
    pinyin: 'bié dòng',
    kind: 'sentence',
    tokens: ['别', '动'],
    meaning: { es: '¡No te muevas!', en: "Don't move!" },
  },
  // ── 410 赢 ──
  {
    id: 'ying-win',
    hanzi: '赢',
    pinyin: 'yíng',
    kind: 'word',
    meaning: { es: 'ganar (un juego)', en: 'to win' },
    note: {
      es: 'Ganar un partido o una apuesta. Ganar dinero trabajando es otra palabra, 赚. Lo contrario: 输, perder.',
      en: 'To win a game or a bet. Earning money is another word, 赚. The opposite: 输, to lose.',
    },
  },
  {
    id: 's-women-ying-le',
    hanzi: '我们赢了！',
    pinyin: 'wǒ men yíng le',
    kind: 'sentence',
    tokens: ['我们', '赢', '了'],
    meaning: { es: '¡Hemos ganado!', en: 'We won!' },
  },
  // ── 411 消息 ──
  {
    id: 'xiaoxi',
    hanzi: '消息',
    pinyin: 'xiāo xi',
    kind: 'word',
    meaning: { es: 'noticia', en: 'news' },
    note: {
      es: 'Noticias de alguien o de algo, y también un mensaje en el móvil. Las noticias de la tele son 新闻.',
      en: 'News about someone or something, and also a message on your phone. TV news is 新闻.',
    },
  },
  {
    id: 's-wo-you-ge-hao-xiaoxi',
    hanzi: '我有个好消息。',
    pinyin: 'wǒ yǒu ge hǎo xiāo xi',
    kind: 'sentence',
    tokens: ['我', '有', '个', '好', '消息'],
    meaning: { es: 'Tengo una buena noticia.', en: "I've got some good news." },
  },
  // ── 412 女 ──
  {
    id: 'nu-female',
    hanzi: '女',
    pinyin: 'nǚ',
    kind: 'word',
    meaning: { es: 'femenino', en: 'female' },
    note: {
      es: 'En los huesos oraculares es una mujer arrodillada. Va dentro de 她, 好 y 妈. 女的 = una mujer.',
      en: 'In oracle bone script it is a kneeling woman. It sits inside 她, 好 and 妈. 女的 = a woman.',
    },
  },
  {
    id: 's-shi-nan-de-haishi-nu-de',
    hanzi: '是男的还是女的？',
    pinyin: 'shì nán de hái shi nǚ de',
    kind: 'sentence',
    tokens: ['是', '男', '的', '还是', '女', '的'],
    meaning: { es: '¿Era un hombre o una mujer?', en: 'Was it a man or a woman?' },
  },
  // ── 416 队 ──
  {
    id: 'dui-team',
    hanzi: '队',
    pinyin: 'duì',
    kind: 'word',
    meaning: { es: 'equipo; cola', en: 'team; line' },
    note: {
      es: 'Un grupo en fila: un equipo o una cola. 排队 = hacer cola, algo que harás mucho en China.',
      en: 'A group in a line: a team or a queue. 排队 = to stand in line.',
    },
  },
  {
    id: 's-ni-xihuan-nage-dui',
    hanzi: '你喜欢哪个队？',
    pinyin: 'nǐ xǐ huan nǎ ge duì',
    kind: 'sentence',
    tokens: ['你', '喜欢', '哪个', '队'],
    meaning: { es: '¿De qué equipo eres?', en: 'Which team do you support?' },
  },
  // ── 418 房子 ──
  {
    id: 'fangzi',
    hanzi: '房子',
    pinyin: 'fáng zi',
    kind: 'word',
    meaning: { es: 'casa, piso (la vivienda)', en: 'house, apartment' },
    note: {
      es: 'El edificio donde vives, casa o piso. El hogar, con la familia dentro, es 家.',
      en: 'The building you live in, house or apartment. Home, with the family in it, is 家.',
    },
  },
  {
    id: 's-tamen-mai-le-fangzi',
    hanzi: '他们买了房子。',
    pinyin: 'tā men mǎi le fáng zi',
    kind: 'sentence',
    tokens: ['他们', '买', '了', '房子'],
    meaning: { es: 'Se han comprado una casa.', en: 'They bought a house.' },
  },
  // ── 419 拉 ──
  {
    id: 'la-pull',
    hanzi: '拉',
    pinyin: 'lā',
    kind: 'word',
    meaning: { es: 'tirar (de)', en: 'to pull' },
    note: {
      es: 'En las puertas chinas verás 推 (empujar) y 拉 (tirar). Lleva 扌, la mano.',
      en: 'On Chinese doors you will see 推 (push) and 拉 (pull). It has 扌, the hand.',
    },
  },
  {
    id: 's-bie-la-wo',
    hanzi: '别拉我！',
    pinyin: 'bié lā wǒ',
    kind: 'sentence',
    tokens: ['别', '拉', '我'],
    meaning: { es: '¡Deja de tirar de mí!', en: 'Stop pulling me!' },
  },
  // ── 420 衣服 ──
  {
    id: 'yifu',
    hanzi: '衣服',
    pinyin: 'yī fu',
    kind: 'word',
    meaning: { es: 'ropa', en: 'clothes' },
    note: {
      es: '衣 es «prenda»; pegado a la izquierda se vuelve 衤, como en 被. El 服 va átono.',
      en: '衣 means "garment"; squeezed to the left it becomes 衤, as in 被. 服 is toneless.',
    },
  },
  {
    id: 's-wo-qu-mai-yifu',
    hanzi: '我去买衣服。',
    pinyin: 'wǒ qù mǎi yī fu',
    kind: 'sentence',
    tokens: ['我', '去', '买', '衣服'],
    meaning: { es: 'Me voy a comprar ropa.', en: "I'm going clothes shopping." },
  },
  // ── 421 听说 ──
  {
    id: 'tingshuo',
    hanzi: '听说',
    pinyin: 'tīng shuō',
    kind: 'word',
    meaning: { es: 'he oído que, dicen que', en: 'I hear that, they say' },
    note: {
      es: '听 (oír) + 说 (decir): «oír decir». Va al principio: 听说… = «me han dicho que…».',
      en: '听 (hear) + 说 (say): "hear it said". It goes first: 听说… = "word is…".',
    },
  },
  {
    id: 's-tingshuo-ni-yao-jiehun-le',
    hanzi: '听说你要结婚了？',
    pinyin: 'tīng shuō nǐ yào jié hūn le',
    kind: 'sentence',
    tokens: ['听说', '你', '要', '结婚', '了'],
    meaning: { es: 'Me han dicho que te casas, ¿no?', en: "I hear you're getting married?" },
  },
  // ── 422 救 ──
  {
    id: 'jiu-save',
    hanzi: '救',
    pinyin: 'jiù',
    kind: 'word',
    meaning: { es: 'salvar, rescatar', en: 'to save, rescue' },
    note: {
      es: '救命！ = ¡socorro!, literalmente «¡salva (mi) vida!». La ambulancia es 救护车.',
      en: '救命！ = help!, literally "save (my) life!". An ambulance is 救护车.',
    },
  },
  {
    id: 's-ni-jiu-le-wo',
    hanzi: '你救了我！',
    pinyin: 'nǐ jiù le wǒ',
    kind: 'sentence',
    tokens: ['你', '救', '了', '我'],
    meaning: { es: '¡Me has salvado!', en: 'You saved me!' },
  },
  // ── 423 参加 ──
  {
    id: 'canjia',
    hanzi: '参加',
    pinyin: 'cān jiā',
    kind: 'word',
    meaning: { es: 'participar en, ir a', en: 'to take part in, attend' },
    note: {
      es: 'Para eventos: bodas, fiestas, reuniones, partidos. 参加婚礼 = ir a una boda.',
      en: 'For events: weddings, parties, meetings, games. 参加婚礼 = to go to a wedding.',
    },
  },
  {
    id: 's-ni-yao-canjia-bisai-ma',
    hanzi: '你要参加比赛吗？',
    pinyin: 'nǐ yào cān jiā bǐ sài ma',
    kind: 'sentence',
    tokens: ['你', '要', '参加', '比赛', '吗'],
    meaning: { es: '¿Te vas a presentar a la competición?', en: 'Are you entering the competition?' },
  },
  // ── 424 办法 ──
  {
    id: 'banfa',
    hanzi: '办法',
    pinyin: 'bàn fǎ',
    kind: 'word',
    meaning: { es: 'manera, solución', en: 'way, solution' },
    note: {
      es: '没办法 = «qué le vamos a hacer»: la frase china para encogerse de hombros.',
      en: '没办法 = "nothing we can do": the Chinese shrug.',
    },
  },
  {
    id: 's-wo-you-banfa',
    hanzi: '我有办法！',
    pinyin: 'wǒ yǒu bàn fǎ',
    kind: 'sentence',
    tokens: ['我', '有', '办法'],
    meaning: { es: '¡Yo sé cómo arreglarlo!', en: 'I know a way!' },
  },
  // ── 425 睡 ──
  {
    id: 'shui-sleep',
    hanzi: '睡',
    pinyin: 'shuì',
    kind: 'word',
    meaning: { es: 'dormir', en: 'to sleep' },
    note: {
      es: '目 (ojo) + 垂 (caer): párpados que se caen. Irse a dormir es 睡觉, y ahí 觉 se lee jiào.',
      en: '目 (eye) + 垂 (droop): drooping eyelids. Going to bed is 睡觉, where 觉 is read jiào.',
    },
  },
  {
    id: 's-ni-shui-le-ma',
    hanzi: '你睡了吗？',
    pinyin: 'nǐ shuì le ma',
    kind: 'sentence',
    tokens: ['你', '睡', '了', '吗'],
    meaning: { es: '¿Ya te has dormido?', en: 'Are you asleep yet?' },
  },
  // ── 426 唯一 ──
  {
    id: 'weiyi',
    hanzi: '唯一',
    pinyin: 'wéi yī',
    kind: 'word',
    meaning: { es: 'único', en: 'only, sole' },
    note: {
      es: '唯 (solo) + 一 (uno): «solo uno». Delante del sustantivo lleva 的.',
      en: '唯 (only) + 一 (one): "just one". Before a noun it takes 的.',
    },
  },
  {
    id: 's-zhe-shi-weiyi-de-banfa',
    hanzi: '这是唯一的办法。',
    pinyin: 'zhè shì wéi yī de bàn fǎ',
    kind: 'sentence',
    tokens: ['这', '是', '唯一', '的', '办法'],
    meaning: { es: 'Es la única manera.', en: "It's the only way." },
  },
  // ── 427 回去 ──
  {
    id: 'huiqu',
    hanzi: '回去',
    pinyin: 'huí qu',
    kind: 'word',
    meaning: { es: 'volver (allí)', en: 'to go back (there)' },
    note: {
      es: '回 (volver) + 去 (alejarse): volver a donde estabas. Hacia quien habla es 回来.',
      en: '回 (return) + 去 (away): go back to where you were. Toward the speaker it is 回来.',
    },
  },
  {
    id: 's-women-huiqu-ba',
    hanzi: '我们回去吧。',
    pinyin: 'wǒ men huí qu ba',
    kind: 'sentence',
    tokens: ['我们', '回去', '吧'],
    meaning: { es: 'Volvamos.', en: "Let's go back." },
  },
  // ── 428 人们 ──
  {
    id: 'renmen',
    hanzi: '人们',
    pinyin: 'rén men',
    kind: 'word',
    meaning: { es: 'la gente', en: 'people (in general)' },
    note: {
      es: '人 + 们: la gente en general. Para el grupo que tienes delante se dice 大家.',
      en: '人 + 们: people in general. For the group in front of you, say 大家.',
    },
  },
  {
    id: 's-xianzai-renmen-dou-yong-weixin',
    hanzi: '现在人们都用微信。',
    pinyin: 'xiàn zài rén men dōu yòng Wēi xìn',
    kind: 'sentence',
    tokens: ['现在', '人们', '都', '用', '微信'],
    meaning: { es: 'Hoy en día todo el mundo usa WeChat.', en: 'Everyone uses WeChat these days.' },
  },
  // ── 429 晚 ──
  {
    id: 'wan-late',
    hanzi: '晚',
    pinyin: 'wǎn',
    kind: 'word',
    meaning: { es: 'tarde (no a tiempo)', en: 'late' },
    note: {
      es: 'Ojo: es la «tarde» de llegar tarde; la tarde del día es 下午. Ya lo has visto en 晚上, y lo verás en 晚安.',
      en: 'Late, as in not on time. You have seen it in 晚上 (evening), and you will meet it in 晚安 (good night).',
    },
  },
  {
    id: 's-yijing-hen-wan-le',
    hanzi: '已经很晚了。',
    pinyin: 'yǐ jīng hěn wǎn le',
    kind: 'sentence',
    tokens: ['已经', '很', '晚', '了'],
    meaning: { es: 'Ya es muy tarde.', en: "It's already late." },
  },
  // ── 431 闭 ──
  {
    id: 'bi-close',
    hanzi: '闭',
    pinyin: 'bì',
    kind: 'word',
    meaning: { es: 'cerrar (ojos, boca)', en: 'to close (eyes, mouth)' },
    note: {
      es: 'Una puerta 门 con algo dentro: primero fue «cerrar la puerta».',
      en: 'A door 门 with something in it: it first meant "shut the door".',
    },
  },
  {
    id: 's-bi-shang-yanjing',
    hanzi: '闭上眼睛。',
    pinyin: 'bì shang yǎn jing',
    kind: 'sentence',
    tokens: ['闭', '上', '眼睛'],
    meaning: { es: 'Cierra los ojos.', en: 'Close your eyes.' },
  },
  // ── 432 选择 ──
  {
    id: 'xuanze',
    hanzi: '选择',
    pinyin: 'xuǎn zé',
    kind: 'word',
    meaning: { es: 'elegir; opción', en: 'to choose; choice' },
    note: {
      es: '选 (escoger) + 择 (escoger): la misma idea dos veces. Es verbo y sustantivo.',
      en: '选 (pick) + 择 (pick): the same idea twice. Both verb and noun.',
    },
  },
  {
    id: 's-wo-meiyou-xuanze',
    hanzi: '我没有选择。',
    pinyin: 'wǒ méi yǒu xuǎn zé',
    kind: 'sentence',
    tokens: ['我', '没有', '选择'],
    meaning: { es: 'No me queda otra.', en: 'I have no choice.' },
  },
  // ── 433 坏 ──
  {
    id: 'huai-bad',
    hanzi: '坏',
    pinyin: 'huài',
    kind: 'word',
    meaning: { es: 'malo; estropeado', en: 'bad; broken' },
    note: {
      es: 'La h es una jota suave: «juai». 坏了 = se ha estropeado; 坏人 = mala persona.',
      en: "坏了 = it's broken; 坏人 = a bad guy. The opposite of 好.",
    },
  },
  {
    id: 's-wo-de-shouji-huai-le',
    hanzi: '我的手机坏了。',
    pinyin: 'wǒ de shǒu jī huài le',
    kind: 'sentence',
    tokens: ['我', '的', '手机', '坏', '了'],
    meaning: { es: 'Se me ha estropeado el móvil.', en: "My phone's broken." },
  },
  // ── 434 原因 ──
  {
    id: 'yuanyin',
    hanzi: '原因',
    pinyin: 'yuán yīn',
    kind: 'word',
    meaning: { es: 'motivo, causa', en: 'reason, cause' },
    note: {
      es: 'Comparte 因 con 因为 (porque): 因为 lo explica, 原因 le pone nombre.',
      en: 'It shares 因 with 因为 (because): 因为 explains, 原因 names it.',
    },
  },
  {
    id: 's-yuanyin-hen-jiandan',
    hanzi: '原因很简单。',
    pinyin: 'yuán yīn hěn jiǎn dān',
    kind: 'sentence',
    tokens: ['原因', '很', '简单'],
    meaning: { es: 'El motivo es muy sencillo.', en: 'The reason is simple.' },
  },
  // ── 435 下去 ──
  {
    id: 'xiaqu',
    hanzi: '下去',
    pinyin: 'xià qu',
    kind: 'word',
    meaning: { es: 'bajar (alejándose); seguir', en: 'to go down; to go on' },
    note: {
      es: '下 (abajo) + 去 (alejarse). Detrás de un verbo es «seguir»: 说下去 = sigue hablando.',
      en: '下 (down) + 去 (away). After a verb it means "keep on": 说下去 = go on, keep talking.',
    },
  },
  {
    id: 's-ni-xian-xiaqu-ba',
    hanzi: '你先下去吧。',
    pinyin: 'nǐ xiān xià qu ba',
    kind: 'sentence',
    tokens: ['你', '先', '下去', '吧'],
    meaning: { es: 'Baja tú primero.', en: 'You go down first.' },
  },
  // ── 436 受 ──
  {
    id: 'shou-bear',
    hanzi: '受',
    pinyin: 'shòu',
    kind: 'word',
    meaning: { es: 'aguantar, sufrir', en: 'to bear, suffer' },
    note: {
      es: '受不了 = no lo aguanto. 受伤 = hacerse daño.',
      en: "受不了 = I can't stand it. 受伤 = to get hurt.",
    },
  },
  {
    id: 's-wo-shou-gou-le',
    hanzi: '我受够了！',
    pinyin: 'wǒ shòu gòu le',
    kind: 'sentence',
    tokens: ['我', '受', '够', '了'],
    meaning: { es: '¡Estoy harto!', en: "I've had enough!" },
  },
  // ── 437 连 ──
  {
    id: 'lian-even',
    hanzi: '连',
    pinyin: 'lián',
    kind: 'word',
    meaning: { es: 'hasta, ni siquiera (连…都)', en: 'even (连…都)' },
    note: {
      es: '连…都… = «hasta…»; con negación, «ni siquiera…». También es «unir»: piensa en carros 车 en fila.',
      en: '连…都… = "even…". It also means "to link": think of carts 车 in a row.',
    },
  },
  {
    id: 's-lian-wo-dou-bu-zhidao',
    hanzi: '连我都不知道。',
    pinyin: 'lián wǒ dōu bù zhī dao',
    kind: 'sentence',
    tokens: ['连', '我', '都', '不', '知道'],
    meaning: { es: 'Ni siquiera yo lo sé.', en: "Even I don't know." },
  },
  // ── 438 好好 ──
  {
    id: 'haohao',
    hanzi: '好好',
    pinyin: 'hǎo hǎo',
    kind: 'word',
    meaning: { es: 'bien, como es debido', en: 'properly, really well' },
    note: {
      es: '好 doblado y delante del verbo es «bien, a conciencia»: 好好学 = estudia en serio.',
      en: 'Doubled and placed before a verb, 好 means "properly, really well": 好好学 = study hard.',
    },
  },
  {
    id: 's-haohao-xiuxi',
    hanzi: '好好休息。',
    pinyin: 'hǎo hǎo xiū xi',
    kind: 'sentence',
    tokens: ['好好', '休息'],
    meaning: { es: 'Descansa bien.', en: 'Get some good rest.' },
  },
  // ── 439 全 ──
  {
    id: 'quan-whole',
    hanzi: '全',
    pinyin: 'quán',
    kind: 'word',
    meaning: { es: 'todo, completo', en: 'all, whole' },
    note: {
      es: 'Delante del verbo es «todo»: 全对 = todo correcto. Está en 安全 y 完全.',
      en: 'Before a verb it means "all": 全对 = all correct. It is in 安全 and 完全.',
    },
  },
  {
    id: 's-wo-quan-wang-le',
    hanzi: '我全忘了！',
    pinyin: 'wǒ quán wàng le',
    kind: 'sentence',
    tokens: ['我', '全', '忘', '了'],
    meaning: { es: '¡Se me ha olvidado todo!', en: "I've forgotten all of it!" },
  },
  // ── 440 确实 ──
  {
    id: 'queshi',
    hanzi: '确实',
    pinyin: 'què shí',
    kind: 'word',
    meaning: { es: 'efectivamente, la verdad', en: 'indeed, truly' },
    note: {
      es: 'Para dar la razón: 确实！ = «¡pues sí!». 确 es el mismo de 确定.',
      en: 'For agreeing: 确实！ = "true!". 确 is the one in 确定.',
    },
  },
  {
    id: 's-zhege-queshi-bucuo',
    hanzi: '这个确实不错。',
    pinyin: 'zhè ge què shí bú cuò',
    kind: 'sentence',
    tokens: ['这个', '确实', '不错'],
    meaning: { es: 'Pues sí, está muy bien.', en: 'This really is pretty good.' },
  },
  // ── 441 挺 ──
  {
    id: 'ting-quite',
    hanzi: '挺',
    pinyin: 'tǐng',
    kind: 'word',
    meaning: { es: 'bastante (coloquial)', en: 'pretty, quite' },
    note: {
      es: 'Más suave que 很, y suele cerrar con 的: 挺贵的 = es bastante caro.',
      en: "Softer than 很, and usually closed with 的: 挺贵的 = it's pretty pricey.",
    },
  },
  {
    id: 's-ting-hao-de',
    hanzi: '挺好的。',
    pinyin: 'tǐng hǎo de',
    kind: 'sentence',
    tokens: ['挺', '好', '的'],
    meaning: { es: 'Bastante bien.', en: 'Pretty good.' },
  },
  // ── 443 水 (course word) ──
  {
    id: 's-wo-yao-yi-ping-shui',
    hanzi: '我要一瓶水。',
    pinyin: 'wǒ yào yì píng shuǐ',
    kind: 'sentence',
    tokens: ['我', '要', '一', '瓶', '水'],
    meaning: { es: 'Una botella de agua, por favor.', en: "I'd like a bottle of water." },
  },
  // ── 446 保证 ──
  {
    id: 'baozheng',
    hanzi: '保证',
    pinyin: 'bǎo zhèng',
    kind: 'word',
    meaning: { es: 'prometer, garantizar', en: 'to promise, guarantee' },
    note: {
      es: '保 (guardar) + 证 (prueba): dar garantías. Más fuerte que un simple «vale».',
      en: '保 (keep safe) + 证 (proof): to guarantee. Stronger than a plain "OK".',
    },
  },
  {
    id: 's-wo-baozheng',
    hanzi: '我保证！',
    pinyin: 'wǒ bǎo zhèng',
    kind: 'sentence',
    tokens: ['我', '保证'],
    meaning: { es: '¡Te lo prometo!', en: 'I promise!' },
  },
  // ── 447 学校 ──
  {
    id: 'xuexiao',
    hanzi: '学校',
    pinyin: 'xué xiào',
    kind: 'word',
    meaning: { es: 'colegio, escuela', en: 'school' },
    note: {
      es: '学 (estudiar) + 校 (escuela). Vale para cualquier centro, del colegio a la universidad.',
      en: '学 (study) + 校 (school). Covers anything from primary school to university.',
    },
  },
  {
    id: 's-wo-qu-xuexiao-jie-haizi',
    hanzi: '我去学校接孩子。',
    pinyin: 'wǒ qù xué xiào jiē hái zi',
    kind: 'sentence',
    tokens: ['我', '去', '学校', '接', '孩子'],
    meaning: { es: 'Voy a recoger a los niños al colegio.', en: "I'm going to pick up the kids from school." },
  },
  // ── 448 卖 ──
  {
    id: 'mai-sell',
    hanzi: '卖',
    pinyin: 'mài',
    kind: 'word',
    meaning: { es: 'vender', en: 'to sell' },
    note: {
      es: '买 mǎi = comprar, 卖 mài = vender: solo cambia el tono. El de vender lleva algo más encima (十).',
      en: '买 mǎi = buy, 卖 mài = sell: only the tone changes. Sell has something extra on top (十).',
    },
  },
  {
    id: 's-zhege-zenme-mai',
    hanzi: '这个怎么卖？',
    pinyin: 'zhè ge zěn me mài',
    kind: 'sentence',
    tokens: ['这个', '怎么', '卖'],
    meaning: { es: '¿A cuánto está esto?', en: 'How much for this one?' },
  },
  // ── 449 信 ──
  {
    id: 'xin-believe',
    hanzi: '信',
    pinyin: 'xìn',
    kind: 'word',
    meaning: { es: 'creer; carta', en: 'to believe; letter' },
    note: {
      es: '亻 (persona) + 言 (palabra): fiarse de la palabra de alguien. También es «carta», y está en 微信.',
      en: '亻 (person) + 言 (word): trusting someone\'s word. It also means "letter", and it is in 微信.',
    },
  },
  {
    id: 's-wo-bu-xin',
    hanzi: '我不信。',
    pinyin: 'wǒ bú xìn',
    kind: 'sentence',
    tokens: ['我', '不', '信'],
    meaning: { es: 'No me lo creo.', en: "I don't believe it." },
  },
  // ── 450 接受 ──
  {
    id: 'jieshou',
    hanzi: '接受',
    pinyin: 'jiē shòu',
    kind: 'word',
    meaning: { es: 'aceptar', en: 'to accept' },
    note: {
      es: '接 (recibir, ya lo conoces) + 受 (recibir, aguantar): coger lo que te llega.',
      en: '接 (receive, which you know) + 受 (receive, bear): take what comes to you.',
    },
  },
  {
    id: 's-wo-bu-neng-jieshou',
    hanzi: '我不能接受。',
    pinyin: 'wǒ bù néng jiē shòu',
    kind: 'sentence',
    tokens: ['我', '不能', '接受'],
    meaning: { es: 'No lo puedo aceptar.', en: "I can't accept that." },
  },
  // ── 451 改变 ──
  {
    id: 'gaibian',
    hanzi: '改变',
    pinyin: 'gǎi biàn',
    kind: 'word',
    meaning: { es: 'cambiar (algo)', en: 'to change (something)' },
    note: {
      es: '改 (corregir) + 变 (cambiar). 变 es cambiar por sí solo; 改变 es cambiar algo: un plan, una idea, la vida.',
      en: '改 (correct) + 变 (change). 变 is changing by itself; 改变 is changing something: a plan, a mind, a life.',
    },
  },
  {
    id: 's-wo-gaibian-zhuyi-le',
    hanzi: '我改变主意了。',
    pinyin: 'wǒ gǎi biàn zhǔ yi le',
    kind: 'sentence',
    tokens: ['我', '改变', '主意', '了'],
    meaning: { es: 'He cambiado de idea.', en: "I've changed my mind." },
  },
  // ── 452 舞 ──
  {
    id: 'wu-dance',
    hanzi: '舞',
    pinyin: 'wǔ',
    kind: 'word',
    meaning: { es: 'baile', en: 'dance' },
    note: {
      es: 'Casi siempre con 跳 delante: 跳舞 = bailar, «saltar baile». Entre los dos cabe 个: 跳个舞.',
      en: 'Nearly always after 跳: 跳舞 = to dance, "jump a dance". 个 can slip in between: 跳个舞.',
    },
  },
  {
    id: 's-women-tiao-ge-wu-ba',
    hanzi: '我们跳个舞吧？',
    pinyin: 'wǒ men tiào ge wǔ ba',
    kind: 'sentence',
    tokens: ['我们', '跳', '个', '舞', '吧'],
    meaning: { es: '¿Bailamos?', en: 'Shall we dance?' },
  },
  // ── 453 看来 ──
  {
    id: 'kanlai',
    hanzi: '看来',
    pinyin: 'kàn lái',
    kind: 'word',
    meaning: { es: 'por lo visto', en: 'apparently, so it seems' },
    note: {
      es: '看 (mirar) + 来: «a la vista de esto». Saca una conclusión de lo que ves.',
      en: '看 (look) + 来: "judging by this". It draws a conclusion from what you see.',
    },
  },
  {
    id: 's-kanlai-ni-hen-mang',
    hanzi: '看来你很忙。',
    pinyin: 'kàn lái nǐ hěn máng',
    kind: 'sentence',
    tokens: ['看来', '你', '很', '忙'],
    meaning: { es: 'Por lo visto estás muy liado.', en: "Looks like you're busy." },
  },
  // ── 454 高 ──
  {
    id: 'gao-tall',
    hanzi: '高',
    pinyin: 'gāo',
    kind: 'word',
    meaning: { es: 'alto', en: 'tall, high' },
    note: {
      es: 'Es el dibujo de una torre alta. 高兴 (contento) es, literalmente, «alto de ánimo».',
      en: 'It is a drawing of a tall tower. 高兴 (glad) is literally "high spirits".',
    },
  },
  {
    id: 's-ni-duo-gao',
    hanzi: '你多高？',
    pinyin: 'nǐ duō gāo',
    kind: 'sentence',
    tokens: ['你', '多', '高'],
    meaning: { es: '¿Cuánto mides?', en: 'How tall are you?' },
  },
  // ── 455 麻烦 ──
  {
    id: 'mafan',
    hanzi: '麻烦',
    pinyin: 'má fan',
    kind: 'word',
    meaning: { es: 'lío, molestia; molestar', en: 'hassle; to bother' },
    note: {
      es: 'Ya conoces 麻 (má). 麻烦你… = «¿te importaría…?», para pedir un favor con educación.',
      en: 'You know 麻 (má). 麻烦你… = "would you mind…?", a polite way to ask a favor.',
    },
  },
  {
    id: 's-tai-mafan-le',
    hanzi: '太麻烦了！',
    pinyin: 'tài má fan le',
    kind: 'sentence',
    tokens: ['太', '麻烦', '了'],
    meaning: { es: '¡Qué lío!', en: 'What a hassle!' },
  },
  // ── 456 出现 ──
  {
    id: 'chuxian',
    hanzi: '出现',
    pinyin: 'chū xiàn',
    kind: 'word',
    meaning: { es: 'aparecer', en: 'to appear, show up' },
    note: {
      es: '出 (salir) + 现 (mostrarse), el mismo 现 de 现在.',
      en: '出 (come out) + 现 (show), the same 现 as in 现在.',
    },
  },
  {
    id: 's-ta-zhongyu-chuxian-le',
    hanzi: '他终于出现了！',
    pinyin: 'tā zhōng yú chū xiàn le',
    kind: 'sentence',
    tokens: ['他', '终于', '出现', '了'],
    meaning: { es: '¡Por fin ha aparecido!', en: 'He finally showed up!' },
  },
  // ── 457 打算 ──
  {
    id: 'dasuan',
    hanzi: '打算',
    pinyin: 'dǎ suàn',
    kind: 'word',
    meaning: { es: 'pensar (hacer), tener intención', en: 'to plan to, intend' },
    note: {
      es: 'Para planes propios: 我打算… = «pienso…, tengo idea de…». Más de andar por casa que 计划.',
      en: 'For your own plans: 我打算… = "I\'m planning to…". More casual than 计划.',
    },
  },
  {
    id: 's-ni-dasuan-qu-nar',
    hanzi: '你打算去哪儿？',
    pinyin: 'nǐ dǎ suàn qù nǎ r',
    kind: 'sentence',
    tokens: ['你', '打算', '去', '哪儿'],
    meaning: { es: '¿Adónde piensas ir?', en: 'Where are you planning to go?' },
  },
  // ── 458 电影 ──
  {
    id: 'dianying',
    hanzi: '电影',
    pinyin: 'diàn yǐng',
    kind: 'word',
    meaning: { es: 'película', en: 'movie' },
    note: {
      es: '电 (eléctrico) + 影 (sombra): «sombras eléctricas». El cine es 电影院.',
      en: '电 (electric) + 影 (shadow): "electric shadows". A movie theater is 电影院.',
    },
  },
  {
    id: 's-ni-xihuan-kan-dianying-ma',
    hanzi: '你喜欢看电影吗？',
    pinyin: 'nǐ xǐ huan kàn diàn yǐng ma',
    kind: 'sentence',
    tokens: ['你', '喜欢', '看', '电影', '吗'],
    meaning: { es: '¿Te gusta el cine?', en: 'Do you like watching movies?' },
  },
  // ── 459 试 ──
  {
    id: 'shi-try',
    hanzi: '试',
    pinyin: 'shì',
    kind: 'word',
    meaning: { es: 'probar', en: 'to try' },
    note: {
      es: 'Probar ropa, comida o algo nuevo. 试试看 = prueba, a ver qué tal.',
      en: 'Try out clothes, food or anything new. 试试看 = give it a go.',
    },
  },
  {
    id: 's-wo-xiang-shi-yixia-zhe-jian',
    hanzi: '我想试一下这件。',
    pinyin: 'wǒ xiǎng shì yí xià zhè jiàn',
    kind: 'sentence',
    tokens: ['我', '想', '试', '一下', '这', '件'],
    meaning: { es: 'Me gustaría probarme esta.', en: "I'd like to try this one on." },
  },
  // ── 460 身上 ──
  {
    id: 'shenshang',
    hanzi: '身上',
    pinyin: 'shēn shang',
    kind: 'word',
    meaning: { es: 'encima (lo que llevas)', en: 'on you (on your body)' },
    note: {
      es: '身 (cuerpo) + 上 (sobre): lo que llevas encima.',
      en: '身 (body) + 上 (on): what you carry on you.',
    },
  },
  {
    id: 's-wo-shenshang-mei-qian',
    hanzi: '我身上没钱。',
    pinyin: 'wǒ shēn shang méi qián',
    kind: 'sentence',
    tokens: ['我', '身上', '没', '钱'],
    meaning: { es: 'No llevo dinero encima.', en: "I don't have any money on me." },
  },
  // ── 461 房间 ──
  {
    id: 'fangjian',
    hanzi: '房间',
    pinyin: 'fáng jiān',
    kind: 'word',
    meaning: { es: 'habitación', en: 'room' },
    note: {
      es: '房 (casa) + 间 (espacio): el espacio de dentro. Lleva el mismo 房 que 房子.',
      en: '房 (house) + 间 (space): the space inside. Same 房 as in 房子.',
    },
  },
  {
    id: 's-hai-you-fangjian-ma',
    hanzi: '还有房间吗？',
    pinyin: 'hái yǒu fáng jiān ma',
    kind: 'sentence',
    tokens: ['还有', '房间', '吗'],
    meaning: { es: '¿Les quedan habitaciones?', en: 'Do you have any rooms left?' },
  },
  // ── 462 美 ──
  {
    id: 'mei-beautiful',
    hanzi: '美',
    pinyin: 'měi',
    kind: 'word',
    meaning: { es: 'bello, precioso', en: 'beautiful, lovely' },
    note: {
      es: 'El 美 de 美国: el nombre imita el sonido de «Amé-rica» y de paso dice «país bello». 美女 = guapa.',
      en: 'The 美 in 美国: the name echoes "A-me-rica" and means "beautiful country". 美女 = pretty girl.',
    },
  },
  {
    id: 's-zher-zhen-mei',
    hanzi: '这儿真美！',
    pinyin: 'zhè r zhēn měi',
    kind: 'sentence',
    tokens: ['这儿', '真', '美'],
    meaning: { es: '¡Qué bonito es esto!', en: "It's so beautiful here!" },
  },
  // ── 463 不管 ──
  {
    id: 'buguan',
    hanzi: '不管',
    pinyin: 'bù guǎn',
    kind: 'word',
    meaning: { es: 'da igual, sea como sea', en: 'no matter (what)' },
    note: {
      es: '不 + 管 (ocuparse): «sin importar». Suele llevar 都 detrás: 不管…都….',
      en: '不 + 管 (care about): "regardless". Usually followed by 都: 不管…都….',
    },
  },
  {
    id: 's-buguan-zenmeyang-wo-dou-qu',
    hanzi: '不管怎么样，我都去。',
    pinyin: 'bù guǎn zěn me yàng wǒ dōu qù',
    kind: 'sentence',
    tokens: ['不管', '怎么样', '我', '都', '去'],
    meaning: { es: 'Pase lo que pase, yo voy.', en: "No matter what, I'm going." },
  },
  // ── 464 书 ──
  {
    id: 'shu-book',
    hanzi: '书',
    pinyin: 'shū',
    kind: 'word',
    meaning: { es: 'libro', en: 'book' },
    note: {
      es: '看书 = leer, literalmente «mirar libros». Se cuentan con 本: 一本书.',
      en: '看书 = to read, literally "look at books". Counted with 本: 一本书.',
    },
  },
  {
    id: 's-ni-zai-kan-shenme-shu',
    hanzi: '你在看什么书？',
    pinyin: 'nǐ zài kàn shén me shū',
    kind: 'sentence',
    tokens: ['你', '在', '看', '什么', '书'],
    meaning: { es: '¿Qué libro estás leyendo?', en: 'What book are you reading?' },
  },
  // ── 465 特别 ──
  {
    id: 'tebie',
    hanzi: '特别',
    pinyin: 'tè bié',
    kind: 'word',
    meaning: { es: 'especial; especialmente', en: 'special; especially' },
    note: {
      es: '特 (especial) + 别 (distinto). Delante de un adjetivo es un «muy» con fuerza: 特别好 = buenísimo.',
      en: '特 (special) + 别 (different). Before an adjective it is a strong "very": 特别好 = super good.',
    },
  },
  {
    id: 's-jintian-tebie-leng',
    hanzi: '今天特别冷。',
    pinyin: 'jīn tiān tè bié lěng',
    kind: 'sentence',
    tokens: ['今天', '特别', '冷'],
    meaning: { es: 'Hoy hace un frío tremendo.', en: "It's really cold today." },
  },
  // ── 466 注意 ──
  {
    id: 'zhuyi-attention',
    hanzi: '注意',
    pinyin: 'zhù yì',
    kind: 'word',
    meaning: { es: 'prestar atención, fijarse', en: 'to pay attention, watch' },
    note: {
      es: '注 (verter) + 意 (mente): «poner la mente en algo». En los carteles, 注意 = ¡atención!',
      en: '注 (pour) + 意 (mind): "pour your mind into it". On signs, 注意 = caution!',
    },
  },
  {
    id: 's-zhuyi-anquan',
    hanzi: '注意安全！',
    pinyin: 'zhù yì ān quán',
    kind: 'sentence',
    tokens: ['注意', '安全'],
    meaning: { es: '¡Ve con cuidado!', en: 'Stay safe!' },
  },
  // ── 467 球 ──
  {
    id: 'qiu-ball',
    hanzi: '球',
    pinyin: 'qiú',
    kind: 'word',
    meaning: { es: 'pelota, balón', en: 'ball' },
    note: {
      es: 'Cualquier pelota y cualquier deporte de pelota. 足球 = fútbol, literalmente «pelota de pie».',
      en: 'Any ball, and any ball game. 足球 = soccer, literally "foot ball". 篮球 = basketball.',
    },
  },
  {
    id: 's-ba-qiu-gei-wo',
    hanzi: '把球给我！',
    pinyin: 'bǎ qiú gěi wǒ',
    kind: 'sentence',
    tokens: ['把', '球', '给', '我'],
    meaning: { es: '¡Pásame la pelota!', en: 'Pass me the ball!' },
  },
  // ── 468 查 ──
  {
    id: 'cha-check',
    hanzi: '查',
    pinyin: 'chá',
    kind: 'word',
    meaning: { es: 'buscar (un dato), comprobar', en: 'to look up, check' },
    note: {
      es: 'Buscar datos: en el móvil, en un mapa, en el diccionario. Suena igual que 茶, té.',
      en: 'To look up information: on your phone, a map, a dictionary. Sounds just like 茶, tea.',
    },
  },
  {
    id: 's-bang-wo-cha-yixia',
    hanzi: '帮我查一下。',
    pinyin: 'bāng wǒ chá yí xià',
    kind: 'sentence',
    tokens: ['帮', '我', '查', '一下'],
    meaning: { es: '¿Me lo miras?', en: 'Can you look it up for me?' },
  },
  // ── 469 忘 ──
  {
    id: 'wang-forget',
    hanzi: '忘',
    pinyin: 'wàng',
    kind: 'word',
    meaning: { es: 'olvidar', en: 'to forget' },
    note: {
      es: '亡 (irse) sobre 心 (corazón): piensa en algo que se ha ido del corazón.',
      en: '亡 (gone) over 心 (heart): think of something gone from the heart.',
    },
  },
  {
    id: 's-bie-wang-le',
    hanzi: '别忘了！',
    pinyin: 'bié wàng le',
    kind: 'sentence',
    tokens: ['别', '忘', '了'],
    meaning: { es: '¡Que no se te olvide!', en: "Don't forget!" },
  },
  // ── 470 甚至 ──
  {
    id: 'shenzhi',
    hanzi: '甚至',
    pinyin: 'shèn zhì',
    kind: 'word',
    meaning: { es: 'incluso, es más', en: 'even, to the point of' },
    note: {
      es: 'Sube un escalón más: 甚至 + lo más sorprendente. Algo más culto que 连…都.',
      en: 'Takes it one step further: 甚至 + the most surprising bit. A bit more formal than 连…都.',
    },
  },
  {
    id: 's-ta-shenzhi-bu-zhidao-wo-de-mingzi',
    hanzi: '他甚至不知道我的名字。',
    pinyin: 'tā shèn zhì bù zhī dao wǒ de míng zi',
    kind: 'sentence',
    tokens: ['他', '甚至', '不', '知道', '我', '的', '名字'],
    meaning: { es: 'Ni siquiera sabe cómo me llamo.', en: "He doesn't even know my name." },
  },
  // ── 471 保护 ──
  {
    id: 'baohu',
    hanzi: '保护',
    pinyin: 'bǎo hù',
    kind: 'word',
    meaning: { es: 'proteger', en: 'to protect' },
    note: {
      es: '保 (guardar) + 护 (cuidar). 保护环境 = proteger el medio ambiente.',
      en: '保 (keep) + 护 (guard). 保护环境 = to protect the environment.',
    },
  },
  {
    id: 's-wo-hui-baohu-ni',
    hanzi: '我会保护你。',
    pinyin: 'wǒ huì bǎo hù nǐ',
    kind: 'sentence',
    tokens: ['我', '会', '保护', '你'],
    meaning: { es: 'Yo te protegeré.', en: "I'll protect you." },
  },
  // ── 472 真正 ──
  {
    id: 'zhenzheng',
    hanzi: '真正',
    pinyin: 'zhēn zhèng',
    kind: 'word',
    meaning: { es: 'auténtico, de verdad', en: 'real, genuine' },
    note: {
      es: '真 (verdadero) + 正 (recto). Va delante del sustantivo con 的: 真正的朋友 = un amigo de verdad.',
      en: '真 (true) + 正 (upright). It goes before the noun with 的: 真正的朋友 = a true friend.',
    },
  },
  {
    id: 's-zhe-cai-shi-zhenzheng-de-zhongguo-cai',
    hanzi: '这才是真正的中国菜。',
    pinyin: 'zhè cái shì zhēn zhèng de Zhōng guó cài',
    kind: 'sentence',
    tokens: ['这', '才', '是', '真正', '的', '中国', '菜'],
    meaning: { es: 'Esto sí que es comida china de verdad.', en: 'Now this is real Chinese food.' },
  },
  // ── 473 结果 ──
  {
    id: 'jieguo',
    hanzi: '结果',
    pinyin: 'jié guǒ',
    kind: 'word',
    meaning: { es: 'resultado; al final', en: 'result; in the end' },
    note: {
      es: '结 (atar) + 果 (fruto): piensa en el fruto que sale al final. En una historia, 结果… = «y al final…».',
      en: '结 (tie) + 果 (fruit): think of the fruit that comes at the end. In a story, 结果… = "and in the end…".',
    },
  },
  {
    id: 's-jieguo-zenmeyang',
    hanzi: '结果怎么样？',
    pinyin: 'jié guǒ zěn me yàng',
    kind: 'sentence',
    tokens: ['结果', '怎么样'],
    meaning: { es: '¿Y cómo salió?', en: 'So how did it turn out?' },
  },
  // ── 474 表现 ──
  {
    id: 'biaoxian',
    hanzi: '表现',
    pinyin: 'biǎo xiàn',
    kind: 'word',
    meaning: { es: 'portarse, rendir', en: 'to behave; to do (well or badly)' },
    note: {
      es: 'Cómo lo haces a ojos de los demás: en el trabajo, en un examen, en un partido.',
      en: 'How you come across: at work, in an exam, in a game.',
    },
  },
  {
    id: 's-ni-biaoxian-de-hen-hao',
    hanzi: '你表现得很好。',
    pinyin: 'nǐ biǎo xiàn de hěn hǎo',
    kind: 'sentence',
    tokens: ['你', '表现', '得', '很', '好'],
    meaning: { es: 'Lo has hecho muy bien.', en: 'You did really well.' },
  },
  // ── 475 拍 ──
  {
    id: 'pai',
    hanzi: '拍',
    pinyin: 'pāi',
    kind: 'word',
    meaning: { es: 'hacer (fotos); dar palmadas', en: 'to take (photos); to pat' },
    note: {
      es: 'Lleva 扌 (mano): dar palmadas. Hoy, sobre todo, 拍照 = hacer fotos, y 拍电影 = rodar.',
      en: 'It has 扌 (hand): to pat, to clap. Today mostly 拍照 = take photos, and 拍电影 = shoot a film.',
    },
  },
  {
    id: 's-keyi-bang-women-pai-zhang-zhaopian-ma',
    hanzi: '可以帮我们拍张照片吗？',
    pinyin: 'kě yǐ bāng wǒ men pāi zhāng zhào piàn ma',
    kind: 'sentence',
    tokens: ['可以', '帮', '我们', '拍', '张', '照片', '吗'],
    meaning: { es: '¿Nos puedes hacer una foto?', en: 'Could you take a picture of us?' },
  },
  // ── 476 其实 ──
  {
    id: 'qishi',
    hanzi: '其实',
    pinyin: 'qí shí',
    kind: 'word',
    meaning: { es: 'en realidad', en: 'actually, in fact' },
    note: {
      es: 'Para corregir o confesar: 其实… = «la verdad es que…».',
      en: 'For correcting or confessing: 其实… = "actually, to be honest…".',
    },
  },
  {
    id: 's-qishi-wo-bu-tai-xihuan',
    hanzi: '其实我不太喜欢。',
    pinyin: 'qí shí wǒ bú tài xǐ huan',
    kind: 'sentence',
    tokens: ['其实', '我', '不', '太', '喜欢'],
    meaning: { es: 'La verdad es que no me gusta mucho.', en: "Actually, I don't really like it." },
  },
  // ── 477 小心 ──
  {
    id: 'xiaoxin',
    hanzi: '小心',
    pinyin: 'xiǎo xīn',
    kind: 'word',
    meaning: { es: '¡cuidado!; tener cuidado', en: 'careful!; to be careful' },
    note: {
      es: 'Literalmente «corazón pequeño»: ir con el corazón encogido. 小心！ a secas = ¡cuidado!',
      en: 'Literally "small heart": go with your heart held tight. A bare 小心！ = watch out!',
    },
  },
  {
    id: 's-xiaoxin-che',
    hanzi: '小心车！',
    pinyin: 'xiǎo xīn chē',
    kind: 'sentence',
    tokens: ['小心', '车'],
    meaning: { es: '¡Cuidado con el coche!', en: 'Watch out for the car!' },
  },
  // ── 478 进来 ──
  {
    id: 'jinlai',
    hanzi: '进来',
    pinyin: 'jìn lai',
    kind: 'word',
    meaning: { es: 'pasar, entrar (aquí)', en: 'to come in (here)' },
    note: {
      es: '进 (entrar) + 来 (hacia aquí). Al que llama a la puerta: 进来！ o 请进.',
      en: '进 (enter) + 来 (toward me). To someone knocking: 进来！ or 请进.',
    },
  },
  {
    id: 's-jinlai-ba',
    hanzi: '进来吧！',
    pinyin: 'jìn lai ba',
    kind: 'sentence',
    tokens: ['进来', '吧'],
    meaning: { es: '¡Pasa!', en: 'Come on in!' },
  },
  // ── 479 路 ──
  {
    id: 'lu-road',
    hanzi: '路',
    pinyin: 'lù',
    kind: 'word',
    meaning: { es: 'camino, calle', en: 'road, way' },
    note: {
      es: 'A la izquierda, 足 (pie): el camino que se pisa. 一路平安 = buen viaje.',
      en: 'On the left is 足 (foot): the road you tread. 一路平安 = have a safe trip.',
    },
  },
  {
    id: 's-wo-bu-renshi-lu',
    hanzi: '我不认识路。',
    pinyin: 'wǒ bú rèn shi lù',
    kind: 'sentence',
    tokens: ['我', '不', '认识', '路'],
    meaning: { es: 'No conozco el camino.', en: "I don't know the way." },
  },
  // ── 480 呆 ──
  {
    id: 'dai-dazed',
    hanzi: '呆',
    pinyin: 'dāi',
    kind: 'word',
    meaning: { es: 'quedarse (= 待); atontado', en: 'to stay (= 待); dazed' },
    note: {
      es: 'Al hablar es lo mismo que 待, «quedarse»: 呆在家 = quedarse en casa. Su primer sentido es «atontado»: 发呆 = quedarse embobado.',
      en: 'In speech it is the same as 待, "to stay": 呆在家 = stay home. Its first sense is "dazed": 发呆 = to zone out.',
    },
  },
  {
    id: 's-ni-jiu-zai-zher-dai-zhe',
    hanzi: '你就在这儿呆着。',
    pinyin: 'nǐ jiù zài zhè r dāi zhe',
    kind: 'sentence',
    tokens: ['你', '就', '在', '这儿', '呆', '着'],
    meaning: { es: 'Tú quédate aquí.', en: 'You stay right here.' },
  },
  // ── 481 四 (course word) ──
  {
    id: 's-women-si-ge-ren',
    hanzi: '我们四个人。',
    pinyin: 'wǒ men sì ge rén',
    kind: 'sentence',
    tokens: ['我们', '四', '个', '人'],
    meaning: { es: 'Somos cuatro.', en: 'There are four of us.' },
  },
  // ── 482 久 ──
  {
    id: 'jiu-long',
    hanzi: '久',
    pinyin: 'jiǔ',
    kind: 'word',
    meaning: { es: 'mucho tiempo', en: 'a long time' },
    note: {
      es: '多久？ = ¿cuánto tiempo? 好久不见！ = ¡cuánto tiempo sin verte!',
      en: '多久？ = how long? 好久不见！ = long time no see!',
    },
  },
  {
    id: 's-women-hen-jiu-mei-jian-le',
    hanzi: '我们很久没见了。',
    pinyin: 'wǒ men hěn jiǔ méi jiàn le',
    kind: 'sentence',
    tokens: ['我们', '很', '久', '没', '见', '了'],
    meaning: { es: 'Hace mucho que no nos vemos.', en: "We haven't seen each other in ages." },
  },
  // ── 483 当时 ──
  {
    id: 'dangshi',
    hanzi: '当时',
    pinyin: 'dāng shí',
    kind: 'word',
    meaning: { es: 'en aquel momento', en: 'at the time' },
    note: {
      es: '当 (en) + 时 (tiempo): un momento ya pasado. Para «ahora», 现在.',
      en: '当 (at) + 时 (time): a moment in the past. For "now", 现在.',
    },
  },
  {
    id: 's-wo-dangshi-bu-zhidao',
    hanzi: '我当时不知道。',
    pinyin: 'wǒ dāng shí bù zhī dao',
    kind: 'sentence',
    tokens: ['我', '当时', '不', '知道'],
    meaning: { es: 'En aquel momento no lo sabía.', en: "I didn't know at the time." },
  },
  // ── 486 只有 ──
  {
    id: 'zhiyou',
    hanzi: '只有',
    pinyin: 'zhǐ yǒu',
    kind: 'word',
    meaning: { es: 'solo hay, solo tener; solo si', en: 'only (have); only if' },
    note: {
      es: '只 (solo) + 有 (haber, tener): 只有一个 = solo hay uno. Con 才 es «solo si»: 只有…才….',
      en: '只 (only) + 有 (have): 只有一个 = there\'s only one. With 才 it means "only if": 只有…才….',
    },
  },
  {
    id: 's-wo-zhiyou-shi-kuai-qian',
    hanzi: '我只有十块钱。',
    pinyin: 'wǒ zhǐ yǒu shí kuài qián',
    kind: 'sentence',
    tokens: ['我', '只有', '十', '块', '钱'],
    meaning: { es: 'Solo tengo diez yuanes.', en: 'I only have ten yuan.' },
  },
  // ── 487 怎么办 ──
  {
    id: 'zenmeban',
    hanzi: '怎么办',
    pinyin: 'zěn me bàn',
    kind: 'word',
    meaning: { es: '¿qué hago?, ¿qué hacemos?', en: 'what do I do?, what now?' },
    note: {
      es: '怎么 (cómo) + 办 (apañar), el mismo 办 de 办法. La frase de cualquier apuro.',
      en: '怎么 (how) + 办 (handle), the 办 in 办法. The phrase for any jam.',
    },
  },
  {
    id: 's-xianzai-zenmeban',
    hanzi: '现在怎么办？',
    pinyin: 'xiàn zài zěn me bàn',
    kind: 'sentence',
    tokens: ['现在', '怎么办'],
    meaning: { es: '¿Y ahora qué hacemos?', en: 'What do we do now?' },
  },
  // ── 488 第 ──
  {
    id: 'di-ordinal',
    hanzi: '第',
    pinyin: 'dì',
    kind: 'word',
    meaning: { es: '(delante de un número: ordinal)', en: '(before a number: ordinal)' },
    note: {
      es: 'Delante de un número lo vuelve ordinal: 第三 = tercero. 第几？ = ¿el número cuántos?',
      en: 'Before a number it makes an ordinal: 第三 = third. 第几？ = which number?',
    },
  },
  {
    id: 's-ni-di-ji-ci-lai-zhongguo',
    hanzi: '你第几次来中国？',
    pinyin: 'nǐ dì jǐ cì lái Zhōng guó',
    kind: 'sentence',
    tokens: ['你', '第', '几', '次', '来', '中国'],
    meaning: { es: '¿Cuántas veces has venido ya a China?', en: 'How many times have you been to China now?' },
  },
  // ── 489 马 (course word) ──
  {
    id: 's-zhe-pi-ma-hao-piaoliang',
    hanzi: '这匹马好漂亮！',
    pinyin: 'zhè pǐ mǎ hǎo piào liang',
    kind: 'sentence',
    tokens: ['这', '匹', '马', '好', '漂亮'],
    meaning: { es: '¡Qué caballo tan bonito!', en: 'What a beautiful horse!' },
    note: {
      es: '匹 es el clasificador de los caballos.',
      en: '匹 is the measure word for horses.',
    },
  },
  // ── 490 讲 ──
  {
    id: 'jiang-tell',
    hanzi: '讲',
    pinyin: 'jiǎng',
    kind: 'word',
    meaning: { es: 'contar, explicar', en: 'to tell, explain' },
    note: {
      es: 'Como 说, pero para contar o explicar algo largo: un cuento, una clase. En el sur se usa para todo: 讲中文.',
      en: 'Like 说, but for telling or explaining something longer: a story, a lesson. In the south it is used for everything: 讲中文.',
    },
  },
  {
    id: 's-gei-wo-jiang-ge-gushi-ba',
    hanzi: '给我讲个故事吧。',
    pinyin: 'gěi wǒ jiǎng ge gù shi ba',
    kind: 'sentence',
    tokens: ['给', '我', '讲', '个', '故事', '吧'],
    meaning: { es: 'Cuéntame un cuento.', en: 'Tell me a story.' },
  },
  // ── 491 绝对 ──
  {
    id: 'juedui',
    hanzi: '绝对',
    pinyin: 'jué duì',
    kind: 'word',
    meaning: { es: 'totalmente, sin duda', en: 'absolutely' },
    note: {
      es: 'Piensa en 绝 (extremo) + 对 (correcto): «correcto del todo». 绝对不 = ni de broma.',
      en: 'Think of 绝 (utmost) + 对 (right): "right to the utmost". 绝对不 = no way.',
    },
  },
  {
    id: 's-juedui-buxing',
    hanzi: '绝对不行！',
    pinyin: 'jué duì bù xíng',
    kind: 'sentence',
    tokens: ['绝对', '不行'],
    meaning: { es: '¡Ni hablar!', en: 'Absolutely not!' },
  },
  // ── 494 进去 ──
  {
    id: 'jinqu',
    hanzi: '进去',
    pinyin: 'jìn qu',
    kind: 'word',
    meaning: { es: 'entrar (allí)', en: 'to go in (there)' },
    note: {
      es: '进 (entrar) + 去 (alejándote). Si entras hacia quien habla, 进来.',
      en: '进 (enter) + 去 (away from me). Entering toward the speaker is 进来.',
    },
  },
  {
    id: 's-wo-keyi-jinqu-ma',
    hanzi: '我可以进去吗？',
    pinyin: 'wǒ kě yǐ jìn qu ma',
    kind: 'sentence',
    tokens: ['我', '可以', '进去', '吗'],
    meaning: { es: '¿Puedo entrar?', en: 'Can I go in?' },
  },
  // ── 495 至少 ──
  {
    id: 'zhishao',
    hanzi: '至少',
    pinyin: 'zhì shǎo',
    kind: 'word',
    meaning: { es: 'por lo menos', en: 'at least' },
    note: {
      es: '至 (llegar a) + 少 (poco): «llegar, como poco, a…».',
      en: '至 (reach) + 少 (few): "at the very fewest".',
    },
  },
  {
    id: 's-zhishao-yao-yige-xiaoshi',
    hanzi: '至少要一个小时。',
    pinyin: 'zhì shǎo yào yí ge xiǎo shí',
    kind: 'sentence',
    tokens: ['至少', '要', '一个', '小时'],
    meaning: { es: 'Se tarda por lo menos una hora.', en: 'It takes at least an hour.' },
  },
  // ── 496 律师 ──
  {
    id: 'lushi',
    hanzi: '律师',
    pinyin: 'lǜ shī',
    kind: 'word',
    meaning: { es: 'abogado', en: 'lawyer' },
    note: {
      es: '律 (ley) + 师 (maestro), el mismo 师 de 老师.',
      en: '律 (law) + 师 (master), the same 师 as in 老师.',
    },
  },
  {
    id: 's-ta-shi-lushi',
    hanzi: '她是律师。',
    pinyin: 'tā shì lǜ shī',
    kind: 'sentence',
    tokens: ['她', '是', '律师'],
    meaning: { es: 'Es abogada.', en: "She's a lawyer." },
  },
  // ── 498 整个 ──
  {
    id: 'zhengge',
    hanzi: '整个',
    pinyin: 'zhěng gè',
    kind: 'word',
    meaning: { es: 'el… entero', en: 'the whole…' },
    note: {
      es: '整 = entero, completo. 整个晚上 = toda la noche.',
      en: '整 = whole, complete. 整个晚上 = the whole evening.',
    },
  },
  {
    id: 's-wo-zhengge-zhoumo-dou-zai-jia',
    hanzi: '我整个周末都在家。',
    pinyin: 'wǒ zhěng gè zhōu mò dōu zài jiā',
    kind: 'sentence',
    tokens: ['我', '整个', '周末', '都', '在', '家'],
    meaning: { es: 'Me he pasado todo el fin de semana en casa.', en: 'I was home the whole weekend.' },
  },
  // ── 499 听到 ──
  {
    id: 'tingdao',
    hanzi: '听到',
    pinyin: 'tīng dào',
    kind: 'word',
    meaning: { es: 'oír (llegar a oír)', en: 'to hear, catch (a sound)' },
    note: {
      es: '听 es escuchar; 听到 es oír de verdad. Igual que 看 y 看到.',
      en: '听 is to listen; 听到 is to actually hear. Just like 看 and 看到.',
    },
  },
  {
    id: 's-ni-tingdao-le-ma',
    hanzi: '你听到了吗？',
    pinyin: 'nǐ tīng dào le ma',
    kind: 'sentence',
    tokens: ['你', '听到', '了', '吗'],
    meaning: { es: '¿Lo has oído?', en: 'Did you hear that?' },
  },
  // ── 500 表演 ──
  {
    id: 'biaoyan',
    hanzi: '表演',
    pinyin: 'biǎo yǎn',
    kind: 'word',
    meaning: { es: 'actuar; espectáculo', en: 'to perform; performance' },
    note: {
      es: '表 (mostrar) + 演 (representar): lo que se hace en un escenario.',
      en: '表 (show) + 演 (act out): whatever happens on a stage.',
    },
  },
  {
    id: 's-biaoyan-kaishi-le',
    hanzi: '表演开始了！',
    pinyin: 'biǎo yǎn kāi shǐ le',
    kind: 'sentence',
    tokens: ['表演', '开始', '了'],
    meaning: { es: '¡Empieza la función!', en: "The show's starting!" },
  },
  // ── 501 正在 ──
  {
    id: 'zhengzai',
    hanzi: '正在',
    pinyin: 'zhèng zài',
    kind: 'word',
    meaning: { es: 'estar (haciendo) ahora', en: 'in the middle of (-ing)' },
    note: {
      es: '正 (justo) + 在 (estar): «justo ahora». 正在 + verbo = estar + -ando.',
      en: '正 (just) + 在 (be at): "right now". 正在 + verb = be …-ing.',
    },
  },
  {
    id: 's-wo-zhengzai-chifan',
    hanzi: '我正在吃饭。',
    pinyin: 'wǒ zhèng zài chī fàn',
    kind: 'sentence',
    tokens: ['我', '正在', '吃饭'],
    meaning: { es: 'Estoy comiendo.', en: "I'm eating right now." },
  },
  // ── 504 笑 ──
  {
    id: 'xiao-laugh',
    hanzi: '笑',
    pinyin: 'xiào',
    kind: 'word',
    meaning: { es: 'reír, sonreír', en: 'to laugh, smile' },
    note: {
      es: 'Arriba lleva ⺮ (bambú): piensa en cañas que se doblan con el viento, como alguien muerto de risa.',
      en: '⺮ (bamboo) on top: think of canes bending in the wind, like someone doubled up laughing.',
    },
  },
  {
    id: 's-ni-xiao-shenme',
    hanzi: '你笑什么？',
    pinyin: 'nǐ xiào shén me',
    kind: 'sentence',
    tokens: ['你', '笑', '什么'],
    meaning: { es: '¿De qué te ríes?', en: 'What are you laughing at?' },
  },
  // ── 505 选 ──
  {
    id: 'xuan-pick',
    hanzi: '选',
    pinyin: 'xuǎn',
    kind: 'word',
    meaning: { es: 'escoger', en: 'to pick' },
    note: {
      es: 'Escoger entre varias cosas. Más corto y coloquial que 选择.',
      en: 'To pick from several things. Shorter and more casual than 选择.',
    },
  },
  {
    id: 's-ni-xuan-ba',
    hanzi: '你选吧！',
    pinyin: 'nǐ xuǎn ba',
    kind: 'sentence',
    tokens: ['你', '选', '吧'],
    meaning: { es: '¡Elige tú!', en: 'You pick!' },
  },
  // ── 506 感到 ──
  {
    id: 'gandao',
    hanzi: '感到',
    pinyin: 'gǎn dào',
    kind: 'word',
    meaning: { es: 'sentir (una emoción)', en: 'to feel (an emotion)' },
    note: {
      es: 'Algo más formal que 觉得. Va con lo que sientes: 感到高兴, 感到累.',
      en: 'A bit more formal than 觉得. It takes the feeling: 感到高兴, 感到累.',
    },
  },
  {
    id: 's-wo-wei-ni-gandao-gaoxing',
    hanzi: '我为你感到高兴。',
    pinyin: 'wǒ wèi nǐ gǎn dào gāo xìng',
    kind: 'sentence',
    tokens: ['我', '为', '你', '感到', '高兴'],
    meaning: { es: 'Me alegro por ti.', en: "I'm happy for you." },
  },
  // ── 507 那边 ──
  {
    id: 'nabian',
    hanzi: '那边',
    pinyin: 'nà biān',
    kind: 'word',
    meaning: { es: 'allí, ese lado', en: 'over there, that side' },
    note: {
      es: '那 (aquel) + 边 (lado). Al teléfono, 你那边 = donde estás tú.',
      en: '那 (that) + 边 (side). On the phone, 你那边 = where you are.',
    },
  },
  {
    id: 's-ni-nabian-ji-dian',
    hanzi: '你那边几点？',
    pinyin: 'nǐ nà biān jǐ diǎn',
    kind: 'sentence',
    tokens: ['你', '那边', '几', '点'],
    meaning: { es: '¿Qué hora es allí?', en: 'What time is it where you are?' },
  },
  // ── 510 故事 ──
  {
    id: 'gushi',
    hanzi: '故事',
    pinyin: 'gù shi',
    kind: 'word',
    meaning: { es: 'historia, cuento', en: 'story' },
    note: {
      es: '故 (antiguo) + 事 (asunto): piensa en «cosas de antes». El 事 va átono.',
      en: '故 (old) + 事 (matter): think of "things from before". 事 is toneless here.',
    },
  },
  {
    id: 's-zhege-gushi-shi-zhende',
    hanzi: '这个故事是真的。',
    pinyin: 'zhè ge gù shi shì zhēn de',
    kind: 'sentence',
    tokens: ['这个', '故事', '是', '真的'],
    meaning: { es: 'Esta historia es verdad.', en: 'This story is true.' },
  },
  // ── 511 疯 ──
  {
    id: 'feng-crazy',
    hanzi: '疯',
    pinyin: 'fēng',
    kind: 'word',
    meaning: { es: 'loco', en: 'crazy' },
    note: {
      es: '疒, la marca de las enfermedades, con 风 (viento) dentro: piensa en un viento que te vuelve loco.',
      en: '疒, the sickness mark, around 风 (wind): think of a wind that drives you mad.',
    },
  },
  {
    id: 's-ni-feng-le-ma',
    hanzi: '你疯了吗？',
    pinyin: 'nǐ fēng le ma',
    kind: 'sentence',
    tokens: ['你', '疯', '了', '吗'],
    meaning: { es: '¿Estás loco?', en: 'Are you crazy?' },
  },
  // ── 512 换 ──
  {
    id: 'huan-swap',
    hanzi: '换',
    pinyin: 'huàn',
    kind: 'word',
    meaning: { es: 'cambiar (por otro)', en: 'to swap, exchange' },
    note: {
      es: 'Cambiar una cosa por otra: dinero, ropa, de sitio. Suena como «Juan», con la h de jota suave.',
      en: 'Swap one thing for another: money, clothes, seats. 换车 = to change trains or buses.',
    },
  },
  {
    id: 's-wo-xiang-huan-ge-fangjian',
    hanzi: '我想换个房间。',
    pinyin: 'wǒ xiǎng huàn ge fáng jiān',
    kind: 'sentence',
    tokens: ['我', '想', '换', '个', '房间'],
    meaning: { es: 'Quiero cambiar de habitación.', en: "I'd like to change rooms." },
  },
  // ── 513 结婚 ──
  {
    id: 'jiehun',
    hanzi: '结婚',
    pinyin: 'jié hūn',
    kind: 'word',
    meaning: { es: 'casarse', en: 'to get married' },
    note: {
      es: '结 (atar) + 婚 (matrimonio): «atar el matrimonio». 我结婚了 = estoy casado.',
      en: '结 (tie) + 婚 (marriage): "tie the knot". 我结婚了 = I\'m married.',
    },
  },
  {
    id: 's-ni-jiehun-le-ma',
    hanzi: '你结婚了吗？',
    pinyin: 'nǐ jié hūn le ma',
    kind: 'sentence',
    tokens: ['你', '结婚', '了', '吗'],
    meaning: { es: '¿Estás casado?', en: 'Are you married?' },
  },
  // ── 514 猜 ──
  {
    id: 'cai-guess',
    hanzi: '猜',
    pinyin: 'cāi',
    kind: 'word',
    meaning: { es: 'adivinar', en: 'to guess' },
    note: {
      es: '我猜… = «supongo que…». 猜猜看 = adivina, a ver.',
      en: '我猜… = "I guess…". 猜猜看 = have a guess.',
    },
  },
  {
    id: 's-ni-cai',
    hanzi: '你猜！',
    pinyin: 'nǐ cāi',
    kind: 'sentence',
    tokens: ['你', '猜'],
    meaning: { es: '¡Adivina!', en: 'Guess!' },
  },
  // ── 515 咱们 ──
  {
    id: 'zanmen',
    hanzi: '咱们',
    pinyin: 'zán men',
    kind: 'word',
    meaning: { es: 'nosotros (tú incluido)', en: 'we (including you)' },
    note: {
      es: 'Un «nosotros» que siempre incluye al que escucha; 我们 puede dejarlo fuera. Muy del norte.',
      en: 'A "we" that always includes the listener; 我们 may leave them out. Very northern.',
    },
  },
  {
    id: 's-zanmen-zou-ba',
    hanzi: '咱们走吧！',
    pinyin: 'zán men zǒu ba',
    kind: 'sentence',
    tokens: ['咱们', '走', '吧'],
    meaning: { es: '¡Vámonos!', en: "Let's go!" },
  },
  // ── 516 床 ──
  {
    id: 'chuang-bed',
    hanzi: '床',
    pinyin: 'chuáng',
    kind: 'word',
    meaning: { es: 'cama', en: 'bed' },
    note: {
      es: '广 (techo) con 木 (madera) debajo: piensa en un mueble de madera bajo techo. 起床 = levantarse.',
      en: '广 (roof) over 木 (wood): think of a wooden frame under a roof. 起床 = to get up.',
    },
  },
  {
    id: 's-zhe-zhang-chuang-hen-shufu',
    hanzi: '这张床很舒服。',
    pinyin: 'zhè zhāng chuáng hěn shū fu',
    kind: 'sentence',
    tokens: ['这', '张', '床', '很', '舒服'],
    meaning: { es: 'Esta cama es muy cómoda.', en: 'This bed is really comfy.' },
  },
  // ── 517 处理 ──
  {
    id: 'chuli',
    hanzi: '处理',
    pinyin: 'chǔ lǐ',
    kind: 'word',
    meaning: { es: 'encargarse de, resolver', en: 'to handle, deal with' },
    note: {
      es: 'Aquí 处 se lee chǔ. Para problemas y asuntos: 我来处理 = déjamelo a mí.',
      en: 'Here 处 is read chǔ. For problems and matters: 我来处理 = leave it to me.',
    },
  },
  {
    id: 's-zhe-jian-shi-wo-lai-chuli',
    hanzi: '这件事我来处理。',
    pinyin: 'zhè jiàn shì wǒ lái chǔ lǐ',
    kind: 'sentence',
    tokens: ['这', '件', '事', '我', '来', '处理'],
    meaning: { es: 'De este asunto me encargo yo.', en: "I'll deal with this." },
  },
  // ── 518 妻子 ──
  {
    id: 'qizi',
    hanzi: '妻子',
    pinyin: 'qī zi',
    kind: 'word',
    meaning: { es: 'esposa (formal)', en: 'wife (formal)' },
    note: {
      es: 'La palabra seria. En casa se dice 老婆, y con respeto, 太太.',
      en: 'The formal word. Casually it is 老婆, politely 太太.',
    },
  },
  {
    id: 's-wo-qizi-shi-xibanya-ren',
    hanzi: '我妻子是西班牙人。',
    pinyin: 'wǒ qī zi shì Xī bān yá rén',
    kind: 'sentence',
    tokens: ['我', '妻子', '是', '西班牙', '人'],
    meaning: { es: 'Mi mujer es española.', en: 'My wife is Spanish.' },
  },
  // ── 522 段 ──
  {
    id: 'duan-stretch',
    hanzi: '段',
    pinyin: 'duàn',
    kind: 'word',
    meaning: { es: '(clasificador) tramo, temporada', en: '(measure word) stretch, period' },
    note: {
      es: 'Para trozos de algo que dura o se alarga: 一段时间 = una temporada, 一段路 = un tramo de camino.',
      en: 'For a stretch of something long: 一段时间 = a while, 一段路 = a stretch of road.',
    },
  },
  {
    id: 's-zhe-duan-shijian-wo-hen-mang',
    hanzi: '这段时间我很忙。',
    pinyin: 'zhè duàn shí jiān wǒ hěn máng',
    kind: 'sentence',
    tokens: ['这', '段', '时间', '我', '很', '忙'],
    meaning: { es: 'Estos días estoy muy liado.', en: "I've been really busy lately." },
  },
  // ── 524 刚刚 ──
  {
    id: 'ganggang',
    hanzi: '刚刚',
    pinyin: 'gāng gāng',
    kind: 'word',
    meaning: { es: 'justo ahora, hace nada', en: 'only just' },
    note: {
      es: '刚 doblado: aún más reciente. 他刚刚到 = acaba de llegar ahora mismo.',
      en: "刚 doubled: even more recent. 他刚刚到 = he's only just arrived.",
    },
  },
  {
    id: 's-ta-ganggang-chuqu-le',
    hanzi: '他刚刚出去了。',
    pinyin: 'tā gāng gāng chū qu le',
    kind: 'sentence',
    tokens: ['他', '刚刚', '出去', '了'],
    meaning: { es: 'Acaba de salir.', en: "He's just stepped out." },
  },
  // ── 527 第二 ──
  {
    id: 'dier',
    hanzi: '第二',
    pinyin: 'dì èr',
    kind: 'word',
    meaning: { es: 'segundo', en: 'second' },
    note: {
      es: '第 + 二. Para los ordinales siempre es 二, nunca 两.',
      en: '第 + 二. Ordinals always take 二, never 两.',
    },
  },
  {
    id: 's-zhe-shi-wo-dier-ci-lai',
    hanzi: '这是我第二次来。',
    pinyin: 'zhè shì wǒ dì èr cì lái',
    kind: 'sentence',
    tokens: ['这', '是', '我', '第二', '次', '来'],
    meaning: { es: 'Es la segunda vez que vengo.', en: 'This is my second time here.' },
  },
  // ── 528 努力 ──
  {
    id: 'nuli',
    hanzi: '努力',
    pinyin: 'nǔ lì',
    kind: 'word',
    meaning: { es: 'esforzarse', en: 'to work hard, try hard' },
    note: {
      es: 'Los dos caracteres llevan 力 (fuerza): fuerza por partida doble.',
      en: 'Both characters carry 力 (strength): strength, twice over.',
    },
  },
  {
    id: 's-wo-hui-nuli-de',
    hanzi: '我会努力的。',
    pinyin: 'wǒ huì nǔ lì de',
    kind: 'sentence',
    tokens: ['我', '会', '努力', '的'],
    meaning: { es: 'Me esforzaré.', en: "I'll do my best." },
  },
  // ── 529 害怕 ──
  {
    id: 'haipa',
    hanzi: '害怕',
    pinyin: 'hài pà',
    kind: 'word',
    meaning: { es: 'tener miedo', en: 'to be afraid' },
    note: {
      es: 'La h es una jota suave: «jai pa». 怕 lleva 忄 (corazón) y, solo, ya es «temer».',
      en: '怕 has 忄 (heart) and on its own already means "to fear".',
    },
  },
  {
    id: 's-bie-haipa',
    hanzi: '别害怕。',
    pinyin: 'bié hài pà',
    kind: 'sentence',
    tokens: ['别', '害怕'],
    meaning: { es: 'No tengas miedo.', en: "Don't be scared." },
  },
  // ── 530 酒 ──
  {
    id: 'jiu-alcohol',
    hanzi: '酒',
    pinyin: 'jiǔ',
    kind: 'word',
    meaning: { es: 'alcohol, bebida alcohólica', en: 'alcohol, liquor' },
    note: {
      es: '氵 (líquido) + 酉 (una jarra de barro). Está en 啤酒 y en 酒店, literalmente «tienda de vino».',
      en: '氵 (liquid) + 酉 (a clay jar). It is in 啤酒 and in 酒店, literally "wine shop".',
    },
  },
  {
    id: 's-zhe-shi-shenme-jiu',
    hanzi: '这是什么酒？',
    pinyin: 'zhè shì shén me jiǔ',
    kind: 'sentence',
    tokens: ['这', '是', '什么', '酒'],
    meaning: { es: '¿Qué bebida es esta?', en: 'What kind of drink is this?' },
  },
  // ── 531 发 ──
  {
    id: 'fa-send',
    hanzi: '发',
    pinyin: 'fā',
    kind: 'word',
    meaning: { es: 'enviar, mandar', en: 'to send' },
    note: {
      es: '发微信 = mandar un WeChat. En 头发 (pelo) es otro carácter antiguo, 髮, que se simplificó igual.',
      en: '发微信 = to send a WeChat. In 头发 (hair) it is a different old character, 髮, simplified to the same shape.',
    },
  },
  {
    id: 's-ni-fa-ge-dizhi-gei-wo-ba',
    hanzi: '你发个地址给我吧。',
    pinyin: 'nǐ fā ge dì zhǐ gěi wǒ ba',
    kind: 'sentence',
    tokens: ['你', '发', '个', '地址', '给', '我', '吧'],
    meaning: { es: 'Mándame la dirección.', en: 'Send me the address.' },
  },
  // ── 534 歌 ──
  {
    id: 'ge-song',
    hanzi: '歌',
    pinyin: 'gē',
    kind: 'word',
    meaning: { es: 'canción', en: 'song' },
    note: {
      es: 'A la derecha, 欠: una persona con la boca abierta. Se cuenta con 首: 一首歌.',
      en: 'On the right, 欠: a person with an open mouth. Songs are counted with 首: 一首歌.',
    },
  },
  {
    id: 's-wo-xihuan-zhe-shou-ge',
    hanzi: '我喜欢这首歌。',
    pinyin: 'wǒ xǐ huan zhè shǒu gē',
    kind: 'sentence',
    tokens: ['我', '喜欢', '这', '首', '歌'],
    meaning: { es: 'Me gusta esta canción.', en: 'I like this song.' },
  },
  // ── 535 成功 ──
  {
    id: 'chenggong',
    hanzi: '成功',
    pinyin: 'chéng gōng',
    kind: 'word',
    meaning: { es: 'tener éxito; éxito', en: 'to succeed; success' },
    note: {
      es: '成 (lograr) + 功 (mérito). 我们成功了！ = ¡lo hemos conseguido!',
      en: '成 (achieve) + 功 (merit). 我们成功了！ = we did it!',
    },
  },
  {
    id: 's-zhu-ni-chenggong',
    hanzi: '祝你成功！',
    pinyin: 'zhù nǐ chéng gōng',
    kind: 'sentence',
    tokens: ['祝', '你', '成功'],
    meaning: { es: '¡Que tengas mucho éxito!', en: 'Wishing you success!' },
  },
  // ── 536 唱 ──
  {
    id: 'chang-sing',
    hanzi: '唱',
    pinyin: 'chàng',
    kind: 'word',
    meaning: { es: 'cantar', en: 'to sing' },
    note: {
      es: 'A la izquierda, 口 (boca). Cantar canciones es 唱歌, y el karaoke, 卡拉OK.',
      en: 'On the left is 口 (mouth). To sing songs is 唱歌, and karaoke is 卡拉OK.',
    },
  },
  {
    id: 's-ni-chang-de-zhen-hao',
    hanzi: '你唱得真好！',
    pinyin: 'nǐ chàng de zhēn hǎo',
    kind: 'sentence',
    tokens: ['你', '唱', '得', '真', '好'],
    meaning: { es: '¡Qué bien cantas!', en: 'You sing so well!' },
  },
  // ── 537 考虑 ──
  {
    id: 'kaolu',
    hanzi: '考虑',
    pinyin: 'kǎo lǜ',
    kind: 'word',
    meaning: { es: 'pensárselo, considerar', en: 'to think over, consider' },
    note: {
      es: 'Pensar despacio antes de decidir. Como en español, «me lo pensaré» a veces es un «no» educado.',
      en: 'To think carefully before deciding. As in English, "I\'ll think about it" can be a polite no.',
    },
  },
  {
    id: 's-wo-kaolu-yixia',
    hanzi: '我考虑一下。',
    pinyin: 'wǒ kǎo lǜ yí xià',
    kind: 'sentence',
    tokens: ['我', '考虑', '一下'],
    meaning: { es: 'Me lo pensaré.', en: 'Let me think about it.' },
  },
  // ── 538 刚才 ──
  {
    id: 'gangcai',
    hanzi: '刚才',
    pinyin: 'gāng cái',
    kind: 'word',
    meaning: { es: 'hace un momento', en: 'a moment ago' },
    note: {
      es: 'Un momento de hace nada. Puede ir delante del sujeto: 刚才谁来了？ = ¿quién ha venido antes?',
      en: 'A moment just past. It can go before the subject: 刚才谁来了？ = who came by just now?',
    },
  },
  {
    id: 's-ni-gangcai-shuo-shenme',
    hanzi: '你刚才说什么？',
    pinyin: 'nǐ gāng cái shuō shén me',
    kind: 'sentence',
    tokens: ['你', '刚才', '说', '什么'],
    meaning: { es: '¿Qué acabas de decir?', en: 'What did you just say?' },
  },
  // ── 539 约会 ──
  {
    id: 'yuehui',
    hanzi: '约会',
    pinyin: 'yuē huì',
    kind: 'word',
    meaning: { es: 'cita', en: 'date' },
    note: {
      es: '约 (quedar) + 会 (reunión). Casi siempre, una cita romántica.',
      en: '约 (arrange) + 会 (meet). Almost always a romantic date.',
    },
  },
  {
    id: 's-wo-jinwan-you-ge-yuehui',
    hanzi: '我今晚有个约会。',
    pinyin: 'wǒ jīn wǎn yǒu ge yuē huì',
    kind: 'sentence',
    tokens: ['我', '今晚', '有', '个', '约会'],
    meaning: { es: 'Esta noche tengo una cita.', en: "I've got a date tonight." },
  },
  // ── 540 节目 ──
  {
    id: 'jiemu',
    hanzi: '节目',
    pinyin: 'jié mù',
    kind: 'word',
    meaning: { es: 'programa (de tele, de radio)', en: 'show, program (TV, radio)' },
    note: {
      es: 'Programas de tele o de radio, o los números de una gala. La gala de Año Nuevo, el 春晚, es de las emisiones más vistas del mundo.',
      en: 'TV and radio shows, or the acts of a gala. The New Year gala, 春晚, is one of the most watched broadcasts in the world.',
    },
  },
  {
    id: 's-zhege-jiemu-hen-youyisi',
    hanzi: '这个节目很有意思。',
    pinyin: 'zhè ge jié mù hěn yǒu yì si',
    kind: 'sentence',
    tokens: ['这个', '节目', '很', '有意思'],
    meaning: { es: 'Este programa es muy interesante.', en: 'This show is really interesting.' },
  },
  // ── 541 通过 ──
  {
    id: 'tongguo',
    hanzi: '通过',
    pinyin: 'tōng guò',
    kind: 'word',
    meaning: { es: 'a través de; aprobar', en: 'through; to pass' },
    note: {
      es: '通 (atravesar) + 过 (pasar). También es aprobar: 通过考试 = aprobar el examen.',
      en: '通 (go through) + 过 (pass). Also to pass: 通过考试 = pass an exam.',
    },
  },
  {
    id: 's-women-shi-tongguo-pengyou-renshi-de',
    hanzi: '我们是通过朋友认识的。',
    pinyin: 'wǒ men shì tōng guò péng you rèn shi de',
    kind: 'sentence',
    tokens: ['我们', '是', '通过', '朋友', '认识', '的'],
    meaning: { es: 'Nos conocimos a través de un amigo.', en: 'We met through a friend.' },
  },
  // ── 542 之间 ──
  {
    id: 'zhijian',
    hanzi: '之间',
    pinyin: 'zhī jiān',
    kind: 'word',
    meaning: { es: 'entre', en: 'between' },
    note: {
      es: 'Va detrás: A 和 B 之间 = entre A y B. Como 之前 y 之后.',
      en: 'It goes after: A 和 B 之间 = between A and B. Like 之前 and 之后.',
    },
  },
  {
    id: 's-women-zhijian-meiyou-mimi',
    hanzi: '我们之间没有秘密。',
    pinyin: 'wǒ men zhī jiān méi yǒu mì mì',
    kind: 'sentence',
    tokens: ['我们', '之间', '没有', '秘密'],
    meaning: { es: 'Entre nosotros no hay secretos.', en: 'There are no secrets between us.' },
  },
  // ── 543 别的 ──
  {
    id: 'biede',
    hanzi: '别的',
    pinyin: 'bié de',
    kind: 'word',
    meaning: { es: 'otra cosa, otros', en: 'something else, other' },
    note: {
      es: '别 (otro) + 的. Va solo o delante del sustantivo: 别的地方 = otro sitio.',
      en: '别 (other) + 的. It stands alone or before a noun: 别的地方 = somewhere else.',
    },
  },
  {
    id: 's-hai-yao-biede-ma',
    hanzi: '还要别的吗？',
    pinyin: 'hái yào bié de ma',
    kind: 'sentence',
    tokens: ['还要', '别的', '吗'],
    meaning: { es: '¿Algo más?', en: 'Anything else?' },
  },
  // ── 544 学 ──
  {
    id: 'xue-learn',
    hanzi: '学',
    pinyin: 'xué',
    kind: 'word',
    meaning: { es: 'aprender, estudiar', en: 'to learn, study' },
    note: {
      es: '学中文 = aprender chino: justo lo que estás haciendo. 学生 = estudiante.',
      en: '学中文 = to learn Chinese: exactly what you are doing. 学生 = student.',
    },
  },
  {
    id: 's-wo-zai-xue-zhongwen',
    hanzi: '我在学中文。',
    pinyin: 'wǒ zài xué Zhōng wén',
    kind: 'sentence',
    tokens: ['我', '在', '学', '中文'],
    meaning: { es: 'Estoy aprendiendo chino.', en: "I'm learning Chinese." },
  },
  // ── 545 开心 ──
  {
    id: 'kaixin',
    hanzi: '开心',
    pinyin: 'kāi xīn',
    kind: 'word',
    meaning: { es: 'feliz, pasarlo bien', en: 'happy, having fun' },
    note: {
      es: '开 (abrir) + 心 (corazón): «corazón abierto». Más de andar por casa que 高兴.',
      en: '开 (open) + 心 (heart): "open heart". More casual than 高兴.',
    },
  },
  {
    id: 's-jintian-wan-de-hen-kaixin',
    hanzi: '今天玩得很开心。',
    pinyin: 'jīn tiān wán de hěn kāi xīn',
    kind: 'sentence',
    tokens: ['今天', '玩', '得', '很', '开心'],
    meaning: { es: 'Hoy lo hemos pasado genial.', en: 'We had a great time today.' },
  },
  // ── 546 母亲 ──
  {
    id: 'muqin',
    hanzi: '母亲',
    pinyin: 'mǔ qīn',
    kind: 'word',
    meaning: { es: 'madre', en: 'mother' },
    note: {
      es: 'La forma seria de 妈妈, como 父亲 de 爸爸. 母亲节 = Día de la Madre.',
      en: "The formal word for 妈妈, like 父亲 for 爸爸. 母亲节 = Mother's Day.",
    },
  },
  {
    id: 's-ta-shi-liang-ge-haizi-de-muqin',
    hanzi: '她是两个孩子的母亲。',
    pinyin: 'tā shì liǎng ge hái zi de mǔ qīn',
    kind: 'sentence',
    tokens: ['她', '是', '两', '个', '孩子', '的', '母亲'],
    meaning: { es: 'Es madre de dos niños.', en: "She's a mother of two." },
  },
  // ── 547 辆 ──
  {
    id: 'liang-vehicle',
    hanzi: '辆',
    pinyin: 'liàng',
    kind: 'word',
    meaning: { es: '(clasificador) vehículos', en: '(measure word) vehicles' },
    note: {
      es: 'A la izquierda, 车 (vehículo): cuenta coches, bicis y autobuses.',
      en: 'On the left is 车 (vehicle): it counts cars, bikes and buses.',
    },
  },
  {
    id: 's-zhe-liang-che-shi-ni-de-ma',
    hanzi: '这辆车是你的吗？',
    pinyin: 'zhè liàng chē shì nǐ de ma',
    kind: 'sentence',
    tokens: ['这', '辆', '车', '是', '你', '的', '吗'],
    meaning: { es: '¿Este coche es tuyo?', en: 'Is this car yours?' },
  },
  // ── 548 主意 ──
  {
    id: 'zhuyi-idea',
    hanzi: '主意',
    pinyin: 'zhǔ yi',
    kind: 'word',
    meaning: { es: 'idea (de qué hacer)', en: 'idea (what to do)' },
    note: {
      es: '主 (principal) + 意 (intención). 改变主意 = cambiar de idea. El 意 va átono.',
      en: '主 (main) + 意 (intention). 改变主意 = to change your mind. 意 is toneless.',
    },
  },
  {
    id: 's-hao-zhuyi',
    hanzi: '好主意！',
    pinyin: 'hǎo zhǔ yi',
    kind: 'sentence',
    tokens: ['好', '主意'],
    meaning: { es: '¡Buena idea!', en: 'Good idea!' },
  },
  // ── 550 丈夫 ──
  {
    id: 'zhangfu',
    hanzi: '丈夫',
    pinyin: 'zhàng fu',
    kind: 'word',
    meaning: { es: 'marido (formal)', en: 'husband (formal)' },
    note: {
      es: 'La palabra seria. En casa se dice 老公, y al presentarlo, 先生: 这是我先生.',
      en: 'The formal word. Casually it is 老公, and 先生 when introducing him: 这是我先生.',
    },
  },
  {
    id: 's-ta-zhangfu-shi-zhongguo-ren',
    hanzi: '她丈夫是中国人。',
    pinyin: 'tā zhàng fu shì Zhōng guó rén',
    kind: 'sentence',
    tokens: ['她', '丈夫', '是', '中国', '人'],
    meaning: { es: 'Su marido es chino.', en: 'Her husband is Chinese.' },
  },
];

export const essentials: Essential[] = [
  { word: 'conglai', example: 's-wo-conglai-mei-qu-guo-zhongguo' }, // 401 从来 · 我从来没去过中国。
  { word: 'zongshi', example: 's-ta-zongshi-chidao' }, // 402 总是 · 他总是迟到。
  { word: 'zui-mouth', example: 's-ni-zui-zhen-tian' }, // 403 嘴 · 你嘴真甜！
  { word: 'tiao-jump', example: 's-ta-tiao-de-hen-gao' }, // 404 跳 · 他跳得很高。
  { word: 'baituo', example: 's-baituo-ni-le' }, // 405 拜托 · 拜托你了！
  { word: 'nuer', example: 's-wo-nuer-wu-sui' }, // 406 女儿 · 我女儿五岁。
  { word: 'zhua', example: 's-ta-bei-zhua-le' }, // 407 抓 · 他被抓了。
  { word: 'xiaojie', example: 's-zhang-xiaojie-zai-ma' }, // 408 小姐 · 张小姐在吗？
  { word: 'dong-move', example: 's-bie-dong' }, // 409 动 · 别动！
  { word: 'ying-win', example: 's-women-ying-le' }, // 410 赢 · 我们赢了！
  { word: 'xiaoxi', example: 's-wo-you-ge-hao-xiaoxi' }, // 411 消息 · 我有个好消息。
  { word: 'nu-female', example: 's-shi-nan-de-haishi-nu-de' }, // 412 女 · 是男的还是女的？
  { word: 'mang', example: 's-jintian-wo-hen-mang' }, // 413 忙 · 今天我很忙。
  { word: 'dui-team', example: 's-ni-xihuan-nage-dui' }, // 416 队 · 你喜欢哪个队？
  { word: 'fangzi', example: 's-tamen-mai-le-fangzi' }, // 418 房子 · 他们买了房子。
  { word: 'la-pull', example: 's-bie-la-wo' }, // 419 拉 · 别拉我！
  { word: 'yifu', example: 's-wo-qu-mai-yifu' }, // 420 衣服 · 我去买衣服。
  { word: 'tingshuo', example: 's-tingshuo-ni-yao-jiehun-le' }, // 421 听说 · 听说你要结婚了？
  { word: 'jiu-save', example: 's-ni-jiu-le-wo' }, // 422 救 · 你救了我！
  { word: 'canjia', example: 's-ni-yao-canjia-bisai-ma' }, // 423 参加 · 你要参加比赛吗？
  { word: 'banfa', example: 's-wo-you-banfa' }, // 424 办法 · 我有办法！
  { word: 'shui-sleep', example: 's-ni-shui-le-ma' }, // 425 睡 · 你睡了吗？
  { word: 'weiyi', example: 's-zhe-shi-weiyi-de-banfa' }, // 426 唯一 · 这是唯一的办法。
  { word: 'huiqu', example: 's-women-huiqu-ba' }, // 427 回去 · 我们回去吧。
  { word: 'renmen', example: 's-xianzai-renmen-dou-yong-weixin' }, // 428 人们 · 现在人们都用微信。
  { word: 'wan-late', example: 's-yijing-hen-wan-le' }, // 429 晚 · 已经很晚了。
  { word: 'bi-close', example: 's-bi-shang-yanjing' }, // 431 闭 · 闭上眼睛。
  { word: 'xuanze', example: 's-wo-meiyou-xuanze' }, // 432 选择 · 我没有选择。
  { word: 'huai-bad', example: 's-wo-de-shouji-huai-le' }, // 433 坏 · 我的手机坏了。
  { word: 'yuanyin', example: 's-yuanyin-hen-jiandan' }, // 434 原因 · 原因很简单。
  { word: 'xiaqu', example: 's-ni-xian-xiaqu-ba' }, // 435 下去 · 你先下去吧。
  { word: 'shou-bear', example: 's-wo-shou-gou-le' }, // 436 受 · 我受够了！
  { word: 'lian-even', example: 's-lian-wo-dou-bu-zhidao' }, // 437 连 · 连我都不知道。
  { word: 'haohao', example: 's-haohao-xiuxi' }, // 438 好好 · 好好休息。
  { word: 'quan-whole', example: 's-wo-quan-wang-le' }, // 439 全 · 我全忘了！
  { word: 'queshi', example: 's-zhege-queshi-bucuo' }, // 440 确实 · 这个确实不错。
  { word: 'ting-quite', example: 's-ting-hao-de' }, // 441 挺 · 挺好的。
  { word: 'shui', example: 's-wo-yao-yi-ping-shui' }, // 443 水 · 我要一瓶水。
  { word: 'bei-cup', example: 's-lai-liang-bei-pijiu' }, // 445 杯 · 来两杯啤酒。
  { word: 'baozheng', example: 's-wo-baozheng' }, // 446 保证 · 我保证！
  { word: 'xuexiao', example: 's-wo-qu-xuexiao-jie-haizi' }, // 447 学校 · 我去学校接孩子。
  { word: 'mai-sell', example: 's-zhege-zenme-mai' }, // 448 卖 · 这个怎么卖？
  { word: 'xin-believe', example: 's-wo-bu-xin' }, // 449 信 · 我不信。
  { word: 'jieshou', example: 's-wo-bu-neng-jieshou' }, // 450 接受 · 我不能接受。
  { word: 'gaibian', example: 's-wo-gaibian-zhuyi-le' }, // 451 改变 · 我改变主意了。
  { word: 'wu-dance', example: 's-women-tiao-ge-wu-ba' }, // 452 舞 · 我们跳个舞吧？
  { word: 'kanlai', example: 's-kanlai-ni-hen-mang' }, // 453 看来 · 看来你很忙。
  { word: 'gao-tall', example: 's-ni-duo-gao' }, // 454 高 · 你多高？
  { word: 'mafan', example: 's-tai-mafan-le' }, // 455 麻烦 · 太麻烦了！
  { word: 'chuxian', example: 's-ta-zhongyu-chuxian-le' }, // 456 出现 · 他终于出现了！
  { word: 'dasuan', example: 's-ni-dasuan-qu-nar' }, // 457 打算 · 你打算去哪儿？
  { word: 'dianying', example: 's-ni-xihuan-kan-dianying-ma' }, // 458 电影 · 你喜欢看电影吗？
  { word: 'shi-try', example: 's-wo-xiang-shi-yixia-zhe-jian' }, // 459 试 · 我想试一下这件。
  { word: 'shenshang', example: 's-wo-shenshang-mei-qian' }, // 460 身上 · 我身上没钱。
  { word: 'fangjian', example: 's-hai-you-fangjian-ma' }, // 461 房间 · 还有房间吗？
  { word: 'mei-beautiful', example: 's-zher-zhen-mei' }, // 462 美 · 这儿真美！
  { word: 'buguan', example: 's-buguan-zenmeyang-wo-dou-qu' }, // 463 不管 · 不管怎么样，我都去。
  { word: 'shu-book', example: 's-ni-zai-kan-shenme-shu' }, // 464 书 · 你在看什么书？
  { word: 'tebie', example: 's-jintian-tebie-leng' }, // 465 特别 · 今天特别冷。
  { word: 'zhuyi-attention', example: 's-zhuyi-anquan' }, // 466 注意 · 注意安全！
  { word: 'qiu-ball', example: 's-ba-qiu-gei-wo' }, // 467 球 · 把球给我！
  { word: 'cha-check', example: 's-bang-wo-cha-yixia' }, // 468 查 · 帮我查一下。
  { word: 'wang-forget', example: 's-bie-wang-le' }, // 469 忘 · 别忘了！
  { word: 'shenzhi', example: 's-ta-shenzhi-bu-zhidao-wo-de-mingzi' }, // 470 甚至 · 他甚至不知道我的名字。
  { word: 'baohu', example: 's-wo-hui-baohu-ni' }, // 471 保护 · 我会保护你。
  { word: 'zhenzheng', example: 's-zhe-cai-shi-zhenzheng-de-zhongguo-cai' }, // 472 真正 · 这才是真正的中国菜。
  { word: 'jieguo', example: 's-jieguo-zenmeyang' }, // 473 结果 · 结果怎么样？
  { word: 'biaoxian', example: 's-ni-biaoxian-de-hen-hao' }, // 474 表现 · 你表现得很好。
  { word: 'pai', example: 's-keyi-bang-women-pai-zhang-zhaopian-ma' }, // 475 拍 · 可以帮我们拍张照片吗？
  { word: 'qishi', example: 's-qishi-wo-bu-tai-xihuan' }, // 476 其实 · 其实我不太喜欢。
  { word: 'xiaoxin', example: 's-xiaoxin-che' }, // 477 小心 · 小心车！
  { word: 'jinlai', example: 's-jinlai-ba' }, // 478 进来 · 进来吧！
  { word: 'lu-road', example: 's-wo-bu-renshi-lu' }, // 479 路 · 我不认识路。
  { word: 'dai-dazed', example: 's-ni-jiu-zai-zher-dai-zhe' }, // 480 呆 · 你就在这儿呆着。
  { word: 'n4', example: 's-women-si-ge-ren' }, // 481 四 · 我们四个人。
  { word: 'jiu-long', example: 's-women-hen-jiu-mei-jian-le' }, // 482 久 · 我们很久没见了。
  { word: 'dangshi', example: 's-wo-dangshi-bu-zhidao' }, // 483 当时 · 我当时不知道。
  { word: 'dong', example: 's-wo-bu-dong' }, // 485 懂 · 我不懂。
  { word: 'zhiyou', example: 's-wo-zhiyou-shi-kuai-qian' }, // 486 只有 · 我只有十块钱。
  { word: 'zenmeban', example: 's-xianzai-zenmeban' }, // 487 怎么办 · 现在怎么办？
  { word: 'di-ordinal', example: 's-ni-di-ji-ci-lai-zhongguo' }, // 488 第 · 你第几次来中国？
  { word: 'ma3', example: 's-zhe-pi-ma-hao-piaoliang' }, // 489 马 · 这匹马好漂亮！
  { word: 'jiang-tell', example: 's-gei-wo-jiang-ge-gushi-ba' }, // 490 讲 · 给我讲个故事吧。
  { word: 'juedui', example: 's-juedui-buxing' }, // 491 绝对 · 绝对不行！
  { word: 'jinqu', example: 's-wo-keyi-jinqu-ma' }, // 494 进去 · 我可以进去吗？
  { word: 'zhishao', example: 's-zhishao-yao-yige-xiaoshi' }, // 495 至少 · 至少要一个小时。
  { word: 'lushi', example: 's-ta-shi-lushi' }, // 496 律师 · 她是律师。
  { word: 'zhengge', example: 's-wo-zhengge-zhoumo-dou-zai-jia' }, // 498 整个 · 我整个周末都在家。
  { word: 'tingdao', example: 's-ni-tingdao-le-ma' }, // 499 听到 · 你听到了吗？
  { word: 'biaoyan', example: 's-biaoyan-kaishi-le' }, // 500 表演 · 表演开始了！
  { word: 'zhengzai', example: 's-wo-zhengzai-chifan' }, // 501 正在 · 我正在吃饭。
  { word: 'xiao-laugh', example: 's-ni-xiao-shenme' }, // 504 笑 · 你笑什么？
  { word: 'xuan-pick', example: 's-ni-xuan-ba' }, // 505 选 · 你选吧！
  { word: 'gandao', example: 's-wo-wei-ni-gandao-gaoxing' }, // 506 感到 · 我为你感到高兴。
  { word: 'nabian', example: 's-ni-nabian-ji-dian' }, // 507 那边 · 你那边几点？
  { word: 'yuan-far', example: 's-jiudian-yuan-ma' }, // 508 远 · 酒店远吗？
  { word: 'gushi', example: 's-zhege-gushi-shi-zhende' }, // 510 故事 · 这个故事是真的。
  { word: 'feng-crazy', example: 's-ni-feng-le-ma' }, // 511 疯 · 你疯了吗？
  { word: 'huan-swap', example: 's-wo-xiang-huan-ge-fangjian' }, // 512 换 · 我想换个房间。
  { word: 'jiehun', example: 's-ni-jiehun-le-ma' }, // 513 结婚 · 你结婚了吗？
  { word: 'cai-guess', example: 's-ni-cai' }, // 514 猜 · 你猜！
  { word: 'zanmen', example: 's-zanmen-zou-ba' }, // 515 咱们 · 咱们走吧！
  { word: 'chuang-bed', example: 's-zhe-zhang-chuang-hen-shufu' }, // 516 床 · 这张床很舒服。
  { word: 'chuli', example: 's-zhe-jian-shi-wo-lai-chuli' }, // 517 处理 · 这件事我来处理。
  { word: 'qizi', example: 's-wo-qizi-shi-xibanya-ren' }, // 518 妻子 · 我妻子是西班牙人。
  { word: 'duan-stretch', example: 's-zhe-duan-shijian-wo-hen-mang' }, // 522 段 · 这段时间我很忙。
  { word: 'ganggang', example: 's-ta-ganggang-chuqu-le' }, // 524 刚刚 · 他刚刚出去了。
  { word: 'dier', example: 's-zhe-shi-wo-dier-ci-lai' }, // 527 第二 · 这是我第二次来。
  { word: 'nuli', example: 's-wo-hui-nuli-de' }, // 528 努力 · 我会努力的。
  { word: 'haipa', example: 's-bie-haipa' }, // 529 害怕 · 别害怕。
  { word: 'jiu-alcohol', example: 's-zhe-shi-shenme-jiu' }, // 530 酒 · 这是什么酒？
  { word: 'fa-send', example: 's-ni-fa-ge-dizhi-gei-wo-ba' }, // 531 发 · 你发个地址给我吧。
  { word: 'ge-song', example: 's-wo-xihuan-zhe-shou-ge' }, // 534 歌 · 我喜欢这首歌。
  { word: 'chenggong', example: 's-zhu-ni-chenggong' }, // 535 成功 · 祝你成功！
  { word: 'chang-sing', example: 's-ni-chang-de-zhen-hao' }, // 536 唱 · 你唱得真好！
  { word: 'kaolu', example: 's-wo-kaolu-yixia' }, // 537 考虑 · 我考虑一下。
  { word: 'gangcai', example: 's-ni-gangcai-shuo-shenme' }, // 538 刚才 · 你刚才说什么？
  { word: 'yuehui', example: 's-wo-jinwan-you-ge-yuehui' }, // 539 约会 · 我今晚有个约会。
  { word: 'jiemu', example: 's-zhege-jiemu-hen-youyisi' }, // 540 节目 · 这个节目很有意思。
  { word: 'tongguo', example: 's-women-shi-tongguo-pengyou-renshi-de' }, // 541 通过 · 我们是通过朋友认识的。
  { word: 'zhijian', example: 's-women-zhijian-meiyou-mimi' }, // 542 之间 · 我们之间没有秘密。
  { word: 'biede', example: 's-hai-yao-biede-ma' }, // 543 别的 · 还要别的吗？
  { word: 'xue-learn', example: 's-wo-zai-xue-zhongwen' }, // 544 学 · 我在学中文。
  { word: 'kaixin', example: 's-jintian-wan-de-hen-kaixin' }, // 545 开心 · 今天玩得很开心。
  { word: 'muqin', example: 's-ta-shi-liang-ge-haizi-de-muqin' }, // 546 母亲 · 她是两个孩子的母亲。
  { word: 'liang-vehicle', example: 's-zhe-liang-che-shi-ni-de-ma' }, // 547 辆 · 这辆车是你的吗？
  { word: 'zhuyi-idea', example: 's-hao-zhuyi' }, // 548 主意 · 好主意！
  { word: 'zhangfu', example: 's-ta-zhangfu-shi-zhongguo-ren' }, // 550 丈夫 · 她丈夫是中国人。
];
