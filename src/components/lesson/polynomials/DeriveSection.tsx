"use client";

import { useState } from "react";
import { PolynomialPlot } from "@/components/graph/PolynomialCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { SectionHeader } from "@/components/lesson/stats/ui";
import {
  addPoly,
  analyzePolynomial,
  buildAdditionSteps,
  dividePolynomials,
  evaluatePoly,
  factorPolynomial,
  formatApprox,
  formatNumber,
  formatPolynomialLatex,
  multiplyPoly,
  parsePolynomial,
  subtractPoly,
  syntheticDivide,
  type Poly,
} from "@/lib/polynomials";

function DeriveCard({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="sd-derive-card pl-derive-card" data-testid={`derive-${number}`}>
      <div className="pl-derive-head">
        <span className="pl-derive-num" aria-hidden="true">{number}</span>
        <div>
          <p className="sd-qc-label">Interactive derivation {number}</p>
          <h3 className="panel-title">{title}</h3>
        </div>
      </div>
      {children}
    </article>
  );
}

function parseExpr(expr: string): Poly {
  const parsed = parsePolynomial(expr);
  return parsed.ok ? parsed.poly : [0];
}

function termPoly(coefficient: number, exponent: number): Poly {
  const poly: Poly = Array.from({ length: exponent + 1 }, () => 0);
  poly[exponent] = coefficient;
  return poly;
}

/* --------------------------------------------------------------------------
   1 — Polynomial structure through individual terms
   -------------------------------------------------------------------------- */

const D1_TERMS = [
  { coefficient: 1, exponent: 3 },
  { coefficient: -2, exponent: 2 },
  { coefficient: 4, exponent: 1 },
  { coefficient: -5, exponent: 0 },
];
const D1_POLY: Poly = [-5, 4, -2, 1];

