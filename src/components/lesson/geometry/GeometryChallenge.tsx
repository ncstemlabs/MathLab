"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { TriangleFigure } from "@/components/graph/TriangleFigure";
import { GeometryFigureView } from "@/components/graph/GeometryQuizFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { triangleFromAngles } from "@/lib/geometry";
import { isNumericallyCorrect, parseNumericAnswer } from "@/lib/quiz";

interface ChallengeQuestion {
  id: string;
  prompt: string;
  figure: ReactNode;
  answer: number;
  answerTex: string;
  explanation: string;
}

function IsoBaseFigure() {
  const tri = triangleFromAngles(70, 70);
  if (!tri) return null;
  return (
    <TriangleFigure
      points={tri}
      width={460}
      height={300}
      pad={64}
      showAngles
      angleText={["x", "x", "40°"]}
      ticks={[1, 1, 0]}
      ariaLabel="An isosceles triangle with a vertex angle of 40 degrees at the top vertex C. The two equal base angles at A and B are each marked x."
    />
  );
}

function RatioFigure() {
  const tri = triangleFromAngles(40, 60);
  if (!tri) return null;
  return (
    <TriangleFigure
      points={tri}
      width={460}
      height={300}
      pad={64}
      showAngles
      angleText={["2x", "3x", "4x"]}
      ariaLabel="A triangle whose interior angles are labelled 2x at vertex A, 3x at vertex B, and 4x at vertex C."
    />
  );
}

const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: "challenge-angle-sum",
    prompt: "Two interior angles of the triangle measure $55^\\circ$ and $60^\\circ$. Find the value of $x$, in degrees.",
    figure: (
      <GeometryFigureView
        figure={{
          kind: "triangle-angles",
          angles: [55, 60, null],
          ariaLabel: "A triangle with two interior angles of 55 degrees and 60 degrees. The third interior angle is marked x.",
        }}
      />
    ),
    answer: 65,
    answerTex: "65^\\circ",
    explanation:
      "The interior angles of a triangle add to $180^\\circ$: $55^\\circ + 60^\\circ + x = 180^\\circ$. Since $55 + 60 = 115$, $x = 180^\\circ - 115^\\circ = 65^\\circ$.",
  },
  {
    id: "challenge-parallel",
    prompt: "The two horizontal lines are parallel. Find the value of $x$, in degrees.",
    figure: (
      <GeometryFigureView
        figure={{
          kind: "parallel-angles",
          angle: 118,
          relation: "same-side-interior",
          ariaLabel: "Two parallel lines cut by a transversal. One interior angle is 118 degrees and the same-side interior angle on the same side of the transversal is marked x.",
        }}
      />
    ),
    answer: 62,
    answerTex: "62^\\circ",
    explanation:
      "The $118^\\circ$ angle and the angle $x$ are same-side interior angles: both lie between the parallel lines and on the same side of the transversal. They are supplementary, so $x + 118^\\circ = 180^\\circ$ and $x = 62^\\circ$. The alternate interior angle would have been $118^\\circ$; the linear pair of the $118^\\circ$ angle is its supplement, $62^\\circ$.",
  },
  {
    id: "challenge-exterior",
    prompt: "Two remote interior angles of the triangle measure $55^\\circ$ and $60^\\circ$. Find the exterior angle $x$, in degrees.",
    figure: (
      <GeometryFigureView
        figure={{
          kind: "exterior-angle",
          a: 55,
          b: 60,
          exterior: null,
          ariaLabel: "A triangle with remote interior angles of 55 degrees and 60 degrees. The exterior angle at the third vertex is marked x.",
        }}
      />
    ),
    answer: 115,
    answerTex: "115^\\circ",
    explanation:
      "An exterior angle of a triangle equals the sum of the two remote interior angles: $x = 55^\\circ + 60^\\circ = 115^\\circ$. Check with the linear pair: the adjacent interior angle is $180^\\circ - 115^\\circ = 65^\\circ$, and $55^\\circ + 60^\\circ + 65^\\circ = 180^\\circ$.",
  },
  {
    id: "challenge-isosceles",
    prompt: "An isosceles triangle has a vertex angle of $40^\\circ$, as shown. Find the measure of each base angle $x$, in degrees.",
    figure: <IsoBaseFigure />,
    answer: 70,
    answerTex: "70^\\circ",
    explanation:
      "The two base angles of an isosceles triangle are equal, so both measure $x$. The angle sum theorem gives $40^\\circ + x + x = 180^\\circ$. Then $2x = 140^\\circ$, so $x = 70^\\circ$. Check: $40^\\circ + 70^\\circ + 70^\\circ = 180^\\circ$.",
  },
  {
    id: "challenge-ratio",
    prompt: "The interior angles of the triangle are in the ratio $2 : 3 : 4$, as shown. Find the measure of the largest angle, in degrees.",
    figure: <RatioFigure />,
    answer: 80,
    answerTex: "80^\\circ",
    explanation:
      "Write the angles as $2x$, $3x$, and $4x$. Their sum is $180^\\circ$: $2x + 3x + 4x = 9x = 180^\\circ$, so $x = 20^\\circ$. The largest angle is the one labelled $4x$: $4(20^\\circ) = 80^\\circ$. The three angles are $40^\\circ$, $60^\\circ$, and $80^\\circ$.",
  },
];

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

