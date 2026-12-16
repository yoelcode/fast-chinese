import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 851–1000: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-016-essentials-to-1000.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── 851 任何人 ──
  {
    id: 'renheren',
    hanzi: '任何人',
    pinyin: 'rèn hé rén',
    kind: 'word',
    meaning: { es: 'cualquiera; nadie (con negación)', en: 'anyone; no one (with a negative)' },
    note: {
      es: '任何 (cualquier) + 人 (persona). Suele llevar 都: 任何人都可以 = puede cualquiera.',
      en: '任何 (any) + 人 (person). It usually takes 都: 任何人都可以 = anyone can.',
    },
  },
  {
    id: 's-bie-gaosu-renheren',
    hanzi: '别告诉任何人。',
    pinyin: 'bié gào su rèn hé rén',
    kind: 'sentence',
    tokens: ['别', '告诉', '任何人'],
    meaning: { es: 'No se lo digas a nadie.', en: "Don't tell anyone." },
  },
  // ── 852 票 ──
  {
    id: 'piao-ticket',
    hanzi: '票',
    pinyin: 'piào',
    kind: 'word',
    meaning: { es: 'billete, entrada', en: 'ticket' },
    note: {
      es: 'Vale para el tren y para el cine: 车票 = billete, 门票 = entrada. 投票 = votar, «echar la papeleta».',
      en: 'For trains and shows alike: 车票 = train or bus ticket, 门票 = admission ticket. 投票 = to vote, "cast a ballot".',
    },
  },
  {
    id: 's-wo-mai-le-liang-zhang-piao',
    hanzi: '我买了两张票。',
    pinyin: 'wǒ mǎi le liǎng zhāng piào',
    kind: 'sentence',
    tokens: ['我', '买', '了', '两', '张', '票'],
    meaning: { es: 'He sacado dos entradas.', en: 'I bought two tickets.' },
  },
  // ── 853 撒谎 ──
  {
    id: 'sahuang',
    hanzi: '撒谎',
    pinyin: 'sā huǎng',
    kind: 'word',
    meaning: { es: 'mentir', en: 'to tell a lie' },
    note: {
      es: '谎 es «mentira» y 撒 es «soltar»: soltar una mentira. 说谎 significa lo mismo.',
      en: '谎 is "a lie" and 撒 is "to let loose": to let loose a lie. 说谎 means the same.',
    },
  },
  {
    id: 's-ni-zai-sahuang',
    hanzi: '你在撒谎！',
    pinyin: 'nǐ zài sā huǎng',
    kind: 'sentence',
    tokens: ['你', '在', '撒谎'],
    meaning: { es: '¡Estás mintiendo!', en: "You're lying!" },
  },
  // ── 855 痛苦 ──
  {
    id: 'tongku',
    hanzi: '痛苦',
    pinyin: 'tòng kǔ',
    kind: 'word',
    meaning: { es: 'sufrimiento; doloroso', en: 'suffering; painful' },
    note: {
      es: '痛 (dolor) + 苦 (amargo). Es dolor del alma más que del cuerpo; para «me duele» se dice 疼.',
      en: '痛 (pain) + 苦 (bitter). Mostly pain of the heart, not the body; for "it hurts" say 疼.',
    },
  },
  {
    id: 's-fenshou-hen-tongku',
    hanzi: '分手很痛苦。',
    pinyin: 'fēn shǒu hěn tòng kǔ',
    kind: 'sentence',
    tokens: ['分手', '很', '痛苦'],
    meaning: { es: 'Cortar con alguien duele mucho.', en: 'Breaking up is really painful.' },
  },
  // ── 856 全部 ──
  {
    id: 'quanbu',
    hanzi: '全部',
    pinyin: 'quán bù',
    kind: 'word',
    meaning: { es: 'todo (entero)', en: 'all of it, the whole lot' },
    note: {
      es: '全 (completo) + 部 (parte): todas las partes. Como 都, va delante del verbo: 全部吃完了 = me lo he comido todo.',
      en: '全 (complete) + 部 (part): every part. Like 都, it goes before the verb: 全部吃完了 = I ate it all.',
    },
  },
  {
    id: 's-zhexie-quanbu-gei-ni',
    hanzi: '这些全部给你。',
    pinyin: 'zhè xiē quán bù gěi nǐ',
    kind: 'sentence',
    tokens: ['这些', '全部', '给', '你'],
    meaning: { es: 'Todo esto es para ti.', en: 'All of this is for you.' },
  },
  // ── 857 手机 ──
  {
    id: 'shouji',
    hanzi: '手机',
    pinyin: 'shǒu jī',
    kind: 'word',
    meaning: { es: 'móvil', en: 'cell phone' },
    note: {
      es: '手 (mano) + 机 (máquina). El mismo 机 está en 飞机, el avión: «máquina que vuela».',
      en: '手 (hand) + 机 (machine). The same 机 is in 飞机, the plane: "flying machine".',
    },
  },
  {
    id: 's-wo-de-shouji-mei-dian-le',
    hanzi: '我的手机没电了。',
    pinyin: 'wǒ de shǒu jī méi diàn le',
    kind: 'sentence',
    tokens: ['我', '的', '手机', '没', '电', '了'],
    meaning: { es: 'Me he quedado sin batería.', en: 'My phone is dead.' },
  },
  // ── 858 忘记 ──
  {
    id: 'wangji',
    hanzi: '忘记',
    pinyin: 'wàng jì',
    kind: 'word',
    meaning: { es: 'olvidarse de', en: 'to forget (something)' },
    note: {
      es: 'Piensa en 亡 (perdido) sobre 心 (corazón): lo que se le va a uno. 忘 solo significa lo mismo y es más corto.',
      en: 'Think of 亡 (lost) over 心 (heart): what slips away from you. 忘 alone means the same and is shorter.',
    },
  },
  {
    id: 's-wo-wangji-dai-yaoshi-le',
    hanzi: '我忘记带钥匙了。',
    pinyin: 'wǒ wàng jì dài yào shi le',
    kind: 'sentence',
    tokens: ['我', '忘记', '带', '钥匙', '了'],
    meaning: { es: 'Se me han olvidado las llaves.', en: 'I forgot my keys.' },
  },
  // ── 859 存在 ──
  {
    id: 'cunzai',
    hanzi: '存在',
    pinyin: 'cún zài',
    kind: 'word',
    meaning: { es: 'existir', en: 'to exist' },
    note: {
      es: '存 (guardar) + 在 (estar): estar ahí y seguir estando. El mismo 存 está en 存钱 = ahorrar.',
      en: '存 (keep) + 在 (be there): to be there and stay. The same 存 is in 存钱 = to save money.',
    },
  },
  {
    id: 's-gui-zhende-cunzai-ma',
    hanzi: '鬼真的存在吗？',
    pinyin: 'guǐ zhēn de cún zài ma',
    kind: 'sentence',
    tokens: ['鬼', '真的', '存在', '吗'],
    meaning: { es: '¿De verdad existen los fantasmas?', en: 'Do ghosts really exist?' },
  },
  // ── 860 首先 ──
  {
    id: 'shouxian',
    hanzi: '首先',
    pinyin: 'shǒu xiān',
    kind: 'word',
    meaning: { es: 'en primer lugar', en: 'first of all' },
    note: {
      es: '首 es «cabeza»: lo que va a la cabeza. Se encadena con 然后: 首先…然后… = primero…, luego…',
      en: '首 means "head": what comes at the head. Chain it with 然后: 首先…然后… = first…, then…',
    },
  },
  {
    id: 's-shouxian-xiexie-dajia',
    hanzi: '首先，谢谢大家。',
    pinyin: 'shǒu xiān xiè xie dà jiā',
    kind: 'sentence',
    tokens: ['首先', '谢谢', '大家'],
    meaning: { es: 'Antes de nada, gracias a todos.', en: 'First of all, thank you all.' },
  },
  // ── 861 组 ──
  {
    id: 'zu-group',
    hanzi: '组',
    pinyin: 'zǔ',
    kind: 'word',
    meaning: { es: 'grupo', en: 'group' },
    note: {
      es: 'Lleva 纟 (hilo): piensa en cosas atadas en un manojo. 小组 = grupo de trabajo; 第一组 = el primer grupo.',
      en: 'It has 纟 (thread): think of things tied in a bundle. 小组 = small team; 第一组 = group one.',
    },
  },
  {
    id: 's-ni-zai-nage-zu',
    hanzi: '你在哪个组？',
    pinyin: 'nǐ zài nǎ ge zǔ',
    kind: 'sentence',
    tokens: ['你', '在', '哪个', '组'],
    meaning: { es: '¿En qué grupo estás?', en: 'Which group are you in?' },
  },
  // ── 862 照 ──
  {
    id: 'zhao-as',
    hanzi: '照',
    pinyin: 'zhào',
    kind: 'word',
    meaning: { es: 'tal como, según', en: 'as, according to' },
    note: {
      es: 'Abajo lleva 灬 (fuego): su primer sentido es «iluminar». De ahí 照片 = foto y 照镜子 = mirarse al espejo. Delante de una frase es «según»: 照我说的 = según lo que digo.',
      en: 'Underneath is 灬 (fire): its first sense is "to shine on". Hence 照片 = photo and 照镜子 = to look in the mirror. Before a phrase it means "as": 照我说的 = as I say.',
    },
  },
  {
    id: 's-zhao-wo-shuo-de-zuo',
    hanzi: '照我说的做。',
    pinyin: 'zhào wǒ shuō de zuò',
    kind: 'sentence',
    tokens: ['照', '我', '说', '的', '做'],
    meaning: { es: 'Haz lo que te digo.', en: 'Do as I say.' },
  },
  // ── 863 交 ──
  {
    id: 'jiao-hand-over',
    hanzi: '交',
    pinyin: 'jiāo',
    kind: 'word',
    meaning: { es: 'entregar; hacer (amigos)', en: 'to hand in; to make (friends)' },
    note: {
      es: '交朋友 = hacer amigos; 交钱 = pagar. Piensa en «cruzar»: algo que pasa de una mano a otra.',
      en: '交朋友 = to make friends; 交钱 = to pay. Think "cross": something passing from hand to hand.',
    },
  },
  {
    id: 's-wo-xiang-jiao-ge-zhongguo-pengyou',
    hanzi: '我想交个中国朋友。',
    pinyin: 'wǒ xiǎng jiāo ge Zhōng guó péng you',
    kind: 'sentence',
    tokens: ['我', '想', '交', '个', '中国', '朋友'],
    meaning: { es: 'Me gustaría hacer algún amigo chino.', en: "I'd like to make a Chinese friend." },
  },
  // ── 865 十 (course word) ──
  {
    id: 's-wo-erzi-shi-sui-le',
    hanzi: '我儿子十岁了。',
    pinyin: 'wǒ ér zi shí suì le',
    kind: 'sentence',
    tokens: ['我', '儿子', '十', '岁', '了'],
    meaning: { es: 'Mi hijo ya tiene diez años.', en: 'My son is ten now.' },
  },
  // ── 866 台 ──
  {
    id: 'tai-machine',
    hanzi: '台',
    pinyin: 'tái',
    kind: 'word',
    meaning: { es: '(clasificador de aparatos)', en: '(measure word for machines)' },
    note: {
      es: 'Para aparatos: 一台电脑, 一台电视. Su sentido propio es «plataforma»: 舞台 = escenario, 电视台 = canal de tele.',
      en: 'For machines: 一台电脑, 一台电视. Its own meaning is "platform": 舞台 = stage, 电视台 = TV channel.',
    },
  },
  {
    id: 's-wo-mai-le-yi-tai-xin-diannao',
    hanzi: '我买了一台新电脑。',
    pinyin: 'wǒ mǎi le yì tái xīn diàn nǎo',
    kind: 'sentence',
    tokens: ['我', '买', '了', '一', '台', '新', '电脑'],
    meaning: { es: 'Me he comprado un ordenador nuevo.', en: 'I bought a new computer.' },
  },
  // ── 867 搬 ──
  {
    id: 'ban-move',
    hanzi: '搬',
    pinyin: 'bān',
    kind: 'word',
    meaning: { es: 'mover, cargar (cosas)', en: 'to move, carry (things)' },
    note: {
      es: 'A la izquierda, 扌 (mano). 搬家 = mudarse, literalmente «mover la casa».',
      en: 'On the left, 扌 (hand). 搬家 = to move house.',
    },
  },
  {
    id: 's-bang-wo-ban-yixia',
    hanzi: '帮我搬一下。',
    pinyin: 'bāng wǒ bān yí xià',
    kind: 'sentence',
    tokens: ['帮', '我', '搬', '一下'],
    meaning: { es: 'Ayúdame a moverlo.', en: 'Give me a hand moving this.' },
  },
  // ── 868 个人 ──
  {
    id: 'geren',
    hanzi: '个人',
    pinyin: 'gè rén',
    kind: 'word',
    meaning: { es: 'personal; personalmente', en: 'personal; personally' },
    note: {
      es: 'No lo confundas con 一个人, «una persona» o «solo». 我个人觉得… = yo, personalmente, creo…',
      en: 'Not to be confused with 一个人, "one person" or "alone". 我个人觉得… = personally, I think…',
    },
  },
  {
    id: 's-zhe-shi-wo-geren-de-shi',
    hanzi: '这是我个人的事。',
    pinyin: 'zhè shì wǒ gè rén de shì',
    kind: 'sentence',
    tokens: ['这', '是', '我', '个人', '的', '事'],
    meaning: { es: 'Es un asunto personal.', en: "It's a personal matter." },
  },
  // ── 869 代表 ──
  {
    id: 'daibiao',
    hanzi: '代表',
    pinyin: 'dài biǎo',
    kind: 'word',
    meaning: { es: 'representar, significar', en: 'to represent, stand for' },
    note: {
      es: '代 (en lugar de) + 表 (mostrar): mostrar en nombre de otro. Como sustantivo, «representante».',
      en: '代 (in place of) + 表 (show): to show on behalf of someone. As a noun, "representative".',
    },
  },
  {
    id: 's-zhe-daibiao-shenme',
    hanzi: '这代表什么？',
    pinyin: 'zhè dài biǎo shén me',
    kind: 'sentence',
    tokens: ['这', '代表', '什么'],
    meaning: { es: '¿Esto qué significa?', en: 'What does this mean?' },
  },
  // ── 870 坚持 ──
  {
    id: 'jianchi',
    hanzi: '坚持',
    pinyin: 'jiān chí',
    kind: 'word',
    meaning: { es: 'aguantar, no rendirse', en: 'to hold on, keep at it' },
    note: {
      es: '坚 (firme) + 持 (sostener). Para animar a alguien: 坚持住！ = ¡aguanta!',
      en: '坚 (firm) + 持 (hold). To cheer someone on: 坚持住！ = hang in there!',
    },
  },
  {
    id: 's-zai-jianchi-yixia',
    hanzi: '再坚持一下！',
    pinyin: 'zài jiān chí yí xià',
    kind: 'sentence',
    tokens: ['再', '坚持', '一下'],
    meaning: { es: '¡Aguanta un poco más!', en: 'Hang on a little longer!' },
  },
  // ── 871 意义 ──
  {
    id: 'yiyi',
    hanzi: '意义',
    pinyin: 'yì yì',
    kind: 'word',
    meaning: { es: 'importancia, razón de ser', en: 'significance, point' },
    note: {
      es: '意思 es lo que una palabra quiere decir; 意义 es el valor que algo tiene: 很有意义 = merece mucho la pena.',
      en: '意思 is what a word means; 意义 is what something is worth: 很有意义 = really meaningful.',
    },
  },
  {
    id: 's-zhe-you-shenme-yiyi',
    hanzi: '这有什么意义？',
    pinyin: 'zhè yǒu shén me yì yì',
    kind: 'sentence',
    tokens: ['这', '有', '什么', '意义'],
    meaning: { es: '¿Qué sentido tiene esto?', en: "What's the point of this?" },
  },
  // ── 872 楼 ──
  {
    id: 'lou-floor',
    hanzi: '楼',
    pinyin: 'lóu',
    kind: 'word',
    meaning: { es: 'edificio; planta', en: 'building; floor' },
    note: {
      es: 'Ojo: 一楼 es la planta baja, así que tu primero en España es su 二楼. 楼上 = arriba, 楼下 = abajo.',
      en: 'As in the US, 一楼 is the ground floor, the "first floor". 楼上 = upstairs, 楼下 = downstairs.',
    },
  },
  {
    id: 's-ni-zhu-ji-lou',
    hanzi: '你住几楼？',
    pinyin: 'nǐ zhù jǐ lóu',
    kind: 'sentence',
    tokens: ['你', '住', '几', '楼'],
    meaning: { es: '¿En qué piso vives?', en: 'What floor do you live on?' },
  },
  // ── 873 承认 ──
  {
    id: 'chengren',
    hanzi: '承认',
    pinyin: 'chéng rèn',
    kind: 'word',
    meaning: { es: 'admitir', en: 'to admit' },
    note: {
      es: '承 (aceptar) + 认 (reconocer). 我承认 = lo reconozco.',
      en: '承 (accept) + 认 (recognize). 我承认 = I admit it.',
    },
  },
  {
    id: 's-ta-bu-chengren',
    hanzi: '他不承认。',
    pinyin: 'tā bù chéng rèn',
    kind: 'sentence',
    tokens: ['他', '不', '承认'],
    meaning: { es: 'No lo admite.', en: "He won't admit it." },
  },
  // ── 874 发誓 ──
  {
    id: 'fashi',
    hanzi: '发誓',
    pinyin: 'fā shì',
    kind: 'word',
    meaning: { es: 'jurar', en: 'to swear (an oath)' },
    note: {
      es: 'Jurar como promesa, no soltar tacos. 誓 lleva 言 (palabra) abajo: la palabra dada.',
      en: 'Swear as in promise, not as in curse. 誓 has 言 (words) at the bottom: your word given.',
    },
  },
  {
    id: 's-wo-fashi',
    hanzi: '我发誓！',
    pinyin: 'wǒ fā shì',
    kind: 'sentence',
    tokens: ['我', '发誓'],
    meaning: { es: '¡Te lo juro!', en: 'I swear!' },
  },
  // ── 875 理由 ──
  {
    id: 'liyou',
    hanzi: '理由',
    pinyin: 'lǐ yóu',
    kind: 'word',
    meaning: { es: 'excusa, motivo', en: 'excuse, reason' },
    note: {
      es: '原因 es la causa de algo; 理由 es la razón que tú das. 没有理由 = no hay motivo.',
      en: '原因 is the cause of something; 理由 is the reason you give. 没有理由 = there is no reason.',
    },
  },
  {
    id: 's-zhe-bu-shi-liyou',
    hanzi: '这不是理由。',
    pinyin: 'zhè bú shì lǐ yóu',
    kind: 'sentence',
    tokens: ['这', '不', '是', '理由'],
    meaning: { es: 'Eso no es excusa.', en: "That's no excuse." },
  },
  // ── 878 政府 ──
  {
    id: 'zhengfu',
    hanzi: '政府',
    pinyin: 'zhèng fǔ',
    kind: 'word',
    meaning: { es: 'gobierno', en: 'government' },
    note: {
      es: '政 (política) + 府 (sede oficial). 府 lleva 广, un tejado: piensa en el edificio.',
      en: '政 (politics) + 府 (official seat). 府 has 广, a roof: think of the building.',
    },
  },
  {
    id: 's-ta-zai-zhengfu-gongzuo',
    hanzi: '他在政府工作。',
    pinyin: 'tā zài zhèng fǔ gōng zuò',
    kind: 'sentence',
    tokens: ['他', '在', '政府', '工作'],
    meaning: { es: 'Trabaja para el gobierno.', en: 'He works for the government.' },
  },
  // ── 879 这次 ──
  {
    id: 'zheci',
    hanzi: '这次',
    pinyin: 'zhè cì',
    kind: 'word',
    meaning: { es: 'esta vez', en: 'this time' },
    note: {
      es: '这 + 次 (vez). 下次 = la próxima vez; 上次 = la última vez.',
      en: '这 + 次 (time, occasion). 下次 = next time; 上次 = last time.',
    },
  },
  {
    id: 's-zheci-wo-qing-ni',
    hanzi: '这次我请你。',
    pinyin: 'zhè cì wǒ qǐng nǐ',
    kind: 'sentence',
    tokens: ['这次', '我', '请', '你'],
    meaning: { es: 'Esta vez invito yo.', en: "This time it's on me." },
  },
  // ── 880 生意 ──
  {
    id: 'shengyi',
    hanzi: '生意',
    pinyin: 'shēng yi',
    kind: 'word',
    meaning: { es: 'negocio', en: 'business, trade' },
    note: {
      es: '做生意 = dedicarse a los negocios. Es el comercio, no la empresa: esa es 公司.',
      en: '做生意 = to do business. It means trade, not the firm itself: that is 公司.',
    },
  },
  {
    id: 's-zuijin-shengyi-zenmeyang',
    hanzi: '最近生意怎么样？',
    pinyin: 'zuì jìn shēng yi zěn me yàng',
    kind: 'sentence',
    tokens: ['最近', '生意', '怎么样'],
    meaning: { es: '¿Qué tal va el negocio últimamente?', en: "How's business lately?" },
  },
  // ── 881 眼 ──
  {
    id: 'yan-eye',
    hanzi: '眼',
    pinyin: 'yǎn',
    kind: 'word',
    meaning: { es: 'vistazo; ojo', en: 'a look; eye' },
    note: {
      es: 'A la izquierda, 目: un ojo. La palabra normal para «ojo» es 眼睛; 眼 solo vive en 看一眼 = echar un vistazo.',
      en: 'On the left is 目, an eye. The everyday word for "eye" is 眼睛; 眼 alone lives in 看一眼 = take a look.',
    },
  },
  {
    id: 's-rang-wo-kan-yi-yan',
    hanzi: '让我看一眼。',
    pinyin: 'ràng wǒ kàn yì yǎn',
    kind: 'sentence',
    tokens: ['让', '我', '看', '一', '眼'],
    meaning: { es: 'Déjame echar un vistazo.', en: 'Let me take a look.' },
  },
  // ── 882 火 (course word) ──
  {
    id: 's-ni-you-huo-ma',
    hanzi: '你有火吗？',
    pinyin: 'nǐ yǒu huǒ ma',
    kind: 'sentence',
    tokens: ['你', '有', '火', '吗'],
    meaning: { es: '¿Tienes fuego?', en: 'Have you got a light?' },
  },
  // ── 883 遇到 ──
  {
    id: 'yudao',
    hanzi: '遇到',
    pinyin: 'yù dào',
    kind: 'word',
    meaning: { es: 'toparse con', en: 'to run into' },
    note: {
      es: '遇 = encontrarse por casualidad. Vale para personas y para problemas: 我在路上遇到他了 = me lo encontré por la calle.',
      en: '遇 = to meet by chance. Works for people and for problems: 我在路上遇到他了 = I ran into him on the way.',
    },
  },
  {
    id: 's-yudao-wenti-jiu-wen-wo',
    hanzi: '遇到问题就问我。',
    pinyin: 'yù dào wèn tí jiù wèn wǒ',
    kind: 'sentence',
    tokens: ['遇到', '问题', '就', '问', '我'],
    meaning: { es: 'Si te surge algún problema, pregúntame.', en: 'If you run into a problem, just ask me.' },
  },
  // ── 884 猫 ──
  {
    id: 'mao-cat',
    hanzi: '猫',
    pinyin: 'māo',
    kind: 'word',
    meaning: { es: 'gato', en: 'cat' },
    note: {
      es: 'Dilo en voz alta: māo, casi un «miau». A la izquierda, 犭, la marca de los animales, como en 狗.',
      en: 'Say it aloud: māo, almost a "meow". On the left is 犭, the animal sign, as in 狗.',
    },
  },
  {
    id: 's-ni-xihuan-mao-ma',
    hanzi: '你喜欢猫吗？',
    pinyin: 'nǐ xǐ huan māo ma',
    kind: 'sentence',
    tokens: ['你', '喜欢', '猫', '吗'],
    meaning: { es: '¿Te gustan los gatos?', en: 'Do you like cats?' },
  },
  // ── 885 即使 ──
  {
    id: 'jishi',
    hanzi: '即使',
    pinyin: 'jí shǐ',
    kind: 'word',
    meaning: { es: 'incluso si', en: 'even if' },
    note: {
      es: '虽然 habla de algo real; 即使, de algo que podría pasar. Va con 也: 即使…也… = aunque…, igual…',
      en: '虽然 is about something real; 即使 about something that might happen. It pairs with 也: 即使…也… = even if…, still…',
    },
  },
  {
    id: 's-jishi-hen-gui-wo-ye-yao-mai',
    hanzi: '即使很贵，我也要买。',
    pinyin: 'jí shǐ hěn guì wǒ yě yào mǎi',
    kind: 'sentence',
    tokens: ['即使', '很', '贵', '我', '也', '要', '买'],
    meaning: { es: 'Aunque sea caro, lo voy a comprar.', en: "Even if it's expensive, I'm buying it." },
  },
  // ── 886 记住 ──
  {
    id: 'jizhu',
    hanzi: '记住',
    pinyin: 'jì zhù',
    kind: 'word',
    meaning: { es: 'grabarse (en la memoria)', en: 'to commit to memory' },
    note: {
      es: 'Tras un verbo, 住 «fija»: 记住 = dejar grabado. 记得 es acordarse; 记住 es grabárselo.',
      en: 'After a verb, 住 "fixes" it: 记住 = make it stick. 记得 is to remember; 记住 is to commit to memory.',
    },
  },
  {
    id: 's-jizhu-wo-de-hua',
    hanzi: '记住我的话。',
    pinyin: 'jì zhù wǒ de huà',
    kind: 'sentence',
    tokens: ['记住', '我', '的', '话'],
    meaning: { es: 'No olvides lo que te digo.', en: "Remember what I'm telling you." },
  },
  // ── 887 到处 ──
  {
    id: 'daochu',
    hanzi: '到处',
    pinyin: 'dào chù',
    kind: 'word',
    meaning: { es: 'por todas partes', en: 'everywhere' },
    note: {
      es: '到 (llegar) + 处 (sitio): llegar a cada sitio. Aquí 处 se lee chù.',
      en: '到 (reach) + 处 (place): reach every place. 处 is read chù here.',
    },
  },
  {
    id: 's-wo-daochu-zhao-ni',
    hanzi: '我到处找你！',
    pinyin: 'wǒ dào chù zhǎo nǐ',
    kind: 'sentence',
    tokens: ['我', '到处', '找', '你'],
    meaning: { es: '¡Te he buscado por todas partes!', en: "I've been looking everywhere for you!" },
  },
  // ── 888 幸运 ──
  {
    id: 'xingyun',
    hanzi: '幸运',
    pinyin: 'xìng yùn',
    kind: 'word',
    meaning: { es: 'afortunado', en: 'lucky' },
    note: {
      es: '幸 (dicha) + 运 (suerte, destino). Es un adjetivo; para desear suerte se dice 祝你好运.',
      en: '幸 (good fortune) + 运 (luck, fate). It is an adjective; to wish someone luck, say 祝你好运.',
    },
  },
  {
    id: 's-ni-zhen-xingyun',
    hanzi: '你真幸运！',
    pinyin: 'nǐ zhēn xìng yùn',
    kind: 'sentence',
    tokens: ['你', '真', '幸运'],
    meaning: { es: '¡Qué suerte tienes!', en: "You're so lucky!" },
  },
  // ── 889 卡 ──
  {
    id: 'ka-card',
    hanzi: '卡',
    pinyin: 'kǎ',
    kind: 'word',
    meaning: { es: 'tarjeta', en: 'card' },
    note: {
      es: 'Viene del inglés «card», y suena parecido. 银行卡 = tarjeta del banco.',
      en: 'Borrowed from English "card", and it sounds like it. 银行卡 = bank card.',
    },
  },
  {
    id: 's-neng-yong-ka-ma',
    hanzi: '能用卡吗？',
    pinyin: 'néng yòng kǎ ma',
    kind: 'sentence',
    tokens: ['能', '用', '卡', '吗'],
    meaning: { es: '¿Se puede pagar con tarjeta?', en: 'Can I pay by card?' },
  },
  // ── 890 洗 ──
  {
    id: 'xi-wash',
    hanzi: '洗',
    pinyin: 'xǐ',
    kind: 'word',
    meaning: { es: 'lavar', en: 'to wash' },
    note: {
      es: 'A la izquierda, 氵 (agua). 洗手间 = el aseo, literalmente «sala de lavarse las manos».',
      en: 'On the left, 氵 (water). 洗手间 = restroom, literally "hand-washing room".',
    },
  },
  {
    id: 's-wo-zai-xi-yifu',
    hanzi: '我在洗衣服。',
    pinyin: 'wǒ zài xǐ yī fu',
    kind: 'sentence',
    tokens: ['我', '在', '洗', '衣服'],
    meaning: { es: 'Estoy lavando la ropa.', en: "I'm doing the laundry." },
  },
  // ── 891 那时 ──
  {
    id: 'nashi',
    hanzi: '那时',
    pinyin: 'nà shí',
    kind: 'word',
    meaning: { es: 'por aquel entonces', en: 'back then' },
    note: {
      es: '那 + 时 (tiempo): la forma corta de 那时候.',
      en: '那 + 时 (time): short for 那时候.',
    },
  },
  {
    id: 's-nashi-wo-hai-xiao',
    hanzi: '那时我还小。',
    pinyin: 'nà shí wǒ hái xiǎo',
    kind: 'sentence',
    tokens: ['那时', '我', '还', '小'],
    meaning: { es: 'Por aquel entonces yo era pequeño.', en: 'I was little back then.' },
  },
  // ── 892 干什么 ──
  {
    id: 'ganshenme',
    hanzi: '干什么',
    pinyin: 'gàn shén me',
    kind: 'word',
    meaning: { es: 'hacer qué', en: 'to do what' },
    note: {
      es: '干 (hacer) + 什么 (qué). Al final de la frase es «¿para qué?»: 你问这个干什么？ Más corto: 干吗.',
      en: '干 (do) + 什么 (what). At the end of a sentence it means "what for?": 你问这个干什么？ Shorter: 干吗.',
    },
  },
  {
    id: 's-ni-zai-ganshenme',
    hanzi: '你在干什么？',
    pinyin: 'nǐ zài gàn shén me',
    kind: 'sentence',
    tokens: ['你', '在', '干什么'],
    meaning: { es: '¿Qué estás haciendo?', en: 'What are you doing?' },
  },
  // ── 893 事儿 ──
  {
    id: 'shir',
    hanzi: '事儿',
    pinyin: 'shì r',
    kind: 'word',
    meaning: { es: 'asunto (con 儿, del norte)', en: 'matter (with 儿, northern)' },
    note: {
      es: '事 con la 儿 del norte. 没事儿 = no pasa nada; 有事儿 = tener algo que hacer.',
      en: '事 with the northern 儿. 没事儿 = it\'s fine; 有事儿 = to have something on.',
    },
  },
  {
    id: 's-zhe-shir-bu-guai-ni',
    hanzi: '这事儿不怪你。',
    pinyin: 'zhè shì r bú guài nǐ',
    kind: 'sentence',
    tokens: ['这', '事儿', '不', '怪', '你'],
    meaning: { es: 'Esto no es culpa tuya.', en: 'This isn\'t your fault.' },
  },
  // ── 894 混 ──
  {
    id: 'hun-get-by',
    hanzi: '混',
    pinyin: 'hùn',
    kind: 'word',
    meaning: { es: 'ir tirando; mezclar', en: 'to get by; to mix' },
    note: {
      es: 'Lleva 氵 (agua): «mezclar». En la calle es ir tirando, sin gran plan: 混日子 = dejar pasar los días.',
      en: 'It has 氵 (water): "to mix". In slang it means getting by without a plan: 混日子 = to drift through the days.',
    },
  },
  {
    id: 's-ni-zuijin-hun-de-zenmeyang',
    hanzi: '你最近混得怎么样？',
    pinyin: 'nǐ zuì jìn hùn de zěn me yàng',
    kind: 'sentence',
    tokens: ['你', '最近', '混', '得', '怎么样'],
    meaning: { es: '¿Qué tal te va últimamente?', en: "How's life treating you these days?" },
  },
  // ── 896 挂 ──
  {
    id: 'gua-hang',
    hanzi: '挂',
    pinyin: 'guà',
    kind: 'word',
    meaning: { es: 'colgar', en: 'to hang (up)' },
    note: {
      es: 'A la izquierda, 扌 (mano). Como en español, se cuelga la ropa y se cuelga el teléfono: 挂电话.',
      en: 'On the left, 扌 (hand). As in English, you hang up a coat and hang up the phone: 挂电话.',
    },
  },
  {
    id: 's-wo-xian-gua-le',
    hanzi: '我先挂了。',
    pinyin: 'wǒ xiān guà le',
    kind: 'sentence',
    tokens: ['我', '先', '挂', '了'],
    meaning: { es: 'Bueno, te cuelgo ya.', en: "OK, I'm going to hang up now." },
  },
  // ── 897 跳舞 ──
  {
    id: 'tiaowu',
    hanzi: '跳舞',
    pinyin: 'tiào wǔ',
    kind: 'word',
    meaning: { es: 'bailar', en: 'to dance' },
    note: {
      es: '跳 (saltar) + 舞 (baile): en chino, el baile «se salta».',
      en: '跳 (jump) + 舞 (dance): in Chinese you "jump" a dance.',
    },
  },
  {
    id: 's-ni-hui-tiaowu-ma',
    hanzi: '你会跳舞吗？',
    pinyin: 'nǐ huì tiào wǔ ma',
    kind: 'sentence',
    tokens: ['你', '会', '跳舞', '吗'],
    meaning: { es: '¿Sabes bailar?', en: 'Can you dance?' },
  },
  // ── 899 信任 ──
  {
    id: 'xinren',
    hanzi: '信任',
    pinyin: 'xìn rèn',
    kind: 'word',
    meaning: { es: 'fiarse de', en: 'to trust, rely on' },
    note: {
      es: '相信 es creer lo que alguien dice; 信任 es fiarse de la persona.',
      en: '相信 is believing what someone says; 信任 is relying on the person.',
    },
  },
  {
    id: 's-wo-xinren-ni',
    hanzi: '我信任你。',
    pinyin: 'wǒ xìn rèn nǐ',
    kind: 'sentence',
    tokens: ['我', '信任', '你'],
    meaning: { es: 'Me fío de ti.', en: 'I trust you.' },
  },
  // ── 900 新闻 ──
  {
    id: 'xinwen',
    hanzi: '新闻',
    pinyin: 'xīn wén',
    kind: 'word',
    meaning: { es: 'noticias (de la tele, de la prensa)', en: 'the news (TV, papers)' },
    note: {
      es: '新 (nuevo) + 闻 (oír): lo nuevo que se oye. Es lo de la tele y los periódicos; una noticia de un amigo es 消息.',
      en: '新 (new) + 闻 (hear): new things heard. The news on TV and in the papers; news from a friend is 消息.',
    },
  },
  {
    id: 's-ni-kan-xinwen-le-ma',
    hanzi: '你看新闻了吗？',
    pinyin: 'nǐ kàn xīn wén le ma',
    kind: 'sentence',
    tokens: ['你', '看', '新闻', '了', '吗'],
    meaning: { es: '¿Has visto las noticias?', en: 'Did you see the news?' },
  },
  // ── 901 未来 ──
  {
    id: 'weilai',
    hanzi: '未来',
    pinyin: 'wèi lái',
    kind: 'word',
    meaning: { es: 'futuro', en: 'future' },
    note: {
      es: '未 (aún no) + 来 (venir): lo que todavía no ha llegado.',
      en: '未 (not yet) + 来 (come): what has not come yet.',
    },
  },
  {
    id: 's-bie-danxin-weilai',
    hanzi: '别担心未来。',
    pinyin: 'bié dān xīn wèi lái',
    kind: 'sentence',
    tokens: ['别', '担心', '未来'],
    meaning: { es: 'No te preocupes por el futuro.', en: "Don't worry about the future." },
  },
  // ── 902 道歉 ──
  {
    id: 'daoqian',
    hanzi: '道歉',
    pinyin: 'dào qiàn',
    kind: 'word',
    meaning: { es: 'pedir perdón', en: 'to apologize' },
    note: {
      es: '道 (decir) + 歉 (disculpa). Se pide perdón 跟 o 向 alguien: 跟她道歉. No lleva objeto detrás.',
      en: '道 (say) + 歉 (apology). You apologize 跟 or 向 someone: 跟她道歉. It takes no object after it.',
    },
  },
  {
    id: 's-ni-yinggai-gen-ta-daoqian',
    hanzi: '你应该跟她道歉。',
    pinyin: 'nǐ yīng gāi gēn tā dào qiàn',
    kind: 'sentence',
    tokens: ['你', '应该', '跟', '她', '道歉'],
    meaning: { es: 'Deberías pedirle perdón.', en: 'You should apologize to her.' },
  },
  // ── 903 可怜 ──
  {
    id: 'kelian',
    hanzi: '可怜',
    pinyin: 'kě lián',
    kind: 'word',
    meaning: { es: 'pobre, que da pena', en: 'poor thing, pitiful' },
    note: {
      es: '可 (digno de) + 怜 (compasión), en el mismo molde que 可爱 (digno de amor). 好可怜！ = ¡pobrecito!',
      en: '可 (worthy of) + 怜 (pity), the same mould as 可爱 (worthy of love). 好可怜！ = poor thing!',
    },
  },
  {
    id: 's-zhe-zhi-gou-zhen-kelian',
    hanzi: '这只狗真可怜。',
    pinyin: 'zhè zhī gǒu zhēn kě lián',
    kind: 'sentence',
    tokens: ['这', '只', '狗', '真', '可怜'],
    meaning: { es: 'Pobre perro.', en: 'Poor dog.' },
  },
  // ── 904 实在 ──
  {
    id: 'shizai',
    hanzi: '实在',
    pinyin: 'shí zài',
    kind: 'word',
    meaning: { es: 'de veras, la verdad es que', en: 'truly, honestly' },
    note: {
      es: '实 (real) + 在 (estar). Refuerza una queja o una disculpa: 实在对不起 = lo siento de veras.',
      en: '实 (real) + 在 (be). It strengthens a complaint or an apology: 实在对不起 = I\'m truly sorry.',
    },
  },
  {
    id: 's-wo-shizai-tai-lei-le',
    hanzi: '我实在太累了。',
    pinyin: 'wǒ shí zài tài lèi le',
    kind: 'sentence',
    tokens: ['我', '实在', '太', '累', '了'],
    meaning: { es: 'La verdad es que estoy agotado.', en: "I'm honestly exhausted." },
  },
  // ── 905 骗 ──
  {
    id: 'pian-fool',
    hanzi: '骗',
    pinyin: 'piàn',
    kind: 'word',
    meaning: { es: 'engañar', en: 'to deceive, fool' },
    note: {
      es: '别骗我 = no me engañes. Quien lo hace es un 骗子, un timador.',
      en: '别骗我 = don\'t fool me. Someone who does it is a 骗子, a con man.',
    },
  },
  {
    id: 's-ni-pian-wo',
    hanzi: '你骗我！',
    pinyin: 'nǐ piàn wǒ',
    kind: 'sentence',
    tokens: ['你', '骗', '我'],
    meaning: { es: '¡Me has engañado!', en: 'You tricked me!' },
  },
  // ── 906 加入 ──
  {
    id: 'jiaru',
    hanzi: '加入',
    pinyin: 'jiā rù',
    kind: 'word',
    meaning: { es: 'unirse a, apuntarse', en: 'to join' },
    note: {
      es: '加 (añadir) + 入 (entrar): añadirse a algo. 加入我们吧 = vente con nosotros.',
      en: '加 (add) + 入 (enter): to add yourself in. 加入我们吧 = come and join us.',
    },
  },
  {
    id: 's-huanying-jiaru',
    hanzi: '欢迎加入！',
    pinyin: 'huān yíng jiā rù',
    kind: 'sentence',
    tokens: ['欢迎', '加入'],
    meaning: { es: '¡Bienvenido al grupo!', en: 'Welcome aboard!' },
  },
  // ── 907 病人 ──
  {
    id: 'bingren',
    hanzi: '病人',
    pinyin: 'bìng rén',
    kind: 'word',
    meaning: { es: 'paciente, enfermo', en: 'patient' },
    note: {
      es: '病 (enfermedad) + 人 (persona). 病 lleva 疒, la cama del enfermo; lo ves también en 疼.',
      en: '病 (illness) + 人 (person). 病 has 疒, the sickbed sign; you see it in 疼 too.',
    },
  },
  {
    id: 's-bingren-xuyao-xiuxi',
    hanzi: '病人需要休息。',
    pinyin: 'bìng rén xū yào xiū xi',
    kind: 'sentence',
    tokens: ['病人', '需要', '休息'],
    meaning: { es: 'El paciente necesita descansar.', en: 'The patient needs rest.' },
  },
  // ── 909 根 ──
  {
    id: 'gen-root',
    hanzi: '根',
    pinyin: 'gēn',
    kind: 'word',
    meaning: { es: '(clasificador de cosas largas y finas); raíz', en: '(measure word for long, thin things); root' },
    note: {
      es: 'Lleva 木 (árbol): significa «raíz», como en 根本. Cuenta cosas largas y finas: 一根烟 = un cigarro.',
      en: 'It has 木 (tree): it means "root", as in 根本. It counts long, thin things: 一根烟 = a cigarette.',
    },
  },
  {
    id: 's-ta-yi-gen-toufa-dou-meiyou',
    hanzi: '他一根头发都没有。',
    pinyin: 'tā yì gēn tóu fa dōu méi yǒu',
    kind: 'sentence',
    tokens: ['他', '一', '根', '头发', '都', '没有'],
    meaning: { es: 'No tiene ni un pelo.', en: "He hasn't got a single hair." },
  },
  // ── 910 吓 ──
  {
    id: 'xia-scare',
    hanzi: '吓',
    pinyin: 'xià',
    kind: 'word',
    meaning: { es: 'asustar', en: 'to scare' },
    note: {
      es: 'Piensa en 口 (boca) + 下 (abajo): un grito que te tira al suelo. Si te asustas tú: 吓了一跳 = pegar un bote.',
      en: 'Think of 口 (mouth) + 下 (down): a shout that knocks you over. To get a fright yourself: 吓了一跳 = to jump out of your skin.',
    },
  },
  {
    id: 's-ni-xia-si-wo-le',
    hanzi: '你吓死我了！',
    pinyin: 'nǐ xià sǐ wǒ le',
    kind: 'sentence',
    tokens: ['你', '吓', '死', '我', '了'],
    meaning: { es: '¡Qué susto me has dado!', en: 'You scared me to death!' },
  },
  // ── 911 治疗 ──
  {
    id: 'zhiliao',
    hanzi: '治疗',
    pinyin: 'zhì liáo',
    kind: 'word',
    meaning: { es: 'tratamiento; tratar (una enfermedad)', en: 'treatment; to treat (an illness)' },
    note: {
      es: '治 (curar, poner orden) + 疗 (sanar). 疗 lleva 疒, la marca de la enfermedad.',
      en: '治 (cure, put in order) + 疗 (heal). 疗 has 疒, the sign of illness.',
    },
  },
  {
    id: 's-ta-xuyao-zhiliao',
    hanzi: '他需要治疗。',
    pinyin: 'tā xū yào zhì liáo',
    kind: 'sentence',
    tokens: ['他', '需要', '治疗'],
    meaning: { es: 'Necesita tratamiento.', en: 'He needs treatment.' },
  },
  // ── 912 原谅 ──
  {
    id: 'yuanliang',
    hanzi: '原谅',
    pinyin: 'yuán liàng',
    kind: 'word',
    meaning: { es: 'perdonar', en: 'to forgive' },
    note: {
      es: '对不起 pide perdón; 原谅 lo da. 请原谅我 = perdóname, por favor.',
      en: '对不起 asks for forgiveness; 原谅 grants it. 请原谅我 = please forgive me.',
    },
  },
  {
    id: 's-wo-yuanliang-ni-le',
    hanzi: '我原谅你了。',
    pinyin: 'wǒ yuán liàng nǐ le',
    kind: 'sentence',
    tokens: ['我', '原谅', '你', '了'],
    meaning: { es: 'Te perdono.', en: 'I forgive you.' },
  },
  // ── 914 比较 ──
  {
    id: 'bijiao',
    hanzi: '比较',
    pinyin: 'bǐ jiào',
    kind: 'word',
    meaning: { es: 'bastante; comparar', en: 'fairly, rather; to compare' },
    note: {
      es: 'Literalmente «comparar». Sin comparar con nada, suaviza: 比较贵 = bastante caro.',
      en: 'Literally "to compare". With nothing to compare to, it softens: 比较贵 = rather pricey.',
    },
  },
  {
    id: 's-zhege-bijiao-gui',
    hanzi: '这个比较贵。',
    pinyin: 'zhè ge bǐ jiào guì',
    kind: 'sentence',
    tokens: ['这个', '比较', '贵'],
    meaning: { es: 'Este es bastante caro.', en: 'This one\'s rather pricey.' },
  },
  // ── 916 双 ──
  {
    id: 'shuang-pair',
    hanzi: '双',
    pinyin: 'shuāng',
    kind: 'word',
    meaning: { es: 'par (clasificador)', en: 'pair (measure word)' },
    note: {
      es: 'Piensa en dos manos 又 juntas: un par. 一双筷子 = unos palillos; 一双鞋 = unos zapatos.',
      en: 'Think of two hands 又 side by side: a pair. 一双筷子 = a pair of chopsticks; 一双鞋 = a pair of shoes.',
    },
  },
  {
    id: 's-wo-xiang-mai-yi-shuang-xie',
    hanzi: '我想买一双鞋。',
    pinyin: 'wǒ xiǎng mǎi yì shuāng xié',
    kind: 'sentence',
    tokens: ['我', '想', '买', '一', '双', '鞋'],
    meaning: { es: 'Quiero comprarme unos zapatos.', en: 'I want to buy a pair of shoes.' },
  },
  // ── 917 婚礼 ──
  {
    id: 'hunli',
    hanzi: '婚礼',
    pinyin: 'hūn lǐ',
    kind: 'word',
    meaning: { es: 'boda', en: 'wedding' },
    note: {
      es: '婚 (matrimonio, como en 结婚) + 礼 (ceremonia, como en 礼物, regalo).',
      en: '婚 (marriage, as in 结婚) + 礼 (ceremony, as in 礼物, a gift).',
    },
  },
  {
    id: 's-ni-hui-lai-wo-de-hunli-ma',
    hanzi: '你会来我的婚礼吗？',
    pinyin: 'nǐ huì lái wǒ de hūn lǐ ma',
    kind: 'sentence',
    tokens: ['你', '会', '来', '我', '的', '婚礼', '吗'],
    meaning: { es: '¿Vendrás a mi boda?', en: 'Will you come to my wedding?' },
  },
  // ── 918 弟弟 ──
  {
    id: 'didi',
    hanzi: '弟弟',
    pinyin: 'dì di',
    kind: 'word',
    meaning: { es: 'hermano pequeño', en: 'younger brother' },
    note: {
      es: 'Para un hermano, el chino dice siempre si es mayor o menor: 哥哥 el mayor, 弟弟 el pequeño.',
      en: 'For a brother, Chinese always says whether he is older or younger: 哥哥 older, 弟弟 younger.',
    },
  },
  {
    id: 's-wo-didi-bi-wo-gao',
    hanzi: '我弟弟比我高。',
    pinyin: 'wǒ dì di bǐ wǒ gāo',
    kind: 'sentence',
    tokens: ['我', '弟弟', '比', '我', '高'],
    meaning: { es: 'Mi hermano pequeño es más alto que yo.', en: 'My little brother is taller than me.' },
  },
  // ── 919 组织 ──
  {
    id: 'zuzhi',
    hanzi: '组织',
    pinyin: 'zǔ zhī',
    kind: 'word',
    meaning: { es: 'organizar; organización', en: 'to organize; organization' },
    note: {
      es: '组 (grupo) + 织 (tejer): tejer un grupo. Los dos llevan 纟 (hilo).',
      en: '组 (group) + 织 (weave): weaving a group together. Both have 纟 (thread).',
    },
  },
  {
    id: 's-zheci-juhui-shi-shei-zuzhi-de',
    hanzi: '这次聚会是谁组织的？',
    pinyin: 'zhè cì jù huì shì shéi zǔ zhī de',
    kind: 'sentence',
    tokens: ['这次', '聚会', '是', '谁', '组织', '的'],
    meaning: { es: '¿Quién ha organizado esta fiesta?', en: 'Who organized this party?' },
  },
  // ── 920 想想 ──
  {
    id: 'xiangxiang-think',
    hanzi: '想想',
    pinyin: 'xiǎng xiang',
    kind: 'word',
    meaning: { es: 'pensar un poco', en: 'to think for a bit' },
    note: {
      es: 'Verbo doblado = «un poquito»: 想想 = pensar un poco, igual que 看看 = echar un ojo.',
      en: 'A doubled verb means "a little": 想想 = think a bit, just as 看看 = have a look.',
    },
  },
  {
    id: 's-rang-wo-xiangxiang',
    hanzi: '让我想想。',
    pinyin: 'ràng wǒ xiǎng xiang',
    kind: 'sentence',
    tokens: ['让', '我', '想想'],
    meaning: { es: 'Déjame pensarlo.', en: 'Let me think about it.' },
  },
  // ── 921 见面 ──
  {
    id: 'jianmian',
    hanzi: '见面',
    pinyin: 'jiàn miàn',
    kind: 'word',
    meaning: { es: 'verse, quedar', en: 'to meet up' },
    note: {
      es: '见 (ver) + 面 (cara): verse las caras. No lleva objeto: 跟他见面, no 见面他.',
      en: '见 (see) + 面 (face): to see face to face. It takes no object: 跟他见面, not 见面他.',
    },
  },
  {
    id: 's-women-zai-nar-jianmian',
    hanzi: '我们在哪儿见面？',
    pinyin: 'wǒ men zài nǎ r jiàn miàn',
    kind: 'sentence',
    tokens: ['我们', '在', '哪儿', '见面'],
    meaning: { es: '¿Dónde quedamos?', en: 'Where shall we meet?' },
  },
  // ── 922 经常 ──
  {
    id: 'jingchang',
    hanzi: '经常',
    pinyin: 'jīng cháng',
    kind: 'word',
    meaning: { es: 'a menudo', en: 'often' },
    note: {
      es: '常 solo ya es «a menudo»; 经常 es la forma completa. 不经常 = pocas veces.',
      en: '常 alone already means "often"; 经常 is the full form. 不经常 = not often.',
    },
  },
  {
    id: 's-wo-jingchang-lai-zher',
    hanzi: '我经常来这儿。',
    pinyin: 'wǒ jīng cháng lái zhè r',
    kind: 'sentence',
    tokens: ['我', '经常', '来', '这儿'],
    meaning: { es: 'Vengo mucho por aquí.', en: 'I come here a lot.' },
  },
  // ── 923 城市 ──
  {
    id: 'chengshi',
    hanzi: '城市',
    pinyin: 'chéng shì',
    kind: 'word',
    meaning: { es: 'ciudad', en: 'city' },
    note: {
      es: '城 (muralla) + 市 (mercado): piensa en una ciudad antigua, con sus murallas y su mercado.',
      en: '城 (city wall) + 市 (market): picture an old town, with its walls and its market.',
    },
  },
  {
    id: 's-wo-hen-xihuan-zhege-chengshi',
    hanzi: '我很喜欢这个城市。',
    pinyin: 'wǒ hěn xǐ huan zhè ge chéng shì',
    kind: 'sentence',
    tokens: ['我', '很', '喜欢', '这个', '城市'],
    meaning: { es: 'Me gusta mucho esta ciudad.', en: 'I really like this city.' },
  },
  // ── 924 老板 ──
  {
    id: 'laoban',
    hanzi: '老板',
    pinyin: 'lǎo bǎn',
    kind: 'word',
    meaning: { es: 'jefe; dueño', en: 'boss; owner' },
    note: {
      es: 'En tiendas y restaurantes se llama 老板 al dueño, y queda simpático, como «jefe» en un bar.',
      en: 'In shops and restaurants you call the owner 老板, and it goes down well.',
    },
  },
  {
    id: 's-laoban-maidan',
    hanzi: '老板，买单！',
    pinyin: 'lǎo bǎn mǎi dān',
    kind: 'sentence',
    tokens: ['老板', '买单'],
    meaning: { es: '¡Jefe, la cuenta!', en: 'Boss, can we get the check?' },
  },
  // ── 925 合作 ──
  {
    id: 'hezuo',
    hanzi: '合作',
    pinyin: 'hé zuò',
    kind: 'word',
    meaning: { es: 'colaborar', en: 'to work together' },
    note: {
      es: '合 (juntar) + 作 (hacer): hacer algo juntos. Muy de trabajo y de negocios.',
      en: '合 (join) + 作 (do): to do something together. Common at work and in business.',
    },
  },
  {
    id: 's-hezuo-yukuai',
    hanzi: '合作愉快！',
    pinyin: 'hé zuò yú kuài',
    kind: 'sentence',
    tokens: ['合作', '愉快'],
    meaning: { es: '¡Un placer trabajar juntos!', en: 'A pleasure doing business!' },
  },
  // ── 926 来到 ──
  {
    id: 'laidao',
    hanzi: '来到',
    pinyin: 'lái dào',
    kind: 'word',
    meaning: { es: 'venir (hasta un sitio)', en: 'to come to (a place)' },
    note: {
      es: '来 (venir) + 到 (llegar). 欢迎来到… = bienvenido a…: lo verás en carteles por todas partes.',
      en: '来 (come) + 到 (arrive). 欢迎来到… = welcome to…: you will see it on signs everywhere.',
    },
  },
  {
    id: 's-huanying-laidao-wo-jia',
    hanzi: '欢迎来到我家！',
    pinyin: 'huān yíng lái dào wǒ jiā',
    kind: 'sentence',
    tokens: ['欢迎', '来到', '我', '家'],
    meaning: { es: '¡Bienvenido a mi casa!', en: 'Welcome to my home!' },
  },
  // ── 927 一会儿 ──
  {
    id: 'yihuir',
    hanzi: '一会儿',
    pinyin: 'yí huì r',
    kind: 'word',
    meaning: { es: 'un rato', en: 'a little while' },
    note: {
      es: '一 + 会 (momento) + 儿. 等一会儿 = espera un rato; 一会儿见 = hasta luego.',
      en: '一 + 会 (moment) + 儿. 等一会儿 = wait a bit; 一会儿见 = see you in a bit.',
    },
  },
  {
    id: 's-wo-yihuir-jiu-lai',
    hanzi: '我一会儿就来。',
    pinyin: 'wǒ yí huì r jiù lái',
    kind: 'sentence',
    tokens: ['我', '一会儿', '就', '来'],
    meaning: { es: 'Enseguida voy.', en: "I'll be there in a minute." },
  },
  // ── 928 乱 ──
  {
    id: 'luan',
    hanzi: '乱',
    pinyin: 'luàn',
    kind: 'word',
    meaning: { es: 'desordenado; a lo loco', en: 'messy; carelessly' },
    note: {
      es: 'Delante de un verbo es «a lo loco»: 别乱说 = no digas tonterías.',
      en: 'Before a verb it means "carelessly": 别乱说 = don\'t talk nonsense.',
    },
  },
  {
    id: 's-ni-de-fangjian-tai-luan-le',
    hanzi: '你的房间太乱了！',
    pinyin: 'nǐ de fáng jiān tài luàn le',
    kind: 'sentence',
    tokens: ['你', '的', '房间', '太', '乱', '了'],
    meaning: { es: '¡Qué desordenada tienes la habitación!', en: 'Your room is such a mess!' },
  },
  // ── 929 词 ──
  {
    id: 'ci-word',
    hanzi: '词',
    pinyin: 'cí',
    kind: 'word',
    meaning: { es: 'palabra', en: 'word' },
    note: {
      es: '字 es un carácter; 词 es una palabra, hecha de uno o varios: 中国 es un 词 de dos 字.',
      en: '字 is a character; 词 is a word, made of one or more: 中国 is one 词 of two 字.',
    },
  },
  {
    id: 's-zhege-ci-shi-shenme-yisi',
    hanzi: '这个词是什么意思？',
    pinyin: 'zhè ge cí shì shén me yì si',
    kind: 'sentence',
    tokens: ['这个', '词', '是', '什么', '意思'],
    meaning: { es: '¿Qué significa esta palabra?', en: 'What does this word mean?' },
  },
  // ── 931 超 ──
  {
    id: 'chao-super',
    hanzi: '超',
    pinyin: 'chāo',
    kind: 'word',
    meaning: { es: 'súper', en: 'super' },
    note: {
      es: 'Literalmente «pasar por encima». Hablando, es «súper»: 超好 = súper bien. 超市 = supermercado.',
      en: 'Literally "to go past". In casual speech it means "super": 超好 = super good. 超市 = supermarket.',
    },
  },
  {
    id: 's-zhege-chao-haochi',
    hanzi: '这个超好吃！',
    pinyin: 'zhè ge chāo hǎo chī',
    kind: 'sentence',
    tokens: ['这个', '超', '好吃'],
    meaning: { es: '¡Esto está buenísimo!', en: 'This is super tasty!' },
  },
  // ── 932 差不多 ──
  {
    id: 'chabuduo',
    hanzi: '差不多',
    pinyin: 'chà bu duō',
    kind: 'word',
    meaning: { es: 'casi, más o menos', en: 'almost, about' },
    note: {
      es: 'Literalmente «no falta mucho». Es toda una filosofía: 差不多就行 = así ya vale.',
      en: 'Literally "not much short". A whole philosophy: 差不多就行 = that\'ll do.',
    },
  },
  {
    id: 's-chabuduo-le',
    hanzi: '差不多了。',
    pinyin: 'chà bu duō le',
    kind: 'sentence',
    tokens: ['差不多', '了'],
    meaning: { es: 'Ya casi está.', en: 'Almost done.' },
  },
  // ── 933 支 ──
  {
    id: 'zhi-stick',
    hanzi: '支',
    pinyin: 'zhī',
    kind: 'word',
    meaning: { es: '(clasificador de bolis y equipos)', en: '(measure word for pens, teams)' },
    note: {
      es: 'Para cosas con forma de palo: 一支笔 = un boli. También para equipos: 一支球队. Las canciones se cuentan con 首: 一首歌.',
      en: 'For stick-shaped things: 一支笔 = a pen. Also for teams: 一支球队. Songs take 首: 一首歌.',
    },
  },
  {
    id: 's-zhe-zhi-bi-shi-shei-de',
    hanzi: '这支笔是谁的？',
    pinyin: 'zhè zhī bǐ shì shéi de',
    kind: 'sentence',
    tokens: ['这', '支', '笔', '是', '谁', '的'],
    meaning: { es: '¿De quién es este boli?', en: 'Whose pen is this?' },
  },
  // ── 934 老婆 ──
  {
    id: 'laopo',
    hanzi: '老婆',
    pinyin: 'lǎo po',
    kind: 'word',
    meaning: { es: 'mujer, esposa (coloquial)', en: 'wife (casual)' },
    note: {
      es: 'Coloquial y cariñoso, aunque literalmente sea «vieja». Ella le llama a él 老公. La palabra formal es 妻子.',
      en: 'Casual and affectionate, though literally "old woman". She calls him 老公. The formal word is 妻子.',
    },
  },
  {
    id: 's-wo-laopo-bu-rang-wo-hejiu',
    hanzi: '我老婆不让我喝酒。',
    pinyin: 'wǒ lǎo po bú ràng wǒ hē jiǔ',
    kind: 'sentence',
    tokens: ['我', '老婆', '不', '让', '我', '喝酒'],
    meaning: { es: 'Mi mujer no me deja beber.', en: "My wife won't let me drink." },
  },
  // ── 935 中心 ──
  {
    id: 'zhongxin',
    hanzi: '中心',
    pinyin: 'zhōng xīn',
    kind: 'word',
    meaning: { es: 'centro', en: 'center' },
    note: {
      es: '中 (medio) + 心 (corazón): el corazón de algo. 市中心 = el centro de la ciudad.',
      en: '中 (middle) + 心 (heart): the heart of something. 市中心 = downtown.',
    },
  },
  {
    id: 's-jiudian-jiu-zai-chengshi-zhongxin',
    hanzi: '酒店就在城市中心。',
    pinyin: 'jiǔ diàn jiù zài chéng shì zhōng xīn',
    kind: 'sentence',
    tokens: ['酒店', '就', '在', '城市', '中心'],
    meaning: { es: 'El hotel está en pleno centro.', en: 'The hotel is right in the city center.' },
  },
  // ── 936 可怕 ──
  {
    id: 'kepa',
    hanzi: '可怕',
    pinyin: 'kě pà',
    kind: 'word',
    meaning: { es: 'horrible, que da miedo', en: 'scary, awful' },
    note: {
      es: '可 (digno de) + 怕 (temer): «temible». El mismo molde que 可爱 y 可怜.',
      en: '可 (worthy of) + 怕 (fear): "fearsome". The same mould as 可爱 and 可怜.',
    },
  },
  {
    id: 's-tai-kepa-le',
    hanzi: '太可怕了！',
    pinyin: 'tài kě pà le',
    kind: 'sentence',
    tokens: ['太', '可怕', '了'],
    meaning: { es: '¡Qué horror!', en: 'How awful!' },
  },
  // ── 937 笔 ──
  {
    id: 'bi-pen',
    hanzi: '笔',
    pinyin: 'bǐ',
    kind: 'word',
    meaning: { es: 'boli, lápiz', en: 'pen, pencil' },
    note: {
      es: '⺮ (bambú) + 毛 (pelo): el pincel de siempre, una caña con pelo.',
      en: '⺮ (bamboo) + 毛 (hair): the classic brush, a bamboo stem with hair.',
    },
  },
  {
    id: 's-ni-you-bi-ma',
    hanzi: '你有笔吗？',
    pinyin: 'nǐ yǒu bǐ ma',
    kind: 'sentence',
    tokens: ['你', '有', '笔', '吗'],
    meaning: { es: '¿Tienes un boli?', en: 'Do you have a pen?' },
  },
  // ── 938 满 ──
  {
    id: 'man-full',
    hanzi: '满',
    pinyin: 'mǎn',
    kind: 'word',
    meaning: { es: 'lleno', en: 'full' },
    note: {
      es: 'Lleva 氵 (agua): lleno hasta el borde. 满意 = satisfecho.',
      en: 'It has 氵 (water): full to the brim. 满意 = satisfied.',
    },
  },
  {
    id: 's-bie-dao-le-man-le',
    hanzi: '别倒了，满了！',
    pinyin: 'bié dào le mǎn le',
    kind: 'sentence',
    tokens: ['别', '倒', '了', '满', '了'],
    meaning: { es: '¡Para, que ya está lleno!', en: "Stop pouring, it's full!" },
  },
  // ── 939 假 ──
  {
    id: 'jia-fake',
    hanzi: '假',
    pinyin: 'jiǎ',
    kind: 'word',
    meaning: { es: 'falso', en: 'fake, false' },
    note: {
      es: '假的 = de mentira. Leído jià significa «vacaciones»: 放假 = tener vacaciones.',
      en: '假的 = fake. Read jià it means "time off": 放假 = to be on vacation.',
    },
    say: '甲',
  },
  {
    id: 's-zhege-bao-shi-jia-de',
    hanzi: '这个包是假的。',
    pinyin: 'zhè ge bāo shì jiǎ de',
    kind: 'sentence',
    tokens: ['这个', '包', '是', '假', '的'],
    meaning: { es: 'Este bolso es falso.', en: 'This bag is fake.' },
  },
  // ── 940 明显 ──
  {
    id: 'mingxian',
    hanzi: '明显',
    pinyin: 'míng xiǎn',
    kind: 'word',
    meaning: { es: 'evidente', en: 'obvious' },
    note: {
      es: '明 (claro) + 显 (mostrarse). 很明显 = está clarísimo; es la forma hablada del escrito 显然.',
      en: '明 (clear) + 显 (show). 很明显 = it\'s obvious; the spoken partner of the written 显然.',
    },
  },
  {
    id: 's-hen-mingxian-ta-xihuan-ni',
    hanzi: '很明显，他喜欢你。',
    pinyin: 'hěn míng xiǎn tā xǐ huan nǐ',
    kind: 'sentence',
    tokens: ['很', '明显', '他', '喜欢', '你'],
    meaning: { es: 'Está clarísimo que le gustas.', en: "It's obvious he likes you." },
  },
  // ── 941 研究 ──
  {
    id: 'yanjiu',
    hanzi: '研究',
    pinyin: 'yán jiū',
    kind: 'word',
    meaning: { es: 'investigar; investigación', en: 'to research; research' },
    note: {
      es: '研 (moler) + 究 (llegar al fondo). Hablando también es «mirarse algo»: 我研究一下 = déjame que lo mire.',
      en: '研 (grind) + 究 (get to the bottom). Casually it means "look into": 我研究一下 = let me look into it.',
    },
  },
  {
    id: 's-ta-zai-daxue-zuo-yanjiu',
    hanzi: '他在大学做研究。',
    pinyin: 'tā zài dà xué zuò yán jiū',
    kind: 'sentence',
    tokens: ['他', '在', '大学', '做', '研究'],
    meaning: { es: 'Investiga en la universidad.', en: 'He does research at a university.' },
  },
  // ── 942 意识 ──
  {
    id: 'yishi-aware',
    hanzi: '意识',
    pinyin: 'yì shí',
    kind: 'word',
    meaning: { es: 'conciencia; ser consciente', en: 'consciousness; to be aware' },
    note: {
      es: 'Casi siempre va con 到: 意识到 = darse cuenta de algo.',
      en: 'It usually comes with 到: 意识到 = to realize something.',
    },
  },
  {
    id: 's-wo-mei-yishi-dao',
    hanzi: '我没意识到。',
    pinyin: 'wǒ méi yì shí dào',
    kind: 'sentence',
    tokens: ['我', '没', '意识', '到'],
    meaning: { es: 'No me había dado cuenta.', en: "I didn't realize." },
  },
  // ── 943 附近 ──
  {
    id: 'fujin',
    hanzi: '附近',
    pinyin: 'fù jìn',
    kind: 'word',
    meaning: { es: 'cerca, por aquí', en: 'nearby' },
    note: {
      es: '附 (pegado a) + 近 (cerca). 附近有…吗？ es la pregunta del viajero.',
      en: '附 (attached to) + 近 (near). 附近有…吗？ is the traveler\'s question.',
    },
  },
  {
    id: 's-fujin-you-yinhang-ma',
    hanzi: '附近有银行吗？',
    pinyin: 'fù jìn yǒu yín háng ma',
    kind: 'sentence',
    tokens: ['附近', '有', '银行', '吗'],
    meaning: { es: '¿Hay algún banco por aquí cerca?', en: 'Is there a bank nearby?' },
  },
  // ── 945 打扰 ──
  {
    id: 'darao',
    hanzi: '打扰',
    pinyin: 'dǎ rǎo',
    kind: 'word',
    meaning: { es: 'molestar', en: 'to disturb, bother' },
    note: {
      es: '打扰一下 = perdone, para interrumpir; 打扰了 = perdone la molestia.',
      en: '打扰一下 = excuse me, to interrupt; 打扰了 = sorry to bother you.',
    },
  },
  {
    id: 's-darao-yixia',
    hanzi: '打扰一下。',
    pinyin: 'dǎ rǎo yí xià',
    kind: 'sentence',
    tokens: ['打扰', '一下'],
    meaning: { es: 'Disculpe.', en: 'Excuse me.' },
  },
  // ── 946 好运 ──
  {
    id: 'haoyun',
    hanzi: '好运',
    pinyin: 'hǎo yùn',
    kind: 'word',
    meaning: { es: 'buena suerte', en: 'good luck' },
    note: {
      es: '好 (buena) + 运 (suerte), el mismo 运 de 幸运. Se desea con 祝.',
      en: '好 (good) + 运 (luck), the same 运 as in 幸运. You wish it with 祝.',
    },
  },
  {
    id: 's-zhu-ni-haoyun',
    hanzi: '祝你好运！',
    pinyin: 'zhù nǐ hǎo yùn',
    kind: 'sentence',
    tokens: ['祝', '你', '好运'],
    meaning: { es: '¡Mucha suerte!', en: 'Good luck!' },
  },
  // ── 948 面前 ──
  {
    id: 'mianqian',
    hanzi: '面前',
    pinyin: 'miàn qián',
    kind: 'word',
    meaning: { es: 'delante de (alguien)', en: 'in front of (someone)' },
    note: {
      es: '面 (cara) + 前 (delante): delante de tu cara. Para personas; para cosas se usa 前面.',
      en: '面 (face) + 前 (front): before your face. For people; for things use 前面.',
    },
  },
  {
    id: 's-bie-zai-haizi-mianqian-shuo-zhege',
    hanzi: '别在孩子面前说这个。',
    pinyin: 'bié zài hái zi miàn qián shuō zhè ge',
    kind: 'sentence',
    tokens: ['别', '在', '孩子', '面前', '说', '这个'],
    meaning: { es: 'No hables de eso delante de los niños.', en: "Don't talk about that in front of the kids." },
  },
  // ── 949 消失 ──
  {
    id: 'xiaoshi-vanish',
    hanzi: '消失',
    pinyin: 'xiāo shī',
    kind: 'word',
    meaning: { es: 'desaparecer', en: 'to disappear' },
    note: {
      es: '消 (deshacerse, como el hielo) + 失 (perder).',
      en: '消 (melt away) + 失 (lose).',
    },
  },
  {
    id: 's-ta-turan-xiaoshi-le',
    hanzi: '他突然消失了。',
    pinyin: 'tā tū rán xiāo shī le',
    kind: 'sentence',
    tokens: ['他', '突然', '消失', '了'],
    meaning: { es: 'De repente desapareció.', en: 'He suddenly disappeared.' },
  },
  // ── 950 妹妹 ──
  {
    id: 'meimei',
    hanzi: '妹妹',
    pinyin: 'mèi mei',
    kind: 'word',
    meaning: { es: 'hermana pequeña', en: 'younger sister' },
    note: {
      es: 'Lleva 女 (mujer) y 未 (aún no): piensa en la que aún no ha crecido. La mayor es 姐姐.',
      en: 'It has 女 (woman) and 未 (not yet): think of the one not yet grown up. The older one is 姐姐.',
    },
  },
  {
    id: 's-zhe-shi-wo-meimei',
    hanzi: '这是我妹妹。',
    pinyin: 'zhè shì wǒ mèi mei',
    kind: 'sentence',
    tokens: ['这', '是', '我', '妹妹'],
    meaning: { es: 'Esta es mi hermana pequeña.', en: 'This is my little sister.' },
  },
  // ── 952 位置 ──
  {
    id: 'weizhi',
    hanzi: '位置',
    pinyin: 'wèi zhì',
    kind: 'word',
    meaning: { es: 'ubicación, sitio', en: 'location, spot' },
    note: {
      es: '位 (puesto) + 置 (colocar). En WeChat, 发位置 = mandar la ubicación.',
      en: '位 (seat, post) + 置 (place). On WeChat, 发位置 = share your location.',
    },
  },
  {
    id: 's-ba-ni-de-weizhi-fa-gei-wo',
    hanzi: '把你的位置发给我。',
    pinyin: 'bǎ nǐ de wèi zhì fā gěi wǒ',
    kind: 'sentence',
    tokens: ['把', '你', '的', '位置', '发', '给', '我'],
    meaning: { es: 'Mándame tu ubicación.', en: 'Send me your location.' },
  },
  // ── 953 答应 ──
  {
    id: 'daying',
    hanzi: '答应',
    pinyin: 'dā ying',
    kind: 'word',
    meaning: { es: 'decir que sí (a lo que te piden)', en: 'to say yes (to a request)' },
    note: {
      es: '答 (responder) + 应 (corresponder): decir que sí a lo que te piden. 你答应过我 = me lo prometiste.',
      en: '答 (answer) + 应 (respond): to say yes to a request. 你答应过我 = you promised me.',
    },
  },
  {
    id: 's-hao-wo-daying-ni',
    hanzi: '好，我答应你。',
    pinyin: 'hǎo wǒ dā ying nǐ',
    kind: 'sentence',
    tokens: ['好', '我', '答应', '你'],
    meaning: { es: 'Vale, te lo prometo.', en: 'OK, I promise.' },
  },
  // ── 954 收 ──
  {
    id: 'shou-receive',
    hanzi: '收',
    pinyin: 'shōu',
    kind: 'word',
    meaning: { es: 'cobrar, aceptar; recoger', en: 'to take (payment), accept; to put away' },
    note: {
      es: '收到 = recibir; 收钱 = cobrar. Con cosas es recoger: 收好 = guardar bien.',
      en: '收到 = to receive; 收钱 = to take payment. With things it means put away: 收好 = keep safe.',
    },
  },
  {
    id: 's-zher-shou-meiyuan-ma',
    hanzi: '这儿收美元吗？',
    pinyin: 'zhè r shōu měi yuán ma',
    kind: 'sentence',
    tokens: ['这儿', '收', '美元', '吗'],
    meaning: { es: '¿Aquí aceptan dólares?', en: 'Do you take dollars here?' },
  },
  // ── 956 街 ──
  {
    id: 'jie-street',
    hanzi: '街',
    pinyin: 'jiē',
    kind: 'word',
    meaning: { es: 'calle', en: 'street' },
    note: {
      es: '大街 = la calle principal; 逛街 = ir de tiendas, literalmente «pasear por las calles».',
      en: '大街 = main street; 逛街 = to go shopping, literally "stroll the streets".',
    },
  },
  {
    id: 's-zhe-tiao-jie-jiao-shenme',
    hanzi: '这条街叫什么？',
    pinyin: 'zhè tiáo jiē jiào shén me',
    kind: 'sentence',
    tokens: ['这', '条', '街', '叫', '什么'],
    meaning: { es: '¿Cómo se llama esta calle?', en: "What's this street called?" },
  },
  // ── 957 电脑 ──
  {
    id: 'diannao',
    hanzi: '电脑',
    pinyin: 'diàn nǎo',
    kind: 'word',
    meaning: { es: 'ordenador', en: 'computer' },
    note: {
      es: '电 (electricidad) + 脑 (cerebro): un «cerebro eléctrico».',
      en: '电 (electricity) + 脑 (brain): an "electric brain".',
    },
  },
  {
    id: 's-wo-ba-bu-hui-yong-diannao',
    hanzi: '我爸不会用电脑。',
    pinyin: 'wǒ bà bú huì yòng diàn nǎo',
    kind: 'sentence',
    tokens: ['我', '爸', '不', '会', '用', '电脑'],
    meaning: { es: 'Mi padre no sabe usar el ordenador.', en: 'My dad can\'t use a computer.' },
  },
  // ── 958 区 ──
  {
    id: 'qu-district',
    hanzi: '区',
    pinyin: 'qū',
    kind: 'word',
    meaning: { es: 'barrio, distrito', en: 'district, area' },
    note: {
      es: 'Las grandes ciudades chinas se dividen en 区, como 朝阳区 en Pekín. 地区 = zona, región.',
      en: 'Big Chinese cities are divided into 区, like 朝阳区 in Beijing. 地区 = area, region.',
    },
  },
  {
    id: 's-ni-zhu-zai-nage-qu',
    hanzi: '你住在哪个区？',
    pinyin: 'nǐ zhù zài nǎ ge qū',
    kind: 'sentence',
    tokens: ['你', '住', '在', '哪个', '区'],
    meaning: { es: '¿En qué barrio vives?', en: 'Which district do you live in?' },
  },
  // ── 959 撞 ──
  {
    id: 'zhuang-hit',
    hanzi: '撞',
    pinyin: 'zhuàng',
    kind: 'word',
    meaning: { es: 'chocar, atropellar', en: 'to crash into, hit' },
    note: {
      es: 'Piensa en 扌 (mano) + 童 (niño): un crío corriendo que se lleva todo por delante. 撞车 = choque.',
      en: 'Think of 扌 (hand) + 童 (child): a kid running into everything. 撞车 = car crash.',
    },
  },
  {
    id: 's-ta-bei-che-zhuang-le',
    hanzi: '他被车撞了。',
    pinyin: 'tā bèi chē zhuàng le',
    kind: 'sentence',
    tokens: ['他', '被', '车', '撞', '了'],
    meaning: { es: 'Lo ha atropellado un coche.', en: 'He got hit by a car.' },
  },
  // ── 960 借 ──
  {
    id: 'jie-borrow',
    hanzi: '借',
    pinyin: 'jiè',
    kind: 'word',
    meaning: { es: 'prestar, pedir prestado', en: 'to lend, borrow' },
    note: {
      es: 'Un solo verbo para las dos direcciones: 借我 = préstame; 跟你借 = te lo pido prestado.',
      en: 'One verb for both directions: 借我 = lend me; 跟你借 = borrow from you.',
    },
  },
  {
    id: 's-jie-wo-yidian-qian',
    hanzi: '借我一点钱。',
    pinyin: 'jiè wǒ yì diǎn qián',
    kind: 'sentence',
    tokens: ['借', '我', '一点', '钱'],
    meaning: { es: 'Déjame un poco de dinero.', en: 'Lend me some money.' },
  },
  // ── 961 秒 ──
  {
    id: 'miao-second',
    hanzi: '秒',
    pinyin: 'miǎo',
    kind: 'word',
    meaning: { es: 'segundo (de tiempo)', en: 'second (of time)' },
    note: {
      es: '禾 (cereal) + 少: al principio era la arista de la espiga, lo más fino que hay. 分 = minuto, 秒 = segundo.',
      en: '禾 (grain) + 少: it first meant the tiny bristle on an ear of grain. 分 = minute, 秒 = second.',
    },
  },
  {
    id: 's-hai-you-shi-miao',
    hanzi: '还有十秒！',
    pinyin: 'hái yǒu shí miǎo',
    kind: 'sentence',
    tokens: ['还有', '十', '秒'],
    meaning: { es: '¡Quedan diez segundos!', en: 'Ten seconds left!' },
  },
  // ── 963 放下 ──
  {
    id: 'fangxia',
    hanzi: '放下',
    pinyin: 'fàng xià',
    kind: 'word',
    meaning: { es: 'soltar, posar', en: 'to put down, let go of' },
    note: {
      es: '放 (poner) + 下 (abajo). También en sentido figurado: 放下过去 = dejar atrás el pasado.',
      en: '放 (put) + 下 (down). Also figurative: 放下过去 = let go of the past.',
    },
  },
  {
    id: 's-ba-dongxi-fangxia-ba',
    hanzi: '把东西放下吧。',
    pinyin: 'bǎ dōng xi fàng xià ba',
    kind: 'sentence',
    tokens: ['把', '东西', '放下', '吧'],
    meaning: { es: 'Deja tus cosas por aquí.', en: 'Put your things down.' },
  },
  // ── 966 同时 ──
  {
    id: 'tongshi',
    hanzi: '同时',
    pinyin: 'tóng shí',
    kind: 'word',
    meaning: { es: 'a la vez', en: 'at the same time' },
    note: {
      es: '同 (igual) + 时 (tiempo): el mismo tiempo.',
      en: '同 (same) + 时 (time).',
    },
  },
  {
    id: 's-women-tongshi-dao-le',
    hanzi: '我们同时到了。',
    pinyin: 'wǒ men tóng shí dào le',
    kind: 'sentence',
    tokens: ['我们', '同时', '到', '了'],
    meaning: { es: 'Hemos llegado a la vez.', en: 'We arrived at the same time.' },
  },
  // ── 969 输 ──
  {
    id: 'shu-lose',
    hanzi: '输',
    pinyin: 'shū',
    kind: 'word',
    meaning: { es: 'perder (un juego)', en: 'to lose (a game)' },
    note: {
      es: 'Lo contrario de 赢 (ganar). También es «meter datos»: 输密码 = poner la contraseña.',
      en: 'The opposite of 赢 (win). It also means "enter data": 输密码 = type in the password.',
    },
  },
  {
    id: 's-women-shu-le',
    hanzi: '我们输了。',
    pinyin: 'wǒ men shū le',
    kind: 'sentence',
    tokens: ['我们', '输', '了'],
    meaning: { es: 'Hemos perdido.', en: 'We lost.' },
  },
  // ── 970 号码 ──
  {
    id: 'haoma',
    hanzi: '号码',
    pinyin: 'hào mǎ',
    kind: 'word',
    meaning: { es: 'número (de teléfono, etc.)', en: 'number (phone, etc.)' },
    note: {
      es: '号 (número) + 码 (cifra). 电话号码 = número de teléfono; 手机号 = número de móvil.',
      en: '号 (number) + 码 (code). 电话号码 = phone number; 手机号 = cell number.',
    },
  },
  {
    id: 's-wo-huan-haoma-le',
    hanzi: '我换号码了。',
    pinyin: 'wǒ huàn hào mǎ le',
    kind: 'sentence',
    tokens: ['我', '换', '号码', '了'],
    meaning: { es: 'He cambiado de número.', en: 'I\'ve changed my number.' },
  },
  // ── 971 日子 ──
  {
    id: 'rizi',
    hanzi: '日子',
    pinyin: 'rì zi',
    kind: 'word',
    meaning: { es: 'día (señalado); la vida diaria', en: 'day (special); daily life' },
    note: {
      es: '日 (día) + 子. 过日子 = ir viviendo; 好日子 = un gran día, o la buena vida.',
      en: '日 (day) + 子. 过日子 = to get on with life; 好日子 = a big day, or the good life.',
    },
  },
  {
    id: 's-rizi-guo-de-zhen-kuai',
    hanzi: '日子过得真快。',
    pinyin: 'rì zi guò de zhēn kuài',
    kind: 'sentence',
    tokens: ['日子', '过', '得', '真', '快'],
    meaning: { es: '¡Cómo pasa el tiempo!', en: 'Time flies.' },
  },
  // ── 972 座 ──
  {
    id: 'zuo-measure',
    hanzi: '座',
    pinyin: 'zuò',
    kind: 'word',
    meaning: { es: '(clasificador de montañas, edificios)', en: '(measure word for mountains, buildings)' },
    note: {
      es: '广 es un tejado: cuenta cosas grandes y quietas, 一座山, 一座城市. También es «asiento»: 座位.',
      en: '广 is a roof: it counts big, fixed things, 一座山, 一座城市. It also means "seat": 座位.',
    },
  },
  {
    id: 's-zhe-zuo-shan-hen-gao',
    hanzi: '这座山很高。',
    pinyin: 'zhè zuò shān hěn gāo',
    kind: 'sentence',
    tokens: ['这', '座', '山', '很', '高'],
    meaning: { es: 'Esta montaña es muy alta.', en: 'This mountain is very high.' },
  },
  // ── 973 比如 ──
  {
    id: 'biru',
    hanzi: '比如',
    pinyin: 'bǐ rú',
    kind: 'word',
    meaning: { es: 'por ejemplo', en: 'for example' },
    note: {
      es: '比 (comparar) + 如 (como). Hablando, casi siempre se dice 比如说.',
      en: '比 (compare) + 如 (like). In speech it is usually 比如说.',
    },
  },
  {
    id: 's-wo-xihuan-zhongguo-cai-biru-jiaozi',
    hanzi: '我喜欢中国菜，比如饺子。',
    pinyin: 'wǒ xǐ huan Zhōng guó cài bǐ rú jiǎo zi',
    kind: 'sentence',
    tokens: ['我', '喜欢', '中国', '菜', '比如', '饺子'],
    meaning: { es: 'Me gusta la comida china, por ejemplo los jiaozi.', en: 'I like Chinese food, dumplings for example.' },
  },
  // ── 974 哪个 ──
  {
    id: 'nage-which',
    hanzi: '哪个',
    pinyin: 'nǎ ge',
    kind: 'word',
    meaning: { es: '¿cuál?', en: 'which one?' },
    note: {
      es: '哪 + 个. Ojo al tono: 哪个 (nǎ) pregunta; 那个 (nà) señala, «ese».',
      en: '哪 + 个. Mind the tone: 哪个 (nǎ) asks; 那个 (nà) points, "that one".',
    },
  },
  {
    id: 's-ni-yao-nage',
    hanzi: '你要哪个？',
    pinyin: 'nǐ yào nǎ ge',
    kind: 'sentence',
    tokens: ['你', '要', '哪个'],
    meaning: { es: '¿Cuál quieres?', en: 'Which one do you want?' },
  },
  // ── 975 剩下 ──
  {
    id: 'shengxia',
    hanzi: '剩下',
    pinyin: 'shèng xià',
    kind: 'word',
    meaning: { es: 'quedar, sobrar', en: 'to be left over' },
    note: {
      es: '剩 = sobrar. 剩下的 = lo que queda; 剩菜 = las sobras.',
      en: '剩 = to be left. 剩下的 = what\'s left; 剩菜 = leftovers.',
    },
  },
  {
    id: 's-shengxia-de-gei-ni',
    hanzi: '剩下的给你。',
    pinyin: 'shèng xià de gěi nǐ',
    kind: 'sentence',
    tokens: ['剩下', '的', '给', '你'],
    meaning: { es: 'Lo que queda es para ti.', en: 'You can have the rest.' },
  },
  // ── 976 严重 ──
  {
    id: 'yanzhong',
    hanzi: '严重',
    pinyin: 'yán zhòng',
    kind: 'word',
    meaning: { es: 'grave', en: 'serious (bad)' },
    note: {
      es: '严 (severo) + 重 (pesado; aquí zhòng). Para problemas y enfermedades, no para personas. «Lo digo en serio» es 我是认真的.',
      en: '严 (severe) + 重 (heavy; zhòng here). For problems and illnesses, not people. "I\'m serious" is 我是认真的.',
    },
  },
  {
    id: 's-yanzhong-ma',
    hanzi: '严重吗？',
    pinyin: 'yán zhòng ma',
    kind: 'sentence',
    tokens: ['严重', '吗'],
    meaning: { es: '¿Es grave?', en: 'Is it serious?' },
  },
  // ── 978 享受 ──
  {
    id: 'xiangshou',
    hanzi: '享受',
    pinyin: 'xiǎng shòu',
    kind: 'word',
    meaning: { es: 'disfrutar', en: 'to enjoy' },
    note: {
      es: '享 (gozar) + 受 (recibir): recibir algo con gusto. Para decir «¡disfrútalo!»: 好好享受！',
      en: '享 (enjoy) + 受 (receive): to take something in with pleasure. To say "enjoy!": 好好享受！',
    },
  },
  {
    id: 's-wo-zai-xiangshou-shenghuo',
    hanzi: '我在享受生活。',
    pinyin: 'wǒ zài xiǎng shòu shēng huó',
    kind: 'sentence',
    tokens: ['我', '在', '享受', '生活'],
    meaning: { es: 'Estoy disfrutando de la vida.', en: "I'm enjoying life." },
  },
  // ── 980 恭喜 ──
  {
    id: 'gongxi',
    hanzi: '恭喜',
    pinyin: 'gōng xǐ',
    kind: 'word',
    meaning: { es: '¡enhorabuena!', en: 'congratulations!' },
    note: {
      es: 'En Año Nuevo se dice 恭喜发财: «¡que te hagas rico!».',
      en: 'At New Year people say 恭喜发财: "may you prosper!"',
    },
  },
  {
    id: 's-gongxi-ni',
    hanzi: '恭喜你！',
    pinyin: 'gōng xǐ nǐ',
    kind: 'sentence',
    tokens: ['恭喜', '你'],
    meaning: { es: '¡Enhorabuena!', en: 'Congratulations!' },
  },
  // ── 983 影响 ──
  {
    id: 'yingxiang',
    hanzi: '影响',
    pinyin: 'yǐng xiǎng',
    kind: 'word',
    meaning: { es: 'afectar, influir', en: 'to affect, influence' },
    note: {
      es: '影 (sombra) + 响 (sonido): literalmente «sombra y eco», lo que algo deja tras de sí.',
      en: '影 (shadow) + 响 (sound): literally "shadow and echo", what something leaves behind.',
    },
  },
  {
    id: 's-bie-yingxiang-bieren',
    hanzi: '别影响别人。',
    pinyin: 'bié yǐng xiǎng bié ren',
    kind: 'sentence',
    tokens: ['别', '影响', '别人'],
    meaning: { es: 'No molestes a los demás.', en: "Don't disturb other people." },
  },
  // ── 984 利用 ──
  {
    id: 'liyong',
    hanzi: '利用',
    pinyin: 'lì yòng',
    kind: 'word',
    meaning: { es: 'aprovechar; aprovecharse de', en: 'to make use of; take advantage of' },
    note: {
      es: '利 (provecho) + 用 (usar). Con personas suena mal: 他在利用你 = te está utilizando.',
      en: '利 (benefit) + 用 (use). With people it sounds bad: 他在利用你 = he\'s using you.',
    },
  },
  {
    id: 's-haohao-liyong-shijian',
    hanzi: '好好利用时间。',
    pinyin: 'hǎo hǎo lì yòng shí jiān',
    kind: 'sentence',
    tokens: ['好好', '利用', '时间'],
    meaning: { es: 'Aprovecha bien el tiempo.', en: 'Make good use of your time.' },
  },
  // ── 985 恨 ──
  {
    id: 'hen-hate',
    hanzi: '恨',
    pinyin: 'hèn',
    kind: 'word',
    meaning: { es: 'odiar', en: 'to hate' },
    note: {
      es: 'A la izquierda, 忄 (corazón). Es odio de verdad; para «no soportar» se dice 讨厌.',
      en: 'On the left, 忄 (heart). Real hatred; for "can\'t stand" say 讨厌.',
    },
  },
  {
    id: 's-wo-bu-hen-ni',
    hanzi: '我不恨你。',
    pinyin: 'wǒ bú hèn nǐ',
    kind: 'sentence',
    tokens: ['我', '不', '恨', '你'],
    meaning: { es: 'No te odio.', en: "I don't hate you." },
  },
  // ── 987 脱 ──
  {
    id: 'tuo-take-off',
    hanzi: '脱',
    pinyin: 'tuō',
    kind: 'word',
    meaning: { es: 'quitarse (la ropa)', en: 'to take off (clothes)' },
    note: {
      es: 'Lleva 月, que aquí es la carne, el cuerpo. Lo contrario de 穿 (ponerse).',
      en: 'It has 月, which here means flesh, the body. The opposite of 穿 (put on).',
    },
  },
  {
    id: 's-qing-tuo-xie',
    hanzi: '请脱鞋。',
    pinyin: 'qǐng tuō xié',
    kind: 'sentence',
    tokens: ['请', '脱', '鞋'],
    meaning: { es: 'Descálzate, por favor.', en: 'Please take your shoes off.' },
  },
  // ── 988 陪 ──
  {
    id: 'pei-accompany',
    hanzi: '陪',
    pinyin: 'péi',
    kind: 'word',
    meaning: { es: 'acompañar', en: 'to keep company, go with' },
    note: {
      es: 'Estar con alguien para que no esté solo: 陪我一会儿 = quédate un rato conmigo.',
      en: 'Being with someone so they are not alone: 陪我一会儿 = stay with me for a bit.',
    },
  },
  {
    id: 's-wo-pei-ni-qu',
    hanzi: '我陪你去。',
    pinyin: 'wǒ péi nǐ qù',
    kind: 'sentence',
    tokens: ['我', '陪', '你', '去'],
    meaning: { es: 'Te acompaño.', en: "I'll go with you." },
  },
  // ── 990 认真 ──
  {
    id: 'renzhen',
    hanzi: '认真',
    pinyin: 'rèn zhēn',
    kind: 'word',
    meaning: { es: 'en serio; aplicado', en: 'serious, earnest' },
    note: {
      es: '认 (tomar por) + 真 (verdad): tomarse algo por verdadero. 认真点！ = ¡tómatelo en serio!',
      en: '认 (take as) + 真 (true): to take something as real. 认真点！ = take it seriously!',
    },
  },
  {
    id: 's-wo-shi-renzhen-de',
    hanzi: '我是认真的。',
    pinyin: 'wǒ shì rèn zhēn de',
    kind: 'sentence',
    tokens: ['我', '是', '认真', '的'],
    meaning: { es: 'Lo digo en serio.', en: "I'm serious." },
  },
  // ── 993 训练 ──
  {
    id: 'xunlian',
    hanzi: '训练',
    pinyin: 'xùn liàn',
    kind: 'word',
    meaning: { es: 'entrenar; entrenamiento', en: 'to train; training' },
    note: {
      es: '训 (instruir, con 讠 de palabra) + 练 (practicar, como en 练习).',
      en: '训 (instruct, with the 讠 of speech) + 练 (practice, as in 练习).',
    },
  },
  {
    id: 's-wo-jintian-yao-qu-xunlian',
    hanzi: '我今天要去训练。',
    pinyin: 'wǒ jīn tiān yào qù xùn liàn',
    kind: 'sentence',
    tokens: ['我', '今天', '要', '去', '训练'],
    meaning: { es: 'Hoy tengo entreno.', en: "I've got training today." },
  },
  // ── 994 米 ──
  {
    id: 'mi-meter',
    hanzi: '米',
    pinyin: 'mǐ',
    kind: 'word',
    meaning: { es: 'metro; arroz (crudo)', en: 'meter; rice (uncooked)' },
    note: {
      es: 'El grano de arroz; ya cocido es 米饭. Y también la medida: 一百米 = cien metros.',
      en: 'Rice grain; once cooked it is 米饭. Also the length: 一百米 = a hundred meters.',
    },
  },
  {
    id: 's-ta-yi-mi-jiu',
    hanzi: '他一米九。',
    pinyin: 'tā yì mǐ jiǔ',
    kind: 'sentence',
    tokens: ['他', '一', '米', '九'],
    meaning: { es: 'Mide uno noventa.', en: "He's 1.9 meters tall." },
  },
  // ── 995 值得 ──
  {
    id: 'zhide',
    hanzi: '值得',
    pinyin: 'zhí de',
    kind: 'word',
    meaning: { es: 'merecer la pena', en: 'to be worth it' },
    note: {
      es: '值 = valer. 不值得 = no merece la pena.',
      en: '值 = to be worth. 不值得 = not worth it.',
    },
  },
  {
    id: 's-wo-juede-hen-zhide',
    hanzi: '我觉得很值得。',
    pinyin: 'wǒ jué de hěn zhí de',
    kind: 'sentence',
    tokens: ['我', '觉得', '很', '值得'],
    meaning: { es: 'Creo que merece la pena.', en: "I think it's worth it." },
  },
  // ── 998 有意思 ──
  {
    id: 'youyisi',
    hanzi: '有意思',
    pinyin: 'yǒu yì si',
    kind: 'word',
    meaning: { es: 'interesante', en: 'interesting' },
    note: {
      es: '有 (tener) + 意思 (sentido): algo que «tiene miga». Lo contrario: 没意思 = un rollo.',
      en: '有 (have) + 意思 (meaning): something with substance. The opposite, 没意思, means boring.',
    },
  },
  {
    id: 's-zhe-ben-shu-hen-youyisi',
    hanzi: '这本书很有意思。',
    pinyin: 'zhè běn shū hěn yǒu yì si',
    kind: 'sentence',
    tokens: ['这', '本', '书', '很', '有意思'],
    meaning: { es: 'Este libro es muy interesante.', en: 'This book is really interesting.' },
  },
  // ── 999 热 ──
  {
    id: 're-hot',
    hanzi: '热',
    pinyin: 'rè',
    kind: 'word',
    meaning: { es: 'calor; caliente', en: 'hot' },
    note: {
      es: 'Abajo, 灬 (fuego). 热水 = agua caliente. Lo contrario es 冷.',
      en: 'Underneath, 灬 (fire). 热水 = hot water. The opposite is 冷.',
    },
  },
  {
    id: 's-jintian-hao-re',
    hanzi: '今天好热！',
    pinyin: 'jīn tiān hǎo rè',
    kind: 'sentence',
    tokens: ['今天', '好', '热'],
    meaning: { es: '¡Qué calor hace hoy!', en: "It's so hot today!" },
  },
];

