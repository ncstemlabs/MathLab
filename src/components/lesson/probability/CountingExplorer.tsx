"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  COUNTING_EXPLORER_MAX_N,
  combinationBig,
  factorialBig,
  formatBigInt,
  permutationBig,
} from "@/lib/probability";

type CountingMode = "permutation" | "combination";

const MAX_N = COUNTING_EXPLORER_MAX_N;
const VISUAL_CHIP_LIMIT = 10;

interface ParsedCount {
  ok: boolean;
  value: number;
  error?: string;
}

function parseWholeInput(raw: string, label: "n" | "r"): ParsedCount {
  const token = raw.trim();
  const name = label === "n" ? "n (total objects)" : "r (objects selected)";
  if (!token) return { ok: false, value: 0, error: `Enter a whole number for ${name}.` };
  if (/^-\d+$/.test(token)) {
    return { ok: false, value: 0, error: `${name} cannot be negative. Use a non-negative whole number.` };
  }
  if (!/^\d+$/.test(token)) {
    return {
      ok: false,
      value: 0,
      error: `${name} must be a whole number. Decimals, fractions, and other symbols are not allowed.`,
    };
  }
  const value = Number(token);
  if (!Number.isSafeInteger(value) || value > MAX_N) {
    return { ok: false, value: 0, error: `Use ${name} from 0 to ${MAX_N} in this explorer.` };
  }
  return { ok: true, value };
}

function objectLabel(index: number): string {
  if (index < 26) return String.fromCharCode(65 + index);
  return String.fromCharCode(65 + Math.floor(index / 26) - 1) + String.fromCharCode(65 + (index % 26));
}

