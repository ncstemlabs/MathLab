"use client";

import { useId, useState, type FormEvent } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { parseSingleValue } from "@/lib/stats";

/* Shared small interactions for the Describing Data lesson. */

export interface QuickCheckOption {
  text: string;
  correct?: boolean;
  feedback: string;
}

export interface QuickCheckProps {
  prompt: string;
  options: QuickCheckOption[];
  explanation: string;
  label?: string;
}

export function QuickCheck({ prompt, options, explanation, label = "Quick check" }: QuickCheckProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const chosen = selected !== null ? options[selected] : null;
  const isCorrect = Boolean(chosen?.correct);

  return (
    <div className={`sd-quickcheck${selected !== null ? (isCorrect ? " is-correct" : " is-incorrect") : ""}`}>
      <p className="sd-qc-label">{label}</p>
      <p className="sd-qc-prompt">
        <RichText text={prompt} />
      </p>
      <div className="sd-qc-options" role="group" aria-label={label}>
        {options.map((option, index) => {
          const selectedHere = selected === index;
          const stateClass = selectedHere ? (option.correct ? " is-correct" : " is-wrong") : "";
          return (
            <button
              key={index}
              type="button"
              className={`sd-qc-option${stateClass}`}
              aria-pressed={selectedHere}
              onClick={() => setSelected(index)}
            >
              <span className="sd-qc-letter" aria-hidden="true">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="sd-qc-option-text">
                <RichText text={option.text} />
              </span>
            </button>
          );
        })}
      </div>
      {chosen && (
        <div className={`sd-qc-feedback${isCorrect ? " is-correct" : " is-wrong"}`} role="status">
          <p className="sd-qc-feedback-title">{isCorrect ? "Correct" : "Not quite"}</p>
          <p className="sd-qc-feedback-text">
            <RichText text={chosen.feedback} />
          </p>
          {isCorrect ? (
            <p className="sd-qc-explanation">
              <RichText text={explanation} />
            </p>
          ) : (
            <p className="sd-qc-retry">Read the feedback, then choose again.</p>
          )}
        </div>
      )}
    </div>
  );
}

export interface ShortAnswerCheckProps {
  prompt: string;
  answer: number;
  tolerance?: number;
  placeholder?: string;
  explanation: string;
  label?: string;
  prefix?: string;
}

export function ShortAnswerCheck({
  prompt,
  answer,
  tolerance = 1e-6,
  placeholder = "Enter a number",
  explanation,
  label = "Short check",
  prefix,
}: ShortAnswerCheckProps) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"correct" | "incorrect" | null>(null);
  const [message, setMessage] = useState("");
  const fieldId = useId();
  const feedbackId = `${fieldId}-feedback`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parseSingleValue(value);
    if (parsed === null) {
      setStatus("incorrect");
      setMessage("Enter a valid number, using digits, a decimal point, and an optional minus sign.");
      return;
    }
    if (Math.abs(parsed - answer) <= tolerance) {
      setStatus("correct");
      setMessage("");
    } else {
      setStatus("incorrect");
      setMessage("That value does not match. Recheck each step of your working.");
    }
  };

  return (
    <div className={`sd-shortcheck${status ? ` is-${status}` : ""}`}>
      <p className="sd-qc-label">{label}</p>
      <p className="sd-qc-prompt">
        <RichText text={prompt} />
      </p>
      <form className="sd-short-form" onSubmit={handleSubmit} noValidate>
        <label className="sr-only" htmlFor={fieldId}>
          Your answer
        </label>
        <div className="sd-short-input-wrap">
          {prefix && <span className="sd-short-prefix" aria-hidden="true">{prefix}</span>}
          <input
            id={fieldId}
            className="sd-input sd-short-input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            value={value}
            placeholder={placeholder}
            onChange={(event) => {
              setValue(event.target.value);
              if (status) setStatus(null);
            }}
            aria-invalid={status === "incorrect"}
            aria-describedby={status ? feedbackId : undefined}
          />
        </div>
        <button type="submit" className="button button-soft">
          Check answer
        </button>
      </form>
      {status && (
        <div id={feedbackId} className={`sd-qc-feedback${status === "correct" ? " is-correct" : " is-wrong"}`} role="status">
          <p className="sd-qc-feedback-title">{status === "correct" ? "Correct" : "Not quite"}</p>
          {status === "correct" ? (
            <p className="sd-qc-explanation">
              <RichText text={explanation} />
            </p>
          ) : (
            <p className="sd-qc-feedback-text">{message}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function FormulaBlock({ label, children }: { label?: string; children: string }) {
  return (
    <div className="sd-formula">
      {label && <span className="sd-formula-label">{label}</span>}
      <div className="sd-formula-math">
        <Tex display>{children}</Tex>
      </div>
    </div>
  );
}

export function StepList({ steps }: { steps: { title?: string; body: string }[] }) {
  return (
    <ol className="sd-steplist">
      {steps.map((step, index) => (
        <li key={index} className="sd-step">
          <span className="sd-step-num" aria-hidden="true">{index + 1}</span>
          <div className="sd-step-body">
            {step.title && <p className="sd-step-title">{step.title}</p>}
            <p className="sd-step-text">
              <RichText text={step.body} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  id,
  lead,
}: {
  eyebrow: string;
  title: string;
  id: string;
  lead: string;
}) {
  return (
    <header className="part-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1 id={id} className="part-title">{title}</h1>
      <p className="part-lead">{lead}</p>
    </header>
  );
}

export function DataTable({
  headers,
  rows,
  caption,
  highlightFirstColumn = true,
}: {
  headers: string[];
  rows: (string | number)[][];
  caption?: string;
  highlightFirstColumn?: boolean;
}) {
  return (
    <div className="table-scroll">
      <table className="sd-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={highlightFirstColumn && cellIndex === 0 ? "sd-table-key" : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
