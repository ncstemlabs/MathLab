"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { SectionHeader } from "@/components/lesson/stats/ui";
import {
  combinationBig,
  factorialBig,
  factorialProductText,
  formatBigInt,
  formatDecimal,
  formatPercent,
  fractionText,
  permutationBig,
  probabilityFromCounts,
  reduceFraction,
} from "@/lib/probability";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function StepControl({
  label,
  value,
  min,
  max,
  onChange,
  testId,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  testId?: string;
}) {
  return (
    <div className="cp-control">
      <span className="sd-field-label">{label}</span>
      <div className="cp-stepper" role="group" aria-label={label}>
        <button
          type="button"
          className="cp-step-btn"
          onClick={() => onChange(clamp(value - 1, min, max))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          data-testid={testId ? `${testId}-dec` : undefined}
        >
          −
        </button>
        <output className="cp-step-value" aria-live="polite" data-testid={testId}>
          {value}
        </output>
        <button
          type="button"
          className="cp-step-btn"
          onClick={() => onChange(clamp(value + 1, min, max))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          data-testid={testId ? `${testId}-inc` : undefined}
        >
          +
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 1 — basic probability from equally likely outcomes
   -------------------------------------------------------------------------- */

function EqualLikelyDerivation() {
  const [favorable, setFavorable] = useState<Set<number>>(() => new Set([2, 4, 6]));
  const faces = [1, 2, 3, 4, 5, 6];
  const count = favorable.size;
  const result = probabilityFromCounts(count, 6);
  const reduced = reduceFraction(count, 6) ?? { num: 0, den: 1 };

  const toggle = (face: number) => {
    setFavorable((current) => {
      const next = new Set(current);
      if (next.has(face)) next.delete(face);
      else next.add(face);
      return next;
    });
  };

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-1">
      <p className="sd-qc-label">Interactive derivation 1</p>
      <h3 className="panel-title">Basic probability from equally likely outcomes</h3>
      <p className="prose">
        <RichText text={String.raw`Start with a fair six-sided die. Each face is a separate outcome, and symmetry makes all six faces equally likely. If there are $k$ favorable faces, then each face contributes the same share, $\dfrac{1}{6}$, so $k$ faces contribute $\dfrac{k}{6}$. Choose which faces belong to event $A$:`} />
      </p>

      <div className="cp-face-grid" role="group" aria-label="Choose favorable outcomes for event A">
        {faces.map((face) => {
          const active = favorable.has(face);
          return (
            <button
              key={face}
              type="button"
              className={`cp-face-toggle${active ? " is-active" : ""}`}
              aria-pressed={active}
              aria-label={`Face ${face}${active ? ", favorable" : ", not favorable"}`}
              onClick={() => toggle(face)}
              data-testid={`derive-face-${face}`}
            >
              {face}
            </button>
          );
        })}
        <button
          type="button"
          className="button button-ghost cp-small-button"
          onClick={() => setFavorable(new Set())}
          data-testid="derive-face-clear"
        >
          Clear
        </button>
        <button
          type="button"
          className="button button-soft cp-small-button"
          onClick={() => setFavorable(new Set(faces))}
          data-testid="derive-face-all"
        >
          Select all
        </button>
      </div>

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{String.raw`P(A) = \dfrac{\text{favorable outcomes}}{\text{total equally likely outcomes}} = \dfrac{${count}}{6} = \dfrac{${reduced.num}}{${reduced.den}}`}</Tex>
        </div>
        <div className="cp-live-chips">
          <span>Fraction <strong>{result.ok ? result.fraction : "—"}</strong></span>
          <span>Decimal <strong data-testid="derive-equal-decimal">{result.ok ? result.decimal : "—"}</strong></span>
          <span>Percent <strong>{result.ok ? result.percent : "—"}</strong></span>
          <span>Favorable faces <strong data-testid="derive-equal-count">{count}</strong> of 6</span>
        </div>
      </div>

      <p className="cp-explain" data-testid="derive-equal-explain">
        {count === 0
          ? "No faces are selected for A, so A is impossible: P(A) = 0."
          : count === 6
            ? "Every face is selected, so A is certain: P(A) = 1."
            : `The fraction is ${count}/6. All ${count} favorable faces share the total chance equally, giving ${result.ok ? result.fraction : ""} = ${result.ok ? result.decimal : ""} = ${result.ok ? result.percent : ""}. The denominator stays 6 because there are 6 equally likely faces in the sample space.`}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 2 — Fundamental Counting Principle from branching choices
   -------------------------------------------------------------------------- */

function FcpDerivation() {
  const [mains, setMains] = useState(3);
  const [sides, setSides] = useState(4);
  const [drinks, setDrinks] = useState(2);
  const total = mains * sides * drinks;

  const branchColumn = (label: string, count: number, variant: string) => (
    <div className={`cp-branch-col cp-branch-${variant}`}>
      <span className="cp-branch-col-label">{label}</span>
      <span className="cp-branch-col-count">{count} choices</span>
      <div className="cp-branch-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className="cp-branch-dot" />
        ))}
      </div>
    </div>
  );

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-2">
      <p className="sd-qc-label">Interactive derivation 2</p>
      <h3 className="panel-title">The Fundamental Counting Principle from branching choices</h3>
      <p className="prose">
        <RichText text="Build a meal: choose one main, then one side, then one drink. Start with a single starting point. It splits into $m$ branches for the main dish. Each of those branches splits again into $n$ branches for the side, and each of those splits into $p$ branches for the drink. Every complete path is one meal." />
      </p>

      <div className="cp-controls-row">
        <StepControl label="Main dishes (m)" value={mains} min={1} max={6} onChange={setMains} testId="derive-fcp-m" />
        <StepControl label="Side dishes (n)" value={sides} min={1} max={6} onChange={setSides} testId="derive-fcp-n" />
        <StepControl label="Drinks (p)" value={drinks} min={1} max={6} onChange={setDrinks} testId="derive-fcp-p" />
      </div>

      <div className="cp-branch-grid">
        {branchColumn("Main", mains, "main")}
        <span className="cp-branch-times" aria-hidden="true">×</span>
        {branchColumn("Side", sides, "side")}
        <span className="cp-branch-times" aria-hidden="true">×</span>
        {branchColumn("Drink", drinks, "drink")}
      </div>

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{String.raw`\text{Total meals} = m \times n \times p = ${mains} \times ${sides} \times ${drinks} = ${total}`}</Tex>
        </div>
        <p className="cp-explain" data-testid="derive-fcp-explain">
          First, there are {mains} branches after the main dish. Each of those {mains} choices gets {sides} side
          choices, giving {mains} × {sides} = {mains * sides} partial paths. Each partial path then gets {drinks}{" "}
          drink choices, so the total number of complete paths is {mains * sides} × {drinks} ={" "}
          <strong data-testid="derive-fcp-total">{total}</strong>. Multiplication works because every branch
          splits into the same number of new branches at the next independent stage.
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 3 — factorials as arrangements
   -------------------------------------------------------------------------- */

function FactorialDerivation() {
  const [n, setN] = useState(4);
  const result = factorialBig(n);
  const value = result.ok ? result.value : 0n;
  const positions = Array.from({ length: n }, (_, index) => ({
    position: index + 1,
    choices: n - index,
  }));

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-3">
      <p className="sd-qc-label">Interactive derivation 3</p>
      <h3 className="panel-title">Factorials as the number of arrangements</h3>
      <p className="prose">
        <RichText text="Arrange $n$ different objects in a row. Fill the first position first: any of the $n$ objects can go there. Then the second position has $n-1$ objects left, the third has $n-2$, and so on. The last position has exactly 1 object left. By the Fundamental Counting Principle, multiply the choices at every position." />
      </p>

      <div className="cp-controls-row">
        <StepControl label="Number of objects (n)" value={n} min={0} max={6} onChange={setN} testId="derive-fact-n" />
      </div>

      {n === 0 ? (
        <div className="cp-empty-note" data-testid="derive-fact-empty">
          There are no positions to fill. There is exactly <strong>1</strong> way to arrange nothing: the empty
          arrangement. So 0! = 1.
        </div>
      ) : (
        <div className="cp-position-flow" aria-label={`Choice counts for arranging ${n} objects`}>
          {positions.map((item, index) => (
            <div key={item.position} className="cp-position-box">
              <span className="cp-position-label">Position {item.position}</span>
              <strong className="cp-position-choices">{item.choices}</strong>
              <span className="cp-position-sub">choices</span>
              {index < positions.length - 1 && <span className="cp-position-times" aria-hidden="true">×</span>}
            </div>
          ))}
        </div>
      )}

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{`${factorialProductText(n)} = ${formatBigInt(value)}`}</Tex>
        </div>
        <div className="cp-live-chips">
          <span>Factorial <strong data-testid="derive-fact-value">{formatBigInt(value)}</strong></span>
          <span>{n} distinct objects arranged in order</span>
        </div>
        <p className="cp-explain" data-testid="derive-fact-explain">
          {n === 0
            ? "The empty product is 1, and the empty arrangement gives the same answer. This convention makes 1! = 1 × 0! = 1 and keeps P(n, n) = n! and C(n, 0) = 1 consistent."
            : `The first position has ${n} choices. After filling it, ${n - 1} choices remain for the next position, and the choice count drops by 1 each step until the final position has 1 choice. Multiplying gives ${n}! = ${Array.from({ length: n }, (_, index) => n - index).join(" × ")} = ${formatBigInt(value)} different arrangements.`}
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 4 — permutation formula
   -------------------------------------------------------------------------- */

function PermutationDerivation() {
  const [n, setN] = useState(5);
  const [r, setR] = useState(2);
  const result = permutationBig(n, r);
  const value = result.ok ? result.value : 0n;
  const factors = Array.from({ length: r }, (_, index) => n - index);
  const remaining = n - r;

  const changeN = (next: number) => {
    const clamped = clamp(next, 1, 8);
    setN(clamped);
    setR((current) => Math.min(current, clamped));
  };

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-4">
      <p className="sd-qc-label">Interactive derivation 4</p>
      <h3 className="panel-title">The permutation formula from ordered positions</h3>
      <p className="prose">
        <RichText text="Now arrange only $r$ of the $n$ objects in order. Fill $r$ positions one by one. The first position has $n$ choices; the second has $n-1$; the third has $n-2$. The final, $r$-th position has $n-r+1$ choices. There are exactly $r$ factors, so the product stops after $r$ steps." />
      </p>

      <div className="cp-controls-row">
        <StepControl label="Total objects (n)" value={n} min={1} max={8} onChange={changeN} testId="derive-perm-n" />
        <StepControl
          label="Objects arranged (r)"
          value={r}
          min={0}
          max={n}
          onChange={(next) => setR(clamp(next, 0, n))}
          testId="derive-perm-r"
        />
      </div>

      {r === 0 ? (
        <div className="cp-empty-note" data-testid="derive-perm-empty">
          No positions are filled. There is exactly one empty arrangement, so P({n}, 0) = 1.
        </div>
      ) : (
        <div className="cp-slot-grid" aria-label={`${r} ordered positions filled from ${n} objects`}>
          {factors.map((choices, index) => (
            <div key={index} className="cp-slot-box">
              <span className="cp-slot-label">Position {index + 1}</span>
              <strong className="cp-slot-choices">{choices}</strong>
              <span className="cp-slot-sub">choices</span>
            </div>
          ))}
          {remaining > 0 && (
            <div className="cp-slot-leftover">
              <span>{remaining} object{remaining === 1 ? "" : "s"} not arranged</span>
            </div>
          )}
        </div>
      )}

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{String.raw`P(${n},${r}) = \dfrac{${n}!}{(${n}-${r})!} = \dfrac{${n}!}{${n - r}!} = ${r === 0 ? "1" : factors.join(" \\times ")} = ${formatBigInt(value)}`}</Tex>
        </div>
        <div className="cp-live-chips">
          <span>P({n}, {r}) <strong data-testid="derive-perm-value">{formatBigInt(value)}</strong></span>
          <span>{r} factor{r === 1 ? "" : "s"} in the product</span>
        </div>
        <p className="cp-explain" data-testid="derive-perm-explain">
          {r === 0
            ? "With r = 0, no object is selected for an ordered position. There is one way to do nothing, so P(n, 0) = 1."
            : r === n
              ? `All ${n} objects are arranged, so every object is used. The product runs from ${n} down to 1, giving ${n}! = ${formatBigInt(value)}. In the formula, the denominator is 0! = 1, so dividing by 1 leaves n!.`
              : `The ordered product has ${r} factors: ${factors.join(" × ")} = ${formatBigInt(value)}. In the factorial form, ${n}! and ${n - r}! share the factors from ${n - r} down to 1; canceling them leaves exactly those ${r} factors. The ${remaining} object${remaining === 1 ? "" : "s"} not arranged are not part of the ordered selection.`}
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 5 — combination formula by removing repeated arrangements
   -------------------------------------------------------------------------- */

function CombinationDerivation() {
  const [n, setN] = useState(5);
  const [r, setR] = useState(2);
  const permResult = permutationBig(n, r);
  const combResult = combinationBig(n, r);
  const factResult = factorialBig(r);
  const permValue = permResult.ok ? permResult.value : 0n;
  const combValue = combResult.ok ? combResult.value : 0n;
  const factValue = factResult.ok ? factResult.value : 1n;

  const changeN = (next: number) => {
    const clamped = clamp(next, 2, 8);
    setN(clamped);
    setR((current) => Math.min(current, clamped));
  };

  const edgeMessage =
    r === 0
      ? "Selecting nothing gives one empty combination: C(n, 0) = 1. Here 0! = 1, so dividing P(n, 0) = 1 by 0! leaves 1."
      : r === n
        ? "Selecting all n objects gives one combination: the whole set. Here P(n, n) = n! and r! = n!, so C(n, n) = 1."
        : `Each unordered group of ${r} objects can be listed in ${r}! = ${formatBigInt(factValue)} different orders. The permutation count P(${n}, ${r}) = ${formatBigInt(permValue)} counts every group ${r}! times, so divide by ${formatBigInt(factValue)} to count each group once: C(${n}, ${r}) = ${formatBigInt(permValue)} ÷ ${formatBigInt(factValue)} = ${formatBigInt(combValue)}.`;

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-5">
      <p className="sd-qc-label">Interactive derivation 5</p>
      <h3 className="panel-title">The combination formula by removing repeated arrangements</h3>
      <p className="prose">
        <RichText text="A combination is a selection without order. Start with permutations of $r$ objects from $n$, which count ordered selections. Pick any one unordered group of $r$ objects. It can be arranged in $r!$ different orders, and $P(n,r)$ counts all of them. Since a combination should count the group only once, divide $P(n,r)$ by $r!$." />
      </p>

      <div className="cp-controls-row">
        <StepControl label="Total objects (n)" value={n} min={2} max={8} onChange={changeN} testId="derive-comb-n" />
        <StepControl
          label="Objects selected (r)"
          value={r}
          min={0}
          max={n}
          onChange={(next) => setR(clamp(next, 0, n))}
          testId="derive-comb-r"
        />
      </div>

      <div className="cp-collapse-grid">
        <div className="info-card cp-collapse-card">
          <span className="pill pill-soft">Step 1 · Ordered selections</span>
          <p className="cp-collapse-label">P({n}, {r})</p>
          <strong className="cp-collapse-value" data-testid="derive-comb-perm">{formatBigInt(permValue)}</strong>
          <p className="sd-small-note">Each group of {r || "r"} is counted in every possible order.</p>
        </div>
        <div className="cp-collapse-op" aria-hidden="true">÷</div>
        <div className="info-card cp-collapse-card">
          <span className="pill pill-soft">Step 2 · Orders per group</span>
          <p className="cp-collapse-label">{r}! </p>
          <strong className="cp-collapse-value" data-testid="derive-comb-fact">{formatBigInt(factValue)}</strong>
          <p className="sd-small-note">{r === 0 ? "0! = 1: the empty ordering." : `${r} selected objects can be ordered in ${r}! ways.`}</p>
        </div>
        <div className="cp-collapse-op" aria-hidden="true">=</div>
        <div className="info-card cp-collapse-card is-result">
          <span className="pill pill-accent">Result · Unordered groups</span>
          <p className="cp-collapse-label">C({n}, {r})</p>
          <strong className="cp-collapse-value" data-testid="derive-comb-value">{formatBigInt(combValue)}</strong>
          <p className="sd-small-note">Each group is now counted exactly once.</p>
        </div>
      </div>

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{String.raw`C(${n},${r}) = \dfrac{${n}!}{${r}!\,(${n}-${r})!} = \dfrac{P(${n},${r})}{${r}!} = \dfrac{${formatBigInt(permValue)}}{${formatBigInt(factValue)}} = ${formatBigInt(combValue)}`}</Tex>
        </div>
        <p className="cp-explain" data-testid="derive-comb-explain">{edgeMessage}</p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 6 — complement rule
   -------------------------------------------------------------------------- */

function ComplementDerivation() {
  const [total, setTotal] = useState(10);
  const [favorable, setFavorable] = useState(3);

  const changeTotal = (next: number) => {
    const clamped = clamp(next, 2, 12);
    setTotal(clamped);
    setFavorable((current) => Math.min(current, clamped));
  };
  const changeFavorable = (next: number) => setFavorable(clamp(next, 0, total));

  const p = favorable / total;
  const complementCount = total - favorable;
  const pComp = 1 - p;
  const favWidth = p * 100;
  const compWidth = pComp * 100;

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-6">
      <p className="sd-qc-label">Interactive derivation 6</p>
      <h3 className="panel-title">The complement rule by splitting the sample space</h3>
      <p className="prose">
        <RichText text={String.raw`Every outcome is either in event $A$ or outside it, in $A^{\complement}$. There is no third option and no overlap. So the probability of the whole sample space, 1, is exactly $P(A) + P(A^{\complement})$. Subtract $P(A)$ from both sides.`} />
      </p>

      <div className="cp-controls-row">
        <StepControl label="Total equally likely outcomes" value={total} min={2} max={12} onChange={changeTotal} testId="derive-comp-n" />
        <StepControl label="Favorable outcomes in A" value={favorable} min={0} max={total} onChange={changeFavorable} testId="derive-comp-k" />
      </div>

      <div className="cp-complement-bar cp-complement-live" role="img" aria-label={`Event A has ${favorable} of ${total} outcomes. Its complement has ${complementCount} of ${total} outcomes.`}>
        {favWidth > 0 && (
          <div className="cp-complement-a" style={{ width: `${favWidth}%` }}>
            {favWidth >= 12 ? `A · ${formatPercent(p, 1)}` : ""}
          </div>
        )}
        {compWidth > 0 && (
          <div className="cp-complement-not" style={{ width: `${compWidth}%` }}>
            {compWidth >= 12 ? `Aᶜ · ${formatPercent(pComp, 1)}` : ""}
          </div>
        )}
      </div>

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{String.raw`P(A^{\complement}) = 1 - P(A) = 1 - \dfrac{${favorable}}{${total}} = \dfrac{${complementCount}}{${total}} = ${fractionText(complementCount, total)}`}</Tex>
        </div>
        <div className="cp-live-chips">
          <span>A favorable <strong data-testid="derive-comp-fav">{favorable}</strong></span>
          <span>Aᶜ favorable <strong data-testid="derive-comp-other">{complementCount}</strong></span>
          <span>P(A) <strong>{fractionText(favorable, total)} = {formatDecimal(p, 4)}</strong></span>
          <span>P(Aᶜ) <strong data-testid="derive-comp-value">{fractionText(complementCount, total)} = {formatDecimal(pComp, 4)}</strong></span>
        </div>
        <p className="cp-explain" data-testid="derive-comp-explain">
          {favorable === 0
            ? "A has 0 favorable outcomes, so A is impossible: P(A) = 0. Its complement contains all outcomes, so Aᶜ is certain: P(Aᶜ) = 1 − 0 = 1."
            : favorable === total
              ? "A contains every outcome, so A is certain: P(A) = 1. Its complement contains no outcomes, so Aᶜ is impossible: P(Aᶜ) = 1 − 1 = 0."
              : `The sample space has ${total} outcomes and total probability 1. Event A takes ${favorable} of them, with probability ${fractionText(favorable, total)}. The remaining ${complementCount} outcomes form Aᶜ, with probability 1 − ${fractionText(favorable, total)} = ${fractionText(complementCount, total)} = ${formatDecimal(pComp, 4)}.`}
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 7 — addition rule through overlap
   -------------------------------------------------------------------------- */

interface AdditionCounts {
  a: number;
  b: number;
  overlap: number;
}

function AdditionDerivation() {
  const N = 20;
  const [counts, setCounts] = useState<AdditionCounts>({ a: 11, b: 8, overlap: 3 });

  const update = (patch: Partial<AdditionCounts>) => {
    setCounts((prev) => {
      const a = clamp(patch.a ?? prev.a, 0, N);
      const b = clamp(patch.b ?? prev.b, 0, N);
      const minOverlap = Math.max(0, a + b - N);
      const maxOverlap = Math.min(a, b);
      const overlap = clamp(patch.overlap ?? prev.overlap, minOverlap, maxOverlap);
      return { a, b, overlap };
    });
  };

  const { a, b, overlap } = counts;
  const onlyA = a - overlap;
  const onlyB = b - overlap;
  const union = a + b - overlap;
  const neither = N - union;
  const minOverlap = Math.max(0, a + b - N);
  const maxOverlap = Math.min(a, b);
  const pUnion = union / N;
  const segments = [
    { key: "onlyA", label: "Only A", count: onlyA, className: "cp-union-a" },
    { key: "both", label: "A ∩ B", count: overlap, className: "cp-union-both" },
    { key: "onlyB", label: "Only B", count: onlyB, className: "cp-union-b" },
    { key: "neither", label: "Neither", count: neither, className: "cp-union-neither" },
  ];

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-7">
      <p className="sd-qc-label">Interactive derivation 7</p>
      <h3 className="panel-title">The addition rule by removing double-counted overlap</h3>
      <p className="prose">
        <RichText text="Take a group of 20 equally likely outcomes. Count the outcomes in event $A$, then count the outcomes in event $B$. If some outcomes are in both events, adding the two counts counts those outcomes twice: once in $A$ and once in $B$. To count the union once, subtract the overlap once." />
      </p>

      <div className="cp-controls-row">
        <StepControl label="Outcomes in A" value={a} min={0} max={N} onChange={(next) => update({ a: next })} testId="derive-add-a" />
        <StepControl label="Outcomes in B" value={b} min={0} max={N} onChange={(next) => update({ b: next })} testId="derive-add-b" />
        <StepControl
          label="Overlap A ∩ B"
          value={overlap}
          min={minOverlap}
          max={maxOverlap}
          onChange={(next) => update({ overlap: next })}
          testId="derive-add-overlap"
        />
      </div>
      <p className="sd-small-note">
        The explorer keeps the counts valid: the overlap cannot exceed either event, and the union cannot
        exceed the {N} total outcomes. The overlap is limited to {minOverlap}–{maxOverlap} for the current
        event counts.
      </p>

      <div className="cp-union-bar" role="img" aria-label={`20 outcomes: ${onlyA} only in A, ${overlap} in both A and B, ${onlyB} only in B, and ${neither} in neither.`}>
        {segments.map((segment) =>
          segment.count > 0 ? (
            <div
              key={segment.key}
              className={`cp-union-segment ${segment.className}`}
              style={{ width: `${(segment.count / N) * 100}%` }}
              title={`${segment.label}: ${segment.count}`}
            >
              {segment.count / N >= 0.11 ? `${segment.label} · ${segment.count}` : ""}
            </div>
          ) : null,
        )}
      </div>
      <div className="cp-union-legend">
        {segments.map((segment) => (
          <span key={segment.key}><i className={segment.className} aria-hidden="true" />{segment.label}: <strong data-testid={`derive-add-${segment.key}`}>{segment.count}</strong></span>
        ))}
      </div>

      <div className="cp-live-panel" aria-live="polite">
        <div className="cp-live-formula">
          <Tex>{String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \dfrac{${a}}{${N}} + \dfrac{${b}}{${N}} - \dfrac{${overlap}}{${N}} = \dfrac{${union}}{${N}} = ${fractionText(union, N)}`}</Tex>
        </div>
        <div className="cp-live-chips">
          <span>A + B <strong>{a + b}</strong></span>
          <span>Minus overlap <strong>− {overlap}</strong></span>
          <span>Union <strong data-testid="derive-add-union">{union}</strong> of {N}</span>
          <span>P(A ∪ B) <strong data-testid="derive-add-value">{fractionText(union, N)} = {formatDecimal(pUnion, 4)} = {formatPercent(pUnion, 1)}</strong></span>
        </div>
        <p className="cp-explain" data-testid="derive-add-explain">
          {overlap === 0
            ? `The overlap is 0, so A and B are mutually exclusive in this example. Adding ${a} + ${b} = ${union} counts each outcome once, and the addition rule simplifies to P(A ∪ B) = P(A) + P(B).`
            : `Adding A and B gives ${a} + ${b} = ${a + b}, but that counts the ${overlap} outcome${overlap === 1 ? "" : "s"} in the overlap twice. Subtracting the overlap once gives ${a} + ${b} − ${overlap} = ${union} outcomes in A ∪ B. Dividing by ${N} gives P(A ∪ B) = ${fractionText(union, N)}. The intersection itself has probability ${fractionText(overlap, N)}.`}
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 8 — conditional probability from a restricted sample space
   -------------------------------------------------------------------------- */

type CondEvent = "M" | "S";
type CondCondition = "none" | CondEvent;

const COND_COUNTS = {
  both: 6,
  onlyM: 2,
  onlyS: 4,
  neither: 8,
  total: 20,
};

function studentFlags(index: number): { inM: boolean; inS: boolean } {
  if (index < 6) return { inM: true, inS: true };
  if (index < 8) return { inM: true, inS: false };
  if (index < 12) return { inM: false, inS: true };
  return { inM: false, inS: false };
}

function ConditionalDerivation() {
  const [target, setTarget] = useState<CondEvent>("M");
  const [condition, setCondition] = useState<CondCondition>("S");

  const targetName = target === "M" ? "studies music" : "plays a sport";
  const targetSymbol = target;
  const conditionSymbol = condition === "M" ? "M" : "S";
  const conditionName = condition === "M" ? "studies music" : "plays a sport";
  const nTarget = target === "M" ? 8 : 10;
  const nCondition = condition === "none" ? COND_COUNTS.total : condition === "M" ? 8 : 10;
  const nBoth = condition === "none" ? nTarget : target === condition ? nCondition : COND_COUNTS.both;
  const pUnconditioned = nTarget / COND_COUNTS.total;
  const pConditioned = nBoth / nCondition;
  const pTargetAndCondition = nBoth / COND_COUNTS.total;
  const pCondition = nCondition / COND_COUNTS.total;

  const students = Array.from({ length: COND_COUNTS.total }, (_, index) => {
    const flags = studentFlags(index);
    const inTarget = target === "M" ? flags.inM : flags.inS;
    const inCondition = condition === "none" ? true : condition === "M" ? flags.inM : flags.inS;
    return { index, inTarget, inCondition, flags };
  });

  return (
    <div className="sd-derive-card cp-derive-card" data-testid="derive-8">
      <p className="sd-qc-label">Interactive derivation 8</p>
      <h3 className="panel-title">Conditional probability from a restricted sample space</h3>
      <p className="prose">
        <RichText text="A class of 20 students answered two questions. Event $M$: studies music (8 students). Event $S$: plays a sport (10 students). Six students do both, so 2 study music only, 4 play a sport only, and 8 do neither. Choose a target event and, optionally, a condition you know has occurred." />
      </p>

      <div className="cp-choice-groups">
        <div className="cp-choice-group" role="group" aria-label="Choose target event A">
          <span className="sd-field-label">Target event A</span>
          <div className="cp-chip-row">
            <button type="button" className={`sd-chip${target === "M" ? " is-active" : ""}`} aria-pressed={target === "M"} onClick={() => setTarget("M")} data-testid="derive-cond-target-M">
              M · Music
            </button>
            <button type="button" className={`sd-chip${target === "S" ? " is-active" : ""}`} aria-pressed={target === "S"} onClick={() => setTarget("S")} data-testid="derive-cond-target-S">
              S · Sport
            </button>
          </div>
        </div>
        <div className="cp-choice-group" role="group" aria-label="Choose known condition B">
          <span className="sd-field-label">Known condition B</span>
          <div className="cp-chip-row">
            <button type="button" className={`sd-chip${condition === "none" ? " is-active" : ""}`} aria-pressed={condition === "none"} onClick={() => setCondition("none")} data-testid="derive-cond-none">
              No condition
            </button>
            <button type="button" className={`sd-chip${condition === "S" ? " is-active" : ""}`} aria-pressed={condition === "S"} onClick={() => setCondition("S")} data-testid="derive-cond-S">
              Given S · Sport
            </button>
            <button type="button" className={`sd-chip${condition === "M" ? " is-active" : ""}`} aria-pressed={condition === "M"} onClick={() => setCondition("M")} data-testid="derive-cond-M">
              Given M · Music
            </button>
          </div>
        </div>
      </div>

      <div className="cp-student-wrap">
        <div
          className="cp-student-grid"
          role="img"
          aria-label={`20 students. ${condition === "none" ? "No condition: all 20 students are in the sample space." : `Conditioned on ${conditionSymbol}: ${nCondition} students remain in the sample space, and ${nBoth} of them are in ${targetSymbol}.`}`}
        >
          {students.map((student) => {
            const isOutside = condition !== "none" && !student.inCondition;
            const isFavorable = student.inCondition && student.inTarget;
            const stateClass = isOutside
              ? " is-outside"
              : isFavorable
                ? " is-favorable"
                : " is-in-space";
            return <span key={student.index} className={`cp-student-dot${stateClass}`} />;
          })}
        </div>
        <div className="cp-student-legend">
          <span><i className="cp-dot-key is-favorable" aria-hidden="true" />{condition === "none" ? "In target A" : "In A and known B"}: <strong>{nBoth}</strong></span>
          <span><i className="cp-dot-key is-in-space" aria-hidden="true" />{condition === "none" ? "Outside A" : "In B but not A"}: <strong>{nCondition - nBoth}</strong></span>
          <span><i className="cp-dot-key is-outside" aria-hidden="true" />Outside known B (removed): <strong>{COND_COUNTS.total - nCondition}</strong></span>
        </div>
      </div>

      <div className="cp-live-panel" aria-live="polite">
        {condition === "none" ? (
          <>
            <div className="cp-live-formula">
              <Tex>{String.raw`P(${targetSymbol}) = \dfrac{${nTarget}}{${COND_COUNTS.total}} = ${fractionText(nTarget, COND_COUNTS.total)} = ${formatDecimal(pUnconditioned, 4)}`}</Tex>
            </div>
            <p className="cp-explain">
              No condition is given, so the sample space is all {COND_COUNTS.total} students. {nTarget} of them{" "}
              {targetName}, so P({targetSymbol}) = {fractionText(nTarget, COND_COUNTS.total)} = {formatPercent(pUnconditioned, 1)}.
              Now choose a condition to see how the sample space shrinks.
            </p>
          </>
        ) : (
          <>
            <div className="cp-live-formula">
              <Tex>{String.raw`P(${targetSymbol} \mid ${conditionSymbol}) = \dfrac{P(${targetSymbol} \cap ${conditionSymbol})}{P(${conditionSymbol})} = \dfrac{${nBoth}/${COND_COUNTS.total}}{${nCondition}/${COND_COUNTS.total}} = \dfrac{${nBoth}}{${nCondition}} = ${fractionText(nBoth, nCondition)} = ${formatDecimal(pConditioned, 4)}`}</Tex>
            </div>
            <div className="cp-live-chips">
              <span>New sample space <strong data-testid="derive-cond-denominator">{nCondition}</strong> students</span>
              <span>Favorable inside it <strong data-testid="derive-cond-numerator">{nBoth}</strong></span>
              <span>P({targetSymbol} | {conditionSymbol}) <strong data-testid="derive-cond-value">{fractionText(nBoth, nCondition)} = {formatDecimal(pConditioned, 4)} = {formatPercent(pConditioned, 1)}</strong></span>
            </div>
            <p className="cp-explain" data-testid="derive-cond-explain">
              Knowing {conditionSymbol} ({conditionName}) removes the {COND_COUNTS.total - nCondition} students
              outside that event. Only {nCondition} students remain possible, so the new denominator is{" "}
              {nCondition}, not {COND_COUNTS.total}. Inside that restricted space, {nBoth} students also{" "}
              {targetName}. So P({targetSymbol} | {conditionSymbol}) = {nBoth}/{nCondition} ={" "}
              {fractionText(nBoth, nCondition)} = {formatDecimal(pConditioned, 4)}. Using the original
              probabilities instead gives ({nBoth}/{COND_COUNTS.total}) ÷ ({nCondition}/{COND_COUNTS.total}) =
              ({formatDecimal(pTargetAndCondition, 4)}) ÷ ({formatDecimal(pCondition, 4)}), which is the same
              fraction. Without the condition, P({targetSymbol}) was {fractionText(nTarget, COND_COUNTS.total)} ={" "}
              {formatDecimal(pUnconditioned, 4)}; the condition changes the sample space and therefore the
              probability.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derive section
   -------------------------------------------------------------------------- */

export function ProbabilityDeriveSection() {
  return (
    <section className="lesson-section sd-section cp-section cp-derive-section" aria-labelledby="cp-derive-title">
      <SectionHeader
        id="cp-derive-title"
        eyebrow="10 — Derive"
        title="Where the Formulas Come From"
        lead="Formulas are easier to remember when they make sense. These eight interactive derivations build each rule from counting and the structure of the sample space. Change the values and watch the reasoning update."
      />
      <p className="prose cp-section-intro">
        Each walkthrough starts with a concrete experiment and shows why the formula must have its exact
        form. The goal is not to memorize symbols, but to be able to reconstruct them when you need them.
      </p>
      <EqualLikelyDerivation />
      <FcpDerivation />
      <FactorialDerivation />
      <PermutationDerivation />
      <CombinationDerivation />
      <ComplementDerivation />
      <AdditionDerivation />
      <ConditionalDerivation />
    </section>
  );
}
