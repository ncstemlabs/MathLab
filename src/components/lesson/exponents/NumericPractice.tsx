"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { isNumericallyCorrect, parseNumericAnswer } from "@/lib/quiz";

export interface PracticeQuestion {
  id: string;
  label?: string;
  prompt: string;
  answer: number;
  tolerance?: number;
  answerTex?: string;
  placeholder?: string;
  help?: string;
  explanation: string;
}

interface NumericPracticeProps {
  questions: PracticeQuestion[];
  title?: string;
  compact?: boolean;
}

interface Attempt {
  correct: boolean;
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.3 10.2l2.5 2.5 4.9-5.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * A small numeric-answer practice widget. It checks one question at a time,
 * explains every answer, and can be used inline (one question) or as a short deck.
 */
export function NumericPractice({ questions, title, compact = false }: NumericPracticeProps) {
  const idPrefix = useId().replace(/:/g, "");
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<Record<string, Attempt>>({});
  const [finished, setFinished] = useState(false);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const total = questions.length;
  const isDeck = total > 1;
  const question = questions[Math.min(index, total - 1)];
  const attempt = question ? attempts[question.id] : undefined;
  const submitted = Boolean(attempt);
  const correctCount = useMemo(
    () => questions.reduce((sum, item) => sum + (attempts[item.id]?.correct ? 1 : 0), 0),
    [attempts, questions],
  );

  useEffect(() => {
    if (submitted) feedbackRef.current?.focus({ preventScroll: true });
  }, [submitted, index]);

  if (!question) return null;

  const inputId = `${idPrefix}-${question.id}`;
  const helperId = `${inputId}-help`;
  const errorId = `${inputId}-error`;

  const resetQuestionState = () => {
    setTyped("");
    setInputError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitted) return;
    const parsed = parseNumericAnswer(typed);
    if (parsed === null) {
      setInputError("Enter a number, like 7 or -2.5.");
      return;
    }
    setInputError(null);
    const correct = isNumericallyCorrect(parsed, question.answer, question.tolerance);
    setAttempts((prev) => ({
      ...prev,
      [question.id]: { correct },
    }));
  };

  const goNext = () => {
    if (!isDeck || index >= total - 1) return;
    setIndex((value) => value + 1);
    resetQuestionState();
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  const restart = () => {
    setAttempts({});
    setIndex(0);
    setFinished(false);
    resetQuestionState();
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  const correctAnswerTex = question.answerTex ?? String(question.answer);

  return (
    <div className={`practice-card${compact ? " is-compact" : ""}`}>
      <div className="practice-head">
        <span className="pill pill-soft">{question.label ?? (title ? "Practice" : "Try it")}</span>
        {isDeck && !finished && (
          <span className="practice-count">Question {Math.min(index + 1, total)} of {total}</span>
        )}
      </div>

      {finished ? (
        <div className="practice-finish">
          <p className="practice-finish-title">Practice complete</p>
          <p className="practice-finish-text">
            You answered {correctCount} of {total} questions correctly on the first try.
          </p>
          <div className="quiz-actions">
            <button type="button" className="button button-primary" onClick={restart}>
              Practice again
            </button>
          </div>
        </div>
      ) : (
        <>
          {isDeck && title && <p className="practice-title">{title}</p>}
          <p className="practice-prompt" ref={promptRef} tabIndex={-1}>
            <RichText text={question.prompt} />
          </p>

          <form className="practice-form" onSubmit={handleSubmit} noValidate>
            <div className="numeric-wrap">
              <label htmlFor={inputId} className="numeric-label">Your answer</label>
              <div className={`numeric-field${inputError ? " has-error" : ""}`}>
                <input
                  id={inputId}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={typed}
                  placeholder={question.placeholder ?? "Enter a number"}
                  disabled={submitted}
                  aria-invalid={Boolean(inputError)}
                  aria-describedby={inputError ? errorId : helperId}
                  onChange={(event) => {
                    setTyped(event.target.value);
                    if (inputError) setInputError(null);
                  }}
                />
              </div>
              {inputError ? (
                <p id={errorId} className="numeric-error" role="alert">{inputError}</p>
              ) : (
                <p id={helperId} className="numeric-help">{question.help ?? "Enter numbers only, for example 7 or -2.5."}</p>
              )}
            </div>

            {!submitted && (
              <div className="quiz-actions">
                <button type="submit" className="button button-primary">Check answer</button>
              </div>
            )}
          </form>

          {submitted && attempt && (
            <div
              className={`feedback practice-feedback ${attempt.correct ? "is-correct" : "is-wrong"}`}
              role="status"
              aria-live="polite"
              tabIndex={-1}
              ref={feedbackRef}
            >
              <div className="feedback-head">
                {attempt.correct ? <CheckIcon /> : <CrossIcon />}
                <span>{attempt.correct ? "Correct" : "Not quite"}</span>
              </div>
              {!attempt.correct && (
                <p className="feedback-correct">
                  <span>Correct answer:</span> <Tex>{correctAnswerTex}</Tex>
                </p>
              )}
              <p className="feedback-explain"><RichText text={question.explanation} /></p>
              <div className="quiz-actions">
                {isDeck ? (
                  index < total - 1 ? (
                    <button type="button" className="button button-primary" onClick={goNext}>
                      Next question
                    </button>
                  ) : (
                    <button type="button" className="button button-primary" onClick={() => setFinished(true)}>
                      See practice results
                    </button>
                  )
                ) : (
                  <button type="button" className="button button-ghost" onClick={restart}>
                    Try again
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
