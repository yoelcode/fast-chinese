import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 101–250: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-014-essentials-word-list.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── 101 需要 ─────────────────────────────────────────────
  {
    id: 'xuyao',
    hanzi: '需要',
    pinyin: 'xū yào',
    kind: 'word',
    meaning: { es: 'necesitar', en: 'to need' },
    note: {
      es: 'Más fuerte que 要: no es que lo quieras, es que te hace falta.',
      en: "Stronger than 要 (want): it's not a wish, it's a need.",
    },
  },
  {
    id: 's-ni-xuyao-bangmang-ma',
    hanzi: '你需要帮忙吗？',
    pinyin: 'nǐ xū yào bāng máng ma',
    kind: 'sentence',
    tokens: ['你', '需要', '帮忙', '吗'],
    meaning: { es: '¿Necesitas ayuda?', en: 'Do you need help?' },
  },
  // ── 102 是的 ─────────────────────────────────────────────
  {
    id: 'shide',
    hanzi: '是的',
    pinyin: 'shì de',
    kind: 'word',
    meaning: { es: 'sí, eso es', en: "yes, that's right" },
    note: {
      es: 'El «sí» de confirmar. El chino no tiene un «sí» para todo: repite el verbo o dice 是的 o 对.',
      en: 'A "yes" that confirms. Chinese has no all-purpose "yes": you repeat the verb, or say 是的 or 对.',
    },
  },
  {
    id: 's-shide-wo-zhidao',
    hanzi: '是的，我知道。',
    pinyin: 'shì de wǒ zhī dao',
    kind: 'sentence',
    tokens: ['是的', '我', '知道'],
    meaning: { es: 'Sí, ya lo sé.', en: 'Yes, I know.' },
  },
  // ── 103 死 ───────────────────────────────────────────────
  {
    id: 'si-die',
    hanzi: '死',
    pinyin: 'sǐ',
    kind: 'word',
    meaning: { es: 'morir; muerto', en: 'to die; dead' },
    note: {
      es: 'Detrás de un adjetivo exagera, como en español: 饿死了 = «me muero de hambre», 累死了 = «estoy muerto».',
      en: "After an adjective it exaggerates: 饿死了 = \"I'm starving\", 累死了 = \"I'm dead tired\".",
    },
  },
  {
    id: 's-wo-e-si-le',
    hanzi: '我饿死了！',
    pinyin: 'wǒ è sǐ le',
    kind: 'sentence',
    tokens: ['我', '饿', '死', '了'],
    meaning: { es: '¡Me muero de hambre!', en: "I'm starving!" },
  },
  // ── 104 次 ───────────────────────────────────────────────
  {
    id: 'ci-times',
    hanzi: '次',
    pinyin: 'cì',
    kind: 'word',
    meaning: { es: 'vez', en: 'time (occurrence)' },
    note: {
      es: 'Cuenta veces: 一次 = una vez, 两次 = dos veces. La c china suena «ts», como en «tsunami».',
      en: 'Counts occurrences: 一次 = once, 两次 = twice. Pinyin c sounds like the "ts" in "cats".',
    },
  },
  {
    id: 's-qing-zai-shuo-yi-ci',
    hanzi: '请再说一次。',
    pinyin: 'qǐng zài shuō yí cì',
    kind: 'sentence',
    tokens: ['请', '再', '说', '一', '次'],
    meaning: { es: '¿Me lo repites, por favor?', en: 'Could you say that again, please?' },
  },
  // ── 105 出 ───────────────────────────────────────────────
  {
    id: 'chu-out',
    hanzi: '出',
    pinyin: 'chū',
    kind: 'word',
    meaning: { es: 'salir', en: 'to go out, come out' },
    note: {
      es: 'Con 去 o 来 detrás marca la dirección: 出去 = salir (alejándote), 出来 = salir (hacia aquí). Detrás de otro verbo es «hacia fuera»: 拿出来 = sacar.',
      en: 'With 去 or 来 after it, it shows direction: 出去 = go out (away), 出来 = come out (toward me). After another verb it means "out": 拿出来 = take out.',
    },
  },
  {
    id: 's-chu-shenme-shi-le',
    hanzi: '出什么事了？',
    pinyin: 'chū shén me shì le',
    kind: 'sentence',
    tokens: ['出', '什么', '事', '了'],
    meaning: { es: '¿Ha pasado algo?', en: "What's wrong?" },
  },
  // ── 106 那么 ─────────────────────────────────────────────
  {
    id: 'name-so',
    hanzi: '那么',
    pinyin: 'nà me',
    kind: 'word',
    meaning: { es: 'tan, así de; entonces', en: 'so, that (much); then' },
    note: {
      es: '那 (eso) + 么: «así de». Al principio de la frase es «entonces…».',
      en: '那 (that) + 么: "that much". At the start of a sentence: "well then…".',
    },
  },
  {
    id: 's-mei-name-gui',
    hanzi: '没那么贵。',
    pinyin: 'méi nà me guì',
    kind: 'sentence',
    tokens: ['没', '那么', '贵'],
    meaning: { es: 'No es tan caro.', en: "It's not that expensive." },
  },
  // ── 107 干 ───────────────────────────────────────────────
  {
    id: 'gan-do',
    hanzi: '干',
    pinyin: 'gàn',
    kind: 'word',
    meaning: { es: 'hacer (coloquial)', en: 'to do (casual)' },
    note: {
      es: 'Hacer, en plan coloquial: 干活 = currar. Ojo: con primer tono, gān, significa «seco».',
      en: 'A casual "to do": 干活 = get to work. Careful: in the first tone, gān, it means "dry".',
    },
    say: '赣',
  },
  {
    id: 's-gan-de-hao',
    hanzi: '干得好！',
    pinyin: 'gàn de hǎo',
    kind: 'sentence',
    tokens: ['干', '得', '好'],
    meaning: { es: '¡Bien hecho!', en: 'Well done!' },
  },
  // ── 108 那个 (course word) ───────────────────────────────
  {
    id: 's-wo-yao-nage',
    hanzi: '我要那个。',
    pinyin: 'wǒ yào nà ge',
    kind: 'sentence',
    tokens: ['我', '要', '那个'],
    meaning: { es: 'Quiero ese.', en: 'I want that one.' },
  },
  // ── 111 话 ───────────────────────────────────────────────
  {
    id: 'hua-words',
    hanzi: '话',
    pinyin: 'huà',
    kind: 'word',
    meaning: { es: 'palabras, lo que se dice', en: 'words, what is said' },
    note: {
      es: 'Piensa en 讠 (habla) + 舌 (lengua): lo que sale de la lengua. 说话 = hablar, 电话 = teléfono.',
      en: 'Think of it as 讠 (speech) + 舌 (tongue): what comes off the tongue. 说话 = to talk, 电话 = phone.',
    },
  },
  {
    id: 's-wo-you-hua-yao-shuo',
    hanzi: '我有话要说。',
    pinyin: 'wǒ yǒu huà yào shuō',
    kind: 'sentence',
    tokens: ['我', '有', '话', '要', '说'],
    meaning: { es: 'Tengo algo que decir.', en: 'I have something to say.' },
  },
  // ── 114 东西 ─────────────────────────────────────────────
  {
    id: 'dongxi',
    hanzi: '东西',
    pinyin: 'dōng xi',
    kind: 'word',
    meaning: { es: 'cosa, cosas', en: 'thing, stuff' },
    note: {
      es: 'Literalmente «este-oeste»: piensa en todo lo que hay de un lado a otro. El xi va átono; con xī sería «este y oeste».',
      en: 'Literally "east-west": think of everything from one side to the other. The xi is light; with a full xī it means "east and west".',
    },
  },
  {
    id: 's-wo-de-dongxi-ne',
    hanzi: '我的东西呢？',
    pinyin: 'wǒ de dōng xi ne',
    kind: 'sentence',
    tokens: ['我', '的', '东西', '呢'],
    meaning: { es: '¿Y mis cosas?', en: "Where's my stuff?" },
  },
  // ── 115 应该 ─────────────────────────────────────────────
  {
    id: 'yinggai',
    hanzi: '应该',
    pinyin: 'yīng gāi',
    kind: 'word',
    meaning: { es: 'deber, debería', en: 'should, ought to' },
    note: {
      es: 'Para consejos y para suposiciones, igual que «debería»: 你应该休息 = deberías descansar.',
      en: 'For advice and for good guesses, like "should": 你应该休息 = you should rest.',
    },
  },
  {
    id: 's-yinggai-meiwenti',
    hanzi: '应该没问题。',
    pinyin: 'yīng gāi méi wèn tí',
    kind: 'sentence',
    tokens: ['应该', '没问题'],
    meaning: { es: 'No debería haber problema.', en: 'Should be fine.' },
  },
  // ── 116 孩子 ─────────────────────────────────────────────
  {
    id: 'haizi',
    hanzi: '孩子',
    pinyin: 'hái zi',
    kind: 'word',
    meaning: { es: 'niño; hijo', en: 'child, kid' },
    note: {
      es: 'Sirve para «niño» y para «hijo o hija»: 我的孩子 = mis hijos.',
      en: 'Means both "kid" and "your child": 我的孩子 = my kids.',
    },
  },
  {
    id: 's-ni-you-haizi-ma',
    hanzi: '你有孩子吗？',
    pinyin: 'nǐ yǒu hái zi ma',
    kind: 'sentence',
    tokens: ['你', '有', '孩子', '吗'],
    meaning: { es: '¿Tienes hijos?', en: 'Do you have kids?' },
  },
  // ── 117 起来 ─────────────────────────────────────────────
  {
    id: 'qilai',
    hanzi: '起来',
    pinyin: 'qǐ lai',
    kind: 'word',
    meaning: { es: 'levantarse', en: 'to get up' },
    note: {
      es: '起 (alzarse) + 来 (hacia aquí). Tras otro verbo es «hacia arriba»: 站起来 = ponerse de pie.',
      en: '起 (rise) + 来 (toward here). After another verb it means "up": 站起来 = stand up.',
    },
  },
  {
    id: 's-kuai-qilai',
    hanzi: '快起来！',
    pinyin: 'kuài qǐ lai',
    kind: 'sentence',
    tokens: ['快', '起来'],
    meaning: { es: '¡Levántate ya!', en: 'Get up, quick!' },
  },
  // ── 118 所以 ─────────────────────────────────────────────
  {
    id: 'suoyi',
    hanzi: '所以',
    pinyin: 'suǒ yǐ',
    kind: 'word',
    meaning: { es: 'así que, por eso', en: 'so, therefore' },
    note: {
      es: 'Va con 因为 (porque): 因为…，所以… En chino se dicen las dos mitades sin miedo a repetir.',
      en: 'Pairs with 因为 (because): 因为…，所以… Chinese happily says both halves.',
    },
  },
  {
    id: 's-wo-hen-mang-suoyi-bu-qu',
    hanzi: '我很忙，所以不去。',
    pinyin: 'wǒ hěn máng suǒ yǐ bú qù',
    kind: 'sentence',
    tokens: ['我', '很', '忙', '所以', '不', '去'],
    meaning: { es: 'Estoy muy liado, así que no voy.', en: "I'm really busy, so I'm not going." },
  },
  // ── 119 这些 ─────────────────────────────────────────────
  {
    id: 'zhexie',
    hanzi: '这些',
    pinyin: 'zhè xiē',
    kind: 'word',
    meaning: { es: 'estos, estas', en: 'these' },
    note: {
      es: '这 (este) + 些 (unos cuantos): el plural de 这个. Con 那 sale 那些 = esos.',
      en: '这 (this) + 些 (a few): the plural of 这个. With 那 you get 那些 = those.',
    },
  },
  {
    id: 's-zhexie-duoshao-qian',
    hanzi: '这些多少钱？',
    pinyin: 'zhè xiē duō shao qián',
    kind: 'sentence',
    tokens: ['这些', '多少', '钱'],
    meaning: { es: '¿Cuánto cuestan estos?', en: 'How much are these?' },
  },
  // ── 120 才 ───────────────────────────────────────────────
  {
    id: 'cai-only',
    hanzi: '才',
    pinyin: 'cái',
    kind: 'word',
    meaning: { es: 'solo entonces; solo', en: 'only then; only' },
    note: {
      es: 'Lo contrario de 就: más tarde o menos de lo esperado. 八点才来 = no vino hasta las ocho.',
      en: "The opposite of 就: later or less than expected. 八点才来 = didn't come until eight.",
    },
  },
  {
    id: 's-wo-xianzai-cai-zhidao',
    hanzi: '我现在才知道。',
    pinyin: 'wǒ xiàn zài cái zhī dao',
    kind: 'sentence',
    tokens: ['我', '现在', '才', '知道'],
    meaning: { es: 'Me acabo de enterar.', en: "I've only just found out." },
  },
  // ── 122 错 ───────────────────────────────────────────────
  {
    id: 'cuo-wrong',
    hanzi: '错',
    pinyin: 'cuò',
    kind: 'word',
    meaning: { es: 'equivocado; error', en: 'wrong; mistake' },
    note: {
      es: '对 = correcto, 错 = equivocado. Y 不错, «no equivocado», significa «bastante bien».',
      en: '对 = right, 错 = wrong. And 不错, "not wrong", means "pretty good".',
    },
  },
  {
    id: 's-wo-cuo-le',
    hanzi: '我错了。',
    pinyin: 'wǒ cuò le',
    kind: 'sentence',
    tokens: ['我', '错', '了'],
    meaning: { es: 'Me he equivocado.', en: 'I was wrong.' },
  },
  // ── 123 还有 ─────────────────────────────────────────────
  {
    id: 'haiyou',
    hanzi: '还有',
    pinyin: 'hái yǒu',
    kind: 'word',
    meaning: { es: 'todavía hay; y además', en: "there's still; and also" },
    note: {
      es: '还 (aún) + 有 (haber): «queda». Para añadir algo: 还有… = y otra cosa…',
      en: '还 (still) + 有 (there is): "there\'s some left". To add a point: 还有… = and another thing…',
    },
  },
  {
    id: 's-haiyou-ma',
    hanzi: '还有吗？',
    pinyin: 'hái yǒu ma',
    kind: 'sentence',
    tokens: ['还有', '吗'],
    meaning: { es: '¿Queda más?', en: 'Is there any more?' },
  },
  // ── 124 又 ───────────────────────────────────────────────
  {
    id: 'you-again',
    hanzi: '又',
    pinyin: 'yòu',
    kind: 'word',
    meaning: { es: 'otra vez (ya pasó)', en: 'again (already happened)' },
    note: {
      es: '又 = otra vez, y ya ha pasado; 再 = otra vez, pero aún por venir, como en 再见.',
      en: '又 = again, and it already happened; 再 = again, still to come, as in 再见.',
    },
  },
  {
    id: 's-you-xia-yu-le',
    hanzi: '又下雨了。',
    pinyin: 'yòu xià yǔ le',
    kind: 'sentence',
    tokens: ['又', '下', '雨', '了'],
    meaning: { es: 'Otra vez está lloviendo.', en: "It's raining again." },
  },
  // ── 125 小 ───────────────────────────────────────────────
  {
    id: 'xiao-small',
    hanzi: '小',
    pinyin: 'xiǎo',
    kind: 'word',
    meaning: { es: 'pequeño', en: 'small, little' },
    note: {
      es: 'Delante de un apellido es cariñoso: 小王 ≈ «el joven Wang», en confianza.',
      en: 'Before a surname it\'s friendly: 小王 ≈ "young Wang", between friends.',
    },
  },
  {
    id: 's-zhege-tai-xiao-le',
    hanzi: '这个太小了。',
    pinyin: 'zhè ge tài xiǎo le',
    kind: 'sentence',
    tokens: ['这个', '太', '小', '了'],
    meaning: { es: 'Este es demasiado pequeño.', en: "This one's too small." },
  },
  // ── 126 中 ───────────────────────────────────────────────
  {
    id: 'zhong-middle',
    hanzi: '中',
    pinyin: 'zhōng',
    kind: 'word',
    meaning: { es: 'medio, centro; en', en: 'middle, medium; in' },
    note: {
      es: 'Un rectángulo atravesado por el centro. 中国 = «el país del centro».',
      en: 'A box pierced through the middle. 中国 = "the Middle Kingdom".',
    },
  },
  {
    id: 's-wo-yao-zhong-bei',
    hanzi: '我要中杯。',
    pinyin: 'wǒ yào zhōng bēi',
    kind: 'sentence',
    tokens: ['我', '要', '中', '杯'],
    meaning: { es: 'Para mí, uno mediano.', en: "I'll have a medium." },
  },
  // ── 127 叫 ───────────────────────────────────────────────
  {
    id: 'jiao-call',
    hanzi: '叫',
    pinyin: 'jiào',
    kind: 'word',
    meaning: { es: 'llamarse; llamar', en: 'to be called; to call' },
    note: {
      es: '口 (boca) a la izquierda: llamar a voces. 我叫… = me llamo…',
      en: '口 (mouth) on the left: calling out. 我叫… = my name is…',
    },
  },
  {
    id: 's-zhege-jiao-shenme',
    hanzi: '这个叫什么？',
    pinyin: 'zhè ge jiào shén me',
    kind: 'sentence',
    tokens: ['这个', '叫', '什么'],
    meaning: { es: '¿Cómo se llama esto?', en: "What's this called?" },
  },
  // ── 128 嗯 ───────────────────────────────────────────────
  {
    id: 'en-mm',
    hanzi: '嗯',
    pinyin: 'ǹg',
    kind: 'word',
    meaning: { es: 'ajá, sí', en: 'uh-huh, mm' },
    note: {
      es: 'Un «mm» con la boca cerrada para decir «sí, te sigo». Al teléfono se oye a cada frase.',
      en: 'A closed-mouth "mm" for "yes, I\'m with you". On the phone you hear it every few seconds.',
    },
  },
  {
    id: 's-en-hao-ba',
    hanzi: '嗯，好吧。',
    pinyin: 'ǹg hǎo ba',
    kind: 'sentence',
    tokens: ['嗯', '好', '吧'],
    meaning: { es: 'Mmm, vale.', en: 'Mm, OK then.' },
  },
  // ── 129 该 ───────────────────────────────────────────────
  {
    id: 'gai-should',
    hanzi: '该',
    pinyin: 'gāi',
    kind: 'word',
    meaning: { es: 'tocar (el turno); deber', en: "to be (one's) turn; should" },
    note: {
      es: '该你了 = te toca; 该走了 = ya toca irse. Es el hermano corto de 应该.',
      en: '该你了 = your turn; 该走了 = time to go. The short sibling of 应该.',
    },
  },
  {
    id: 's-gai-ni-le',
    hanzi: '该你了。',
    pinyin: 'gāi nǐ le',
    kind: 'sentence',
    tokens: ['该', '你', '了'],
    meaning: { es: 'Te toca.', en: 'Your turn.' },
  },
  // ── 130 等 ───────────────────────────────────────────────
  {
    id: 'deng-wait',
    hanzi: '等',
    pinyin: 'děng',
    kind: 'word',
    meaning: { es: 'esperar', en: 'to wait' },
    note: {
      es: 'Sin «a» detrás: 等你 = te espero, 等我 = espérame.',
      en: 'No "for" needed: 等你 = wait for you, 等我 = wait for me.',
    },
  },
  {
    id: 's-wo-zai-zher-deng-ni',
    hanzi: '我在这儿等你。',
    pinyin: 'wǒ zài zhè r děng nǐ',
    kind: 'sentence',
    tokens: ['我', '在', '这儿', '等', '你'],
    meaning: { es: 'Te espero aquí.', en: "I'll wait for you here." },
  },
  // ── 131 问题 ─────────────────────────────────────────────
  {
    id: 'wenti',
    hanzi: '问题',
    pinyin: 'wèn tí',
    kind: 'word',
    meaning: { es: 'pregunta; problema', en: 'question; problem' },
    note: {
      es: '问 (preguntar) + 题 (tema): vale para «pregunta» y para «problema». Ya conoces 没问题.',
      en: '问 (ask) + 题 (topic): both "question" and "problem". You already know 没问题.',
    },
  },
  {
    id: 's-you-wenti-ma',
    hanzi: '有问题吗？',
    pinyin: 'yǒu wèn tí ma',
    kind: 'sentence',
    tokens: ['有', '问题', '吗'],
    meaning: { es: '¿Alguna pregunta?', en: 'Any questions?' },
  },
  // ── 132 一起 ─────────────────────────────────────────────
  {
    id: 'yiqi',
    hanzi: '一起',
    pinyin: 'yì qǐ',
    kind: 'word',
    meaning: { es: 'juntos', en: 'together' },
    note: {
      es: 'Va antes del verbo: 一起去 = ir juntos. 一 se dice yì porque 起 es de tercer tono.',
      en: 'Goes before the verb: 一起去 = go together. 一 is said yì before the third tone of 起.',
    },
  },
  {
    id: 's-women-yiqi-qu-ba',
    hanzi: '我们一起去吧。',
    pinyin: 'wǒ men yì qǐ qù ba',
    kind: 'sentence',
    tokens: ['我们', '一起', '去', '吧'],
    meaning: { es: 'Vamos juntos.', en: "Let's go together." },
  },
  // ── 133 拿 ───────────────────────────────────────────────
  {
    id: 'na-take',
    hanzi: '拿',
    pinyin: 'ná',
    kind: 'word',
    meaning: { es: 'coger, llevar en la mano', en: 'to take, to hold' },
    note: {
      es: '合 (juntar) encima de 手 (mano): cerrar la mano sobre algo.',
      en: '合 (close together) over 手 (hand): closing your hand on something.',
    },
  },
  {
    id: 's-wo-lai-na',
    hanzi: '我来拿。',
    pinyin: 'wǒ lái ná',
    kind: 'sentence',
    tokens: ['我', '来', '拿'],
    meaning: { es: 'Ya lo llevo yo.', en: "I'll carry it." },
  },
  // ── 134 更 ───────────────────────────────────────────────
  {
    id: 'geng-more',
    hanzi: '更',
    pinyin: 'gèng',
    kind: 'word',
    meaning: { es: 'más todavía', en: 'even more' },
    note: {
      es: 'Sube un escalón: 好 (bueno) → 更好 (aún mejor) → 最好 (el mejor).',
      en: 'One step up: 好 (good) → 更好 (even better) → 最好 (the best).',
    },
  },
  {
    id: 's-zhege-geng-hao',
    hanzi: '这个更好。',
    pinyin: 'zhè ge gèng hǎo',
    kind: 'sentence',
    tokens: ['这个', '更', '好'],
    meaning: { es: 'Este es aún mejor.', en: "This one's even better." },
  },
  // ── 135 开始 ─────────────────────────────────────────────
  {
    id: 'kaishi',
    hanzi: '开始',
    pinyin: 'kāi shǐ',
    kind: 'word',
    meaning: { es: 'empezar', en: 'to begin, to start' },
    note: {
      es: '开 (abrir) + 始 (comienzo): abrir el comienzo.',
      en: '开 (open) + 始 (beginning): open the beginning.',
    },
  },
  {
    id: 's-women-kaishi-ba',
    hanzi: '我们开始吧。',
    pinyin: 'wǒ men kāi shǐ ba',
    kind: 'sentence',
    tokens: ['我们', '开始', '吧'],
    meaning: { es: 'Empecemos.', en: "Let's get started." },
  },
  // ── 137 打 ───────────────────────────────────────────────
  {
    id: 'da-hit',
    hanzi: '打',
    pinyin: 'dǎ',
    kind: 'word',
    meaning: { es: 'golpear; llamar (por teléfono)', en: 'to hit; to call (phone)' },
    note: {
      es: '扌 (mano) + 丁 (clavo): piensa en clavar un clavo. Vale para mil cosas: 打电话 = llamar, 打车 = coger un taxi.',
      en: '扌 (hand) + 丁 (nail): think of hammering a nail. A do-everything verb: 打电话 = make a call, 打车 = grab a cab.',
    },
  },
  {
    id: 's-wanshang-wo-da-gei-ni',
    hanzi: '晚上我打给你。',
    pinyin: 'wǎn shang wǒ dǎ gěi nǐ',
    kind: 'sentence',
    tokens: ['晚上', '我', '打', '给', '你'],
    meaning: { es: 'Esta noche te llamo.', en: "I'll call you tonight." },
  },
  // ── 138 爱 ───────────────────────────────────────────────
  {
    id: 'ai-love',
    hanzi: '爱',
    pinyin: 'ài',
    kind: 'word',
    meaning: { es: 'querer, amar', en: 'to love' },
    note: {
      es: 'El tradicional 愛 lleva un 心 (corazón) en medio; el simplificado lo perdió. Más fuerte que 喜欢.',
      en: 'The traditional 愛 has a 心 (heart) in the middle; the simplified form lost it. Stronger than 喜欢.',
    },
  },
  {
    id: 's-wo-ai-ni',
    hanzi: '我爱你。',
    pinyin: 'wǒ ài nǐ',
    kind: 'sentence',
    tokens: ['我', '爱', '你'],
    meaning: { es: 'Te quiero.', en: 'I love you.' },
  },
  // ── 139 带 ───────────────────────────────────────────────
  {
    id: 'dai-bring',
    hanzi: '带',
    pinyin: 'dài',
    kind: 'word',
    meaning: { es: 'llevar (encima), traer', en: 'to bring, take along' },
    note: {
      es: 'Llevar algo encima o a alguien contigo: 带钱 = llevar dinero, 带孩子 = llevar (o cuidar) a los niños.',
      en: 'Have on you or take along: 带钱 = carry money, 带孩子 = take (or look after) the kids.',
    },
  },
  {
    id: 's-ni-dai-qian-le-ma',
    hanzi: '你带钱了吗？',
    pinyin: 'nǐ dài qián le ma',
    kind: 'sentence',
    tokens: ['你', '带', '钱', '了', '吗'],
    meaning: { es: '¿Llevas dinero?', en: 'Have you got money on you?' },
  },
  // ── 140 时间 ─────────────────────────────────────────────
  {
    id: 'shijian',
    hanzi: '时间',
    pinyin: 'shí jiān',
    kind: 'word',
    meaning: { es: 'tiempo', en: 'time' },
    note: {
      es: '时 (hora) + 间 (intervalo): el tiempo que tienes. Para la hora del reloj se usa 点.',
      en: '时 (hour) + 间 (span): time as an amount. For clock time, use 点.',
    },
  },
  {
    id: 's-ni-you-shijian-ma',
    hanzi: '你有时间吗？',
    pinyin: 'nǐ yǒu shí jiān ma',
    kind: 'sentence',
    tokens: ['你', '有', '时间', '吗'],
    meaning: { es: '¿Tienes tiempo?', en: 'Have you got time?' },
  },
  // ── 141 年 (course word) ─────────────────────────────────
  {
    id: 's-wo-lai-zhongguo-liang-nian-le',
    hanzi: '我来中国两年了。',
    pinyin: 'wǒ lái Zhōng guó liǎng nián le',
    kind: 'sentence',
    tokens: ['我', '来', '中国', '两', '年', '了'],
    meaning: { es: 'Llevo dos años en China.', en: "I've been in China for two years." },
    note: {
      es: 'El 了 del final significa «hasta ahora»: dos años, y sigo aquí.',
      en: 'The final 了 means "up to now": two years, and still here.',
    },
  },
  // ── 143 回 ───────────────────────────────────────────────
  {
    id: 'hui-return',
    hanzi: '回',
    pinyin: 'huí',
    kind: 'word',
    meaning: { es: 'volver', en: 'to return, go back' },
    note: {
      es: 'Piensa en un cuadrado dentro de otro: das la vuelta y vuelves al centro. 回家 = volver a casa.',
      en: 'Think of a box inside a box: you go around and come back to the center. 回家 = go home.',
    },
  },
  {
    id: 's-wo-mingtian-hui-xibanya',
    hanzi: '我明天回西班牙。',
    pinyin: 'wǒ míng tiān huí Xī bān yá',
    kind: 'sentence',
    tokens: ['我', '明天', '回', '西班牙'],
    meaning: { es: 'Mañana vuelvo a España.', en: "I'm going back to Spain tomorrow." },
  },
  // ── 144 工作 ─────────────────────────────────────────────
  {
    id: 'gongzuo',
    hanzi: '工作',
    pinyin: 'gōng zuò',
    kind: 'word',
    meaning: { es: 'trabajo; trabajar', en: 'job, work; to work' },
    note: {
      es: 'Es sustantivo y verbo a la vez: 我工作 = trabajo, 我的工作 = mi trabajo.',
      en: 'Noun and verb at once: 我工作 = I work, 我的工作 = my job.',
    },
  },
  {
    id: 's-ni-zuo-shenme-gongzuo',
    hanzi: '你做什么工作？',
    pinyin: 'nǐ zuò shén me gōng zuò',
    kind: 'sentence',
    tokens: ['你', '做', '什么', '工作'],
    meaning: { es: '¿A qué te dedicas?', en: 'What do you do?' },
  },
  // ── 145 然后 ─────────────────────────────────────────────
  {
    id: 'ranhou',
    hanzi: '然后',
    pinyin: 'rán hòu',
    kind: 'word',
    meaning: { es: 'luego, después', en: 'then, after that' },
    note: {
      es: 'El «y luego…» de contar cosas en orden: 先…，然后… = primero…, luego…',
      en: 'The "and then…" of telling things in order: 先…，然后… = first…, then…',
    },
  },
  {
    id: 's-ranhou-ne',
    hanzi: '然后呢？',
    pinyin: 'rán hòu ne',
    kind: 'sentence',
    tokens: ['然后', '呢'],
    meaning: { es: '¿Y luego?', en: 'And then?' },
  },
  // ── 146 当 ───────────────────────────────────────────────
  {
    id: 'dang-as',
    hanzi: '当',
    pinyin: 'dāng',
    kind: 'word',
    meaning: { es: 'hacer de, ser', en: 'to work as, to be' },
    note: {
      es: '当 + profesión = hacer de, ser: 当老师 = ser profesor. También está en 当然 (claro).',
      en: '当 + job = to work as: 当老师 = be a teacher. It\'s also in 当然 (of course).',
    },
  },
  {
    id: 's-wo-xiang-dang-laoshi',
    hanzi: '我想当老师。',
    pinyin: 'wǒ xiǎng dāng lǎo shī',
    kind: 'sentence',
    tokens: ['我', '想', '当', '老师'],
    meaning: { es: 'Quiero ser profesor.', en: 'I want to be a teacher.' },
  },
  // ── 147 见 ───────────────────────────────────────────────
  {
    id: 'jian-see',
    hanzi: '见',
    pinyin: 'jiàn',
    kind: 'word',
    meaning: { es: 'ver; quedar con', en: 'to see, to meet' },
    note: {
      es: 'El tradicional 見 es un ojo (目) sobre unas piernas. 再见 = «otra vez ver».',
      en: 'The traditional 見 is an eye (目) on legs. 再见 = "again see".',
    },
  },
  {
    id: 's-mingtian-jian',
    hanzi: '明天见！',
    pinyin: 'míng tiān jiàn',
    kind: 'sentence',
    tokens: ['明天', '见'],
    meaning: { es: '¡Hasta mañana!', en: 'See you tomorrow!' },
  },
  // ── 150 一样 ─────────────────────────────────────────────
  {
    id: 'yiyang',
    hanzi: '一样',
    pinyin: 'yí yàng',
    kind: 'word',
    meaning: { es: 'igual, lo mismo', en: 'the same' },
    note: {
      es: '一 (una) + 样 (forma): «de una sola forma». A 跟 B 一样 = A es igual que B.',
      en: '一 (one) + 样 (shape): "one shape". A 跟 B 一样 = A is the same as B.',
    },
  },
  {
    id: 's-wo-gen-ni-yiyang',
    hanzi: '我跟你一样。',
    pinyin: 'wǒ gēn nǐ yí yàng',
    kind: 'sentence',
    tokens: ['我', '跟', '你', '一样'],
    meaning: { es: 'Yo, igual que tú.', en: 'Same as you.' },
  },
  // ── 151 事情 ─────────────────────────────────────────────
  {
    id: 'shiqing',
    hanzi: '事情',
    pinyin: 'shì qing',
    kind: 'word',
    meaning: { es: 'asunto, cosa (que hacer)', en: 'matter, thing (to do)' },
    note: {
      es: '东西 son cosas que se tocan; 事情 son cosas que pasan o que hay que hacer.',
      en: '东西 are things you can touch; 事情 are things that happen or need doing.',
    },
  },
  {
    id: 's-wo-jintian-you-henduo-shiqing',
    hanzi: '我今天有很多事情。',
    pinyin: 'wǒ jīn tiān yǒu hěn duō shì qing',
    kind: 'sentence',
    tokens: ['我', '今天', '有', '很多', '事情'],
    meaning: { es: 'Hoy tengo un montón de cosas que hacer.', en: "I've got a lot on today." },
  },
  // ── 152 就是 ─────────────────────────────────────────────
  {
    id: 'jiushi',
    hanzi: '就是',
    pinyin: 'jiù shì',
    kind: 'word',
    meaning: { es: 'justo, eso es', en: "exactly, that's it" },
    note: {
      es: '就 refuerza a 是: «es justo eso». Solo, 就是！ = ¡exacto!',
      en: '就 sharpens 是: "it\'s exactly that". On its own, 就是！ = exactly!',
    },
  },
  {
    id: 's-dui-jiushi-zhege',
    hanzi: '对，就是这个！',
    pinyin: 'duì jiù shì zhè ge',
    kind: 'sentence',
    tokens: ['对', '就是', '这个'],
    meaning: { es: '¡Sí, justo este!', en: "Yes, that's the one!" },
  },
  // ── 154 所有 ─────────────────────────────────────────────
  {
    id: 'suoyou',
    hanzi: '所有',
    pinyin: 'suǒ yǒu',
    kind: 'word',
    meaning: { es: 'todos, todo', en: 'all, every' },
    note: {
      es: 'Va delante del sustantivo y suele llevar 都 detrás: 所有人都… = todo el mundo…',
      en: 'Goes before the noun, and 都 usually follows: 所有人都… = everyone…',
    },
  },
  {
    id: 's-suoyou-ren-dou-zhidao',
    hanzi: '所有人都知道。',
    pinyin: 'suǒ yǒu rén dōu zhī dao',
    kind: 'sentence',
    tokens: ['所有', '人', '都', '知道'],
    meaning: { es: 'Lo sabe todo el mundo.', en: 'Everyone knows.' },
  },
  // ── 155 开 ───────────────────────────────────────────────
  {
    id: 'kai-open',
    hanzi: '开',
    pinyin: 'kāi',
    kind: 'word',
    meaning: { es: 'abrir; encender; conducir', en: 'to open; switch on; drive' },
    note: {
      es: 'Lo contrario de 关 (cerrar). Abre de todo: 开门 = abrir la puerta, 开车 = conducir, 开灯 = encender la luz.',
      en: 'The opposite of 关 (close). It opens all sorts: 开门 = open the door, 开车 = drive, 开灯 = turn on the light.',
    },
  },
  {
    id: 's-qing-kai-yixia-men',
    hanzi: '请开一下门。',
    pinyin: 'qǐng kāi yí xià mén',
    kind: 'sentence',
    tokens: ['请', '开', '一下', '门'],
    meaning: { es: '¿Me abres la puerta, por favor?', en: 'Could you open the door, please?' },
  },
  // ── 156 一下 ─────────────────────────────────────────────
  {
    id: 'yixia',
    hanzi: '一下',
    pinyin: 'yí xià',
    kind: 'word',
    meaning: { es: 'un momento, un poco', en: 'a moment, a bit' },
    note: {
      es: 'Detrás del verbo suaviza la petición: 看一下 = echar un vistazo, 等一下 = un momento.',
      en: 'After a verb it softens the request: 看一下 = take a quick look, 等一下 = just a moment.',
    },
  },
  {
    id: 's-qing-deng-yixia',
    hanzi: '请等一下。',
    pinyin: 'qǐng děng yí xià',
    kind: 'sentence',
    tokens: ['请', '等', '一下'],
    meaning: { es: 'Un momento, por favor.', en: 'One moment, please.' },
  },
  // ── 157 家 ───────────────────────────────────────────────
  {
    id: 'jia-home',
    hanzi: '家',
    pinyin: 'jiā',
    kind: 'word',
    meaning: { es: 'casa, hogar; familia', en: 'home; family' },
    note: {
      es: 'Un tejado 宀 con un cerdo 豕 debajo: así se escribe «hogar».',
      en: 'A roof 宀 with a pig 豕 underneath: that is how you write "home".',
    },
  },
  {
    id: 's-wo-zai-jia',
    hanzi: '我在家。',
    pinyin: 'wǒ zài jiā',
    kind: 'sentence',
    tokens: ['我', '在', '家'],
    meaning: { es: 'Estoy en casa.', en: "I'm at home." },
  },
  // ── 158 非常 ─────────────────────────────────────────────
  {
    id: 'feichang',
    hanzi: '非常',
    pinyin: 'fēi cháng',
    kind: 'word',
    meaning: { es: 'muy, muchísimo', en: 'very, extremely' },
    note: {
      es: 'Literalmente «no habitual»: fuera de lo normal. Más fuerte que 很.',
      en: 'Literally "not ordinary": out of the usual. Stronger than 很.',
    },
  },
  {
    id: 's-feichang-haochi',
    hanzi: '非常好吃！',
    pinyin: 'fēi cháng hǎo chī',
    kind: 'sentence',
    tokens: ['非常', '好吃'],
    meaning: { es: '¡Está buenísimo!', en: "It's delicious!" },
  },
  // ── 159 看到 ─────────────────────────────────────────────
  {
    id: 'kandao',
    hanzi: '看到',
    pinyin: 'kàn dào',
    kind: 'word',
    meaning: { es: 'ver (llegar a ver)', en: 'to see, to spot' },
    note: {
      es: '看 es mirar; 看到 es conseguir ver. El 到 marca que lo has logrado.',
      en: '看 is to look; 看到 is to actually see. The 到 marks the result.',
    },
  },
  {
    id: 's-wo-kandao-ta-le',
    hanzi: '我看到他了。',
    pinyin: 'wǒ kàn dào tā le',
    kind: 'sentence',
    tokens: ['我', '看到', '他', '了'],
    meaning: { es: 'Lo he visto.', en: 'I saw him.' },
  },
  // ── 160 希望 ─────────────────────────────────────────────
  {
    id: 'xiwang',
    hanzi: '希望',
    pinyin: 'xī wàng',
    kind: 'word',
    meaning: { es: 'esperar, ojalá; esperanza', en: 'to hope; hope' },
    note: {
      es: 'El «espero que» de los deseos. Ojo: «esperar a alguien» es otra cosa, 等.',
      en: 'The hope-for-the-best "hope". Waiting for someone is a different word, 等.',
    },
  },
  {
    id: 's-xiwang-ni-xihuan',
    hanzi: '希望你喜欢。',
    pinyin: 'xī wàng nǐ xǐ huan',
    kind: 'sentence',
    tokens: ['希望', '你', '喜欢'],
    meaning: { es: 'Espero que te guste.', en: 'I hope you like it.' },
  },
  // ── 161 那些 ─────────────────────────────────────────────
  {
    id: 'naxie-those',
    hanzi: '那些',
    pinyin: 'nà xiē',
    kind: 'word',
    meaning: { es: 'esos, aquellos', en: 'those' },
    note: {
      es: '那 (ese) + 些 (unos cuantos): el plural de 那个.',
      en: '那 (that) + 些 (a few): the plural of 那个.',
    },
  },
  {
    id: 's-naxie-ren-shi-shei',
    hanzi: '那些人是谁？',
    pinyin: 'nà xiē rén shì shéi',
    kind: 'sentence',
    tokens: ['那些', '人', '是', '谁'],
    meaning: { es: '¿Quién es esa gente?', en: 'Who are those people?' },
  },
  // ── 162 哪 ───────────────────────────────────────────────
  {
    id: 'na-which',
    hanzi: '哪',
    pinyin: 'nǎ',
    kind: 'word',
    meaning: { es: 'cuál; dónde (coloquial)', en: 'which; where (casual)' },
    note: {
      es: 'Con 口 y tercer tono, pregunta; 那 (nà, cuarto tono) señala. 哪个 = ¿cuál?, 哪儿 = ¿dónde?',
      en: 'With 口 and a third tone, it asks; 那 (nà, fourth tone) points. 哪个 = which one?, 哪儿 = where?',
    },
  },
  {
    id: 's-ni-zai-na',
    hanzi: '你在哪？',
    pinyin: 'nǐ zài nǎ',
    kind: 'sentence',
    tokens: ['你', '在', '哪'],
    meaning: { es: '¿Dónde estás?', en: 'Where are you?' },
  },
  // ── 163 当然 ─────────────────────────────────────────────
  {
    id: 'dangran',
    hanzi: '当然',
    pinyin: 'dāng rán',
    kind: 'word',
    meaning: { es: 'claro, por supuesto', en: 'of course' },
    note: {
      es: 'La respuesta rápida y cálida: 当然！ = ¡claro!',
      en: 'The quick, warm answer: 当然！ = of course!',
    },
  },
  {
    id: 's-dangran-keyi',
    hanzi: '当然可以！',
    pinyin: 'dāng rán kě yǐ',
    kind: 'sentence',
    tokens: ['当然', '可以'],
    meaning: { es: '¡Claro que sí!', en: 'Of course!' },
  },
  // ── 164 也许 ─────────────────────────────────────────────
  {
    id: 'yexu',
    hanzi: '也许',
    pinyin: 'yě xǔ',
    kind: 'word',
    meaning: { es: 'quizá, a lo mejor', en: 'maybe, perhaps' },
    note: {
      es: 'Como 可能, pero con más duda. Va al principio o justo antes del verbo.',
      en: 'Like 可能, with a little more doubt. Goes first, or just before the verb.',
    },
  },
  {
    id: 's-yexu-ta-bu-zhidao',
    hanzi: '也许他不知道。',
    pinyin: 'yě xǔ tā bù zhī dao',
    kind: 'sentence',
    tokens: ['也许', '他', '不', '知道'],
    meaning: { es: 'A lo mejor no lo sabe.', en: "Maybe he doesn't know." },
  },
  // ── 165 行 (course word) ─────────────────────────────────
  {
    id: 's-xing-meiwenti',
    hanzi: '行，没问题！',
    pinyin: 'xíng méi wèn tí',
    kind: 'sentence',
    tokens: ['行', '没问题'],
    meaning: { es: 'Vale, sin problema.', en: 'Sure, no problem!' },
  },
  // ── 166 朋友 ─────────────────────────────────────────────
  {
    id: 'pengyou',
    hanzi: '朋友',
    pinyin: 'péng you',
    kind: 'word',
    meaning: { es: 'amigo, amiga', en: 'friend' },
    note: {
      es: 'Con género delante cambia: 男朋友 = novio, 女朋友 = novia.',
      en: 'Add a gender in front: 男朋友 = boyfriend, 女朋友 = girlfriend.',
    },
  },
  {
    id: 's-ta-shi-wo-pengyou',
    hanzi: '他是我朋友。',
    pinyin: 'tā shì wǒ péng you',
    kind: 'sentence',
    tokens: ['他', '是', '我', '朋友'],
    meaning: { es: 'Es mi amigo.', en: "He's my friend." },
  },
  // ── 168 相信 ─────────────────────────────────────────────
  {
    id: 'xiangxin',
    hanzi: '相信',
    pinyin: 'xiāng xìn',
    kind: 'word',
    meaning: { es: 'creer, confiar en', en: 'to believe, to trust' },
    note: {
      es: '信 = 亻 (persona) + 言 (palabra): fiarse de lo que alguien dice.',
      en: '信 = 亻 (person) + 言 (word): trusting what a person says.',
    },
  },
  {
    id: 's-wo-xiangxin-ni',
    hanzi: '我相信你。',
    pinyin: 'wǒ xiāng xìn nǐ',
    kind: 'sentence',
    tokens: ['我', '相信', '你'],
    meaning: { es: 'Te creo.', en: 'I believe you.' },
  },
  // ── 171 认为 ─────────────────────────────────────────────
  {
    id: 'renwei',
    hanzi: '认为',
    pinyin: 'rèn wéi',
    kind: 'word',
    meaning: { es: 'opinar, considerar', en: 'to think (in my view)' },
    note: {
      es: 'Para dar tu opinión, algo más serio que 觉得: 我认为… = considero que…',
      en: 'For opinions, a bit more serious than 觉得: 我认为… = in my view…',
    },
  },
  {
    id: 's-ni-renwei-ne',
    hanzi: '你认为呢？',
    pinyin: 'nǐ rèn wéi ne',
    kind: 'sentence',
    tokens: ['你', '认为', '呢'],
    meaning: { es: '¿Tú qué opinas?', en: 'What do you think?' },
  },
  // ── 173 这儿 (course word) ───────────────────────────────
  {
    id: 's-wo-zai-zher',
    hanzi: '我在这儿！',
    pinyin: 'wǒ zài zhè r',
    kind: 'sentence',
    tokens: ['我', '在', '这儿'],
    meaning: { es: '¡Estoy aquí!', en: "I'm over here!" },
  },
  // ── 175 明白 ─────────────────────────────────────────────
  {
    id: 'mingbai',
    hanzi: '明白',
    pinyin: 'míng bai',
    kind: 'word',
    meaning: { es: 'entender; claro', en: 'to understand; clear' },
    note: {
      es: '明 (claro) + 白 (blanco): verlo todo clarísimo. 我明白了 = ya lo pillo.',
      en: '明 (bright) + 白 (white): it\'s all clear. 我明白了 = got it.',
    },
  },
  {
    id: 's-wo-mingbai-le',
    hanzi: '我明白了。',
    pinyin: 'wǒ míng bai le',
    kind: 'sentence',
    tokens: ['我', '明白', '了'],
    meaning: { es: 'Ya lo entiendo.', en: 'I get it now.' },
  },
  // ── 177 看看 ─────────────────────────────────────────────
  {
    id: 'kankan',
    hanzi: '看看',
    pinyin: 'kàn kan',
    kind: 'word',
    meaning: { es: 'echar un vistazo', en: 'to have a look' },
    note: {
      es: 'Repetir un verbo lo suaviza: 看看 = mirar un poco. El segundo 看 va átono.',
      en: 'Doubling a verb softens it: 看看 = have a little look. The second 看 is light.',
    },
  },
  {
    id: 's-ni-kankan-zhege',
    hanzi: '你看看这个。',
    pinyin: 'nǐ kàn kan zhè ge',
    kind: 'sentence',
    tokens: ['你', '看看', '这个'],
    meaning: { es: 'Mira esto.', en: 'Have a look at this.' },
  },
  // ── 178 车 (course word) ─────────────────────────────────
  {
    id: 's-che-lai-le',
    hanzi: '车来了！',
    pinyin: 'chē lái le',
    kind: 'sentence',
    tokens: ['车', '来', '了'],
    meaning: { es: '¡Ya viene el coche!', en: 'Here comes the car!' },
  },
  // ── 181 地方 ─────────────────────────────────────────────
  {
    id: 'difang',
    hanzi: '地方',
    pinyin: 'dì fang',
    kind: 'word',
    meaning: { es: 'sitio, lugar', en: 'place' },
    note: {
      es: '地 (tierra) + 方 (lado): un trozo de tierra. El fang va átono.',
      en: '地 (ground) + 方 (side): a patch of ground. The fang is light.',
    },
  },
  {
    id: 's-zhe-shi-shenme-difang',
    hanzi: '这是什么地方？',
    pinyin: 'zhè shì shén me dì fang',
    kind: 'sentence',
    tokens: ['这', '是', '什么', '地方'],
    meaning: { es: '¿Qué sitio es este?', en: 'What is this place?' },
  },
  // ── 182 不过 ─────────────────────────────────────────────
  {
    id: 'buguo',
    hanzi: '不过',
    pinyin: 'bú guò',
    kind: 'word',
    meaning: { es: 'pero, aunque', en: 'but, though' },
    note: {
      es: 'Un «pero» suave, muy de conversación. 不 se dice bú porque 过 es de cuarto tono.',
      en: 'A soft, chatty "but". 不 is said bú before the fourth tone of 过.',
    },
  },
  {
    id: 's-hen-haochi-buguo-tai-gui-le',
    hanzi: '很好吃，不过太贵了。',
    pinyin: 'hěn hǎo chī bú guò tài guì le',
    kind: 'sentence',
    tokens: ['很', '好吃', '不过', '太', '贵', '了'],
    meaning: { es: 'Está muy bueno, pero es demasiado caro.', en: "It's really good, but too expensive." },
  },
  // ── 184 发生 ─────────────────────────────────────────────
  {
    id: 'fasheng',
    hanzi: '发生',
    pinyin: 'fā shēng',
    kind: 'word',
    meaning: { es: 'pasar, ocurrir', en: 'to happen' },
    note: {
      es: '发 (brotar) + 生 (nacer): algo que surge de repente.',
      en: '发 (send out) + 生 (be born): something springs up.',
    },
  },
  {
    id: 's-fasheng-le-shenme',
    hanzi: '发生了什么？',
    pinyin: 'fā shēng le shén me',
    kind: 'sentence',
    tokens: ['发生', '了', '什么'],
    meaning: { es: '¿Qué ha pasado?', en: 'What happened?' },
  },
  // ── 186 回来 ─────────────────────────────────────────────
  {
    id: 'huilai',
    hanzi: '回来',
    pinyin: 'huí lai',
    kind: 'word',
    meaning: { es: 'volver (aquí)', en: 'to come back' },
    note: {
      es: '回 (volver) + 来 (hacia aquí): volver adonde está quien habla. Al revés, 回去 = volver allí.',
      en: '回 (return) + 来 (toward here): coming back to where the speaker is. 回去 = go back there.',
    },
  },
  {
    id: 's-ta-huilai-le',
    hanzi: '他回来了。',
    pinyin: 'tā huí lai le',
    kind: 'sentence',
    tokens: ['他', '回来', '了'],
    meaning: { es: 'Ha vuelto.', en: "He's back." },
  },
  // ── 187 准备 ─────────────────────────────────────────────
  {
    id: 'zhunbei',
    hanzi: '准备',
    pinyin: 'zhǔn bèi',
    kind: 'word',
    meaning: { es: 'preparar(se)', en: 'to prepare, get ready' },
    note: {
      es: '准备好了 = listo. También «tener pensado»: 我准备去 = pienso ir.',
      en: '准备好了 = all set. Also "plan to": 我准备去 = I\'m planning to go.',
    },
  },
  {
    id: 's-ni-zhunbei-hao-le-ma',
    hanzi: '你准备好了吗？',
    pinyin: 'nǐ zhǔn bèi hǎo le ma',
    kind: 'sentence',
    tokens: ['你', '准备', '好', '了', '吗'],
    meaning: { es: '¿Estás listo?', en: 'Are you ready?' },
  },
  // ── 188 找到 ─────────────────────────────────────────────
  {
    id: 'zhaodao',
    hanzi: '找到',
    pinyin: 'zhǎo dào',
    kind: 'word',
    meaning: { es: 'encontrar', en: 'to find' },
    note: {
      es: '找 = buscar; 找到 = buscar y dar con ello.',
      en: '找 = look for; 找到 = look for and actually find.',
    },
  },
  {
    id: 's-wo-zhaodao-le',
    hanzi: '我找到了！',
    pinyin: 'wǒ zhǎo dào le',
    kind: 'sentence',
    tokens: ['我', '找到', '了'],
    meaning: { es: '¡Lo he encontrado!', en: 'Found it!' },
  },
  // ── 189 后 (course word) ─────────────────────────────────
  {
    id: 's-wo-yige-xiaoshi-hou-dao',
    hanzi: '我一个小时后到。',
    pinyin: 'wǒ yí ge xiǎo shí hòu dào',
    kind: 'sentence',
    tokens: ['我', '一个', '小时', '后', '到'],
    meaning: { es: 'Llego en una hora.', en: "I'll be there in an hour." },
    note: {
      es: '后 va detrás del tiempo: 一个小时后 = «una hora después», dentro de una hora.',
      en: '后 comes after the time: 一个小时后 = "one hour after", in an hour.',
    },
  },
  // ── 191 一切 ─────────────────────────────────────────────
  {
    id: 'yiqie',
    hanzi: '一切',
    pinyin: 'yí qiè',
    kind: 'word',
    meaning: { es: 'todo', en: 'everything' },
    note: {
      es: 'Todo, sin excepción. 一 se dice yí porque 切 es de cuarto tono.',
      en: 'All of it, no exceptions. 一 is said yí before the fourth tone of 切.',
    },
  },
  {
    id: 's-yiqie-dou-hao-ma',
    hanzi: '一切都好吗？',
    pinyin: 'yí qiè dōu hǎo ma',
    kind: 'sentence',
    tokens: ['一切', '都', '好', '吗'],
    meaning: { es: '¿Va todo bien?', en: 'Is everything OK?' },
  },
  // ── 192 抱歉 ─────────────────────────────────────────────
  {
    id: 'baoqian',
    hanzi: '抱歉',
    pinyin: 'bào qiàn',
    kind: 'word',
    meaning: { es: 'disculpa, lo siento', en: 'sorry, my apologies' },
    note: {
      es: 'Literalmente «cargar con el pesar». Más formal que 对不起: muy de trabajo, de tiendas y de mensajes.',
      en: 'Literally "to hold regret". More formal than 对不起: common at work, in shops and in messages.',
    },
  },
  {
    id: 's-baoqian-wo-buneng-qu',
    hanzi: '抱歉，我不能去。',
    pinyin: 'bào qiàn wǒ bù néng qù',
    kind: 'sentence',
    tokens: ['抱歉', '我', '不能', '去'],
    meaning: { es: 'Lo siento, no puedo ir.', en: "Sorry, I can't go." },
  },
  // ── 193 比 ───────────────────────────────────────────────
  {
    id: 'bi-than',
    hanzi: '比',
    pinyin: 'bǐ',
    kind: 'word',
    meaning: { es: 'que (al comparar)', en: 'than (comparing)' },
    note: {
      es: 'A 比 B + adjetivo = A es más … que B. Sin 很: nunca 他比我很大.',
      en: 'A 比 B + adjective = A is more … than B. No 很: never 他比我很大.',
    },
  },
  {
    id: 's-ta-bi-wo-da',
    hanzi: '他比我大。',
    pinyin: 'tā bǐ wǒ dà',
    kind: 'sentence',
    tokens: ['他', '比', '我', '大'],
    meaning: { es: 'Es mayor que yo.', en: "He's older than me." },
  },
  // ── 194 感觉 ─────────────────────────────────────────────
  {
    id: 'ganjue',
    hanzi: '感觉',
    pinyin: 'gǎn jué',
    kind: 'word',
    meaning: { es: 'sentir; sensación', en: 'to feel; feeling' },
    note: {
      es: 'Aquí 觉 se lee jué; en 睡觉 (dormir) se lee jiào.',
      en: '觉 is jué here; in 睡觉 (sleep) it is jiào.',
    },
  },
  {
    id: 's-wo-ganjue-hen-hao',
    hanzi: '我感觉很好。',
    pinyin: 'wǒ gǎn jué hěn hǎo',
    kind: 'sentence',
    tokens: ['我', '感觉', '很', '好'],
    meaning: { es: 'Me siento muy bien.', en: 'I feel great.' },
  },
  // ── 195 些 ───────────────────────────────────────────────
  {
    id: 'xie-some',
    hanzi: '些',
    pinyin: 'xiē',
    kind: 'word',
    meaning: { es: 'unos, algo de', en: 'some, a few' },
    note: {
      es: 'Una cantidad sin precisar: 一些 = unos cuantos, 这些 = estos. Tras un verbo, 喝些水 = beber algo de agua.',
      en: 'An unspecified amount: 一些 = some, 这些 = these. After a verb, 喝些水 = drink some water.',
    },
  },
  {
    id: 's-duo-he-xie-shui-ba',
    hanzi: '多喝些水吧。',
    pinyin: 'duō hē xiē shuǐ ba',
    kind: 'sentence',
    tokens: ['多', '喝', '些', '水', '吧'],
    meaning: { es: 'Bebe un poco más de agua.', en: 'Drink some more water.' },
  },
  // ── 196 只是 ─────────────────────────────────────────────
  {
    id: 'zhishi-just',
    hanzi: '只是',
    pinyin: 'zhǐ shì',
    kind: 'word',
    meaning: { es: 'solo, nada más', en: 'just, only' },
    note: {
      es: 'Le quita importancia a algo: 只是朋友 = solo amigos.',
      en: 'Plays things down: 只是朋友 = just friends.',
    },
  },
  {
    id: 's-wo-zhishi-kankan',
    hanzi: '我只是看看。',
    pinyin: 'wǒ zhǐ shì kàn kan',
    kind: 'sentence',
    tokens: ['我', '只是', '看看'],
    meaning: { es: 'Solo estoy mirando.', en: "I'm just looking." },
  },
  // ── 197 怎么样 ───────────────────────────────────────────
  {
    id: 'zenmeyang',
    hanzi: '怎么样',
    pinyin: 'zěn me yàng',
    kind: 'word',
    meaning: { es: '¿qué tal?', en: 'how is it?, how about?' },
    note: {
      es: 'Al final de la frase pregunta «¿qué tal?»: 你怎么样？ = ¿qué tal estás?',
      en: 'At the end of a sentence it asks "how about…?": 你怎么样？ = how are you doing?',
    },
  },
  {
    id: 's-mingtian-zenmeyang',
    hanzi: '明天怎么样？',
    pinyin: 'míng tiān zěn me yàng',
    kind: 'sentence',
    tokens: ['明天', '怎么样'],
    meaning: { es: '¿Qué tal mañana?', en: 'How about tomorrow?' },
  },
  // ── 198 出来 ─────────────────────────────────────────────
  {
    id: 'chulai',
    hanzi: '出来',
    pinyin: 'chū lai',
    kind: 'word',
    meaning: { es: 'salir (hacia aquí)', en: 'to come out' },
    note: {
      es: '出 (salir) + 来 (hacia aquí): salir hacia quien habla. Si te alejas, es 出去.',
      en: '出 (out) + 来 (toward here): coming out toward the speaker. Heading away is 出去.',
    },
  },
  {
    id: 's-ni-chulai-ba',
    hanzi: '你出来吧。',
    pinyin: 'nǐ chū lai ba',
    kind: 'sentence',
    tokens: ['你', '出来', '吧'],
    meaning: { es: 'Sal, anda.', en: 'Come on out.' },
  },
  // ── 199 不要 ─────────────────────────────────────────────
  {
    id: 'buyao',
    hanzi: '不要',
    pinyin: 'bú yào',
    kind: 'word',
    meaning: { es: 'no (hagas); no quiero', en: "don't; I don't want" },
    note: {
      es: '不要 + verbo = no + imperativo: 不要走 = no te vayas. Delante de una cosa, «no quiero».',
      en: '不要 + verb = "don\'t…": 不要走 = don\'t go. Before a thing, "I don\'t want".',
    },
  },
  {
    id: 's-wo-buyao-zhege',
    hanzi: '我不要这个。',
    pinyin: 'wǒ bú yào zhè ge',
    kind: 'sentence',
    tokens: ['我', '不要', '这个'],
    meaning: { es: 'Este no lo quiero.', en: "I don't want this one." },
  },
  // ── 200 对不起 (course word) ─────────────────────────────
  {
    id: 's-duibuqi-wo-lai-wan-le',
    hanzi: '对不起，我来晚了。',
    pinyin: 'duì bu qǐ wǒ lái wǎn le',
    kind: 'sentence',
    tokens: ['对不起', '我', '来', '晚', '了'],
    meaning: { es: 'Perdón por llegar tarde.', en: "Sorry I'm late." },
  },
  // ── 201 问 ───────────────────────────────────────────────
  {
    id: 'wen-ask',
    hanzi: '问',
    pinyin: 'wèn',
    kind: 'word',
    meaning: { es: 'preguntar', en: 'to ask' },
    note: {
      es: 'Una boca 口 en una puerta 门: piensa en alguien que se asoma a preguntar.',
      en: 'A mouth 口 in a doorway 门: think of someone popping their head in to ask.',
    },
  },
  {
    id: 's-ni-wen-ta-ba',
    hanzi: '你问他吧。',
    pinyin: 'nǐ wèn tā ba',
    kind: 'sentence',
    tokens: ['你', '问', '他', '吧'],
    meaning: { es: 'Pregúntale a él.', en: 'Ask him.' },
  },
  // ── 202 离开 ─────────────────────────────────────────────
  {
    id: 'likai',
    hanzi: '离开',
    pinyin: 'lí kāi',
    kind: 'word',
    meaning: { es: 'irse, marcharse (de)', en: 'to leave' },
    note: {
      es: '离 (separarse) + 开 (apartarse). El sitio va detrás: 离开中国 = irse de China.',
      en: '离 (part from) + 开 (away). The place goes after it: 离开中国 = leave China.',
    },
  },
  {
    id: 's-ta-yijing-likai-le',
    hanzi: '他已经离开了。',
    pinyin: 'tā yǐ jīng lí kāi le',
    kind: 'sentence',
    tokens: ['他', '已经', '离开', '了'],
    meaning: { es: 'Ya se ha ido.', en: "He's already left." },
  },
  // ── 204 一定 ─────────────────────────────────────────────
  {
    id: 'yiding',
    hanzi: '一定',
    pinyin: 'yí dìng',
    kind: 'word',
    meaning: { es: 'seguro, sin falta', en: 'definitely, for sure' },
    note: {
      es: '一 (uno) + 定 (fijado): decidido. 一 se dice yí porque 定 es de cuarto tono.',
      en: '一 (one) + 定 (fixed): settled. 一 is said yí before the fourth tone of 定.',
    },
  },
  {
    id: 's-wo-yiding-lai',
    hanzi: '我一定来。',
    pinyin: 'wǒ yí dìng lái',
    kind: 'sentence',
    tokens: ['我', '一定', '来'],
    meaning: { es: 'Vengo sin falta.', en: "I'll definitely come." },
  },
  // ── 205 起 ───────────────────────────────────────────────
  {
    id: 'qi-rise',
    hanzi: '起',
    pinyin: 'qǐ',
    kind: 'word',
    meaning: { es: 'levantarse (de la cama)', en: 'to get up (out of bed)' },
    note: {
      es: '走 (andar) + 己: ponerse en marcha. Lo verás en 一起, 起来 y 对不起.',
      en: '走 (walk) + 己: getting going. You will find it in 一起, 起来 and 对不起.',
    },
  },
  {
    id: 's-wo-qi-wan-le',
    hanzi: '我起晚了。',
    pinyin: 'wǒ qǐ wǎn le',
    kind: 'sentence',
    tokens: ['我', '起', '晚', '了'],
    meaning: { es: 'Me he dormido.', en: 'I overslept.' },
  },
  // ── 206 还是 ─────────────────────────────────────────────
  {
    id: 'haishi',
    hanzi: '还是',
    pinyin: 'hái shi',
    kind: 'word',
    meaning: { es: 'o (en preguntas); todavía', en: 'or (in questions); still' },
    note: {
      es: 'Para preguntar «¿A o B?» se usa 还是. Fuera de preguntas también es «mejor»: 还是走吧 = mejor vámonos.',
      en: 'To ask "A or B?" use 还是. Outside questions it also means "better": 还是走吧 = we\'d better go.',
    },
  },
  {
    id: 's-cha-haishi-pijiu',
    hanzi: '茶还是啤酒？',
    pinyin: 'chá hái shi pí jiǔ',
    kind: 'sentence',
    tokens: ['茶', '还是', '啤酒'],
    meaning: { es: '¿Té o cerveza?', en: 'Tea or beer?' },
  },
  // ── 207 发现 ─────────────────────────────────────────────
  {
    id: 'faxian',
    hanzi: '发现',
    pinyin: 'fā xiàn',
    kind: 'word',
    meaning: { es: 'descubrir, darse cuenta', en: 'to discover, to realize' },
    note: {
      es: '发 (sacar) + 现 (aparecer): que algo salga a la luz.',
      en: '发 (bring out) + 现 (appear): bringing something to light.',
    },
  },
  {
    id: 's-wo-faxian-wo-cuo-le',
    hanzi: '我发现我错了。',
    pinyin: 'wǒ fā xiàn wǒ cuò le',
    kind: 'sentence',
    tokens: ['我', '发现', '我', '错', '了'],
    meaning: { es: 'Me he dado cuenta de que me equivocaba.', en: 'I realized I was wrong.' },
  },
  // ── 209 住 ───────────────────────────────────────────────
  {
    id: 'zhu-live',
    hanzi: '住',
    pinyin: 'zhù',
    kind: 'word',
    meaning: { es: 'vivir (en un sitio); alojarse', en: 'to live, to stay' },
    note: {
      es: '亻 (persona) + 主 (dueño): piensa en la persona que es dueña de su sitio. Se dice 住在 + lugar.',
      en: '亻 (person) + 主 (master): think of a person who is master of their place. Say 住在 + place.',
    },
  },
  {
    id: 's-ni-zhu-zai-nar',
    hanzi: '你住在哪儿？',
    pinyin: 'nǐ zhù zài nǎ r',
    kind: 'sentence',
    tokens: ['你', '住', '在', '哪儿'],
    meaning: { es: '¿Dónde vives?', en: 'Where do you live?' },
  },
  // ── 210 件 ───────────────────────────────────────────────
  {
    id: 'jian-item',
    hanzi: '件',
    pinyin: 'jiàn',
    kind: 'word',
    meaning: { es: '(clasificador de prendas y asuntos)', en: '(measure word for clothes, matters)' },
    note: {
      es: 'Para prendas de arriba y para asuntos: 一件衣服 = una prenda, 一件事 = un asunto.',
      en: 'For tops and for matters: 一件衣服 = a piece of clothing, 一件事 = a matter.',
    },
  },
  {
    id: 's-wo-you-jian-shi-xiang-wen-ni',
    hanzi: '我有件事想问你。',
    pinyin: 'wǒ yǒu jiàn shì xiǎng wèn nǐ',
    kind: 'sentence',
    tokens: ['我', '有', '件', '事', '想', '问', '你'],
    meaning: { es: 'Quería preguntarte una cosa.', en: "There's something I want to ask you." },
    note: {
      es: '有件事 = 有一件事: al hablar, el 一 se cae.',
      en: '有件事 = 有一件事: in speech the 一 drops out.',
    },
  },
  // ── 211 正 ───────────────────────────────────────────────
  {
    id: 'zheng-just',
    hanzi: '正',
    pinyin: 'zhèng',
    kind: 'word',
    meaning: { es: 'justo (ahora); recto', en: 'just (now); straight' },
    note: {
      es: '正 + verbo = justo en ese momento. Tiene cinco trazos, y en China se usa para contar votos de cinco en cinco.',
      en: '正 + verb = right at that moment. It has five strokes, and in China it is used to tally votes in fives.',
    },
  },
  {
    id: 's-wo-zheng-yao-zou',
    hanzi: '我正要走。',
    pinyin: 'wǒ zhèng yào zǒu',
    kind: 'sentence',
    tokens: ['我', '正', '要', '走'],
    meaning: { es: 'Justo me iba.', en: 'I was just leaving.' },
  },
  // ── 212 而且 ─────────────────────────────────────────────
  {
    id: 'erqie',
    hanzi: '而且',
    pinyin: 'ér qiě',
    kind: 'word',
    meaning: { es: 'y además', en: "and also, what's more" },
    note: {
      es: 'Añade un punto a favor: 不但…，而且… = no solo…, sino también…',
      en: 'Adds one more point: 不但…，而且… = not only…, but also…',
    },
  },
  {
    id: 's-jiaozi-hen-haochi-erqie-bu-gui',
    hanzi: '饺子很好吃，而且不贵。',
    pinyin: 'jiǎo zi hěn hǎo chī ér qiě bú guì',
    kind: 'sentence',
    tokens: ['饺子', '很', '好吃', '而且', '不', '贵'],
    meaning: {
      es: 'Los jiaozi están muy buenos, y encima no son caros.',
      en: "The dumplings are great, and they're not expensive either.",
    },
  },
  // ── 214 必须 ─────────────────────────────────────────────
  {
    id: 'bixu',
    hanzi: '必须',
    pinyin: 'bì xū',
    kind: 'word',
    meaning: { es: 'tener que', en: 'must, have to' },
    note: {
      es: 'Más fuerte que 应该: aquí no hay elección.',
      en: 'Stronger than 应该: there is no choice.',
    },
  },
  {
    id: 's-wo-bixu-zou-le',
    hanzi: '我必须走了。',
    pinyin: 'wǒ bì xū zǒu le',
    kind: 'sentence',
    tokens: ['我', '必须', '走', '了'],
    meaning: { es: 'Me tengo que ir.', en: 'I have to go.' },
  },
  // ── 215 意思 ─────────────────────────────────────────────
  {
    id: 'yisi',
    hanzi: '意思',
    pinyin: 'yì si',
    kind: 'word',
    meaning: { es: 'significado, sentido', en: 'meaning' },
    note: {
      es: 'Pregunta salvavidas: …是什么意思？ = ¿qué significa…? Y 有意思 = interesante.',
      en: 'A lifesaver: …是什么意思？ = what does … mean? And 有意思 = interesting.',
    },
  },
  {
    id: 's-shenme-yisi',
    hanzi: '什么意思？',
    pinyin: 'shén me yì si',
    kind: 'sentence',
    tokens: ['什么', '意思'],
    meaning: { es: '¿Qué quieres decir?', en: 'What do you mean?' },
  },
  // ── 216 放 ───────────────────────────────────────────────
  {
    id: 'fang-put',
    hanzi: '放',
    pinyin: 'fàng',
    kind: 'word',
    meaning: { es: 'poner, dejar', en: 'to put, to place' },
    note: {
      es: 'También es soltar: 放心 = «soltar el corazón», quedarse tranquilo.',
      en: 'It also means let go: 放心 = "let the heart go", stop worrying.',
    },
  },
  {
    id: 's-fang-zher-ba',
    hanzi: '放这儿吧。',
    pinyin: 'fàng zhè r ba',
    kind: 'sentence',
    tokens: ['放', '这儿', '吧'],
    meaning: { es: 'Déjalo aquí.', en: 'Put it here.' },
  },
  // ── 217 不错 ─────────────────────────────────────────────
  {
    id: 'bucuo',
    hanzi: '不错',
    pinyin: 'bú cuò',
    kind: 'word',
    meaning: { es: 'nada mal, bastante bien', en: 'not bad, pretty good' },
    note: {
      es: 'Literalmente «no equivocado». Es un elogio de verdad, como nuestro «no está nada mal».',
      en: 'Literally "not wrong". A real compliment, like "not bad at all".',
    },
  },
  {
    id: 's-zhege-bucuo',
    hanzi: '这个不错！',
    pinyin: 'zhè ge bú cuò',
    kind: 'sentence',
    tokens: ['这个', '不错'],
    meaning: { es: '¡Este no está nada mal!', en: "This one's pretty good!" },
  },
  // ── 218 肯定 ─────────────────────────────────────────────
  {
    id: 'kending',
    hanzi: '肯定',
    pinyin: 'kěn dìng',
    kind: 'word',
    meaning: { es: 'seguro, sin duda', en: 'definitely, surely' },
    note: {
      es: 'Para lo que das por hecho. Como respuesta, 肯定！ = ¡fijo!',
      en: 'For what you take for granted. As a reply, 肯定！ = for sure!',
    },
  },
  {
    id: 's-ta-kending-zhidao',
    hanzi: '他肯定知道。',
    pinyin: 'tā kěn dìng zhī dao',
    kind: 'sentence',
    tokens: ['他', '肯定', '知道'],
    meaning: { es: 'Seguro que lo sabe.', en: 'He definitely knows.' },
  },
  // ── 219 电话 ─────────────────────────────────────────────
  {
    id: 'dianhua',
    hanzi: '电话',
    pinyin: 'diàn huà',
    kind: 'word',
    meaning: { es: 'teléfono; llamada', en: 'phone; phone call' },
    note: {
      es: '电 (electricidad) + 话 (habla): «habla eléctrica». 打电话 = llamar por teléfono.',
      en: '电 (electric) + 话 (speech): "electric speech". 打电话 = make a phone call.',
    },
  },
  {
    id: 's-ni-dianhua-duoshao',
    hanzi: '你电话多少？',
    pinyin: 'nǐ diàn huà duō shao',
    kind: 'sentence',
    tokens: ['你', '电话', '多少'],
    meaning: { es: '¿Cuál es tu número?', en: "What's your number?" },
  },
  // ── 220 为了 ─────────────────────────────────────────────
  {
    id: 'weile',
    hanzi: '为了',
    pinyin: 'wèi le',
    kind: 'word',
    meaning: { es: 'para, por', en: 'for, in order to' },
    note: {
      es: 'Explica el para qué: 为了你 = por ti. Aquí 为 se lee wèi, con cuarto tono.',
      en: 'Gives the purpose: 为了你 = for you. Here 为 is wèi, fourth tone.',
    },
  },
  {
    id: 's-wo-lai-zhongguo-shi-weile-xue-zhongwen',
    hanzi: '我来中国是为了学中文。',
    pinyin: 'wǒ lái Zhōng guó shì wèi le xué Zhōng wén',
    kind: 'sentence',
    tokens: ['我', '来', '中国', '是', '为了', '学', '中文'],
    meaning: { es: 'He venido a China para aprender chino.', en: 'I came to China to learn Chinese.' },
  },
  // ── 221 搞 ───────────────────────────────────────────────
  {
    id: 'gao-do',
    hanzi: '搞',
    pinyin: 'gǎo',
    kind: 'word',
    meaning: { es: 'hacer, montar (coloquial)', en: 'to do, to be up to (casual)' },
    note: {
      es: 'Verbo comodín de la calle: 搞错 = equivocarse, 搞定 = dejarlo resuelto.',
      en: 'A casual all-purpose verb: 搞错 = get it wrong, 搞定 = get it sorted.',
    },
  },
  {
    id: 's-zenme-gao-de',
    hanzi: '怎么搞的？',
    pinyin: 'zěn me gǎo de',
    kind: 'sentence',
    tokens: ['怎么', '搞', '的'],
    meaning: { es: '¿Pero cómo ha pasado esto?', en: 'How did this happen?' },
  },
  // ── 222 棒 ───────────────────────────────────────────────
  {
    id: 'bang-great',
    hanzi: '棒',
    pinyin: 'bàng',
    kind: 'word',
    meaning: { es: 'genial', en: 'great, awesome' },
    note: {
      es: 'Literalmente «palo» (lleva 木, madera), pero todo el mundo lo usa para decir «¡genial!».',
      en: 'Literally "stick" (it has 木, wood), but everyone uses it for "awesome!".',
    },
  },
  {
    id: 's-tai-bang-le',
    hanzi: '太棒了！',
    pinyin: 'tài bàng le',
    kind: 'sentence',
    tokens: ['太', '棒', '了'],
    meaning: { es: '¡Genial!', en: 'Awesome!' },
  },
  // ── 223 第一 ─────────────────────────────────────────────
  {
    id: 'diyi',
    hanzi: '第一',
    pinyin: 'dì yī',
    kind: 'word',
    meaning: { es: 'primero', en: 'first' },
    note: {
      es: '第 + número = ordinal: 第一, 第二, 第三. Aquí 一 no cambia de tono: dì yī.',
      en: '第 + number = ordinal: 第一, 第二, 第三. Here 一 keeps its first tone: dì yī.',
    },
  },
  {
    id: 's-wo-diyi-ci-lai-zhongguo',
    hanzi: '我第一次来中国。',
    pinyin: 'wǒ dì yī cì lái Zhōng guó',
    kind: 'sentence',
    tokens: ['我', '第一', '次', '来', '中国'],
    meaning: { es: 'Es mi primera vez en China.', en: "It's my first time in China." },
  },
  // ── 224 妈 (course word) ─────────────────────────────────
  {
    id: 's-ma-wo-huilai-le',
    hanzi: '妈，我回来了！',
    pinyin: 'mā wǒ huí lai le',
    kind: 'sentence',
    tokens: ['妈', '我', '回来', '了'],
    meaning: { es: '¡Mamá, ya estoy en casa!', en: "Mom, I'm home!" },
  },
  // ── 225 地 ───────────────────────────────────────────────
  {
    id: 'de-adverbial',
    hanzi: '地',
    pinyin: 'de',
    kind: 'word',
    meaning: { es: '(une modo y verbo), -mente', en: '(links manner to verb), -ly' },
    note: {
      es: '慢慢地说 = hablar despacio. Suena igual que 的. Cuando es «tierra, suelo» se lee dì, como en 地铁.',
      en: '慢慢地说 = speak slowly. Sounds just like 的. When it means "ground" it is dì, as in 地铁.',
    },
  },
  {
    id: 's-qing-manman-de-shuo',
    hanzi: '请慢慢地说。',
    pinyin: 'qǐng màn màn de shuō',
    kind: 'sentence',
    tokens: ['请', '慢慢', '地', '说'],
    meaning: { es: 'Habla despacio, por favor.', en: 'Please speak slowly.' },
  },
  // ── 226 进 ───────────────────────────────────────────────
  {
    id: 'jin-enter',
    hanzi: '进',
    pinyin: 'jìn',
    kind: 'word',
    meaning: { es: 'entrar', en: 'to enter, come in' },
    note: {
      es: 'Lleva 辶 (caminar), como 这 y 远. 进来 = entra (hacia aquí), 进去 = entra (hacia allí).',
      en: 'It has 辶 (walking), like 这 and 远. 进来 = come in, 进去 = go in.',
    },
  },
  {
    id: 's-qing-jin',
    hanzi: '请进！',
    pinyin: 'qǐng jìn',
    kind: 'sentence',
    tokens: ['请', '进'],
    meaning: { es: '¡Adelante!', en: 'Come in!' },
  },
  // ── 227 那样 ─────────────────────────────────────────────
  {
    id: 'nayang',
    hanzi: '那样',
    pinyin: 'nà yàng',
    kind: 'word',
    meaning: { es: 'así, de esa manera', en: 'like that, that way' },
    note: {
      es: '那 (eso) + 样 (forma): «de esa forma». Su pareja es 这样 = así, de esta manera.',
      en: '那 (that) + 样 (way): "that way". Its partner is 这样 = like this.',
    },
  },
  {
    id: 's-bie-nayang-shuo',
    hanzi: '别那样说。',
    pinyin: 'bié nà yàng shuō',
    kind: 'sentence',
    tokens: ['别', '那样', '说'],
    meaning: { es: 'No digas eso.', en: "Don't say that." },
  },
  // ── 228 大家 ─────────────────────────────────────────────
  {
    id: 'dajia',
    hanzi: '大家',
    pinyin: 'dà jiā',
    kind: 'word',
    meaning: { es: 'todos, todo el mundo', en: 'everyone' },
    note: {
      es: 'Literalmente «la gran familia»: todos los presentes.',
      en: 'Literally "the big family": everyone here.',
    },
  },
  {
    id: 's-dajia-hao',
    hanzi: '大家好！',
    pinyin: 'dà jiā hǎo',
    kind: 'sentence',
    tokens: ['大家', '好'],
    meaning: { es: '¡Hola a todos!', en: 'Hi, everyone!' },
  },
  // ── 229 新 ───────────────────────────────────────────────
  {
    id: 'xin-new',
    hanzi: '新',
    pinyin: 'xīn',
    kind: 'word',
    meaning: { es: 'nuevo', en: 'new' },
    note: {
      es: '新年快乐 = feliz año nuevo. Su contrario: 旧 para cosas, 老 para amigos de siempre.',
      en: '新年快乐 = Happy New Year. Its opposite: 旧 for things, 老 for old friends.',
    },
  },
  {
    id: 's-wo-you-xin-gongzuo-le',
    hanzi: '我有新工作了！',
    pinyin: 'wǒ yǒu xīn gōng zuò le',
    kind: 'sentence',
    tokens: ['我', '有', '新', '工作', '了'],
    meaning: { es: '¡Tengo trabajo nuevo!', en: "I've got a new job!" },
  },
  // ── 230 您 ───────────────────────────────────────────────
  {
    id: 'nin',
    hanzi: '您',
    pinyin: 'nín',
    kind: 'word',
    meaning: { es: 'usted', en: 'you (polite)' },
    note: {
      es: '你 con un 心 (corazón) debajo: el «tú» con respeto, nuestro «usted».',
      en: '你 with a 心 (heart) underneath: "you", said with respect.',
    },
  },
  {
    id: 's-xiexie-nin',
    hanzi: '谢谢您！',
    pinyin: 'xiè xie nín',
    kind: 'sentence',
    tokens: ['谢谢', '您'],
    meaning: { es: '¡Se lo agradezco!', en: 'Thank you very much!' },
  },
  // ── 231 向 ───────────────────────────────────────────────
  {
    id: 'xiang-toward',
    hanzi: '向',
    pinyin: 'xiàng',
    kind: 'word',
    meaning: { es: 'hacia; a (alguien)', en: 'toward; to (someone)' },
    note: {
      es: 'Marca hacia dónde o hacia quién: 向前走 = sigue recto, 向你道歉 = pedirte perdón.',
      en: 'Marks where or who something is aimed at: 向前走 = go straight on, 向你道歉 = apologize to you.',
    },
  },
  {
    id: 's-wo-xiang-ni-daoqian',
    hanzi: '我向你道歉。',
    pinyin: 'wǒ xiàng nǐ dào qiàn',
    kind: 'sentence',
    tokens: ['我', '向', '你', '道歉'],
    meaning: { es: 'Te pido perdón.', en: 'I owe you an apology.' },
  },
  // ── 232 一些 ─────────────────────────────────────────────
  {
    id: 'yixie',
    hanzi: '一些',
    pinyin: 'yì xiē',
    kind: 'word',
    meaning: { es: 'algunos, un poco de', en: 'some, a few' },
    note: {
      es: '一 + 些: «unos cuantos». 一 se dice yì porque 些 es de primer tono.',
      en: '一 + 些: "a few". 一 is said yì before the first tone of 些.',
    },
  },
  {
    id: 's-wo-mai-le-yixie-dongxi',
    hanzi: '我买了一些东西。',
    pinyin: 'wǒ mǎi le yì xiē dōng xi',
    kind: 'sentence',
    tokens: ['我', '买', '了', '一些', '东西'],
    meaning: { es: 'He comprado algunas cosas.', en: 'I bought a few things.' },
  },
  // ── 233 三 (course word) ─────────────────────────────────
  {
    id: 's-san-dian-jian',
    hanzi: '三点见！',
    pinyin: 'sān diǎn jiàn',
    kind: 'sentence',
    tokens: ['三', '点', '见'],
    meaning: { es: '¡Nos vemos a las tres!', en: 'See you at three!' },
  },
  // ── 234 那里 ─────────────────────────────────────────────
  {
    id: 'nali-there',
    hanzi: '那里',
    pinyin: 'nà lǐ',
    kind: 'word',
    meaning: { es: 'allí, ahí', en: 'there' },
    note: {
      es: 'Lo mismo que 那儿. En el norte se oye más 那儿; en el sur y por escrito, 那里.',
      en: 'Same as 那儿. Northerners lean toward 那儿; the south and written Chinese prefer 那里.',
    },
  },
  {
    id: 's-nali-ren-henduo',
    hanzi: '那里人很多。',
    pinyin: 'nà lǐ rén hěn duō',
    kind: 'sentence',
    tokens: ['那里', '人', '很多'],
    meaning: { es: 'Allí hay mucha gente.', en: "It's really crowded there." },
  },
  // ── 235 以为 ─────────────────────────────────────────────
  {
    id: 'yiwei',
    hanzi: '以为',
    pinyin: 'yǐ wéi',
    kind: 'word',
    meaning: { es: 'creer (por error)', en: 'to (wrongly) think' },
    note: {
      es: 'Para lo que creías y no era: 我以为… = creía que… (y me equivoqué).',
      en: 'For what you thought and got wrong: 我以为… = I thought… (but no).',
    },
  },
  {
    id: 's-wo-yiwei-ni-bu-lai-le',
    hanzi: '我以为你不来了。',
    pinyin: 'wǒ yǐ wéi nǐ bù lái le',
    kind: 'sentence',
    tokens: ['我', '以为', '你', '不', '来', '了'],
    meaning: { es: 'Creía que ya no venías.', en: "I thought you weren't coming." },
  },
  // ── 236 高兴 ─────────────────────────────────────────────
  {
    id: 'gaoxing',
    hanzi: '高兴',
    pinyin: 'gāo xìng',
    kind: 'word',
    meaning: { es: 'contento', en: 'happy, glad' },
    note: {
      es: '高 (alto) + 兴 (ánimo): el ánimo por las nubes. 很高兴认识你 = encantado de conocerte.',
      en: '高 (high) + 兴 (spirits): in high spirits. 很高兴认识你 = nice to meet you.',
    },
  },
  {
    id: 's-wo-jintian-hen-gaoxing',
    hanzi: '我今天很高兴！',
    pinyin: 'wǒ jīn tiān hěn gāo xìng',
    kind: 'sentence',
    tokens: ['我', '今天', '很', '高兴'],
    meaning: { es: '¡Hoy estoy muy contento!', en: "I'm really happy today!" },
  },
  // ── 237 嘛 ───────────────────────────────────────────────
  {
    id: 'ma-obvious',
    hanzi: '嘛',
    pinyin: 'ma',
    kind: 'word',
    meaning: { es: '(partícula: «es obvio»)', en: '(particle: "obviously")' },
    note: {
      es: 'Suena como 吗, pero no pregunta: subraya lo evidente o anima. 快点嘛！ = ¡venga, date prisa!',
      en: 'Sounds like 吗 but asks nothing: it stresses the obvious, or coaxes. 快点嘛！ = come on, hurry up!',
    },
  },
  {
    id: 's-wo-jiu-shuo-ma',
    hanzi: '我就说嘛！',
    pinyin: 'wǒ jiù shuō ma',
    kind: 'sentence',
    tokens: ['我', '就', '说', '嘛'],
    meaning: { es: '¡Ya lo decía yo!', en: 'I told you so!' },
  },
  // ── 238 老 ───────────────────────────────────────────────
  {
    id: 'lao-old',
    hanzi: '老',
    pinyin: 'lǎo',
    kind: 'word',
    meaning: { es: 'viejo, mayor', en: 'old' },
    note: {
      es: 'Es respetuoso: 老师 = profesor. Delante de un apellido, 老王 = «el bueno de Wang».',
      en: 'It is respectful: 老师 = teacher. Before a surname, 老王 = "good old Wang".',
    },
  },
  {
    id: 's-wo-lao-le',
    hanzi: '我老了。',
    pinyin: 'wǒ lǎo le',
    kind: 'sentence',
    tokens: ['我', '老', '了'],
    meaning: { es: 'Me hago mayor.', en: "I'm getting old." },
  },
  // ── 239 位 ───────────────────────────────────────────────
  {
    id: 'wei-polite',
    hanzi: '位',
    pinyin: 'wèi',
    kind: 'word',
    meaning: { es: '(clasificador cortés de personas)', en: '(polite measure word for people)' },
    note: {
      es: '亻 (persona) + 立 (de pie): una persona en su sitio. Es lo primero que te preguntan en un restaurante.',
      en: '亻 (person) + 立 (stand): a person in their place. The first thing a restaurant asks you.',
    },
  },
  {
    id: 's-ji-wei',
    hanzi: '几位？',
    pinyin: 'jǐ wèi',
    kind: 'sentence',
    tokens: ['几', '位'],
    meaning: { es: '¿Cuántos son?', en: 'How many in your party?' },
  },
  // ── 240 过来 ─────────────────────────────────────────────
  {
    id: 'guolai',
    hanzi: '过来',
    pinyin: 'guò lai',
    kind: 'word',
    meaning: { es: 'venir (hacia aquí)', en: 'to come over' },
    note: {
      es: '过 (cruzar) + 来 (hacia aquí): cruzar hasta donde estoy yo.',
      en: '过 (cross) + 来 (toward here): come across to where I am.',
    },
  },
  {
    id: 's-ni-guolai-yixia',
    hanzi: '你过来一下。',
    pinyin: 'nǐ guò lai yí xià',
    kind: 'sentence',
    tokens: ['你', '过来', '一下'],
    meaning: { es: 'Ven un momento.', en: 'Come here a second.' },
  },
  // ── 241 掉 ───────────────────────────────────────────────
  {
    id: 'diao-drop',
    hanzi: '掉',
    pinyin: 'diào',
    kind: 'word',
    meaning: { es: 'caerse', en: 'to drop, to fall' },
    note: {
      es: 'Algo que se cae: 手机掉了 = se me ha caído el móvil. Tras un verbo, «del todo»: 忘掉 = olvidar por completo.',
      en: 'Something falls: 手机掉了 = I dropped my phone. After a verb, "away": 忘掉 = forget completely.',
    },
  },
  {
    id: 's-ni-de-qian-diao-le',
    hanzi: '你的钱掉了！',
    pinyin: 'nǐ de qián diào le',
    kind: 'sentence',
    tokens: ['你', '的', '钱', '掉', '了'],
    meaning: { es: '¡Se te ha caído el dinero!', en: 'You dropped your money!' },
  },
  // ── 242 先 ───────────────────────────────────────────────
  {
    id: 'xian-first',
    hanzi: '先',
    pinyin: 'xiān',
    kind: 'word',
    meaning: { es: 'primero, antes', en: 'first, before' },
    note: {
      es: 'Va antes del verbo: 你先走 = ve tú delante. 先生 = señor, literalmente «nacido antes».',
      en: 'Goes before the verb: 你先走 = you go first. 先生 = Mr, literally "born before".',
    },
  },
  {
    id: 's-ni-xian-chi-ba',
    hanzi: '你先吃吧。',
    pinyin: 'nǐ xiān chī ba',
    kind: 'sentence',
    tokens: ['你', '先', '吃', '吧'],
    meaning: { es: 'Empieza tú a comer.', en: 'Go ahead and eat.' },
  },
  // ── 243 等等 ─────────────────────────────────────────────
  {
    id: 'dengdeng',
    hanzi: '等等',
    pinyin: 'děng deng',
    kind: 'word',
    meaning: { es: '¡espera!; etcétera', en: 'wait!; and so on' },
    note: {
      es: 'Dicho en voz alta: ¡espera, espera!, con el segundo 等 átono. Al final de una lista escrita es «etcétera», y entonces los dos van en tercer tono.',
      en: 'Said aloud: wait, wait!, with the second 等 light. At the end of a written list it means "and so on", and then both are third tone.',
    },
  },
  {
    id: 's-dengdeng-wo-bu-mingbai',
    hanzi: '等等，我不明白。',
    pinyin: 'děng deng wǒ bù míng bai',
    kind: 'sentence',
    tokens: ['等等', '我', '不', '明白'],
    meaning: { es: 'Espera, no lo entiendo.', en: "Wait, I don't get it." },
  },
  // ── 244 生活 ─────────────────────────────────────────────
  {
    id: 'shenghuo',
    hanzi: '生活',
    pinyin: 'shēng huó',
    kind: 'word',
    meaning: { es: 'vida (diaria)', en: 'life, daily life' },
    note: {
      es: '生 (nacer) + 活 (vivir): la vida de cada día, con sus horarios y sus compras.',
      en: '生 (be born) + 活 (live): everyday life, with its routines and errands.',
    },
  },
  {
    id: 's-wo-xihuan-zheli-de-shenghuo',
    hanzi: '我喜欢这里的生活。',
    pinyin: 'wǒ xǐ huan zhè lǐ de shēng huó',
    kind: 'sentence',
    tokens: ['我', '喜欢', '这里', '的', '生活'],
    meaning: { es: 'Me gusta la vida aquí.', en: 'I like life here.' },
  },
  // ── 246 买 ───────────────────────────────────────────────
  {
    id: 'mai-buy',
    hanzi: '买',
    pinyin: 'mǎi',
    kind: 'word',
    meaning: { es: 'comprar', en: 'to buy' },
    note: {
      es: '买 (mǎi, tercer tono) = comprar; 卖 (mài, cuarto tono, con un 十 encima) = vender.',
      en: '买 (mǎi, third tone) = buy; 卖 (mài, fourth tone, with an extra 十 on top) = sell.',
    },
  },
  {
    id: 's-zai-nar-mai',
    hanzi: '在哪儿买？',
    pinyin: 'zài nǎ r mǎi',
    kind: 'sentence',
    tokens: ['在', '哪儿', '买'],
    meaning: { es: '¿Dónde se compra?', en: 'Where can I buy it?' },
  },
  // ── 247 种 ───────────────────────────────────────────────
  {
    id: 'zhong-kind',
    hanzi: '种',
    pinyin: 'zhǒng',
    kind: 'word',
    meaning: { es: 'tipo, clase', en: 'kind, type' },
    note: {
      es: '这种 = este tipo. Con cuarto tono, zhòng, es «plantar».',
      en: '这种 = this kind. In the fourth tone, zhòng, it means "to plant".',
    },
    say: '肿',
  },
  {
    id: 's-cha-you-henduo-zhong',
    hanzi: '茶有很多种。',
    pinyin: 'chá yǒu hěn duō zhǒng',
    kind: 'sentence',
    tokens: ['茶', '有', '很多', '种'],
    meaning: { es: 'Hay muchos tipos de té.', en: 'There are lots of kinds of tea.' },
  },
  // ── 248 医生 ─────────────────────────────────────────────
  {
    id: 'yisheng',
    hanzi: '医生',
    pinyin: 'yī shēng',
    kind: 'word',
    meaning: { es: 'médico', en: 'doctor' },
    note: {
      es: '医 (curar) + 生 (el de 学生, estudiante). 看医生 = ir al médico.',
      en: '医 (heal) + 生 (as in 学生, student). 看医生 = see a doctor.',
    },
  },
  {
    id: 's-wo-yao-kan-yisheng',
    hanzi: '我要看医生。',
    pinyin: 'wǒ yào kàn yī shēng',
    kind: 'sentence',
    tokens: ['我', '要', '看', '医生'],
    meaning: { es: 'Tengo que ir al médico.', en: 'I need to see a doctor.' },
  },
  // ── 249 最后 ─────────────────────────────────────────────
  {
    id: 'zuihou',
    hanzi: '最后',
    pinyin: 'zuì hòu',
    kind: 'word',
    meaning: { es: 'último; al final', en: 'last; finally' },
    note: {
      es: '最 (lo más) + 后 (detrás): lo que va más atrás de todo.',
      en: '最 (most) + 后 (back): the very back.',
    },
  },
  {
    id: 's-zhe-shi-zuihou-yige',
    hanzi: '这是最后一个。',
    pinyin: 'zhè shì zuì hòu yí ge',
    kind: 'sentence',
    tokens: ['这', '是', '最后', '一个'],
    meaning: { es: 'Es el último.', en: 'This is the last one.' },
  },
  // ── 250 之前 ─────────────────────────────────────────────
  {
    id: 'zhiqian',
    hanzi: '之前',
    pinyin: 'zhī qián',
    kind: 'word',
    meaning: { es: 'antes (de)', en: 'before (that)' },
    note: {
      es: 'Va detrás, no delante: 八点之前 = antes de las ocho, literalmente «las ocho antes».',
      en: 'It goes after the time: 八点之前 = before eight, literally "eight before".',
    },
  },
  {
    id: 's-wo-ba-dian-zhiqian-dao',
    hanzi: '我八点之前到。',
    pinyin: 'wǒ bā diǎn zhī qián dào',
    kind: 'sentence',
    tokens: ['我', '八', '点', '之前', '到'],
    meaning: { es: 'Llego antes de las ocho.', en: "I'll be there before eight." },
  },
  // Examples swapped in after language review B.
  {
    id: 's-wo-mei-qian-le',
    hanzi: '我没钱了。',
    pinyin: 'wǒ méi qián le',
    kind: 'sentence',
    tokens: ['我', '没', '钱', '了'],
    meaning: { es: 'Me he quedado sin dinero.', en: "I'm out of money." },
  },
  {
    id: 's-qing-shuo-man-yidian',
    hanzi: '请说慢一点。',
    pinyin: 'qǐng shuō màn yì diǎn',
    kind: 'sentence',
    tokens: ['请', '说', '慢', '一点'],
    meaning: { es: 'Más despacio, por favor.', en: 'Could you speak more slowly, please?' },
  },
  {
    id: 's-wo-xiang-mama-le',
    hanzi: '我想妈妈了。',
    pinyin: 'wǒ xiǎng mā ma le',
    kind: 'sentence',
    tokens: ['我', '想', '妈妈', '了'],
    meaning: { es: 'Echo de menos a mamá.', en: 'I miss my mom.' },
  },
  {
    id: 's-baba-bu-zai-jia',
    hanzi: '爸爸不在家。',
    pinyin: 'bà ba bú zài jiā',
    kind: 'sentence',
    tokens: ['爸爸', '不', '在', '家'],
    meaning: { es: 'Papá no está en casa.', en: "Dad isn't home." },
  },
  {
    id: 's-wo-yizhi-zai-deng-ni',
    hanzi: '我一直在等你。',
    pinyin: 'wǒ yì zhí zài děng nǐ',
    kind: 'sentence',
    tokens: ['我', '一直', '在', '等', '你'],
    meaning: { es: 'Te he estado esperando todo el rato.', en: "I've been waiting for you all this time." },
  },
  {
    id: 's-wo-jintian-bu-xiang-qu',
    hanzi: '我今天不想去。',
    pinyin: 'wǒ jīn tiān bù xiǎng qù',
    kind: 'sentence',
    tokens: ['我', '今天', '不', '想', '去'],
    meaning: { es: 'Hoy no me apetece ir.', en: "I don't feel like going today." },
  },
];

