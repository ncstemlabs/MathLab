"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  addPoly,
  buildAdditionSteps,
  buildMultiplicationSteps,
  degreeLabel,
  formatPolynomialLatex,
  multiplyPoly,
  parsePolynomial,
  subtractPoly,
  termCountLabel,
  type Poly,
} from "@/lib/polynomials";

type Operation = "add" | "subtract" | "multiply";

const OPERATIONS: { value: Operation; label: string; symbol: string }[] = [
  { value: "add", label: "Addition", symbol: "+" },
  { value: "subtract", label: "Subtraction", symbol: "-" },
  { value: "multiply", label: "Multiplication", symbol: String.raw`\times` },
];

const PRESETS: { label: string; a: string; b: string; operation: Operation; testId: string }[] = [
  { label: "Add quadratics", a: "3x^2 - 5x + 2", b: "2x^2 + 7x - 4", operation: "add", testId: "ops-preset-add" },
  { label: "Subtract polynomials", a: "5x^3 - 2x^2 + 4x - 7", b: "2x^3 + 3x^2 - 6x + 1", operation: "subtract", testId: "ops-preset-subtract" },
  { label: "(x + 3)(x + 5)", a: "x + 3", b: "x + 5", operation: "multiply", testId: "ops-preset-multiply" },
  { label: "(2x + 3)(x − 6)", a: "2x + 3", b: "x - 6", operation: "multiply", testId: "ops-preset-multiply-2" },
  { label: "Monomial × polynomial", a: "2x^2", b: "3x^2 - 4x + 5", operation: "multiply", testId: "ops-preset-monomial" },
  { label: "Zero factor", a: "0", b: "x^2 + 5x + 6", operation: "multiply", testId: "ops-preset-zero" },
];

export function PolynomialOperationsLab() {
  const [aInput, setAInput] = useState("2x^2 + 3x - 4");
  const [bInput, setBInput] = useState("x^2 - 5x + 2");
  const [operation, setOperation] = useState<Operation>("add");

  const parsedA = parsePolynomial(aInput);
  const parsedB = parsePolynomial(bInput);
  const errors: string[] = [];
  if (!parsedA.ok) errors.push(`Polynomial A: ${parsedA.error}`);
  if (!parsedB.ok) errors.push(`Polynomial B: ${parsedB.error}`);
  const valid = parsedA.ok && parsedB.ok && errors.length === 0;

  let a: Poly = [0];
  let b: Poly = [0];
  let result: Poly = [0];
  let steps: { title: string; detail: string; latex: string }[] = [];
  let resultLatex = "0";

  if (valid && parsedA.ok && parsedB.ok) {
    a = parsedA.poly;
    b = parsedB.poly;
    if (operation === "add") {
      result = addPoly(a, b);
      steps = buildAdditionSteps(a, b, "add");
    } else if (operation === "subtract") {
      result = subtractPoly(a, b);
      steps = buildAdditionSteps(a, b, "subtract");
    } else {
      result = multiplyPoly(a, b);
      steps = buildMultiplicationSteps(a, b);
    }
    resultLatex = formatPolynomialLatex(result);
  }

  const loadPreset = (preset: (typeof PRESETS)[number]) => {
    setAInput(preset.a);
    setBInput(preset.b);
    setOperation(preset.operation);
  };

  const symbol = OPERATIONS.find((item) => item.value === operation)?.symbol ?? "+";

  return (
    <div className="pl-lab-card" data-testid="operations-lab">
      <p className="prose pl-lab-lead">
        <RichText text="Enter two polynomials in expanded standard form, then choose addition, subtraction, or multiplication. Every step is produced from the two expressions you enter: like terms are grouped for addition and subtraction, and the distributive property expands every product of terms." />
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

      <div className="pl-ops-inputs">
        <div className="sd-field">
          <label className="sd-field-label" htmlFor="pl-ops-a">Polynomial A</label>
          <input
            id="pl-ops-a"
            className="sd-input pl-math-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={aInput}
            onChange={(event) => setAInput(event.target.value)}
            aria-invalid={!parsedA.ok}
            aria-describedby={!parsedA.ok ? "pl-ops-a-error" : undefined}
            placeholder="Example: 2x^2 + 3x - 4"
            data-testid="ops-a"
          />
          {!parsedA.ok && (
            <p id="pl-ops-a-error" className="cp-field-error" role="alert">{parsedA.error}</p>
          )}
        </div>
        <div className="sd-field">
          <label className="sd-field-label" htmlFor="pl-ops-b">Polynomial B</label>
          <input
            id="pl-ops-b"
            className="sd-input pl-math-input"
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={bInput}
            onChange={(event) => setBInput(event.target.value)}
            aria-invalid={!parsedB.ok}
            aria-describedby={!parsedB.ok ? "pl-ops-b-error" : undefined}
            placeholder="Example: x^2 - 5x + 2"
            data-testid="ops-b"
          />
          {!parsedB.ok && (
            <p id="pl-ops-b-error" className="cp-field-error" role="alert">{parsedB.error}</p>
          )}
        </div>
      </div>

      <div className="pl-mode-row">
        <div className="pl-segmented" role="group" aria-label="Operation">
          {OPERATIONS.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`pl-segment${operation === item.value ? " is-active" : ""}`}
              aria-pressed={operation === item.value}
              onClick={() => setOperation(item.value)}
              data-testid={`ops-${item.value}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="sd-small-note">
          Standard-form input accepts integer or decimal coefficients and non-negative whole-number exponents.
        </p>
      </div>

      {!valid ? (
        <div className="cp-error-panel" role="alert" data-testid="ops-error">
          <p className="cp-error-title">Enter two valid polynomials to calculate</p>
          <ul className="cp-error-list">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
          <p className="sd-small-note">
            Both expressions must use only terms of the form coefficient · x^whole number. Parentheses,
            negative exponents, fractional exponents, and division are rejected.
          </p>
        </div>
      ) : (
        <div className="pl-ops-result-grid" aria-live="polite">
          <div className="pl-ops-result-main">
            <span className="pl-eyebrow">Simplified result</span>
            <p className="pl-ops-original">
              <Tex>{`A = ${formatPolynomialLatex(a)}, \\qquad B = ${formatPolynomialLatex(b)}`}</Tex>
            </p>
            <div className="pl-expression-main" data-testid="ops-result">
              <Tex display>{`(${formatPolynomialLatex(a)}) ${symbol} (${formatPolynomialLatex(b)}) = ${resultLatex}`}</Tex>
            </div>
            <div className="pl-chip-row">
              <span className="pl-fact-chip">{degreeLabel(result)}</span>
              <span className="pl-fact-chip">{termCountLabel(result)}</span>
              {operation === "multiply" && !(a.length === 1 && a[0] === 0) && !(b.length === 1 && b[0] === 0) ? (
                <span className="pl-fact-chip">deg(A·B) = deg(A) + deg(B)</span>
              ) : null}
            </div>
          </div>

          <div className="pl-steps-card">
            <h3 className="panel-title">Step-by-step working</h3>
            <ol className="pl-math-steps" data-testid="ops-steps">
              {steps.map((step, index) => (
                <li key={index} className="pl-math-step">
                  <span className="pl-step-num" aria-hidden="true">{index + 1}</span>
                  <div className="pl-math-step-body">
                    <p className="pl-step-title">{step.title}</p>
                    <p className="sd-small-note">{step.detail}</p>
                    <div className="pl-step-math">
                      <Tex display>{step.latex}</Tex>
                    </div>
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
