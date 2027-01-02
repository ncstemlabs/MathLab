"use client";

import { useState } from "react";
import { VennDiagram } from "@/components/graph/ProbabilityCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  VENN_EVENT_NAMES,
  VENN_EVENT_SYMBOLS,
  VENN_PRESETS,
  conditionalFromVenn,
  formatDecimal,
  formatPercent,
  fractionText,
  vennEventCount,
  vennTotal,
  type VennEvent,
} from "@/lib/probability";

const EVENT_OPTIONS: VennEvent[] = ["M", "S", "Mc", "Sc"];
const DEFAULT_PRESET = VENN_PRESETS[0];

export function ConditionalExplorer() {
  const [presetId, setPresetId] = useState(DEFAULT_PRESET.id);
  const [target, setTarget] = useState<VennEvent>("M");
  const [known, setKnown] = useState<VennEvent>("S");
  const preset = VENN_PRESETS.find((item) => item.id === presetId) ?? DEFAULT_PRESET;
  const { counts } = preset;
  const total = vennTotal(counts);
  const result = conditionalFromVenn(counts, target, known);
  const targetCount = vennEventCount(counts, target);
  const knownCount = result.nB;
  const outsideKnown = total - knownCount;
  const changed = result.valid && result.conditional !== null && Math.abs(result.conditional - result.pA) > 1e-12;
  const direction = result.valid && result.conditional !== null
    ? result.conditional > result.pA
      ? "increased"
      : result.conditional < result.pA
        ? "decreased"
        : "stayed the same"
    : null;

  return (
    <div className="cp-lab-card" data-testid="conditional-explorer">
      <p className="prose cp-lab-lead">
        <RichText text="Conditional probability restricts the sample space to the outcomes where the known event occurred. Load a survey dataset, choose a target event $A$ and a known event $B$, and watch which observations remain possible. The calculation always divides the overlap by the size of the known event—never by the whole dataset." />
      </p>

      <div className="cp-conditional-top">
        <div className="cp-preset-block">
          <span className="sd-field-label">Dataset</span>
          <div className="cp-chip-row" role="group" aria-label="Choose a dataset">
            {VENN_PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sd-chip${presetId === item.id ? " is-active" : ""}`}
                aria-pressed={presetId === item.id}
                onClick={() => setPresetId(item.id)}
                data-testid={`conditional-preset-${item.id}`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className="sd-small-note">{preset.description}</p>
        </div>

        <div className="cp-count-grid" aria-label="Dataset counts">
          <div className="cp-count-mini"><span>Both M ∩ S</span><strong data-testid="conditional-count-both">{counts.both}</strong></div>
          <div className="cp-count-mini"><span>Music only</span><strong data-testid="conditional-count-onlyM">{counts.onlyM}</strong></div>
          <div className="cp-count-mini"><span>Sport only</span><strong data-testid="conditional-count-onlyS">{counts.onlyS}</strong></div>
          <div className="cp-count-mini"><span>Neither</span><strong data-testid="conditional-count-neither">{counts.neither}</strong></div>
          <div className="cp-count-mini is-total"><span>Total</span><strong data-testid="conditional-count-total">{total}</strong></div>
        </div>
      </div>

      <div className="cp-choice-groups cp-conditional-choices">
        <div className="cp-choice-group" role="group" aria-label="Choose target event A">
          <span className="sd-field-label">Target event A · “the probability of…”</span>
          <div className="cp-chip-row">
            {EVENT_OPTIONS.map((event) => (
              <button
                key={event}
                type="button"
                className={`sd-chip cp-event-chip${target === event ? " is-active" : ""}`}
                aria-pressed={target === event}
                onClick={() => setTarget(event)}
                data-testid={`conditional-target-${event}`}
              >
                <strong>{VENN_EVENT_SYMBOLS[event]}</strong> {VENN_EVENT_NAMES[event]}
              </button>
            ))}
          </div>
        </div>
        <div className="cp-choice-group" role="group" aria-label="Choose known event B">
          <span className="sd-field-label">Known event B · “given that…”</span>
          <div className="cp-chip-row">
            {EVENT_OPTIONS.map((event) => (
              <button
                key={event}
                type="button"
                className={`sd-chip cp-event-chip${known === event ? " is-active" : ""}`}
                aria-pressed={known === event}
                onClick={() => setKnown(event)}
                data-testid={`conditional-known-${event}`}
              >
                <strong>{VENN_EVENT_SYMBOLS[event]}</strong> {VENN_EVENT_NAMES[event]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="cp-conditional-layout">
        <VennDiagram counts={counts} known={known} target={target} />

        <div className="cp-conditional-panel" aria-live="polite">
          <div className="cp-conditional-headline">
            <span className="cp-conditional-query" data-testid="conditional-query">
              P({VENN_EVENT_SYMBOLS[target]} | {VENN_EVENT_SYMBOLS[known]})
            </span>
            <span className="sd-small-note">
              Probability of {VENN_EVENT_NAMES[target].toLowerCase()}, given {VENN_EVENT_NAMES[known].toLowerCase()}
            </span>
          </div>

          <div className="cp-restriction-cards">
            <div className="cp-restriction-card">
              <span>Original sample space</span>
              <strong>{total}</strong>
              <small>all observations</small>
            </div>
            <span className="cp-restriction-arrow" aria-hidden="true">→</span>
            <div className={`cp-restriction-card is-known${knownCount === 0 ? " is-zero" : ""}`}>
              <span>Restricted to B</span>
              <strong data-testid="conditional-denominator">{knownCount}</strong>
              <small>{VENN_EVENT_SYMBOLS[known]} · {VENN_EVENT_NAMES[known].toLowerCase()}</small>
            </div>
            <span className="cp-restriction-arrow" aria-hidden="true">→</span>
            <div className="cp-restriction-card is-favorable">
              <span>Also in A · A ∩ B</span>
              <strong data-testid="conditional-numerator">{result.nAandB}</strong>
              <small>favorable inside B</small>
            </div>
          </div>
          <p className="sd-small-note">
            {knownCount === 0
              ? `The known event ${VENN_EVENT_SYMBOLS[known]} has 0 observations, so the restricted sample space is empty.`
              : `The condition removes ${outsideKnown} observation${outsideKnown === 1 ? "" : "s"} outside B. Inside the restricted space, ${result.nAandB} of ${knownCount} observation${knownCount === 1 ? "" : "s"} also satisfy A. The denominator is ${knownCount}, not ${total}.`}
          </p>

          {!result.valid ? (
            <div className="cp-error-panel cp-zero-panel" role="alert" data-testid="conditional-zero-error">
              <p className="cp-error-title">Undefined: the known event has probability zero</p>
              <p className="cp-error-text">
                P({VENN_EVENT_SYMBOLS[known]}) = 0 in this dataset, so the condition “{VENN_EVENT_NAMES[known].toLowerCase()}”
                never occurs. The conditional formula would divide by zero:
              </p>
              <div className="cp-live-formula">
                <Tex>{String.raw`P(${VENN_EVENT_SYMBOLS[target]} \mid ${VENN_EVENT_SYMBOLS[known]}) = \dfrac{P(${VENN_EVENT_SYMBOLS[target]} \cap ${VENN_EVENT_SYMBOLS[known]})}{P(${VENN_EVENT_SYMBOLS[known]})} = \dfrac{0}{0} \quad \text{undefined}`}</Tex>
              </div>
              <p className="sd-small-note">
                We cannot restrict the sample space to an event with no observations. The answer is{" "}
                <strong>undefined</strong>, not 0. Choose a known event with at least one observation, such as
                Sᶜ in this dataset, or return to the Class survey dataset.
              </p>
              <p className="sd-small-note">
                For comparison, without the condition, P({VENN_EVENT_SYMBOLS[target]}) = {targetCount}/{total} ={" "}
                {formatDecimal(result.pA, 4)} = {formatPercent(result.pA, 2)}. That probability is still defined;
                only the conditional probability is not.
              </p>
            </div>
          ) : (
            <>
              <div className="cp-conditional-result">
                <div className="cp-live-formula" data-testid="conditional-formula">
                  <Tex>{String.raw`P(${VENN_EVENT_SYMBOLS[target]} \mid ${VENN_EVENT_SYMBOLS[known]}) = \dfrac{P(${VENN_EVENT_SYMBOLS[target]} \cap ${VENN_EVENT_SYMBOLS[known]})}{P(${VENN_EVENT_SYMBOLS[known]})} = \dfrac{${result.nAandB}/${total}}{${knownCount}/${total}} = \dfrac{${result.nAandB}}{${knownCount}} = ${fractionText(result.nAandB, knownCount)}`}</Tex>
                </div>
                <div className="cp-conditional-answer">
                  <span className="cp-answer-big" data-testid="conditional-value">
                    {fractionText(result.nAandB, knownCount)} = {formatDecimal(result.conditional, 4)} = {formatPercent(result.conditional, 2)}
                  </span>
                </div>
                <details className="cp-details">
                  <summary>Step-by-step decimal calculation</summary>
                  <ul className="cp-list cp-details-list">
                    <li>
                      P({VENN_EVENT_SYMBOLS[target]} ∩ {VENN_EVENT_SYMBOLS[known]}) = {result.nAandB}/{total} ={" "}
                      {formatDecimal(result.pAandB, 4)}
                    </li>
                    <li>
                      P({VENN_EVENT_SYMBOLS[known]}) = {knownCount}/{total} = {formatDecimal(result.pB, 4)}
                    </li>
                    <li>
                      Divide: {formatDecimal(result.pAandB, 4)} ÷ {formatDecimal(result.pB, 4)} ={" "}
                      {formatDecimal(result.conditional, 4)}
                    </li>
                    <li>
                      Equivalently, the total {total} cancels: ({result.nAandB}/{total}) ÷ ({knownCount}/{total}) ={" "}
                      {result.nAandB}/{knownCount}.
                    </li>
                  </ul>
                </details>
              </div>

              <div className="cp-compare-strip">
                <div className="cp-compare-item">
                  <span className="sd-field-label">Without the condition</span>
                  <p>
                    <Tex>{String.raw`P(${VENN_EVENT_SYMBOLS[target]}) = \dfrac{${targetCount}}{${total}} = ${formatDecimal(result.pA, 4)}`}</Tex>
                  </p>
                  <span className="sd-small-note" data-testid="conditional-unconditioned">
                    {fractionText(targetCount, total)} = {formatDecimal(result.pA, 4)} = {formatPercent(result.pA, 2)}
                  </span>
                </div>
                <div className="cp-compare-item is-accent">
                  <span className="sd-field-label">With the condition B</span>
                  <p>
                    <Tex>{String.raw`P(${VENN_EVENT_SYMBOLS[target]} \mid ${VENN_EVENT_SYMBOLS[known]}) = \dfrac{${result.nAandB}}{${knownCount}} = ${formatDecimal(result.conditional, 4)}`}</Tex>
                  </p>
                  <span className="sd-small-note" data-testid="conditional-compare">
                    {fractionText(result.nAandB, knownCount)} = {formatDecimal(result.conditional, 4)} = {formatPercent(result.conditional, 2)}
                  </span>
                </div>
              </div>
              <p className="cp-explain" data-testid="conditional-explain">
                {target === known
                  ? `Event A is the same as the known event B, so once B has occurred, A has certainly occurred: P(${VENN_EVENT_SYMBOLS[target]} | ${VENN_EVENT_SYMBOLS[known]}) = ${knownCount}/${knownCount} = 1.`
                  : changed
                    ? `The condition changed the probability from ${formatDecimal(result.pA, 4)} to ${formatDecimal(result.conditional, 4)}: it ${direction}. The sample space shrank from ${total} observations to the ${knownCount} in B, and ${result.nAandB} of those are the favorable observations.`
                    : `Here the conditional probability equals the unconditional probability: both are ${formatDecimal(result.pA, 4)}. The condition does not change the chance of A in this dataset, which is what independence means. Check other events or datasets to see changes.`}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="info-card cp-theory-card">
        <h3 className="panel-title">The restricted sample space</h3>
        <p className="sd-small-note">
          The notation P(A | B) means “probability of A given B.” The vertical bar is read “given.” Knowing
          that B occurred eliminates every observation outside B. The new denominator is the number of
          observations in B; the numerator is the number in both A and B. In symbols, P(A | B) = P(A ∩ B) /
          P(B), which requires P(B) &gt; 0. If B has no observations, the denominator would be 0 and the
          conditional probability is undefined. The Class survey preset uses 60 students; the No sport group
          preset lets you test the zero-probability case by choosing S as the known event.
        </p>
      </div>
    </div>
  );
}
