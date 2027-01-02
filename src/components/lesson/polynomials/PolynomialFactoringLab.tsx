"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  factorPolynomial,
  formatPolynomialLatex,
  parsePolynomial,
  type FactorResult,
} from "@/lib/polynomials";

const PRESETS: { label: string; expression: string; testId: string }[] = [
  { label: "GCF", expression: "6x^3 - 9x^2 + 3x", testId: "factor-preset-gcf" },
  { label: "Simple trinomial", expression: "x^2 + 5x + 6", testId: "factor-preset-simple" },
  { label: "Non-monic quadratic", expression: "2x^2 + 7x + 6", testId: "factor-preset-nonmonic" },
  { label: "Difference of squares", expression: "4x^2 - 25", testId: "factor-preset-squares" },
  { label: "Perfect square", expression: "9x^2 - 12x + 4", testId: "factor-preset-perfect" },
  { label: "By grouping", expression: "x^3 + 3x^2 + 2x + 6", testId: "factor-preset-grouping" },
  { label: "Irreducible over reals", expression: "x^2 + 1", testId: "factor-preset-irreducible" },
  { label: "Partial only", expression: "x^4 + 4", testId: "factor-preset-partial" },
];

function completenessBadge(result: FactorResult): { label: string; tone: "ok" | "warn" | "neutral" } {
  if (result.status === "zero" || result.status === "constant") {
    return { label: "No variable factors", tone: "neutral" };
  }
  if (result.status === "unsupported") {
    return { label: "Not attempted · precision above 6 decimals", tone: "warn" };
  }
  if (!result.completeOverRationals) {
    return { label: "Partial · not fully factored", tone: "warn" };
  }
  if (result.scopeNote.startsWith("Fully factored over the real numbers")) {
    return { label: "Complete over the real numbers", tone: "ok" };
  }
  return { label: "Complete over the rational numbers", tone: "ok" };
}

export function PolynomialFactoringLab() {
  const [input, setInput] = useState("x^2 + 5x + 6");
  const [showVerification, setShowVerification] = useState(false);

  const parsed = parsePolynomial(input);
  const result = parsed.ok ? factorPolynomial(parsed.poly) : null;
  const badge = result ? completenessBadge(result) : null;

  const choosePreset = (expression: string) => {
    setInput(expression);
    setShowVerification(false);
  };

  const canVerify =
    result !== null &&
    result.status === "factored" &&
    result.factors.length > 0;

  return (
    <div className="pl-lab-card" data-testid="factoring-lab">
      <p className="prose pl-lab-lead">
        <RichText text="Factoring reverses multiplication: we rewrite a polynomial as a product of factors. Choose an example or enter an expanded polynomial. The laboratory factors out the greatest common factor, recognises special products and grouping, and uses the Rational Root Theorem when a higher-degree polynomial has rational roots. It states the number system for every result and never calls a partial result fully factored." />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Examples:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.testId}
            type="button"
            className="sd-chip"
            onClick={() => choosePreset(preset.expression)}
            data-testid={preset.testId}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="sd-field">
        <label className="sd-field-label" htmlFor="pl-factor-input">Polynomial to factor</label>
        <input
          id="pl-factor-input"
          className="sd-input pl-math-input"
          type="text"
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setShowVerification(false);
          }}
          aria-invalid={!parsed.ok}
          aria-describedby={!parsed.ok ? "pl-factor-error" : undefined}
          placeholder="Example: 2x^2 + 7x + 6"
          data-testid="factoring-input"
        />
        {!parsed.ok && (
          <p id="pl-factor-error" className="cp-field-error" role="alert" data-testid="factoring-error">
            {parsed.error}
          </p>
        )}
      </div>

      {!parsed.ok || !result ? (
        <div className="cp-error-panel" role="alert">
          <p className="cp-error-title">Enter a valid polynomial to factor</p>
          <p className="cp-error-text">{parsed.ok ? "The expression is not valid." : parsed.error}</p>
          <p className="sd-small-note">
            Use expanded standard form, such as 2x^2 + 7x + 6. Negative and fractional exponents are not allowed
            in a polynomial.
          </p>
        </div>
      ) : (
        <div className="pl-factor-layout" aria-live="polite">
          <div className="pl-factor-main">
            <div className="pl-factor-head">
              <div>
                <span className="pl-eyebrow">Original polynomial</span>
                <div className="pl-expression-main" data-testid="factoring-original">
                  <Tex display>{String.raw`P(x) = ${formatPolynomialLatex(result.original)}`}</Tex>
                </div>
              </div>
              {badge && (
                <span
                  className={`pl-status-badge is-${badge.tone}`}
                  data-testid="factoring-completeness"
                >
                  {badge.label}
                </span>
              )}
            </div>

            <div className="pl-factor-output">
              <span className="pl-eyebrow">{result.status === "factored" ? "Factored form" : "Result"}</span>
              <div className="pl-expression-main" data-testid="factoring-result">
                <Tex display>{result.factoredLatex}</Tex>
              </div>
              <div className="pl-chip-row">
                <span className="pl-fact-chip">{result.pattern}</span>
              </div>
              <p className="sd-small-note" data-testid="factoring-scope">{result.scopeNote}</p>
            </div>

            {result.status === "factored" && result.factors.length > 0 && (
              <div className="pl-verify-box">
                <div className="pl-verify-head">
                  <div>
                    <h3 className="panel-title">Check by multiplying back</h3>
                    <p className="sd-small-note">
                      Expand the factors with the distributive property and compare the result with the original polynomial.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="button button-soft"
                    onClick={() => setShowVerification((value) => !value)}
                    disabled={!canVerify}
                    data-testid="factoring-verify-btn"
                  >
                    {showVerification ? "Hide verification" : "Expand factors to verify"}
                  </button>
                </div>
                {showVerification && (
                  <div className="pl-verify-result" role="status" data-testid="factoring-verify-result">
                    <div className="pl-step-math">
                      <Tex display>{`${result.factoredLatex} = ${formatPolynomialLatex(result.verification.expanded)}`}</Tex>
                    </div>
                    <p className={`pl-verify-status${result.verification.matches ? " is-ok" : " is-bad"}`}>
                      {result.verification.matches
                        ? `The expanded product matches the original polynomial ${formatPolynomialLatex(result.original)}.`
                        : "The expanded product does not match the original polynomial."}
                    </p>
                  </div>
                )}
              </div>
            )}

            {result.status === "zero" && (
              <p className="sd-inline-note">
                <strong>Zero polynomial:</strong> every coefficient is 0. It has no nonzero terms, its degree is
                undefined, and it has no unique factorization into nonconstant polynomial factors.
              </p>
            )}
            {result.status === "constant" && (
              <p className="sd-inline-note">
                <strong>Constant polynomial:</strong> a nonzero constant has degree 0 and no variable factors.
              </p>
            )}
          </div>

          <div className="pl-steps-card">
            <h3 className="panel-title">Factoring process</h3>
            <ol className="pl-math-steps" data-testid="factoring-steps">
              {result.steps.map((step, index) => (
                <li key={index} className="pl-math-step">
                  <span className="pl-step-num" aria-hidden="true">{index + 1}</span>
                  <div className="pl-math-step-body">
                    <p className="pl-step-title">{step.title}</p>
                    <p className="sd-small-note">{step.detail}</p>
                    {step.latex && (
                      <div className="pl-step-math">
                        <Tex display>{step.latex}</Tex>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
