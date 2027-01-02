"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { DataFigureView } from "@/components/graph/DataCharts";
import { GeometryFigureView } from "@/components/graph/GeometryQuizFigure";
import { LogPreviewPlot } from "@/components/graph/LogPreviewPlot";
import { ParabolaPlot } from "@/components/graph/ParabolaPlot";
import { PolynomialPlot } from "@/components/graph/PolynomialCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import type { LessonPart } from "@/lib/lessons";
import { recordQuizResult, useLessonProgress, type SectionId } from "@/lib/progress";
import {
  isExpressionCorrect,
  isNumericallyCorrect,
  parseNumericAnswer,
  type QuizQuestion,
} from "@/lib/quiz";

interface AnswerRecord {
  given: string;
  correct: boolean;
  choiceId?: string;
}

type Screen = "start" | "quiz" | "results";

export interface QuizResultMessages {
  perfect: string;
  excellent: string;
  good: string;
  retry: string;
}

export interface QuizEngineProps {
  lessonId: string;
  questions: QuizQuestion[];
  parts: LessonPart[];
  lessonTitle: string;
  sectionId?: SectionId;
  eyebrow: string;
  title: string;
  lead: string;
  startBadge: string;
  startTitle: string;
  startText: string;
  startBullets: string[];
  reviewPartId: SectionId;
  reviewPartLabel: string;
  /** When true, a wrong answer can be cleared and tried again immediately. */
  allowQuestionRetry?: boolean;
  resultMessages?: QuizResultMessages;
  onContinue?: () => void;
  continueLabel?: string;
  onGoToPart: (part: SectionId) => void;
  onOverview: () => void;
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckCircle() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.3 10.2l2.5 2.5 4.9-5.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XCircle() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function typeLabel(type: QuizQuestion["type"]): string {
  if (type === "mc") return "Multiple choice";
  if (type === "numeric") return "Numerical response";
  return "Expression response";
}

export function QuizEngine({
  lessonId,
  questions,
  parts,
  lessonTitle,
  sectionId = "test",
  eyebrow,
  title,
  lead,
  startBadge,
  startTitle,
  startText,
  startBullets,
  reviewPartId,
  reviewPartLabel,
  allowQuestionRetry = false,
  resultMessages,
  onContinue,
  continueLabel,
  onGoToPart,
  onOverview,
}: QuizEngineProps) {
  const progress = useLessonProgress(lessonId);
  const sectionRef = useRef<HTMLElement>(null);
  const total = questions.length;
  const titleId = `${sectionId}-title`;

  const [screen, setScreen] = useState<Screen>("start");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);

  const question = questions[index];
  const record = question ? answers[question.id] : undefined;
  const submitted = Boolean(record);

  const promptRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const resultsTitleRef = useRef<HTMLHeadingElement>(null);

  // Keep keyboard and screen-reader focus with the content as the quiz changes screens.
  useEffect(() => {
    if (screen === "quiz") promptRef.current?.focus({ preventScroll: true });
  }, [screen, index]);

  useEffect(() => {
    if (screen === "quiz" && submitted) feedbackRef.current?.focus({ preventScroll: true });
  }, [screen, submitted, index]);

  useEffect(() => {
    if (screen === "results") resultsTitleRef.current?.focus({ preventScroll: true });
  }, [screen]);

  const scrollToSection = () => {
    requestAnimationFrame(() => {
      const el = sectionRef.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    });
  };

  const score = useMemo(
    () => questions.reduce((sum, q) => sum + (answers[q.id]?.correct ? 1 : 0), 0),
    [answers, questions],
  );

  const resetInput = () => {
    setSelected(null);
    setTyped("");
    setInputError(null);
  };

  const startQuiz = () => {
    setAnswers({});
    setIndex(0);
    resetInput();
    setScreen("quiz");
    scrollToSection();
  };

  const retryQuiz = () => {
    setAnswers({});
    setIndex(0);
    resetInput();
    setScreen("quiz");
    scrollToSection();
  };

