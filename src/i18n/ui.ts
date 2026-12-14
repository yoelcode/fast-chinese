import type { L10n, Lang } from '../content';
import { useStore } from '../state/store';

/** Interface strings. Every key needs both languages (checked by the tests). */
export const strings = {
  appName: { es: 'Fast Chinese', en: 'Fast Chinese' },

  // Tabs
  tabLearn: { es: 'Aprender', en: 'Learn' },
  tabReview: { es: 'Repasar', en: 'Review' },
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
  qMatch: { es: 'Une las parejas', en: 'Match the pairs' },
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
  reviewTitle: { es: 'Repaso', en: 'Review' },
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
  listenAll: { es: 'Escuchar todo', en: 'Listen to it all' },
  stopListening: { es: 'Parar', en: 'Stop' },
  listenLine: { es: 'Escuchar la frase', en: 'Listen to the sentence' },
  checkUnderstanding: { es: 'Comprobar si lo has entendido', en: 'Check what you understood' },
  questionOf: { es: 'Pregunta {n} de {total}', en: 'Question {n} of {total}' },
  readingComplete: { es: 'Lectura completada', en: 'Reading complete' },
  answersRight: { es: 'Aciertos', en: 'Correct' },
  readAgain: { es: 'Volver al texto', en: 'Back to the text' },

  // Profile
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
  voiceMissing: {
    es: 'Este dispositivo no tiene voz en chino instalada. Añádela en los ajustes de idioma del sistema para oír el audio.',
    en: 'This device has no Chinese voice installed. Add one in your system language settings to hear the audio.',
  },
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
  audioVoice: { es: 'Voz: {name}', en: 'Voice: {name}' },
  audioNoVoice: { es: 'Voz: ninguna en chino (hay {n} voces en total)', en: 'Voice: no Chinese one ({n} voices in total)' },
  audioHowTo: {
    es: 'Android: Ajustes → Sistema → Idioma → Salida de texto a voz → Motor de Google → Instalar datos de voz → Chino (Mandarín, China). iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Chino (China continental). La ruta exacta cambia según la marca del móvil.',
    en: 'Android: Settings → System → Language → Text-to-speech output → Google engine → Install voice data → Chinese (Mandarin, China). iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese (China mainland). The exact path varies by phone brand.',
  },
  audioProblem: {
    es: 'El audio no ha sonado. Pulsa para ver cómo arreglarlo.',
    en: 'The audio did not play. Tap to see how to fix it.',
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
  version: { es: 'Versión {v}', en: 'Version {v}' },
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
