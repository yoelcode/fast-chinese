import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 251 and beyond: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-014-essentials-word-list.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── 252 手 ──
  {
    id: 'shou-hand',
    hanzi: '手',
    pinyin: 'shǒu',
    kind: 'word',
    meaning: { es: 'mano', en: 'hand' },
    note: {
      es: 'Piensa en una mano abierta: los dedos arriba y el brazo abajo. Está en 手机, el móvil: «máquina de mano».',
      en: 'Picture an open hand, fingers up and the arm below. It is in 手机, the cell phone: "hand machine".',
    },
  },
  {
    id: 's-ni-de-shou-hao-leng',
    hanzi: '你的手好冷！',
    pinyin: 'nǐ de shǒu hǎo lěng',
    kind: 'sentence',
    tokens: ['你', '的', '手', '好', '冷'],
    meaning: { es: '¡Qué frías tienes las manos!', en: 'Your hands are so cold!' },
  },
  // ── 253 任何 ──
  {
    id: 'renhe',
    hanzi: '任何',
    pinyin: 'rèn hé',
    kind: 'word',
    meaning: { es: 'cualquier', en: 'any' },
    note: {
      es: 'Suele ir con 都 o con una negación: 任何人都知道 = lo sabe cualquiera.',
      en: 'Usually paired with 都 or a negative: 任何人都知道 = anyone knows that.',
    },
  },
  {
    id: 's-you-renhe-wenti',
    hanzi: '有任何问题，请告诉我。',
    pinyin: 'yǒu rèn hé wèn tí qǐng gào su wǒ',
    kind: 'sentence',
    tokens: ['有', '任何', '问题', '请', '告诉', '我'],
    meaning: { es: 'Si tienes cualquier duda, dímelo.', en: 'If you have any questions, let me know.' },
  },
  // ── 254 很多 ──
  {
    id: 'henduo',
    hanzi: '很多',
    pinyin: 'hěn duō',
    kind: 'word',
    meaning: { es: 'mucho, muchos', en: 'a lot of, many' },
    note: {
      es: '很 (muy) + 多 (mucho). Delante de un sustantivo no suele llevar 的: 很多人 = mucha gente.',
      en: '很 (very) + 多 (much). Before a noun it usually needs no 的: 很多人 = lots of people.',
    },
  },
  {
    id: 's-ta-you-henduo-pengyou',
    hanzi: '他有很多朋友。',
    pinyin: 'tā yǒu hěn duō péng you',
    kind: 'sentence',
    tokens: ['他', '有', '很多', '朋友'],
    meaning: { es: 'Tiene muchos amigos.', en: 'He has lots of friends.' },
  },
  // ── 256 这种 ──
  {
    id: 'zhezhong',
    hanzi: '这种',
    pinyin: 'zhè zhǒng',
    kind: 'word',
    meaning: { es: 'este tipo de', en: 'this kind of' },
    note: {
      es: '种 es «clase, especie» y aquí se lee zhǒng. 那种 = ese tipo de.',
      en: '种 means "kind, sort" and is read zhǒng here. 那种 = that kind of.',
    },
  },
  {
    id: 's-wo-xihuan-zhezhong-cha',
    hanzi: '我喜欢这种茶。',
    pinyin: 'wǒ xǐ huan zhè zhǒng chá',
    kind: 'sentence',
    tokens: ['我', '喜欢', '这种', '茶'],
    meaning: { es: 'Me gusta este tipo de té.', en: 'I like this kind of tea.' },
  },
  // ── 258 女人 ──
  {
    id: 'nuren',
    hanzi: '女人',
    pinyin: 'nǚ rén',
    kind: 'word',
    meaning: { es: 'mujer', en: 'woman' },
    note: {
      es: '女 (mujer) + 人 (persona). Es el mismo 女 que lleva 她 a la izquierda.',
      en: '女 (woman) + 人 (person). The same 女 you see on the left of 她.',
    },
  },
  {
    id: 's-nage-nuren-shi-shei',
    hanzi: '那个女人是谁？',
    pinyin: 'nà ge nǚ rén shì shéi',
    kind: 'sentence',
    tokens: ['那个', '女人', '是', '谁'],
    meaning: { es: '¿Quién es esa mujer?', en: 'Who is that woman?' },
  },
  // ── 259 名字 ──
  {
    id: 'mingzi',
    hanzi: '名字',
    pinyin: 'míng zi',
    kind: 'word',
    meaning: { es: 'nombre', en: 'name' },
    note: {
      es: 'Para preguntarlo: 你叫什么名字？, literalmente «¿te llamas qué nombre?».',
      en: 'To ask for it: 你叫什么名字？, literally "you are called what name?"',
    },
  },
  {
    id: 's-wo-wang-le-ta-de-mingzi',
    hanzi: '我忘了他的名字。',
    pinyin: 'wǒ wàng le tā de míng zi',
    kind: 'sentence',
    tokens: ['我', '忘', '了', '他', '的', '名字'],
    meaning: { es: 'Se me ha olvidado su nombre.', en: 'I forgot his name.' },
  },
  // ── 260 认识 ──
  {
    id: 'renshi',
    hanzi: '认识',
    pinyin: 'rèn shi',
    kind: 'word',
    meaning: { es: 'conocer (a alguien)', en: 'to know (someone)' },
    note: {
      es: 'Conocer a una persona o reconocer algo; un dato se sabe con 知道. 很高兴认识你 = encantado de conocerte.',
      en: 'To know a person, or recognize something; a fact takes 知道. 很高兴认识你 = nice to meet you.',
    },
  },
  {
    id: 's-ni-renshi-ta-ma',
    hanzi: '你认识他吗？',
    pinyin: 'nǐ rèn shi tā ma',
    kind: 'sentence',
    tokens: ['你', '认识', '他', '吗'],
    meaning: { es: '¿Lo conoces?', en: 'Do you know him?' },
  },
  // ── 262 今晚 ──
  {
    id: 'jinwan',
    hanzi: '今晚',
    pinyin: 'jīn wǎn',
    kind: 'word',
    meaning: { es: 'esta noche', en: 'tonight' },
    note: {
      es: '今 (este, hoy) + 晚 (noche): la forma corta de 今天晚上.',
      en: '今 (this, today) + 晚 (evening): short for 今天晚上.',
    },
  },
  {
    id: 's-jinwan-jian',
    hanzi: '今晚见！',
    pinyin: 'jīn wǎn jiàn',
    kind: 'sentence',
    tokens: ['今晚', '见'],
    meaning: { es: '¡Nos vemos esta noche!', en: 'See you tonight!' },
  },
  // ── 263 其他 ──
  {
    id: 'qita',
    hanzi: '其他',
    pinyin: 'qí tā',
    kind: 'word',
    meaning: { es: 'otro, los demás', en: 'other' },
    note: {
      es: 'Va delante del sustantivo: 其他人 = los demás. Aquí 他 no significa «él».',
      en: 'It goes before the noun: 其他人 = the others. 他 here does not mean "he".',
    },
  },
  {
    id: 's-qita-ren-ne',
    hanzi: '其他人呢？',
    pinyin: 'qí tā rén ne',
    kind: 'sentence',
    tokens: ['其他', '人', '呢'],
    meaning: { es: '¿Y los demás?', en: 'What about the others?' },
  },
  // ── 265 记得 ──
  {
    id: 'jide',
    hanzi: '记得',
    pinyin: 'jì de',
    kind: 'word',
    meaning: { es: 'acordarse', en: 'to remember' },
    note: {
      es: '记 = guardar en la memoria. Lo contrario: 忘了, «se me ha olvidado».',
      en: '记 = to note down in memory. The opposite: 忘了, "I forgot".',
    },
  },
  {
    id: 's-ni-jide-wo-ma',
    hanzi: '你记得我吗？',
    pinyin: 'nǐ jì de wǒ ma',
    kind: 'sentence',
    tokens: ['你', '记得', '我', '吗'],
    meaning: { es: '¿Te acuerdas de mí?', en: 'Do you remember me?' },
  },
  // ── 266 家伙 ──
  {
    id: 'jiahuo',
    hanzi: '家伙',
    pinyin: 'jiā huo',
    kind: 'word',
    meaning: { es: 'tío, tipo (coloquial)', en: 'guy, fellow' },
    note: {
      es: 'Para hablar de alguien con confianza: con cariño o con mala leche, según el tono. 小家伙 = pequeñajo, para niños y mascotas.',
      en: 'A casual word for someone: fond or rude, depending on the tone. 小家伙 = little guy, for kids and pets.',
    },
  },
  {
    id: 's-zhege-xiao-jiahuo-zhen-keai',
    hanzi: '这个小家伙真可爱。',
    pinyin: 'zhè ge xiǎo jiā huo zhēn kě ài',
    kind: 'sentence',
    tokens: ['这个', '小', '家伙', '真', '可爱'],
    meaning: { es: 'Qué mono es este pequeñajo.', en: 'This little guy is so cute.' },
  },
  // ── 268 或者 ──
  {
    id: 'huozhe-or',
    hanzi: '或者',
    pinyin: 'huò zhě',
    kind: 'word',
    meaning: { es: 'o', en: 'or' },
    note: {
      es: 'Para afirmar o proponer. En una pregunta de elegir se usa 还是: 茶还是咖啡？',
      en: 'For statements and suggestions. An either-or question takes 还是: 茶还是咖啡？ (tea or coffee?)',
    },
  },
  {
    id: 's-women-zuo-ditie-huozhe-dache',
    hanzi: '我们坐地铁或者打车。',
    pinyin: 'wǒ men zuò dì tiě huò zhě dǎ chē',
    kind: 'sentence',
    tokens: ['我们', '坐', '地铁', '或者', '打车'],
    meaning: { es: 'Vamos en metro o en taxi.', en: "We'll take the subway or a taxi." },
  },
  // ── 269 写 ──
  {
    id: 'xie-write',
    hanzi: '写',
    pinyin: 'xiě',
    kind: 'word',
    meaning: { es: 'escribir', en: 'to write' },
    note: {
      es: 'La x es una s sonriendo: casi «sie», bajando y subiendo. 写字 = escribir caracteres.',
      en: 'x is "sh" with a smile: roughly "shyeh", dipping and rising. 写字 = to write characters.',
    },
  },
  {
    id: 's-zhege-zi-zenme-xie',
    hanzi: '这个字怎么写？',
    pinyin: 'zhè ge zì zěn me xiě',
    kind: 'sentence',
    tokens: ['这个', '字', '怎么', '写'],
    meaning: { es: '¿Cómo se escribe este carácter?', en: 'How do you write this character?' },
  },
  // ── 270 穿 ──
  {
    id: 'chuan-wear',
    hanzi: '穿',
    pinyin: 'chuān',
    kind: 'word',
    meaning: { es: 'llevar, ponerse (ropa)', en: 'to wear, put on' },
    note: {
      es: 'Para ropa y zapatos. Arriba lleva 穴 (agujero): piensa en meter la cabeza por el cuello de una camiseta.',
      en: 'For clothes and shoes. On top is 穴 (hole): picture pushing your head through the neck of a T-shirt.',
    },
  },
  {
    id: 's-duo-chuan-yidian',
    hanzi: '今天很冷，多穿一点。',
    pinyin: 'jīn tiān hěn lěng duō chuān yì diǎn',
    kind: 'sentence',
    tokens: ['今天', '很', '冷', '多', '穿', '一点'],
    meaning: { es: 'Hoy hace frío, abrígate.', en: "It's cold today, bundle up." },
  },
  // ── 271 弄 ──
  {
    id: 'nong',
    hanzi: '弄',
    pinyin: 'nòng',
    kind: 'word',
    meaning: { es: 'hacer, arreglar (comodín)', en: 'to do, fix, handle' },
    note: {
      es: 'Un verbo comodín: hacer, arreglar o liar, según el contexto. 弄好了 = ya está arreglado.',
      en: 'A catch-all verb: do, fix or mess up, depending on context. 弄好了 = all sorted.',
    },
  },
  {
    id: 's-wo-lai-nong',
    hanzi: '我来弄。',
    pinyin: 'wǒ lái nòng',
    kind: 'sentence',
    tokens: ['我', '来', '弄'],
    meaning: { es: 'Ya lo hago yo.', en: "I'll do it." },
  },
  // ── 272 过去 ──
  {
    id: 'guoqu',
    hanzi: '过去',
    pinyin: 'guò qù',
    kind: 'word',
    meaning: { es: 'el pasado; ir (hacia allí)', en: 'the past; to go over' },
    note: {
      es: '过 (pasar) + 去 (alejarse): lo que ya pasó. También «ir para allá»: 我过去 = ahora voy.',
      en: '过 (pass) + 去 (go away): what has gone by. Also "go over there": 我过去 = I\'ll come over.',
    },
  },
  {
    id: 's-wo-guoqu-kankan',
    hanzi: '我过去看看。',
    pinyin: 'wǒ guò qu kàn kan',
    kind: 'sentence',
    tokens: ['我', '过去', '看看'],
    meaning: { es: 'Voy a echar un vistazo.', en: "I'll go over and take a look." },
  },
  // ── 273 哪里 ──
  {
    id: 'nali-where',
    hanzi: '哪里',
    pinyin: 'nǎ lǐ',
    kind: 'word',
    meaning: { es: '¿dónde? (sur)', en: 'where? (south)' },
    note: {
      es: 'Lo mismo que 哪儿, más típico del sur. 哪里哪里 = «qué va»: la respuesta modesta a un piropo.',
      en: 'Same as 哪儿, more common in the south. 哪里哪里 = "oh, not at all": the modest reply to a compliment.',
    },
  },
  {
    id: 's-ni-zhu-zai-nali',
    hanzi: '你住在哪里？',
    pinyin: 'nǐ zhù zài nǎ lǐ',
    kind: 'sentence',
    tokens: ['你', '住', '在', '哪里'],
    meaning: { es: '¿Dónde vives?', en: 'Where do you live?' },
  },
  // ── 274 啦 ──
  {
    id: 'la-particle',
    hanzi: '啦',
    pinyin: 'la',
    kind: 'word',
    meaning: { es: '(partícula: 了 + 啊)', en: '(particle: 了 + 啊)' },
    note: {
      es: 'Es 了 y 啊 fundidos en una sílaba: suena alegre o impaciente. 好啦！ = ¡vale, ya!',
      en: '了 and 啊 fused into one syllable: it sounds cheerful or impatient. 好啦！ = OK, OK!',
    },
  },
  {
    id: 's-wo-lai-la',
    hanzi: '我来啦！',
    pinyin: 'wǒ lái la',
    kind: 'sentence',
    tokens: ['我', '来', '啦'],
    meaning: { es: '¡Ya estoy aquí!', en: "I'm here!" },
  },
  // ── 276 算 ──
  {
    id: 'suan',
    hanzi: '算',
    pinyin: 'suàn',
    kind: 'word',
    meaning: { es: 'contar, calcular; considerar', en: 'to count; to consider' },
    note: {
      es: 'Arriba lleva ⺮ (bambú): piensa en un ábaco. También es «contar como»: 不算 = no cuenta.',
      en: 'On top is ⺮ (bamboo): think of an abacus. It also means "count as": 不算 = it doesn\'t count.',
    },
  },
  {
    id: 's-suan-le-ba',
    hanzi: '算了吧。',
    pinyin: 'suàn le ba',
    kind: 'sentence',
    tokens: ['算', '了', '吧'],
    meaning: { es: 'Déjalo, da igual.', en: 'Forget it.' },
  },
  // ── 277 担心 ──
  {
    id: 'danxin',
    hanzi: '担心',
    pinyin: 'dān xīn',
    kind: 'word',
    meaning: { es: 'preocuparse', en: 'to worry' },
    note: {
      es: 'Literalmente «cargar el corazón»: 担 (llevar a cuestas) + 心 (corazón).',
      en: 'Literally "carry the heart": 担 (to shoulder) + 心 (heart).',
    },
  },
  {
    id: 's-bie-danxin-meiwenti',
    hanzi: '别担心，没问题。',
    pinyin: 'bié dān xīn méi wèn tí',
    kind: 'sentence',
    tokens: ['别', '担心', '没问题'],
    meaning: { es: 'No te preocupes, no hay problema.', en: "Don't worry, it's no problem." },
  },
  // ── 278 继续 ──
  {
    id: 'jixu',
    hanzi: '继续',
    pinyin: 'jì xù',
    kind: 'word',
    meaning: { es: 'seguir, continuar', en: 'to continue, keep on' },
    note: {
      es: 'Delante del verbo: 继续走 = sigue andando. Los dos caracteres llevan 纟 (hilo): un hilo que no se corta.',
      en: 'Before the verb: 继续走 = keep walking. Both characters carry 纟 (thread): a thread that never breaks.',
    },
  },
  {
    id: 's-women-jixu-ba',
    hanzi: '我们继续吧。',
    pinyin: 'wǒ men jì xù ba',
    kind: 'sentence',
    tokens: ['我们', '继续', '吧'],
    meaning: { es: 'Sigamos.', en: "Let's keep going." },
  },
  // ── 279 送 ──
  {
    id: 'song-give',
    hanzi: '送',
    pinyin: 'sòng',
    kind: 'word',
    meaning: { es: 'regalar; llevar, acompañar', en: 'to give (a gift); to take someone' },
    note: {
      es: 'La idea es «hacer llegar»: un regalo, un paquete o a una persona. 我送你 = te acompaño.',
      en: 'The idea is "deliver": a gift, a parcel or a person. 我送你 = I\'ll see you out.',
    },
  },
  {
    id: 's-wo-song-ni-huijia',
    hanzi: '我送你回家。',
    pinyin: 'wǒ sòng nǐ huí jiā',
    kind: 'sentence',
    tokens: ['我', '送', '你', '回家'],
    meaning: { es: 'Te llevo a casa.', en: "I'll take you home." },
  },
  // ── 280 女孩 ──
  {
    id: 'nuhai',
    hanzi: '女孩',
    pinyin: 'nǚ hái',
    kind: 'word',
    meaning: { es: 'chica', en: 'girl' },
    note: {
      es: '女 (mujer) + 孩 (niño, como en 孩子). Chico es 男孩.',
      en: '女 (female) + 孩 (child, as in 孩子). Boy is 男孩.',
    },
  },
  {
    id: 's-zhege-nuhai-jiao-shenme-mingzi',
    hanzi: '这个女孩叫什么名字？',
    pinyin: 'zhè ge nǚ hái jiào shén me míng zi',
    kind: 'sentence',
    tokens: ['这个', '女孩', '叫', '什么', '名字'],
    meaning: { es: '¿Cómo se llama esta chica?', en: "What's this girl's name?" },
  },
  // ── 282 玩 ──
  {
    id: 'wan-play',
    hanzi: '玩',
    pinyin: 'wán',
    kind: 'word',
    meaning: { es: 'jugar; pasarlo bien', en: 'to play, have fun' },
    note: {
      es: 'No es solo cosa de niños: salir, viajar, divertirse. 好玩 = divertido.',
      en: 'Not just for kids: going out, traveling, having fun. 好玩 = fun.',
    },
  },
  {
    id: 's-women-qu-wan-ba',
    hanzi: '我们去玩吧！',
    pinyin: 'wǒ men qù wán ba',
    kind: 'sentence',
    tokens: ['我们', '去', '玩', '吧'],
    meaning: { es: '¡Vamos a pasarlo bien!', en: "Let's go have some fun!" },
  },
  // ── 284 下来 ──
  {
    id: 'xialai',
    hanzi: '下来',
    pinyin: 'xià lai',
    kind: 'word',
    meaning: { es: 'bajar (hacia aquí)', en: 'to come down' },
    note: {
      es: '下 (abajo) + 来 (hacia quien habla). Si bajas alejándote, 下去.',
      en: '下 (down) + 来 (toward the speaker). Going down and away is 下去.',
    },
  },
  {
    id: 's-kuai-xialai',
    hanzi: '快下来！',
    pinyin: 'kuài xià lai',
    kind: 'sentence',
    tokens: ['快', '下来'],
    meaning: { es: '¡Baja ya!', en: 'Come down, quick!' },
  },
  // ── 285 成 ──
  {
    id: 'cheng-become',
    hanzi: '成',
    pinyin: 'chéng',
    kind: 'word',
    meaning: { es: 'convertirse en; ¡vale!', en: 'to become; OK!' },
    note: {
      es: '成了 = se ha convertido en, ha quedado. En Pekín, 成！ a secas es «¡vale!».',
      en: '成了 = has become, has turned out. In Beijing, a bare 成！ means "OK!"',
    },
  },
  {
    id: 's-women-cheng-le-hao-pengyou',
    hanzi: '我们成了好朋友。',
    pinyin: 'wǒ men chéng le hǎo péng you',
    kind: 'sentence',
    tokens: ['我们', '成', '了', '好', '朋友'],
    meaning: { es: 'Nos hicimos buenos amigos.', en: 'We became good friends.' },
  },
  // ── 286 条 ──
  {
    id: 'tiao-strip',
    hanzi: '条',
    pinyin: 'tiáo',
    kind: 'word',
    meaning: { es: '(clasificador) cosas largas', en: '(measure word) long things' },
    note: {
      es: 'Ya lo viste en 面条: lo largo y estrecho. Cuenta calles, ríos, peces y pantalones.',
      en: 'You met it in 面条: long and narrow. It counts streets, rivers, fish and pants.',
    },
  },
  {
    id: 's-zhe-tiao-lu-dui-ma',
    hanzi: '这条路对吗？',
    pinyin: 'zhè tiáo lù duì ma',
    kind: 'sentence',
    tokens: ['这', '条', '路', '对', '吗'],
    meaning: { es: '¿Vamos bien por aquí?', en: 'Is this the right way?' },
  },
  // ── 287 够 ──
  {
    id: 'gou-enough',
    hanzi: '够',
    pinyin: 'gòu',
    kind: 'word',
    meaning: { es: 'suficiente, bastante', en: 'enough' },
    note: {
      es: 'Va detrás de lo que se cuenta: 钱不够 = no llega el dinero. 够了！ = ¡basta!',
      en: 'It comes after the thing counted: 钱不够 = not enough money. 够了！ = that\'s enough!',
    },
  },
  {
    id: 's-gou-le-xiexie',
    hanzi: '够了，谢谢！',
    pinyin: 'gòu le xiè xie',
    kind: 'sentence',
    tokens: ['够', '了', '谢谢'],
    meaning: { es: 'Así está bien, ¡gracias!', en: "That's enough, thanks!" },
  },
  // ── 288 父亲 ──
  {
    id: 'fuqin',
    hanzi: '父亲',
    pinyin: 'fù qīn',
    kind: 'word',
    meaning: { es: 'padre', en: 'father' },
    note: {
      es: 'La forma seria de 爸爸: para hablar de él, no para llamarlo.',
      en: 'The formal word for 爸爸: for talking about him, not to him.',
    },
  },
  {
    id: 's-wo-fuqin-shi-yisheng',
    hanzi: '我父亲是医生。',
    pinyin: 'wǒ fù qīn shì yī shēng',
    kind: 'sentence',
    tokens: ['我', '父亲', '是', '医生'],
    meaning: { es: 'Mi padre es médico.', en: 'My father is a doctor.' },
  },
  // ── 289 以前 ──
  {
    id: 'yiqian-before',
    hanzi: '以前',
    pinyin: 'yǐ qián',
    kind: 'word',
    meaning: { es: 'antes', en: 'before' },
    note: {
      es: 'Solo, va delante del verbo: 我以前… = antes, en otros tiempos. Detrás de algo: 三点以前 = antes de las tres.',
      en: 'On its own it goes before the verb: 我以前… = I used to… After something: 三点以前 = before three.',
    },
  },
  {
    id: 's-wo-yiqian-bu-he-cha',
    hanzi: '我以前不喝茶。',
    pinyin: 'wǒ yǐ qián bù hē chá',
    kind: 'sentence',
    tokens: ['我', '以前', '不', '喝', '茶'],
    meaning: { es: 'Antes no tomaba té.', en: "I didn't use to drink tea." },
  },
  // ── 290 跑 ──
  {
    id: 'pao-run',
    hanzi: '跑',
    pinyin: 'pǎo',
    kind: 'word',
    meaning: { es: 'correr', en: 'to run' },
    note: {
      es: 'A la izquierda, 足 (pie): lo llevan muchos verbos de piernas, como 跳 (saltar). La p va con soplo de aire.',
      en: 'On the left is 足 (foot), shared by many leg verbs, like 跳 (jump).',
    },
  },
  {
    id: 's-ta-pao-de-hen-kuai',
    hanzi: '他跑得很快。',
    pinyin: 'tā pǎo de hěn kuài',
    kind: 'sentence',
    tokens: ['他', '跑', '得', '很', '快'],
    meaning: { es: 'Corre muy rápido.', en: 'He runs really fast.' },
  },
  // ── 292 早 ──
  {
    id: 'zao-early',
    hanzi: '早',
    pinyin: 'zǎo',
    kind: 'word',
    meaning: { es: 'temprano; ¡buenos días!', en: 'early; morning!' },
    note: {
      es: 'Arriba, 日 (sol): piensa en el sol de primera hora. Dicho solo, 早！ es «¡buenos días!».',
      en: 'On top is 日 (sun): think of the early sun. Said alone, 早！ means "morning!"',
    },
  },
  {
    id: 's-tai-zao-le',
    hanzi: '太早了！',
    pinyin: 'tài zǎo le',
    kind: 'sentence',
    tokens: ['太', '早', '了'],
    meaning: { es: '¡Es demasiado pronto!', en: "It's way too early!" },
  },
  // ── 294 长 ──
  {
    id: 'chang-long',
    hanzi: '长',
    pinyin: 'cháng',
    kind: 'word',
    meaning: { es: 'largo', en: 'long' },
    say: '常',
    note: {
      es: 'Como adjetivo es cháng. Se lee zhǎng cuando es «crecer»: 长大 = hacerse mayor.',
      en: 'As an adjective it is cháng. Read zhǎng, it means "grow": 长大 = to grow up.',
    },
  },
  {
    id: 's-ta-de-toufa-hen-chang',
    hanzi: '她的头发很长。',
    pinyin: 'tā de tóu fa hěn cháng',
    kind: 'sentence',
    tokens: ['她', '的', '头发', '很', '长'],
    meaning: { es: 'Tiene el pelo largo.', en: 'She has long hair.' },
  },
  // ── 295 完全 ──
  {
    id: 'wanquan',
    hanzi: '完全',
    pinyin: 'wán quán',
    kind: 'word',
    meaning: { es: 'completamente, del todo', en: 'completely' },
    note: {
      es: '完 (acabado) + 全 (entero). Con 不: 完全不 = en absoluto.',
      en: '完 (finished) + 全 (whole). With 不: 完全不 = not at all.',
    },
  },
  {
    id: 's-wo-wanquan-bu-dong',
    hanzi: '我完全不懂。',
    pinyin: 'wǒ wán quán bù dǒng',
    kind: 'sentence',
    tokens: ['我', '完全', '不', '懂'],
    meaning: { es: 'No entiendo nada.', en: "I don't understand at all." },
  },
  // ── 296 宝贝 ──
  {
    id: 'baobei',
    hanzi: '宝贝',
    pinyin: 'bǎo bèi',
    kind: 'word',
    meaning: { es: 'cariño, tesoro', en: 'baby, darling' },
    note: {
      es: 'Literalmente «tesoro» y «concha»: en la China antigua, las conchas servían de dinero. Para hijos y parejas.',
      en: 'Literally "treasure" and "shell": in ancient China, shells served as money. For children and partners.',
    },
  },
  {
    id: 's-baobei-wanan',
    hanzi: '宝贝，晚安！',
    pinyin: 'bǎo bèi wǎn ān',
    kind: 'sentence',
    tokens: ['宝贝', '晚安'],
    meaning: { es: '¡Buenas noches, cariño!', en: 'Good night, sweetie!' },
  },
  // ── 299 狗 ──
  {
    id: 'gou-dog',
    hanzi: '狗',
    pinyin: 'gǒu',
    kind: 'word',
    meaning: { es: 'perro', en: 'dog' },
    note: {
      es: 'La g es tu k española: suena casi «kou». A la izquierda, 犭, la marca de los animales, como en 猫 (gato).',
      en: 'On the left is 犭, the animal mark, as in 猫 (cat). Close to "go", with a dip.',
    },
  },
  {
    id: 's-ni-jia-you-gou-ma',
    hanzi: '你家有狗吗？',
    pinyin: 'nǐ jiā yǒu gǒu ma',
    kind: 'sentence',
    tokens: ['你', '家', '有', '狗', '吗'],
    meaning: { es: '¿Tenéis perro en casa?', en: 'Do you have a dog at home?' },
  },
  // ── 300 可是 ──
  {
    id: 'keshi',
    hanzi: '可是',
    pinyin: 'kě shì',
    kind: 'word',
    meaning: { es: 'pero', en: 'but' },
    note: {
      es: 'Igual que 但是, más de andar por casa y con más sentimiento.',
      en: 'Same as 但是, a bit more casual and emotional.',
    },
  },
  {
    id: 's-wo-xiang-qu-keshi-meiyou-qian',
    hanzi: '我想去，可是没有钱。',
    pinyin: 'wǒ xiǎng qù kě shì méi yǒu qián',
    kind: 'sentence',
    tokens: ['我', '想', '去', '可是', '没有', '钱'],
    meaning: { es: 'Quiero ir, pero no tengo dinero.', en: "I want to go, but I don't have the money." },
  },
  // ── 301 世界 ──
  {
    id: 'shijie',
    hanzi: '世界',
    pinyin: 'shì jiè',
    kind: 'word',
    meaning: { es: 'mundo', en: 'world' },
    note: {
      es: 'En 2015 se hizo viral la carta de dimisión de una profesora china, de una sola frase: 世界那么大，我想去看看.',
      en: "In 2015 a Chinese teacher's one-line resignation letter went viral: 世界那么大，我想去看看.",
    },
  },
  {
    id: 's-shijie-name-da',
    hanzi: '世界那么大，我想去看看。',
    pinyin: 'shì jiè nà me dà wǒ xiǎng qù kàn kan',
    kind: 'sentence',
    tokens: ['世界', '那么', '大', '我', '想', '去', '看看'],
    meaning: { es: 'El mundo es tan grande… quiero ir a verlo.', en: 'The world is so big, I want to go and see it.' },
  },
  // ── 302 小时 ──
  {
    id: 'xiaoshi-hour',
    hanzi: '小时',
    pinyin: 'xiǎo shí',
    kind: 'word',
    meaning: { es: 'hora (duración)', en: 'hour' },
    note: {
      es: 'Para contar tiempo: 两个小时 = dos horas. La hora del reloj es 点: 两点 = las dos.',
      en: "For durations: 两个小时 = two hours. Clock time uses 点: 两点 = two o'clock.",
    },
  },
  {
    id: 's-wo-deng-le-yige-xiaoshi',
    hanzi: '我等了一个小时。',
    pinyin: 'wǒ děng le yí ge xiǎo shí',
    kind: 'sentence',
    tokens: ['我', '等', '了', '一个', '小时'],
    meaning: { es: 'He esperado una hora.', en: 'I waited an hour.' },
  },
  // ── 303 重要 ──
  {
    id: 'zhongyao',
    hanzi: '重要',
    pinyin: 'zhòng yào',
    kind: 'word',
    meaning: { es: 'importante', en: 'important' },
    note: {
      es: '重 (pesado) + 要 (necesario): lo que tiene peso. Aquí 重 es zhòng; en 重新 (de nuevo) se lee chóng.',
      en: '重 (heavy) + 要 (needed): what carries weight. Here 重 is zhòng; in 重新 (again) it is chóng.',
    },
  },
  {
    id: 's-zhege-hen-zhongyao',
    hanzi: '这个很重要。',
    pinyin: 'zhè ge hěn zhòng yào',
    kind: 'sentence',
    tokens: ['这个', '很', '重要'],
    meaning: { es: 'Esto es muy importante.', en: 'This is really important.' },
  },
  // ── 304 谈 ──
  {
    id: 'tan-talk',
    hanzi: '谈',
    pinyin: 'tán',
    kind: 'word',
    meaning: { es: 'hablar (de algo), tratar', en: 'to talk about, discuss' },
    note: {
      es: 'A la izquierda, 讠 (palabra), como en 说 y 谢. Más serio que 说: se 谈 de trabajo o de dinero.',
      en: 'On the left is 讠 (speech), as in 说 and 谢. More serious than 说: you 谈 work or money.',
    },
  },
  {
    id: 's-women-zai-tan-gongzuo',
    hanzi: '我们在谈工作。',
    pinyin: 'wǒ men zài tán gōng zuò',
    kind: 'sentence',
    tokens: ['我们', '在', '谈', '工作'],
    meaning: { es: 'Estamos hablando de trabajo.', en: "We're talking about work." },
  },
  // ── 305 别人 ──
  {
    id: 'bieren',
    hanzi: '别人',
    pinyin: 'bié ren',
    kind: 'word',
    meaning: { es: 'los demás, otra gente', en: 'other people' },
    note: {
      es: '别 aquí es «otro». Ojo: delante de un verbo, 别 es «no»: 别走 = no te vayas.',
      en: '别 here means "other". Careful: before a verb, 别 means "don\'t": 别走 = don\'t go.',
    },
  },
  {
    id: 's-bie-gaosu-bieren',
    hanzi: '别告诉别人。',
    pinyin: 'bié gào su bié ren',
    kind: 'sentence',
    tokens: ['别', '告诉', '别人'],
    meaning: { es: 'No se lo digas a nadie.', en: "Don't tell anyone." },
  },
  // ── 306 男人 ──
  {
    id: 'nanren',
    hanzi: '男人',
    pinyin: 'nán rén',
    kind: 'word',
    meaning: { es: 'hombre', en: 'man' },
    note: {
      es: '男 = 田 (campo) + 力 (fuerza): piensa en la fuerza que trabaja el campo.',
      en: '男 = 田 (field) + 力 (strength): think of strength working the field.',
    },
  },
  {
    id: 's-ta-shi-ge-hao-nanren',
    hanzi: '他是个好男人。',
    pinyin: 'tā shì ge hǎo nán rén',
    kind: 'sentence',
    tokens: ['他', '是', '个', '好', '男人'],
    meaning: { es: 'Es un buen hombre.', en: "He's a good man." },
  },
  // ── 307 头 ──
  {
    id: 'tou-head',
    hanzi: '头',
    pinyin: 'tóu',
    kind: 'word',
    meaning: { es: 'cabeza', en: 'head' },
    note: {
      es: 'Sin tono también es sufijo: 里头 (dentro), 馒头 (panecillo al vapor).',
      en: 'Toneless, it is also a suffix: 里头 (inside), 馒头 (steamed bun).',
    },
  },
  {
    id: 's-wo-tou-hen-teng',
    hanzi: '我头很疼。',
    pinyin: 'wǒ tóu hěn téng',
    kind: 'sentence',
    tokens: ['我', '头', '很', '疼'],
    meaning: { es: 'Me duele mucho la cabeza.', en: 'My head really hurts.' },
  },
  // ── 308 机会 ──
  {
    id: 'jihui',
    hanzi: '机会',
    pinyin: 'jī huì',
    kind: 'word',
    meaning: { es: 'oportunidad', en: 'chance, opportunity' },
    note: {
      es: '有机会… = si surge la ocasión…: la forma amable de dejar un plan en el aire.',
      en: "有机会… = if there's a chance…: the polite way to leave a plan open.",
    },
  },
  {
    id: 's-zai-gei-wo-yici-jihui',
    hanzi: '再给我一次机会。',
    pinyin: 'zài gěi wǒ yí cì jī huì',
    kind: 'sentence',
    tokens: ['再', '给', '我', '一', '次', '机会'],
    meaning: { es: 'Dame otra oportunidad.', en: 'Give me one more chance.' },
  },
  // ── 309 岁 ──
  {
    id: 'sui-age',
    hanzi: '岁',
    pinyin: 'suì',
    kind: 'word',
    meaning: { es: 'años (de edad)', en: 'years old' },
    note: {
      es: 'Detrás del número y sin verbo: 我三十岁 = tengo treinta años.',
      en: "After the number, no verb needed: 我三十岁 = I'm thirty.",
    },
  },
  {
    id: 's-ni-ji-sui-le',
    hanzi: '你几岁了？',
    pinyin: 'nǐ jǐ suì le',
    kind: 'sentence',
    tokens: ['你', '几', '岁', '了'],
    meaning: { es: '¿Cuántos años tienes? (a un niño)', en: 'How old are you? (to a child)' },
  },
  // ── 310 出去 ──
  {
    id: 'chuqu',
    hanzi: '出去',
    pinyin: 'chū qu',
    kind: 'word',
    meaning: { es: 'salir', en: 'to go out' },
    note: {
      es: '出 (salir) + 去 (alejarse). Lo contrario: 进来, «entrar».',
      en: '出 (out) + 去 (away). The opposite: 进来, "come in".',
    },
  },
  {
    id: 's-wo-chuqu-yixia',
    hanzi: '我出去一下。',
    pinyin: 'wǒ chū qu yí xià',
    kind: 'sentence',
    tokens: ['我', '出去', '一下'],
    meaning: { es: 'Salgo un momento.', en: "I'm stepping out for a minute." },
  },
  // ── 311 活 ──
  {
    id: 'huo-alive',
    hanzi: '活',
    pinyin: 'huó',
    kind: 'word',
    meaning: { es: 'vivir; vivo', en: 'to live; alive' },
    note: {
      es: 'A la izquierda, 氵 (agua): piensa que sin agua no hay vida. La h es una jota suave: «juó».',
      en: 'On the left is 氵 (water): think "no water, no life".',
    },
  },
  {
    id: 's-yu-hai-huo-zhe',
    hanzi: '鱼还活着。',
    pinyin: 'yú hái huó zhe',
    kind: 'sentence',
    tokens: ['鱼', '还', '活', '着'],
    meaning: { es: 'El pez sigue vivo.', en: 'The fish is still alive.' },
  },
  // ── 312 看见 ──
  {
    id: 'kanjian',
    hanzi: '看见',
    pinyin: 'kàn jiàn',
    kind: 'word',
    meaning: { es: 'ver', en: 'to see' },
    note: {
      es: '看 es mirar; 看见 es ver de verdad. 见 marca el resultado.',
      en: '看 is to look; 看见 is to actually see. 见 marks the result.',
    },
  },
  {
    id: 's-ni-kanjian-wo-de-shouji-le-ma',
    hanzi: '你看见我的手机了吗？',
    pinyin: 'nǐ kàn jiàn wǒ de shǒu jī le ma',
    kind: 'sentence',
    tokens: ['你', '看见', '我', '的', '手机', '了', '吗'],
    meaning: { es: '¿Has visto mi móvil?', en: 'Have you seen my phone?' },
  },
  // ── 314 打电话 ──
  {
    id: 'dadianhua',
    hanzi: '打电话',
    pinyin: 'dǎ diàn huà',
    kind: 'word',
    meaning: { es: 'llamar por teléfono', en: 'to make a phone call' },
    note: {
      es: 'Literalmente «golpear el habla eléctrica»: 打 vale para mil acciones. A quién, con 给: 给妈妈打电话.',
      en: 'Literally "hit the electric speech": 打 covers a thousand actions. Who you call goes with 给: 给妈妈打电话.',
    },
  },
  {
    id: 's-wo-gei-ni-dadianhua',
    hanzi: '我给你打电话。',
    pinyin: 'wǒ gěi nǐ dǎ diàn huà',
    kind: 'sentence',
    tokens: ['我', '给', '你', '打电话'],
    meaning: { es: 'Te llamo.', en: "I'll call you." },
  },
  // ── 315 喂 ──
  {
    id: 'wei-hello',
    hanzi: '喂',
    pinyin: 'wéi',
    kind: 'word',
    meaning: { es: '¿diga? (al teléfono)', en: 'hello? (on the phone)' },
    say: '围',
    note: {
      es: 'Al teléfono se dice wéi, subiendo, como un «¿sí?». Con cuarto tono, wèi, es un «¡eh, oiga!» seco.',
      en: 'On the phone it is wéi, rising like a question. With a falling tone, wèi, it is a blunt "hey, you!".',
    },
  },
  {
    id: 's-wei-nihao',
    hanzi: '喂，你好！',
    pinyin: 'wéi nǐ hǎo',
    kind: 'sentence',
    tokens: ['喂', '你好'],
    meaning: { es: '¿Diga? ¡Hola!', en: 'Hello? Hi!' },
  },
  // ── 316 好像 ──
  {
    id: 'haoxiang',
    hanzi: '好像',
    pinyin: 'hǎo xiàng',
    kind: 'word',
    meaning: { es: 'parece que', en: 'it seems, looks like' },
    note: {
      es: '像 = parecerse. 好像 suaviza lo que dices: 好像不对 = me parece que no está bien.',
      en: '像 = to look like. 好像 softens what you say: 好像不对 = something seems off.',
    },
  },
  {
    id: 's-ta-haoxiang-bu-zai-jia',
    hanzi: '他好像不在家。',
    pinyin: 'tā hǎo xiàng bú zài jiā',
    kind: 'sentence',
    tokens: ['他', '好像', '不', '在', '家'],
    meaning: { es: 'Parece que no está en casa.', en: "He doesn't seem to be home." },
  },
  // ── 317 得到 ──
  {
    id: 'dedao',
    hanzi: '得到',
    pinyin: 'dé dào',
    kind: 'word',
    meaning: { es: 'conseguir, obtener', en: 'to get, obtain' },
    note: {
      es: 'Aquí 得 se lee dé, «conseguir», y no es la partícula de.',
      en: 'Here 得 is read dé, "obtain", not the particle de.',
    },
  },
  {
    id: 's-wo-dedao-le-zhe-fen-gongzuo',
    hanzi: '我得到了这份工作。',
    pinyin: 'wǒ dé dào le zhè fèn gōng zuò',
    kind: 'sentence',
    tokens: ['我', '得到', '了', '这', '份', '工作'],
    meaning: { es: 'Me han dado el trabajo.', en: 'I got the job.' },
  },
  // ── 318 警察 ──
  {
    id: 'jingcha',
    hanzi: '警察',
    pinyin: 'jǐng chá',
    kind: 'word',
    meaning: { es: 'policía', en: 'police' },
    note: {
      es: '警 (alerta) + 察 (observar): los que vigilan. Hablando de una persona, 警察 es «un policía».',
      en: '警 (alert) + 察 (observe): the ones who keep watch. It also means "a police officer".',
    },
  },
  {
    id: 's-kuai-jiao-jingcha',
    hanzi: '快叫警察！',
    pinyin: 'kuài jiào jǐng chá',
    kind: 'sentence',
    tokens: ['快', '叫', '警察'],
    meaning: { es: '¡Llama a la policía, rápido!', en: 'Call the police, quick!' },
  },
  // ── 319 完 ──
  {
    id: 'wan-finish',
    hanzi: '完',
    pinyin: 'wán',
    kind: 'word',
    meaning: { es: 'terminar, acabar', en: 'to finish' },
    note: {
      es: 'Detrás de otro verbo: 吃完 = acabar de comer, 说完 = terminar de hablar.',
      en: 'After another verb: 吃完 = finish eating, 说完 = finish talking.',
    },
  },
  {
    id: 's-wo-chi-wan-le',
    hanzi: '我吃完了。',
    pinyin: 'wǒ chī wán le',
    kind: 'sentence',
    tokens: ['我', '吃', '完', '了'],
    meaning: { es: 'Ya he terminado de comer.', en: "I've finished eating." },
  },
  // ── 320 张 ──
  {
    id: 'zhang-sheet',
    hanzi: '张',
    pinyin: 'zhāng',
    kind: 'word',
    meaning: { es: '(clasificador) cosas planas', en: '(measure word) flat things' },
    note: {
      es: 'Para lo que tiene superficie: entradas, fotos, mesas, camas. También es un apellido muy común.',
      en: 'For anything with a flat surface: tickets, photos, tables, beds. Also a very common surname.',
    },
  },
  {
    id: 's-wo-yao-liang-zhang-piao',
    hanzi: '我要两张票。',
    pinyin: 'wǒ yào liǎng zhāng piào',
    kind: 'sentence',
    tokens: ['我', '要', '两', '张', '票'],
    meaning: { es: 'Quiero dos entradas.', en: "I'd like two tickets." },
  },
  // ── 321 儿子 ──
  {
    id: 'erzi',
    hanzi: '儿子',
    pinyin: 'ér zi',
    kind: 'word',
    meaning: { es: 'hijo', en: 'son' },
    note: {
      es: '儿 = niño, y 子 va sin tono. Hija es 女儿.',
      en: '儿 = child, and 子 is toneless. Daughter is 女儿.',
    },
  },
  {
    id: 's-zhe-shi-wo-erzi',
    hanzi: '这是我儿子。',
    pinyin: 'zhè shì wǒ ér zi',
    kind: 'sentence',
    tokens: ['这', '是', '我', '儿子'],
    meaning: { es: 'Este es mi hijo.', en: 'This is my son.' },
  },
  // ── 322 之后 ──
  {
    id: 'zhihou',
    hanzi: '之后',
    pinyin: 'zhī hòu',
    kind: 'word',
    meaning: { es: 'después (de)', en: 'after, later' },
    note: {
      es: 'Va detrás: 一年之后 = un año después. Como 以后, un poco más formal.',
      en: 'It comes after: 一年之后 = a year later. Like 以后, a touch more formal.',
    },
  },
  {
    id: 's-yige-xiaoshi-zhihou-jian',
    hanzi: '一个小时之后见。',
    pinyin: 'yí ge xiǎo shí zhī hòu jiàn',
    kind: 'sentence',
    tokens: ['一个', '小时', '之后', '见'],
    meaning: { es: 'Nos vemos dentro de una hora.', en: 'See you in an hour.' },
  },
  // ── 323 漂亮 ──
  {
    id: 'piaoliang',
    hanzi: '漂亮',
    pinyin: 'piào liang',
    kind: 'word',
    meaning: { es: 'guapo, bonito', en: 'pretty, beautiful' },
    note: {
      es: 'Para personas y cosas. Ante algo bien hecho, 漂亮！ es «¡bravo!».',
      en: 'For people and things. For a job well done, 漂亮！ means "nice one!"',
    },
  },
  {
    id: 's-ni-jintian-zhen-piaoliang',
    hanzi: '你今天真漂亮！',
    pinyin: 'nǐ jīn tiān zhēn piào liang',
    kind: 'sentence',
    tokens: ['你', '今天', '真', '漂亮'],
    meaning: { es: '¡Qué guapa estás hoy!', en: 'You look beautiful today!' },
  },
  // ── 324 分钟 ──
  {
    id: 'fenzhong',
    hanzi: '分钟',
    pinyin: 'fēn zhōng',
    kind: 'word',
    meaning: { es: 'minuto (duración)', en: 'minute (duration)' },
    note: {
      es: 'Para contar tiempo: 五分钟 = cinco minutos. En la hora del reloj basta 分: 八点十分.',
      en: 'For durations: 五分钟 = five minutes. Clock time just uses 分: 八点十分.',
    },
  },
  {
    id: 's-deng-wo-wu-fenzhong',
    hanzi: '等我五分钟。',
    pinyin: 'děng wǒ wǔ fēn zhōng',
    kind: 'sentence',
    tokens: ['等', '我', '五', '分钟'],
    meaning: { es: 'Dame cinco minutos.', en: 'Give me five minutes.' },
  },
  // ── 325 接 ──
  {
    id: 'jie-pickup',
    hanzi: '接',
    pinyin: 'jiē',
    kind: 'word',
    meaning: { es: 'recoger (a alguien); coger (el teléfono)', en: 'to pick up, meet; to answer' },
    note: {
      es: 'La idea es «recibir lo que llega»: a alguien en el aeropuerto, una llamada (接电话), un balón.',
      en: 'The idea is "receive what comes": someone at the airport, a call (接电话), a ball.',
    },
  },
  {
    id: 's-wo-qu-jichang-jie-ni',
    hanzi: '我去机场接你。',
    pinyin: 'wǒ qù jī chǎng jiē nǐ',
    kind: 'sentence',
    tokens: ['我', '去', '机场', '接', '你'],
    meaning: { es: 'Voy a recogerte al aeropuerto.', en: "I'll pick you up at the airport." },
  },
  // ── 326 场 ──
  {
    id: 'chang-event',
    hanzi: '场',
    pinyin: 'chǎng',
    kind: 'word',
    meaning: { es: '(clasificador) partidos, funciones', en: '(measure word) games, shows' },
    say: '厂',
    note: {
      es: 'Ya lo viste en 机场: es «terreno abierto». Para eventos: 一场比赛 = un partido.',
      en: 'You met it in 机场: open ground. For events: 一场比赛 = a match.',
    },
  },
  {
    id: 's-zhe-chang-bisai-hen-zhongyao',
    hanzi: '这场比赛很重要。',
    pinyin: 'zhè chǎng bǐ sài hěn zhòng yào',
    kind: 'sentence',
    tokens: ['这', '场', '比赛', '很', '重要'],
    meaning: { es: 'Este partido es muy importante.', en: 'This game is really important.' },
  },
  // ── 327 再见 (course word) ──
  {
    id: 's-zaijian-mingtian-jian',
    hanzi: '再见，明天见！',
    pinyin: 'zài jiàn míng tiān jiàn',
    kind: 'sentence',
    tokens: ['再见', '明天', '见'],
    meaning: { es: '¡Adiós, hasta mañana!', en: 'Bye, see you tomorrow!' },
  },
  // ── 328 求 ──
  {
    id: 'qiu-beg',
    hanzi: '求',
    pinyin: 'qiú',
    kind: 'word',
    meaning: { es: 'pedir, suplicar', en: 'to beg, plead' },
    note: {
      es: 'Pedir con insistencia, casi rogar. La q es una «ch» con soplo de aire: casi «chiú».',
      en: 'To ask hard, close to begging. q is the "ch" of "cheese": roughly "chyoh", rising.',
    },
  },
  {
    id: 's-qiu-ni-le',
    hanzi: '求你了！',
    pinyin: 'qiú nǐ le',
    kind: 'sentence',
    tokens: ['求', '你', '了'],
    meaning: { es: '¡Porfa, te lo pido!', en: "Please, I'm begging you!" },
  },
  // ── 329 刚 ──
  {
    id: 'gang-just',
    hanzi: '刚',
    pinyin: 'gāng',
    kind: 'word',
    meaning: { es: 'acabar de', en: 'just (now)' },
    note: {
      es: '刚 + verbo = acabar de + verbo. 刚才 = hace un momento.',
      en: '刚 + verb = have just done it. 刚才 = a moment ago.',
    },
  },
  {
    id: 's-wo-gang-dao',
    hanzi: '我刚到。',
    pinyin: 'wǒ gāng dào',
    kind: 'sentence',
    tokens: ['我', '刚', '到'],
    meaning: { es: 'Acabo de llegar.', en: 'I just got here.' },
  },
  // ── 330 如何 ──
  {
    id: 'ruhe',
    hanzi: '如何',
    pinyin: 'rú hé',
    kind: 'word',
    meaning: { es: 'cómo (formal)', en: 'how (formal)' },
    note: {
      es: 'La versión culta de 怎么 y 怎么样. La oirás en noticias, anuncios y reuniones.',
      en: 'The formal version of 怎么 and 怎么样. You hear it in the news, in ads and in meetings.',
    },
  },
  {
    id: 's-ni-juede-ruhe',
    hanzi: '你觉得如何？',
    pinyin: 'nǐ jué de rú hé',
    kind: 'sentence',
    tokens: ['你', '觉得', '如何'],
    meaning: { es: '¿Qué te parece?', en: 'What do you think?' },
  },
  // ── 331 比赛 ──
  {
    id: 'bisai',
    hanzi: '比赛',
    pinyin: 'bǐ sài',
    kind: 'word',
    meaning: { es: 'partido, competición', en: 'match, competition' },
    note: {
      es: '比 (comparar) + 赛 (competir): ver quién gana.',
      en: '比 (compare) + 赛 (compete): see who wins.',
    },
  },
  {
    id: 's-women-qu-kan-bisai-ba',
    hanzi: '我们去看比赛吧。',
    pinyin: 'wǒ men qù kàn bǐ sài ba',
    kind: 'sentence',
    tokens: ['我们', '去', '看', '比赛', '吧'],
    meaning: { es: 'Vamos a ver el partido.', en: "Let's go watch the game." },
  },
  // ── 332 呀 ──
  {
    id: 'ya-particle',
    hanzi: '呀',
    pinyin: 'ya',
    kind: 'word',
    meaning: { es: '(partícula: 啊 tras vocal)', en: '(particle: 啊 after a vowel)' },
    note: {
      es: 'Es 啊 pegado a una vocal: tras a, e, i, o, ü suena «ya». Pone emoción al final de la frase.',
      en: 'It is 啊 after a vowel: after a, e, i, o, ü it comes out as "ya". It adds feeling at the end.',
    },
  },
  {
    id: 's-shi-ni-ya',
    hanzi: '是你呀！',
    pinyin: 'shì nǐ ya',
    kind: 'sentence',
    tokens: ['是', '你', '呀'],
    meaning: { es: '¡Anda, eres tú!', en: "Oh, it's you!" },
  },
  // ── 333 情况 ──
  {
    id: 'qingkuang',
    hanzi: '情况',
    pinyin: 'qíng kuàng',
    kind: 'word',
    meaning: { es: 'situación', en: 'situation' },
    note: {
      es: 'Palabra de diario: 什么情况？ = ¿qué está pasando aquí?',
      en: "An everyday word: 什么情况？ = what's going on here?",
    },
  },
  {
    id: 's-xianzai-qingkuang-zenmeyang',
    hanzi: '现在情况怎么样？',
    pinyin: 'xiàn zài qíng kuàng zěn me yàng',
    kind: 'sentence',
    tokens: ['现在', '情况', '怎么样'],
    meaning: { es: '¿Cómo está la cosa ahora?', en: 'How are things now?' },
  },
  // ── 334 变 ──
  {
    id: 'bian-change',
    hanzi: '变',
    pinyin: 'biàn',
    kind: 'word',
    meaning: { es: 'cambiar', en: 'to change' },
    note: {
      es: 'Cambiar uno mismo: 天变了 = ha cambiado el tiempo. 变成 = convertirse en.',
      en: 'To change by itself: 天变了 = the weather has turned. 变成 = to turn into.',
    },
  },
  {
    id: 's-ni-bian-le',
    hanzi: '你变了。',
    pinyin: 'nǐ biàn le',
    kind: 'sentence',
    tokens: ['你', '变', '了'],
    meaning: { es: 'Has cambiado.', en: "You've changed." },
  },
  // ── 335 关系 ──
  {
    id: 'guanxi',
    hanzi: '关系',
    pinyin: 'guān xi',
    kind: 'word',
    meaning: { es: 'relación; contactos', en: 'relationship; connections' },
    note: {
      es: 'Ya conoces 没关系, «no pasa nada». En China, tener 关系 es tener contactos, o enchufe.',
      en: 'You know 没关系, "never mind". In China, having 关系 means having connections.',
    },
  },
  {
    id: 's-nimen-shi-shenme-guanxi',
    hanzi: '你们是什么关系？',
    pinyin: 'nǐ men shì shén me guān xi',
    kind: 'sentence',
    tokens: ['你们', '是', '什么', '关系'],
    meaning: { es: '¿Qué relación tenéis?', en: 'How do you two know each other?' },
  },
  // ── 336 真是 ──
  {
    id: 'zhenshi-really',
    hanzi: '真是',
    pinyin: 'zhēn shi',
    kind: 'word',
    meaning: { es: '¡vaya…! (exclamación)', en: 'what a…! (exclaiming)' },
    note: {
      es: '真 + 是 para exclamar, de sorpresa o de queja: 你真是… = ¡mira que eres…!',
      en: '真 + 是 for exclaiming, surprised or annoyed: 你真是… = you really are…!',
    },
  },
  {
    id: 's-zhenshi-tai-hao-le',
    hanzi: '真是太好了！',
    pinyin: 'zhēn shi tài hǎo le',
    kind: 'sentence',
    tokens: ['真是', '太', '好', '了'],
    meaning: { es: '¡Qué maravilla!', en: "That's wonderful!" },
  },
  // ── 337 女士 ──
  {
    id: 'nushi',
    hanzi: '女士',
    pinyin: 'nǚ shì',
    kind: 'word',
    meaning: { es: 'señora', en: 'lady, madam' },
    note: {
      es: 'Cortés y formal, como «señora». 女士们，先生们 = señoras y señores.',
      en: 'Polite and formal. 女士们，先生们 = ladies and gentlemen.',
    },
  },
  {
    id: 's-nushi-qing-zuo',
    hanzi: '女士，请坐。',
    pinyin: 'nǚ shì qǐng zuò',
    kind: 'sentence',
    tokens: ['女士', '请', '坐'],
    meaning: { es: 'Siéntese, señora.', en: "Please have a seat, ma'am." },
  },
  // ── 338 本 ──
  {
    id: 'ben-book',
    hanzi: '本',
    pinyin: 'běn',
    kind: 'word',
    meaning: { es: '(clasificador) libros', en: '(measure word) books' },
    note: {
      es: 'Es 木 (árbol) con una raya en la raíz: «origen». Como clasificador cuenta libros y cuadernos.',
      en: '木 (tree) with a mark at the root: "origin". As a measure word it counts books.',
    },
  },
  {
    id: 's-wo-mai-le-yi-ben-shu',
    hanzi: '我买了一本书。',
    pinyin: 'wǒ mǎi le yì běn shū',
    kind: 'sentence',
    tokens: ['我', '买', '了', '一', '本', '书'],
    meaning: { es: 'Me he comprado un libro.', en: 'I bought a book.' },
  },
  // ── 339 马上 ──
  {
    id: 'mashang',
    hanzi: '马上',
    pinyin: 'mǎ shàng',
    kind: 'word',
    meaning: { es: 'enseguida', en: 'right away' },
    note: {
      es: 'Literalmente «encima del caballo»: piensa en alguien ya montado, listo para salir.',
      en: 'Literally "on horseback": picture someone already in the saddle, ready to go.',
    },
  },
  {
    id: 's-wo-mashang-lai',
    hanzi: '我马上来！',
    pinyin: 'wǒ mǎ shàng lái',
    kind: 'sentence',
    tokens: ['我', '马上', '来'],
    meaning: { es: '¡Voy enseguida!', en: "I'll be right there!" },
  },
  // ── 340 决定 ──
  {
    id: 'jueding',
    hanzi: '决定',
    pinyin: 'jué dìng',
    kind: 'word',
    meaning: { es: 'decidir; decisión', en: 'to decide; decision' },
    note: {
      es: 'Verbo y sustantivo a la vez. 我决定了 = ya lo he decidido.',
      en: "Both verb and noun. 我决定了 = I've made up my mind.",
    },
  },
  {
    id: 's-ni-jueding-le-ma',
    hanzi: '你决定了吗？',
    pinyin: 'nǐ jué dìng le ma',
    kind: 'sentence',
    tokens: ['你', '决定', '了', '吗'],
    meaning: { es: '¿Ya lo has decidido?', en: 'Have you decided?' },
  },
  // ── 341 见到 ──
  {
    id: 'jiandao',
    hanzi: '见到',
    pinyin: 'jiàn dào',
    kind: 'word',
    meaning: { es: 'llegar a ver, encontrarse con', en: 'to get to see, meet' },
    note: {
      es: '到 marca que lo consigues: 没见到他 = no llegué a verlo.',
      en: "到 shows you managed it: 没见到他 = I didn't get to see him.",
    },
  },
  {
    id: 's-hen-gaoxing-jiandao-ni',
    hanzi: '很高兴见到你。',
    pinyin: 'hěn gāo xìng jiàn dào nǐ',
    kind: 'sentence',
    tokens: ['很', '高兴', '见到', '你'],
    meaning: { es: 'Me alegro de verte.', en: 'Good to see you.' },
  },
  // ── 342 根本 ──
  {
    id: 'genben',
    hanzi: '根本',
    pinyin: 'gēn běn',
    kind: 'word',
    meaning: { es: 'en absoluto (con 不)', en: 'at all (with 不)' },
    note: {
      es: 'Literalmente «raíz»: 根本不 = ni de raíz, para nada.',
      en: 'Literally "root": 根本不 = not at all, right down to the root.',
    },
  },
  {
    id: 's-wo-genben-bu-zhidao',
    hanzi: '我根本不知道。',
    pinyin: 'wǒ gēn běn bù zhī dao',
    kind: 'sentence',
    tokens: ['我', '根本', '不', '知道'],
    meaning: { es: 'No tenía ni idea.', en: 'I had no idea.' },
  },
  // ── 343 关于 ──
  {
    id: 'guanyu',
    hanzi: '关于',
    pinyin: 'guān yú',
    kind: 'word',
    meaning: { es: 'sobre, acerca de', en: 'about' },
    note: {
      es: '关于 + tema: 关于中国 = sobre China. Lo verás mucho en títulos.',
      en: '关于 + topic: 关于中国 = about China. Common in titles.',
    },
  },
  {
    id: 's-zhe-ben-shu-guanyu-zhongguo',
    hanzi: '这本书是关于中国的。',
    pinyin: 'zhè běn shū shì guān yú Zhōng guó de',
    kind: 'sentence',
    tokens: ['这', '本', '书', '是', '关于', '中国', '的'],
    meaning: { es: 'Este libro es sobre China.', en: 'This book is about China.' },
  },
  // ── 345 难 ──
  {
    id: 'nan-hard',
    hanzi: '难',
    pinyin: 'nán',
    kind: 'word',
    meaning: { es: 'difícil', en: 'difficult, hard' },
    note: {
      es: 'Lo contrario de 容易 (fácil). 难吃 = malo de sabor: el contrario de 好吃.',
      en: 'The opposite of 容易 (easy). 难吃 = tastes bad: the opposite of 好吃.',
    },
  },
  {
    id: 's-zhongwen-nan-ma',
    hanzi: '中文难吗？',
    pinyin: 'Zhōng wén nán ma',
    kind: 'sentence',
    tokens: ['中文', '难', '吗'],
    meaning: { es: '¿Es difícil el chino?', en: 'Is Chinese hard?' },
  },
  // ── 346 只要 ──
  {
    id: 'zhiyao',
    hanzi: '只要',
    pinyin: 'zhǐ yào',
    kind: 'word',
    meaning: { es: 'con tal de que, basta con', en: 'as long as' },
    note: {
      es: 'Suele ir con 就: 只要…就… = con tal de que…, ya….',
      en: 'Usually paired with 就: 只要…就… = as long as…, then….',
    },
  },
  {
    id: 's-zhiyao-ni-xihuan-jiu-hao',
    hanzi: '只要你喜欢就好。',
    pinyin: 'zhǐ yào nǐ xǐ huan jiù hǎo',
    kind: 'sentence',
    tokens: ['只要', '你', '喜欢', '就', '好'],
    meaning: { es: 'Mientras a ti te guste, perfecto.', en: "As long as you like it, that's what matters." },
  },
  // ── 347 里面 ──
  {
    id: 'limian',
    hanzi: '里面',
    pinyin: 'lǐ miàn',
    kind: 'word',
    meaning: { es: 'dentro', en: 'inside' },
    note: {
      es: '里 (dentro) + 面 (lado). Lo contrario: 外面, fuera.',
      en: '里 (in) + 面 (side). The opposite: 外面, outside.',
    },
  },
  {
    id: 's-limian-youren-ma',
    hanzi: '里面有人吗？',
    pinyin: 'lǐ miàn yǒu rén ma',
    kind: 'sentence',
    tokens: ['里面', '有人', '吗'],
    meaning: { es: '¿Hay alguien dentro?', en: 'Is anyone in there?' },
  },
  // ── 348 每 ──
  {
    id: 'mei-every',
    hanzi: '每',
    pinyin: 'měi',
    kind: 'word',
    meaning: { es: 'cada', en: 'every, each' },
    note: {
      es: 'Casi siempre con 都 detrás: 每天都… = todos los días….',
      en: 'Nearly always followed by 都: 每天都… = every single day….',
    },
  },
  {
    id: 's-wo-mei-nian-dou-qu-zhongguo',
    hanzi: '我每年都去中国。',
    pinyin: 'wǒ měi nián dōu qù Zhōng guó',
    kind: 'sentence',
    tokens: ['我', '每', '年', '都', '去', '中国'],
    meaning: { es: 'Voy a China todos los años.', en: 'I go to China every year.' },
  },
  // ── 349 份 ──
  {
    id: 'fen-portion',
    hanzi: '份',
    pinyin: 'fèn',
    kind: 'word',
    meaning: { es: '(clasificador) raciones, copias', en: '(measure word) portions, copies' },
    note: {
      es: 'Para raciones, periódicos y trabajos: 一份饺子, 一份工作.',
      en: 'For portions, newspapers and jobs: 一份饺子, 一份工作.',
    },
  },
  {
    id: 's-lai-yi-fen-jiaozi',
    hanzi: '来一份饺子。',
    pinyin: 'lái yí fèn jiǎo zi',
    kind: 'sentence',
    tokens: ['来', '一', '份', '饺子'],
    meaning: { es: 'Una ración de jiaozi, por favor.', en: 'One order of dumplings, please.' },
  },
  // ── 350 到底 ──
  {
    id: 'daodi',
    hanzi: '到底',
    pinyin: 'dào dǐ',
    kind: 'word',
    meaning: { es: 'al final; ¿pero…?', en: 'in the end; …on earth' },
    note: {
      es: 'Literalmente «hasta el fondo». En preguntas mete prisa: 你到底要什么？ = ¿pero tú qué quieres?',
      en: 'Literally "to the bottom". In questions it presses: 你到底要什么？ = what on earth do you want?',
    },
  },
  {
    id: 's-ni-daodi-qu-bu-qu',
    hanzi: '你到底去不去？',
    pinyin: 'nǐ dào dǐ qù bú qù',
    kind: 'sentence',
    tokens: ['你', '到底', '去', '不', '去'],
    meaning: { es: 'Entonces, ¿vas o no vas?', en: 'So are you going or not?' },
  },
  // ── 351 了解 ──
  {
    id: 'liaojie',
    hanzi: '了解',
    pinyin: 'liǎo jiě',
    kind: 'word',
    meaning: { es: 'conocer a fondo', en: 'to know well, understand' },
    note: {
      es: '¡Ojo! Aquí 了 se lee liǎo, no le. Es conocer a fondo, más que 知道.',
      en: 'Careful: here 了 is read liǎo, not le. It means knowing well, more than 知道.',
    },
  },
  {
    id: 's-wo-hen-liaojie-ta',
    hanzi: '我很了解他。',
    pinyin: 'wǒ hěn liǎo jiě tā',
    kind: 'sentence',
    tokens: ['我', '很', '了解', '他'],
    meaning: { es: 'Lo conozco muy bien.', en: 'I know him very well.' },
  },
  // ── 353 站 ──
  {
    id: 'zhan-station',
    hanzi: '站',
    pinyin: 'zhàn',
    kind: 'word',
    meaning: { es: 'estación, parada; estar de pie', en: 'station, stop; to stand' },
    note: {
      es: 'Ya lo viste en 火车站. Como verbo es estar de pie: 站着 = de pie.',
      en: 'You met it in 火车站. As a verb it means to stand: 站着 = standing.',
    },
  },
  {
    id: 's-ditie-zhan-zai-nar',
    hanzi: '地铁站在哪儿？',
    pinyin: 'dì tiě zhàn zài nǎ r',
    kind: 'sentence',
    tokens: ['地铁', '站', '在', '哪儿'],
    meaning: { es: '¿Dónde está la estación de metro?', en: 'Where is the subway station?' },
  },
  // ── 354 结束 ──
  {
    id: 'jieshu',
    hanzi: '结束',
    pinyin: 'jié shù',
    kind: 'word',
    meaning: { es: 'terminar, acabarse', en: 'to end, be over' },
    note: {
      es: 'Para eventos que se acaban: la clase, la fiesta, el partido. Para acabar tú algo, 完.',
      en: 'For events coming to an end: a class, a party, a game. For finishing something yourself, use 完.',
    },
  },
  {
    id: 's-bisai-jieshu-le',
    hanzi: '比赛结束了。',
    pinyin: 'bǐ sài jié shù le',
    kind: 'sentence',
    tokens: ['比赛', '结束', '了'],
    meaning: { es: 'Se acabó el partido.', en: 'The game is over.' },
  },
  // ── 355 公司 ──
  {
    id: 'gongsi',
    hanzi: '公司',
    pinyin: 'gōng sī',
    kind: 'word',
    meaning: { es: 'empresa', en: 'company' },
    note: {
      es: '公 (público) + 司 (dirigir). 去公司 = ir a la oficina.',
      en: '公 (public) + 司 (manage). 去公司 = to go to the office.',
    },
  },
  {
    id: 's-ni-zai-nage-gongsi-gongzuo',
    hanzi: '你在哪个公司工作？',
    pinyin: 'nǐ zài nǎ ge gōng sī gōng zuò',
    kind: 'sentence',
    tokens: ['你', '在', '哪个', '公司', '工作'],
    meaning: { es: '¿En qué empresa trabajas?', en: 'Which company do you work for?' },
  },
  // ── 356 成为 ──
  {
    id: 'chengwei',
    hanzi: '成为',
    pinyin: 'chéng wéi',
    kind: 'word',
    meaning: { es: 'llegar a ser', en: 'to become' },
    note: {
      es: 'Aquí 为 se lee wéi, no wèi. Más formal que 成.',
      en: 'Here 为 is read wéi, not wèi. More formal than 成.',
    },
  },
  {
    id: 's-wo-xiang-chengwei-yisheng',
    hanzi: '我想成为医生。',
    pinyin: 'wǒ xiǎng chéng wéi yī shēng',
    kind: 'sentence',
    tokens: ['我', '想', '成为', '医生'],
    meaning: { es: 'Quiero ser médico.', en: 'I want to become a doctor.' },
  },
  // ── 357 永远 ──
  {
    id: 'yongyuan',
    hanzi: '永远',
    pinyin: 'yǒng yuǎn',
    kind: 'word',
    meaning: { es: 'para siempre', en: 'forever, always' },
    note: {
      es: '永 (eterno) + 远 (lejos), que ya conoces.',
      en: '永 (eternal) + 远 (far), which you already know.',
    },
  },
  {
    id: 's-wo-yongyuan-ai-ni',
    hanzi: '我永远爱你。',
    pinyin: 'wǒ yǒng yuǎn ài nǐ',
    kind: 'sentence',
    tokens: ['我', '永远', '爱', '你'],
    meaning: { es: 'Te querré siempre.', en: "I'll love you forever." },
  },
  // ── 358 帮助 ──
  {
    id: 'bangzhu',
    hanzi: '帮助',
    pinyin: 'bāng zhù',
    kind: 'word',
    meaning: { es: 'ayuda; ayudar', en: 'help' },
    note: {
      es: 'Más formal que 帮, y también sirve de sustantivo: «la ayuda».',
      en: 'More formal than 帮, and it also works as a noun: "help".',
    },
  },
  {
    id: 's-xiexie-ni-de-bangzhu',
    hanzi: '谢谢你的帮助。',
    pinyin: 'xiè xie nǐ de bāng zhù',
    kind: 'sentence',
    tokens: ['谢谢', '你', '的', '帮助'],
    meaning: { es: 'Gracias por tu ayuda.', en: 'Thanks for your help.' },
  },
  // ── 359 来说 ──
  {
    id: 'laishuo',
    hanzi: '来说',
    pinyin: 'lái shuō',
    kind: 'word',
    meaning: { es: '(对…来说) para…', en: '(对…来说) for…' },
    note: {
      es: 'Casi siempre en 对…来说: 对我来说 = para mí, en mi caso.',
      en: "Almost always in 对…来说: 对我来说 = for me, as far as I'm concerned.",
    },
  },
  {
    id: 's-dui-wo-laishuo-tai-nan-le',
    hanzi: '对我来说，太难了。',
    pinyin: 'duì wǒ lái shuō tài nán le',
    kind: 'sentence',
    tokens: ['对', '我', '来说', '太', '难', '了'],
    meaning: { es: 'Para mí es demasiado difícil.', en: "It's too hard for me." },
  },
  // ── 361 哇 ──
  {
    id: 'wa-wow',
    hanzi: '哇',
    pinyin: 'wā',
    kind: 'word',
    meaning: { es: '¡hala!, ¡guau!', en: 'wow!' },
    note: {
      es: 'Sorpresa o admiración, como «¡hala!». Se alarga todo lo que haga falta.',
      en: 'Surprise or delight: it even sounds like "wow".',
    },
  },
  {
    id: 's-wa-tai-piaoliang-le',
    hanzi: '哇，太漂亮了！',
    pinyin: 'wā tài piào liang le',
    kind: 'sentence',
    tokens: ['哇', '太', '漂亮', '了'],
    meaning: { es: '¡Hala, qué bonito!', en: "Wow, it's so beautiful!" },
  },
  // ── 362 名 ──
  {
    id: 'ming-rank',
    hanzi: '名',
    pinyin: 'míng',
    kind: 'word',
    meaning: { es: 'puesto (en una clasificación)', en: 'place (in a ranking)' },
    note: {
      es: '第一名 = el primero, el ganador. También es «nombre», como en 名字.',
      en: '第一名 = first place, the winner. It also means "name", as in 名字.',
    },
  },
  {
    id: 's-ta-shi-diyi-ming',
    hanzi: '他是第一名。',
    pinyin: 'tā shì dì yī míng',
    kind: 'sentence',
    tokens: ['他', '是', '第一', '名'],
    meaning: { es: 'Ha quedado el primero.', en: 'He came first.' },
  },
  // ── 363 它们 ──
  {
    id: 'tamen-it',
    hanzi: '它们',
    pinyin: 'tā men',
    kind: 'word',
    meaning: { es: 'ellos, ellas (cosas, animales)', en: 'they (things, animals)' },
    note: {
      es: '它 (él, ella: cosa o animal) + 们. Suena igual que 他们 y 她们.',
      en: '它 = it (a thing or animal) + 们. Sounds just like 他们 and 她们.',
    },
  },
  {
    id: 's-tamen-it-hen-keai',
    hanzi: '它们很可爱。',
    pinyin: 'tā men hěn kě ài',
    kind: 'sentence',
    tokens: ['它们', '很', '可爱'],
    meaning: { es: 'Son muy monos.', en: "They're so cute." },
  },
  // ── 364 总 ──
  {
    id: 'zong-always',
    hanzi: '总',
    pinyin: 'zǒng',
    kind: 'word',
    meaning: { es: 'siempre', en: 'always' },
    note: {
      es: 'Forma corta de 总是. Y en la oficina: 王总 = el director Wang, el jefe.',
      en: 'Short for 总是. And at work: 王总 = Director Wang, the boss.',
    },
  },
  {
    id: 's-ni-zong-zheyang',
    hanzi: '你总这样！',
    pinyin: 'nǐ zǒng zhè yàng',
    kind: 'sentence',
    tokens: ['你', '总', '这样'],
    meaning: { es: '¡Siempre igual contigo!', en: "You're always like this!" },
  },
  // ── 365 确定 ──
  {
    id: 'queding',
    hanzi: '确定',
    pinyin: 'què dìng',
    kind: 'word',
    meaning: { es: 'estar seguro', en: 'to be sure' },
    note: {
      es: '确 (cierto) + 定 (fijo). 我不确定 = no estoy seguro.',
      en: "确 (certain) + 定 (fixed). 我不确定 = I'm not sure.",
    },
  },
  {
    id: 's-ni-queding-ma',
    hanzi: '你确定吗？',
    pinyin: 'nǐ què dìng ma',
    kind: 'sentence',
    tokens: ['你', '确定', '吗'],
    meaning: { es: '¿Estás seguro?', en: 'Are you sure?' },
  },
  // ── 366 有人 ──
  {
    id: 'youren',
    hanzi: '有人',
    pinyin: 'yǒu rén',
    kind: 'word',
    meaning: { es: 'alguien', en: 'someone' },
    note: {
      es: 'Literalmente «hay persona». Va al principio: 有人说… = hay quien dice….',
      en: 'Literally "there is a person". It goes first: 有人说… = some people say….',
    },
  },
  {
    id: 's-youren-zhao-ni',
    hanzi: '有人找你。',
    pinyin: 'yǒu rén zhǎo nǐ',
    kind: 'sentence',
    tokens: ['有人', '找', '你'],
    meaning: { es: 'Te busca alguien.', en: "Someone's looking for you." },
  },
  // ── 367 清楚 ──
  {
    id: 'qingchu',
    hanzi: '清楚',
    pinyin: 'qīng chu',
    kind: 'word',
    meaning: { es: 'claro', en: 'clear' },
    note: {
      es: '清 = limpio, claro. 说清楚 = explicarlo bien. 我不清楚 = no lo sé bien.',
      en: "清 = clean, clear. 说清楚 = to spell it out. 我不清楚 = I'm not sure.",
    },
  },
  {
    id: 's-wo-bu-tai-qingchu',
    hanzi: '我不太清楚。',
    pinyin: 'wǒ bú tài qīng chu',
    kind: 'sentence',
    tokens: ['我', '不', '太', '清楚'],
    meaning: { es: 'No lo sé muy bien.', en: "I'm not really sure." },
  },
  // ── 369 安全 ──
  {
    id: 'anquan',
    hanzi: '安全',
    pinyin: 'ān quán',
    kind: 'word',
    meaning: { es: 'seguro (sin peligro)', en: 'safe' },
    note: {
      es: '安 = 女 (mujer) bajo 宀 (techo): piensa en «a salvo en casa». Seguro de «estar seguro» es otra palabra: 确定.',
      en: '安 = 女 (woman) under 宀 (roof): think "safe at home".',
    },
  },
  {
    id: 's-zher-anquan-ma',
    hanzi: '这儿安全吗？',
    pinyin: 'zhè r ān quán ma',
    kind: 'sentence',
    tokens: ['这儿', '安全', '吗'],
    meaning: { es: '¿Es seguro por aquí?', en: 'Is it safe here?' },
  },
  // ── 370 怎样 ──
  {
    id: 'zenyang',
    hanzi: '怎样',
    pinyin: 'zěn yàng',
    kind: 'word',
    meaning: { es: '¿cómo?, ¿qué tal?', en: 'how?, how are things?' },
    note: {
      es: 'Lo mismo que 怎么样, con una sílaba menos.',
      en: 'Same as 怎么样, one syllable shorter.',
    },
  },
  {
    id: 's-zuijin-zenyang',
    hanzi: '最近怎样？',
    pinyin: 'zuì jìn zěn yàng',
    kind: 'sentence',
    tokens: ['最近', '怎样'],
    meaning: { es: '¿Qué tal últimamente?', en: 'How have you been?' },
  },
  // ── 371 没什么 ──
  {
    id: 'meishenme',
    hanzi: '没什么',
    pinyin: 'méi shén me',
    kind: 'word',
    meaning: { es: 'nada, no es nada', en: "nothing, it's nothing" },
    note: {
      es: 'Respuesta a «¿qué te pasa?» o a un «gracias»: no tiene importancia.',
      en: 'The reply to "what\'s wrong?" or to a "thank you": no big deal.',
    },
  },
  {
    id: 's-meishenme-wo-hen-hao',
    hanzi: '没什么，我很好。',
    pinyin: 'méi shén me wǒ hěn hǎo',
    kind: 'sentence',
    tokens: ['没什么', '我', '很', '好'],
    meaning: { es: 'Nada, estoy bien.', en: "It's nothing, I'm fine." },
  },
  // ── 372 块 (course word) ──
  {
    id: 's-zhege-wu-kuai-qian',
    hanzi: '这个五块钱。',
    pinyin: 'zhè ge wǔ kuài qián',
    kind: 'sentence',
    tokens: ['这个', '五', '块', '钱'],
    meaning: { es: 'Esto son cinco yuanes.', en: "This one's five yuan." },
  },
  // ── 373 回家 ──
  {
    id: 'huijia',
    hanzi: '回家',
    pinyin: 'huí jiā',
    kind: 'word',
    meaning: { es: 'volver a casa', en: 'to go home' },
    note: {
      es: '回 (volver) + 家 (casa), sin nada en medio: 我回家 = me voy a casa.',
      en: '回 (return) + 家 (home), with no "to": 我回家 = I\'m going home.',
    },
  },
  {
    id: 's-ni-ji-dian-huijia',
    hanzi: '你几点回家？',
    pinyin: 'nǐ jǐ diǎn huí jiā',
    kind: 'sentence',
    tokens: ['你', '几', '点', '回家'],
    meaning: { es: '¿A qué hora vuelves a casa?', en: 'What time are you coming home?' },
  },
  // ── 374 留 ──
  {
    id: 'liu-stay',
    hanzi: '留',
    pinyin: 'liú',
    kind: 'word',
    meaning: { es: 'quedarse; guardar, dejar', en: 'to stay; to keep, leave' },
    note: {
      es: 'Quedarse en un sitio o guardar algo para alguien: 给我留一个 = guárdame uno.',
      en: 'To stay somewhere, or to keep something for someone: 给我留一个 = save me one.',
    },
  },
  {
    id: 's-wo-liu-zai-zher',
    hanzi: '我留在这儿。',
    pinyin: 'wǒ liú zài zhè r',
    kind: 'sentence',
    tokens: ['我', '留', '在', '这儿'],
    meaning: { es: 'Me quedo aquí.', en: "I'll stay here." },
  },
  // ── 375 周 ──
  {
    id: 'zhou-week',
    hanzi: '周',
    pinyin: 'zhōu',
    kind: 'word',
    meaning: { es: 'semana', en: 'week' },
    note: {
      es: 'Como 星期, pero más corto: 周末 = fin de semana.',
      en: 'Like 星期, but shorter: 周末 = weekend.',
    },
  },
  {
    id: 's-xia-zhou-jian',
    hanzi: '下周见！',
    pinyin: 'xià zhōu jiàn',
    kind: 'sentence',
    tokens: ['下', '周', '见'],
    meaning: { es: '¡Hasta la semana que viene!', en: 'See you next week!' },
  },
  // ── 376 愿意 ──
  {
    id: 'yuanyi',
    hanzi: '愿意',
    pinyin: 'yuàn yì',
    kind: 'word',
    meaning: { es: 'estar dispuesto, querer', en: 'to be willing' },
    note: {
      es: 'Querer hacer algo de buena gana. En las bodas chinas, el «sí, quiero» es 我愿意.',
      en: 'To be glad to do something. At Chinese weddings, "I do" is 我愿意.',
    },
  },
  {
    id: 's-wo-yuanyi',
    hanzi: '我愿意。',
    pinyin: 'wǒ yuàn yì',
    kind: 'sentence',
    tokens: ['我', '愿意'],
    meaning: { es: 'Sí, quiero.', en: 'I do.' },
  },
  // ── 377 计划 ──
  {
    id: 'jihua',
    hanzi: '计划',
    pinyin: 'jì huà',
    kind: 'word',
    meaning: { es: 'plan; planear', en: 'plan; to plan' },
    note: {
      es: 'Sustantivo y verbo: 计划去中国 = planear ir a China.',
      en: 'Noun and verb: 计划去中国 = to plan to go to China.',
    },
  },
  {
    id: 's-ni-you-shenme-jihua',
    hanzi: '你有什么计划？',
    pinyin: 'nǐ yǒu shén me jì huà',
    kind: 'sentence',
    tokens: ['你', '有', '什么', '计划'],
    meaning: { es: '¿Qué planes tienes?', en: 'What are your plans?' },
  },
  // ── 378 爸 ──
  {
    id: 'ba-dad',
    hanzi: '爸',
    pinyin: 'bà',
    kind: 'word',
    meaning: { es: 'papá (forma corta)', en: 'dad (short form)' },
    note: {
      es: 'La forma corta de 爸爸, sobre todo para llamarlo: ¡爸！ Lo mismo con 妈.',
      en: 'The short form of 爸爸, above all to call him: 爸！ The same goes for 妈.',
    },
  },
  {
    id: 's-ba-wo-huilai-le',
    hanzi: '爸，我回来了！',
    pinyin: 'bà wǒ huí lai le',
    kind: 'sentence',
    tokens: ['爸', '我', '回来', '了'],
    meaning: { es: '¡Papá, ya estoy en casa!', en: "Dad, I'm home!" },
  },
  // ── 379 俩 ──
  {
    id: 'lia',
    hanzi: '俩',
    pinyin: 'liǎ',
    kind: 'word',
    meaning: { es: 'los dos (personas)', en: 'the two (people)' },
    note: {
      es: 'Es 两个 en una sola sílaba: 我们俩 = nosotros dos. Detrás no lleva 个.',
      en: 'It is 两个 squeezed into one syllable: 我们俩 = the two of us. No 个 after it.',
    },
  },
  {
    id: 's-women-lia-yiqi-qu',
    hanzi: '我们俩一起去。',
    pinyin: 'wǒ men liǎ yì qǐ qù',
    kind: 'sentence',
    tokens: ['我们', '俩', '一起', '去'],
    meaning: { es: 'Vamos los dos juntos.', en: "The two of us will go together." },
  },
  // ── 380 停 ──
  {
    id: 'ting-stop',
    hanzi: '停',
    pinyin: 'tíng',
    kind: 'word',
    meaning: { es: 'parar', en: 'to stop' },
    note: {
      es: 'Para coches, lluvia o música: 雨停了 = ha dejado de llover. 停车 = aparcar.',
      en: 'For cars, rain or music: 雨停了 = the rain has stopped. 停车 = to park.',
    },
  },
  {
    id: 's-jiu-zai-zher-ting-ba',
    hanzi: '就在这儿停吧。',
    pinyin: 'jiù zài zhè r tíng ba',
    kind: 'sentence',
    tokens: ['就', '在', '这儿', '停', '吧'],
    meaning: { es: 'Pare aquí mismo.', en: 'Just stop here.' },
  },
  // ── 381 不能 ──
  {
    id: 'buneng',
    hanzi: '不能',
    pinyin: 'bù néng',
    kind: 'word',
    meaning: { es: 'no poder', en: 'cannot' },
    note: {
      es: 'No poder por norma o por las circunstancias. Si es por no saber hacerlo, 不会.',
      en: "Can't because of rules or circumstances. If it's about not knowing how, use 不会.",
    },
  },
  {
    id: 's-wo-bu-neng-he-jiu',
    hanzi: '我不能喝酒。',
    pinyin: 'wǒ bù néng hē jiǔ',
    kind: 'sentence',
    tokens: ['我', '不能', '喝', '酒'],
    meaning: { es: 'No puedo beber alcohol.', en: "I can't drink alcohol." },
  },
  // ── 383 说话 ──
  {
    id: 'shuohua',
    hanzi: '说话',
    pinyin: 'shuō huà',
    kind: 'word',
    meaning: { es: 'hablar', en: 'to talk, speak' },
    note: {
      es: '说 (decir) + 话 (palabras): ya lleva su objeto. Para un idioma se dice 说中文, no 说话中文.',
      en: '说 (say) + 话 (words): the object is built in. For a language say 说中文, never 说话中文.',
    },
  },
  {
    id: 's-ni-zai-gen-shei-shuohua',
    hanzi: '你在跟谁说话？',
    pinyin: 'nǐ zài gēn shéi shuō huà',
    kind: 'sentence',
    tokens: ['你', '在', '跟', '谁', '说话'],
    meaning: { es: '¿Con quién hablas?', en: 'Who are you talking to?' },
  },
  // ── 384 另 ──
  {
    id: 'ling-another',
    hanzi: '另',
    pinyin: 'lìng',
    kind: 'word',
    meaning: { es: 'otro', en: 'another, other' },
    note: {
      es: 'Va con número o clasificador: 另一个 = el otro, otro distinto.',
      en: 'It goes with a number or measure word: 另一个 = the other one, a different one.',
    },
  },
  {
    id: 's-ling-yige-ne',
    hanzi: '另一个呢？',
    pinyin: 'lìng yí ge ne',
    kind: 'sentence',
    tokens: ['另', '一个', '呢'],
    meaning: { es: '¿Y el otro?', en: 'What about the other one?' },
  },
  // ── 385 心 ──
  {
    id: 'xin-heart',
    hanzi: '心',
    pinyin: 'xīn',
    kind: 'word',
    meaning: { es: 'corazón', en: 'heart' },
    note: {
      es: 'Piensa en un corazón con tres gotas. Está en 担心 (preocuparse), 小心 (cuidado) y 开心 (contento).',
      en: 'Think of a heart with three drops. It is in 担心 (worry), 小心 (careful) and 开心 (happy).',
    },
  },
  {
    id: 's-ni-de-xin-zhen-hao',
    hanzi: '你心真好。',
    pinyin: 'nǐ xīn zhēn hǎo',
    kind: 'sentence',
    tokens: ['你', '心', '真', '好'],
    meaning: { es: 'Qué buen corazón tienes.', en: 'You have such a kind heart.' },
  },
  // ── 386 花 ──
  {
    id: 'hua-spend',
    hanzi: '花',
    pinyin: 'huā',
    kind: 'word',
    meaning: { es: 'gastar; flor', en: 'to spend; flower' },
    note: {
      es: 'Arriba, 艹 (hierba): primero fue «flor». Hoy también es gastar: 花钱, 花时间. La h es una jota suave.',
      en: 'On top is 艹 (grass): it began as "flower". Today it also means spend: 花钱, 花时间.',
    },
  },
  {
    id: 's-wo-hua-le-henduo-qian',
    hanzi: '我花了很多钱。',
    pinyin: 'wǒ huā le hěn duō qián',
    kind: 'sentence',
    tokens: ['我', '花', '了', '很多', '钱'],
    meaning: { es: 'Me he gastado mucho dinero.', en: 'I spent a lot of money.' },
  },
  // ── 387 她们 ──
  {
    id: 'tamen-she',
    hanzi: '她们',
    pinyin: 'tā men',
    kind: 'word',
    meaning: { es: 'ellas', en: 'they (women)' },
    note: {
      es: '她 + 们. Si en el grupo hay algún hombre, se escribe 他们.',
      en: '她 + 们. If there is a man in the group, it is written 他们.',
    },
  },
  {
    id: 's-tamen-she-qu-nar-le',
    hanzi: '她们去哪儿了？',
    pinyin: 'tā men qù nǎ r le',
    kind: 'sentence',
    tokens: ['她们', '去', '哪儿', '了'],
    meaning: { es: '¿Adónde han ido ellas?', en: 'Where did they go?' },
  },
  // ── 388 有些 ──
  {
    id: 'youxie',
    hanzi: '有些',
    pinyin: 'yǒu xiē',
    kind: 'word',
    meaning: { es: 'algunos', en: 'some' },
    note: {
      es: '有些人 = algunas personas. 有一些 es lo mismo, un poco más largo.',
      en: '有些人 = some people. 有一些 means the same, just longer.',
    },
  },
  {
    id: 's-youxie-ren-bu-chi-rou',
    hanzi: '有些人不吃肉。',
    pinyin: 'yǒu xiē rén bù chī ròu',
    kind: 'sentence',
    tokens: ['有些', '人', '不', '吃', '肉'],
    meaning: { es: 'Hay gente que no come carne.', en: "Some people don't eat meat." },
  },
  // ── 389 门 ──
  {
    id: 'men-door',
    hanzi: '门',
    pinyin: 'mén',
    kind: 'word',
    meaning: { es: 'puerta', en: 'door' },
    note: {
      es: 'Viene de 門: las dos hojas de una puerta, como la de un saloon del Oeste.',
      en: "It comes from 門: two swinging leaves, like a Wild West saloon's.",
    },
  },
  {
    id: 's-qing-ba-men-guan-shang',
    hanzi: '请把门关上。',
    pinyin: 'qǐng bǎ mén guān shang',
    kind: 'sentence',
    tokens: ['请', '把', '门', '关', '上'],
    meaning: { es: 'Cierra la puerta, por favor.', en: 'Please close the door.' },
  },
  // ── 390 感谢 ──
  {
    id: 'ganxie',
    hanzi: '感谢',
    pinyin: 'gǎn xiè',
    kind: 'word',
    meaning: { es: 'agradecer', en: 'to thank' },
    note: {
      es: 'Más formal que 谢谢. 感 = sentir: «sentir gratitud».',
      en: 'More formal than 谢谢. 感 = to feel: "feel thankful".',
    },
  },
  {
    id: 's-feichang-ganxie',
    hanzi: '非常感谢！',
    pinyin: 'fēi cháng gǎn xiè',
    kind: 'sentence',
    tokens: ['非常', '感谢'],
    meaning: { es: '¡Muchísimas gracias!', en: 'Thank you so much!' },
  },
  // ── 391 谈谈 ──
  {
    id: 'tantan',
    hanzi: '谈谈',
    pinyin: 'tán tan',
    kind: 'word',
    meaning: { es: 'hablar un rato', en: 'to have a talk' },
    note: {
      es: 'Doblar el verbo lo suaviza, «un poco». Pero 我们谈谈 suena a «tenemos que hablar».',
      en: 'Doubling a verb softens it, "a little". Still, 我们谈谈 sounds like "we need to talk".',
    },
  },
  {
    id: 's-women-tantan-ba',
    hanzi: '我们谈谈吧。',
    pinyin: 'wǒ men tán tan ba',
    kind: 'sentence',
    tokens: ['我们', '谈谈', '吧'],
    meaning: { es: 'Hablemos.', en: "Let's talk." },
  },
  // ── 392 定 ──
  {
    id: 'ding-settle',
    hanzi: '定',
    pinyin: 'dìng',
    kind: 'word',
    meaning: { es: 'fijar, decidir', en: 'to fix, settle' },
    note: {
      es: 'Dejar algo fijo, que ya no se mueve. 一定 = seguro, sin falta.',
      en: 'To fix something so it no longer moves. 一定 = surely, without fail.',
    },
  },
  {
    id: 's-jiu-zheme-ding-le',
    hanzi: '就这么定了！',
    pinyin: 'jiù zhè me dìng le',
    kind: 'sentence',
    tokens: ['就', '这么', '定', '了'],
    meaning: { es: '¡Trato hecho!', en: "It's a deal!" },
  },
  // ── 394 以后 ──
  {
    id: 'yihou',
    hanzi: '以后',
    pinyin: 'yǐ hòu',
    kind: 'word',
    meaning: { es: 'después, en el futuro', en: 'later, after' },
    note: {
      es: 'Al principio: «en el futuro». Detrás de algo: 下班以后 = después del trabajo.',
      en: 'At the start: "from now on, in future". After something: 下班以后 = after work.',
    },
  },
  {
    id: 's-yihou-zaishuo-ba',
    hanzi: '以后再说吧。',
    pinyin: 'yǐ hòu zài shuō ba',
    kind: 'sentence',
    tokens: ['以后', '再说', '吧'],
    meaning: { es: 'Ya lo hablaremos.', en: "Let's talk about it later." },
  },
  // ── 395 管 ──
  {
    id: 'guan-manage',
    hanzi: '管',
    pinyin: 'guǎn',
    kind: 'word',
    meaning: { es: 'ocuparse de, meterse en', en: 'to be in charge of; to care about' },
    note: {
      es: 'Encargarse de algo, o meterse en ello. 不管 = da igual, sea como sea.',
      en: 'To be in charge of something, or to meddle in it. 不管 = no matter what.',
    },
  },
  {
    id: 's-bie-guan-wo',
    hanzi: '别管我！',
    pinyin: 'bié guǎn wǒ',
    kind: 'sentence',
    tokens: ['别', '管', '我'],
    meaning: { es: '¡Déjame en paz!', en: 'Leave me alone!' },
  },
  // ── 396 照片 ──
  {
    id: 'zhaopian',
    hanzi: '照片',
    pinyin: 'zhào piàn',
    kind: 'word',
    meaning: { es: 'foto', en: 'photo' },
    note: {
      es: '照 (retratar, iluminar) + 片 (lámina). 拍照片 = hacer fotos.',
      en: '照 (shine, take a picture) + 片 (slice, sheet). 拍照片 = to take photos.',
    },
  },
  {
    id: 's-gei-wo-kankan-zhaopian',
    hanzi: '给我看看照片。',
    pinyin: 'gěi wǒ kàn kan zhào piàn',
    kind: 'sentence',
    tokens: ['给', '我', '看看', '照片'],
    meaning: { es: 'Enséñame las fotos.', en: 'Show me the photos.' },
  },
  // ── 397 每个 ──
  {
    id: 'meige',
    hanzi: '每个',
    pinyin: 'měi ge',
    kind: 'word',
    meaning: { es: 'cada (uno)', en: 'each (one)' },
    note: {
      es: '每 + 个. Con 都 detrás: 每个人都… = todo el mundo….',
      en: '每 + 个. Followed by 都: 每个人都… = everybody….',
    },
  },
  {
    id: 's-meige-ren-dou-xihuan-ta',
    hanzi: '每个人都喜欢他。',
    pinyin: 'měi ge rén dōu xǐ huan tā',
    kind: 'sentence',
    tokens: ['每个', '人', '都', '喜欢', '他'],
    meaning: { es: 'Le cae bien a todo el mundo.', en: 'Everyone likes him.' },
  },
  // ── 398 欢迎 ──
  {
    id: 'huanying',
    hanzi: '欢迎',
    pinyin: 'huān yíng',
    kind: 'word',
    meaning: { es: '¡bienvenido!; dar la bienvenida', en: 'welcome' },
    note: {
      es: 'Al entrar en una tienda oirás 欢迎光临: «bienvenido».',
      en: 'Walk into a shop and you will hear 欢迎光临: "welcome".',
    },
  },
  {
    id: 's-huanying-lai-zhongguo',
    hanzi: '欢迎来中国！',
    pinyin: 'huān yíng lái Zhōng guó',
    kind: 'sentence',
    tokens: ['欢迎', '来', '中国'],
    meaning: { es: '¡Bienvenido a China!', en: 'Welcome to China!' },
  },
  // ── 399 敢 ──
  {
    id: 'gan-dare',
    hanzi: '敢',
    pinyin: 'gǎn',
    kind: 'word',
    meaning: { es: 'atreverse', en: 'to dare' },
    note: {
      es: 'Delante del verbo: 不敢吃 = no me atrevo a comerlo.',
      en: "Before the verb: 不敢吃 = I don't dare eat it.",
    },
  },
  {
    id: 's-wo-bu-gan',
    hanzi: '我不敢。',
    pinyin: 'wǒ bù gǎn',
    kind: 'sentence',
    tokens: ['我', '不', '敢'],
    meaning: { es: 'No me atrevo.', en: "I don't dare." },
  },
  // ── 400 兄弟 ──
  {
    id: 'xiongdi',
    hanzi: '兄弟',
    pinyin: 'xiōng dì',
    kind: 'word',
    meaning: { es: 'hermanos; colega', en: 'brothers; bro' },
    note: {
      es: '兄 (hermano mayor) + 弟 (hermano menor). Entre amigos es «hermano», como un «tío» con cariño.',
      en: '兄 (older brother) + 弟 (younger brother). Between friends it means "bro".',
    },
  },
  {
    id: 's-women-shi-hao-xiongdi',
    hanzi: '我们是好兄弟。',
    pinyin: 'wǒ men shì hǎo xiōng dì',
    kind: 'sentence',
    tokens: ['我们', '是', '好', '兄弟'],
    meaning: { es: 'Somos como hermanos.', en: "We're like brothers." },
  },
];