export function CountingExplorer() {
  const [nInput, setNInput] = useState("5");
  const [rInput, setRInput] = useState("2");
  const [mode, setMode] = useState<CountingMode>("permutation");

  const parsedN = parseWholeInput(nInput, "n");
  const parsedR = parseWholeInput(rInput, "r");
  const errors: string[] = [];
  if (!parsedN.ok && parsedN.error) errors.push(parsedN.error);
  if (!parsedR.ok && parsedR.error) errors.push(parsedR.error);
  const comparisonReady = parsedN.ok && parsedR.ok;
  if (comparisonReady && parsedR.value > parsedN.value) {
    errors.push(
      "r cannot be greater than n. You cannot select more objects than are available.",
    );
  }

  const valid = errors.length === 0;
  const n = valid ? parsedN.value : 0;
  const r = valid ? parsedR.value : 0;

  const permResult = valid ? permutationBig(n, r, MAX_N) : null;
  const combResult = valid ? combinationBig(n, r, MAX_N) : null;
  const rFactResult = valid ? factorialBig(r) : null;
  const permValue = permResult?.ok ? permResult.value : 0n;
  const combValue = combResult?.ok ? combResult.value : 0n;
  const rFactValue = rFactResult?.ok ? rFactResult.value : 1n;
  const activeValue = mode === "permutation" ? permValue : combValue;

  const changeN = (raw: string) => {
    setNInput(raw);
  };

  const applyPreset = (nextN: number, nextR: number) => {
    setNInput(String(nextN));
    setRInput(String(nextR));
  };

  const factors = valid ? Array.from({ length: r }, (_, index) => n - index) : [];
  const productPart = r === 0 || !valid ? "1" : factors.join(" × ");
  const objects = valid ? Array.from({ length: n }, (_, index) => objectLabel(index)) : [];
  const firstTwo = objects.slice(0, 2);
  const shownCount = Math.min(r, VISUAL_CHIP_LIMIT);
  const hiddenCount = Math.max(0, r - VISUAL_CHIP_LIMIT);
  const ratioText = valid && r > 1 ? `P(${n},${r}) = C(${n},${r}) × ${r}! = ${formatBigInt(combValue)} × ${formatBigInt(rFactValue)} = ${formatBigInt(permValue)}` : null;

  return (
    <div className="cp-lab-card" data-testid="counting-explorer">
      <p className="prose cp-lab-lead">
        <RichText text="Counting explores how many ordered arrangements (permutations) or unordered selections (combinations) are possible when choosing $r$ objects from $n$. Enter whole numbers, switch the mode, and watch the exact count and the explanation update. Invalid values are rejected instead of producing a meaningless answer." />
      </p>

      <div className="cp-count-top">
        <div className="cp-mode-row">
          <div className="cp-segmented" role="group" aria-label="Counting mode">
            <button
              type="button"
              className={`cp-segment${mode === "permutation" ? " is-active" : ""}`}
              aria-pressed={mode === "permutation"}
              onClick={() => setMode("permutation")}
              data-testid="counting-mode-permutation"
            >
              Permutation · order matters
            </button>
            <button
              type="button"
              className={`cp-segment${mode === "combination" ? " is-active" : ""}`}
              aria-pressed={mode === "combination"}
              onClick={() => setMode("combination")}
              data-testid="counting-mode-combination"
            >
              Combination · order does not matter
            </button>
          </div>
        </div>

        <div className="cp-count-inputs">
          <div className="sd-field">
            <label className="sd-field-label" htmlFor="cp-count-n">Total objects, n</label>
            <input
              id="cp-count-n"
              className="sd-input cp-count-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={nInput}
              onChange={(event) => changeN(event.target.value)}
              aria-invalid={!parsedN.ok}
              aria-describedby={!parsedN.ok ? "cp-count-n-error" : undefined}
              data-testid="counting-n"
            />
            {!parsedN.ok && parsedN.error && (
              <p id="cp-count-n-error" className="cp-field-error">{parsedN.error}</p>
            )}
          </div>
          <div className="sd-field">
            <label className="sd-field-label" htmlFor="cp-count-r">Objects selected, r</label>
            <input
              id="cp-count-r"
              className="sd-input cp-count-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={rInput}
              onChange={(event) => setRInput(event.target.value)}
              aria-invalid={!parsedR.ok || (comparisonReady && parsedR.value > parsedN.value)}
              aria-describedby={!parsedR.ok ? "cp-count-r-error" : undefined}
              data-testid="counting-r"
            />
            {!parsedR.ok && parsedR.error && (
              <p id="cp-count-r-error" className="cp-field-error">{parsedR.error}</p>
            )}
          </div>
        </div>

        <div className="cp-preset-row">
          <span className="sd-small-note">Presets:</span>
          <button type="button" className="sd-chip" onClick={() => applyPreset(5, 2)} data-testid="counting-preset-default">
            5 choose 2
          </button>
          <button type="button" className="sd-chip" onClick={() => applyPreset(5, 0)} data-testid="counting-preset-zero">
            Select none (r = 0)
          </button>
          <button type="button" className="sd-chip" onClick={() => applyPreset(5, 5)} data-testid="counting-preset-all">
            Select all (r = n)
          </button>
          <button type="button" className="sd-chip" onClick={() => applyPreset(0, 0)} data-testid="counting-preset-empty">
            No objects (n = 0, r = 0)
          </button>
          <button type="button" className="sd-chip" onClick={() => applyPreset(52, 5)} data-testid="counting-preset-deck">
            52 cards choose 5
          </button>
        </div>
        <p className="sd-small-note">
          This explorer accepts whole numbers from 0 to {MAX_N} for n, with 0 ≤ r ≤ n. Fractions,
          negatives, empty fields, and r &gt; n are rejected.
        </p>
      </div>

      {!valid ? (
        <div className="cp-error-panel" role="alert" data-testid="counting-error">
          <p className="cp-error-title">Cannot calculate with these inputs</p>
          <ul className="cp-error-list">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
          <p className="sd-small-note">
            The answer and explanation are paused until the inputs satisfy 0 ≤ r ≤ n. This prevents invalid
            operations such as selecting more objects than exist.
          </p>
        </div>
      ) : (
        <>
          <div className="cp-count-answer-grid">
            <div className={`info-card cp-answer-card${mode === "permutation" ? " is-active" : ""}`}>
              <span className="pill pill-soft">Permutation · P({n}, {r})</span>
              <strong className="cp-answer-value" data-testid="counting-perm-value">{formatBigInt(permValue)}</strong>
              <p className="sd-small-note">Ordered arrangements of {r} object{r === 1 ? "" : "s"} from {n}.</p>
            </div>
            <div className={`info-card cp-answer-card${mode === "combination" ? " is-active" : ""}`}>
              <span className="pill pill-soft">Combination · C({n}, {r})</span>
              <strong className="cp-answer-value" data-testid="counting-comb-value">{formatBigInt(combValue)}</strong>
              <p className="sd-small-note">Unordered selections of {r} object{r === 1 ? "" : "s"} from {n}.</p>
            </div>
          </div>

          <div className="cp-live-panel cp-count-result" aria-live="polite">
            <div className="cp-answer-line">
              <span className="cp-answer-mode">{mode === "permutation" ? "Permutation" : "Combination"}</span>
              <strong className="cp-answer-big" data-testid="counting-answer">{formatBigInt(activeValue)}</strong>
            </div>
            <div className="cp-live-formula" data-testid="counting-formula">
              {mode === "permutation" ? (
                <Tex>{String.raw`P(${n},${r}) = \dfrac{${n}!}{(${n}-${r})!} = ${r === 0 ? "1" : factors.join(" \\times ")} = ${formatBigInt(permValue)}`}</Tex>
              ) : (
                <Tex>{String.raw`C(${n},${r}) = \dfrac{${n}!}{${r}!\,(${n}-${r})!} = \dfrac{${formatBigInt(permValue)}}{${formatBigInt(rFactValue)}} = ${formatBigInt(combValue)}`}</Tex>
              )}
            </div>
            <div className="cp-live-chips">
              <span>n <strong>{n}</strong></span>
              <span>r <strong>{r}</strong></span>
              <span>P({n}, {r}) <strong>{formatBigInt(permValue)}</strong></span>
              <span>r! <strong>{formatBigInt(rFactValue)}</strong></span>
              <span>C({n}, {r}) <strong>{formatBigInt(combValue)}</strong></span>
            </div>
            {mode === "combination" && (
              <p className="sd-small-note">
                <RichText text={`Ordered selections: $P(${n},${r}) = ${productPart} = ${formatBigInt(permValue)}$. Each unordered group of ${r} objects has $r! = ${formatBigInt(rFactValue)}$ orders, so divide: $C(${n},${r}) = \\dfrac{${formatBigInt(permValue)}}{${formatBigInt(rFactValue)}} = ${formatBigInt(combValue)}$.`} />
              </p>
            )}
            {mode === "permutation" && (
              <p className="sd-small-note">
                <RichText text={`The ordered product has ${r} factor${r === 1 ? "" : "s"} starting at ${n}. ${r === 0 ? "No factors are multiplied: the empty arrangement has count 1." : `The result is ${formatBigInt(permValue)} ordered arrangements.`}`} />
              </p>
            )}
          </div>

          <div className="info-card cp-order-card">
            <h3 className="panel-title">
              {mode === "permutation" ? "Why order matters here" : "Why order does not matter here"}
            </h3>
            <div className="cp-order-visual" aria-hidden="true">
              {n === 0 ? (
                <div className="cp-order-empty">No objects available</div>
              ) : r === 0 ? (
                <div className="cp-order-empty">Empty selection · one way</div>
              ) : mode === "permutation" ? (
                <div className="cp-order-rows">
                  <div className="cp-order-line">
                    <span className="cp-order-caption">Ordered positions 1 … {r}</span>
                    <div className="cp-order-slots">
                      {objects.slice(0, shownCount).map((label) => (
                        <span key={label} className="cp-object-chip">{label}</span>
                      ))}
                      {hiddenCount > 0 && <span className="cp-object-chip cp-object-more">+{hiddenCount} more</span>}
                    </div>
                  </div>
                  {r >= 2 && firstTwo.length === 2 && (
                    <div className="cp-order-line is-second">
                      <span className="cp-order-caption">A different arrangement</span>
                      <div className="cp-order-slots">
                        <span className="cp-object-chip is-swapped">{firstTwo[1]}</span>
                        <span className="cp-object-chip is-swapped">{firstTwo[0]}</span>
                        {objects.slice(2, shownCount).map((label) => (
                          <span key={label} className="cp-object-chip">{label}</span>
                        ))}
                        {hiddenCount > 0 && <span className="cp-object-chip cp-object-more">+{hiddenCount} more</span>}
                      </div>
                      <span className="cp-order-note">counts separately from the first order</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="cp-order-rows">
                  <div className="cp-order-line">
                    <span className="cp-order-caption">One unordered group</span>
                    <div className="cp-order-group">
                      <span className="cp-order-brace" aria-hidden="true">{"{"}</span>
                      {objects.slice(0, shownCount).map((label) => (
                        <span key={label} className="cp-object-chip">{label}</span>
                      ))}
                      {hiddenCount > 0 && <span className="cp-object-chip cp-object-more">+{hiddenCount} more</span>}
                      <span className="cp-order-brace" aria-hidden="true">{"}"}</span>
                    </div>
                  </div>
                  {r >= 2 && firstTwo.length === 2 && (
                    <div className="cp-order-line is-second">
                      <span className="cp-order-caption">Same group, reordered</span>
                      <div className="cp-order-group">
                        <span className="cp-order-brace" aria-hidden="true">{"{"}</span>
                        <span className="cp-object-chip is-swapped">{firstTwo[1]}</span>
                        <span className="cp-object-chip is-swapped">{firstTwo[0]}</span>
                        {objects.slice(2, shownCount).map((label) => (
                          <span key={label} className="cp-object-chip">{label}</span>
                        ))}
                        {hiddenCount > 0 && <span className="cp-object-chip cp-object-more">+{hiddenCount} more</span>}
                        <span className="cp-order-brace" aria-hidden="true">{"}"}</span>
                      </div>
                      <span className="cp-order-note">same group · counted once</span>
                    </div>
                  )}
                </div>
              )}
            </div>
            <p className="cp-explain" data-testid="counting-order-explain">
              {n === 0
                ? "There are no objects to select. The only valid choice is r = 0: one empty arrangement and one empty selection, so P(0,0) = C(0,0) = 1."
                : r === 0
                  ? "Nothing is selected. There is exactly one way to make no choices: the empty arrangement and empty selection. So P(n,0) = C(n,0) = 1, and 0! = 1."
                  : r === 1
                    ? `Choosing 1 object from ${n} gives ${n} possible choices. With only one object, reordering it changes nothing, so P(${n},1) = C(${n},1) = ${n}. There is only one ordering per selected group.`
                    : r === n
                      ? `All ${n} objects are selected. ${mode === "permutation" ? `Every ordering is a different arrangement, so P(${n},${n}) = ${n}! = ${formatBigInt(permValue)}.` : `There is only one group containing all ${n} objects, so C(${n},${n}) = 1. Switching to permutation would count all ${n}! = ${formatBigInt(permValue)} orderings of that single group.`}`
                      : mode === "permutation"
                        ? `The selected objects fill different positions: first, second, and so on to position ${r}. Putting ${firstTwo[0]} before ${firstTwo[1]} is different from putting ${firstTwo[1]} before ${firstTwo[0]}. Each group of ${r} chosen objects therefore produces ${r}! = ${formatBigInt(rFactValue)} different ordered arrangements, and P(${n},${r}) = ${formatBigInt(permValue)}.`
                        : `The selected objects form a group with no positions or roles. The group {${firstTwo.join(", ")}} is the same as {${[...firstTwo].reverse().join(", ")}}: swapping members does not create a new group. The ${formatBigInt(permValue)} ordered arrangements collapse in groups of ${r}! = ${formatBigInt(rFactValue)}, leaving C(${n},${r}) = ${formatBigInt(combValue)} unordered selections.`}
            </p>
            {ratioText && (
              <p className="cp-formula-small"><Tex>{`P(${n},${r}) = C(${n},${r}) \\times ${r}! = ${formatBigInt(combValue)} \\times ${formatBigInt(rFactValue)} = ${formatBigInt(permValue)}`}</Tex></p>
            )}
            <p className="sd-small-note">
              {mode === "permutation"
                ? "Real-world cue: medals (gold, silver, bronze), elected officers, rankings, or passcodes—different positions or roles make order matter."
                : "Real-world cue: committees, teams with equal roles, pizza toppings, or a hand of cards—swapping selected members does not change the group."}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