export const essentials: Essential[] = [
  { word: 'renheren', example: 's-bie-gaosu-renheren' }, // 851 任何人 · 别告诉任何人。
  { word: 'piao-ticket', example: 's-wo-mai-le-liang-zhang-piao' }, // 852 票 · 我买了两张票。
  { word: 'sahuang', example: 's-ni-zai-sahuang' }, // 853 撒谎 · 你在撒谎！
  { word: 'tongku', example: 's-fenshou-hen-tongku' }, // 855 痛苦 · 分手很痛苦。
  { word: 'quanbu', example: 's-zhexie-quanbu-gei-ni' }, // 856 全部 · 这些全部给你。
  { word: 'shouji', example: 's-wo-de-shouji-mei-dian-le' }, // 857 手机 · 我的手机没电了。
  { word: 'wangji', example: 's-wo-wangji-dai-yaoshi-le' }, // 858 忘记 · 我忘记带钥匙了。
  { word: 'cunzai', example: 's-gui-zhende-cunzai-ma' }, // 859 存在 · 鬼真的存在吗？
  { word: 'shouxian', example: 's-shouxian-xiexie-dajia' }, // 860 首先 · 首先，谢谢大家。
  { word: 'zu-group', example: 's-ni-zai-nage-zu' }, // 861 组 · 你在哪个组？
  { word: 'zhao-as', example: 's-zhao-wo-shuo-de-zuo' }, // 862 照 · 照我说的做。
  { word: 'jiao-hand-over', example: 's-wo-xiang-jiao-ge-zhongguo-pengyou' }, // 863 交 · 我想交个中国朋友。
  { word: 'n10', example: 's-wo-erzi-shi-sui-le' }, // 865 十 · 我儿子十岁了。
  { word: 'tai-machine', example: 's-wo-mai-le-yi-tai-xin-diannao' }, // 866 台 · 我买了一台新电脑。
  { word: 'ban-move', example: 's-bang-wo-ban-yixia' }, // 867 搬 · 帮我搬一下。
  { word: 'geren', example: 's-zhe-shi-wo-geren-de-shi' }, // 868 个人 · 这是我个人的事。
  { word: 'daibiao', example: 's-zhe-daibiao-shenme' }, // 869 代表 · 这代表什么？
  { word: 'jianchi', example: 's-zai-jianchi-yixia' }, // 870 坚持 · 再坚持一下！
  { word: 'yiyi', example: 's-zhe-you-shenme-yiyi' }, // 871 意义 · 这有什么意义？
  { word: 'lou-floor', example: 's-ni-zhu-ji-lou' }, // 872 楼 · 你住几楼？
  { word: 'chengren', example: 's-ta-bu-chengren' }, // 873 承认 · 他不承认。
  { word: 'fashi', example: 's-wo-fashi' }, // 874 发誓 · 我发誓！
  { word: 'liyou', example: 's-zhe-bu-shi-liyou' }, // 875 理由 · 这不是理由。
  { word: 'zhengfu', example: 's-ta-zai-zhengfu-gongzuo' }, // 878 政府 · 他在政府工作。
  { word: 'zheci', example: 's-zheci-wo-qing-ni' }, // 879 这次 · 这次我请你。
  { word: 'shengyi', example: 's-zuijin-shengyi-zenmeyang' }, // 880 生意 · 最近生意怎么样？
  { word: 'yan-eye', example: 's-rang-wo-kan-yi-yan' }, // 881 眼 · 让我看一眼。
  { word: 'huo', example: 's-ni-you-huo-ma' }, // 882 火 · 你有火吗？
  { word: 'yudao', example: 's-yudao-wenti-jiu-wen-wo' }, // 883 遇到 · 遇到问题就问我。
  { word: 'mao-cat', example: 's-ni-xihuan-mao-ma' }, // 884 猫 · 你喜欢猫吗？
  { word: 'jishi', example: 's-jishi-hen-gui-wo-ye-yao-mai' }, // 885 即使 · 即使很贵，我也要买。
  { word: 'jizhu', example: 's-jizhu-wo-de-hua' }, // 886 记住 · 记住我的话。
  { word: 'daochu', example: 's-wo-daochu-zhao-ni' }, // 887 到处 · 我到处找你！
  { word: 'xingyun', example: 's-ni-zhen-xingyun' }, // 888 幸运 · 你真幸运！
  { word: 'ka-card', example: 's-neng-yong-ka-ma' }, // 889 卡 · 能用卡吗？
  { word: 'xi-wash', example: 's-wo-zai-xi-yifu' }, // 890 洗 · 我在洗衣服。
  { word: 'nashi', example: 's-nashi-wo-hai-xiao' }, // 891 那时 · 那时我还小。
  { word: 'ganshenme', example: 's-ni-zai-ganshenme' }, // 892 干什么 · 你在干什么？
  { word: 'shir', example: 's-zhe-shir-bu-guai-ni' }, // 893 事儿 · 这事儿不怪你。
  { word: 'hun-get-by', example: 's-ni-zuijin-hun-de-zenmeyang' }, // 894 混 · 你最近混得怎么样？
  { word: 'gua-hang', example: 's-wo-xian-gua-le' }, // 896 挂 · 我先挂了。
  { word: 'tiaowu', example: 's-ni-hui-tiaowu-ma' }, // 897 跳舞 · 你会跳舞吗？
  { word: 'xinren', example: 's-wo-xinren-ni' }, // 899 信任 · 我信任你。
  { word: 'xinwen', example: 's-ni-kan-xinwen-le-ma' }, // 900 新闻 · 你看新闻了吗？
  { word: 'weilai', example: 's-bie-danxin-weilai' }, // 901 未来 · 别担心未来。
  { word: 'daoqian', example: 's-ni-yinggai-gen-ta-daoqian' }, // 902 道歉 · 你应该跟她道歉。
  { word: 'kelian', example: 's-zhe-zhi-gou-zhen-kelian' }, // 903 可怜 · 这只狗真可怜。
  { word: 'shizai', example: 's-wo-shizai-tai-lei-le' }, // 904 实在 · 我实在太累了。
  { word: 'pian-fool', example: 's-ni-pian-wo' }, // 905 骗 · 你骗我！
  { word: 'jiaru', example: 's-huanying-jiaru' }, // 906 加入 · 欢迎加入！
  { word: 'bingren', example: 's-bingren-xuyao-xiuxi' }, // 907 病人 · 病人需要休息。
  { word: 'gen-root', example: 's-ta-yi-gen-toufa-dou-meiyou' }, // 909 根 · 他一根头发都没有。
  { word: 'xia-scare', example: 's-ni-xia-si-wo-le' }, // 910 吓 · 你吓死我了！
  { word: 'zhiliao', example: 's-ta-xuyao-zhiliao' }, // 911 治疗 · 他需要治疗。
  { word: 'yuanliang', example: 's-wo-yuanliang-ni-le' }, // 912 原谅 · 我原谅你了。
  { word: 'bijiao', example: 's-zhege-bijiao-gui' }, // 914 比较 · 这个比较贵。
  { word: 'shuang-pair', example: 's-wo-xiang-mai-yi-shuang-xie' }, // 916 双 · 我想买一双鞋。
  { word: 'hunli', example: 's-ni-hui-lai-wo-de-hunli-ma' }, // 917 婚礼 · 你会来我的婚礼吗？
  { word: 'didi', example: 's-wo-didi-bi-wo-gao' }, // 918 弟弟 · 我弟弟比我高。
  { word: 'zuzhi', example: 's-zheci-juhui-shi-shei-zuzhi-de' }, // 919 组织 · 这次聚会是谁组织的？
  { word: 'xiangxiang-think', example: 's-rang-wo-xiangxiang' }, // 920 想想 · 让我想想。
  { word: 'jianmian', example: 's-women-zai-nar-jianmian' }, // 921 见面 · 我们在哪儿见面？
  { word: 'jingchang', example: 's-wo-jingchang-lai-zher' }, // 922 经常 · 我经常来这儿。
  { word: 'chengshi', example: 's-wo-hen-xihuan-zhege-chengshi' }, // 923 城市 · 我很喜欢这个城市。
  { word: 'laoban', example: 's-laoban-maidan' }, // 924 老板 · 老板，买单！
  { word: 'hezuo', example: 's-hezuo-yukuai' }, // 925 合作 · 合作愉快！
  { word: 'laidao', example: 's-huanying-laidao-wo-jia' }, // 926 来到 · 欢迎来到我家！
  { word: 'yihuir', example: 's-wo-yihuir-jiu-lai' }, // 927 一会儿 · 我一会儿就来。
  { word: 'luan', example: 's-ni-de-fangjian-tai-luan-le' }, // 928 乱 · 你的房间太乱了！
  { word: 'ci-word', example: 's-zhege-ci-shi-shenme-yisi' }, // 929 词 · 这个词是什么意思？
  { word: 'chao-super', example: 's-zhege-chao-haochi' }, // 931 超 · 这个超好吃！
  { word: 'chabuduo', example: 's-chabuduo-le' }, // 932 差不多 · 差不多了。
  { word: 'zhi-stick', example: 's-zhe-zhi-bi-shi-shei-de' }, // 933 支 · 这支笔是谁的？
  { word: 'laopo', example: 's-wo-laopo-bu-rang-wo-hejiu' }, // 934 老婆 · 我老婆不让我喝酒。
  { word: 'zhongxin', example: 's-jiudian-jiu-zai-chengshi-zhongxin' }, // 935 中心 · 酒店就在城市中心。
  { word: 'kepa', example: 's-tai-kepa-le' }, // 936 可怕 · 太可怕了！
  { word: 'bi-pen', example: 's-ni-you-bi-ma' }, // 937 笔 · 你有笔吗？
  { word: 'man-full', example: 's-bie-dao-le-man-le' }, // 938 满 · 别倒了，满了！
  { word: 'jia-fake', example: 's-zhege-bao-shi-jia-de' }, // 939 假 · 这个包是假的。
  { word: 'mingxian', example: 's-hen-mingxian-ta-xihuan-ni' }, // 940 明显 · 很明显，他喜欢你。
  { word: 'yanjiu', example: 's-ta-zai-daxue-zuo-yanjiu' }, // 941 研究 · 他在大学做研究。
  { word: 'yishi-aware', example: 's-wo-mei-yishi-dao' }, // 942 意识 · 我没意识到。
  { word: 'fujin', example: 's-fujin-you-yinhang-ma' }, // 943 附近 · 附近有银行吗？
  { word: 'darao', example: 's-darao-yixia' }, // 945 打扰 · 打扰一下。
  { word: 'haoyun', example: 's-zhu-ni-haoyun' }, // 946 好运 · 祝你好运！
  { word: 'mianqian', example: 's-bie-zai-haizi-mianqian-shuo-zhege' }, // 948 面前 · 别在孩子面前说这个。
  { word: 'xiaoshi-vanish', example: 's-ta-turan-xiaoshi-le' }, // 949 消失 · 他突然消失了。
  { word: 'meimei', example: 's-zhe-shi-wo-meimei' }, // 950 妹妹 · 这是我妹妹。
  { word: 'weizhi', example: 's-ba-ni-de-weizhi-fa-gei-wo' }, // 952 位置 · 把你的位置发给我。
  { word: 'daying', example: 's-hao-wo-daying-ni' }, // 953 答应 · 好，我答应你。
  { word: 'shou-receive', example: 's-zher-shou-meiyuan-ma' }, // 954 收 · 这儿收美元吗？
  { word: 'jie-street', example: 's-zhe-tiao-jie-jiao-shenme' }, // 956 街 · 这条街叫什么？
  { word: 'diannao', example: 's-wo-ba-bu-hui-yong-diannao' }, // 957 电脑 · 我爸不会用电脑。
  { word: 'qu-district', example: 's-ni-zhu-zai-nage-qu' }, // 958 区 · 你住在哪个区？
  { word: 'zhuang-hit', example: 's-ta-bei-che-zhuang-le' }, // 959 撞 · 他被车撞了。
  { word: 'jie-borrow', example: 's-jie-wo-yidian-qian' }, // 960 借 · 借我一点钱。
  { word: 'miao-second', example: 's-hai-you-shi-miao' }, // 961 秒 · 还有十秒！
  { word: 'fangxia', example: 's-ba-dongxi-fangxia-ba' }, // 963 放下 · 把东西放下吧。
  { word: 'tongshi', example: 's-women-tongshi-dao-le' }, // 966 同时 · 我们同时到了。
  { word: 'shu-lose', example: 's-women-shu-le' }, // 969 输 · 我们输了。
  { word: 'haoma', example: 's-wo-huan-haoma-le' }, // 970 号码 · 我换号码了。
  { word: 'rizi', example: 's-rizi-guo-de-zhen-kuai' }, // 971 日子 · 日子过得真快。
  { word: 'zuo-measure', example: 's-zhe-zuo-shan-hen-gao' }, // 972 座 · 这座山很高。
  { word: 'biru', example: 's-wo-xihuan-zhongguo-cai-biru-jiaozi' }, // 973 比如 · 我喜欢中国菜，比如饺子。
  { word: 'nage-which', example: 's-ni-yao-nage' }, // 974 哪个 · 你要哪个？
  { word: 'shengxia', example: 's-shengxia-de-gei-ni' }, // 975 剩下 · 剩下的给你。
  { word: 'yanzhong', example: 's-yanzhong-ma' }, // 976 严重 · 严重吗？
  { word: 'xiangshou', example: 's-wo-zai-xiangshou-shenghuo' }, // 978 享受 · 我在享受生活。
  { word: 'gongxi', example: 's-gongxi-ni' }, // 980 恭喜 · 恭喜你！
  { word: 'yingxiang', example: 's-bie-yingxiang-bieren' }, // 983 影响 · 别影响别人。
  { word: 'liyong', example: 's-haohao-liyong-shijian' }, // 984 利用 · 好好利用时间。
  { word: 'hen-hate', example: 's-wo-bu-hen-ni' }, // 985 恨 · 我不恨你。
  { word: 'tuo-take-off', example: 's-qing-tuo-xie' }, // 987 脱 · 请脱鞋。
  { word: 'pei-accompany', example: 's-wo-pei-ni-qu' }, // 988 陪 · 我陪你去。
  { word: 'renzhen', example: 's-wo-shi-renzhen-de' }, // 990 认真 · 我是认真的。
  { word: 'xunlian', example: 's-wo-jintian-yao-qu-xunlian' }, // 993 训练 · 我今天要去训练。
  { word: 'mi-meter', example: 's-ta-yi-mi-jiu' }, // 994 米 · 他一米九。
  { word: 'zhide', example: 's-wo-juede-hen-zhide' }, // 995 值得 · 我觉得很值得。
  { word: 'youyisi', example: 's-zhe-ben-shu-hen-youyisi' }, // 998 有意思 · 这本书很有意思。
  { word: 're-hot', example: 's-jintian-hao-re' }, // 999 热 · 今天好热！
];
