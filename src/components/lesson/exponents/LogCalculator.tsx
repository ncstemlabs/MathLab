"use client";

import { useId, useMemo, useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  changeOfBaseTex,
  equivalentExponentialTex,
  evaluateLog,
  exactRelationTex,
  formatTexOperand,
  logTex,
  parseArgumentInput,
  parseBaseInput,
} from "@/lib/logs";

const EXAMPLES = [
  { label: "log₂(32)", base: "2", argument: "32" },
  { label: "log₃(81)", base: "3", argument: "81" },
  { label: "log₂(3)", base: "2", argument: "3" },
  { label: "log₅(20)", base: "5", argument: "20" },
  { label: "log₀.₅(8)", base: "0.5", argument: "8" },
  { label: "ln(5)", base: "e", argument: "5" },
];

/** Part D of the lab: a live logarithm calculator with steps and domain checks. */
export function LogCalculator() {
  const idPrefix = useId().replace(/:/g, "");
  const [baseInput, setBaseInput] = useState("2");
  const [argumentInput, setArgumentInput] = useState("32");

  const parsedBase = useMemo(() => parseBaseInput(baseInput), [baseInput]);
  const parsedArgument = useMemo(() => parseArgumentInput(argumentInput), [argumentInput]);

  const baseValue = parsedBase.ok ? parsedBase.value : undefined;
  const argumentValue = parsedArgument.ok ? parsedArgument.value : undefined;
  const isEBase = parsedBase.isE === true;

  const evaluation =
    baseValue !== undefined && argumentValue !== undefined
      ? evaluateLog(baseValue, argumentValue)
      : null;

  const baseId = `${idPrefix}-base`;
  const argumentId = `${idPrefix}-argument`;

  const errors: string[] = [];
  if (!parsedBase.ok && parsedBase.error) errors.push(parsedBase.error);
  if (!parsedArgument.ok && parsedArgument.error) errors.push(parsedArgument.error);
  if (!evaluation && errors.length === 0) {
    errors.push("This logarithm is not defined as a real number.");
  }

  let definitionTex = "";
  let equivalentTex = "";
  let exactTex = "";
  let changeTex: string | null = null;
  if (evaluation && baseValue !== undefined && argumentValue !== undefined) {
    definitionTex = evaluation.isInteger
      ? `${logTex(baseValue, argumentValue, isEBase)} = ${evaluation.resultTex}`
      : `${logTex(baseValue, argumentValue, isEBase)} ${evaluation.resultTex}`;
    equivalentTex = equivalentExponentialTex(evaluation, isEBase);
    exactTex = exactRelationTex(evaluation, isEBase);
    changeTex = changeOfBaseTex(evaluation, isEBase);
  }

  const isInteger = evaluation?.isInteger === true;
  const integerExponent = evaluation?.integerExponent ?? null;
  const baseLabelTex = isEBase ? "e" : formatTexOperand(baseValue ?? 0);

  return (
    <div className="log-calc-grid">
      <div className="calc-card">
        <div className="calc-card-head">
          <span className="pill pill-accent">Logarithm calculator</span>
          <h3 className="calc-card-title">Enter a base and an argument</h3>
          <p className="calc-card-text">
            The result updates as you type. Every calculation is computed from the definition of a
            logarithm, with domain checks built in.
          </p>
        </div>

        <div className="calc-fields">
          <div className="calc-field">
            <label htmlFor={baseId} className="numeric-label">Base <Tex>{"b"}</Tex></label>
            <div className={`calc-input-wrap${!parsedBase.ok ? " has-error" : ""}`}>
              <input
                id={baseId}
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                className="calc-input"
                value={baseInput}
                placeholder="2"
                aria-invalid={!parsedBase.ok}
                aria-describedby={!parsedBase.ok ? `${baseId}-error ${baseId}-help` : `${baseId}-help`}
                onChange={(event) => setBaseInput(event.target.value)}
              />
            </div>
            <p id={`${baseId}-help`} className="numeric-help">
              Base must be greater than 0 and not equal to 1. Type <Tex>{"e"}</Tex> for the constant{" "}
              <Tex>{"e \\approx 2.71828"}</Tex>. Decimals, simple fractions, and scientific notation like{" "}
              <Tex>{"1\\times 10^{-3}"}</Tex> are accepted.
            </p>
            {!parsedBase.ok && (
              <p id={`${baseId}-error`} className="numeric-error">
                {parsedBase.error}
              </p>
            )}
          </div>

          <div className="calc-field">
            <label htmlFor={argumentId} className="numeric-label">Argument <Tex>{"x"}</Tex></label>
            <div className={`calc-input-wrap${!parsedArgument.ok ? " has-error" : ""}`}>
              <input
                id={argumentId}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                className="calc-input"
                value={argumentInput}
                placeholder="32"
                aria-invalid={!parsedArgument.ok}
                aria-describedby={!parsedArgument.ok ? `${argumentId}-error ${argumentId}-help` : `${argumentId}-help`}
                onChange={(event) => setArgumentInput(event.target.value)}
              />
            </div>
            <p id={`${argumentId}-help`} className="numeric-help">
              Argument must be greater than 0. Decimals, simple fractions like 1/2, and scientific
              notation like 1e-3 are accepted.
            </p>
            {!parsedArgument.ok && (
              <p id={`${argumentId}-error`} className="numeric-error">
                {parsedArgument.error}
              </p>
            )}
          </div>
        </div>

        <div className="calc-examples">
          <span className="calc-examples-label">Try an example</span>
          <div className="calc-example-list">
            {EXAMPLES.map((example) => (
              <button
                key={example.label}
                type="button"
                className="calc-example"
                onClick={() => {
                  setBaseInput(example.base);
                  setArgumentInput(example.argument);
                }}
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>

        <p className="lab-controls-note">
          Exact answers are shown when the logarithm is an integer. Otherwise the value is shown with
          an approximation sign: four decimal places, or scientific notation for very small or very
          large results.
        </p>
      </div>

      {evaluation && baseValue !== undefined && argumentValue !== undefined ? (
        <div className="calc-card calc-result-card" aria-live="polite">
          <div className="calc-result-top">
            <span className="pill pill-soft">Result</span>
            <span className={`calc-kind${isInteger ? " is-exact" : ""}`}>
              {isInteger ? "Exact value" : "Approximate value"}
            </span>
          </div>

          <div className="calc-main-equation" aria-label="Logarithm result">
            <Tex display>{definitionTex}</Tex>
          </div>

          <div className="calc-equation-block">
            <span className="calc-block-label">Equivalent exponential equation</span>
            <Tex display>{equivalentTex}</Tex>
          </div>

          <div className="calc-equation-block calc-equation-soft">
            <span className="calc-block-label">Exact relationship</span>
            <Tex display>{exactTex}</Tex>
          </div>

          <div className="calc-steps">
            <h3 className="calc-steps-title">Step by step</h3>
            <ol className="calc-step-list">
              <li>
                <span className="calc-step-title">Start from the definition</span>
                <p className="calc-step-text">
                  <RichText text="A logarithm asks for an exponent. $\log_b(x) = y$ means $b^y = x$, so we need the power of the base that produces the argument." />
                </p>
                <div className="calc-step-math"><Tex>{exactTex}</Tex></div>
              </li>

              <li>
                <span className="calc-step-title">
                  {isInteger ? "Recognise an exact power" : "Evaluate the logarithm"}
                </span>
                {isInteger && integerExponent !== null ? (
                  <>
                    <p className="calc-step-text">
                      <RichText text="The argument is an exact power of the base:" />
                    </p>
                    <div className="calc-step-math"><Tex>{equivalentTex}</Tex></div>
                    <p className="calc-step-text">
                      Reading the exponent gives the exact result{" "}
                      <Tex>{`y = ${integerExponent}`}</Tex>.
                    </p>
                  </>
                ) : isEBase ? (
                  <>
                    <p className="calc-step-text">
                      <RichText text="The base is $e$, so this is the natural logarithm. Use the ln key on a calculator:" />
                    </p>
                    <div className="calc-step-math">
                      <Tex>{`\\ln(${formatTexOperand(argumentValue)}) \\approx ${evaluation.display}`}</Tex>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="calc-step-text">
                      <RichText
                        text={`A calculator may not have a base-$${baseLabelTex}$ key. Use the change-of-base formula with natural logarithms, $\\log_b(x) = \\dfrac{\\ln(x)}{\\ln(b)}$:`}
                      />
                    </p>
                    <div className="calc-step-math">
                      <Tex>{`\\log_{${baseLabelTex}}(${formatTexOperand(argumentValue)}) = ${changeTex ?? ""} \\approx ${evaluation.display}`}</Tex>
                    </div>
                    {baseValue === 10 && (
                      <p className="calc-step-text">
                        <RichText text="Because the base is 10, this is also the common logarithm: press the log key to get the same value." />
                      </p>
                    )}
                  </>
                )}
              </li>

              <li>
                <span className="calc-step-title">Check the equivalent exponential equation</span>
                <p className="calc-step-text">
                  <RichText
                    text={
                      isInteger
                        ? "Raising the base to the exponent gives the argument exactly:"
                        : "Raising the base to the rounded exponent gives the argument approximately:"
                    }
                  />
                </p>
                <div className="calc-step-math"><Tex>{equivalentTex}</Tex></div>
                {!isInteger && (
                  <p className="calc-step-text">
                    <RichText text="The rounded exponent explains the approximation; the exact relationship above is what defines the logarithm." />
                  </p>
                )}
              </li>
            </ol>
          </div>
        </div>
      ) : (
        <div className="calc-card calc-result-card calc-invalid" aria-live="polite">
          <div className="calc-result-top">
            <span className="pill pill-soft">Result</span>
            <span className="calc-kind is-invalid">Not defined</span>
          </div>
          <h3 className="calc-invalid-title">This logarithm is not defined as a real number.</h3>
          <ul className="calc-invalid-list">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
          <p className="calc-step-text">
            <RichText text="A real logarithm $\log_b(x)$ needs a base $b > 0$ with $b \ne 1$, and an argument $x > 0$. No numeric result is shown until both conditions are met." />
          </p>
        </div>
      )}
    </div>
  );
}
