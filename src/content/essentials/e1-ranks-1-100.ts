import type { Essential, Item } from '../types';

/**
 * Essentials, SUBTLEX-CH frequency ranks 1–100: the most frequent words of spoken Mandarin,
 * in frequency order (factory/work-orders/WO-014-essentials-word-list.md).
 * `items` holds only the words and example sentences the course does not
 * already define; entries may point at course items and course sentences by id.
 * The comment on each entry gives its frequency rank, the word and the example.
 */
export const items: Item[] = [
  // ── words, in rank order ─────────────────────────────────
  {
    id: 'de-possessive',
    hanzi: '的',
    pinyin: 'de',
    kind: 'word',
    meaning: { es: 'de (posesión): 我的 = mío', en: "'s, of: 我的 = my, mine" },
    note: {
      es: 'Es un «de» al revés: el dueño va delante. 妈妈的 = «de mamá»; 我的钱 = «mi dinero».',
      en: "Works like 's: the owner comes first. 妈妈的 = Mom's; 我的钱 = my money.",
    },
  },
  {
    id: 'zhe',
    hanzi: '这',
    pinyin: 'zhè',
    kind: 'word',
    meaning: { es: 'este, esto', en: 'this' },
    note: {
      es: 'Para lo que tienes cerca. 这是… = «esto es…»; delante de un sustantivo lleva un clasificador, muchas veces 个: 这个人.',
      en: 'For what is close to you. 这是… = "this is…"; before a noun it takes a measure word, often 个: 这个人 (this person).',
    },
  },
  {
    id: 'jiu-then',
    hanzi: '就',
    pinyin: 'jiù',
    kind: 'word',
    meaning: { es: 'enseguida, justo', en: 'right away, just' },
    note: {
      es: 'Dice que algo pasa ya o que es justo eso: 马上就来 = «ya voy»; 就这个 = «este mismo». Con 如果, marca la consecuencia en la segunda parte: 如果…就… = «si…, entonces…».',
      en: 'Says it happens right now, or is exactly that: 马上就来 = "coming right away"; 就这个 = "this one, then". With 如果, it marks the result in the second half: 如果…就… = "if…, then…".',
    },
  },
  {
    id: 'shenme',
    hanzi: '什么',
    pinyin: 'shén me',
    kind: 'word',
    meaning: { es: 'qué', en: 'what' },
    note: {
      es: 'Va donde iría la respuesta y el orden no cambia: 你说什么？ es literalmente «tú dices qué».',
      en: 'It sits where the answer would go, and the word order stays put: 你说什么？ is literally "you say what?"',
    },
  },
  {
    id: 'xiang',
    hanzi: '想',
    pinyin: 'xiǎng',
    kind: 'word',
    meaning: { es: 'querer (hacer), pensar', en: 'to want to, to think' },
    note: {
      es: '想 + verbo = «tener ganas de»: 我想喝茶. 想 + persona = «echar de menos»: 我想你. Abajo lleva 心 (corazón).',
      en: '想 + verb = "would like to": 我想喝茶. 想 + person = "to miss": 我想你. Note the 心 (heart) at the bottom.',
    },
  },
  {
    id: 'ba5',
    hanzi: '吧',
    pinyin: 'ba',
    kind: 'word',
    meaning: { es: '¡venga! (propuesta)', en: "let's… (suggestion)" },
    note: {
      es: 'Al final convierte una orden en propuesta: 我们走吧 = «vámonos». En pregunta pide que confirmes: 你是西班牙人吧？ = «eres español, ¿no?».',
      en: 'At the end it turns an order into a suggestion: 我们走吧 = "let\'s go". In a question it asks you to confirm: 你是美国人吧？ = "you\'re American, right?"',
    },
  },
  {
    id: 'na-that',
    hanzi: '那',
    pinyin: 'nà',
    kind: 'word',
    meaning: { es: 'ese, aquel; entonces', en: 'that; then' },
    note: {
      es: 'Lo contrario de 这 (este). Al empezar la frase es «pues» o «entonces»: 那好吧 = «pues vale».',
      en: 'The opposite of 这 (this). At the start of a sentence it means "so" or "then": 那好吧 = "OK then".',
    },
  },
  {
    id: 'dou',
    hanzi: '都',
    pinyin: 'dōu',
    kind: 'word',
    say: '兜',
    meaning: { es: 'todos, los dos', en: 'all, both' },
    note: {
      es: 'Siempre delante del verbo, nunca del sustantivo: 我们都去 = «vamos todos». Leído dū es «capital» (首都).',
      en: 'Always before the verb, never before the noun: 我们都去 = "we\'re all going". Read dū, it means "capital city" (首都).',
    },
  },
  {
    id: 'ge',
    hanzi: '个',
    pinyin: 'gè',
    kind: 'word',
    meaning: { es: 'clasificador general', en: 'general measure word' },
    note: {
      es: 'Entre el número y la cosa va siempre un clasificador, y 个 vale para casi todo: 三个人 = tres personas. Suele sonar átono: ge.',
      en: 'Chinese puts a measure word between a number and a noun, and 个 fits almost anything: 三个人 = three people. It usually sounds toneless: ge.',
    },
  },
  {
    id: 'neng',
    hanzi: '能',
    pinyin: 'néng',
    kind: 'word',
    meaning: { es: 'poder', en: 'can, to be able to' },
    note: {
      es: 'Poder porque es posible o está permitido. Para lo aprendido (nadar, hablar chino) se usa 会.',
      en: '"Can" as in able or allowed. For learned skills (swimming, speaking Chinese) use 会.',
    },
  },
  {
    id: 'mei',
    hanzi: '没',
    pinyin: 'méi',
    kind: 'word',
    meaning: { es: 'no (en pasado); no tener', en: "didn't; not have" },
    note: {
      es: 'El «no» del pasado y de 有: 我没去 = «no fui»; 没钱 = «sin dinero». Para el presente y el futuro, 不.',
      en: 'The "not" for the past and for 有: 我没去 = "I didn\'t go"; 没钱 = "no money". For present and future, use 不.',
    },
  },
  {
    id: 'he-and',
    hanzi: '和',
    pinyin: 'hé',
    kind: 'word',
    meaning: { es: 'y, con', en: 'and, with' },
    note: {
      es: 'Une nombres, no frases: 我和你 = «tú y yo». Entre dos frases, el chino no pone «y».',
      en: 'Joins nouns, not sentences: 我和你 = "you and me". Between two clauses, Chinese simply leaves the "and" out.',
    },
  },
  {
    id: 'tamen',
    hanzi: '他们',
    pinyin: 'tā men',
    kind: 'word',
    meaning: { es: 'ellos', en: 'they, them' },
    note: {
      es: '他 + 们 (plural de personas). Si son todas mujeres se escribe 她们, y suena igual.',
      en: '他 + 们 (plural for people). For a group of women it is written 她们, and sounds the same.',
    },
  },
  {
    id: 'a',
    hanzi: '啊',
    pinyin: 'a',
    kind: 'word',
    meaning: { es: '¡ah! (partícula)', en: 'ah! (particle)' },
    note: {
      es: 'Al final da calor o énfasis: 好 = «vale»; 好啊 = «¡vale, claro!». Solo y con tono es un «¡ah!» de sorpresa.',
      en: 'At the end it adds warmth or emphasis: 好 = "OK"; 好啊 = "sure, sounds good!". On its own, with a tone, it is a surprised "ah!"',
    },
  },
  {
    id: 'hai-still',
    hanzi: '还',
    pinyin: 'hái',
    kind: 'word',
    say: '孩',
    meaning: { es: 'todavía; además', en: 'still; also' },
    note: {
      es: 'Todavía: 我还在 = «sigo aquí». También «además»: 还有 = «y además». Leído huán es «devolver».',
      en: 'Still: 我还在 = "I\'m still here". Also "as well": 还有 = "and also". Read huán, it means "to give back".',
    },
  },
  {
    id: 'ba-object',
    hanzi: '把',
    pinyin: 'bǎ',
    kind: 'word',
    meaning: { es: '(adelanta el objeto)', en: '(brings the object forward)' },
    note: {
      es: 'Pone el objeto antes del verbo para decir qué haces con él: 把茶给我 = «pásame el té». También es el clasificador de cosas con mango: 一把伞 = un paraguas.',
      en: 'Moves the object before the verb, to say what you do with it: 把茶给我 = "pass me the tea". It is also the measure word for things with a handle: 一把伞 = an umbrella.',
    },
  },
  {
    id: 'rang',
    hanzi: '让',
    pinyin: 'ràng',
    kind: 'word',
    meaning: { es: 'dejar; hacer que', en: 'to let; to make' },
    note: {
      es: '让我… = «déjame…»: 让我看看 = «a ver, déjame ver». También «que lo haga otro»: 让他来 = «que venga él».',
      en: '让我… = "let me…": 让我看看 = "let me see". Also "have someone do it": 让他来 = "have him come".',
    },
  },
  {
    id: 'zuo-do',
    hanzi: '做',
    pinyin: 'zuò',
    kind: 'word',
    meaning: { es: 'hacer', en: 'to do, to make' },
    note: {
      es: 'Suena igual que 坐 (sentarse). Para no liarte, piensa en el 亻 (persona) de la izquierda: la persona que hace cosas.',
      en: 'Sounds exactly like 坐 (to sit). To tell them apart, think of the 亻 (person) on the left: a person doing things.',
    },
  },
  {
    id: 'gei',
    hanzi: '给',
    pinyin: 'gěi',
    kind: 'word',
    meaning: { es: 'dar; para, a', en: 'to give; for, to' },
    note: {
      es: '给你 = «toma»; 给我 = «dame». La g es una k sin aire, nunca la g suave de «agua».',
      en: '给你 = "here you go"; 给我 = "give me". Also "for, to": 给妈妈 = "for Mom".',
    },
  },
  {
    id: 'shang',
    hanzi: '上',
    pinyin: 'shàng',
    kind: 'word',
    meaning: { es: 'arriba; subir (a)', en: 'up, on; to get on' },
    note: {
      es: 'Una raya que apunta hacia arriba sobre la línea del suelo. Como verbo es «subir»: 上车 = «subir al coche». Lo contrario es 下.',
      en: 'A stroke pointing up above a ground line. As a verb, "to get on": 上车 = "get in the car". The opposite is 下.',
    },
  },
  {
    id: 'nimen',
    hanzi: '你们',
    pinyin: 'nǐ men',
    kind: 'word',
    meaning: { es: 'vosotros, ustedes', en: 'you (plural)' },
    note: {
      es: '你 + 们. Vale para «vosotros» y para «ustedes»: el chino no hace esa distinción.',
      en: '你 + 们: "you" for more than one person, like "you all" or "you guys".',
    },
  },
  {
    id: 'guo-ever',
    hanzi: '过',
    pinyin: 'guo',
    kind: 'word',
    meaning: { es: 'haber… alguna vez', en: 'have (ever) done' },
    note: {
      es: 'Tras el verbo dice que ya lo has vivido: 我去过中国 = «he estado en China». Como verbo, guò, es «pasar, cruzar».',
      en: 'After a verb it says you have done it at some point: 我去过中国 = "I\'ve been to China". As a verb, guò, it means "to pass, to cross".',
    },
  },
  {
    id: 'de-complement',
    hanzi: '得',
    pinyin: 'de',
    kind: 'word',
    meaning: { es: '(cómo se hace: 说得好)', en: '(how well: 说得好)' },
    note: {
      es: 'Une el verbo con el «qué tal»: 说得很好 = «hablas muy bien». Leído děi es «tener que»: 我得走了 = «me tengo que ir».',
      en: 'Links a verb to how well it is done: 说得很好 = "speaks very well". Read děi, it means "have to": 我得走了 = "I have to go".',
    },
  },
  {
    id: 'kan',
    hanzi: '看',
    pinyin: 'kàn',
    kind: 'word',
    meaning: { es: 'mirar, ver; leer', en: 'to look, to watch; to read' },
    note: {
      es: 'Una mano (手) sobre el ojo (目), como quien se hace visera para mirar lejos. 看书 = leer.',
      en: 'A hand (手) over an eye (目), like shading your eyes to look far away. 看书 = to read.',
    },
  },
  {
    id: 'zhen',
    hanzi: '真',
    pinyin: 'zhēn',
    kind: 'word',
    meaning: { es: 'de verdad; ¡qué…!', en: 'really; so…!' },
    note: {
      es: 'Delante de un adjetivo es «¡qué…!»: 真好吃 = «¡qué rico!». 真的？ = «¿en serio?».',
      en: 'Before an adjective it means "so…!": 真好吃 = "so tasty!". 真的？ = "really?"',
    },
  },
  {
    id: 'zhe-ongoing',
    hanzi: '着',
    pinyin: 'zhe',
    kind: 'word',
    meaning: { es: '(estado que dura: -ando, -ado)', en: '(ongoing state: -ing)' },
    note: {
      es: 'Tras el verbo, la cosa sigue así: 坐着 = «sentado»; 等着 = «esperando». Leído zháo es «lograr»: 睡着 = «dormirse».',
      en: 'After a verb, the state keeps going: 坐着 = "sitting"; 等着 = "waiting". Read zháo, it means "to manage to": 睡着 = "to fall asleep".',
    },
  },
  {
    id: 'shi-matter',
    hanzi: '事',
    pinyin: 'shì',
    kind: 'word',
    meaning: { es: 'asunto, cosa', en: 'matter, thing to do' },
    note: {
      es: 'Algo que pasa o que hay que hacer: 我有事 = «tengo cosas que hacer». 没事 = «no pasa nada».',
      en: 'Something that happens or needs doing: 我有事 = "I\'ve got something on". 没事 = "it\'s nothing, no problem".',
    },
  },
  {
    id: 'ne',
    hanzi: '呢',
    pinyin: 'ne',
    kind: 'word',
    meaning: { es: '¿y…? (partícula)', en: 'and…? (particle)' },
    note: {
      es: 'Devuelve la pregunta: 我很好，你呢？ = «Yo bien, ¿y tú?».',
      en: 'Bounces the question back: 我很好，你呢？ = "I\'m fine, and you?"',
    },
  },
  {
    id: 'ruguo',
    hanzi: '如果',
    pinyin: 'rú guǒ',
    kind: 'word',
    meaning: { es: 'si (condición)', en: 'if' },
    note: {
      es: 'Es el «si» de las condiciones, no el «sí» de afirmar (ese es 对 o 是). Muchas veces cierra con 的话: 如果你忙的话….',
      en: 'The "if" of conditions. It often closes with 的话: 如果你忙的话… = "if you\'re busy…".',
    },
  },
  {
    id: 'zhi-only',
    hanzi: '只',
    pinyin: 'zhǐ',
    kind: 'word',
    say: '纸',
    meaning: { es: 'solo', en: 'only, just' },
    note: {
      es: 'Va delante del verbo: 我只喝茶 = «solo bebo té». Leído zhī es el clasificador de animales: 一只狗 = un perro.',
      en: 'Goes before the verb: 我只喝茶 = "I only drink tea". Read zhī, it is the measure word for animals: 一只狗 = a dog.',
    },
  },
  {
    id: 'bie',
    hanzi: '别',
    pinyin: 'bié',
    kind: 'word',
    meaning: { es: 'no (en órdenes)', en: "don't" },
    note: {
      es: 'El «no» de las órdenes: 别走 = «no te vayas». Equivale a 不要, pero más corto.',
      en: 'The "don\'t" of commands: 别走 = "don\'t go". Same as 不要, only shorter.',
    },
  },
  {
    id: 'o',
    hanzi: '哦',
    pinyin: 'ò',
    kind: 'word',
    meaning: { es: '¡ah! (ya entiendo)', en: 'oh! (I see)' },
    note: {
      es: 'El «ah, vale» de cuando algo te cuadra. Con el tono hacia arriba, ó, es un «¿ah, sí?» de duda.',
      en: 'The "oh, I see" of something clicking. With a rising tone, ó, it is a doubtful "oh, really?"',
    },
  },
  {
    id: 'dan',
    hanzi: '但',
    pinyin: 'dàn',
    kind: 'word',
    meaning: { es: 'pero (forma corta)', en: 'but (short form)' },
    note: {
      es: '但是 recortado. Va al principio de la segunda parte, igual que «pero»: 好吃，但贵.',
      en: '但是 cut short. It opens the second half, just like "but": 好吃，但贵.',
    },
  },
  {
    id: 'bei-passive',
    hanzi: '被',
    pinyin: 'bèi',
    kind: 'word',
    meaning: { es: 'por (pasiva)', en: 'by (passive)' },
    note: {
      es: 'Hace la pasiva, casi siempre para desgracias: 被偷了 = «me lo han robado». Su sentido original es «manta»: por eso lleva 衤 (ropa), y sigue vivo en 被子.',
      en: 'Makes the passive, mostly for bad news: 被偷了 = "got stolen". Its original meaning is "quilt", hence the 衤 (clothing) on the left; it lives on in 被子.',
    },
  },
  {
    id: 'zheyang',
    hanzi: '这样',
    pinyin: 'zhè yàng',
    kind: 'word',
    meaning: { es: 'así', en: 'like this, this way' },
    note: {
      es: '这 (este) + 样 (forma): «de esta forma». 就这样 = «y ya está».',
      en: '这 (this) + 样 (shape, way): "this way". 就这样 = "that\'s it".',
    },
  },
  {
    id: 'li-inside',
    hanzi: '里',
    pinyin: 'lǐ',
    kind: 'word',
    meaning: { es: 'dentro', en: 'in, inside' },
    note: {
      es: 'Va detrás del sitio, al revés que en español: 车里 = «en el coche», literalmente «coche dentro».',
      en: 'Comes after the place, the reverse of English: 车里 = "in the car", literally "car inside".',
    },
  },
  {
    id: 'gen',
    hanzi: '跟',
    pinyin: 'gēn',
    kind: 'word',
    meaning: { es: 'con; seguir', en: 'with; to follow' },
    note: {
      es: '跟我 = «conmigo». A la izquierda lleva un pie (足): 跟 también es «talón» y «seguir los pasos».',
      en: '跟我 = "with me". The foot (足) on the left fits: it also means "heel" and "to follow".',
    },
  },
  {
    id: 'gaosu',
    hanzi: '告诉',
    pinyin: 'gào su',
    kind: 'word',
    meaning: { es: 'decir (a alguien), contar', en: 'to tell' },
    note: {
      es: '说 es hablar; 告诉 es contarle algo a alguien: 告诉我 = «dímelo».',
      en: '说 is to say; 告诉 is to tell someone something: 告诉我 = "tell me".',
    },
  },
  {
    id: 'yinwei',
    hanzi: '因为',
    pinyin: 'yīn wèi',
    kind: 'word',
    meaning: { es: 'porque', en: 'because' },
    note: {
      es: 'Es «porque», no «por qué» (ese es 为什么). Suele ir en pareja con 所以: 因为…所以… = «como…, por eso…».',
      en: '"Because". The question "why?" is 为什么. Often paired with 所以 ("so"): 因为…所以….',
    },
  },
  {
    id: 'ziji',
    hanzi: '自己',
    pinyin: 'zì jǐ',
    kind: 'word',
    meaning: { es: 'uno mismo', en: 'oneself' },
    note: {
      es: 'Detrás de la persona: 我自己 = «yo mismo»; 你自己 = «tú mismo».',
      en: 'After the person: 我自己 = "myself"; 你自己 = "yourself".',
    },
  },
  {
    id: 'zai-again',
    hanzi: '再',
    pinyin: 'zài',
    kind: 'word',
    meaning: { es: 'otra vez, más', en: 'again, more' },
    note: {
      es: 'El 再 de 再见 («otra vez ver»). En el bar: 再来一杯 = «otra, por favor».',
      en: 'The 再 of 再见 (literally "again see"). At the bar: 再来一杯 = "another one, please".',
    },
  },
  {
    id: 'ting',
    hanzi: '听',
    pinyin: 'tīng',
    kind: 'word',
    meaning: { es: 'escuchar, oír', en: 'to listen, to hear' },
    note: {
      es: '听 + 说 = «oír decir»: 听说… = «dicen que…», «me he enterado de que…».',
      en: '听 + 说 = "hear say": 听说… = "I heard that…".',
    },
  },
  {
    id: 'zheli',
    hanzi: '这里',
    pinyin: 'zhè lǐ',
    kind: 'word',
    meaning: { es: 'aquí', en: 'here' },
    note: {
      es: 'Lo mismo que 这儿. En el norte de China se oye más 这儿; en el sur, 这里.',
      en: 'Same as 这儿. Northern speakers tend to say 这儿; southern speakers, 这里.',
    },
  },
  {
    id: 'kuai-fast',
    hanzi: '快',
    pinyin: 'kuài',
    kind: 'word',
    meaning: { es: 'rápido; ¡venga!', en: 'fast; hurry!' },
    note: {
      es: 'Para meter prisa: 快来 = «¡ven, rápido!». 快…了 = «ya casi»: 快到了 = «ya casi llegamos».',
      en: 'To hurry someone: 快来 = "come quick!". 快…了 = "almost": 快到了 = "we\'re nearly there".',
    },
  },
  {
    id: 'shei',
    hanzi: '谁',
    pinyin: 'shéi',
    kind: 'word',
    meaning: { es: 'quién', en: 'who' },
    note: {
      es: 'Al hablar se dice shéi; también existe shuí, más formal. Como 什么, va donde iría la respuesta: 他是谁？',
      en: 'Said shéi in everyday speech; shuí is the formal variant. Like 什么, it goes where the answer would: 他是谁？',
    },
  },
  {
    id: 'danshi',
    hanzi: '但是',
    pinyin: 'dàn shì',
    kind: 'word',
    meaning: { es: 'pero', en: 'but' },
    note: {
      es: 'El «pero» completo. Muchas veces la primera parte lleva 虽然 («aunque»): 虽然…但是….',
      en: 'The full word for "but". The first half often has 虽然 ("although"): 虽然…但是….',
    },
  },
  {
    id: 'duo',
    hanzi: '多',
    pinyin: 'duō',
    kind: 'word',
    meaning: { es: 'mucho; más', en: 'many, much; more' },
    note: {
      es: 'Piensa en dos 夕 (atardecer) apilados: muchas tardes. Tras un número es «y pico»: 三十多 = «treinta y pico».',
      en: 'Think of two 夕 (evening) stacked up: many evenings. After a number it means "-odd": 三十多 = "thirty-odd".',
    },
  },
  {
    id: 'yong',
    hanzi: '用',
    pinyin: 'yòng',
    kind: 'word',
    meaning: { es: 'usar', en: 'to use' },
    note: {
      es: '«Usar», y también «con»: 用微信 = «con WeChat». 不用 = «no hace falta».',
      en: '"To use", and also "with": 用微信 = "with WeChat". 不用 = "no need".',
    },
  },
  {
    id: 'shihou',
    hanzi: '时候',
    pinyin: 'shí hou',
    kind: 'word',
    meaning: { es: 'momento, cuando', en: 'time, when' },
    note: {
      es: '…的时候 = «cuando…»: 我小的时候 = «cuando era pequeño». 什么时候 = «¿cuándo?».',
      en: '…的时候 = "when…": 我小的时候 = "when I was little". 什么时候 = "when?"',
    },
  },
  {
    id: 'xia',
    hanzi: '下',
    pinyin: 'xià',
    kind: 'word',
    meaning: { es: 'abajo; bajar', en: 'down; to get off' },
    note: {
      es: 'Lo contrario de 上: la raya apunta hacia abajo. 下车 = «bajar del coche»; 下个月 = «el mes que viene».',
      en: 'The opposite of 上: the stroke points down. 下车 = "get out of the car"; 下个月 = "next month".',
    },
  },
  {
    id: 'yijing',
    hanzi: '已经',
    pinyin: 'yǐ jīng',
    kind: 'word',
    meaning: { es: 'ya', en: 'already' },
    note: {
      es: 'El «ya» de lo acabado, casi siempre con 了 al final: 他已经走了 = «ya se ha ido».',
      en: '"Already", nearly always with 了 at the end: 他已经走了 = "he\'s already left".',
    },
  },
  {
    id: 'weishenme',
    hanzi: '为什么',
    pinyin: 'wèi shén me',
    kind: 'word',
    meaning: { es: 'por qué', en: 'why' },
    note: {
      es: '为 (por) + 什么 (qué): «¿por qué?», palabra por palabra, como en español.',
      en: '为 (for) + 什么 (what): literally "for what?"',
    },
  },
  {
    id: 'juede',
    hanzi: '觉得',
    pinyin: 'jué de',
    kind: 'word',
    meaning: { es: 'creer, parecer', en: 'to think, to feel' },
    note: {
      es: 'Para opinar: 我觉得… = «a mí me parece…». Más suave que 认为.',
      en: 'For opinions: 我觉得… = "I think / I feel…". Softer than 认为.',
    },
  },
  {
    id: 'tian',
    hanzi: '天',
    pinyin: 'tiān',
    kind: 'word',
    meaning: { es: 'día; cielo', en: 'day; sky' },
    note: {
      es: 'Piensa en una persona (大) con una raya encima: el cielo sobre la cabeza. Con números cuenta días: 三天 = tres días.',
      en: 'Think of a person (大) with a line above: the sky overhead. With numbers it counts days: 三天 = three days.',
    },
  },
  {
    id: 'xiang-like',
    hanzi: '像',
    pinyin: 'xiàng',
    kind: 'word',
    meaning: { es: 'parecerse a; como', en: 'to look like; like' },
    note: {
      es: '像 + persona = «parecerse a». 好像 = «parece que».',
      en: '像 + person = "to look like". 好像 = "it seems".',
    },
  },
  {
    id: 'zheme',
    hanzi: '这么',
    pinyin: 'zhè me',
    kind: 'word',
    meaning: { es: 'tan, así de', en: 'so, this (much)' },
    note: {
      es: '这么 + adjetivo = «tan…»: 这么贵 = «tan caro». Su pareja es 那么 («tan» de lejos).',
      en: '这么 + adjective = "so…": 这么贵 = "so expensive". Its partner is 那么 ("that…").',
    },
  },
  {
    id: 'ta-it',
    hanzi: '它',
    pinyin: 'tā',
    kind: 'word',
    meaning: { es: 'él, ella (animal o cosa)', en: 'it' },
    note: {
      es: 'El tercer tā: 他 (él), 她 (ella), 它 (animal o cosa). Los tres suenan igual.',
      en: 'The third tā: 他 (he), 她 (she), 它 (it, for animals and things). All three sound the same.',
    },
  },
  {
    id: 'cong',
    hanzi: '从',
    pinyin: 'cóng',
    kind: 'word',
    meaning: { es: 'desde, de', en: 'from' },
    note: {
      es: 'Dos personas (人人), una detrás de otra. 从…到… = «de… a…».',
      en: 'Two people (人人), one following the other. 从…到… = "from… to…".',
    },
  },
  {
    id: 'xiansheng',
    hanzi: '先生',
    pinyin: 'xiān sheng',
    kind: 'word',
    meaning: { es: 'señor; marido', en: 'Mr., sir; husband' },
    note: {
      es: 'Literalmente «nacido antes». Tras el apellido es «señor»: 王先生. 我先生 = «mi marido».',
      en: 'Literally "born first". After a surname it is "Mr.": 王先生. 我先生 = "my husband".',
    },
  },
  {
    id: 'zhao',
    hanzi: '找',
    pinyin: 'zhǎo',
    kind: 'word',
    meaning: { es: 'buscar', en: 'to look for' },
    note: {
      es: 'Lleva 扌 (mano) a la izquierda: piensa en buscar a tientas. 找钱 = «dar el cambio».',
      en: 'It has 扌 (hand) on the left: think of groping around for something. 找钱 = "to give change".',
    },
  },
  {
    id: 'zui',
    hanzi: '最',
    pinyin: 'zuì',
    kind: 'word',
    meaning: { es: 'el más', en: 'most, the …-est' },
    note: {
      es: 'Delante del adjetivo o del verbo: 最好 = «el mejor»; 最喜欢 = «lo que más me gusta».',
      en: 'Before an adjective or verb: 最好 = "best"; 最喜欢 = "like most, favorite".',
    },
  },
  {
    id: 'xihuan',
    hanzi: '喜欢',
    pinyin: 'xǐ huan',
    kind: 'word',
    meaning: { es: 'gustar', en: 'to like' },
    note: {
      es: 'Al revés que «gustar»: 我喜欢茶 = «me gusta el té», literalmente «yo gusto té».',
      en: '我喜欢… = "I like…". 喜 is the character doubled on the "double happiness" sign at weddings.',
    },
  },
  {
    id: 'ke',
    hanzi: '可',
    pinyin: 'kě',
    kind: 'word',
    meaning: { es: 'pero; sí que', en: 'but; really' },
    note: {
      es: 'Forma corta de 可是 («pero»). Delante de un adjetivo refuerza: 可好了 = «buenísimo».',
      en: 'Short for 可是, "but". Before an adjective it adds emphasis: 可好了 = "really great".',
    },
  },
  {
    id: 'wei-for',
    hanzi: '为',
    pinyin: 'wèi',
    kind: 'word',
    say: '位',
    meaning: { es: 'por, para', en: 'for' },
    note: {
      es: 'El 为 de 为什么 («¿por qué?»). Leído wéi es «hacer de, ser»: 认为 = «creer».',
      en: 'The 为 of 为什么 ("why?"). Read wéi, it means "to act as": 认为 = "to believe".',
    },
  },
  {
    id: 'da',
    hanzi: '大',
    pinyin: 'dà',
    kind: 'word',
    meaning: { es: 'grande', en: 'big' },
    note: {
      es: 'Una persona con los brazos abiertos: «así de grande».',
      en: 'A person with arms spread wide: "this big!"',
    },
  },

  // ── example sentences, in rank order of the word they show ──
  {
    id: 's-zhe-shi-wo-de',
    hanzi: '这是我的。',
    pinyin: 'zhè shì wǒ de',
    kind: 'sentence',
    tokens: ['这', '是', '我', '的'],
    meaning: { es: 'Esto es mío.', en: 'This is mine.' },
  },
  {
    id: 's-wo-zhidao-le',
    hanzi: '我知道了。',
    pinyin: 'wǒ zhī dao le',
    kind: 'sentence',
    tokens: ['我', '知道', '了'],
    meaning: { es: 'Vale, entendido.', en: 'Got it.' },
  },
  {
    id: 's-ni-you-weixin-ma',
    hanzi: '你有微信吗？',
    pinyin: 'nǐ yǒu Wēi xìn ma',
    kind: 'sentence',
    tokens: ['你', '有', '微信', '吗'],
    meaning: { es: '¿Tienes WeChat?', en: 'Do you have WeChat?' },
  },
  {
    id: 's-zhe-shi-shenme',
    hanzi: '这是什么？',
    pinyin: 'zhè shì shén me',
    kind: 'sentence',
    tokens: ['这', '是', '什么'],
    meaning: { es: '¿Qué es esto?', en: "What's this?" },
  },
  {
    id: 's-wo-mashang-jiu-lai',
    hanzi: '我马上就来。',
    pinyin: 'wǒ mǎ shàng jiù lái',
    kind: 'sentence',
    tokens: ['我', '马上', '就', '来'],
    meaning: { es: '¡Ya voy!', en: "I'll be right there." },
  },
  {
    id: 's-ni-shuo-shenme',
    hanzi: '你说什么？',
    pinyin: 'nǐ shuō shén me',
    kind: 'sentence',
    tokens: ['你', '说', '什么'],
    meaning: { es: '¿Qué has dicho?', en: 'What did you say?' },
  },
  {
    id: 's-wo-xiang-huijia',
    hanzi: '我想回家。',
    pinyin: 'wǒ xiǎng huí jiā',
    kind: 'sentence',
    tokens: ['我', '想', '回家'],
    meaning: { es: 'Quiero irme a casa.', en: 'I want to go home.' },
  },
  {
    id: 's-wo-yao-yi-bei-cha',
    hanzi: '我要一杯茶。',
    pinyin: 'wǒ yào yì bēi chá',
    kind: 'sentence',
    tokens: ['我', '要', '一', '杯', '茶'],
    meaning: { es: 'Un té, por favor.', en: "I'd like a cup of tea." },
  },
  {
    id: 's-women-zou-ba',
    hanzi: '我们走吧！',
    pinyin: 'wǒ men zǒu ba',
    kind: 'sentence',
    tokens: ['我们', '走', '吧'],
    meaning: { es: '¡Vámonos!', en: "Let's go!" },
  },
  {
    id: 's-na-hao-ba',
    hanzi: '那好吧。',
    pinyin: 'nà hǎo ba',
    kind: 'sentence',
    tokens: ['那', '好', '吧'],
    meaning: { es: 'Pues vale.', en: 'OK then.' },
  },
  {
    id: 's-dou-keyi',
    hanzi: '都可以。',
    pinyin: 'dōu kě yǐ',
    kind: 'sentence',
    tokens: ['都', '可以'],
    meaning: { es: 'Cualquiera me vale.', en: 'Either is fine.' },
  },
  {
    id: 's-wo-you-liang-ge-haizi',
    hanzi: '我有两个孩子。',
    pinyin: 'wǒ yǒu liǎng ge hái zi',
    kind: 'sentence',
    tokens: ['我', '有', '两', '个', '孩子'],
    meaning: { es: 'Tengo dos hijos.', en: 'I have two kids.' },
  },
  {
    id: 's-wo-neng-zuo-zher-ma',
    hanzi: '我能坐这儿吗？',
    pinyin: 'wǒ néng zuò zhè r ma',
    kind: 'sentence',
    tokens: ['我', '能', '坐', '这儿', '吗'],
    meaning: { es: '¿Puedo sentarme aquí?', en: 'Can I sit here?' },
  },
  {
    id: 's-wo-hai-mei-chi',
    hanzi: '我还没吃。',
    pinyin: 'wǒ hái méi chī',
    kind: 'sentence',
    tokens: ['我', '还', '没', '吃'],
    meaning: { es: 'Todavía no he comido.', en: "I haven't eaten yet." },
  },
  {
    id: 's-wo-he-ta-shi-pengyou',
    hanzi: '我和他是朋友。',
    pinyin: 'wǒ hé tā shì péng you',
    kind: 'sentence',
    tokens: ['我', '和', '他', '是', '朋友'],
    meaning: { es: 'Él y yo somos amigos.', en: 'He and I are friends.' },
  },
  {
    id: 's-tamen-zai-nar',
    hanzi: '他们在哪儿？',
    pinyin: 'tā men zài nǎ r',
    kind: 'sentence',
    tokens: ['他们', '在', '哪儿'],
    meaning: { es: '¿Dónde están?', en: 'Where are they?' },
  },
  {
    id: 's-wo-ye-shi',
    hanzi: '我也是。',
    pinyin: 'wǒ yě shì',
    kind: 'sentence',
    tokens: ['我', '也', '是'],
    meaning: { es: 'Yo también.', en: 'Me too.' },
  },
  {
    id: 's-hao-a',
    hanzi: '好啊！',
    pinyin: 'hǎo a',
    kind: 'sentence',
    tokens: ['好', '啊'],
    meaning: { es: '¡Vale, claro!', en: 'Sure!' },
  },
  {
    id: 's-ni-hai-zai-ma',
    hanzi: '你还在吗？',
    pinyin: 'nǐ hái zài ma',
    kind: 'sentence',
    tokens: ['你', '还', '在', '吗'],
    meaning: { es: '¿Sigues ahí?', en: 'Are you still there?' },
  },
  {
    id: 's-qing-ba-cha-gei-wo',
    hanzi: '请把茶给我。',
    pinyin: 'qǐng bǎ chá gěi wǒ',
    kind: 'sentence',
    tokens: ['请', '把', '茶', '给', '我'],
    meaning: { es: 'Pásame el té, por favor.', en: 'Pass me the tea, please.' },
  },
  {
    id: 's-rang-wo-kankan',
    hanzi: '让我看看。',
    pinyin: 'ràng wǒ kàn kan',
    kind: 'sentence',
    tokens: ['让', '我', '看看'],
    meaning: { es: 'A ver, déjame ver.', en: 'Let me see.' },
  },
  {
    id: 's-ni-zai-zuo-shenme',
    hanzi: '你在做什么？',
    pinyin: 'nǐ zài zuò shén me',
    kind: 'sentence',
    tokens: ['你', '在', '做', '什么'],
    meaning: { es: '¿Qué estás haciendo?', en: 'What are you doing?' },
  },
  {
    id: 's-gei-ni',
    hanzi: '给你。',
    pinyin: 'gěi nǐ',
    kind: 'sentence',
    tokens: ['给', '你'],
    meaning: { es: 'Toma.', en: 'Here you go.' },
  },
  {
    id: 's-wo-you-yige-wenti',
    hanzi: '我有一个问题。',
    pinyin: 'wǒ yǒu yí ge wèn tí',
    kind: 'sentence',
    tokens: ['我', '有', '一个', '问题'],
    meaning: { es: 'Tengo una pregunta.', en: 'I have a question.' },
  },
  {
    id: 's-shang-che-ba',
    hanzi: '上车吧！',
    pinyin: 'shàng chē ba',
    kind: 'sentence',
    tokens: ['上', '车', '吧'],
    meaning: { es: '¡Sube al coche!', en: 'Get in!' },
  },
  {
    id: 's-nimen-hao',
    hanzi: '你们好！',
    pinyin: 'nǐ men hǎo',
    kind: 'sentence',
    tokens: ['你们', '好'],
    meaning: { es: '¡Hola a todos!', en: 'Hi, everyone!' },
  },
  {
    id: 's-ni-qu-guo-zhongguo-ma',
    hanzi: '你去过中国吗？',
    pinyin: 'nǐ qù guo Zhōng guó ma',
    kind: 'sentence',
    tokens: ['你', '去', '过', '中国', '吗'],
    meaning: { es: '¿Has estado en China?', en: 'Have you ever been to China?' },
  },
  {
    id: 's-ni-shuo-de-hen-hao',
    hanzi: '你说得很好！',
    pinyin: 'nǐ shuō de hěn hǎo',
    kind: 'sentence',
    tokens: ['你', '说', '得', '很', '好'],
    meaning: { es: '¡Hablas muy bien!', en: 'You speak really well!' },
  },
  {
    id: 's-kan-zhege',
    hanzi: '看这个！',
    pinyin: 'kàn zhè ge',
    kind: 'sentence',
    tokens: ['看', '这个'],
    meaning: { es: '¡Mira esto!', en: 'Look at this!' },
  },
  {
    id: 's-zhen-haochi',
    hanzi: '真好吃！',
    pinyin: 'zhēn hǎo chī',
    kind: 'sentence',
    tokens: ['真', '好吃'],
    meaning: { es: '¡Qué rico!', en: 'This is so good!' },
  },
  {
    id: 's-ta-zai-nar-zuozhe',
    hanzi: '他在那儿坐着。',
    pinyin: 'tā zài nà r zuò zhe',
    kind: 'sentence',
    tokens: ['他', '在', '那儿', '坐', '着'],
    meaning: { es: 'Está sentado allí.', en: "He's sitting over there." },
  },
  {
    id: 's-you-shi-ma',
    hanzi: '有事吗？',
    pinyin: 'yǒu shì ma',
    kind: 'sentence',
    tokens: ['有', '事', '吗'],
    meaning: { es: '¿Querías algo?', en: 'Did you need something?' },
  },
  {
    id: 's-ni-ne',
    hanzi: '你呢？',
    pinyin: 'nǐ ne',
    kind: 'sentence',
    tokens: ['你', '呢'],
    meaning: { es: '¿Y tú?', en: 'And you?' },
  },
  {
    id: 's-ruguo-ni-mang',
    hanzi: '如果你忙，我们明天再去。',
    pinyin: 'rú guǒ nǐ máng wǒ men míng tiān zài qù',
    kind: 'sentence',
    tokens: ['如果', '你', '忙', '我们', '明天', '再', '去'],
    meaning: { es: 'Si estás liado, vamos mañana.', en: "If you're busy, we'll go tomorrow instead." },
  },
  {
    id: 's-wo-zhi-hui-shuo-yidian-zhongwen',
    hanzi: '我只会说一点中文。',
    pinyin: 'wǒ zhǐ huì shuō yì diǎn Zhōng wén',
    kind: 'sentence',
    tokens: ['我', '只', '会', '说', '一点', '中文'],
    meaning: { es: 'Solo hablo un poco de chino.', en: 'I only speak a little Chinese.' },
  },
  {
    id: 's-bie-danxin',
    hanzi: '别担心！',
    pinyin: 'bié dān xīn',
    kind: 'sentence',
    tokens: ['别', '担心'],
    meaning: { es: '¡No te preocupes!', en: "Don't worry!" },
  },
  {
    id: 's-o-wo-dong-le',
    hanzi: '哦，我懂了。',
    pinyin: 'ò wǒ dǒng le',
    kind: 'sentence',
    tokens: ['哦', '我', '懂', '了'],
    meaning: { es: 'Ah, ya lo pillo.', en: 'Oh, I get it.' },
  },
  {
    id: 's-hen-haochi-dan-tai-gui',
    hanzi: '很好吃，但太贵了。',
    pinyin: 'hěn hǎo chī dàn tài guì le',
    kind: 'sentence',
    tokens: ['很', '好吃', '但', '太', '贵', '了'],
    meaning: { es: 'Está muy rico, pero es carísimo.', en: "It's really good, but it's too expensive." },
  },
  {
    id: 's-wo-de-shouji-bei-tou-le',
    hanzi: '我的手机被偷了。',
    pinyin: 'wǒ de shǒu jī bèi tōu le',
    kind: 'sentence',
    tokens: ['我', '的', '手机', '被', '偷', '了'],
    meaning: { es: 'Me han robado el móvil.', en: 'My phone got stolen.' },
  },
  {
    id: 's-jiu-zheyang-ba',
    hanzi: '就这样吧。',
    pinyin: 'jiù zhè yàng ba',
    kind: 'sentence',
    tokens: ['就', '这样', '吧'],
    meaning: { es: 'Pues lo dejamos así.', en: "Let's leave it at that." },
  },
  {
    id: 's-ta-zai-che-li',
    hanzi: '他在车里。',
    pinyin: 'tā zài chē lǐ',
    kind: 'sentence',
    tokens: ['他', '在', '车', '里'],
    meaning: { es: 'Está en el coche.', en: "He's in the car." },
  },
  {
    id: 's-gen-wo-lai',
    hanzi: '跟我来。',
    pinyin: 'gēn wǒ lái',
    kind: 'sentence',
    tokens: ['跟', '我', '来'],
    meaning: { es: 'Ven conmigo.', en: 'Follow me.' },
  },
  {
    id: 's-bie-gaosu-mama',
    hanzi: '别告诉妈妈！',
    pinyin: 'bié gào su mā ma',
    kind: 'sentence',
    tokens: ['别', '告诉', '妈妈'],
    meaning: { es: '¡No se lo digas a mamá!', en: "Don't tell Mom!" },
  },
  {
    id: 's-wo-bu-qu-yinwei-wo-hen-mang',
    hanzi: '我不去，因为我很忙。',
    pinyin: 'wǒ bú qù yīn wèi wǒ hěn máng',
    kind: 'sentence',
    tokens: ['我', '不', '去', '因为', '我', '很', '忙'],
    meaning: { es: 'No voy porque estoy muy liado.', en: "I'm not going, because I'm really busy." },
  },
  {
    id: 's-wo-ziji-lai',
    hanzi: '我自己来。',
    pinyin: 'wǒ zì jǐ lái',
    kind: 'sentence',
    tokens: ['我', '自己', '来'],
    meaning: { es: 'Ya lo hago yo.', en: "I'll do it myself." },
  },
  {
    id: 's-zai-lai-yi-bei',
    hanzi: '再来一杯！',
    pinyin: 'zài lái yì bēi',
    kind: 'sentence',
    tokens: ['再', '来', '一', '杯'],
    meaning: { es: '¡Otra, por favor!', en: 'Another one, please!' },
  },
  {
    id: 's-ting-wo-shuo',
    hanzi: '听我说。',
    pinyin: 'tīng wǒ shuō',
    kind: 'sentence',
    tokens: ['听', '我', '说'],
    meaning: { es: 'Escúchame.', en: 'Listen to me.' },
  },
  {
    id: 's-wo-zai-zheli',
    hanzi: '我在这里。',
    pinyin: 'wǒ zài zhè lǐ',
    kind: 'sentence',
    tokens: ['我', '在', '这里'],
    meaning: { es: 'Estoy aquí.', en: "I'm here." },
  },
  {
    id: 's-kuai-lai',
    hanzi: '快来！',
    pinyin: 'kuài lái',
    kind: 'sentence',
    tokens: ['快', '来'],
    meaning: { es: '¡Ven, rápido!', en: 'Come quick!' },
  },
  {
    id: 's-ta-shi-shei',
    hanzi: '他是谁？',
    pinyin: 'tā shì shéi',
    kind: 'sentence',
    tokens: ['他', '是', '谁'],
    meaning: { es: '¿Quién es él?', en: "Who's he?" },
  },
  {
    id: 's-wo-xiang-qu-danshi-hen-mang',
    hanzi: '我想去，但是我很忙。',
    pinyin: 'wǒ xiǎng qù dàn shì wǒ hěn máng',
    kind: 'sentence',
    tokens: ['我', '想', '去', '但是', '我', '很', '忙'],
    meaning: { es: 'Me gustaría ir, pero estoy muy liado.', en: "I'd like to go, but I'm really busy." },
  },
  {
    id: 's-duo-chi-yidian',
    hanzi: '多吃一点！',
    pinyin: 'duō chī yì diǎn',
    kind: 'sentence',
    tokens: ['多', '吃', '一点'],
    meaning: { es: '¡Come un poco más!', en: 'Have some more!' },
  },
  {
    id: 's-keyi-yong-weixin-ma',
    hanzi: '可以用微信吗？',
    pinyin: 'kě yǐ yòng Wēi xìn ma',
    kind: 'sentence',
    tokens: ['可以', '用', '微信', '吗'],
    meaning: { es: '¿Puedo pagar con WeChat?', en: 'Can I pay with WeChat?' },
  },
  {
    id: 's-ni-shenme-shihou-lai',
    hanzi: '你什么时候来？',
    pinyin: 'nǐ shén me shí hou lái',
    kind: 'sentence',
    tokens: ['你', '什么', '时候', '来'],
    meaning: { es: '¿Cuándo vienes?', en: 'When are you coming?' },
  },
  {
    id: 's-wo-zai-zher-xia',
    hanzi: '我在这儿下。',
    pinyin: 'wǒ zài zhè r xià',
    kind: 'sentence',
    tokens: ['我', '在', '这儿', '下'],
    meaning: { es: 'Me bajo aquí.', en: "I'll get off here." },
  },
  {
    id: 's-wo-yijing-chi-le',
    hanzi: '我已经吃了。',
    pinyin: 'wǒ yǐ jīng chī le',
    kind: 'sentence',
    tokens: ['我', '已经', '吃', '了'],
    meaning: { es: 'Ya he comido.', en: "I've already eaten." },
  },
  {
    id: 's-ni-weishenme-bu-qu',
    hanzi: '你为什么不去？',
    pinyin: 'nǐ wèi shén me bú qù',
    kind: 'sentence',
    tokens: ['你', '为什么', '不', '去'],
    meaning: { es: '¿Por qué no vas?', en: "Why aren't you going?" },
  },
  {
    id: 's-ni-juede-ne',
    hanzi: '你觉得呢？',
    pinyin: 'nǐ jué de ne',
    kind: 'sentence',
    tokens: ['你', '觉得', '呢'],
    meaning: { es: '¿Tú qué opinas?', en: 'What do you think?' },
  },
  {
    id: 's-wo-zhu-san-tian',
    hanzi: '我住三天。',
    pinyin: 'wǒ zhù sān tiān',
    kind: 'sentence',
    tokens: ['我', '住', '三', '天'],
    meaning: { es: 'Me quedo tres días.', en: "I'm staying for three days." },
  },
  {
    id: 's-ni-xiang-ni-mama',
    hanzi: '你像你妈妈。',
    pinyin: 'nǐ xiàng nǐ mā ma',
    kind: 'sentence',
    tokens: ['你', '像', '你', '妈妈'],
    meaning: { es: 'Te pareces a tu madre.', en: 'You look like your mom.' },
  },
  {
    id: 's-zheme-gui',
    hanzi: '这么贵！',
    pinyin: 'zhè me guì',
    kind: 'sentence',
    tokens: ['这么', '贵'],
    meaning: { es: '¡Qué caro!', en: "It's so expensive!" },
  },
  {
    id: 's-ta-jiao-shenme-mingzi',
    hanzi: '它叫什么名字？',
    pinyin: 'tā jiào shén me míng zi',
    kind: 'sentence',
    tokens: ['它', '叫', '什么', '名字'],
    meaning: { es: '¿Cómo se llama? (el perro, el gato)', en: "What's its name? (a pet)" },
  },
  {
    id: 's-ni-cong-nar-lai',
    hanzi: '你从哪儿来？',
    pinyin: 'nǐ cóng nǎ r lái',
    kind: 'sentence',
    tokens: ['你', '从', '哪儿', '来'],
    meaning: { es: '¿De dónde eres?', en: 'Where are you from?' },
  },
  {
    id: 's-xiansheng-qing-zuo',
    hanzi: '先生，请坐。',
    pinyin: 'xiān sheng qǐng zuò',
    kind: 'sentence',
    tokens: ['先生', '请', '坐'],
    meaning: { es: 'Siéntese, señor.', en: 'Please have a seat, sir.' },
  },
  {
    id: 's-ni-zhao-shei',
    hanzi: '你找谁？',
    pinyin: 'nǐ zhǎo shéi',
    kind: 'sentence',
    tokens: ['你', '找', '谁'],
    meaning: { es: '¿A quién buscas?', en: 'Who are you looking for?' },
  },
  {
    id: 's-wo-zui-xihuan-jiaozi',
    hanzi: '我最喜欢饺子。',
    pinyin: 'wǒ zuì xǐ huan jiǎo zi',
    kind: 'sentence',
    tokens: ['我', '最', '喜欢', '饺子'],
    meaning: { es: 'Lo que más me gusta son los jiaozi.', en: 'Dumplings are my favorite.' },
  },
  {
    id: 's-wo-xihuan-zhongguo-cai',
    hanzi: '我喜欢中国菜。',
    pinyin: 'wǒ xǐ huan Zhōng guó cài',
    kind: 'sentence',
    tokens: ['我', '喜欢', '中国', '菜'],
    meaning: { es: 'Me gusta la comida china.', en: 'I like Chinese food.' },
  },
  {
    id: 's-ke-wo-mei-qian',
    hanzi: '可我没钱。',
    pinyin: 'kě wǒ méi qián',
    kind: 'sentence',
    tokens: ['可', '我', '没', '钱'],
    meaning: { es: 'Pero no tengo dinero.', en: "But I don't have any money." },
  },
  {
    id: 's-wo-wei-ni-gaoxing',
    hanzi: '我为你高兴。',
    pinyin: 'wǒ wèi nǐ gāo xìng',
    kind: 'sentence',
    tokens: ['我', '为', '你', '高兴'],
    meaning: { es: 'Me alegro por ti.', en: "I'm happy for you." },
  },
  {
    id: 's-zhege-tai-da-le',
    hanzi: '这个太大了。',
    pinyin: 'zhè ge tài dà le',
    kind: 'sentence',
    tokens: ['这个', '太', '大', '了'],
    meaning: { es: 'Este es demasiado grande.', en: "This one's too big." },
  },
  {
    id: 's-ta-keneng-bu-lai',
    hanzi: '他可能不来。',
    pinyin: 'tā kě néng bù lái',
    kind: 'sentence',
    tokens: ['他', '可能', '不', '来'],
    meaning: { es: 'A lo mejor no viene.', en: "He might not come." },
  },
];

