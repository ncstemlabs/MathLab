"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";

type Direction = "exp-to-log" | "log-to-exp";

interface ConversionTask {
  id: string;
  direction: Direction;
  /** Base a (as in a^b = c). */
  base: number;
  /** Exponent b. */
  exponent: number;
  /** Result / argument c. */
  result: number;
  explanation: string;
}

const TASKS: ConversionTask[] = [
  {
    id: "convert-1",
    direction: "exp-to-log",
    base: 4,
    exponent: 3,
    result: 64,
    explanation:
      "In $4^3 = 64$, the base stays 4, the result 64 becomes the argument, and the exponent 3 becomes the logarithm: $\\log_4(64) = 3$.",
  },
  {
    id: "convert-2",
    direction: "exp-to-log",
    base: 5,
    exponent: 2,
    result: 25,
    explanation:
      "In $5^2 = 25$, the base stays 5, the result 25 becomes the argument, and the exponent 2 becomes the logarithm: $\\log_5(25) = 2$.",
  },
  {
    id: "convert-3",
    direction: "log-to-exp",
    base: 2,
    exponent: 5,
    result: 32,
    explanation:
      "In $\\log_2(32) = 5$, the base stays 2, the logarithm 5 becomes the exponent, and the argument 32 is the result: $2^5 = 32$.",
  },
  {
    id: "convert-4",
    direction: "log-to-exp",
    base: 10,
    exponent: 3,
    result: 1000,
    explanation:
      "In $\\log_{10}(1000) = 3$, the base stays 10, the logarithm 3 becomes the exponent, and the argument 1000 is the result: $10^3 = 1000$.",
  },
];

interface Attempt {
  correct: boolean;
}