/** Part E of the Triangle Lab: five diagram-based geometry challenges with feedback. */
export function GeometryChallenge() {
  const idPrefix = useId().replace(/:/g, "");
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<Record<string, { correct: boolean }>>({});
  const [finished, setFinished] = useState(false);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const total = CHALLENGE_QUESTIONS.length;
  const question = CHALLENGE_QUESTIONS[Math.min(index, total - 1)];
  const attempt = attempts[question.id];
  const submitted = Boolean(attempt);
  const correctCount = CHALLENGE_QUESTIONS.reduce(
    (sum, item) => sum + (attempts[item.id]?.correct ? 1 : 0),
    0,
  );

  useEffect(() => {
    if (submitted) feedbackRef.current?.focus({ preventScroll: true });
  }, [submitted, index]);

  const inputId = `${idPrefix}-${question.id}`;
  const helperId = `${inputId}-help`;
  const errorId = `${inputId}-error`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitted) return;
    const parsed = parseNumericAnswer(typed);
    if (parsed === null) {
      setInputError("Enter a number of degrees, like 65 or 62.5.");
      return;
    }
    setInputError(null);
    setAttempts((prev) => ({
      ...prev,
      [question.id]: { correct: isNumericallyCorrect(parsed, question.answer, 0.01) },
    }));
  };

  const goNext = () => {
    if (index >= total - 1) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setTyped("");
    setInputError(null);
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  const restart = () => {
    setAttempts({});
    setIndex(0);
    setTyped("");
    setInputError(null);
    setFinished(false);
    requestAnimationFrame(() => promptRef.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="challenge-card">
      <div className="practice-head">
        <span className="pill pill-accent">Challenge mode</span>
        {!finished && (
          <span className="practice-count">Question {Math.min(index + 1, total)} of {total}</span>
        )}
      </div>

      {finished ? (
        <div className="practice-finish">
          <p className="practice-finish-title">Challenge complete</p>
          <p className="practice-finish-text">
            You solved {correctCount} of {total} challenges correctly on the first try.
          </p>
          <div className="quiz-actions">
            <button type="button" className="button button-primary" onClick={restart}>
              Try the challenges again
            </button>
          </div>
        </div>
      ) : (
        <div className="challenge-layout">
          <div className="dark-canvas geo-canvas-card challenge-figure">
            <div className="diagram-head">
              <span className="canvas-eyebrow">Diagram</span>
              <span className="canvas-badge">Find x</span>
            </div>
            {question.figure}
          </div>

          <div className="challenge-body">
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
                    placeholder="Enter the angle in degrees"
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
                  <p id={helperId} className="numeric-help">Enter the number of degrees, without a degree symbol.</p>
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
                ref={feedbackRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className={`feedback practice-feedback ${attempt.correct ? "is-correct" : "is-wrong"}`}
              >
                <div className="feedback-head">
                  {attempt.correct ? <CheckIcon /> : <CrossIcon />}
                  <span>{attempt.correct ? "Correct" : "Not quite"}</span>
                </div>
                {!attempt.correct && (
                  <p className="feedback-correct">
                    <span>Correct answer:</span> <Tex>{question.answerTex}</Tex>
                  </p>
                )}
                <p className="feedback-explain"><RichText text={question.explanation} /></p>
                <div className="quiz-actions">
                  <button type="button" className="button button-primary" onClick={goNext}>
                    {index === total - 1 ? "See challenge results" : "Next challenge"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