export const essentials: Essential[] = [
  { word: 'de-possessive', example: 's-zhe-shi-wo-de' }, // 1 的 · 这是我的。
  { word: 'wo', example: 's-wo-hen-hao' }, // 2 我 · 我很好。
  { word: 'ni', example: 's-ni-hui-shuo-zhongwen-ma' }, // 3 你 · 你会说中文吗？
  { word: 'shi', example: 's-ta-shi-wo-baba' }, // 4 是 · 他是我爸爸。
  { word: 'le', example: 's-wo-zhidao-le' }, // 5 了 · 我知道了。
  { word: 'bu', example: 's-wo-bu-dong' }, // 6 不 · 我不懂。
  { word: 'zai', example: 's-cesuo-zai-nar' }, // 7 在 · 厕所在哪儿？
  { word: 'ta-he', example: 's-ta-ye-shi-zhongguo-ren' }, // 8 他 · 他也是中国人。
  { word: 'women', example: 's-women-hen-hao' }, // 9 我们 · 我们很好。
  { word: 'hao', example: 's-mama-hen-hao' }, // 10 好 · 妈妈很好。
  { word: 'you', example: 's-ni-you-weixin-ma' }, // 11 有 · 你有微信吗？
  { word: 'zhe', example: 's-zhe-shi-shenme' }, // 12 这 · 这是什么？
  { word: 'jiu-then', example: 's-wo-mashang-jiu-lai' }, // 13 就 · 我马上就来。
  { word: 'hui', example: 's-ni-hui-shuo-zhongwen-ma' }, // 14 会 · 你会说中文吗？
  { word: 'ma5', example: 's-ni-shi-meiguo-ren-ma' }, // 15 吗 · 你是美国人吗？
  { word: 'yao', example: 's-wo-yao-zhege' }, // 16 要 · 我要这个。
  { word: 'shenme', example: 's-ni-shuo-shenme' }, // 17 什么 · 你说什么？
  { word: 'shuo', example: 's-wo-hui-shuo-yidian-zhongwen' }, // 18 说 · 我会说一点中文。
  { word: 'ta-she', example: 's-ta-shi-wo-mama' }, // 19 她 · 她是我妈妈。
  { word: 'xiang', example: 's-wo-xiang-huijia' }, // 20 想 · 我想回家。
  { word: 'n1', example: 's-wo-yao-yi-bei-cha' }, // 21 一 · 我要一杯茶。
  { word: 'hen', example: 's-wo-hen-e' }, // 22 很 · 我很饿。
  { word: 'zhidao', example: 's-wo-bu-zhidao' }, // 23 知道 · 我不知道。
  { word: 'ren', example: 's-wo-shi-xibanya-ren' }, // 24 人 · 我是西班牙人。
  { word: 'ba5', example: 's-women-zou-ba' }, // 25 吧 · 我们走吧！
  { word: 'na-that', example: 's-na-hao-ba' }, // 26 那 · 那好吧。
  { word: 'lai', example: 's-lai-yi-wan-miantiao' }, // 27 来 · 来一碗面条。
  { word: 'dou', example: 's-dou-keyi' }, // 28 都 · 都可以。
  { word: 'ge', example: 's-wo-you-liang-ge-haizi' }, // 29 个 · 我有两个孩子。
  { word: 'neng', example: 's-wo-neng-zuo-zher-ma' }, // 30 能 · 我能坐这儿吗？
  { word: 'qu', example: 's-women-qu-chi-fan' }, // 31 去 · 我们去吃饭。
  { word: 'mei', example: 's-wo-hai-mei-chi' }, // 32 没 · 我还没吃。
  { word: 'he-and', example: 's-wo-he-ta-shi-pengyou' }, // 33 和 · 我和他是朋友。
  { word: 'tamen', example: 's-tamen-zai-nar' }, // 34 他们 · 他们在哪儿？
  { word: 'dao-arrive', example: 's-dao-le' }, // 35 到 · 到了！
  { word: 'dui', example: 's-dui-wo-shi-xibanya-ren' }, // 36 对 · 对，我是西班牙人。
  { word: 'ye', example: 's-wo-ye-shi' }, // 37 也 · 我也是。
  { word: 'a', example: 's-hao-a' }, // 38 啊 · 好啊！
  { word: 'hai-still', example: 's-ni-hai-zai-ma' }, // 39 还 · 你还在吗？
  { word: 'ba-object', example: 's-qing-ba-cha-gei-wo' }, // 40 把 · 请把茶给我。
  { word: 'rang', example: 's-rang-wo-kankan' }, // 41 让 · 让我看看。
  { word: 'zuo-do', example: 's-ni-zai-zuo-shenme' }, // 42 做 · 你在做什么？
  { word: 'gei', example: 's-gei-ni' }, // 43 给 · 给你。
  { word: 'yige', example: 's-wo-you-yige-wenti' }, // 44 一个 · 我有一个问题。
  { word: 'shang', example: 's-shang-che-ba' }, // 45 上 · 上车吧！
  { word: 'nimen', example: 's-nimen-hao' }, // 46 你们 · 你们好！
  { word: 'guo-ever', example: 's-ni-qu-guo-zhongguo-ma' }, // 47 过 · 你去过中国吗？
  { word: 'meiyou', example: 's-wo-meiyou-qian' }, // 48 没有 · 我没有钱。
  { word: 'de-complement', example: 's-ni-shuo-de-hen-hao' }, // 49 得 · 你说得很好！
  { word: 'kan', example: 's-kan-zhege' }, // 50 看 · 看这个！
  { word: 'zhen', example: 's-zhen-haochi' }, // 51 真 · 真好吃！
  { word: 'zhe-ongoing', example: 's-ta-zai-nar-zuozhe' }, // 52 着 · 他在那儿坐着。
  { word: 'shi-matter', example: 's-you-shi-ma' }, // 53 事 · 有事吗？
  { word: 'zhege', example: 's-zhege-duoshao-qian' }, // 54 这个 · 这个多少钱？
  { word: 'zenme', example: 's-qu-jichang-zenme-zou' }, // 55 怎么 · 去机场怎么走？
  { word: 'xianzai', example: 's-ni-xianzai-mang-ma' }, // 56 现在 · 你现在忙吗？
  { word: 'keyi', example: 's-keyi-ma' }, // 57 可以 · 可以吗？
  { word: 'dian', example: 's-xianzai-san-dian-ban' }, // 58 点 · 现在三点半。
  { word: 'ne', example: 's-ni-ne' }, // 59 呢 · 你呢？
  { word: 'ruguo', example: 's-ruguo-ni-mang' }, // 60 如果 · 如果你忙，我们明天再去。
  { word: 'zhi-only', example: 's-wo-zhi-hui-shuo-yidian-zhongwen' }, // 61 只 · 我只会说一点中文。
  { word: 'bie', example: 's-bie-danxin' }, // 62 别 · 别担心！
  { word: 'o', example: 's-o-wo-dong-le' }, // 63 哦 · 哦，我懂了。
  { word: 'dan', example: 's-hen-haochi-dan-tai-gui' }, // 64 但 · 很好吃，但太贵了。
  { word: 'bei-passive', example: 's-wo-de-shouji-bei-tou-le' }, // 65 被 · 我的手机被偷了。
  { word: 'zou', example: 's-wang-zuo-zou' }, // 66 走 · 往左走。
  { word: 'tai', example: 's-tai-gui-le' }, // 67 太 · 太贵了！
  { word: 'zheyang', example: 's-jiu-zheyang-ba' }, // 68 这样 · 就这样吧。
  { word: 'li-inside', example: 's-ta-zai-che-li' }, // 69 里 · 他在车里。
  { word: 'gen', example: 's-gen-wo-lai' }, // 70 跟 · 跟我来。
  { word: 'gaosu', example: 's-bie-gaosu-mama' }, // 71 告诉 · 别告诉妈妈！
  { word: 'yinwei', example: 's-wo-bu-qu-yinwei-wo-hen-mang' }, // 72 因为 · 我不去，因为我很忙。
  { word: 'ziji', example: 's-wo-ziji-lai' }, // 73 自己 · 我自己来。
  { word: 'zai-again', example: 's-zai-lai-yi-bei' }, // 74 再 · 再来一杯！
  { word: 'ting', example: 's-ting-wo-shuo' }, // 75 听 · 听我说。
  { word: 'zheli', example: 's-wo-zai-zheli' }, // 76 这里 · 我在这里。
  { word: 'kuai-fast', example: 's-kuai-lai' }, // 77 快 · 快来！
  { word: 'shei', example: 's-ta-shi-shei' }, // 78 谁 · 他是谁？
  { word: 'danshi', example: 's-wo-xiang-qu-danshi-hen-mang' }, // 79 但是 · 我想去，但是我很忙。
  { word: 'duo', example: 's-duo-chi-yidian' }, // 80 多 · 多吃一点！
  { word: 'yong', example: 's-keyi-yong-weixin-ma' }, // 81 用 · 可以用微信吗？
  { word: 'shihou', example: 's-ni-shenme-shihou-lai' }, // 82 时候 · 你什么时候来？
  { word: 'xia', example: 's-wo-zai-zher-xia' }, // 83 下 · 我在这儿下。
  { word: 'yijing', example: 's-wo-yijing-chi-le' }, // 84 已经 · 我已经吃了。
  { word: 'xiexie', example: 's-xiexie-mama' }, // 85 谢谢 · 谢谢妈妈！
  { word: 'weishenme', example: 's-ni-weishenme-bu-qu' }, // 86 为什么 · 你为什么不去？
  { word: 'juede', example: 's-ni-juede-ne' }, // 87 觉得 · 你觉得呢？
  { word: 'tian', example: 's-wo-zhu-san-tian' }, // 88 天 · 我住三天。
  { word: 'xiang-like', example: 's-ni-xiang-ni-mama' }, // 89 像 · 你像你妈妈。
  { word: 'zheme', example: 's-zheme-gui' }, // 90 这么 · 这么贵！
  { word: 'ta-it', example: 's-ta-jiao-shenme-mingzi' }, // 91 它 · 它叫什么名字？
  { word: 'cong', example: 's-ni-cong-nar-lai' }, // 92 从 · 你从哪儿来？
  { word: 'xiansheng', example: 's-xiansheng-qing-zuo' }, // 93 先生 · 先生，请坐。
  { word: 'zhao', example: 's-ni-zhao-shei' }, // 94 找 · 你找谁？
  { word: 'zui', example: 's-wo-zui-xihuan-jiaozi' }, // 95 最 · 我最喜欢饺子。
  { word: 'xihuan', example: 's-wo-xihuan-zhongguo-cai' }, // 96 喜欢 · 我喜欢中国菜。
  { word: 'ke', example: 's-ke-wo-mei-qian' }, // 97 可 · 可我没钱。
  { word: 'wei-for', example: 's-wo-wei-ni-gaoxing' }, // 98 为 · 我为你高兴。
  { word: 'da', example: 's-zhege-tai-da-le' }, // 99 大 · 这个太大了。
  { word: 'keneng', example: 's-ta-keneng-bu-lai' }, // 100 可能 · 他可能不来。
];
