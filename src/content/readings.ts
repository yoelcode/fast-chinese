import type { L10n, Reading, ReadingLine } from './types';

/**
 * Graded readings: short dialogues and stories built only from words the
 * learner already knows. Each one unlocks after the lesson named in `after`.
 * Tokens are written space-separated here for readability.
 */

const ANA: L10n = { es: 'Ana', en: 'Ana' };
const LI: L10n = { es: 'Li', en: 'Li' };
const LUCIA: L10n = { es: 'Lucía', en: 'Lucía' };
const WANG: L10n = { es: 'Wang', en: 'Wang' };
const SELLER: L10n = { es: 'Vendedora', en: 'Seller' };

function line(speaker: L10n | null, tokens: string, es: string, en: string): ReadingLine {
  return { ...(speaker ? { speaker } : {}), tokens: tokens.trim().split(/\s+/), translation: { es, en } };
}

export const readings: Reading[] = [
  {
    id: 'r-stairs',
    after: 'l-hello',
    title: { es: 'En la escalera', en: 'On the stairs' },
    intro: {
      es: 'Ana baja con prisa y se cruza con Li, un vecino al que hace tiempo que no ve.',
      en: "Ana is rushing downstairs and runs into Li, a neighbor she hasn't seen for a while.",
    },
    lines: [
      line(ANA, '你好 ！', '¡Hola!', 'Hello!'),
      line(LI, '你好 ！ 你好 吗 ？', '¡Hola! ¿Cómo estás?', 'Hello! How are you?'),
      line(ANA, '很 好 ， 谢谢 ！', 'Muy bien, gracias.', 'Very well, thanks!'),
      line(ANA, '对不起 ！', '(Le da con el bolso sin querer.) ¡Perdón!', '(She accidentally bumps him with her bag.) Sorry!'),
      line(LI, '没关系 。', 'No pasa nada.', "It's all right."),
      line(ANA, '再见 ！', '¡Adiós!', 'Bye!'),
      line(LI, '再见 ！', '¡Adiós!', 'Bye!'),
    ],
    questions: [
      {
        question: { es: '¿Cómo está Ana?', en: 'How is Ana?' },
        options: [
          { es: 'Muy bien', en: 'Very well' },
          { es: 'Mal', en: 'Not well' },
          { es: 'No lo dice', en: 'She does not say' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué contesta Li cuando Ana pide perdón?', en: 'What does Li say when Ana apologises?' },
        options: [
          { es: 'No pasa nada', en: "It's all right" },
          { es: 'Gracias', en: 'Thank you' },
          { es: 'Hola', en: 'Hello' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-new-friend',
    after: 'l-countries',
    title: { es: 'Un amigo nuevo', en: 'A new friend' },
    intro: {
      es: 'Lucía conoce a Wang en una tetería de Madrid.',
      en: 'Lucía meets Wang in a tea house in Madrid.',
    },
    lines: [
      line(WANG, '你好 ！ 你 是 美国 人 吗 ？', '¡Hola! ¿Eres estadounidense?', 'Hello! Are you American?'),
      line(LUCIA, '不 是 ， 我 是 西班牙 人 。', 'No, soy española.', "No, I'm Spanish."),
      line(LUCIA, '你 是 中国 人 吗 ？', 'Y tú, ¿eres chino?', 'And are you Chinese?'),
      line(WANG, '是 ， 我 是 中国 人 。', 'Sí, soy chino.', "Yes, I'm Chinese."),
      line(LUCIA, '我 妈妈 也 是 中国 人 ！', '¡Mi madre también es china!', 'My mom is Chinese too!'),
      line(WANG, '你 喝 茶 吗 ？', '¿Quieres un té?', 'Would you like some tea?'),
      line(LUCIA, '喝 ！ 谢谢 ！', '¡Sí! ¡Gracias!', 'Yes! Thank you!'),
      line(WANG, '不客气 。', 'De nada.', "You're welcome."),
    ],
    questions: [
      {
        question: { es: '¿De dónde es Lucía?', en: 'Where is Lucía from?' },
        options: [
          { es: 'De España', en: 'Spain' },
          { es: 'De Estados Unidos', en: 'The United States' },
          { es: 'De China', en: 'China' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Quién más es chino?', en: 'Who else is Chinese?' },
        options: [
          { es: 'La madre de Lucía', en: "Lucía's mom" },
          { es: 'El padre de Lucía', en: "Lucía's dad" },
          { es: 'Nadie más', en: 'Nobody else' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué va a beber Lucía?', en: 'What is Lucía going to drink?' },
        options: [
          { es: 'Té', en: 'Tea' },
          { es: 'Agua', en: 'Water' },
          { es: 'Nada', en: 'Nothing' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-my-family',
    after: 'l-pictures',
    title: { es: 'Mi familia', en: 'My family' },
    intro: {
      es: 'Marta, una chica de Sevilla, habla de su familia.',
      en: 'Marta, a girl from Seville, talks about her family.',
    },
    lines: [
      line(null, '我 是 西班牙 人 。', 'Soy española.', "I'm Spanish."),
      line(null, '我 爸爸 是 西班牙 人 ， 我 妈妈 是 中国 人 。', 'Mi padre es español y mi madre es china.', 'My dad is Spanish and my mom is Chinese.'),
      line(null, '妈妈 喝 茶 。', 'Mamá bebe té.', 'Mom drinks tea.'),
      line(null, '爸爸 不 喝 茶 ， 他 喝 水 。', 'Papá no bebe té: bebe agua.', "Dad doesn't drink tea; he drinks water."),
      line(null, '我 也 喝 茶 。', 'Yo también bebo té.', 'I drink tea too.'),
    ],
    questions: [
      {
        question: { es: '¿De dónde es la madre de Marta?', en: "Where is Marta's mom from?" },
        options: [
          { es: 'De China', en: 'China' },
          { es: 'De España', en: 'Spain' },
          { es: 'De Estados Unidos', en: 'The United States' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué bebe el padre?', en: 'What does the dad drink?' },
        options: [
          { es: 'Agua', en: 'Water' },
          { es: 'Té', en: 'Tea' },
          { es: 'Nada', en: 'Nothing' },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 'r-market',
    after: 'l-shopping',
    title: { es: 'En el mercado', en: 'At the market' },
    intro: {
      es: 'Lucía está de viaje en Pekín y se para en un puesto del mercado.',
      en: 'Lucía is travelling in Beijing and stops at a market stall.',
    },
    lines: [
      line(SELLER, '你好 ！', '¡Hola!', 'Hello!'),
      line(LUCIA, '你好 ！ 有 茶 吗 ？', '¡Hola! ¿Tiene té?', 'Hello! Do you have tea?'),
      line(SELLER, '有 ！', '¡Sí, tenemos!', 'Yes, we do!'),
      line(LUCIA, '这个 多少 钱 ？', '¿Cuánto cuesta este?', 'How much is this one?'),
      line(SELLER, '三十五 。', 'Treinta y cinco (yuanes).', 'Thirty-five (yuan).'),
      line(LUCIA, '那个 多少 钱 ？', '¿Y ese, cuánto cuesta?', 'And how much is that one?'),
      line(SELLER, '那个 九十九 。', 'Ese, noventa y nueve.', 'That one is ninety-nine.'),
      line(LUCIA, '我 要 这个 茶 。 谢谢 ！', 'Me llevo este té. ¡Gracias!', "I'll take this tea. Thanks!"),
      line(SELLER, '不客气 。 再见 ！', 'De nada. ¡Adiós!', "You're welcome. Bye!"),
    ],
    questions: [
      {
        question: { es: '¿Cuánto paga Lucía?', en: 'How much does Lucía pay?' },
        options: [
          { es: '35 yuanes', en: '35 yuan' },
          { es: '99 yuanes', en: '99 yuan' },
          { es: '11 yuanes', en: '11 yuan' },
        ],
        answer: 0,
      },
      {
        question: { es: '¿Qué compra?', en: 'What does she buy?' },
        options: [
          { es: 'Té', en: 'Tea' },
          { es: 'Agua', en: 'Water' },
          { es: 'Nada', en: 'Nothing' },
        ],
        answer: 0,
      },
    ],
  },
];