  const finishQuiz = () => {
    const finalScore = questions.reduce((sum, q) => sum + (answers[q.id]?.correct ? 1 : 0), 0);
    recordQuizResult(lessonId, finalScore, total, sectionId);
    setScreen("results");
    scrollToSection();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!question || submitted) return;

    if (question.type === "mc") {
      if (!selected) return;
      const choice = question.choices?.find((item) => item.id === selected);
      if (!choice) return;
      setAnswers((prev) => ({
        ...prev,
        [question.id]: { given: selected, correct: choice.correct === true, choiceId: selected },
      }));
      return;
    }

    if (question.type === "expression") {
      const trimmed = typed.trim();
      if (!trimmed) {
        setInputError(question.inputHelp ? `Enter an answer. ${question.inputHelp}` : "Enter an answer.");
        return;
      }
      setInputError(null);
      const correct = isExpressionCorrect(trimmed, question.accepted);
      setAnswers((prev) => ({
        ...prev,
        [question.id]: { given: trimmed.replace(/\s+/g, " "), correct },
      }));
      return;
    }

    const parsed = parseNumericAnswer(typed);
    if (parsed === null) {
      setInputError("Enter a number, like 5 or -2.5.");
      return;
    }
    setInputError(null);
    const correct = isNumericallyCorrect(parsed, question.answer ?? Number.NaN, question.tolerance);
    setAnswers((prev) => ({
      ...prev,
      [question.id]: { given: typed.trim().replace(",", "."), correct },
    }));
  };

  const retryQuestion = () => {
    if (!question || !submitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
    resetInput();
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  const goNext = () => {
    if (index < total - 1) {
      setIndex((value) => value + 1);
      resetInput();
      scrollToSection();
    } else {
      finishQuiz();
    }
  };

  const percent = Math.round((score / total) * 100);
  const ringCircumference = 2 * Math.PI * 52;
  const missingParts = parts.filter((part) => !progress.sections[part.id]);
  const messages: QuizResultMessages = resultMessages ?? {
    perfect: "Perfect score. You can explain the ideas and apply them accurately.",
    excellent: "Excellent work. You have a strong grasp of the ideas in this lesson.",
    good: "Good progress. Review the explanations below to close the gaps.",
    retry: "Keep going. Read each explanation below, then retry the quiz when you are ready.",
  };
  const resultMessage =
    score === total
      ? messages.perfect
      : percent >= 80
        ? messages.excellent
        : percent >= 60
          ? messages.good
          : messages.retry;

  return (
    <section className="lesson-section quiz-section" aria-labelledby={titleId} ref={sectionRef}>
      <header className="part-header">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={titleId} className="part-title">{title}</h1>
        <p className="part-lead">{lead}</p>
      </header>

      {screen === "start" && (
        <div className="quiz-start">
          <div className="quiz-start-main">
            <span className="pill pill-accent">{startBadge}</span>
            <h2 className="quiz-start-title">{startTitle}</h2>
            <p className="quiz-start-text">{startText}</p>
            <ul className="quiz-start-list">
              {startBullets.map((bullet) => (
                <li key={bullet}><span className="quiz-start-dot" aria-hidden="true" />{bullet}</li>
              ))}
            </ul>
            <div className="quiz-start-actions">
              <button type="button" className="button button-primary button-lg" onClick={startQuiz}>
                {progress.quiz ? "Retake the quiz" : "Start the quiz"}
                <ArrowRight />
              </button>
            </div>
          </div>
          <aside className="quiz-start-aside">
            <span className="quiz-start-aside-label">Your record</span>
            {progress.quiz ? (
              <>
                <p className="quiz-best">
                  <span className="quiz-best-score">{progress.quiz.best}<span> / {progress.quiz.total}</span></span>
                  <span className="quiz-best-label">Best score</span>
                </p>
                <p className="quiz-best-meta">
                  Last score: {progress.quiz.last} / {progress.quiz.total} ·{" "}
                  {progress.quiz.attempts} {progress.quiz.attempts === 1 ? "attempt" : "attempts"}
                </p>
              </>
            ) : (
              <p className="quiz-best-meta">No attempt yet. Your best score will appear here after you finish.</p>
            )}
          </aside>
        </div>
      )}

      {screen === "quiz" && question && (
        <div className="quiz-shell">
          <div className="quiz-progress-row">
            <span className="quiz-progress-count">Question {index + 1} of {total}</span>
            <span className="quiz-progress-category">{question.category}</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={index + 1}
          >
            <div className="progress-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
          </div>

          <article className="quiz-card">
            <div className="quiz-card-meta">
              <span className="pill pill-soft">{typeLabel(question.type)}</span>
            </div>
            <h2 className="quiz-prompt" ref={promptRef} tabIndex={-1}><RichText text={question.prompt} /></h2>

            {question.figure && (
              <div className="quiz-graph dark-canvas quiz-figure">
                <GeometryFigureView figure={question.figure} />
              </div>
            )}

            {question.dataFigure && (
              <div className="quiz-graph dark-canvas quiz-figure sd-quiz-figure">
                <DataFigureView figure={question.dataFigure} />
              </div>
            )}

            {question.graph && (
              <div className="quiz-graph dark-canvas">
                {question.graph.kind === "log" ? (
                  <LogPreviewPlot base={question.graph.base} ariaLabel={question.graph.ariaLabel} />
                ) : question.graph.kind === "polynomial" ? (
                  <PolynomialPlot
                    coeffs={question.graph.coeffs}
                    compact
                    bare
                    height={260}
                    ariaLabel={question.graph.ariaLabel ?? "Graph of a polynomial."}
                  />
                ) : (
                  <ParabolaPlot
                    a={question.graph.a}
                    b={question.graph.b}
                    c={question.graph.c}
                    window={{ xMin: -5, xMax: 4, yMin: -3, yMax: 6 }}
                    variant="mini"
                    height={230}
                    markers="none"
                    pointLabels={false}
                    ariaLabel={
                      question.graph.ariaLabel ??
                      "Graph of f of x equals minus x squared minus 2 x plus 3. The parabola opens downward and crosses the x axis at minus 3 and 1."
                    }
                  />
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {question.type === "mc" && question.choices && (
                <fieldset className="choice-list" disabled={submitted}>
                  <legend className="sr-only">Choose one answer</legend>
                  {question.choices.map((choice, choiceIndex) => {
                    const letter = "ABCD"[choiceIndex] ?? String(choiceIndex + 1);
                    const isSelected = selected === choice.id;
                    const isCorrect = choice.correct === true;
                    const stateClass = submitted
                      ? isCorrect
                        ? " is-correct"
                        : isSelected
                          ? " is-wrong"
                          : " is-dim"
                      : "";
                    return (
                      <label
                        key={choice.id}
                        className={`choice${isSelected ? " is-selected" : ""}${stateClass}`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={choice.id}
                          checked={isSelected}
                          disabled={submitted}
                          onChange={() => setSelected(choice.id)}
                        />
                        <span className="choice-marker" aria-hidden="true">
                          {submitted ? (isCorrect ? "✓" : isSelected ? "✕" : letter) : letter}
                        </span>
                        <span className="choice-text"><RichText text={choice.text} /></span>
                      </label>
                    );
                  })}
                </fieldset>
              )}

              {question.type === "numeric" && (
                <div className="numeric-wrap">
                  <label htmlFor={`answer-${question.id}`} className="numeric-label">Your answer</label>
                  <div className={`numeric-field${inputError ? " has-error" : ""}`}>
                    <input
                      id={`answer-${question.id}`}
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      value={typed}
                      placeholder={question.placeholder ?? "Enter a number"}
                      disabled={submitted}
                      aria-invalid={Boolean(inputError)}
                      aria-describedby={inputError ? `error-${question.id}` : `help-${question.id}`}
                      onChange={(event) => {
                        setTyped(event.target.value);
                        if (inputError) setInputError(null);
                      }}
                    />
                  </div>
                  {inputError ? (
                    <p id={`error-${question.id}`} className="numeric-error" role="alert">{inputError}</p>
                  ) : (
                    <p id={`help-${question.id}`} className="numeric-help">Enter numbers only, for example 5 or -2.5.</p>
                  )}
                </div>
              )}

              {question.type === "expression" && (
                <div className="numeric-wrap numeric-wrap-wide">
                  <label htmlFor={`answer-${question.id}`} className="numeric-label">Your answer</label>
                  <div className={`numeric-field${inputError ? " has-error" : ""}`}>
                    <input
                      id={`answer-${question.id}`}
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={typed}
                      placeholder={question.placeholder ?? "Type your answer"}
                      disabled={submitted}
                      aria-invalid={Boolean(inputError)}
                      aria-describedby={inputError ? `error-${question.id}` : `help-${question.id}`}
                      onChange={(event) => {
                        setTyped(event.target.value);
                        if (inputError) setInputError(null);
                      }}
                    />
                  </div>
                  {inputError ? (
                    <p id={`error-${question.id}`} className="numeric-error" role="alert">{inputError}</p>
                  ) : (
                    <p id={`help-${question.id}`} className="numeric-help">
                      {question.inputHelp ?? "Type a mathematical expression."}
                    </p>
                  )}
                </div>
              )}

              {!submitted && (
                <div className="quiz-actions">
                  <button
                    type="submit"
                    className="button button-primary button-lg"
                    disabled={question.type === "mc" && !selected}
                  >
                    Submit answer
                  </button>
                </div>
              )}
            </form>

            {submitted && record && (
              <div className={`feedback ${record.correct ? "is-correct" : "is-wrong"}`} role="status" aria-live="polite" ref={feedbackRef} tabIndex={-1}>
                <div className="feedback-head">
                  {record.correct ? <CheckCircle /> : <XCircle />}
                  <span>{record.correct ? "Correct" : "Not quite"}</span>
                </div>
                {!record.correct && question.type === "mc" && (
                  <p className="feedback-why">
                    <RichText text={question.choices?.find((choice) => choice.id === record.choiceId)?.feedback ?? ""} />
                  </p>
                )}
                {!record.correct && question.type === "mc" && (
                  <p className="feedback-correct">
                    <span>Correct answer:</span>{" "}
                    <RichText text={question.choices?.find((choice) => choice.correct)?.text ?? ""} />
                  </p>
                )}
                {!record.correct && question.type === "numeric" && (
                  <p className="feedback-correct">
                    <span>Correct answer:</span> <Tex>{String(question.answer)}</Tex>
                  </p>
                )}
                {!record.correct && question.type === "expression" && (
                  <p className="feedback-correct">
                    <span>Correct answer:</span>{" "}
                    <RichText text={question.answerText ?? question.accepted?.[0] ?? ""} />
                  </p>
                )}
                {record.correct && question.type === "expression" && question.answerText && (
                  <p className="feedback-correct">
                    <RichText text={question.answerText} />
                  </p>
                )}
                <p className="feedback-explain"><RichText text={question.explanation} /></p>
                <div className="quiz-actions">
                  <button type="button" className="button button-primary button-lg" onClick={goNext}>
                    {index === total - 1 ? "See results" : "Next question"}
                    <ArrowRight />
                  </button>
                  {allowQuestionRetry && !record.correct && (
                    <button
                      type="button"
                      className="button button-ghost button-lg"
                      onClick={retryQuestion}
                      data-testid="retry-question"
                    >
                      Try this question again
                    </button>
                  )}
                </div>
              </div>
            )}
          </article>
        </div>
      )}

      {screen === "results" && (
        <div className="quiz-results">
          <div className="results-card">
            <div className="results-summary">
              <svg className="score-ring" viewBox="0 0 132 132" role="img" aria-label={`Score: ${score} out of ${total}`}>
                <circle cx="66" cy="66" r="52" className="ring-track" />
                <circle
                  cx="66" cy="66" r="52" className="ring-fill"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - score / total)}
                  transform="rotate(-90 66 66)"
                />
                <text x="66" y="64" textAnchor="middle" className="ring-score">{score}</text>
                <text x="66" y="82" textAnchor="middle" className="ring-total">out of {total}</text>
              </svg>
              <div className="results-copy">
                <p className="eyebrow">Knowledge check complete</p>
                <h2 className="results-title" ref={resultsTitleRef} tabIndex={-1}>You scored {score} out of {total} ({percent}%)</h2>
                <p className="results-text">{resultMessage}</p>
                {progress.completed ? (
                  <p className="results-complete">
                    <CheckCircle /> Lesson complete. You finished all {parts.length} parts of {lessonTitle}.
                  </p>
                ) : (
                  <div className="results-incomplete">
                    <p>
                      Your quiz result is saved. To complete the lesson, finish{" "}
                      {missingParts.map((part) => part.title).join(", ")}.
                    </p>
                    {missingParts.length > 0 && (
                      <button type="button" className="button button-soft" onClick={() => onGoToPart(missingParts[0].id)}>
                        Go to {missingParts[0].title}
                        <ArrowRight />
                      </button>
                    )}
                  </div>
                )}
                <div className="results-actions">
                  {onContinue && (
                    <button type="button" className="button button-primary" onClick={onContinue}>
                      {continueLabel ?? "Continue"}
                      <ArrowRight />
                    </button>
                  )}
                  <button
                    type="button"
                    className={onContinue ? "button button-ghost" : "button button-primary"}
                    onClick={retryQuiz}
                  >
                    Retry quiz
                  </button>
                  <button type="button" className="button button-ghost" onClick={() => onGoToPart(reviewPartId)}>
                    {reviewPartLabel}
                  </button>
                  <button type="button" className="button button-ghost" onClick={onOverview}>
                    Lesson overview
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="results-review">
            <h3 className="results-review-title">Review every question</h3>
            <ol className="review-list">
              {questions.map((q, qIndex) => {
                const answer = answers[q.id];
                const correct = Boolean(answer?.correct);
                const givenChoice = q.choices?.find((choice) => choice.id === answer?.choiceId);
                const correctChoice = q.choices?.find((choice) => choice.correct);
                return (
                  <li key={q.id} className={`review-item ${correct ? "is-correct" : "is-wrong"}`}>
                    <div className="review-head">
                      <span className="review-num">{qIndex + 1}</span>
                      <span className="review-cat">{q.category}</span>
                      <span className="review-mark">{correct ? "Correct" : "Incorrect"}</span>
                    </div>
                    <p className="review-prompt"><RichText text={q.prompt} /></p>
                    <div className="review-answers">
                      <p>
                        <span className="review-answer-label">Your answer</span>
                        {q.type === "mc" && givenChoice ? <RichText text={givenChoice.text} /> : null}
                        {q.type === "numeric" ? <Tex>{answer?.given ?? "—"}</Tex> : null}
                        {q.type === "expression" ? <span className="review-typed">{answer?.given ?? "—"}</span> : null}
                      </p>
                      {!correct && q.type === "mc" && correctChoice && (
                        <p>
                          <span className="review-answer-label">Correct answer</span>
                          <RichText text={correctChoice.text} />
                        </p>
                      )}
                      {!correct && q.type === "numeric" && (
                        <p>
                          <span className="review-answer-label">Correct answer</span>
                          <Tex>{String(q.answer)}</Tex>
                        </p>
                      )}
                      {!correct && q.type === "expression" && (
                        <p>
                          <span className="review-answer-label">Correct answer</span>
                          <RichText text={q.answerText ?? q.accepted?.[0] ?? ""} />
                        </p>
                      )}
                    </div>
                    <p className="review-explanation"><RichText text={q.explanation} /></p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
