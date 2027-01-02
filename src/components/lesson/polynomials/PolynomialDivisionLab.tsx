"use client";

import { useEffect, useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  dividePolynomials,
  evaluatePoly,
  formatNumber,
  parsePolynomial,
  syntheticDivide,
  syntheticDivisorC,
  type DivisionResult,
  type SyntheticResult,
} from "@/lib/polynomials";

type DivisionMethod = "long" | "synthetic";

const PRESETS: {
  label: string;
  dividend: string;
  divisor: string;
  method: DivisionMethod;
  testId: string;
}[] = [
  { label: "Nonzero remainder", dividend: "2x^3 - 3x^2 + 4x - 1", divisor: "x - 2", method: "long", testId: "division-preset-default" },
  { label: "Exact synthetic", dividend: "x^3 - 3x^2 + 4x - 12", divisor: "x - 3", method: "synthetic", testId: "division-preset-synthetic" },
  { label: "Divisor x + 3", dividend: "x^3 + 3x^2 + 2x + 6", divisor: "x + 3", method: "synthetic", testId: "division-preset-plus" },
  { label: "Non-linear divisor", dividend: "x^4 - 1", divisor: "x^2 + 1", method: "long", testId: "division-preset-quadratic" },
  { label: "Leading coefficient 2", dividend: "2x^3 - 5x^2 + x - 3", divisor: "2x - 1", method: "long", testId: "division-preset-nonmonic" },
  { label: "Zero dividend", dividend: "0", divisor: "x + 2", method: "long", testId: "division-preset-zero" },
];

