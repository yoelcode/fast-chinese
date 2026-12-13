import type { HistoryCard } from './types';

/**
 * History cards, in chronological order. Each one is unlocked by a lesson
 * (Lesson.unlocks). Keep them short: three paragraphs at most, one keyword.
 * Every date and claim must be checked by the history-writer agent's sources.
 */
export const history: HistoryCard[] = [
  {
    id: 'h-oracle',
    art: 'oracle',
    era: { es: 'Dinastía Shang · hacia 1250 a. C.', en: 'Shang dynasty · c. 1250 BCE' },
    title: { es: 'Preguntas escritas en hueso', en: 'Questions written on bone' },
    body: [
      {
        es: 'La escritura china más antigua que conservamos está grabada en caparazones de tortuga y huesos de buey. Los reyes Shang los usaban para hacer preguntas a sus antepasados: ¿lloverá?, ¿habrá buena cosecha?',
        en: 'The oldest Chinese writing we have is carved on turtle shells and ox bones. The Shang kings used them to put questions to their ancestors: will it rain? will the harvest be good?',
      },
      {
        es: 'Los adivinos calentaban el hueso hasta que se agrietaba y leían las grietas como respuesta. La pregunta, y a veces lo que acabó ocurriendo, quedaba grabada en el propio hueso.',
        en: 'Diviners heated the bone until it cracked and read the cracks as the answer. The question, and sometimes what actually happened, was carved into the bone itself.',
      },
      {
        es: 'Muchos de esos signos eran dibujos: el sol, la luna, una montaña. Son los antepasados directos de 日, 月 y 山, que acabas de aprender.',
        en: 'Many of those signs were pictures: the sun, the moon, a mountain. They are the direct ancestors of 日, 月 and 山, which you have just learned.',
      },
    ],
    keyword: { hanzi: '甲骨文', pinyin: 'jiǎ gǔ wén', meaning: { es: 'escritura en huesos oraculares', en: 'oracle bone script' } },
  },
  {
    id: 'h-confucius',
    art: 'confucius',
    era: { es: 'Dinastía Zhou · 551–479 a. C.', en: 'Zhou dynasty · 551–479 BCE' },
    title: { es: 'Confucio, el maestro', en: 'Confucius, the teacher' },
    body: [
      {
        es: 'Confucio (孔子, Kǒngzǐ) vivió en una época de guerras entre reinos. Enseñó que una sociedad funciona cuando hay respeto, educación y cortesía, empezando por la familia.',
        en: 'Confucius (孔子, Kǒngzǐ) lived in an age of wars between kingdoms. He taught that a society works when there is respect, education and courtesy, starting with the family.',
      },
      {
        es: 'Sus ideas marcaron durante más de dos mil años la cultura de China, Corea, Japón y Vietnam. Por eso la cortesía pesa tanto en el idioma.',
        en: 'His ideas shaped the culture of China, Korea, Japan and Vietnam for more than two thousand years. That is why courtesy weighs so much in the language.',
      },
      {
        es: 'Las Analectas, el libro que recoge sus enseñanzas, empiezan con una frase que encaja con esta app: «Aprender y repasar a su debido tiempo, ¿no es acaso un placer?».',
        en: 'The Analects, the book that records his teachings, open with a line that fits this app: "To learn, and to review at the right time: is that not a pleasure?"',
      },
    ],
    keyword: { hanzi: '学', pinyin: 'xué', meaning: { es: 'aprender', en: 'to learn' } },
  },
  {
    id: 'h-qin',
    art: 'qin',
    era: { es: 'Dinastía Qin · 221 a. C.', en: 'Qin dynasty · 221 BCE' },
    title: { es: 'El primer emperador', en: 'The first emperor' },
    body: [
      {
        es: 'En el año 221 a. C., el rey de Qin conquistó los demás reinos y se proclamó Qin Shi Huang, «primer emperador».',
        en: 'In 221 BCE the king of Qin conquered the other kingdoms and named himself Qin Shi Huang, "first emperor".',
      },
      {
        es: 'Unificó la moneda, los pesos y medidas y, sobre todo, la escritura. Gracias a eso, personas que hablan dialectos muy distintos pueden leer los mismos caracteres.',
        en: 'He unified the currency, weights and measures and, above all, the script. Thanks to that, people who speak very different dialects can read the same characters.',
      },
      {
        es: 'Se cree que la palabra «China» viene de «Qin». Su tumba, cerca de Xi\'an, está custodiada por miles de guerreros de terracota, descubiertos por unos campesinos en 1974.',
        en: 'The word "China" is thought to come from "Qin". His tomb near Xi\'an is guarded by thousands of terracotta warriors, found by farmers in 1974.',
      },
    ],
    keyword: { hanzi: '皇帝', pinyin: 'huáng dì', meaning: { es: 'emperador', en: 'emperor' } },
  },
  {
    id: 'h-han',
    art: 'han',
    era: { es: 'Dinastía Han · 206 a. C. – 220 d. C.', en: 'Han dynasty · 206 BCE – 220 CE' },
    title: { es: 'Por qué se llama Hànyǔ', en: 'Why it is called Hànyǔ' },
    body: [
      {
        es: 'El idioma que estás aprendiendo se llama 汉语 (Hànyǔ), «la lengua de los Han», y sus caracteres, 汉字 (Hànzì).',
        en: 'The language you are learning is called 汉语 (Hànyǔ), "the language of the Han", and its characters 汉字 (Hànzì).',
      },
      {
        es: 'El nombre viene de la dinastía Han, que gobernó más de cuatro siglos, en la misma época que el Imperio romano. Fue un periodo tan importante que la mayoría de los chinos aún se llaman a sí mismos «pueblo Han».',
        en: 'The name comes from the Han dynasty, which ruled for more than four centuries, at the same time as the Roman Empire. It mattered so much that most Chinese people still call themselves "Han people".',
      },
      {
        es: 'En esta época se perfeccionó además un invento que cambiaría el mundo: el papel.',
        en: 'This era also perfected an invention that would change the world: paper.',
      },
    ],
    keyword: { hanzi: '汉语', pinyin: 'Hàn yǔ', meaning: { es: 'idioma chino', en: 'Chinese language' } },
  },
  {
    id: 'h-silk',
    art: 'silk',
    era: { es: 'Desde el siglo II a. C.', en: 'From the 2nd century BCE' },
    title: { es: 'La Ruta de la Seda', en: 'The Silk Road' },
    body: [
      {
        es: 'En el siglo II a. C., el emperador Wu envió al emisario Zhang Qian hacia el oeste. Sus viajes abrieron una red de caminos entre China, Asia Central y el Mediterráneo.',
        en: 'In the 2nd century BCE, Emperor Wu sent the envoy Zhang Qian west. His journeys opened a web of routes between China, Central Asia and the Mediterranean.',
      },
      {
        es: 'Por ella viajaban seda, especias y papel, pero también ideas, religiones e inventos. En Roma, la seda china llegó a valer una fortuna.',
        en: 'Silk, spices and paper travelled along it, and so did ideas, religions and inventions. In Rome, Chinese silk came to be worth a fortune.',
      },
      {
        es: 'El nombre «Ruta de la Seda» es moderno: lo popularizó un geógrafo alemán en 1877.',
        en: 'The name "Silk Road" is modern: a German geographer made it popular in 1877.',
      },
    ],
    keyword: { hanzi: '丝绸之路', pinyin: 'sī chóu zhī lù', meaning: { es: 'Ruta de la Seda', en: 'Silk Road' } },
  },
  {
    id: 'h-tang',
    art: 'tang',
    era: { es: 'Dinastía Tang · 618–907', en: 'Tang dynasty · 618–907' },
    title: { es: 'La edad de oro de la poesía', en: 'The golden age of poetry' },
    body: [
      {
        es: 'Bajo los Tang, la capital Chang\'an (la actual Xi\'an) era una de las ciudades más grandes del mundo, llena de mercaderes llegados por la Ruta de la Seda.',
        en: 'Under the Tang, the capital Chang\'an (today\'s Xi\'an) was one of the largest cities in the world, full of merchants who came along the Silk Road.',
      },
      {
        es: 'Fue la gran época de la poesía: se conservan decenas de miles de poemas. Los niños chinos siguen aprendiendo de memoria los de Li Bai y Du Fu.',
        en: 'It was the great age of poetry: tens of thousands of poems survive. Chinese children still learn those of Li Bai and Du Fu by heart.',
      },
      {
        es: 'Muchos poemas Tang tienen solo veinte caracteres. Con lo que estás aprendiendo, no estás tan lejos de leer uno.',
        en: 'Many Tang poems are only twenty characters long. With what you are learning, you are not that far from reading one.',
      },
    ],
    keyword: { hanzi: '诗', pinyin: 'shī', meaning: { es: 'poema', en: 'poem' } },
  },
  {
    id: 'h-tea',
    art: 'tea',
    era: { es: 'Dinastía Tang · hacia 760', en: 'Tang dynasty · c. 760' },
    title: { es: '«Té» y «chá» son la misma palabra', en: '"Tea" and "chá" are the same word' },
    body: [
      {
        es: 'Hacia el año 760, Lu Yu escribió el «Clásico del té», el primer libro del mundo dedicado a esta bebida, que en China se tomaba desde hacía siglos.',
        en: 'Around 760, Lu Yu wrote "The Classic of Tea", the first book in the world devoted to the drink, which China had enjoyed for centuries.',
      },
      {
        es: 'El carácter 茶 se lee «chá» en mandarín, pero «te» en el dialecto del sur de Fujian. Los países que compraron el té por mar a esos puertos dicen té, tea o thé.',
        en: 'The character 茶 is read "chá" in Mandarin but "te" in the dialect of southern Fujian. The countries that bought tea by sea from those ports say tea, té or thé.',
      },
      {
        es: 'Los que lo recibieron por tierra, o a través de Macao, dicen chá, chai o shay. Según cómo llame un idioma al té, casi siempre sabrás por dónde le llegó.',
        en: 'Those that got it overland, or through Macau, say chá, chai or shay. How a language names tea usually tells you which way it arrived.',
      },
    ],
    keyword: { hanzi: '茶', pinyin: 'chá', meaning: { es: 'té', en: 'tea' } },
  },
  {
    id: 'h-song',
    art: 'song',
    era: { es: 'Dinastía Song · 960–1279', en: 'Song dynasty · 960–1279' },
    title: { es: 'Los inventos que cambiaron el mundo', en: 'The inventions that changed the world' },
    body: [
      {
        es: 'Hacia 1040, un artesano llamado Bi Sheng creó la imprenta de tipos móviles: piezas de arcilla, una por carácter, que se podían recolocar. Fue unos cuatro siglos antes de Gutenberg.',
        en: 'Around 1040, a craftsman named Bi Sheng created movable type printing: clay pieces, one per character, that could be rearranged. That was some four centuries before Gutenberg.',
      },
      {
        es: 'En la misma época, los marinos chinos empezaron a navegar con brújula, se pusieron por escrito las primeras fórmulas de la pólvora y circuló el primer papel moneda.',
        en: 'In the same period, Chinese sailors began to navigate by compass, the first gunpowder formulas were written down and the first paper money circulated.',
      },
    ],
    keyword: { hanzi: '书', pinyin: 'shū', meaning: { es: 'libro', en: 'book' } },
  },
  {
    id: 'h-ming',
    art: 'ming',
    era: { es: 'Dinastía Ming · 1368–1644', en: 'Ming dynasty · 1368–1644' },
    title: { es: 'La muralla y los grandes viajes', en: 'The wall and the great voyages' },
    body: [
      {
        es: 'La Gran Muralla se construyó por tramos durante unos dos mil años, pero la muralla de piedra y ladrillo que se visita hoy es, en su mayor parte, obra de los Ming.',
        en: 'The Great Wall was built in stretches over some two thousand years, but the stone and brick wall people visit today is mostly the work of the Ming.',
      },
      {
        es: 'También levantaron la Ciudad Prohibida de Pekín, terminada en 1420. Y entre 1405 y 1433, el almirante Zheng He dirigió siete expediciones con flotas enormes que llegaron hasta la costa oriental de África.',
        en: 'They also raised the Forbidden City in Beijing, completed in 1420. And between 1405 and 1433, Admiral Zheng He led seven expeditions with huge fleets that reached the east coast of Africa.',
      },
      {
        es: 'En chino, la Gran Muralla se llama simplemente 长城: «la muralla larga».',
        en: 'In Chinese, the Great Wall is simply 长城: "the long wall".',
      },
    ],
    keyword: { hanzi: '长城', pinyin: 'Cháng chéng', meaning: { es: 'Gran Muralla', en: 'Great Wall' } },
  },
];
