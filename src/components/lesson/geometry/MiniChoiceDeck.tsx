"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { RichText } from "@/components/ui/Math";

export interface MiniChoiceOption {
  id: string;
  text: string;
  correct?: boolean;
  feedback: string;
}

export interface MiniChoiceQuestion {
  id: string;
  prompt: string;
  choices: MiniChoiceOption[];
  explanation: string;
}

interface MiniChoiceDeckProps {
  questions: MiniChoiceQuestion[];
  label?: string;
  title?: string;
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

interface Attempt {
  choiceId: string;
  correct: boolean;
}

/** A compact multiple-choice practice deck with immediate feedback and a final score. */
export function MiniChoiceDeck({ questions, label, title }: MiniChoiceDeckProps) {
  const idPrefix = useId().replace(/:/g, "");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<Record<string, Attempt>>({});
  const [finished, setFinished] = useState(false);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const total = questions.length;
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitted || !selected) return;
    const choice = question.choices.find((item) => item.id === selected);
    if (!choice) return;
    setAttempts((prev) => ({
      ...prev,
      [question.id]: { choiceId: selected, correct: choice.correct === true },
    }));
  };

  const goNext = () => {
    if (index < total - 1) {
      setIndex((value) => value + 1);
      setSelected(null);
      requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setAttempts({});
    setIndex(0);
    setSelected(null);
    setFinished(false);
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  const givenChoice = question.choices.find((item) => item.id === attempt?.choiceId);
  const correctChoice = question.choices.find((item) => item.correct === true);

  return (
    <div className="practice-card mini-choice-deck">
      <div className="practice-head">
        <span className="pill pill-soft">{label ?? "Practice"}</span>
        {!finished && (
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
          {title && <p className="practice-title">{title}</p>}
          <p className="practice-prompt" ref={promptRef} tabIndex={-1}>
            <RichText text={question.prompt} />
          </p>

          <form onSubmit={handleSubmit} noValidate>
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
                      name={`${idPrefix}-${question.id}`}
                      value={choice.id}
                      checked={isSelected}
                      disabled={submitted}
                      onChange={() => setSelected(choice.id)}
                    />
                    <span className="choice-marker" aria-hidden="true">
                      {submitted ? (isCorrect ? "✓" : isSelected ? "✕" : letter) : letter}
                    </span>
                    <span className="choice-text">
                      <RichText text={choice.text} />
                    </span>
                  </label>
                );
              })}
            </fieldset>

            {!submitted && (
              <div className="quiz-actions">
                <button type="submit" className="button button-primary" disabled={!selected}>
                  Check answer
                </button>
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
              {!attempt.correct && givenChoice && (
                <p className="feedback-why">
                  <RichText text={givenChoice.feedback} />
                </p>
              )}
              {!attempt.correct && correctChoice && (
                <p className="feedback-correct">
                  <span>Correct answer:</span> <RichText text={correctChoice.text} />
                </p>
              )}
              <p className="feedback-explain">
                <RichText text={question.explanation} />
              </p>
              <div className="quiz-actions">
                <button type="button" className="button button-primary" onClick={goNext}>
                  {index === total - 1 ? "See practice results" : "Next question"}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