export const essentials: Essential[] = [
  { word: 'xuyao', example: 's-ni-xuyao-bangmang-ma' }, // 101 需要 · 你需要帮忙吗？
  { word: 'shide', example: 's-shide-wo-zhidao' }, // 102 是的 · 是的，我知道。
  { word: 'si-die', example: 's-wo-e-si-le' }, // 103 死 · 我饿死了！
  { word: 'ci-times', example: 's-qing-zai-shuo-yi-ci' }, // 104 次 · 请再说一次。
  { word: 'chu-out', example: 's-chu-shenme-shi-le' }, // 105 出 · 出什么事了？
  { word: 'name-so', example: 's-mei-name-gui' }, // 106 那么 · 没那么贵。
  { word: 'gan-do', example: 's-gan-de-hao' }, // 107 干 · 干得好！
  { word: 'nage', example: 's-wo-yao-nage' }, // 108 那个 · 我要那个。
  { word: 'hua-words', example: 's-wo-you-hua-yao-shuo' }, // 111 话 · 我有话要说。
  { word: 'dongxi', example: 's-wo-de-dongxi-ne' }, // 114 东西 · 我的东西呢？
  { word: 'yinggai', example: 's-yinggai-meiwenti' }, // 115 应该 · 应该没问题。
  { word: 'haizi', example: 's-ni-you-haizi-ma' }, // 116 孩子 · 你有孩子吗？
  { word: 'qilai', example: 's-kuai-qilai' }, // 117 起来 · 快起来！
  { word: 'suoyi', example: 's-wo-hen-mang-suoyi-bu-qu' }, // 118 所以 · 我很忙，所以不去。
  { word: 'zhexie', example: 's-zhexie-duoshao-qian' }, // 119 这些 · 这些多少钱？
  { word: 'cai-only', example: 's-wo-xianzai-cai-zhidao' }, // 120 才 · 我现在才知道。
  { word: 'liang', example: 's-lai-liang-bei-pijiu' }, // 121 两 · 来两杯啤酒。
  { word: 'cuo-wrong', example: 's-wo-cuo-le' }, // 122 错 · 我错了。
  { word: 'haiyou', example: 's-haiyou-ma' }, // 123 还有 · 还有吗？
  { word: 'you-again', example: 's-you-xia-yu-le' }, // 124 又 · 又下雨了。
  { word: 'xiao-small', example: 's-zhege-tai-xiao-le' }, // 125 小 · 这个太小了。
  { word: 'zhong-middle', example: 's-wo-yao-zhong-bei' }, // 126 中 · 我要中杯。
  { word: 'jiao-call', example: 's-zhege-jiao-shenme' }, // 127 叫 · 这个叫什么？
  { word: 'en-mm', example: 's-en-hao-ba' }, // 128 嗯 · 嗯，好吧。
  { word: 'gai-should', example: 's-gai-ni-le' }, // 129 该 · 该你了。
  { word: 'deng-wait', example: 's-wo-zai-zher-deng-ni' }, // 130 等 · 我在这儿等你。
  { word: 'wenti', example: 's-you-wenti-ma' }, // 131 问题 · 有问题吗？
  { word: 'yiqi', example: 's-women-yiqi-qu-ba' }, // 132 一起 · 我们一起去吧。
  { word: 'na-take', example: 's-wo-lai-na' }, // 133 拿 · 我来拿。
  { word: 'geng-more', example: 's-zhege-geng-hao' }, // 134 更 · 这个更好。
  { word: 'kaishi', example: 's-women-kaishi-ba' }, // 135 开始 · 我们开始吧。
  { word: 'bang', example: 's-qing-bang-wo' }, // 136 帮 · 请帮我。
  { word: 'da-hit', example: 's-wanshang-wo-da-gei-ni' }, // 137 打 · 晚上我打给你。
  { word: 'ai-love', example: 's-wo-ai-ni' }, // 138 爱 · 我爱你。
  { word: 'dai-bring', example: 's-ni-dai-qian-le-ma' }, // 139 带 · 你带钱了吗？
  { word: 'shijian', example: 's-ni-you-shijian-ma' }, // 140 时间 · 你有时间吗？
  { word: 'nian', example: 's-wo-lai-zhongguo-liang-nian-le' }, // 141 年 · 我来中国两年了。
  { word: 'qing', example: 's-qing-bang-wo' }, // 142 请 · 请帮我。
  { word: 'hui-return', example: 's-wo-mingtian-hui-xibanya' }, // 143 回 · 我明天回西班牙。
  { word: 'gongzuo', example: 's-ni-zuo-shenme-gongzuo' }, // 144 工作 · 你做什么工作？
  { word: 'ranhou', example: 's-ranhou-ne' }, // 145 然后 · 然后呢？
  { word: 'dang-as', example: 's-wo-xiang-dang-laoshi' }, // 146 当 · 我想当老师。
  { word: 'jian-see', example: 's-mingtian-jian' }, // 147 见 · 明天见！
  { word: 'qian', example: 's-wo-mei-qian-le' }, // 148 钱 · 我没钱了。
  { word: 'yiyang', example: 's-wo-gen-ni-yiyang' }, // 150 一样 · 我跟你一样。
  { word: 'shiqing', example: 's-wo-jintian-you-henduo-shiqing' }, // 151 事情 · 我今天有很多事情。
  { word: 'jiushi', example: 's-dui-jiushi-zhege' }, // 152 就是 · 对，就是这个！
  { word: 'chi', example: 's-wo-bu-chi-rou' }, // 153 吃 · 我不吃肉。
  { word: 'suoyou', example: 's-suoyou-ren-dou-zhidao' }, // 154 所有 · 所有人都知道。
  { word: 'kai-open', example: 's-qing-kai-yixia-men' }, // 155 开 · 请开一下门。
  { word: 'yixia', example: 's-qing-deng-yixia' }, // 156 一下 · 请等一下。
  { word: 'jia-home', example: 's-wo-zai-jia' }, // 157 家 · 我在家。
  { word: 'feichang', example: 's-feichang-haochi' }, // 158 非常 · 非常好吃！
  { word: 'kandao', example: 's-wo-kandao-ta-le' }, // 159 看到 · 我看到他了。
  { word: 'xiwang', example: 's-xiwang-ni-xihuan' }, // 160 希望 · 希望你喜欢。
  { word: 'naxie-those', example: 's-naxie-ren-shi-shei' }, // 161 那些 · 那些人是谁？
  { word: 'na-which', example: 's-ni-zai-na' }, // 162 哪 · 你在哪？
  { word: 'dangran', example: 's-dangran-keyi' }, // 163 当然 · 当然可以！
  { word: 'yexu', example: 's-yexu-ta-bu-zhidao' }, // 164 也许 · 也许他不知道。
  { word: 'xing', example: 's-xing-meiwenti' }, // 165 行 · 行，没问题！
  { word: 'pengyou', example: 's-ta-shi-wo-pengyou' }, // 166 朋友 · 他是我朋友。
  { word: 'mama', example: 's-wo-xiang-mama-le' }, // 167 妈妈 · 我想妈妈了。
  { word: 'xiangxin', example: 's-wo-xiangxin-ni' }, // 168 相信 · 我相信你。
  { word: 'qian-front', example: 's-yizhi-wang-qian-zou' }, // 169 前 · 一直往前走。
  { word: 'renwei', example: 's-ni-renwei-ne' }, // 171 认为 · 你认为呢？
  { word: 'zher', example: 's-wo-zai-zher' }, // 173 这儿 · 我在这儿！
  { word: 'jintian', example: 's-wo-jintian-bu-xiang-qu' }, // 174 今天 · 我今天不想去。
  { word: 'mingbai', example: 's-wo-mingbai-le' }, // 175 明白 · 我明白了。
  { word: 'yizhi', example: 's-wo-yizhi-zai-deng-ni' }, // 176 一直 · 我一直在等你。
  { word: 'kankan', example: 's-ni-kankan-zhege' }, // 177 看看 · 你看看这个。
  { word: 'che', example: 's-che-lai-le' }, // 178 车 · 车来了！
  { word: 'difang', example: 's-zhe-shi-shenme-difang' }, // 181 地方 · 这是什么地方？
  { word: 'buguo', example: 's-hen-haochi-buguo-tai-gui-le' }, // 182 不过 · 很好吃，不过太贵了。
  { word: 'fasheng', example: 's-fasheng-le-shenme' }, // 184 发生 · 发生了什么？
  { word: 'ji', example: 's-xianzai-ji-dian' }, // 185 几 · 现在几点？
  { word: 'huilai', example: 's-ta-huilai-le' }, // 186 回来 · 他回来了。
  { word: 'zhunbei', example: 's-ni-zhunbei-hao-le-ma' }, // 187 准备 · 你准备好了吗？
  { word: 'zhaodao', example: 's-wo-zhaodao-le' }, // 188 找到 · 我找到了！
  { word: 'hou-back', example: 's-wo-yige-xiaoshi-hou-dao' }, // 189 后 · 我一个小时后到。
  { word: 'baba', example: 's-baba-bu-zai-jia' }, // 190 爸爸 · 爸爸不在家。
  { word: 'yiqie', example: 's-yiqie-dou-hao-ma' }, // 191 一切 · 一切都好吗？
  { word: 'baoqian', example: 's-baoqian-wo-buneng-qu' }, // 192 抱歉 · 抱歉，我不能去。
  { word: 'bi-than', example: 's-ta-bi-wo-da' }, // 193 比 · 他比我大。
  { word: 'ganjue', example: 's-wo-ganjue-hen-hao' }, // 194 感觉 · 我感觉很好。
  { word: 'xie-some', example: 's-duo-he-xie-shui-ba' }, // 195 些 · 多喝些水吧。
  { word: 'zhishi-just', example: 's-wo-zhishi-kankan' }, // 196 只是 · 我只是看看。
  { word: 'zenmeyang', example: 's-mingtian-zenmeyang' }, // 197 怎么样 · 明天怎么样？
  { word: 'chulai', example: 's-ni-chulai-ba' }, // 198 出来 · 你出来吧。
  { word: 'buyao', example: 's-wo-buyao-zhege' }, // 199 不要 · 我不要这个。
  { word: 'duibuqi', example: 's-duibuqi-wo-lai-wan-le' }, // 200 对不起 · 对不起，我来晚了。
  { word: 'wen-ask', example: 's-ni-wen-ta-ba' }, // 201 问 · 你问他吧。
  { word: 'likai', example: 's-ta-yijing-likai-le' }, // 202 离开 · 他已经离开了。
  { word: 'yidian', example: 's-qing-shuo-man-yidian' }, // 203 一点 · 请说慢一点。
  { word: 'yiding', example: 's-wo-yiding-lai' }, // 204 一定 · 我一定来。
  { word: 'qi-rise', example: 's-wo-qi-wan-le' }, // 205 起 · 我起晚了。
  { word: 'haishi', example: 's-cha-haishi-pijiu' }, // 206 还是 · 茶还是啤酒？
  { word: 'faxian', example: 's-wo-faxian-wo-cuo-le' }, // 207 发现 · 我发现我错了。
  { word: 'zhu-live', example: 's-ni-zhu-zai-nar' }, // 209 住 · 你住在哪儿？
  { word: 'jian-item', example: 's-wo-you-jian-shi-xiang-wen-ni' }, // 210 件 · 我有件事想问你。
  { word: 'zheng-just', example: 's-wo-zheng-yao-zou' }, // 211 正 · 我正要走。
  { word: 'erqie', example: 's-jiaozi-hen-haochi-erqie-bu-gui' }, // 212 而且 · 饺子很好吃，而且不贵。
  { word: 'bixu', example: 's-wo-bixu-zou-le' }, // 214 必须 · 我必须走了。
  { word: 'yisi', example: 's-shenme-yisi' }, // 215 意思 · 什么意思？
  { word: 'fang-put', example: 's-fang-zher-ba' }, // 216 放 · 放这儿吧。
  { word: 'bucuo', example: 's-zhege-bucuo' }, // 217 不错 · 这个不错！
  { word: 'kending', example: 's-ta-kending-zhidao' }, // 218 肯定 · 他肯定知道。
  { word: 'dianhua', example: 's-ni-dianhua-duoshao' }, // 219 电话 · 你电话多少？
  { word: 'weile', example: 's-wo-lai-zhongguo-shi-weile-xue-zhongwen' }, // 220 为了 · 我来中国是为了学中文。
  { word: 'gao-do', example: 's-zenme-gao-de' }, // 221 搞 · 怎么搞的？
  { word: 'bang-great', example: 's-tai-bang-le' }, // 222 棒 · 太棒了！
  { word: 'diyi', example: 's-wo-diyi-ci-lai-zhongguo' }, // 223 第一 · 我第一次来中国。
  { word: 'ma1', example: 's-ma-wo-huilai-le' }, // 224 妈 · 妈，我回来了！
  { word: 'de-adverbial', example: 's-qing-manman-de-shuo' }, // 225 地 · 请慢慢地说。
  { word: 'jin-enter', example: 's-qing-jin' }, // 226 进 · 请进！
  { word: 'nayang', example: 's-bie-nayang-shuo' }, // 227 那样 · 别那样说。
  { word: 'dajia', example: 's-dajia-hao' }, // 228 大家 · 大家好！
  { word: 'xin-new', example: 's-wo-you-xin-gongzuo-le' }, // 229 新 · 我有新工作了！
  { word: 'nin', example: 's-xiexie-nin' }, // 230 您 · 谢谢您！
  { word: 'xiang-toward', example: 's-wo-xiang-ni-daoqian' }, // 231 向 · 我向你道歉。
  { word: 'yixie', example: 's-wo-mai-le-yixie-dongxi' }, // 232 一些 · 我买了一些东西。
  { word: 'n3', example: 's-san-dian-jian' }, // 233 三 · 三点见！
  { word: 'nali-there', example: 's-nali-ren-henduo' }, // 234 那里 · 那里人很多。
  { word: 'yiwei', example: 's-wo-yiwei-ni-bu-lai-le' }, // 235 以为 · 我以为你不来了。
  { word: 'gaoxing', example: 's-wo-jintian-hen-gaoxing' }, // 236 高兴 · 我今天很高兴！
  { word: 'ma-obvious', example: 's-wo-jiu-shuo-ma' }, // 237 嘛 · 我就说嘛！
  { word: 'lao-old', example: 's-wo-lao-le' }, // 238 老 · 我老了。
  { word: 'wei-polite', example: 's-ji-wei' }, // 239 位 · 几位？
  { word: 'guolai', example: 's-ni-guolai-yixia' }, // 240 过来 · 你过来一下。
  { word: 'diao-drop', example: 's-ni-de-qian-diao-le' }, // 241 掉 · 你的钱掉了！
  { word: 'xian-first', example: 's-ni-xian-chi-ba' }, // 242 先 · 你先吃吧。
  { word: 'dengdeng', example: 's-dengdeng-wo-bu-mingbai' }, // 243 等等 · 等等，我不明白。
  { word: 'shenghuo', example: 's-wo-xihuan-zheli-de-shenghuo' }, // 244 生活 · 我喜欢这里的生活。
  { word: 'mai-buy', example: 's-zai-nar-mai' }, // 246 买 · 在哪儿买？
  { word: 'zhong-kind', example: 's-cha-you-henduo-zhong' }, // 247 种 · 茶有很多种。
  { word: 'yisheng', example: 's-wo-yao-kan-yisheng' }, // 248 医生 · 我要看医生。
  { word: 'zuihou', example: 's-zhe-shi-zuihou-yige' }, // 249 最后 · 这是最后一个。
  { word: 'zhiqian', example: 's-wo-ba-dian-zhiqian-dao' }, // 250 之前 · 我八点之前到。
];