function DerivationStructure() {
  const [xValue, setXValue] = useState(2);
  const values = D1_TERMS.map((term) => term.coefficient * xValue ** term.exponent);
  const total = values.reduce((sum, value) => sum + value, 0);
  const engineTotal = evaluatePoly(D1_POLY, xValue);

  return (
    <DeriveCard number={1} title="A polynomial is a sum of separate terms">
      <p className="prose">
        <RichText text={String.raw`Look at $P(x) = x^3 - 2x^2 + 4x - 5$. Each term is a coefficient times a power of $x$: $1 \cdot x^3$, $-2 \cdot x^2$, $4 \cdot x^1$, and $-5 \cdot x^0$. To evaluate the polynomial at a number, evaluate each term separately and add the results. Move the slider to change $x$ and watch each term contribute.`} />
      </p>

      <div className="pl-derive-controls">
        <label className="pl-slider-field" htmlFor="pl-derive1-x">
          <span className="sd-field-label">Value of x</span>
          <input
            id="pl-derive1-x"
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={xValue}
            onChange={(event) => setXValue(Number(event.target.value))}
            className="pl-slider"
            data-testid="derive1-x"
          />
          <output className="pl-slider-value" htmlFor="pl-derive1-x" data-testid="derive1-x-value">
            x = {formatNumber(xValue)}
          </output>
        </label>
        <div className="pl-chip-row">
          {[-2, -1, 0, 1, 2, 3].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`sd-chip${xValue === preset ? " is-active" : ""}`}
              onClick={() => setXValue(preset)}
              data-testid={`derive1-x-${preset}`}
            >
              x = {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="pl-term-breakdown" aria-live="polite">
        <div className="pl-breakdown-head">
          <span>Term</span>
          <span>Coefficient × x^exponent</span>
          <span>Value at x = {formatNumber(xValue)}</span>
        </div>
        {D1_TERMS.map((term, index) => (
          <div key={term.exponent} className="pl-breakdown-row">
            <span className="pl-breakdown-term">
              <Tex>
                {`${term.coefficient === 1 ? "" : term.coefficient === -1 ? "-" : formatNumber(term.coefficient)}x^{${term.exponent}}`}
              </Tex>
            </span>
            <span className="pl-breakdown-calc">
              <Tex>
                {`(${formatNumber(term.coefficient)}) \\cdot (${formatNumber(xValue)})^{${term.exponent}} = ${formatNumber(term.coefficient * xValue ** term.exponent)}`}
              </Tex>
            </span>
            <span className="pl-breakdown-value" data-testid={`derive1-term-value-${index}`}>
              {formatNumber(values[index])}
            </span>
          </div>
        ))}
        <div className="pl-breakdown-total">
          <span>Sum of all terms</span>
          <span className="pl-breakdown-sum">
            <Tex>{`P(${formatNumber(xValue)}) = ${formatNumber(engineTotal)}`}</Tex>
          </span>
        </div>
      </div>
      <p className="sd-small-note">
        The sum of the individual term values is {formatNumber(total)}, which equals P({formatNumber(xValue)}) =
        {" "}{formatNumber(engineTotal)}. Each term is a single object; the polynomial is their sum. For x = 0, every
        x-power term vanishes and only the constant term −5 remains.
      </p>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   2 — Deriving addition and subtraction from like terms
   -------------------------------------------------------------------------- */

const D2_A: Poly = [-2, 5, 3];
const D2_B: Poly = [6, -7, 4];

function DerivationAddition() {
  const [operation, setOperation] = useState<"add" | "subtract">("add");
  const result = operation === "add" ? addPoly(D2_A, D2_B) : subtractPoly(D2_A, D2_B);
  const steps = buildAdditionSteps(D2_A, D2_B, operation);
  const effectiveB = D2_B.map((value) => (operation === "subtract" ? -value : value));
  const columns = [2, 1, 0];

  return (
    <DeriveCard number={2} title="Addition and subtraction come from combining like terms">
      <p className="prose">
        <RichText text={String.raw`Start with $A(x) = 3x^2 + 5x - 2$ and $B(x) = 4x^2 - 7x + 6$. Like terms have the same power of $x$, so we group them by power and combine only their coefficients. Subtraction is addition of the opposite: change every sign in $B(x)$ first.`} />
      </p>

      <div className="pl-segmented" role="group" aria-label="Choose addition or subtraction">
        <button
          type="button"
          className={`pl-segment${operation === "add" ? " is-active" : ""}`}
          aria-pressed={operation === "add"}
          onClick={() => setOperation("add")}
          data-testid="derive2-add"
        >
          Add: A + B
        </button>
        <button
          type="button"
          className={`pl-segment${operation === "subtract" ? " is-active" : ""}`}
          aria-pressed={operation === "subtract"}
          onClick={() => setOperation("subtract")}
          data-testid="derive2-subtract"
        >
          Subtract: A − B
        </button>
      </div>

      <div className="table-scroll">
        <table className="sd-table pl-combine-table">
          <caption className="sr-only">Coefficients grouped by power of x</caption>
          <thead>
            <tr>
              <th scope="col">Step</th>
              {columns.map((power) => (
                <th key={power} scope="col">{power === 0 ? "constant (x⁰)" : `x^${power} term`}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="sd-table-key">From A(x)</td>
              {columns.map((power) => <td key={power}>{formatNumber(D2_A[power] ?? 0)}</td>)}
            </tr>
            <tr>
              <td className="sd-table-key">{operation === "add" ? "From B(x)" : "From −B(x) after sign change"}</td>
              {columns.map((power) => (
                <td key={power} className={operation === "subtract" ? "pl-sign-changed" : undefined}>
                  {formatNumber(effectiveB[power] ?? 0)}
                </td>
              ))}
            </tr>
            <tr className="pl-combine-total">
              <td className="sd-table-key">Add coefficients</td>
              {columns.map((power) => (
                <td key={power}>{formatNumber((D2_A[power] ?? 0) + (effectiveB[power] ?? 0))}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="pl-live-panel" aria-live="polite">
        <div className="pl-live-math">
          <Tex display>
            {`(${formatPolynomialLatex(D2_A)}) ${operation === "add" ? "+" : "-"} (${formatPolynomialLatex(D2_B)}) = ${formatPolynomialLatex(result)}`}
          </Tex>
        </div>
        <div className="pl-chip-row">
          <span className="pl-fact-chip">Coefficients add column by column</span>
          <span className="pl-fact-chip">Exponents do not change</span>
        </div>
      </div>

      <ol className="pl-step-explain">
        {steps.map((step, index) => (
          <li key={index}>
            <p className="pl-step-title">{step.title}</p>
            <p className="sd-small-note">{step.detail}</p>
            <div className="pl-step-math"><Tex>{step.latex}</Tex></div>
          </li>
        ))}
      </ol>
      <p className="sd-small-note">
        Notice that each column combines coefficients of the same power only. A common error is to subtract only the
        first term of B(x). In subtraction, every coefficient of B(x) changes sign before the columns are added.
      </p>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   3 — Deriving multiplication using the distributive property
   -------------------------------------------------------------------------- */

const D3_PRESETS = [
  { label: "(x + 3)(x + 5)", a: "x + 3", b: "x + 5", testId: "derive3-preset-0" },
  { label: "(x − 4)(x + 2)", a: "x - 4", b: "x + 2", testId: "derive3-preset-1" },
  { label: "(2x + 3)(x − 6)", a: "2x + 3", b: "x - 6", testId: "derive3-preset-2" },
];

function polyTerms(poly: Poly): { coefficient: number; exponent: number }[] {
  const terms: { coefficient: number; exponent: number }[] = [];
  for (let exponent = poly.length - 1; exponent >= 0; exponent -= 1) {
    if (Math.abs(poly[exponent]) > 1e-11) terms.push({ coefficient: poly[exponent], exponent });
  }
  return terms;
}

function DerivationMultiplication() {
  const [presetIndex, setPresetIndex] = useState(0);
  const preset = D3_PRESETS[presetIndex];
  const a = parseExpr(preset.a);
  const b = parseExpr(preset.b);
  const aTerms = polyTerms(a);
  const bTerms = polyTerms(b);
  const product = multiplyPoly(a, b);
  const partialProducts: Poly[] = [];
  for (const term of aTerms) {
    partialProducts.push(multiplyPoly(termPoly(term.coefficient, term.exponent), b));
  }
  const sumOfPartials = partialProducts.reduce<Poly>((sum, part) => addPoly(sum, part), [0]);

  return (
    <DeriveCard number={3} title="Multiplication is the distributive property repeated">
      <p className="prose">
        <RichText text={String.raw`The distributive property says $a(b + c) = ab + ac$. To multiply two polynomials, distribute **each term of the first polynomial** to the entire second polynomial. The area model below shows this visually: each cell is the product of one row term and one column term, and the total area is the sum of all cells.`} />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Choose a product:</span>
        {D3_PRESETS.map((item, index) => (
          <button
            key={item.testId}
            type="button"
            className={`sd-chip${presetIndex === index ? " is-active" : ""}`}
            onClick={() => setPresetIndex(index)}
            data-testid={item.testId}
          >
            {item.label}
          </button>
        ))}
      </div>

      <figure className="pl-area-figure">
        <figcaption className="pl-eyebrow">Area model: each cell is one partial product</figcaption>
        <div className="table-scroll">
          <table className="pl-area-table" aria-label={`Area model for ${preset.label}`}>
            <thead>
              <tr>
                <th scope="col" aria-label="Multiplication symbol">×</th>
                {bTerms.map((term, index) => (
                  <th key={index} scope="col">
                    <Tex>{term.coefficient === 1 && term.exponent > 0 ? `x^{${term.exponent}}` : term.exponent === 0 ? formatNumber(term.coefficient) : `${formatNumber(term.coefficient)}x^{${term.exponent}}`}</Tex>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {aTerms.map((rowTerm, rowIndex) => (
                <tr key={rowIndex}>
                  <th scope="row">
                    <Tex>{rowTerm.coefficient === 1 && rowTerm.exponent > 0 ? `x^{${rowTerm.exponent}}` : rowTerm.exponent === 0 ? formatNumber(rowTerm.coefficient) : `${formatNumber(rowTerm.coefficient)}x^{${rowTerm.exponent}}`}</Tex>
                  </th>
                  {bTerms.map((colTerm, colIndex) => (
                    <td key={colIndex}>
                      <Tex>{formatPolynomialLatex(multiplyPoly(termPoly(rowTerm.coefficient, rowTerm.exponent), termPoly(colTerm.coefficient, colTerm.exponent)))}</Tex>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sd-small-note">
          There are {aTerms.length} × {bTerms.length} = {aTerms.length * bTerms.length} cells, so the expansion has
          that many partial products before like terms are combined.
        </p>
      </figure>

      <div className="pl-distribute-rows" aria-live="polite">
        {aTerms.map((term, index) => (
          <div key={index} className="pl-distribute-row">
            <span className="pl-distribute-term">
              <Tex>{term.exponent === 0 ? formatNumber(term.coefficient) : term.coefficient === 1 ? `x^{${term.exponent}}` : term.coefficient === -1 ? `-x^{${term.exponent}}` : `${formatNumber(term.coefficient)}x^{${term.exponent}}`}</Tex>{" "}
              × ({formatPolynomialLatex(b)})
            </span>
            <span className="pl-distribute-arrow" aria-hidden="true">=</span>
            <span className="pl-distribute-value">
              <Tex>{formatPolynomialLatex(partialProducts[index])}</Tex>
            </span>
          </div>
        ))}
        <div className="pl-distribute-row pl-distribute-final">
          <span className="pl-distribute-term">Sum of all partial products</span>
          <span className="pl-distribute-arrow" aria-hidden="true">=</span>
          <span className="pl-distribute-value">
            <Tex>{formatPolynomialLatex(sumOfPartials)}</Tex>
          </span>
        </div>
      </div>

      <div className="pl-live-panel">
        <div className="pl-live-math" data-testid="derive3-result">
          <Tex display>{`(${formatPolynomialLatex(a)})(${formatPolynomialLatex(b)}) = ${formatPolynomialLatex(product)}`}</Tex>
        </div>
        <p className="sd-small-note">
          Adding the partial products gives the same result as multiplying term by term:{" "}
          {formatPolynomialLatex(sumOfPartials)} = {formatPolynomialLatex(product)}. FOIL is just this same
          distributive process for two binomials, with names for the four cells.
        </p>
      </div>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   4 — Deriving special product identities through expansion
   -------------------------------------------------------------------------- */

type SpecialPattern = "sum" | "difference" | "squares";

function DerivationSpecialProducts() {
  const [pattern, setPattern] = useState<SpecialPattern>("sum");
  const [aValue, setAValue] = useState(3);
  const [bValue, setBValue] = useState(4);

  const aPoly: Poly = [0, 2];
  const bPoly: Poly = [3];
  const aPlusB = addPoly(aPoly, bPoly);
  const aMinusB = subtractPoly(aPoly, bPoly);
  const variableSquareSum = multiplyPoly(aPlusB, aPlusB);
  const variableSquareDiff = multiplyPoly(aMinusB, aMinusB);
  const variableDiffSquares = multiplyPoly(aMinusB, aPlusB);

  let lhs = 0;
  let rhs = 0;
  let wrong = 0;
  let wrongLabel = "";
  let symbolicLine = "";
  let variableLine = "";
  let variableResult = variableSquareSum;

  if (pattern === "sum") {
    lhs = (aValue + bValue) ** 2;
    rhs = aValue ** 2 + 2 * aValue * bValue + bValue ** 2;
    wrong = aValue ** 2 + bValue ** 2;
    wrongLabel = "a² + b² (missing the middle term)";
    symbolicLine = String.raw`(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2`;
    variableLine = String.raw`(2x + 3)^2 = (2x)^2 + 2(2x)(3) + 3^2 = 4x^2 + 12x + 9`;
    variableResult = variableSquareSum;
  } else if (pattern === "difference") {
    lhs = (aValue - bValue) ** 2;
    rhs = aValue ** 2 - 2 * aValue * bValue + bValue ** 2;
    wrong = aValue ** 2 - bValue ** 2;
    wrongLabel = "a² − b² (missing the middle terms and the +b²)";
    symbolicLine = String.raw`(a - b)^2 = (a - b)(a - b) = a^2 - ab - ab + b^2 = a^2 - 2ab + b^2`;
    variableLine = String.raw`(2x - 3)^2 = (2x)^2 - 2(2x)(3) + 3^2 = 4x^2 - 12x + 9`;
    variableResult = variableSquareDiff;
  } else {
    lhs = (aValue - bValue) * (aValue + bValue);
    rhs = aValue ** 2 - bValue ** 2;
    wrong = aValue ** 2 + bValue ** 2;
    wrongLabel = "a² + b² (middle terms cancel, but the last term is negative)";
    symbolicLine = String.raw`(a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2`;
    variableLine = String.raw`(2x - 3)(2x + 3) = (2x)^2 - 3^2 = 4x^2 - 9`;
    variableResult = variableDiffSquares;
  }

  return (
    <DeriveCard number={4} title="Special products come from expanding carefully">
      <p className="prose">
        <RichText text={String.raw`Each special product is just the distributive property applied to a binomial multiplied by itself or by its conjugate. Choose a pattern and change $a$ and $b$ to check the identity with numbers, then compare it with the expansion in $x$.`} />
      </p>

      <div className="pl-segmented" role="group" aria-label="Choose a special product identity">
        <button
          type="button"
          className={`pl-segment${pattern === "sum" ? " is-active" : ""}`}
          aria-pressed={pattern === "sum"}
          onClick={() => setPattern("sum")}
          data-testid="derive4-sum"
        >
          (a + b)²
        </button>
        <button
          type="button"
          className={`pl-segment${pattern === "difference" ? " is-active" : ""}`}
          aria-pressed={pattern === "difference"}
          onClick={() => setPattern("difference")}
          data-testid="derive4-difference"
        >
          (a − b)²
        </button>
        <button
          type="button"
          className={`pl-segment${pattern === "squares" ? " is-active" : ""}`}
          aria-pressed={pattern === "squares"}
          onClick={() => setPattern("squares")}
          data-testid="derive4-squares"
        >
          (a − b)(a + b)
        </button>
      </div>

      <div className="pl-step-math pl-symbolic-line">
        <Tex display>{symbolicLine}</Tex>
      </div>

      <div className="pl-derive-controls pl-two-sliders">
        <label className="pl-slider-field" htmlFor="pl-derive4-a">
          <span className="sd-field-label">a = {aValue}</span>
          <input
            id="pl-derive4-a"
            type="range"
            min={1}
            max={8}
            step={1}
            value={aValue}
            onChange={(event) => setAValue(Number(event.target.value))}
            className="pl-slider"
            data-testid="derive4-a"
          />
        </label>
        <label className="pl-slider-field" htmlFor="pl-derive4-b">
          <span className="sd-field-label">b = {bValue}</span>
          <input
            id="pl-derive4-b"
            type="range"
            min={1}
            max={8}
            step={1}
            value={bValue}
            onChange={(event) => setBValue(Number(event.target.value))}
            className="pl-slider"
            data-testid="derive4-b"
          />
        </label>
      </div>

      <div className="pl-numeric-check" aria-live="polite">
        <div className="pl-numeric-row">
          <span className="pl-numeric-label">With a = {aValue}, b = {bValue}</span>
          <span className="pl-numeric-value">
            <Tex>{`\\text{Left side} = ${lhs}`}</Tex>
          </span>
          <span className="pl-numeric-value">
            <Tex>{`\\text{Right side} = ${rhs}`}</Tex>
          </span>
          <span className="pl-exact-tag is-exact">{lhs === rhs ? "Match" : "Check"}</span>
        </div>
        {pattern !== "squares" && (
          <div className="pl-numeric-row pl-numeric-wrong">
            <span className="pl-numeric-label">Common error: {wrongLabel}</span>
            <span className="pl-numeric-value">{wrong}</span>
            <span className="pl-numeric-value">differs by {Math.abs(lhs - wrong)}</span>
          </div>
        )}
        {pattern === "squares" && (
          <div className="pl-numeric-row pl-numeric-wrong">
            <span className="pl-numeric-label">Middle terms: ab and −ab</span>
            <span className="pl-numeric-value">+{aValue * bValue}</span>
            <span className="pl-numeric-value">−{aValue * bValue} → sum 0</span>
          </div>
        )}
      </div>

      <div className="pl-live-panel">
        <span className="pl-eyebrow">The same identity with 2x and 3</span>
        <div className="pl-step-math">
          <Tex display>{variableLine}</Tex>
        </div>
        <p className="sd-small-note">
          Computed result: <Tex>{formatPolynomialLatex(variableResult)}</Tex>. The coefficients come from squaring
          or multiplying the terms, not from treating the parentheses as decoration.
        </p>
      </div>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   5 — Polynomial division: dividend = divisor × quotient + remainder
   -------------------------------------------------------------------------- */

const D5_PRESETS = [
  { label: "Nonzero remainder", dividend: "2x^3 - 3x^2 + 4x - 1", divisor: "x - 2" },
  { label: "Zero remainder", dividend: "x^3 - 3x^2 + 4x - 12", divisor: "x - 3" },
  { label: "Quadratic divisor", dividend: "x^4 - 1", divisor: "x^2 + 1" },
  { label: "Lower-degree dividend", dividend: "x + 1", divisor: "x^2 + 3" },
];

function DerivationDivision() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const preset = D5_PRESETS[presetIndex];
  const dividend = parseExpr(preset.dividend);
  const divisor = parseExpr(preset.divisor);
  const outcome = dividePolynomials(dividend, divisor);

  if (!outcome.ok) return null;
  const division = outcome.result;
  const steps = division.steps;
  const lastIndex = Math.max(0, steps.length - 1);
  const safeStepIndex = Math.min(stepIndex, lastIndex);
  const visibleSteps = steps.slice(0, safeStepIndex + 1);

  const choosePreset = (index: number) => {
    setPresetIndex(index);
    setStepIndex(0);
  };

  return (
    <DeriveCard number={5} title="Long division is repeated subtraction, organized by place value">
      <p className="prose">
        <RichText text={String.raw`Whole-number division works because $17 = 5 \cdot 3 + 2$, with remainder $2 < 5$. Polynomial long division follows the same accounting rule, but the “place values” are powers of $x$. At each step, divide the leading terms, multiply, and subtract until the remainder has lower degree than the divisor. Step through the calculation below.`} />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Example:</span>
        {D5_PRESETS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`sd-chip${presetIndex === index ? " is-active" : ""}`}
            onClick={() => choosePreset(index)}
            data-testid={`derive5-preset-${index}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="pl-live-panel">
        <div className="pl-live-math">
          <Tex display>{`\\frac{${division.dividendLatex}}{${division.divisorLatex}}`}</Tex>
        </div>
        <p className="sd-small-note">
          Dividend: <Tex>{division.dividendLatex}</Tex> · Divisor: <Tex>{division.divisorLatex}</Tex>
        </p>
      </div>

      {steps.length === 0 ? (
        <p className="sd-inline-note" data-testid="derive5-empty">
          The dividend has lower degree than the divisor, so the quotient is 0 and the remainder is the whole
          dividend: <Tex>{`0 \\cdot (${division.divisorLatex}) + (${division.remainderLatex}) = ${division.dividendLatex}`}</Tex>.
        </p>
      ) : (
        <>
          <div className="pl-step-controls">
            <button
              type="button"
              className="button button-ghost pl-small-button"
              onClick={() => setStepIndex((current) => Math.max(0, current - 1))}
              disabled={safeStepIndex <= 0}
              data-testid="derive5-prev"
            >
              ← Previous step
            </button>
            <span className="pl-step-counter" data-testid="derive5-step-counter">
              Step {safeStepIndex + 1} of {steps.length}
            </span>
            <button
              type="button"
              className="button button-soft pl-small-button"
              onClick={() => setStepIndex((current) => Math.min(lastIndex, current + 1))}
              disabled={safeStepIndex >= lastIndex}
              data-testid="derive5-next"
            >
              Next step →
            </button>
            <button
              type="button"
              className="button button-ghost pl-small-button"
              onClick={() => setStepIndex(lastIndex)}
              disabled={safeStepIndex >= lastIndex}
              data-testid="derive5-all"
            >
              Show all steps
            </button>
          </div>

          <ol className="pl-math-steps" data-testid="derive5-steps">
            {visibleSteps.map((step) => (
              <li key={step.index} className="pl-math-step">
                <span className="pl-step-num" aria-hidden="true">{step.index}</span>
                <div className="pl-math-step-body">
                  <p className="pl-step-title">Divide the leading terms → quotient term <Tex>{step.quotientTermLatex}</Tex></p>
                  <div className="pl-step-math">
                    <Tex display>{`\\text{Multiply: } ${division.divisorLatex} \\cdot (${step.quotientTermLatex}) = ${step.productLatex}`}</Tex>
                  </div>
                  <div className="pl-step-math">
                    <Tex display>{`\\text{Subtract: } ${step.remainderBeforeLatex} - (${step.productLatex}) = ${step.remainderAfterLatex}`}</Tex>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      <div className="pl-identity-preview" data-testid="derive5-identity">
        <span className="pl-eyebrow">The division identity holds for every step</span>
        <div className="pl-step-math">
          <Tex display>{division.identityLatex}</Tex>
        </div>
        <div className="pl-chip-row">
          <span className="pl-fact-chip">Quotient: <Tex>{division.quotientLatex}</Tex></span>
          <span className="pl-fact-chip">Remainder: <Tex>{division.remainderLatex}</Tex></span>
          <span className="pl-status-badge is-ok">{division.identityOk ? "Identity verified" : "Check identity"}</span>
        </div>
        <p className="sd-small-note">
          Why must the remainder have lower degree than the divisor? If it did not, its leading term could be divided
          by the divisor&apos;s leading term again, producing another quotient term. “Lower degree” is the signal that
          no more quotient terms can be produced.
        </p>
      </div>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   6 — Factoring as reversing multiplication
   -------------------------------------------------------------------------- */

const D6_PRESETS = [
  { label: "x² + 5x + 6", expression: "x^2 + 5x + 6" },
  { label: "2x² + 7x + 6", expression: "2x^2 + 7x + 6" },
  { label: "4x² − 25", expression: "4x^2 - 25" },
  { label: "x³ + 3x² + 2x + 6", expression: "x^3 + 3x^2 + 2x + 6" },
];

function DerivationFactoring() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const preset = D6_PRESETS[presetIndex];
  const poly = parseExpr(preset.expression);
  const result = factorPolynomial(poly);
  const steps = result.steps;
  const lastIndex = Math.max(0, steps.length - 1);
  const safeStep = Math.min(stepIndex, lastIndex);
  const currentStep = steps[safeStep];
  const finished = safeStep >= lastIndex;

  const choosePreset = (index: number) => {
    setPresetIndex(index);
    setStepIndex(0);
  };

  return (
    <DeriveCard number={6} title="Factoring is multiplication running backward">
      <p className="prose">
        <RichText text={String.raw`Multiplying factors always moves forward to an expanded sum. Factoring starts at the sum and asks which factors multiply to it. Each factoring step is the reverse of a multiplication step. Choose a polynomial and reveal the reverse steps one at a time.`} />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Choose a polynomial:</span>
        {D6_PRESETS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`sd-chip${presetIndex === index ? " is-active" : ""}`}
            onClick={() => choosePreset(index)}
            data-testid={`derive6-preset-${index}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="pl-live-panel">
        <span className="pl-eyebrow">Start with the expanded sum</span>
        <div className="pl-live-math">
          <Tex display>{`P(x) = ${formatPolynomialLatex(result.original)}`}</Tex>
        </div>
      </div>

      <div className="pl-flow-cards" aria-hidden="true">
        <div className="pl-flow-card">
          <span className="pl-flow-label">Forward: multiply</span>
          <Tex>{result.factoredLatex}</Tex>
          <span className="pl-flow-arrow">→</span>
          <Tex>{formatPolynomialLatex(result.original)}</Tex>
        </div>
        <div className="pl-flow-card">
          <span className="pl-flow-label">Backward: factor</span>
          <Tex>{formatPolynomialLatex(result.original)}</Tex>
          <span className="pl-flow-arrow">→</span>
          <Tex>{result.factoredLatex}</Tex>
        </div>
      </div>

      {currentStep && (
        <div className="pl-derive-step-box" aria-live="polite" data-testid="derive6-step">
          <div className="pl-step-head-row">
            <span className="pl-step-counter">Step {safeStep + 1} of {steps.length}</span>
            <span className="pl-fact-chip">{result.pattern}</span>
          </div>
          <p className="pl-step-title">{currentStep.title}</p>
          <p className="sd-small-note">{currentStep.detail}</p>
          {currentStep.latex && (
            <div className="pl-step-math">
              <Tex display>{currentStep.latex}</Tex>
            </div>
          )}
        </div>
      )}

      <div className="pl-step-controls">
        <button
          type="button"
          className="button button-ghost pl-small-button"
          onClick={() => setStepIndex((current) => Math.max(0, current - 1))}
          disabled={safeStep <= 0}
          data-testid="derive6-prev"
        >
          ← Previous
        </button>
        <button
          type="button"
          className="button button-soft pl-small-button"
          onClick={() => setStepIndex((current) => Math.min(lastIndex, current + 1))}
          disabled={finished}
          data-testid="derive6-next"
        >
          Reveal next step →
        </button>
        <button
          type="button"
          className="button button-ghost pl-small-button"
          onClick={() => setStepIndex(lastIndex)}
          disabled={finished}
          data-testid="derive6-all"
        >
          Reveal all
        </button>
      </div>

      {finished && (
        <div className="pl-identity-preview" data-testid="derive6-result">
          <span className="pl-eyebrow">Factored form and check by multiplication</span>
          <div className="pl-step-math">
            <Tex display>{`${result.factoredLatex} = ${formatPolynomialLatex(result.verification.expanded)}`}</Tex>
          </div>
          <div className="pl-chip-row">
            <span className={`pl-status-badge ${result.verification.matches ? "is-ok" : "is-warn"}`}>
              {result.verification.matches ? "Verified: expands to the original" : "Check expansion"}
            </span>
            <span className="pl-fact-chip">{result.scopeNote.split(".")[0]}</span>
          </div>
          <p className="sd-small-note">{result.scopeNote}</p>
        </div>
      )}
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   7 — Deriving the Factor Theorem through polynomial division
   -------------------------------------------------------------------------- */

const D7_POLY: Poly = [-12, 4, -3, 1];
const D7_CANDIDATES = [1, 2, 3, -1];

function DerivationFactorTheorem() {
  const [cValue, setCValue] = useState(3);
  const remainder = evaluatePoly(D7_POLY, cValue);
  const remainderRounded = Math.abs(remainder) < 1e-9 ? 0 : remainder;
  const synthetic = syntheticDivide(D7_POLY, cValue);
  const isFactor = Math.abs(remainderRounded) < 1e-9;

  return (
    <DeriveCard number={7} title="The Factor Theorem comes from substituting into the division identity">
      <p className="prose">
        <RichText text={String.raw`Divide a polynomial $P(x)$ by $x - c$. The division identity says $P(x) = (x - c)Q(x) + R$, where $R$ is a constant because the divisor has degree 1. Now substitute $x = c$: the term $(c - c)Q(c)$ is 0, so $P(c) = R$.`} />
      </p>

      <div className="pl-step-math pl-symbolic-line">
        <Tex display>{String.raw`P(x) = (x - c)Q(x) + R \quad \Longrightarrow \quad P(c) = (c - c)Q(c) + R = R`}</Tex>
      </div>

      <p className="prose">
        <RichText text={String.raw`Therefore $P(c) = 0$ exactly when the remainder $R$ is 0, which happens exactly when $x - c$ divides $P(x)$ evenly. Test the idea on $P(x) = x^3 - 3x^2 + 4x - 12$ by choosing a value of $c$: the synthetic division table, the quotient, and $P(c)$ are all computed live.`} />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Test a candidate c:</span>
        {D7_CANDIDATES.map((candidate) => (
          <button
            key={candidate}
            type="button"
            className={`sd-chip${cValue === candidate ? " is-active" : ""}`}
            onClick={() => setCValue(candidate)}
            data-testid={`derive7-c-${candidate}`}
          >
            c = {candidate}
          </button>
        ))}
      </div>

      <div className="pl-live-panel" aria-live="polite">
        <div className="pl-chip-row">
          <span className="pl-fact-chip">Divisor: <Tex>{`x ${cValue < 0 ? "+" : "-"} ${Math.abs(cValue)}`}</Tex></span>
          <span className="pl-fact-chip">c = {cValue}</span>
          <span className={`pl-status-badge ${isFactor ? "is-ok" : "is-warn"}`} data-testid="derive7-status">
            {isFactor ? "P(c) = 0: factor confirmed" : "P(c) ≠ 0: not a factor"}
          </span>
        </div>
        <div className="table-scroll">
          <table className="sd-table pl-synth-table">
            <caption className="sr-only">Synthetic division of P of x by x minus c for the selected c</caption>
            <thead>
              <tr>
                <th scope="col">Row</th>
                {synthetic.dividendDesc.map((_, index) => {
                  const power = synthetic.dividendDesc.length - 1 - index;
                  return <th key={index} scope="col">{power === 0 ? "constant" : power === 1 ? "x" : `x^${power}`}</th>;
                })}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Dividend coefficients</th>
                {synthetic.dividendDesc.map((value, index) => <td key={index}>{formatNumber(value)}</td>)}
              </tr>
              <tr>
                <th scope="row">Multiply by c = {cValue}</th>
                {synthetic.productRow.map((value, index) => (
                  <td key={index} className="pl-synth-muted">{value === null ? "—" : formatNumber(value)}</td>
                ))}
              </tr>
              <tr className="pl-synth-sum-row">
                <th scope="row">Bring down and add</th>
                {synthetic.sumRow.map((value, index) => (
                  <td key={index} className={index === synthetic.sumRow.length - 1 ? "is-remainder" : undefined}>
                    {formatNumber(value)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="pl-step-math">
          <Tex display>
            {`P(${cValue}) = (${cValue})^3 - 3(${cValue})^2 + 4(${cValue}) - 12 = ${formatNumber(remainderRounded)} = R`}
          </Tex>
        </div>
        <div className="pl-identity-preview">
          <span className="pl-eyebrow">Division identity for this c</span>
          <div className="pl-step-math">
            <Tex display>{synthetic.identityLatex}</Tex>
          </div>
          {isFactor ? (
            <p className="sd-inline-note" data-testid="derive7-conclusion">
              <strong>Factor confirmed.</strong> P({cValue}) = 0, so the remainder is 0 and (x {cValue < 0 ? "+" : "−"} {Math.abs(cValue)}) is a factor:
              {" "}P(x) = {synthetic.identityLatex.split(" = ")[1]?.replace(/ \+ 0$/, "") ?? `${synthetic.quotientLatex}`}. This is the Factor Theorem in action.
            </p>
          ) : (
            <p className="sd-inline-note" data-testid="derive7-conclusion">
              <strong>Not a factor.</strong> P({cValue}) = {formatNumber(remainderRounded)} ≠ 0, so the remainder is not 0 and (x {cValue < 0 ? "+" : "−"} {Math.abs(cValue)}) is not a factor of P(x). The quotient is {synthetic.quotientLatex}, but P(x) ≠ (x {cValue < 0 ? "+" : "−"} {Math.abs(cValue)}) · Q(x) without the remainder {formatNumber(remainderRounded)}.
            </p>
          )}
        </div>
      </div>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   8 — Connecting roots and factors to graph intercepts
   -------------------------------------------------------------------------- */

const D8_PRESETS = [
  { label: "x² − 4", expression: "x^2 - 4" },
  { label: "(x − 1)²(x + 2)", expression: "x^3 - 3x + 2" },
  { label: "x³ − 3x", expression: "x^3 - 3x" },
  { label: "x² + 1 (no real zeros)", expression: "x^2 + 1" },
];

function DerivationRootsGraph() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [rootIndex, setRootIndex] = useState(0);
  const preset = D8_PRESETS[presetIndex];
  const poly = parseExpr(preset.expression);
  const analysis = analyzePolynomial(poly);
  const factored = factorPolynomial(poly);
  const roots = analysis.roots;
  const safeRootIndex = Math.min(rootIndex, Math.max(0, roots.length - 1));
  const selectedRoot = roots[safeRootIndex] ?? null;

  const choosePreset = (index: number) => {
    setPresetIndex(index);
    setRootIndex(0);
  };

  const leftValue = selectedRoot ? evaluatePoly(poly, selectedRoot.value - 0.15) : 0;
  const rightValue = selectedRoot ? evaluatePoly(poly, selectedRoot.value + 0.15) : 0;
  const leftSign = leftValue > 0 ? "+" : leftValue < 0 ? "−" : "0";
  const rightSign = rightValue > 0 ? "+" : rightValue < 0 ? "−" : "0";

  return (
    <DeriveCard number={8} title="Roots, factors, and x-intercepts are one idea in three forms">
      <p className="prose">
        <RichText text={String.raw`If $(x - c)$ is a factor of $P(x)$, then $P(c) = 0$, so $c$ is a zero, and the point $(c, 0)$ is an x-intercept. Choose a polynomial, select one of its real zeros, and see the factor, the value $P(c)$, the graph, and the sign of $P(x)$ on both sides of the intercept.`} />
      </p>

      <div className="pl-preset-row">
        <span className="sd-small-note">Choose a polynomial:</span>
        {D8_PRESETS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`sd-chip${presetIndex === index ? " is-active" : ""}`}
            onClick={() => choosePreset(index)}
            data-testid={`derive8-preset-${index}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="pl-live-panel">
        <div className="pl-live-math">
          <Tex display>{`P(x) = ${formatPolynomialLatex(poly)} = ${factored.factoredLatex}`}</Tex>
        </div>
        <div className="pl-chip-row">
          <span className="pl-fact-chip">{factored.pattern}</span>
          <span className="pl-fact-chip">{analysis.bounds.distinctRealZeros} distinct real zero{analysis.bounds.distinctRealZeros === 1 ? "" : "s"}</span>
        </div>
      </div>

      {roots.length > 0 && (
        <div className="pl-preset-row" role="group" aria-label="Choose a real zero to inspect">
          <span className="sd-small-note">Inspect zero:</span>
          {roots.map((root, index) => (
            <button
              key={index}
              type="button"
              className={`sd-chip${safeRootIndex === index ? " is-active" : ""}`}
              aria-pressed={safeRootIndex === index}
              aria-label={
                root.exact && root.exactLatex
                  ? `Inspect exact zero ${root.exactLatex
                      .replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, "$1 over $2")
                      .replace(/\\sqrt\{([^}]*)\}/g, "square root of $1")
                      .replace(/[\\{}]/g, "")}`
                  : `Inspect approximate zero ${formatApprox(root.value, 3)}`
              }
              onClick={() => setRootIndex(index)}
              data-testid={`derive8-root-${index}`}
            >
              {root.exact && root.exactLatex ? <Tex>{root.exactLatex}</Tex> : `≈ ${formatApprox(root.value, 3)}`}
            </button>
          ))}
        </div>
      )}

      <div className="pl-derive-graph-grid">
        <PolynomialPlot
          coeffs={poly}
          height={300}
          highlight={selectedRoot ? { x: selectedRoot.value, y: 0 } : null}
          testId="derive8-plot"
          ariaLabel={`Graph of the polynomial with the selected x-intercept highlighted.`}
        />
        <div className="pl-derive-graph-info" aria-live="polite">
          {selectedRoot ? (
            <>
              <div className="pl-chain-step">
                <span className="pl-chain-label">Factor</span>
                <span className="pl-chain-value">
                  <Tex>{`(x ${selectedRoot.value < 0 ? "+" : "-"} ${Number.isInteger(selectedRoot.value) ? Math.abs(selectedRoot.value) : formatApprox(Math.abs(selectedRoot.value), 3)})`}</Tex>
                </span>
              </div>
              <div className="pl-chain-link" aria-hidden="true">↓ root c = {selectedRoot.exact && selectedRoot.exactLatex ? <Tex>{selectedRoot.exactLatex}</Tex> : `≈ ${formatApprox(selectedRoot.value, 3)}`}</div>
              <div className="pl-chain-step">
                <span className="pl-chain-label">Zero / root</span>
                <span className="pl-chain-value">
                  <Tex>{`c = ${selectedRoot.exact && selectedRoot.exactLatex ? selectedRoot.exactLatex : `\\approx ${formatApprox(selectedRoot.value, 3)}`}`}</Tex>
                </span>
              </div>
              <div className="pl-chain-link" aria-hidden="true">↓ evaluate P(c)</div>
              <div className="pl-chain-step">
                <span className="pl-chain-label">Value</span>
                <span className="pl-chain-value">
                  <Tex>{`P(c) = 0`}</Tex>
                </span>
              </div>
              <div className="pl-chain-link" aria-hidden="true">↓ point on the graph</div>
              <div className="pl-chain-step">
                <span className="pl-chain-label">x-intercept</span>
                <span className="pl-chain-value">
                  <Tex>{`(c, 0)`}</Tex>
                </span>
              </div>
              <p className="sd-small-note">
                Multiplicity {selectedRoot.multiplicity}:{" "}
                {selectedRoot.behavior === "touches"
                  ? "the graph touches the x-axis and turns around. The sign of P(x) is the same on both sides."
                  : "the graph crosses the x-axis. The sign of P(x) changes between the two sides."}
              </p>
              <div className="pl-sign-check">
                <span className="pl-sign-side">
                  <span className="sd-small-note">Just left of c</span>
                  <strong>{leftSign}</strong>
                  <span className="sd-small-note">P(c − 0.15) ≈ {formatNumber(Number(leftValue.toFixed(4)))}</span>
                </span>
                <span className="pl-sign-side">
                  <span className="sd-small-note">Just right of c</span>
                  <strong>{rightSign}</strong>
                  <span className="sd-small-note">P(c + 0.15) ≈ {formatNumber(Number(rightValue.toFixed(4)))}</span>
                </span>
              </div>
            </>
          ) : (
            <p className="sd-small-note">
              This polynomial has no real zeros, so its graph has no x-intercepts. Its factors do not include any
              real linear factor (x − c).
            </p>
          )}
        </div>
      </div>
    </DeriveCard>
  );
}

/* --------------------------------------------------------------------------
   Section wrapper
   -------------------------------------------------------------------------- */

export function PolynomialDeriveSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-derive-title">
      <SectionHeader
        id="pl-derive-title"
        eyebrow="10 — Derive"
        title="Where the Rules Come From"
        lead="Eight interactive walkthroughs show why polynomial algebra works. Change the values, step through the algebra, and check each result with the calculation on screen."
      />

      <div className="pl-derive-list">
        <DerivationStructure />
        <DerivationAddition />
        <DerivationMultiplication />
        <DerivationSpecialProducts />
        <DerivationDivision />
        <DerivationFactoring />
        <DerivationFactorTheorem />
        <DerivationRootsGraph />
      </div>
    </section>
  );
}
