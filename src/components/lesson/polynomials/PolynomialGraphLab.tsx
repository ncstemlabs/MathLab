"use client";

import { useState } from "react";
import { PolynomialPlot } from "@/components/graph/PolynomialCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  analyzePolynomial,
  factorPolynomial,
  formatApprox,
  formatNumber,
  formatPolynomialLatex,
  parsePolynomial,
  type PolynomialAnalysis,
  type RealRoot,
  type TurningPoint,
} from "@/lib/polynomials";
import {
  chooseNewExponent,
  evaluateTermDrafts,
  makeTermDraft,
  polyToTermDrafts,
  type TermDraft,
} from "./termUtils";

const GRAPH_MAX_DEGREE = 6;

const PRESETS: {
  label: string;
  expression: string;
  testId: string;
}[] = [
  { label: "x² − 4", expression: "x^2 - 4", testId: "graph-preset-square" },
  { label: "x³ − 3x", expression: "x^3 - 3x", testId: "graph-preset-cubic" },
  { label: "(x − 2)(x + 1)(x + 3)", expression: "x^3 + 2x^2 - 5x - 6", testId: "graph-preset-factored-cubic" },
  { label: "(x − 1)²(x + 2)", expression: "x^3 - 3x + 2", testId: "graph-preset-repeated" },
  { label: "x⁴ − 5x² + 4", expression: "x^4 - 5x^2 + 4", testId: "graph-preset-quartic" },
  { label: "x² + 1 (no real roots)", expression: "x^2 + 1", testId: "graph-preset-no-roots" },
  { label: "2x − 3 (linear)", expression: "2x - 3", testId: "graph-preset-linear" },
  { label: "x⁴ − 4x² + 1 (irrational roots)", expression: "x^4 - 4x^2 + 1", testId: "graph-preset-irrational" },
];

function EndArrow({ direction }: { direction: "up" | "down" | "flat" }) {
  if (direction === "flat") return <span className="pl-end-arrow is-flat">→</span>;
  return <span className={`pl-end-arrow is-${direction}`}>{direction === "up" ? "↗" : "↘"}</span>;
}

function RootRow({ root }: { root: RealRoot }) {
  return (
    <li className="pl-root-row" data-testid="graph-root-row">
      <span className="pl-root-value">
        {root.exact && root.exactLatex ? (
          <>
            <Tex>{root.exactLatex}</Tex>
            <span className="pl-exact-tag is-exact">exact</span>
          </>
        ) : (
          <>
            <span className="pl-approx-value">≈ {formatApprox(root.value, 4)}</span>
            <span className="pl-exact-tag is-approx">approximate</span>
          </>
        )}
      </span>
      {root.exact && <span className="pl-root-approx">≈ {formatApprox(root.value, 4)}</span>}
      <span className="pl-root-meta">
        multiplicity {root.multiplicity} · {root.behavior === "touches" ? "touches and turns" : "crosses the x-axis"}
      </span>
    </li>
  );
}

function TurningRow({ point }: { point: TurningPoint }) {
  return (
    <li className="pl-root-row" data-testid="graph-turn-row">
      <span className="pl-root-value">
        {point.exact && point.xLatex && point.yLatex ? (
          <>
            <span className="pl-coord-pair">
              (<Tex>{point.xLatex}</Tex>, <Tex>{point.yLatex}</Tex>)
            </span>
            <span className="pl-exact-tag is-exact">exact</span>
          </>
        ) : (
          <>
            <span className="pl-approx-value">
              (≈ {formatApprox(point.x, 4)}, ≈ {formatApprox(point.y, 4)})
            </span>
            <span className="pl-exact-tag is-approx">approximate</span>
          </>
        )}
      </span>
      <span className="pl-root-meta">local {point.kind}</span>
    </li>
  );
}

function boundsText(analysis: PolynomialAnalysis): string {
  if (analysis.isZero) {
    return "The zero polynomial has undefined degree, so the degree bounds do not apply. Every real number is a zero, and its graph is the line y = 0.";
  }
  if (analysis.isConstant) {
    return "A nonzero constant has degree 0: it has no zeros and no turning points.";
  }
  const { bounds } = analysis;
  return `A nonzero polynomial of degree ${analysis.degree} has at most ${bounds.maxRealZeros} real zeros (counted with multiplicity) and at most ${bounds.maxTurningPoints} turning points. This graph has ${bounds.distinctRealZeros} distinct real zero${bounds.distinctRealZeros === 1 ? "" : "s"} (${bounds.realZerosWithMultiplicity} counted with multiplicity) and ${bounds.actualTurningPoints} turning point${bounds.actualTurningPoints === 1 ? "" : "s"}.`;
}

