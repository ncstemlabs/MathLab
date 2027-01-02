"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  degreeLabel,
  formatNumber,
  formatPolynomialLatex,
  leadingCoefficient,
  nonzeroTermCount,
  parsePolynomial,
  POLYNOMIAL_MAX_DEGREE,
  polyDegree,
  termCountLabel,
} from "@/lib/polynomials";
import {
  chooseNewExponent,
  evaluateTermDrafts,
  makeTermDraft,
  polyToTermDrafts,
  type TermDraft,
} from "./termUtils";

const MAX_DEGREE = POLYNOMIAL_MAX_DEGREE;

const PRESETS: { label: string; expression: string; testId: string }[] = [
  { label: "Quadratic", expression: "3x^2 - 5x + 2", testId: "builder-preset-quadratic" },
  { label: "Missing powers", expression: "x^4 - 4x^2", testId: "builder-preset-missing" },
  { label: "Decimals & negatives", expression: "-0.5x^3 + 2.5x - 1", testId: "builder-preset-decimal" },
  { label: "Constant", expression: "7", testId: "builder-preset-constant" },
  { label: "Zero polynomial", expression: "0", testId: "builder-preset-zero" },
];

export function PolynomialBuilderLab() {
  const [rows, setRows] = useState<TermDraft[]>(() => polyToTermDrafts(parsePolynomial("3x^2 - 5x + 2").ok ? [2, -5, 3] : [0]));
  const evaluation = evaluateTermDrafts(rows, MAX_DEGREE);
  const poly = evaluation.poly;
  const degree = polyDegree(poly);
  const leading = leadingCoefficient(poly);
  const terms = nonzeroTermCount(poly);

  const loadPreset = (expression: string) => {
    const parsed = parsePolynomial(expression, { maxDegree: MAX_DEGREE });
    if (parsed.ok) setRows(polyToTermDrafts(parsed.poly));
  };

  const updateRow = (id: number, key: "coefficient" | "exponent", value: string) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  };

  const removeRow = (id: number) => {
    setRows((current) => current.filter((row) => row.id !== id));
  };

  const addRow = () => {
    const exponent = chooseNewExponent(rows, MAX_DEGREE);
    setRows((current) => [...current, makeTermDraft("1", String(exponent))]);
  };

  return (
    <div className="pl-lab-card" data-testid="polynomial-builder">
      <p className="prose pl-lab-lead">
        <RichText text="Build a polynomial term by term. Enter any decimal coefficient and a non-negative whole-number exponent. The expression always appears in standard form, with like powers combined and the highest power first. Negative and fractional exponents are rejected because they do not produce polynomial terms." />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Examples:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.testId}
            type="button"
            className="sd-chip"
            onClick={() => loadPreset(preset.expression)}
            data-testid={preset.testId}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="pl-builder-grid">
        <div className="pl-builder-terms">
          <div className="pl-term-head">
            <span className="sd-field-label">Term</span>
            <span className="sd-field-label">Coefficient</span>
            <span className="sd-field-label">Exponent</span>
            <span className="sr-only">Remove</span>
          </div>
          {rows.length === 0 ? (
            <p className="sd-empty">No terms yet. Add a term to start building a polynomial.</p>
          ) : (
            <div className="pl-term-rows">
              {rows.map((row, index) => {
                const error = evaluation.rowErrors[row.id];
                const coefficientId = `pl-builder-coeff-${row.id}`;
                const exponentId = `pl-builder-exp-${row.id}`;
                return (
                  <div key={row.id} className={`pl-term-row${error ? " has-error" : ""}`}>
                    <span className="pl-term-index" aria-hidden="true">Term {index + 1}</span>
                    <input
                      id={coefficientId}
                      className="sd-input pl-term-input"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      spellCheck={false}
                      value={row.coefficient}
                      aria-label={`Coefficient for term ${index + 1}`}
                      aria-invalid={Boolean(error)}
                      onChange={(event) => updateRow(row.id, "coefficient", event.target.value)}
                      data-testid={`builder-coeff-${index}`}
                    />
                    <div className="pl-exponent-wrap">
                      <span className="pl-x-symbol" aria-hidden="true">x</span>
                      <span className="pl-exponent-caret" aria-hidden="true">^</span>
                      <input
                        id={exponentId}
                        className="sd-input pl-term-input pl-exponent-input"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        spellCheck={false}
                        value={row.exponent}
                        aria-label={`Exponent for term ${index + 1}`}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${exponentId}-error` : undefined}
                        onChange={(event) => updateRow(row.id, "exponent", event.target.value)}
                        data-testid={`builder-exp-${index}`}
                      />
                    </div>
                    <button
                      type="button"
                      className="pl-remove-btn"
                      onClick={() => removeRow(row.id)}
                      aria-label={`Remove term ${index + 1}`}
                      data-testid={`builder-remove-${index}`}
                    >
                      ×
                    </button>
                    {error && (
                      <p id={`${exponentId}-error`} className="cp-field-error pl-term-error" role="alert">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          <div className="pl-term-actions">
            <button type="button" className="button button-soft" onClick={addRow} data-testid="builder-add-term">
              + Add term
            </button>
            <span className="sd-small-note">Exponents must be whole numbers from 0 to {MAX_DEGREE}.</span>
          </div>
        </div>

        <div className="pl-builder-output" aria-live="polite" data-testid="builder-output">
          {!evaluation.valid ? (
            <div className="cp-error-panel" role="alert" data-testid="builder-error">
              <p className="cp-error-title">This expression is not a valid polynomial yet</p>
              <ul className="cp-error-list">
                {evaluation.errors.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
              <p className="sd-small-note">
                Fix the highlighted term. A polynomial in x can use only non-negative whole-number exponents.
              </p>
            </div>
          ) : (
            <>
              <span className="pl-eyebrow">Standard form</span>
              <div className="pl-expression-main" data-testid="builder-expression">
                <Tex display>{String.raw`P(x) = ${formatPolynomialLatex(poly)}`}</Tex>
              </div>
              <div className="pl-stat-grid">
                <div className="pl-stat-card">
                  <span className="pl-stat-label">Degree</span>
                  <strong className="pl-stat-value" data-testid="builder-degree">
                    {degree < 0 ? "Undefined" : degree}
                  </strong>
                  <span className="pl-stat-sub">{degreeLabel(poly)}</span>
                </div>
                <div className="pl-stat-card">
                  <span className="pl-stat-label">Leading coefficient</span>
                  <strong className="pl-stat-value" data-testid="builder-leading">
                    {degree < 0 ? "Undefined" : formatNumber(leading)}
                  </strong>
                  <span className="pl-stat-sub">
                    {degree < 0 ? "The zero polynomial has no nonzero leading term." : `Coefficient of x^${degree}`}
                  </span>
                </div>
                <div className="pl-stat-card">
                  <span className="pl-stat-label">Nonzero terms</span>
                  <strong className="pl-stat-value" data-testid="builder-term-count">{terms}</strong>
                  <span className="pl-stat-sub">{termCountLabel(poly)}</span>
                </div>
                <div className="pl-stat-card">
                  <span className="pl-stat-label">Polynomial type</span>
                  <strong className="pl-stat-value pl-stat-value-sm">
                    {degree < 0 ? "Zero polynomial" : degree === 0 ? "Constant" : degree === 1 ? "Linear" : degree === 2 ? "Quadratic" : degree === 3 ? "Cubic" : degree === 4 ? "Quartic" : `Degree ${degree}`}
                  </strong>
                  <span className="pl-stat-sub">Classified by its highest nonzero power.</span>
                </div>
              </div>
              {degree < 0 ? (
                <p className="sd-inline-note">
                  <strong>Zero polynomial:</strong> every coefficient is 0. Its degree is undefined, it has no
                  nonzero leading coefficient, and its graph is the line y = 0.
                </p>
              ) : degree === 0 ? (
                <p className="sd-inline-note">
                  <strong>Constant polynomial:</strong> the only term is the constant {formatNumber(poly[0])}.
                  It has degree 0, and its leading coefficient is the constant itself.
                </p>
              ) : (
                <p className="sd-small-note">
                  Terms are written from the highest power down to the constant term. A zero coefficient is not
                  a term, so {evaluation.valid ? "the count includes only terms with nonzero coefficients." : ""}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