export const essentials: Essential[] = [
  { word: 'shou-hand', example: 's-ni-de-shou-hao-leng' }, // 252 手 · 你的手好冷！
  { word: 'renhe', example: 's-you-renhe-wenti' }, // 253 任何 · 有任何问题，请告诉我。
  { word: 'henduo', example: 's-ta-you-henduo-pengyou' }, // 254 很多 · 他有很多朋友。
  { word: 'nar-where', example: 's-cesuo-zai-nar' }, // 255 哪儿 · 厕所在哪儿？
  { word: 'zhezhong', example: 's-wo-xihuan-zhezhong-cha' }, // 256 这种 · 我喜欢这种茶。
  { word: 'nuren', example: 's-nage-nuren-shi-shei' }, // 258 女人 · 那个女人是谁？
  { word: 'mingzi', example: 's-wo-wang-le-ta-de-mingzi' }, // 259 名字 · 我忘了他的名字。
  { word: 'renshi', example: 's-ni-renshi-ta-ma' }, // 260 认识 · 你认识他吗？
  { word: 'zuo-sit', example: 's-wo-zuo-ditie-qu' }, // 261 坐 · 我坐地铁去。
  { word: 'jinwan', example: 's-jinwan-jian' }, // 262 今晚 · 今晚见！
  { word: 'qita', example: 's-qita-ren-ne' }, // 263 其他 · 其他人呢？
  { word: 'he', example: 's-wo-yao-he-cha' }, // 264 喝 · 我要喝茶。
  { word: 'jide', example: 's-ni-jide-wo-ma' }, // 265 记得 · 你记得我吗？
  { word: 'jiahuo', example: 's-zhege-xiao-jiahuo-zhen-keai' }, // 266 家伙 · 这个小家伙真可爱。
  { word: 'huozhe-or', example: 's-women-zuo-ditie-huozhe-dache' }, // 268 或者 · 我们坐地铁或者打车。
  { word: 'xie-write', example: 's-zhege-zi-zenme-xie' }, // 269 写 · 这个字怎么写？
  { word: 'chuan-wear', example: 's-duo-chuan-yidian' }, // 270 穿 · 今天很冷，多穿一点。
  { word: 'nong', example: 's-wo-lai-nong' }, // 271 弄 · 我来弄。
  { word: 'guoqu', example: 's-wo-guoqu-kankan' }, // 272 过去 · 我过去看看。
  { word: 'nali-where', example: 's-ni-zhu-zai-nali' }, // 273 哪里 · 你住在哪里？
  { word: 'la-particle', example: 's-wo-lai-la' }, // 274 啦 · 我来啦！
  { word: 'suan', example: 's-suan-le-ba' }, // 276 算 · 算了吧。
  { word: 'danxin', example: 's-bie-danxin-meiwenti' }, // 277 担心 · 别担心，没问题。
  { word: 'jixu', example: 's-women-jixu-ba' }, // 278 继续 · 我们继续吧。
  { word: 'song-give', example: 's-wo-song-ni-huijia' }, // 279 送 · 我送你回家。
  { word: 'nuhai', example: 's-zhege-nuhai-jiao-shenme-mingzi' }, // 280 女孩 · 这个女孩叫什么名字？
  { word: 'wan-play', example: 's-women-qu-wan-ba' }, // 282 玩 · 我们去玩吧！
  { word: 'xialai', example: 's-kuai-xialai' }, // 284 下来 · 快下来！
  { word: 'cheng-become', example: 's-women-cheng-le-hao-pengyou' }, // 285 成 · 我们成了好朋友。
  { word: 'tiao-strip', example: 's-zhe-tiao-lu-dui-ma' }, // 286 条 · 这条路对吗？
  { word: 'gou-enough', example: 's-gou-le-xiexie' }, // 287 够 · 够了，谢谢！
  { word: 'fuqin', example: 's-wo-fuqin-shi-yisheng' }, // 288 父亲 · 我父亲是医生。
  { word: 'yiqian-before', example: 's-wo-yiqian-bu-he-cha' }, // 289 以前 · 我以前不喝茶。
  { word: 'pao-run', example: 's-ta-pao-de-hen-kuai' }, // 290 跑 · 他跑得很快。
  { word: 'yue', example: 's-ni-shengri-ji-yue-ji-hao' }, // 291 月 · 你生日几月几号？
  { word: 'zao-early', example: 's-tai-zao-le' }, // 292 早 · 太早了！
  { word: 'meiguo', example: 's-ni-shi-meiguo-ren-ma' }, // 293 美国 · 你是美国人吗？
  { word: 'chang-long', example: 's-ta-de-toufa-hen-chang' }, // 294 长 · 她的头发很长。
  { word: 'wanquan', example: 's-wo-wanquan-bu-dong' }, // 295 完全 · 我完全不懂。
  { word: 'baobei', example: 's-baobei-wanan' }, // 296 宝贝 · 宝贝，晚安！
  { word: 'hao-date', example: 's-jintian-ji-hao' }, // 297 号 · 今天几号？
  { word: 'gou-dog', example: 's-ni-jia-you-gou-ma' }, // 299 狗 · 你家有狗吗？
  { word: 'keshi', example: 's-wo-xiang-qu-keshi-meiyou-qian' }, // 300 可是 · 我想去，可是没有钱。
  { word: 'shijie', example: 's-shijie-name-da' }, // 301 世界 · 世界那么大，我想去看看。
  { word: 'xiaoshi-hour', example: 's-wo-deng-le-yige-xiaoshi' }, // 302 小时 · 我等了一个小时。
  { word: 'zhongyao', example: 's-zhege-hen-zhongyao' }, // 303 重要 · 这个很重要。
  { word: 'tan-talk', example: 's-women-zai-tan-gongzuo' }, // 304 谈 · 我们在谈工作。
  { word: 'bieren', example: 's-bie-gaosu-bieren' }, // 305 别人 · 别告诉别人。
  { word: 'nanren', example: 's-ta-shi-ge-hao-nanren' }, // 306 男人 · 他是个好男人。
  { word: 'tou-head', example: 's-wo-tou-hen-teng' }, // 307 头 · 我头很疼。
  { word: 'jihui', example: 's-zai-gei-wo-yici-jihui' }, // 308 机会 · 再给我一次机会。
  { word: 'sui-age', example: 's-ni-ji-sui-le' }, // 309 岁 · 你几岁了？
  { word: 'chuqu', example: 's-wo-chuqu-yixia' }, // 310 出去 · 我出去一下。
  { word: 'huo-alive', example: 's-yu-hai-huo-zhe' }, // 311 活 · 鱼还活着。
  { word: 'kanjian', example: 's-ni-kanjian-wo-de-shouji-le-ma' }, // 312 看见 · 你看见我的手机了吗？
  { word: 'dadianhua', example: 's-wo-gei-ni-dadianhua' }, // 314 打电话 · 我给你打电话。
  { word: 'wei-hello', example: 's-wei-nihao' }, // 315 喂 · 喂，你好！
  { word: 'haoxiang', example: 's-ta-haoxiang-bu-zai-jia' }, // 316 好像 · 他好像不在家。
  { word: 'dedao', example: 's-wo-dedao-le-zhe-fen-gongzuo' }, // 317 得到 · 我得到了这份工作。
  { word: 'jingcha', example: 's-kuai-jiao-jingcha' }, // 318 警察 · 快叫警察！
  { word: 'wan-finish', example: 's-wo-chi-wan-le' }, // 319 完 · 我吃完了。
  { word: 'zhang-sheet', example: 's-wo-yao-liang-zhang-piao' }, // 320 张 · 我要两张票。
  { word: 'erzi', example: 's-zhe-shi-wo-erzi' }, // 321 儿子 · 这是我儿子。
  { word: 'zhihou', example: 's-yige-xiaoshi-zhihou-jian' }, // 322 之后 · 一个小时之后见。
  { word: 'piaoliang', example: 's-ni-jintian-zhen-piaoliang' }, // 323 漂亮 · 你今天真漂亮！
  { word: 'fenzhong', example: 's-deng-wo-wu-fenzhong' }, // 324 分钟 · 等我五分钟。
  { word: 'jie-pickup', example: 's-wo-qu-jichang-jie-ni' }, // 325 接 · 我去机场接你。
  { word: 'chang-event', example: 's-zhe-chang-bisai-hen-zhongyao' }, // 326 场 · 这场比赛很重要。
  { word: 'zaijian', example: 's-zaijian-mingtian-jian' }, // 327 再见 · 再见，明天见！
  { word: 'qiu-beg', example: 's-qiu-ni-le' }, // 328 求 · 求你了！
  { word: 'gang-just', example: 's-wo-gang-dao' }, // 329 刚 · 我刚到。
  { word: 'ruhe', example: 's-ni-juede-ruhe' }, // 330 如何 · 你觉得如何？
  { word: 'bisai', example: 's-women-qu-kan-bisai-ba' }, // 331 比赛 · 我们去看比赛吧。
  { word: 'ya-particle', example: 's-shi-ni-ya' }, // 332 呀 · 是你呀！
  { word: 'qingkuang', example: 's-xianzai-qingkuang-zenmeyang' }, // 333 情况 · 现在情况怎么样？
  { word: 'bian-change', example: 's-ni-bian-le' }, // 334 变 · 你变了。
  { word: 'guanxi', example: 's-nimen-shi-shenme-guanxi' }, // 335 关系 · 你们是什么关系？
  { word: 'zhenshi-really', example: 's-zhenshi-tai-hao-le' }, // 336 真是 · 真是太好了！
  { word: 'nushi', example: 's-nushi-qing-zuo' }, // 337 女士 · 女士，请坐。
  { word: 'ben-book', example: 's-wo-mai-le-yi-ben-shu' }, // 338 本 · 我买了一本书。
  { word: 'mashang', example: 's-wo-mashang-lai' }, // 339 马上 · 我马上来！
  { word: 'jueding', example: 's-ni-jueding-le-ma' }, // 340 决定 · 你决定了吗？
  { word: 'jiandao', example: 's-hen-gaoxing-jiandao-ni' }, // 341 见到 · 很高兴见到你。
  { word: 'genben', example: 's-wo-genben-bu-zhidao' }, // 342 根本 · 我根本不知道。
  { word: 'guanyu', example: 's-zhe-ben-shu-guanyu-zhongguo' }, // 343 关于 · 这本书是关于中国的。
  { word: 'nar-there', example: 's-jiudian-zai-nar' }, // 344 那儿 · 酒店在那儿。
  { word: 'nan-hard', example: 's-zhongwen-nan-ma' }, // 345 难 · 中文难吗？
  { word: 'zhiyao', example: 's-zhiyao-ni-xihuan-jiu-hao' }, // 346 只要 · 只要你喜欢就好。
  { word: 'limian', example: 's-limian-youren-ma' }, // 347 里面 · 里面有人吗？
  { word: 'mei-every', example: 's-wo-mei-nian-dou-qu-zhongguo' }, // 348 每 · 我每年都去中国。
  { word: 'fen-portion', example: 's-lai-yi-fen-jiaozi' }, // 349 份 · 来一份饺子。
  { word: 'daodi', example: 's-ni-daodi-qu-bu-qu' }, // 350 到底 · 你到底去不去？
  { word: 'liaojie', example: 's-wo-hen-liaojie-ta' }, // 351 了解 · 我很了解他。
  { word: 'mingtian', example: 's-wo-mingtian-qu-zhongguo' }, // 352 明天 · 我明天去中国。
  { word: 'zhan-station', example: 's-ditie-zhan-zai-nar' }, // 353 站 · 地铁站在哪儿？
  { word: 'jieshu', example: 's-bisai-jieshu-le' }, // 354 结束 · 比赛结束了。
  { word: 'gongsi', example: 's-ni-zai-nage-gongsi-gongzuo' }, // 355 公司 · 你在哪个公司工作？
  { word: 'chengwei', example: 's-wo-xiang-chengwei-yisheng' }, // 356 成为 · 我想成为医生。
  { word: 'yongyuan', example: 's-wo-yongyuan-ai-ni' }, // 357 永远 · 我永远爱你。
  { word: 'bangzhu', example: 's-xiexie-ni-de-bangzhu' }, // 358 帮助 · 谢谢你的帮助。
  { word: 'laishuo', example: 's-dui-wo-laishuo-tai-nan-le' }, // 359 来说 · 对我来说，太难了。
  { word: 'duoshao', example: 's-yigong-duoshao-qian' }, // 360 多少 · 一共多少钱？
  { word: 'wa-wow', example: 's-wa-tai-piaoliang-le' }, // 361 哇 · 哇，太漂亮了！
  { word: 'ming-rank', example: 's-ta-shi-diyi-ming' }, // 362 名 · 他是第一名。
  { word: 'tamen-it', example: 's-tamen-it-hen-keai' }, // 363 它们 · 它们很可爱。
  { word: 'zong-always', example: 's-ni-zong-zheyang' }, // 364 总 · 你总这样！
  { word: 'queding', example: 's-ni-queding-ma' }, // 365 确定 · 你确定吗？
  { word: 'youren', example: 's-youren-zhao-ni' }, // 366 有人 · 有人找你。
  { word: 'qingchu', example: 's-wo-bu-tai-qingchu' }, // 367 清楚 · 我不太清楚。
  { word: 'wanshang', example: 's-wo-wanshang-bu-he-cha' }, // 368 晚上 · 我晚上不喝茶。
  { word: 'anquan', example: 's-zher-anquan-ma' }, // 369 安全 · 这儿安全吗？
  { word: 'zenyang', example: 's-zuijin-zenyang' }, // 370 怎样 · 最近怎样？
  { word: 'meishenme', example: 's-meishenme-wo-hen-hao' }, // 371 没什么 · 没什么，我很好。
  { word: 'kuai-yuan', example: 's-zhege-wu-kuai-qian' }, // 372 块 · 这个五块钱。
  { word: 'huijia', example: 's-ni-ji-dian-huijia' }, // 373 回家 · 你几点回家？
  { word: 'liu-stay', example: 's-wo-liu-zai-zher' }, // 374 留 · 我留在这儿。
  { word: 'zhou-week', example: 's-xia-zhou-jian' }, // 375 周 · 下周见！
  { word: 'yuanyi', example: 's-wo-yuanyi' }, // 376 愿意 · 我愿意。
  { word: 'jihua', example: 's-ni-you-shenme-jihua' }, // 377 计划 · 你有什么计划？
  { word: 'ba-dad', example: 's-ba-wo-huilai-le' }, // 378 爸 · 爸，我回来了！
  { word: 'lia', example: 's-women-lia-yiqi-qu' }, // 379 俩 · 我们俩一起去。
  { word: 'ting-stop', example: 's-jiu-zai-zher-ting-ba' }, // 380 停 · 就在这儿停吧。
  { word: 'buneng', example: 's-wo-bu-neng-he-jiu' }, // 381 不能 · 我不能喝酒。
  { word: 'shuohua', example: 's-ni-zai-gen-shei-shuohua' }, // 383 说话 · 你在跟谁说话？
  { word: 'ling-another', example: 's-ling-yige-ne' }, // 384 另 · 另一个呢？
  { word: 'xin-heart', example: 's-ni-de-xin-zhen-hao' }, // 385 心 · 你心真好。
  { word: 'hua-spend', example: 's-wo-hua-le-henduo-qian' }, // 386 花 · 我花了很多钱。
  { word: 'tamen-she', example: 's-tamen-she-qu-nar-le' }, // 387 她们 · 她们去哪儿了？
  { word: 'youxie', example: 's-youxie-ren-bu-chi-rou' }, // 388 有些 · 有些人不吃肉。
  { word: 'men-door', example: 's-qing-ba-men-guan-shang' }, // 389 门 · 请把门关上。
  { word: 'ganxie', example: 's-feichang-ganxie' }, // 390 感谢 · 非常感谢！
  { word: 'tantan', example: 's-women-tantan-ba' }, // 391 谈谈 · 我们谈谈吧。
  { word: 'ding-settle', example: 's-jiu-zheme-ding-le' }, // 392 定 · 就这么定了！
  { word: 'yihou', example: 's-yihou-zaishuo-ba' }, // 394 以后 · 以后再说吧。
  { word: 'guan-manage', example: 's-bie-guan-wo' }, // 395 管 · 别管我！
  { word: 'zhaopian', example: 's-gei-wo-kankan-zhaopian' }, // 396 照片 · 给我看看照片。
  { word: 'meige', example: 's-meige-ren-dou-xihuan-ta' }, // 397 每个 · 每个人都喜欢他。
  { word: 'huanying', example: 's-huanying-lai-zhongguo' }, // 398 欢迎 · 欢迎来中国！
  { word: 'gan-dare', example: 's-wo-bu-gan' }, // 399 敢 · 我不敢。
  { word: 'xiongdi', example: 's-women-shi-hao-xiongdi' }, // 400 兄弟 · 我们是好兄弟。
  { word: 'mang', example: 's-jintian-wo-hen-mang' }, // 413 忙 · 今天我很忙。
  { word: 'bei-cup', example: 's-lai-liang-bei-pijiu' }, // 445 杯 · 来两杯啤酒。
  { word: 'dong', example: 's-wo-bu-dong' }, // 485 懂 · 我不懂。
  { word: 'yuan-far', example: 's-jiudian-yuan-ma' }, // 508 远 · 酒店远吗？
  { word: 'wang-toward', example: 's-wang-zuo-zou' }, // 556 往 · 往左走。
  { word: 'n5', example: 's-jintian-xingqi-wu' }, // 563 五 · 今天星期五。
];
