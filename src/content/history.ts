import type { HistoryCard } from './types';

/**
 * History cards, in chronological order. Each one is unlocked by a lesson
 * (Lesson.unlocks). Keep them short: three paragraphs at most, one keyword.
 * Every date and claim must be checked by the history-writer agent's sources.
 */
export const history: HistoryCard[] = [
  {
    id: 'h-noodles',
    art: 'noodles',
    era: { es: 'Neolítico · hace unos 4.000 años', en: 'Neolithic · about 4,000 years ago' },
    title: { es: 'Fideos de hace 4.000 años', en: '4,000-year-old noodles' },
    body: [
      {
        es: 'En 2005, unos arqueólogos anunciaron un hallazgo insólito en Lajia, en el noroeste de China: un cuenco boca abajo, enterrado bajo tres metros de sedimentos, con restos de fideos de unos 4.000 años.',
        en: 'In 2005, archaeologists announced an unusual find at Lajia, in northwest China: an upside-down bowl, buried under three meters of sediment, holding the remains of noodles about 4,000 years old.',
      },
      {
        es: 'Según el estudio, no eran de trigo sino de mijo, el cereal que se cultivaba allí. Otros investigadores dudan de que se puedan hacer fideos solo con mijo, así que el debate sigue abierto.',
        en: 'According to the study, they were made not from wheat but from millet, the grain farmed there. Other researchers doubt you can make noodles from millet alone, so the debate is still open.',
      },
      {
        es: 'Hoy, a grandes rasgos, el norte de China come más trigo (fideos, empanadillas, bollos) y el sur, más arroz. Un cuenco de fideos, 一碗面条, es una comida muy del norte.',
        en: 'Today, broadly speaking, northern China eats more wheat (noodles, dumplings, buns) and the south more rice. A bowl of noodles, 一碗面条, is a very northern meal.',
      },
    ],
    keyword: { hanzi: '面', pinyin: 'miàn', meaning: { es: 'fideos; harina de trigo', en: 'noodles; wheat flour' } },
  },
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
    id: 'h-chopsticks',
    art: 'chopsticks',
    era: { es: 'Dinastía Shang · hace unos 3.000 años', en: 'Shang dynasty · about 3,000 years ago' },
    title: { es: 'Palillos «rápidos»', en: '"Quick" sticks' },
    body: [
      {
        es: 'Los palillos más antiguos que se conocen son de bronce y tienen unos 3.000 años. Aparecieron en tumbas Shang cerca de Anyang, la misma zona que los huesos oraculares. Se cree que al principio servían sobre todo para cocinar.',
        en: 'The oldest chopsticks we know of are bronze and about 3,000 years old. They were found in Shang tombs near Anyang, the same area as the oracle bones. They are thought to have been used mostly for cooking at first.',
      },
      {
        es: 'Antes se llamaban 箸 (zhù), que se pronuncia igual que 住, «parar». Según un autor del siglo XV, los barqueros evitaban esa palabra de mal agüero y decían 快, «rápido». Después se le añadió encima el radical del bambú (⺮): 筷.',
        en: 'They used to be called 箸 (zhù), which is pronounced exactly like 住, "to stop". According to a 15th-century writer, boatmen avoided that unlucky word and said 快, "quick". Later the bamboo radical (⺮) was added on top: 筷.',
      },
      {
        es: 'Un consejo para la mesa: no claves los palillos de pie en el arroz. Recuerda al incienso que se ofrece a los difuntos. Déjalos apoyados sobre el cuenco o en la mesa.',
        en: 'A tip for the table: never stand your chopsticks upright in the rice. It looks like the incense offered to the dead. Rest them across the bowl or on the table.',
      },
    ],
    keyword: { hanzi: '筷子', pinyin: 'kuài zi', meaning: { es: 'palillos', en: 'chopsticks' } },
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
    id: 'h-wall',
    art: 'wall',
    era: { es: 'Muchas dinastías · más de 2.000 años', en: 'Many dynasties · over 2,000 years' },
    title: { es: '¿Se ve desde el espacio?', en: 'Can you see it from space?' },
    body: [
      {
        es: 'La Gran Muralla no es una sola muralla: son muchas, levantadas por distintos reinos y dinastías durante más de dos mil años. Un estudio oficial de 2012 sumó todos los tramos: unos 21.000 kilómetros.',
        en: 'The Great Wall is not one wall but many, built by different kingdoms and dynasties over more than two thousand years. An official survey in 2012 added up every section: about 21,000 kilometers.',
      },
      {
        es: '¿Se ve a simple vista desde el espacio? Según la NASA, en general no: es larguísima, pero estrecha. En 2003, Yang Liwei, el primer astronauta chino, contó que no la había visto.',
        en: 'Can you see it from space with the naked eye? According to NASA, generally not: it is very long but narrow. In 2003 Yang Liwei, China\'s first astronaut, said he had not seen it.',
      },
      {
        es: 'Si alguien te dice que se ve desde la Luna, ya puedes contestar 不对 (bú duì): «no es así». En chino se la llama también 万里长城, «la muralla larga de diez mil li», una antigua medida de distancia.',
        en: 'If someone tells you it can be seen from the Moon, you can now answer 不对 (bú duì): "that\'s not right". In Chinese it is also called 万里长城, "the long wall of ten thousand li", an old unit of distance.',
      },
    ],
    keyword: { hanzi: '万', pinyin: 'wàn', meaning: { es: 'diez mil', en: 'ten thousand' } },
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
        es: 'Unificó la moneda, los pesos y medidas y, sobre todo, la escritura. Es una de las razones por las que hoy personas que hablan dialectos muy distintos pueden leer los mismos caracteres.',
        en: 'He unified the currency, weights and measures and, above all, the script. It is one reason why people who speak very different dialects can read the same characters today.',
      },
      {
        es: 'Se cree que la palabra «China» viene de «Qin». Su tumba, cerca de Xi\'an, está custodiada por miles de guerreros de terracota, descubiertos por unos campesinos en 1974.',
        en: 'The word "China" is thought to come from "Qin". His tomb near Xi\'an is guarded by thousands of terracotta warriors, found by farmers in 1974.',
      },
    ],
    keyword: { hanzi: '皇帝', pinyin: 'huáng dì', meaning: { es: 'emperador', en: 'emperor' } },
  },
  {
    id: 'h-zodiac',
    art: 'zodiac',
    era: { es: 'Hace más de 2.000 años', en: 'Over 2,000 years ago' },
    title: { es: '¿De qué animal eres?', en: 'Which animal are you?' },
    body: [
      {
        es: 'En China, cada año lleva un animal, en un ciclo de doce: rata, buey, tigre, conejo, dragón, serpiente, caballo, cabra, mono, gallo, perro y cerdo. Cada doce años vuelve el mismo.',
        en: 'In China each year has an animal, in a cycle of twelve: rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog and pig. Every twelve years the same one comes back.',
      },
      {
        es: 'Ya se usaban hace más de 2.000 años, aunque en los textos más antiguos algunos animales eran otros. El año del animal no empieza el 1 de enero, sino con el Año Nuevo lunar, entre finales de enero y febrero.',
        en: 'They were already in use over 2,000 years ago, though some animals differ in the oldest texts. The animal\'s year does not start on January 1 but at the lunar new year, between late January and February.',
      },
      {
        es: 'Para calcular la edad de alguien sin preguntarla directamente, muchos chinos preguntan 你属什么？ («¿de qué animal eres?»). Y se contesta, por ejemplo, 我属马: «soy caballo».',
        en: 'To work out someone\'s age without asking outright, many Chinese people ask 你属什么？ ("which animal are you?"). The answer might be 我属马: "I\'m a horse".',
      },
    ],
    keyword: { hanzi: '属', pinyin: 'shǔ', meaning: { es: 'ser del año de (un animal)', en: 'to be born in the year of (an animal)' } },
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
        es: 'El nombre viene de la dinastía Han, que, con una breve interrupción, gobernó más de cuatro siglos, en la misma época que el Imperio romano. Fue un periodo tan importante que la mayoría de los chinos aún se llaman a sí mismos «pueblo Han».',
        en: 'The name comes from the Han dynasty, which ruled, with one short break, for more than four centuries, at the same time as the Roman Empire. It mattered so much that most Chinese people still call themselves "Han people".',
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
        en: 'Silk, spices and paper traveled along it, and so did ideas, religions and inventions. In Rome, Chinese silk came to be worth a fortune.',
      },
      {
        es: 'El nombre «Ruta de la Seda» es moderno: lo popularizó un geógrafo alemán en 1877.',
        en: 'The name "Silk Road" is modern: a German geographer made it popular in 1877.',
      },
    ],
    keyword: { hanzi: '丝绸之路', pinyin: 'sī chóu zhī lù', meaning: { es: 'Ruta de la Seda', en: 'Silk Road' } },
  },
  {
    id: 'h-compass',
    art: 'compass',
    era: { es: 'De los Han a los Song · siglos I–XII', en: 'Han to Song dynasties · 1st–12th centuries' },
    title: { es: 'Una aguja que señala el sur', en: 'A needle that points south' },
    body: [
      {
        es: 'En chino, la brújula es 指南针: «aguja que señala el sur». Ya en el siglo I, un libro Han hablaba de un «cucharón que señala el sur». La famosa cuchara de imán sobre un tablero es una reconstrucción del siglo XX: no se ha hallado ninguna original y aún se discute cómo funcionaba.',
        en: 'In Chinese, a compass is 指南针: "the needle that points south". In the 1st century, a Han book already spoke of a "south-pointing ladle". The famous lodestone spoon on a board is a 20th-century reconstruction: no original has been found, and how it worked is still debated.',
      },
      {
        es: 'Las pruebas firmes llegan con los Song. Hacia 1088, Shen Kuo describió una aguja frotada con imán que señalaba el sur, aunque algo desviada hacia el este. Y un libro de principios del siglo XII cuenta que los marinos la consultaban cuando el cielo estaba oscuro.',
        en: 'The firm evidence comes from the Song. Around 1088, Shen Kuo described a needle rubbed with lodestone that pointed south, though slightly east of due south. And a book from the early 12th century says sailors checked it when the sky was dark.',
      },
      {
        es: 'En Pekín, donde las calles forman una cuadrícula, mucha gente no indica el camino con izquierda y derecha, sino con los puntos cardinales: 往北走, «ve hacia el norte».',
        en: 'In Beijing, where the streets form a grid, many people give directions not with left and right but with compass points: 往北走, "head north".',
      },
    ],
    keyword: { hanzi: '指南针', pinyin: 'zhǐ nán zhēn', meaning: { es: 'brújula (literalmente, «aguja que señala el sur»)', en: 'compass (literally "south-pointing needle")' } },
  },
  {
    id: 'h-grand-canal',
    art: 'canal',
    era: { es: 'Dinastía Sui · desde 605', en: 'Sui dynasty · from 605' },
    title: { es: 'Un río hecho a mano', en: 'A river made by hand' },
    body: [
      {
        es: 'Los grandes ríos de China corren de oeste a este. Pero el arroz abundaba en el sur, en el valle del Yangtsé, y la corte y los ejércitos estaban en el norte. Hacía falta un camino de agua de sur a norte.',
        en: 'China\'s great rivers run from west to east. But rice was plentiful in the south, in the Yangtze valley, while the court and the armies were in the north. A waterway running south to north was needed.',
      },
      {
        es: 'Ya había canales más antiguos (el primer tramo, de hacia el 486 a. C.), pero a partir del año 605 la dinastía Sui los unió en una gran red. Siglos después, los Yuan la llevaron hasta su capital, la actual Pekín.',
        en: 'Older canals already existed (the first stretch dates from about 486 BCE), but from 605 the Sui dynasty joined them into one great network. Centuries later, the Yuan extended it to their capital, today\'s Beijing.',
      },
      {
        es: 'Hoy, por el tramo sur del Gran Canal siguen pasando barcazas de carga, y desde 2014 es Patrimonio de la Humanidad. En chino, un canal es 运河: 运, «transportar», y 河, «río». Como 火车, «vehículo de fuego», el nombre se explica solo.',
        en: 'Today cargo barges still use the southern part of the Grand Canal, and since 2014 it has been a World Heritage Site. In Chinese, a canal is 运河: 运, "to transport", and 河, "river". Like 火车, "fire vehicle", the name explains itself.',
      },
    ],
    keyword: { hanzi: '运河', pinyin: 'yùn hé', meaning: { es: 'canal (literalmente, «río para transportar»)', en: 'canal (literally "transport river")' } },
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
        es: 'En la misma época, los marinos chinos empezaron a navegar con brújula, se pusieron por escrito las fórmulas de pólvora más antiguas que se conocen y circuló el primer papel moneda.',
        en: 'In the same period, Chinese sailors began to navigate by compass, the oldest known gunpowder formulas were written down and the first paper money circulated.',
      },
    ],
    keyword: { hanzi: '书', pinyin: 'shū', meaning: { es: 'libro', en: 'book' } },
  },
  {
    id: 'h-paper-money',
    art: 'money',
    era: { es: 'Dinastía Song · 1024', en: 'Song dynasty · 1024' },
    title: { es: 'Billetes hace mil años', en: 'Banknotes a thousand years ago' },
    body: [
      {
        es: 'Hacia el año 1000, en Sichuan se pagaba con monedas de hierro, muy pesadas para lo poco que valían. Unos comerciantes empezaron a dar recibos de papel que se podían cambiar por monedas: el 交子 (jiāozi).',
        en: 'Around the year 1000, people in Sichuan paid with iron coins, very heavy for what they were worth. Some merchants began issuing paper receipts that could be exchanged for coins: the 交子 (jiāozi).',
      },
      {
        es: 'En 1024, el gobierno Song empezó a emitirlos él mismo. El jiaozi suele considerarse el papel moneda más antiguo del mundo.',
        en: 'In 1024 the Song government began issuing them itself. The jiaozi is generally considered the oldest paper money in the world.',
      },
      {
        es: 'Mil años después, en China se paga tanto con el móvil, escaneando un código, que en 2024 el gobierno pidió a las tiendas que no rechazaran el 现金 (efectivo), pensando en los mayores y en los turistas extranjeros.',
        en: 'A thousand years later, so much is paid by phone in China, by scanning a code, that in 2024 the government urged shops not to refuse 现金 (cash), with older people and foreign visitors in mind.',
      },
    ],
    keyword: { hanzi: '纸币', pinyin: 'zhǐ bì', meaning: { es: 'billete', en: 'banknote' } },
  },
  {
    id: 'h-su-song',
    art: 'clock',
    era: { es: 'Dinastía Song · 1088', en: 'Song dynasty · 1088' },
    title: { es: 'Una torre que daba la hora', en: 'A tower that told the time' },
    body: [
      {
        es: 'Hacia 1088, en Kaifeng, la capital, el sabio y funcionario Su Song dirigió la construcción de una torre-reloj de unos 12 metros. Movida por agua, hacía girar instrumentos astronómicos y unas figuras anunciaban las horas.',
        en: 'Around 1088, in the capital Kaifeng, the scholar-official Su Song led the building of a clock tower about 12 meters tall. Driven by water, it turned astronomical instruments, and little figures announced the hours.',
      },
      {
        es: 'Funcionó unos cuarenta años, hasta que en 1127 un ejército invasor tomó la ciudad y desmontó la torre. Nunca volvió a funcionar. Pero Su Song había dejado un libro con dibujos detallados, y gracias a él hoy existen réplicas que funcionan.',
        en: 'It ran for about forty years, until in 1127 an invading army took the city and dismantled the tower. It never worked again. But Su Song had left a book with detailed drawings, and thanks to it working replicas exist today.',
      },
      {
        es: 'En chino, 钟 significa a la vez «campana» y «reloj». Y «las tres» puede decirse 三点 o también 三点钟.',
        en: 'In Chinese, 钟 means both "bell" and "clock". And "three o\'clock" can be 三点 or also 三点钟.',
      },
    ],
    keyword: { hanzi: '钟', pinyin: 'zhōng', meaning: { es: 'reloj; campana', en: 'clock; bell' } },
  },
  {
    id: 'h-moon-festival',
    art: 'mooncake',
    era: { es: 'Desde la dinastía Song', en: 'Since the Song dynasty' },
    title: { es: 'La luna y el mes', en: 'Moon and month' },
    body: [
      {
        es: 'Ya sabes que 月 es «luna». En las fechas significa «mes». No es casualidad: en el calendario tradicional chino, cada mes empieza con la luna nueva, así que hacia el día 15 la luna está llena.',
        en: 'You know that 月 means "moon". In dates it means "month". That is no accident: in the traditional Chinese calendar each month begins at the new moon, so around the 15th the moon is full.',
      },
      {
        es: 'La luna llena más famosa es la del 15 del octavo mes: la Fiesta del Medio Otoño (中秋节). Las familias se reúnen a mirar la luna. Ya era una gran fiesta con los Song; los pasteles de luna se sumaron más tarde.',
        en: 'The most famous full moon is the 15th of the eighth month: the Mid-Autumn Festival (中秋节). Families get together to look at the moon. It was already a big festival under the Song; mooncakes joined it later.',
      },
      {
        es: 'Como sigue a la luna, en nuestro calendario cambia de día cada año: cae entre septiembre y principios de octubre.',
        en: 'Because it follows the moon, its date in the Western calendar changes every year: it falls between September and early October.',
      },
    ],
    keyword: { hanzi: '月饼', pinyin: 'yuè bǐng', meaning: { es: 'pastel de luna', en: 'mooncake' } },
  },
  {
    id: 'h-marco-polo',
    art: 'caravan',
    era: { es: 'Dinastía Yuan · hacia 1275–1291', en: 'Yuan dynasty · c. 1275–1291' },
    title: { es: 'Un veneciano en la corte del Kan', en: 'A Venetian at the Khan\'s court' },
    body: [
      {
        es: 'Según su libro, el veneciano Marco Polo llegó a la corte de Kublai Kan hacia 1275 y pasó unos 17 años al servicio de los Yuan, la dinastía mongola. Su capital, Cambaluc, estaba donde hoy está Pekín: en chino, 北京, «la capital del norte», un nombre que llegó después, con los Ming.',
        en: 'According to his book, the Venetian Marco Polo reached the court of Kublai Khan around 1275 and spent about 17 years serving the Yuan, the Mongol dynasty. Their capital, Khanbaliq, stood where Beijing is today: in Chinese 北京, "the northern capital", a name that came later, under the Ming.',
      },
      {
        es: 'Preso en Génova hacia 1298, dictó sus recuerdos a otro preso, Rustichello. El libro hablaba de maravillas como papel moneda hecho con corteza de morera, o unas «piedras negras» que ardían como leña: el carbón.',
        en: 'As a prisoner in Genoa around 1298, he dictated his memories to a fellow prisoner, Rustichello. The book told of marvels such as money printed on paper made from mulberry bark, and "black stones" that burned like logs: coal.',
      },
      {
        es: 'Algunos historiadores dudan de que llegara a China: no menciona la Gran Muralla ni el té, y su nombre no aparece en ningún documento chino conocido. Pero la mayoría de los especialistas cree que sí llegó, porque describe con exactitud cosas como la producción de sal y el papel moneda de los Yuan. El debate sigue.',
        en: 'Some historians doubt he ever reached China: he does not mention the Great Wall or tea, and his name has not been found in any Chinese record. But most specialists think he did, because he describes things like Yuan salt-making and paper money accurately. The debate goes on.',
      },
    ],
    keyword: { hanzi: '北京', pinyin: 'Běi jīng', meaning: { es: 'Pekín (literalmente, «capital del norte»)', en: 'Beijing (literally "northern capital")' } },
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
  {
    id: 'h-pinyin',
    art: 'pinyin',
    era: { es: 'Siglo XX · 1958', en: '20th century · 1958' },
    title: { es: 'El chino con nuestras letras', en: 'Chinese in our alphabet' },
    body: [
      {
        es: 'Cuando escribes Zhōngwén con letras y tildes, usas el pinyin. China lo adoptó oficialmente en 1958. Uno de sus principales autores fue Zhou Youguang, un economista al que hoy llaman «el padre del pinyin».',
        en: 'When you write Zhōngwén with letters and tone marks, you are using pinyin. China officially adopted it in 1958. One of its main creators was Zhou Youguang, an economist now called "the father of pinyin".',
      },
      {
        es: 'Los niños chinos lo aprenden en primero de primaria, junto a sus primeros caracteres, para saber cómo se pronuncian. Y con él escribe mucha gente en el móvil: tecleas el pinyin y eliges el carácter.',
        en: 'Chinese children learn it in first grade, alongside their first characters, to know how they are pronounced. Many people also type with it on their phones: you type the pinyin and pick the character.',
      },
      {
        es: 'Por el pinyin, la prensa en inglés pasó de escribir Peking a Beijing; en español, la RAE sigue prefiriendo Pekín. Zhou Youguang murió en 2017, con 111 años.',
        en: 'Pinyin is why English-language newspapers switched from "Peking" to "Beijing". Zhou Youguang died in 2017, at the age of 111.',
      },
    ],
    keyword: { hanzi: '拼音', pinyin: 'pīn yīn', meaning: { es: 'pinyin (literalmente, «juntar sonidos»)', en: 'pinyin (literally "joining sounds")' } },
  },
];