export function PolynomialDivisionLab() {
  const [dividendInput, setDividendInput] = useState("2x^3 - 3x^2 + 4x - 1");
  const [divisorInput, setDivisorInput] = useState("x - 2");
  const [method, setMethod] = useState<DivisionMethod>("long");

  const dividendParsed = parsePolynomial(dividendInput);
  const divisorParsed = parsePolynomial(divisorInput);
  const divisorPoly = divisorParsed.ok ? divisorParsed.poly : null;
  const dividendPoly = dividendParsed.ok ? dividendParsed.poly : null;
  const c = divisorPoly ? syntheticDivisorC(divisorPoly) : null;
  const syntheticAvailable = c !== null;

  useEffect(() => {
    if (method === "synthetic" && !syntheticAvailable) setMethod("long");
  }, [method, syntheticAvailable]);

  const effectiveMethod: DivisionMethod = method === "synthetic" && syntheticAvailable ? "synthetic" : "long";

  let division: DivisionResult | null = null;
  let divisionError: string | null = null;
  if (dividendParsed.ok && divisorParsed.ok) {
    const result = dividePolynomials(dividendParsed.poly, divisorParsed.poly);
    if (result.ok) division = result.result;
    else divisionError = result.error;
  }

  let syntheticResult: SyntheticResult | null = null;
  if (effectiveMethod === "synthetic" && dividendParsed.ok && c !== null) {
    syntheticResult = syntheticDivide(dividendParsed.poly, c);
  }

  const loadPreset = (preset: (typeof PRESETS)[number]) => {
    setDividendInput(preset.dividend);
    setDivisorInput(preset.divisor);
    setMethod(preset.method);
  };

  const errors: string[] = [];
  if (!dividendParsed.ok) errors.push(`Dividend P(x): ${dividendParsed.error}`);
  if (!divisorParsed.ok) errors.push(`Divisor D(x): ${divisorParsed.error}`);
  const inputValid = errors.length === 0;

  const activeIdentity = effectiveMethod === "synthetic" && syntheticResult
    ? {
        quotientLatex: syntheticResult.quotientLatex,
        remainderLatex: syntheticResult.remainderLatex,
        identityLatex: syntheticResult.identityLatex,
        identityOk: syntheticResult.identityOk,
        remainderZero: Math.abs(syntheticResult.remainder) < 1e-9,
      }
    : division
      ? {
          quotientLatex: division.quotientLatex,
          remainderLatex: division.remainderLatex,
          identityLatex: division.identityLatex,
          identityOk: division.identityOk,
          remainderZero: division.remainder.every((value) => Math.abs(value) < 1e-9),
        }
      : null;

  const longDivisionSpecialMessage =
    division && division.steps.length === 0
      ? dividendPoly && dividendPoly.every((value) => Math.abs(value) < 1e-10)
        ? "The dividend is the zero polynomial. The quotient is 0 and the remainder is 0."
        : divisorPoly && divisorPoly.length > 0 && dividendPoly && dividendPoly.length < divisorPoly.length
          ? "The degree of the dividend is lower than the degree of the divisor, so the quotient is 0 and the remainder is the whole dividend."
          : "No long-division steps are needed. One polynomial divides the other exactly with quotient 1, or the dividend is zero."
      : null;

  return (
    <div className="pl-lab-card" data-testid="division-workspace">
      <p className="prose pl-lab-lead">
        <RichText text="Divide one polynomial by another and follow every step. Long division works for any nonzero polynomial divisor and keeps subtracting until the remainder has lower degree than the divisor. Synthetic division is offered only when the divisor has the form x − c with leading coefficient 1, and it connects directly to the Remainder Theorem." />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Examples:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.testId}
            type="button"
            className="sd-chip"
            onClick={() => loadPreset(preset)}
            data-testid={preset.testId}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="pl-division-inputs">
        <div className="sd-field">
          <label className="sd-field-label" htmlFor="pl-div-dividend">Dividend P(x)</label>
          <input
            id="pl-div-dividend"
            className="sd-input pl-math-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={dividendInput}
            onChange={(event) => setDividendInput(event.target.value)}
            aria-invalid={!dividendParsed.ok}
            aria-describedby={!dividendParsed.ok ? "pl-div-dividend-error" : undefined}
            data-testid="division-dividend"
          />
          {!dividendParsed.ok && (
            <p id="pl-div-dividend-error" className="cp-field-error" role="alert">{dividendParsed.error}</p>
          )}
        </div>
        <div className="sd-field">
          <label className="sd-field-label" htmlFor="pl-div-divisor">Divisor D(x)</label>
          <input
            id="pl-div-divisor"
            className="sd-input pl-math-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={divisorInput}
            onChange={(event) => setDivisorInput(event.target.value)}
            aria-invalid={!divisorParsed.ok || Boolean(divisionError)}
            aria-describedby={!divisorParsed.ok ? "pl-div-divisor-error" : undefined}
            data-testid="division-divisor"
          />
          {!divisorParsed.ok && (
            <p id="pl-div-divisor-error" className="cp-field-error" role="alert">{divisorParsed.error}</p>
          )}
        </div>
      </div>

      <div className="pl-division-method-row">
        <div className="pl-segmented" role="group" aria-label="Division method">
          <button
            type="button"
            className={`pl-segment${effectiveMethod === "long" ? " is-active" : ""}`}
            aria-pressed={effectiveMethod === "long"}
            onClick={() => setMethod("long")}
            data-testid="division-method-long"
          >
            Long division
          </button>
          <button
            type="button"
            className={`pl-segment${effectiveMethod === "synthetic" ? " is-active" : ""}`}
            aria-pressed={effectiveMethod === "synthetic"}
            disabled={!syntheticAvailable}
            onClick={() => setMethod("synthetic")}
            data-testid="division-method-synthetic"
          >
            Synthetic division
          </button>
        </div>
        <p className="sd-small-note" data-testid="division-synthetic-note">
          {!divisorParsed.ok
            ? "Enter a valid divisor to check whether synthetic division applies."
            : syntheticAvailable
              ? `Synthetic division is available: the divisor is x − c with c = ${formatNumber(c ?? 0)}.`
              : "Synthetic division is not offered here because the divisor is not of the form x − c with leading coefficient 1."}
        </p>
      </div>

      {!inputValid ? (
        <div className="cp-error-panel" role="alert" data-testid="division-error">
          <p className="cp-error-title">Enter a valid polynomial for each field</p>
          <ul className="cp-error-list">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
          <p className="sd-small-note">
            Polynomials use only non-negative whole-number exponents. The divisor must be a nonzero polynomial.
          </p>
        </div>
      ) : divisionError ? (
        <div className="cp-error-panel" role="alert" data-testid="division-error">
          <p className="cp-error-title">Cannot divide by the zero polynomial</p>
          <p className="cp-error-text">{divisionError}</p>
          <p className="sd-small-note">
            Division by zero is undefined. Enter a divisor with at least one nonzero coefficient.
          </p>
        </div>
      ) : (
        <>
          {activeIdentity && (
            <div className="pl-division-summary" aria-live="polite">
              <div className="info-card pl-answer-card">
                <span className="pl-eyebrow">Quotient Q(x)</span>
                <div className="pl-answer-math" data-testid="division-quotient">
                  <Tex display>{activeIdentity.quotientLatex}</Tex>
                </div>
              </div>
              <div className="info-card pl-answer-card">
                <span className="pl-eyebrow">Remainder R(x)</span>
                <div className="pl-answer-math" data-testid="division-remainder">
                  <Tex display>{activeIdentity.remainderLatex}</Tex>
                </div>
                <p className="sd-small-note">
                  {activeIdentity.remainderZero
                    ? "The remainder is 0, so the divisor divides the dividend evenly."
                    : "The remainder is nonzero and has lower degree than the divisor."}
                </p>
              </div>
              <div className="info-card pl-identity-card">
                <div className="pl-identity-head">
                  <span className="pl-eyebrow">Polynomial division identity</span>
                  <span className={`pl-status-badge ${activeIdentity.identityOk ? "is-ok" : "is-warn"}`} data-testid="division-identity-check">
                    {activeIdentity.identityOk ? "Verified: both sides match" : "Check failed"}
                  </span>
                </div>
                <p className="pl-identity-label">Dividend = Divisor × Quotient + Remainder</p>
                <div className="pl-identity-math" data-testid="division-identity">
                  <Tex display>{activeIdentity.identityLatex}</Tex>
                </div>
                <p className="sd-small-note">
                  Multiply the divisor by the quotient, then add the remainder. The result must equal the original dividend.
                </p>
              </div>
            </div>
          )}

          {effectiveMethod === "long" && division ? (
            <div className="pl-division-work">
              <div className="pl-work-head">
                <div>
                  <span className="pl-eyebrow">Long division</span>
                  <h3 className="panel-title">Matching leading terms, one step at a time</h3>
                </div>
                <div className="pl-division-fraction" aria-hidden="true">
                  <span className="pl-frac-numerator"><Tex>{division.dividendLatex}</Tex></span>
                  <span className="pl-frac-denominator"><Tex>{division.divisorLatex}</Tex></span>
                </div>
              </div>
              <p className="sd-small-note">
                At each step, divide the leading term of the current remainder by the leading term of the divisor,
                multiply that quotient term by the whole divisor, and subtract. Repeat until the remainder has lower
                degree than the divisor.
              </p>
              {division.steps.length === 0 ? (
                <p className="sd-inline-note" data-testid="division-no-steps">{longDivisionSpecialMessage}</p>
              ) : (
                <ol className="pl-math-steps" data-testid="division-steps">
                  {division.steps.map((step) => (
                    <li key={step.index} className="pl-math-step">
                      <span className="pl-step-num" aria-hidden="true">{step.index}</span>
                      <div className="pl-math-step-body">
                        <p className="pl-step-title">
                          Step {step.index} · Match the leading term
                        </p>
                        <p className="sd-small-note">
                          Divide the leading term by the leading term of the divisor. The next quotient term is{" "}
                          <Tex>{step.quotientTermLatex}</Tex>.
                        </p>
                        <div className="pl-step-math">
                          <Tex display>{`\\text{Subtract: } ${step.remainderBeforeLatex} - \\left(${step.productLatex}\\right) = ${step.remainderAfterLatex}`}</Tex>
                        </div>
                        <p className="sd-small-note">
                          Bring down the next term and repeat while the remainder has degree at least the degree of the divisor.
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ) : null}

          {effectiveMethod === "synthetic" && syntheticResult && c !== null ? (
            <div className="pl-division-work" data-testid="division-synthetic-work">
              <div className="pl-work-head">
                <div>
                  <span className="pl-eyebrow">Synthetic division</span>
                  <h3 className="panel-title">Dividing by x − c</h3>
                </div>
                <span className="pl-fact-chip">c = {formatNumber(c)}</span>
              </div>
              <p className="sd-small-note">
                Write the divisor as x − c. For example, x + 3 = x − (−3), so c = −3. The divisor here is{" "}
                <Tex>{syntheticResult.divisorLatex}</Tex> with <Tex>{`c = ${formatNumber(c)}`}</Tex>. Write the
                coefficients of the dividend in descending order, bring down the first coefficient, then repeatedly
                multiply by c and add.
              </p>
              <div className="table-scroll">
                <table className="sd-table pl-synth-table">
                  <caption className="sr-only">Synthetic division table for the current dividend and divisor</caption>
                  <thead>
                    <tr>
                      <th scope="col">Row</th>
                      {syntheticResult.dividendDesc.map((_, index) => {
                        const power = syntheticResult.dividendDesc.length - 1 - index;
                        return (
                          <th key={index} scope="col">
                            {power === 0 ? "constant" : power === 1 ? "x" : `x^${power}`}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Dividend coefficients</th>
                      {syntheticResult.dividendDesc.map((value, index) => (
                        <td key={index}>{formatNumber(value)}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Multiply by c = {formatNumber(c)}</th>
                      {syntheticResult.productRow.map((value, index) => (
                        <td key={index} className="pl-synth-muted">
                          {value === null ? "—" : formatNumber(value)}
                        </td>
                      ))}
                    </tr>
                    <tr className="pl-synth-sum-row">
                      <th scope="row">Bring down and add</th>
                      {syntheticResult.sumRow.map((value, index) => (
                        <td key={index} className={index === syntheticResult.sumRow.length - 1 ? "is-remainder" : undefined}>
                          {formatNumber(value)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="sd-small-note">
                The bottom row gives the quotient&apos;s coefficients from highest degree down (all entries except the
                final one), followed by the remainder as the final entry.
              </p>
              <ol className="pl-math-steps pl-synth-steps" data-testid="division-synthetic-steps">
                {syntheticResult.steps.map((step) => (
                  <li key={step.index} className="pl-math-step">
                    <span className="pl-step-num" aria-hidden="true">{step.index + 1}</span>
                    <div className="pl-math-step-body">
                      <p className="sd-small-note">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="pl-remainder-theorem" data-testid="division-remainder-theorem">
                <h4 className="pl-step-title">Remainder Theorem check</h4>
                <p className="sd-small-note">
                  Dividing P(x) by x − c gives the remainder P(c). Substitute c = {formatNumber(c)} into the dividend:
                </p>
                <div className="pl-step-math">
                  <Tex display>{`P(${formatNumber(c)}) = ${formatNumber(evaluatePoly(syntheticResult.dividend, c))} = R`}</Tex>
                </div>
                <p className="sd-small-note">
                  The computed value equals the remainder {formatNumber(syntheticResult.remainder)}, so P({formatNumber(c)}) = R.
                  {Math.abs(syntheticResult.remainder) < 1e-9 ? " Because P(c) = 0, x − c is a factor of the dividend (Factor Theorem)." : ""}
                </p>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