export function PolynomialGraphLab() {
  const [rows, setRows] = useState<TermDraft[]>(() => {
    const parsed = parsePolynomial("x^2 - 4");
    return polyToTermDrafts(parsed.ok ? parsed.poly : [0]);
  });
  const [formView, setFormView] = useState<"expanded" | "factored">("expanded");

  const evaluation = evaluateTermDrafts(rows, GRAPH_MAX_DEGREE);
  const valid = evaluation.valid;
  const poly = evaluation.poly;
  const analysis = valid ? analyzePolynomial(poly) : null;
  const factored = valid ? factorPolynomial(poly) : null;

  const loadPreset = (expression: string) => {
    const parsed = parsePolynomial(expression, { maxDegree: GRAPH_MAX_DEGREE });
    if (parsed.ok) setRows(polyToTermDrafts(parsed.poly));
  };

  const updateRow = (id: number, key: "coefficient" | "exponent", value: string) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  };

  const removeRow = (id: number) => {
    setRows((current) => current.filter((row) => row.id !== id));
  };

  const addRow = () => {
    const exponent = chooseNewExponent(rows, GRAPH_MAX_DEGREE);
    setRows((current) => [...current, makeTermDraft("1", String(exponent))]);
  };

  return (
    <div className="pl-lab-card" data-testid="graph-explorer">
      <p className="prose pl-lab-lead">
        <RichText text="Change the coefficients, exponents, and number of terms to see how each part of a polynomial shapes its graph. The graph, intercepts, turning points, and end behavior are recalculated from your expression. Exact values come from factoring or quadratic formulas; when a zero or turning point cannot be written simply, the laboratory marks it as an approximation." />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Presets:</span>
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

      <div className="pl-graph-grid">
        <div className="pl-graph-controls">
          <div className="pl-mode-row">
            <div className="pl-segmented" role="group" aria-label="Display form">
              <button
                type="button"
                className={`pl-segment${formView === "expanded" ? " is-active" : ""}`}
                aria-pressed={formView === "expanded"}
                onClick={() => setFormView("expanded")}
                data-testid="graph-form-expanded"
              >
                Expanded form
              </button>
              <button
                type="button"
                className={`pl-segment${formView === "factored" ? " is-active" : ""}`}
                aria-pressed={formView === "factored"}
                onClick={() => setFormView("factored")}
                data-testid="graph-form-factored"
              >
                Factored form
              </button>
            </div>
            <button
              type="button"
              className="button button-ghost pl-small-button"
              onClick={() => loadPreset("x^2 - 4")}
              data-testid="graph-reset"
            >
              Reset example
            </button>
          </div>

          <div className="pl-graph-expression-card" aria-live="polite">
            {!valid ? (
              <div className="cp-error-panel" role="alert" data-testid="graph-error">
                <p className="cp-error-title">Fix the invalid terms to update the graph</p>
                <ul className="cp-error-list">
                  {evaluation.errors.map((message) => (
                    <li key={message}>{message}</li>
                  ))}
                </ul>
                <p className="sd-small-note">
                  Polynomials use whole-number exponents only. Negative or fractional exponents are rejected.
                </p>
              </div>
            ) : formView === "expanded" ? (
              <>
                <span className="pl-eyebrow">Expanded form</span>
                <div className="pl-expression-main pl-expression-compact" data-testid="graph-expression">
                  <Tex display>{String.raw`f(x) = ${formatPolynomialLatex(poly)}`}</Tex>
                </div>
                <p className="sd-small-note">
                  Standard form lists the terms from highest power to constant term. Toggle to factored form to see
                  the same polynomial written as a product.
                </p>
              </>
            ) : (
              <>
                <span className="pl-eyebrow">Factored form</span>
                <div className="pl-expression-main pl-expression-compact" data-testid="graph-factored-expression">
                  <Tex display>{String.raw`f(x) = ${factored ? factored.factoredLatex : "0"}`}</Tex>
                </div>
                {factored && (
                  <>
                    <div className="pl-chip-row">
                      <span className="pl-fact-chip">{factored.pattern}</span>
                      <span className={`pl-fact-chip${factored.completeOverRationals ? "" : " is-warn"}`}>
                        {factored.status === "zero" || factored.status === "constant"
                          ? "No variable factors"
                          : factored.completeOverRationals
                            ? "Complete factorization"
                            : "Partial only"}
                      </span>
                    </div>
                    <p className="sd-small-note">{factored.scopeNote}</p>
                  </>
                )}
              </>
            )}
          </div>

          <div className="pl-builder-terms">
            <div className="pl-term-head">
              <span className="sd-field-label">Term</span>
              <span className="sd-field-label">Coefficient</span>
              <span className="sd-field-label">Exponent</span>
              <span className="sr-only">Remove</span>
            </div>
            {rows.length === 0 ? (
              <p className="sd-empty">No terms. Add a term to define a polynomial; an empty sum represents 0.</p>
            ) : (
              <div className="pl-term-rows">
                {rows.map((row, index) => {
                  const error = evaluation.rowErrors[row.id];
                  return (
                    <div key={row.id} className={`pl-term-row${error ? " has-error" : ""}`}>
                      <span className="pl-term-index" aria-hidden="true">Term {index + 1}</span>
                      <input
                        className="sd-input pl-term-input"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        spellCheck={false}
                        value={row.coefficient}
                        aria-label={`Coefficient for term ${index + 1}`}
                        aria-invalid={Boolean(error)}
                        onChange={(event) => updateRow(row.id, "coefficient", event.target.value)}
                        data-testid={`graph-coeff-${index}`}
                      />
                      <div className="pl-exponent-wrap">
                        <span className="pl-x-symbol" aria-hidden="true">x</span>
                        <span className="pl-exponent-caret" aria-hidden="true">^</span>
                        <input
                          className="sd-input pl-term-input pl-exponent-input"
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          spellCheck={false}
                          value={row.exponent}
                          aria-label={`Exponent for term ${index + 1}`}
                          aria-invalid={Boolean(error)}
                          onChange={(event) => updateRow(row.id, "exponent", event.target.value)}
                          data-testid={`graph-exp-${index}`}
                        />
                      </div>
                      <button
                        type="button"
                        className="pl-remove-btn"
                        onClick={() => removeRow(row.id)}
                        aria-label={`Remove term ${index + 1}`}
                        data-testid={`graph-remove-${index}`}
                      >
                        ×
                      </button>
                      {error && (
                        <p className="cp-field-error pl-term-error" role="alert">
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            <div className="pl-term-actions">
              <button
                type="button"
                className="button button-soft"
                onClick={addRow}
                disabled={rows.length > GRAPH_MAX_DEGREE}
                data-testid="graph-add-term"
              >
                + Add term
              </button>
              <span className="sd-small-note">
                Degree 0 to {GRAPH_MAX_DEGREE}. Like powers are combined automatically.
              </span>
            </div>
          </div>
        </div>

        <div className="pl-graph-right">
          {!valid || !analysis ? (
            <div className="cp-error-panel" role="alert">
              <p className="cp-error-title">Graph paused</p>
              <p className="cp-error-text">
                The graph updates as soon as every coefficient and exponent is valid.
              </p>
            </div>
          ) : (
            <>
              <PolynomialPlot
                coeffs={poly}
                testId="graph-plot"
                height={370}
                ariaLabel={`Graph of f of x equals ${formatPolynomialLatex(poly)}. ${analysis.endBehavior.description}`}
              />
              <div className="pl-plot-legend" aria-hidden="true">
                <span><i className="pl-legend-curve" /> Curve</span>
                <span><i className="pl-legend-root" /> x-intercept</span>
                <span><i className="pl-legend-turn" /> Turning point</span>
                <span><i className="pl-legend-yint" /> y-intercept</span>
              </div>

              <div className="pl-graph-stats">
                <div className="pl-stat-card">
                  <span className="pl-stat-label">Degree</span>
                  <strong className="pl-stat-value" data-testid="graph-degree">
                    {analysis.degree < 0 ? "Undefined" : analysis.degree}
                  </strong>
                  <span className="pl-stat-sub">
                    {analysis.isZero
                      ? "Zero polynomial · degree undefined"
                      : analysis.isConstant
                        ? "Constant polynomial"
                        : `Leading coefficient ${formatNumber(analysis.leading)}`}
                  </span>
                </div>
                <div className="pl-stat-card">
                  <span className="pl-stat-label">y-intercept</span>
                  <strong className="pl-stat-value" data-testid="graph-y-intercept">
                    ({formatNumber(0)}, {formatNumber(analysis.yIntercept)})
                  </strong>
                  <span className="pl-stat-sub">Evaluate f(0) = constant term.</span>
                </div>
                <div className="pl-stat-card">
                  <span className="pl-stat-label">End behavior</span>
                  <strong className="pl-stat-value pl-stat-value-sm" data-testid="graph-end-behavior">
                    {analysis.endBehavior.left === "flat" && analysis.endBehavior.right === "flat"
                      ? "Horizontal line"
                      : `Left ${analysis.endBehavior.left === "up" ? "rises" : "falls"} · Right ${analysis.endBehavior.right === "up" ? "rises" : "falls"}`}
                  </strong>
                  <span className="pl-stat-sub">{analysis.endBehavior.description}</span>
                </div>
                <div className="pl-stat-card">
                  <span className="pl-stat-label">Turning points</span>
                  <strong className="pl-stat-value" data-testid="graph-turn-count">
                    {analysis.bounds.actualTurningPoints}
                  </strong>
                  <span className="pl-stat-sub">
                    {analysis.isZero || analysis.isConstant
                      ? "None"
                      : `At most ${analysis.bounds.maxTurningPoints} for degree ${analysis.degree}`}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {valid && analysis && (
        <div className="pl-analysis-grid">
          <div className="info-card pl-analysis-card">
            <div className="pl-analysis-head">
              <h3 className="panel-title">End behavior</h3>
              <div className="pl-end-badges">
                <span className="pl-end-badge">
                  <EndArrow direction={analysis.endBehavior.left} /> as x → −∞
                </span>
                <span className="pl-end-badge">
                  as x → +∞ <EndArrow direction={analysis.endBehavior.right} />
                </span>
              </div>
            </div>
            <p className="prose">{analysis.endBehavior.description}</p>
            {analysis.isZero ? (
              <p className="sd-small-note">
                The zero polynomial is the horizontal line y = 0. Its degree and leading coefficient are undefined.
              </p>
            ) : analysis.isConstant ? (
              <p className="sd-small-note">
                A constant polynomial has degree 0. Both ends stay at the same height y = {formatNumber(analysis.yIntercept)}.
              </p>
            ) : (
              <p className="sd-small-note">
                End behavior depends on two features only: whether the degree is even or odd, and whether the leading
                coefficient is positive or negative.
              </p>
            )}
          </div>

          <div className="info-card pl-analysis-card">
            <h3 className="panel-title">Zeros and x-intercepts</h3>
            {analysis.isZero ? (
              <p className="prose">Every real number is a zero of the zero polynomial, so there is no finite list of x-intercepts.</p>
            ) : analysis.roots.length === 0 ? (
              <p className="prose" data-testid="graph-no-roots">
                {analysis.isConstant
                  ? "A nonzero constant polynomial never equals zero, so its graph has no x-intercepts."
                  : "This polynomial has no real zeros, so its graph never crosses or touches the x-axis."}
              </p>
            ) : (
              <ul className="pl-root-list" data-testid="graph-roots">
                {analysis.roots.map((root) => (
                  <RootRow key={`${root.value}-${root.multiplicity}`} root={root} />
                ))}
              </ul>
            )}
            <p className="sd-small-note">
              Exact values are integers, fractions, or simplified radicals. Values marked approximate are numerical
              estimates.
            </p>
          </div>

          <div className="info-card pl-analysis-card">
            <h3 className="panel-title">Turning points</h3>
            {analysis.turningPoints.length === 0 ? (
              <p className="prose" data-testid="graph-no-turning">
                {analysis.isZero || analysis.isConstant
                  ? "A horizontal line has no turning points."
                  : "This graph has no turning points. Its derivative does not change sign anywhere."}
              </p>
            ) : (
              <ul className="pl-root-list" data-testid="graph-turning-points">
                {analysis.turningPoints.map((point) => (
                  <TurningRow key={point.x} point={point} />
                ))}
              </ul>
            )}
            <p className="sd-small-note">
              A turning point is a local maximum or minimum. These coordinates are calculated from the derivative of
              your polynomial.
            </p>
          </div>

          <div className="info-card pl-analysis-card">
            <h3 className="panel-title">Degree bounds and multiplicity</h3>
            <p className="prose" data-testid="graph-bounds">{boundsText(analysis)}</p>
            {!analysis.isZero && !analysis.isConstant && (
              <ul className="pl-bounds-list">
                <li>A zero with odd multiplicity crosses the x-axis; with even multiplicity it touches and turns around.</li>
                <li>The maximum number of turning points is n − 1, where n is the degree.</li>
                <li>A degree-n polynomial does not always have n real zeros: it can have fewer, or none.</li>
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