function parseWholeNumber(raw: string): number | null {
  const cleaned = raw.trim();
  if (!/^\d+$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

function safeTex(raw: string, fallback: string): string {
  return /^\d+$/.test(raw.trim()) ? raw.trim() : fallback;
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

/** Interactive conversion activity: exponential form to logarithmic form, then back again. */
export function ConversionActivity() {
  const idPrefix = useId().replace(/:/g, "");
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<[string, string, string]>(["", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<Record<string, Attempt>>({});
  const [finished, setFinished] = useState(false);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const total = TASKS.length;
  const task = TASKS[Math.min(index, total - 1)];
  const attempt = attempts[task.id];
  const submitted = Boolean(attempt);
  const correctCount = TASKS.reduce((sum, item) => sum + (attempts[item.id]?.correct ? 1 : 0), 0);

  useEffect(() => {
    if (submitted) feedbackRef.current?.focus({ preventScroll: true });
  }, [submitted, index]);

  const resetFields = () => {
    setValues(["", "", ""]);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitted) return;
    const parsed = values.map(parseWholeNumber);
    if (parsed.some((value) => value === null)) {
      setError("Fill in all three boxes with whole numbers.");
      return;
    }
    setError(null);
    const [first, second, third] = parsed as [number, number, number];
    const correct =
      task.direction === "exp-to-log"
        ? first === task.base && second === task.result && third === task.exponent
        : first === task.base && second === task.exponent && third === task.result;
    setAttempts((prev) => ({
      ...prev,
      [task.id]: { correct },
    }));
  };

  const goNext = () => {
    if (index < total - 1) {
      setIndex((value) => value + 1);
      resetFields();
      requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
    } else {
      setFinished(true);
      requestAnimationFrame(() => feedbackRef.current?.focus({ preventScroll: true }));
    }
  };

  const restart = () => {
    setAttempts({});
    setIndex(0);
    setFinished(false);
    resetFields();
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  const setField = (position: 0 | 1 | 2, value: string) => {
    setValues((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[position] = value;
      return next;
    });
    if (error) setError(null);
  };

  const isExpToLog = task.direction === "exp-to-log";
  const fields: { key: string; label: string; placeholder: string; position: 0 | 1 | 2; help: string }[] = isExpToLog
    ? [
        { key: "base", label: "Base", placeholder: "b", position: 0, help: "the number being raised to a power" },
        { key: "argument", label: "Argument", placeholder: "x", position: 1, help: "the number inside log( )" },
        { key: "result", label: "Logarithm (result)", placeholder: "y", position: 2, help: "the exponent" },
      ]
    : [
        { key: "base", label: "Base", placeholder: "b", position: 0, help: "the base of the logarithm" },
        { key: "exponent", label: "Exponent", placeholder: "n", position: 1, help: "the logarithm becomes the exponent" },
        { key: "result", label: "Result", placeholder: "x", position: 2, help: "the argument becomes the result" },
      ];

  const previewLog = `\\log_{${safeTex(values[0], "b")}}(${safeTex(values[1], "x")}) = ${safeTex(values[2], "y")}`;
  const previewExp = `${safeTex(values[0], "b")}^{${safeTex(values[1], "n")}} = ${safeTex(values[2], "x")}`;

  const taskLabel = isExpToLog ? "Exponential → Logarithmic" : "Logarithmic → Exponential";
  const prompt = isExpToLog
    ? `Write the equation $${task.base}^{${task.exponent}} = ${task.result}$ in logarithmic form.`
    : `Write the equation $\\log_{${task.base}}(${task.result}) = ${task.exponent}$ in exponential form.`;
  const correctConversion = isExpToLog
    ? `\\log_{${task.base}}(${task.result}) = ${task.exponent}`
    : `${task.base}^{${task.exponent}} = ${task.result}`;

  if (finished) {
    return (
      <div className="conversion-card">
        <div className="conversion-head">
          <span className="pill pill-accent">Conversion complete</span>
        </div>
        <div className="practice-finish" ref={feedbackRef} tabIndex={-1}>
          <p className="practice-finish-title">Both directions complete</p>
          <p className="practice-finish-text">
            You answered {correctCount} of {total} conversions correctly on the first try. The key is
            always the same: the base stays the base, and the exponent and the result swap roles.
          </p>
          <div className="quiz-actions">
            <button type="button" className="button button-primary" onClick={restart}>
              Start over
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="conversion-card">
      <div className="conversion-head">
        <span className="pill pill-soft">{taskLabel}</span>
        <span className="practice-count">Conversion {index + 1} of {total}</span>
      </div>
      <p className="practice-prompt" ref={promptRef} tabIndex={-1}>
        <RichText text={prompt} />
      </p>

      <div className="conversion-given" aria-label="Equation to convert">
        <Tex display>{isExpToLog ? `${task.base}^{${task.exponent}} = ${task.result}` : `\\log_{${task.base}}(${task.result}) = ${task.exponent}`}</Tex>
      </div>

      <form className="conversion-form" onSubmit={handleSubmit} noValidate>
        <div className="conversion-fields">
          {fields.map((field) => {
            const inputId = `${idPrefix}-${field.key}`;
            return (
              <label key={field.key} htmlFor={inputId} className="conversion-field">
                <span className="conversion-label">{field.label}</span>
                <input
                  id={inputId}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={6}
                  value={values[field.position]}
                  placeholder={field.placeholder}
                  disabled={submitted}
                  aria-invalid={Boolean(error)}
                  aria-describedby={`${inputId}-help`}
                  onChange={(event) => setField(field.position, event.target.value)}
                />
                <span id={`${inputId}-help`} className="conversion-field-help">{field.help}</span>
              </label>
            );
          })}
        </div>

        <div className="conversion-preview">
          <span className="conversion-preview-label">Your equation</span>
          <Tex display>{isExpToLog ? previewLog : previewExp}</Tex>
        </div>

        {error && <p className="numeric-error" role="alert">{error}</p>}

        {!submitted && (
          <div className="quiz-actions">
            <button type="submit" className="button button-primary">Check conversion</button>
          </div>
        )}
      </form>

      {submitted && attempt && (
        <div
          className={`feedback conversion-feedback ${attempt.correct ? "is-correct" : "is-wrong"}`}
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
              <span>Correct conversion:</span> <Tex>{correctConversion}</Tex>
            </p>
          )}
          <p className="feedback-explain"><RichText text={task.explanation} /></p>
          <div className="quiz-actions">
            <button type="button" className="button button-primary" onClick={goNext}>
              {index === total - 1 ? "See activity results" : "Next conversion"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
