import { useEffect, useMemo, useRef, useState } from "react";
import { getReading, type Item } from "../content";
import { shuffle } from "../engine/exercises";
import { lineText, resolveLine } from "../engine/reading";
import { sfx } from "../engine/sfx";
import { stopSpeaking } from "../engine/speech";
import { useT } from "../i18n/ui";
import { Complete } from "../session/Complete";
import type { SessionOutcome } from "../session/Session";
import { completeReading } from "../state/store";
import { AudioButton, usePlay } from "../ui/audio";
import { IconCheck, IconClose, IconSound } from "../ui/icons";
import { Sheet } from "../ui/Sheet";
import { Word } from "../ui/Word";

interface ReaderProps {
  readingId: string;
  onExit: () => void;
}

/**
 * A graded reading: the text with optional pinyin and translation, a tap on any
 * word for its meaning, audio per line or for the whole text, then two or three
 * comprehension questions and the usual reward screen.
 */
export function Reader({ readingId, onExit }: ReaderProps) {
  const reading = getReading(readingId);
  const { t, l } = useT();
  const play = usePlay();
  const lines = useMemo(
    () => reading.lines.map((line) => ({ line, tokens: resolveLine(line) })),
    [reading],
  );
  const order = useMemo(
    () => reading.questions.map((q) => shuffle(q.options.map((_, i) => i))),
    [reading],
  );

  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(false);
  /** Listening mode: lines are hidden until tapped, to train the ear first. */
  const [earOnly, setEarOnly] = useState(false);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [word, setWord] = useState<Item | null>(null);
  const [speakingLine, setSpeakingLine] = useState<number | null>(null);
  const [phase, setPhase] = useState<"read" | "quiz">("read");
  const [question, setQuestion] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<SessionOutcome | null>(null);
  const run = useRef(0);
  const correct = useRef(0);

  useEffect(
    () => () => {
      run.current++;
      stopSpeaking();
    },
    [],
  );

  const stop = () => {
    run.current++;
    stopSpeaking();
    setSpeakingLine(null);
  };

  /** Reads one line, or every line from `start` to the end. */
  const readFrom = async (start: number, onlyOne: boolean) => {
    const id = ++run.current;
    for (let i = start; i < lines.length; i++) {
      if (run.current !== id) return;
      setSpeakingLine(i);
      await play(lineText(lines[i].line));
      if (onlyOne) break;
      await new Promise((r) => window.setTimeout(r, 300));
    }
    if (run.current === id) setSpeakingLine(null);
  };

  const openWord = (item: Item) => {
    stop();
    setWord(item);
    void play(item.hanzi);
  };

  const startQuiz = () => {
    stop();
    setPhase("quiz");
  };

  const answer = (option: number) => {
    if (picked !== null) return;
    setPicked(option);
    if (option === reading.questions[question].answer) {
      correct.current++;
      sfx.correct();
    } else {
      sfx.wrong();
    }
  };

  const next = () => {
    if (question + 1 < reading.questions.length) {
      setQuestion(question + 1);
      setPicked(null);
      return;
    }
    const total = reading.questions.length;
    sfx.complete();
    setResult({
      type: "reading",
      readingId,
      accuracy: correct.current / total,
      outcome: completeReading(readingId, correct.current, total),
    });
  };

  if (result) return <Complete result={result} onDone={() => onExit()} />;

  const q = reading.questions[question];
  const isRight = picked !== null && picked === q.answer;

  return (
    <div className="session reader">
      <header className="session-head">
        <button
          type="button"
          className="icon-btn"
          aria-label={t("close")}
          onClick={onExit}
        >
          <IconClose />
        </button>
        <span className="reader-head-title">{l(reading.title)}</span>
      </header>

      {phase === "read" ? (
        <>
          <main className="step-body reader-body">
            <p className="reader-intro">{l(reading.intro)}</p>

            <div className="reader-tools">
              <button
                type="button"
                className={`chip ${showPinyin ? "is-on" : ""}`}
                aria-pressed={showPinyin}
                onClick={() => setShowPinyin(!showPinyin)}
              >
                {t("readingPinyin")}
              </button>
              <button
                type="button"
                className={`chip ${showTranslation ? "is-on" : ""}`}
                aria-pressed={showTranslation}
                onClick={() => setShowTranslation(!showTranslation)}
              >
                {t("readingTranslation")}
              </button>
              <button
                type="button"
                className={`chip ${earOnly ? "is-on" : ""}`}
                aria-pressed={earOnly}
                onClick={() => {
                  setEarOnly(!earOnly);
                  setRevealed(new Set());
                }}
              >
                {t("earOnly")}
              </button>
              <button
                type="button"
                className="chip"
                onClick={() =>
                  speakingLine === null ? void readFrom(0, false) : stop()
                }
              >
                <IconSound size={16} />
                {speakingLine === null ? t("listenAll") : t("stopListening")}
              </button>
            </div>

            <ol className="reader-lines">
              {lines.map(({ line, tokens }, i) => (
                <li
                  key={i}
                  className={`reader-line ${speakingLine === i ? "is-speaking" : ""}`}
                >
                  {line.speaker && (
                    <span className="reader-speaker">{l(line.speaker)}</span>
                  )}
                  <div className="reader-line-row">
                    {earOnly && !revealed.has(i) ? (
                      <button
                        type="button"
                        className="reader-hidden"
                        onClick={() => setRevealed(new Set(revealed).add(i))}
                        aria-label={t("revealLine")}
                      >
                        {t("revealLine")}
                      </button>
                    ) : (
                      <p className="reader-text" lang="zh-Hans">
                        {tokens.map((tok, j) =>
                          tok.item ? (
                            <button
                              key={j}
                              type="button"
                              className="reader-word"
                              onClick={() => openWord(tok.item!)}
                            >
                              <Word
                                hanzi={tok.text}
                                pinyin={tok.pinyin ?? undefined}
                                size="sm"
                                bare={!showPinyin}
                              />
                            </button>
                          ) : (
                            <span key={j} className="reader-punct">
                              <Word
                                hanzi={tok.text}
                                pinyin=" "
                                size="sm"
                                bare={!showPinyin}
                              />
                            </span>
                          ),
                        )}
                      </p>
                    )}
                    <button
                      type="button"
                      className="audio-btn audio-sm"
                      aria-label={t("listenLine")}
                      onClick={() => void readFrom(i, true)}
                    >
                      <IconSound size={18} />
                    </button>
                  </div>
                  {showTranslation && (!earOnly || revealed.has(i)) && (
                    <p className="reader-translation">{l(line.translation)}</p>
                  )}
                </li>
              ))}
            </ol>

            <p className="hint center">{t("readingTapHint")}</p>
          </main>
          <div className="step-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={startQuiz}
            >
              {t("checkUnderstanding")}
            </button>
          </div>
        </>
      ) : (
        <>
          <main className="step-body reader-quiz" key={question}>
            <span className="eyebrow">
              {t("questionOf", {
                n: question + 1,
                total: reading.questions.length,
              })}
            </span>
            <h2 className="question">{l(q.question)}</h2>
            <div className="options options-list">
              {order[question].map((o) => {
                const state =
                  picked === null
                    ? ""
                    : o === q.answer
                      ? "is-correct"
                      : o === picked
                        ? "is-wrong"
                        : "is-dim";
                return (
                  <button
                    key={o}
                    type="button"
                    className={`option ${state}`}
                    disabled={picked !== null}
                    onClick={() => answer(o)}
                  >
                    <span className="option-text">{l(q.options[o])}</span>
                  </button>
                );
              })}
            </div>
            {picked === null && (
              <button
                type="button"
                className="chip"
                onClick={() => setPhase("read")}
              >
                {t("readAgain")}
              </button>
            )}
          </main>
          {picked !== null ? (
            <div
              className={`feedback ${isRight ? "feedback-ok" : "feedback-bad"}`}
              role="status"
            >
              <p className="feedback-title">
                {isRight && <IconCheck size={20} />}
                {isRight ? t("correct") : t("almost")}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                autoFocus
                onClick={next}
              >
                {t("continue")}
              </button>
            </div>
          ) : null}
        </>
      )}

      {word && (
        <Sheet onClose={() => setWord(null)} label={word.hanzi}>
          <div className="reader-word-sheet">
            <Word hanzi={word.hanzi} pinyin={word.pinyin} size="lg" />
            <p className="reader-word-meaning">{l(word.meaning)}</p>
            {word.note && <p className="sheet-text">{l(word.note)}</p>}
            <AudioButton text={word.hanzi} label={t("listen")} size="md" />
          </div>
          <div className="sheet-actions">
            <button
              type="button"
              className="btn btn-ghost"
              autoFocus
              onClick={() => setWord(null)}
            >
              {t("close")}
            </button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
