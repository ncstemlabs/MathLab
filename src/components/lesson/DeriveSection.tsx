"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  DERIVATION_STEPS,
  QUADRATIC_FORMULA_EXAMPLE,
  QUADRATIC_FORMULA_TEX,
} from "@/lib/derive";

function ArrowLeft() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.2 8.4l3.1 3.1 6.5-6.8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface DeriveSectionProps {
  completed: boolean;
  onBack: () => void;
  onComplete: () => void;
}

export function DeriveSection({ completed, onBack, onComplete }: DeriveSectionProps) {
  const [step, setStep] = useState(0);
  const total = DERIVATION_STEPS.length;
  const current = DERIVATION_STEPS[step];
  const isLast = step === total - 1;

  return (
    <section className="lesson-section derive-section" aria-labelledby="derive-title">
      <header className="part-header">
        <p className="eyebrow">02 — Derive</p>
        <h1 id="derive-title" className="part-title">Where the quadratic formula comes from</h1>
        <p className="part-lead">
          The quadratic formula is not a magic spell. We can build it from the general equation{" "}
          <Tex>{"ax^2 + bx + c = 0"}</Tex> in six careful steps. Move through the steps one at a time
          and read why each operation is allowed.
        </p>
      </header>

      <p className="sr-only" aria-live="polite">
        Step {step + 1} of {total}: {current.title}
      </p>

      <div className="derive-layout">
        <nav className="derive-steps" aria-label="Derivation steps">
          <p className="derive-steps-label">Steps</p>
          <ol>
            {DERIVATION_STEPS.map((s, index) => (
              <li key={s.title}>
                <button
                  type="button"
                  className={`derive-step-button${index === step ? " is-active" : ""}${index < step ? " is-visited" : ""}`}
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => setStep(index)}
                >
                  <span className="derive-step-num">{index < step ? <Check /> : index + 1}</span>
                  <span className="derive-step-name">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="derive-stage">
          <div className="derive-mobile-steps" role="group" aria-label="Choose a derivation step">
            {DERIVATION_STEPS.map((s, index) => (
              <button
                key={s.title}
                type="button"
                className={`derive-mobile-step${index === step ? " is-active" : ""}${index < step ? " is-visited" : ""}`}
                aria-label={`Step ${index + 1}: ${s.title}`}
                aria-current={index === step ? "step" : undefined}
                onClick={() => setStep(index)}
              >
                {index < step ? <Check /> : index + 1}
              </button>
            ))}
          </div>

          <article className="derive-card" key={step}>
            <div className="derive-card-head">
              <span className="pill pill-soft">Step {step + 1} of {total}</span>
              <h2 className="derive-step-title">{current.title}</h2>
              <p className="derive-operation"><RichText text={current.operation} /></p>
            </div>

            <div className="derive-equation" aria-label="Current equation">
              <Tex display>{current.equation}</Tex>
            </div>

            {current.secondary && (
              <div className="derive-secondary">
                <span className="derive-label">Working out the right side</span>
                <Tex display>{current.secondary}</Tex>
              </div>
            )}

            <div className="derive-why">
              <h3 className="derive-why-title">Why this works</h3>
              <p><RichText text={current.why} /></p>
            </div>

            {current.note && (
              <p className="derive-note">
                <span className="derive-note-label">Keep in mind</span>
                <RichText text={current.note} />
              </p>
            )}

            <div className="derive-controls">
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setStep((value) => Math.max(0, value - 1))}
                disabled={step === 0}
              >
                <ArrowLeft />
                Previous step
              </button>
              <div className="derive-progress-dots" aria-hidden="true">
                {DERIVATION_STEPS.map((s, index) => (
                  <span key={s.title} className={`derive-dot${index === step ? " is-active" : ""}${index < step ? " is-visited" : ""}`} />
                ))}
              </div>
              {!isLast ? (
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => setStep((value) => Math.min(total - 1, value + 1))}
                >
                  Next step
                  <ArrowRight />
                </button>
              ) : (
                <span className="derive-final-tag">Final step</span>
              )}
            </div>
          </article>

          {isLast && (
            <section className="formula-reveal" aria-labelledby="formula-heading">
              <p className="eyebrow">The result</p>
              <h2 id="formula-heading" className="formula-title">The quadratic formula</h2>
              <p className="formula-lead">
                For any quadratic equation <Tex>{"ax^2 + bx + c = 0"}</Tex> with{" "}
                <Tex>{"a \\ne 0"}</Tex>, the solutions are:
              </p>
              <div className="formula-hero">
                <Tex display className="formula-main">{QUADRATIC_FORMULA_TEX}</Tex>
              </div>
              <div className="formula-notes">
                <div className="formula-note">
                  <span className="formula-note-symbol"><Tex>{"\\pm"}</Tex></span>
                  <p>
                    <RichText text="The $\pm$ gives both solutions: one with $+$ and one with $-$. Each one is a root of the equation." />
                  </p>
                </div>
                <div className="formula-note">
                  <span className="formula-note-symbol"><Tex>{"\\sqrt{\\phantom{x}}"}</Tex></span>
                  <p>
                    <RichText text="The discriminant $\Delta = b^2 - 4ac$ sits under the square root. Its sign tells you whether there are two, one, or no real solutions." />
                  </p>
                </div>
              </div>
              <div className="formula-check">
                <h3 className="formula-check-title">Check it on our example</h3>
                <p className="formula-check-text">
                  <RichText text="Take $x^2 - 2x - 3 = 0$, so $a = 1$, $b = -2$, and $c = -3$:" />
                </p>
                <Tex display className="formula-check-equation">{QUADRATIC_FORMULA_EXAMPLE}</Tex>
                <p className="formula-check-text">
                  <RichText text="So $x = \dfrac{2 + 4}{2} = 3$ or $x = \dfrac{2 - 4}{2} = -1$. These are exactly the two roots we found in the Understand section." />
                </p>
              </div>
            </section>
          )}

          <div className="lesson-part-footer derive-footer">
            <button type="button" className="button button-ghost" onClick={onBack}>
              <ArrowLeft />
              Previous: Understand
            </button>
            {isLast ? (
              <button type="button" className="button button-primary button-lg" onClick={onComplete}>
                {completed ? "Continue to Experiment" : "Complete & continue to Experiment"}
                <ArrowRight />
              </button>
            ) : (
              <span className="footer-hint">Finish all {total} steps to continue to Experiment.</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
