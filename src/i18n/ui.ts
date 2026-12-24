import type { L10n, Lang } from '../content';
import { useStore } from '../state/store';

/** Interface strings. Every key needs both languages (checked by the tests). */
export const strings = {
  appName: { es: 'Fast Chinese', en: 'Fast Chinese' },

  // Tabs
  tabLearn: { es: 'Aprender', en: 'Learn' },
  tabReview: { es: 'Practicar', en: 'Practice' },
  tabHistory: { es: 'Historia', en: 'History' },
  tabProfile: { es: 'Perfil', en: 'Profile' },

  // Onboarding
  obTitle: { es: 'Aprende chino, rápido', en: 'Learn Chinese, fast' },
  obLead: {
    es: 'Las palabras más usadas primero, repaso justo antes de olvidar y práctica real de oído, voz y escritura.',
    en: 'The most used words first, review just before you forget, and real practice for ear, voice and hand.',
  },
  obLanguage: { es: 'Tu idioma', en: 'Your language' },
  obGoal: { es: 'Meta diaria', en: 'Daily goal' },
  obLevel: { es: '¿Cuánto chino sabes?', en: 'How much Chinese do you know?' },
  obLevelZero: { es: 'Nada', en: 'None' },
  obLevelSome: { es: 'Algo', en: 'Some' },
  knowsSomeTip: {
    es: 'Ya sabes algo: cada unidad tiene «Ya lo sé: hacer la prueba». Si aciertas el 80 %, te la saltas.',
    en: 'You already know some: each unit has "I know this: take the test". Get 80% right and you skip it.',
  },
  goalCasual: { es: 'Tranquilo', en: 'Casual' },
  goalRegular: { es: 'Constante', en: 'Regular' },
  goalIntense: { es: 'Intenso', en: 'Intense' },
  goalMinutes: { es: '{n} min al día', en: '{n} min a day' },
  obStart: { es: 'Empezar', en: 'Start' },
  obPoint1: { es: 'Lecciones de 5 minutos', en: '5-minute lessons' },
  obPoint2: { es: 'Sin cuenta: tu progreso vive en este dispositivo', en: 'No account: your progress lives on this device' },
  obPoint3: { es: 'Cada lección desbloquea un trozo de historia china', en: 'Every lesson unlocks a piece of Chinese history' },

  // Home
  today: { es: 'Hoy', en: 'Today' },
  dailyGoal: { es: 'Meta diaria', en: 'Daily goal' },
  goalDone: { es: 'Meta cumplida', en: 'Goal reached' },
  xpToday: { es: '{xp} de {goal} XP', en: '{xp} of {goal} XP' },
  streakDays: { es: '{n} días seguidos', en: '{n}-day streak' },
  streakOne: { es: '1 día seguido', en: '1-day streak' },
  streakNone: { es: 'Empieza tu racha hoy', en: 'Start your streak today' },
  reviewDue: { es: 'Repasar {n} palabras', en: 'Review {n} words' },
  reviewDueOne: { es: 'Repasar 1 palabra', en: 'Review 1 word' },
  continueLesson: { es: 'Continuar', en: 'Continue' },
  unit: { es: 'Unidad {n}', en: 'Unit {n}' },
  comingSoon: { es: 'Próximamente', en: 'Coming soon' },
  locked: { es: 'Completa la lección anterior para abrir esta.', en: 'Finish the previous lesson to open this one.' },
  start: { es: 'Empezar', en: 'Start' },
  practiceAgain: { es: 'Practicar de nuevo', en: 'Practise again' },
  lessonWords: { es: '{n} palabras', en: '{n} words' },
  lessonSentences: { es: '{n} frases', en: '{n} sentences' },
  lessonMinutes: { es: 'unos {n} min', en: 'about {n} min' },
  youWillLearn: { es: 'Vas a aprender', en: 'You will learn' },
  allDone: { es: 'Has completado todas las lecciones disponibles. Pronto habrá más.', en: 'You have finished every lesson available. More are coming.' },

  // Session
  continue: { es: 'Continuar', en: 'Continue' },
  check: { es: 'Comprobar', en: 'Check' },
  skip: { es: 'Saltar', en: 'Skip' },
  correct: { es: 'Correcto', en: 'Correct' },
  almost: { es: 'Casi. La respuesta era:', en: 'Not quite. The answer was:' },
  newWord: { es: 'Palabra nueva', en: 'New word' },
  strokes: { es: 'Ver trazos', en: 'Show strokes' },
  hideStrokes: { es: 'Ocultar trazos', en: 'Hide strokes' },
  listen: { es: 'Escuchar', en: 'Listen' },
  qRead: { es: '¿Qué significa?', en: 'What does it mean?' },
  qRecall: { es: '¿Cómo se dice?', en: 'How do you say it?' },
  qListen: { es: '¿Qué has oído?', en: 'What did you hear?' },
  qListenHanzi: { es: 'Elige lo que has oído', en: 'Pick what you heard' },
  qTone: { es: '¿Qué tono has oído?', en: 'Which tone did you hear?' },
  qBuild: { es: 'Construye la frase', en: 'Build the sentence' },
  qWrite: { es: 'Escribe el carácter', en: 'Write the character' },
  qSpeak: { es: 'Dilo en voz alta', en: 'Say it aloud' },
  qType: { es: 'Escribe cómo suena', en: 'Type how it sounds' },
  typeHint: { es: 'En pinyin. Los tonos son opcionales: ni3 hao3 o nǐ hǎo.', en: 'In pinyin. Tones are optional: ni3 hao3 or nǐ hǎo.' },
  typeAddTones: { es: '¡Bien! La próxima vez prueba a añadir los tonos con números.', en: 'Nice! Next time try adding the tones as numbers.' },
  typeTonesWrong: { es: 'Las letras están bien, pero algún tono no.', en: 'The letters are right, but a tone is not.' },
  qMatch: { es: 'Une las parejas', en: 'Match the pairs' },
  qDialogue: { es: 'Completa la conversación', en: 'Complete the conversation' },
  yourTurn: { es: 'Te toca', en: 'Your turn' },
  speakerA: { es: 'Persona A', en: 'Person A' },
  speakerB: { es: 'Persona B', en: 'Person B' },
  listenAgain: { es: 'Escuchar otra vez', en: 'Listen again' },
  showPinyin: { es: 'Ver pinyin', en: 'Show pinyin' },
  tapTiles: { es: 'Toca las palabras en orden', en: 'Tap the words in order' },
  writeHint: { es: 'Sigue el orden de los trazos. Si dudas, te mostramos el siguiente.', en: 'Follow the stroke order. If you hesitate, we show the next one.' },
  watchFirst: { es: 'Ver animación', en: 'Watch animation' },
  tapToSpeak: { es: 'Toca y habla', en: 'Tap and speak' },
  listening: { es: 'Escuchando…', en: 'Listening…' },
  heard: { es: 'Hemos oído:', en: 'We heard:' },
  heardNothing: { es: 'No hemos oído nada. Inténtalo otra vez.', en: 'We heard nothing. Try again.' },
  micDenied: { es: 'Sin permiso de micrófono. Repite en voz alta y continúa.', en: 'No microphone permission. Repeat aloud and continue.' },
  tryAgain: { es: 'Inténtalo otra vez', en: 'Try again' },
  iSaidIt: { es: 'Ya lo he dicho', en: 'I said it' },
  selfCheck: { es: 'Escucha, repite en voz alta e imita la melodía.', en: 'Listen, repeat aloud and copy the melody.' },
  checksMelody: { es: 'Toca y repite. Comprobamos el tono.', en: 'Tap and repeat. We check the tone.' },
  checksWords: {
    es: 'Toca y habla. Comprobamos las palabras, no los tonos: imita bien la melodía.',
    en: 'Tap and speak. We check the words, not the tones: copy the melody closely.',
  },
  qSpeakRecall: { es: 'Dilo en chino', en: 'Say it in Chinese' },
  sayFromMemory: { es: 'Toca y dilo de memoria', en: 'Tap and say it from memory' },
  selfRecall: { es: 'Dilo en voz alta y después mira la respuesta.', en: 'Say it aloud, then see the answer.' },
  didYouSayIt: { es: '¿Lo habías dicho así?', en: 'Is that what you said?' },
  seeAnswer: { es: 'Ver la respuesta', en: 'See the answer' },
  saidRight: { es: 'Sí, así', en: 'Yes, like that' },
  saidWrong: { es: 'No me ha salido', en: 'I missed it' },
  qRolePlay: { es: 'Ahora, una conversación', en: 'Now, a conversation' },
  rolePlayHow: {
    es: 'La otra persona te habla. Cuando te toque, verás qué decir en español: dilo en chino.',
    en: 'The other person talks to you. On your turn you see what to say in English: say it in Chinese.',
  },
  rolePlayDone: { es: 'Conversación completa', en: 'Conversation complete' },
  rolePlayAll: { es: 'Has dicho todas tus frases sin ver la respuesta.', en: 'You said every line without seeing the answer.' },
  rolePlaySome: { es: 'Sin ver la respuesta: {n} de {total} frases.', en: 'Without seeing the answer: {n} of {total} lines.' },
  rolePlayNone: { es: 'La próxima vez, intenta decir alguna frase antes de ver la respuesta.', en: 'Next time, try saying a line before you see the answer.' },
  sayThis: { es: 'Te toca. Di:', en: 'Your turn. Say:' },
  sayInChinese: { es: 'Toca y dilo en chino', en: 'Tap and say it in Chinese' },
  tapToRepeat: { es: 'Toca para repetir. A veces nos equivocamos nosotros.', en: 'Tap to try again. Sometimes the mistake is ours.' },
  saidLikeThis: { es: 'Se dice así:', en: 'This is how you say it:' },
  correctTone: { es: 'Tono correcto', en: 'Right tone' },
  chartModel: { es: 'Modelo', en: 'Model' },
  nowYouSayIt: { es: 'Ahora dilo tú', en: 'Now you say it' },
  you: { es: 'Tú', en: 'You' },
  otherPerson: { es: 'La otra persona', en: 'The other person' },
  cantSpeak: { es: 'Ahora no puedo hablar', en: "I can't speak now" },
  quitTitle: { es: '¿Salir de la lección?', en: 'Leave the lesson?' },
  quitBody: { es: 'Perderás el avance de esta sesión.', en: 'You will lose the progress of this session.' },
  quitStay: { es: 'Seguir', en: 'Keep going' },
  quitLeave: { es: 'Salir', en: 'Leave' },
  toneN: { es: 'Tono {n}', en: 'Tone {n}' },

  // Completion
  lessonComplete: { es: 'Lección completada', en: 'Lesson complete' },
  reviewComplete: { es: 'Repaso completado', en: 'Review complete' },
  accuracy: { es: 'Aciertos', en: 'Accuracy' },
  newWords: { es: 'Palabras nuevas', en: 'New words' },
  remembered: { es: 'Recordadas', en: 'Remembered' },
  streak: { es: 'Racha', en: 'Streak' },
  days: { es: 'días', en: 'days' },
  day: { es: 'día', en: 'day' },
  unlocked: { es: 'Has desbloqueado', en: 'You unlocked' },
  readNow: { es: 'Leer ahora', en: 'Read now' },
  goalReachedToast: { es: 'Meta diaria cumplida', en: 'Daily goal reached' },
  streakGrewToast: { es: 'Tu racha sube a {n}', en: 'Your streak grows to {n}' },
  reviewTomorrow: { es: 'Estas palabras volverán mañana, justo antes de que las olvides.', en: 'These words come back tomorrow, just before you forget them.' },

  // Review
  reviewTitle: { es: 'Practicar', en: 'Practice' },
  reviewLead: {
    es: 'Cada palabra vuelve justo antes de que la olvides. Si aciertas, tarda más en volver.',
    en: 'Each word returns just before you forget it. Get it right and it stays away longer.',
  },
  dueNow: { es: 'para repasar ahora', en: 'to review now' },
  startReview: { es: 'Empezar repaso', en: 'Start review' },
  nothingDue: { es: 'Todo al día', en: 'All caught up' },
  nextReview: { es: 'Próximo repaso: {when}', en: 'Next review: {when}' },
  noWordsYet: { es: 'Completa tu primera lección y tus palabras aparecerán aquí.', en: 'Finish your first lesson and your words will show up here.' },
  wordBank: { es: 'Tus palabras', en: 'Your words' },
  inMinutes: { es: 'en {n} min', en: 'in {n} min' },
  inHours: { es: 'en {n} h', en: 'in {n} h' },
  inDays: { es: 'en {n} d', en: 'in {n} d' },
  now: { es: 'ahora', en: 'now' },
  tomorrow: { es: 'mañana', en: 'tomorrow' },

  // History
  historyTitle: { es: 'Historia', en: 'History' },
  historyLead: { es: 'Cada lección desbloquea un capítulo.', en: 'Each lesson unlocks a chapter.' },
  unlockWith: { es: 'Se abre con «{lesson}»', en: 'Opens with "{lesson}"' },
  keyword: { es: 'Palabra para recordar', en: 'A word to keep' },
  close: { es: 'Cerrar', en: 'Close' },
  chaptersCount: { es: '{n} de {total} capítulos', en: '{n} of {total} chapters' },

  // Readings
  reading: { es: 'Lectura', en: 'Reading' },
  readingSub: { es: 'Lectura · {n} preguntas', en: 'Reading · {n} questions' },
  readingTapHint: { es: 'Toca una palabra para ver qué significa.', en: 'Tap a word to see what it means.' },
  readingPinyin: { es: 'Pinyin', en: 'Pinyin' },
  readingTranslation: { es: 'Traducción', en: 'Translation' },
  earOnly: { es: 'Solo escuchar', en: 'Ears only' },
  revealLine: { es: 'Toca para ver el texto', en: 'Tap to see the text' },
  listenAll: { es: 'Escuchar todo', en: 'Listen to it all' },
  stopListening: { es: 'Parar', en: 'Stop' },
  listenLine: { es: 'Escuchar la frase', en: 'Listen to the sentence' },
  checkUnderstanding: { es: 'Comprobar si lo has entendido', en: 'Check what you understood' },
  questionOf: { es: 'Pregunta {n} de {total}', en: 'Question {n} of {total}' },
  readingComplete: { es: 'Lectura completada', en: 'Reading complete' },
  answersRight: { es: 'Aciertos', en: 'Correct' },
  readAgain: { es: 'Volver al texto', en: 'Back to the text' },

  // Unit tests
  testOut: { es: 'Ya lo sé: hacer la prueba', en: 'I know this: take the test' },
  testPassed: { es: 'Unidad superada', en: 'Unit passed' },
  testFailed: { es: 'Aún no', en: 'Not yet' },
  testFailedHint: {
    es: 'Hace falta acertar el {n} % a la primera. Haz las lecciones: irás rápido con lo que ya sabes.',
    en: 'You need {n}% right first time. Take the lessons: what you know will make them quick.',
  },
  lessonsSkipped: { es: 'Lecciones superadas', en: 'Lessons passed' },

  // Essentials
  essentials: { es: 'Esenciales', en: 'Essentials' },
  essentialsSub: { es: 'Las palabras más usadas del chino hablado', en: 'The most used words in spoken Chinese' },
  coverage: { es: 'Cobertura', en: 'Coverage' },
  coverageLead: {
    es: 'de lo que se dice en chino son palabras que ya dominas',
    en: 'of spoken Chinese is words you know well',
  },
  coverageSeen: {
    es: 'Con las que ya has visto llegas al {p}. Una palabra pasa a dominada cuando la aciertas en un repaso, otro día.',
    en: 'With the words you have seen, you reach {p}. A word counts as known well once you get it right in a review on a later day.',
  },
  coverageGainSeen: { es: 'Cobertura · vistas', en: 'Coverage · seen' },
  coverageGainSolid: { es: 'Cobertura · dominadas', en: 'Coverage · known well' },
  coverageInfoStages: {
    es: 'La cifra grande cuenta solo las palabras que dominas: las que has acertado en un repaso al menos un día después de aprenderlas. La parte clara de la barra son las que ya has visto.',
    en: 'The big number counts only the words you know well: the ones you got right in a review at least a day after learning them. The light part of the bar is the ones you have seen.',
  },
  coverageAbout: { es: '¿Qué mide esta cifra?', en: 'What does this number measure?' },
  coverageInfoWords: {
    es: 'Cuenta palabras, no comprensión: de cada 100 palabras que se dicen en chino, cuántas has aprendido ya.',
    en: 'It counts words, not understanding: out of every 100 words said in Chinese, how many you have already learned.',
  },
  coverageInfoGoal: {
    es: 'Para seguir una conversación hace falta conocer alrededor del 95 % de sus palabras. Las 100 más usadas ya son más de la mitad de todo lo que se dice.',
    en: 'Following a conversation takes knowing about 95% of its words. The 100 most used already make up over half of everything said.',
  },
  coverageInfoSource: {
    es: 'Datos: SUBTLEX-CH (Cai y Brysbaert, 2010), 33,5 millones de palabras de subtítulos de cine y televisión; datos de libre acceso de la Universidad de Gante.',
    en: 'Data: SUBTLEX-CH (Cai and Brysbaert, 2010), 33.5 million words of film and TV subtitles; freely available data from Ghent University.',
  },
  coverageInfoLeftOut: {
    es: 'La lista deja fuera algunas palabras que casi solo se oyen en el cine y algunas groserías.',
    en: 'The list leaves out a few words heard almost only in films, and a few rude ones.',
  },
  learnWords: { es: 'Aprender {n} palabras', en: 'Learn {n} words' },
  learnWord: { es: 'Aprender 1 palabra', en: 'Learn 1 word' },
  practiseEssentials: { es: 'Repasar las esenciales', en: 'Practise the essentials' },
  essentialsAllKnown: {
    es: 'Ya conoces todas las esenciales. Repásalas para que no se te olviden.',
    en: 'You know every essential word. Practise them so they stay.',
  },
  byFrequency: { es: 'Por frecuencia', en: 'By frequency' },
  tierTop: { es: 'Las {n} más usadas', en: 'The top {n}' },
  tierAll: { es: 'Todas ({n})', en: 'All of them ({n})' },
  tierShare: { es: '{p} del habla', en: '{p} of speech' },
  wordKnown: { es: 'ya la dominas', en: 'known well' },
  wordSeen: { es: 'vista, por consolidar', en: 'seen, not consolidated yet' },
  wordUnknown: { es: 'por aprender', en: 'not learned yet' },
  wordRank: { es: 'Puesto {rank} · {n} de cada {per} palabras', en: 'Rank {rank} · {n} in every {per} words' },
  inASentence: { es: 'En una frase', en: 'In a sentence' },
  essentialsComplete: { es: 'Palabras aprendidas', en: 'Words learned' },

  // Practice tools
  phrasebook: { es: 'Frases y palabras', en: 'Words and phrases' },
  searchWords: { es: 'Buscar en chino, pinyin o español', en: 'Search in Chinese, pinyin or English' },
  scopeMine: { es: 'Mías', en: 'Mine' },
  scopeAll: { es: 'Todo', en: 'Everything' },
  phrasebookHint: {
    es: 'Toca una para oírla. «Enséñalo» la pone en grande para mostrársela a alguien, por ejemplo a un camarero.',
    en: 'Tap one to hear it. "Show it" makes it big so you can show it to someone, such as a waiter.',
  },
  noMatches: { es: 'Nada coincide con tu búsqueda.', en: 'Nothing matches your search.' },
  showIt: { es: 'Enséñalo', en: 'Show it' },
  practiceTools: { es: 'Practica a tu aire', en: 'Practice your way' },
  toneTrainer: { es: 'Entrenador de tonos', en: 'Tone trainer' },
  toneTrainerSub: { es: 'Di una sílaba y mira tu curva sobre la correcta', en: 'Say a syllable and see your pitch over the right one' },
  trainerAsk: { es: 'Escucha y dilo tú', en: 'Listen, then say it' },
  trainerLegend: {
    es: 'La línea de color es el tono correcto. Al hablar, tu voz se dibuja encima.',
    en: 'The colored line is the right tone. When you speak, your voice is drawn over it.',
  },
  trainerSpeak: { es: 'Hablar', en: 'Speak' },
  trainerAgain: { es: 'Otra vez', en: 'Again' },
  trainerListening: { es: 'Te escucho…', en: 'Listening…' },
  trainerNext: { es: 'Otra sílaba', en: 'Next syllable' },
  trainerRight: { es: '¡Bien! Tono {n} reconocido.', en: 'Nice! Tone {n} recognized.' },
  trainerHeard: { es: 'Ha sonado más como el tono {n}.', en: 'That sounded more like tone {n}.' },
  trainerHint1: {
    es: 'Mantén la nota alta y recta, como si cantaras un «laaa» largo.',
    en: 'Hold a high, level note, as if singing a long "laaa".',
  },
  trainerHint2: {
    es: 'Empieza a media altura y sube, como un «¿Sí?» de sorpresa.',
    en: 'Start mid-high and rise, like a surprised "Yes?".',
  },
  trainerHint2Dip: {
    es: 'Tu voz ha bajado antes de subir. Sube desde el principio, como un «¿Sí?» de sorpresa.',
    en: 'Your voice dropped before it rose. Rise from the start, like a surprised "Yes?".',
  },
  trainerHint3: {
    es: 'Baja enseguida a tu voz más grave. Al final puede quedarse ahí o rebotar, como en «Bueeeno…».',
    en: 'Drop to your lowest voice at once. At the end it can stay there or bounce up, like a doubtful "Well…".',
  },
  trainerHint4: {
    es: 'Empieza alto y cae en seco, como un «¡No!» rotundo.',
    en: 'Start high and drop sharply, like a firm "No!".',
  },
  trainerNoVoice: {
    es: 'No te he oído bien. Acércate al micrófono y di la sílaba entera.',
    en: "I couldn't hear you well. Get closer to the microphone and say the whole syllable.",
  },
  trainerDisclaimer: {
    es: 'El reconocimiento es orientativo: también se equivoca. Fíjate sobre todo en la forma de tu curva.',
    en: 'Recognition is a guide and makes mistakes. Focus on the shape of your curve.',
  },
  micInsecure: {
    es: 'El micrófono solo funciona si la app se abre con https o en localhost. En la versión instalada desde la tienda funcionará directamente.',
    en: 'The microphone only works when the app is opened over https or on localhost. The store version will work directly.',
  },
  micUnavailable: { es: 'Este navegador no da acceso al micrófono.', en: 'This browser gives no access to the microphone.' },

  // Profile
  yourCharacters: { es: 'Tus caracteres', en: 'Your characters' },
  charactersHint: {
    es: 'Cuanto más oscuro, mejor lo recuerdas. Unos 1.000 caracteres bastan para cerca del 90 % de un texto corriente.',
    en: 'The darker, the better you remember it. About 1,000 characters cover roughly 90% of everyday text.',
  },
  level: { es: 'Nivel {n}', en: 'Level {n}' },
  xpTotal: { es: '{n} XP', en: '{n} XP' },
  toNext: { es: '{n} XP para el nivel {level}', en: '{n} XP to level {level}' },
  statStreak: { es: 'Racha', en: 'Streak' },
  statBest: { es: 'Mejor racha', en: 'Best streak' },
  statWords: { es: 'Palabras', en: 'Words' },
  statLessons: { es: 'Lecciones', en: 'Lessons' },
  settings: { es: 'Ajustes', en: 'Settings' },
  language: { es: 'Idioma', en: 'Language' },
  setSpeaking: { es: 'Ejercicios de hablar', en: 'Speaking exercises' },
  setWriting: { es: 'Ejercicios de escritura', en: 'Writing exercises' },
  setSound: { es: 'Efectos de sonido', en: 'Sound effects' },
  setSlow: { es: 'Audio lento', en: 'Slow audio' },
  audioTest: { es: 'Probar audio', en: 'Test audio' },
  audioTesting: { es: 'Reproduciendo 你好…', en: 'Playing 你好…' },
  audioOk: {
    es: 'El navegador dice que ha sonado. Si no lo has oído, sube el volumen multimedia y, en iPhone, quita el modo silencio.',
    en: 'The browser reports it played. If you heard nothing, turn up the media volume and, on iPhone, turn off silent mode.',
  },
  audioFailed: {
    es: 'No se ha podido reproducir ({code}). Instala o descarga la voz en chino del sistema y vuelve a probar.',
    en: 'It could not play ({code}). Install or download the system Chinese voice and try again.',
  },
  audioRecorded: { es: 'Voz: la grabada para la app.', en: 'Voice: the one recorded for the app.' },
  audioVoice: { es: 'Voz del dispositivo: {name}', en: 'Device voice: {name}' },
  audioNoVoice: { es: 'Voz: ninguna en chino (hay {n} voces en total)', en: 'Voice: no Chinese one ({n} voices in total)' },
  audioHowTo: {
    es: 'Android: Ajustes → Sistema → Idioma → Salida de texto a voz → Motor de Google → Instalar datos de voz → Chino (Mandarín, China). iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Chino (China continental). La ruta exacta cambia según la marca del móvil.',
    en: 'Android: Settings → System → Language → Text-to-speech output → Google engine → Install voice data → Chinese (Mandarin, China). iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese (China mainland). The exact path varies by phone brand.',
  },
  audioProblem: {
    es: 'El audio no ha sonado. Pulsa para ver cómo arreglarlo.',
    en: 'The audio did not play. Tap to see how to fix it.',
  },
  micInfoInstalled: {
    es: 'En la app instalada, el iPhone no permite el reconocimiento de voz. En las frases, compara con el audio y decide tú si lo has dicho bien; el tono de las sílabas sueltas lo sigue corrigiendo la app. Si la abres en Safari, también comprueba las frases, pero el progreso va aparte.',
    en: 'In the installed app, iPhone does not allow speech recognition. For sentences, compare with the audio and judge yourself; the app still checks the tone of single syllables. If you open it in Safari it checks sentences too, but progress there is separate.',
  },
  micInfo: {
    es: 'El reconocimiento de voz no está disponible en este navegador: los ejercicios de hablar serán de escuchar y repetir.',
    en: 'Speech recognition is not available in this browser: speaking exercises become listen-and-repeat.',
  },
  data: { es: 'Datos', en: 'Data' },
  exportData: { es: 'Exportar progreso', en: 'Export progress' },
  importData: { es: 'Importar progreso', en: 'Import progress' },
  importBad: { es: 'El archivo no es una copia válida.', en: 'That file is not a valid backup.' },
  importOk: { es: 'Progreso importado.', en: 'Progress imported.' },
  resetData: { es: 'Borrar todo el progreso', en: 'Erase all progress' },
  resetConfirm: { es: '¿Borrar todo tu progreso? No se puede deshacer.', en: 'Erase all your progress? This cannot be undone.' },
  resetYes: { es: 'Borrar', en: 'Erase' },
  cancel: { es: 'Cancelar', en: 'Cancel' },
  testing: { es: 'Pruebas', en: 'Testing' },
  unlockAll: { es: 'Abrir todas las lecciones', en: 'Unlock every lesson' },
  voiceCredits: {
    es: 'Voces: las palabras son de Chen Wang y Yue Tan, del proyecto Audio-CMN (2015, con Nicolas Vion y Hugo Pierre Lopez), licencia CC BY-SA 4.0, recortadas y con el volumen igualado. Las frases las dice una voz artificial, Kokoro (Apache 2.0).',
    en: 'Voices: words are by Chen Wang and Yue Tan, from the Audio-CMN project (2015, with Nicolas Vion and Hugo Pierre Lopez), licensed CC BY-SA 4.0, trimmed and evened out in volume. Sentences are said by an artificial voice, Kokoro (Apache 2.0).',
  },
  voiceSource: { es: 'Ver Audio-CMN', en: 'See Audio-CMN' },
  voiceLicence: { es: 'Ver la licencia', en: 'See the licence' },
  versionTitle: { es: 'Versión', en: 'Version' },
  version: {
    es: 'Versión instalada: {v} ({date})',
    en: 'Installed version: {v} ({date})',
  },

  installTitle: { es: 'Instálala en tu iPhone', en: 'Install it on your iPhone' },
  installStep1: { es: 'En Safari, pulsa Compartir', en: 'In Safari, tap Share' },
  installStep1b: {
    es: '¿No lo ves? Pulsa antes',
    en: 'Can’t see it? First tap',
  },
  installStep2: {
    es: 'Baja y elige «Añadir a pantalla de inicio» (o «Agregar…»). Si no sale, pulsa «Ver más».',
    en: 'Scroll down and choose “Add to Home Screen”. If it is missing, tap “View More”.',
  },
  installStep3: { es: 'Pulsa «Añadir» y ábrela desde su icono.', en: 'Tap “Add” and open it from its icon.' },
  installWhy: {
    es: 'Hazlo antes de empezar: lo que avances en el navegador no pasa a la app instalada.',
    en: 'Do it before you start: progress made in the browser does not move to the installed app.',
  },
  updateReady: { es: 'Hay una versión nueva', en: 'There is a new version' },
  updateApply: { es: 'Actualizar', en: 'Update' },
  updateCheck: { es: 'Buscar actualización', en: 'Check for updates' },
  updateChecking: { es: 'Buscando…', en: 'Checking…' },
  updateLatest: { es: 'Ya tienes la última versión.', en: 'You have the latest version.' },
  updateDownloading: { es: 'Descargando la versión nueva…', en: 'Downloading the new version…' },
  updateFailed: { es: 'No se ha podido comprobar. ¿Tienes conexión?', en: 'Could not check. Are you online?' },
} satisfies Record<string, L10n>;

export type StringKey = keyof typeof strings;

export function translate(lang: Lang, key: StringKey, vars?: Record<string, string | number>): string {
  let text: string = strings[key][lang];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}

export interface Translator {
  lang: Lang;
  /** Interface string by key. */
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
  /** Picks the learner's language from content. */
  l: (text: L10n) => string;
}

export function useT(): Translator {
  const lang = useStore().settings.lang;
  return {
    lang,
    t: (key, vars) => translate(lang, key, vars),
    l: (text) => text[lang],
  };
}
