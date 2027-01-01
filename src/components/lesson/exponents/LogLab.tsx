"use client";

import { useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ExpLogPlot, type SelectedPoint } from "@/components/graph/ExpLogPlot";
import { LogCalculator } from "@/components/lesson/exponents/LogCalculator";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  LAB_X_MAX,
  LAB_X_MIN,
  LAB_Y_MAX,
  LAB_Y_MIN,
  coordinateTex,
  formatNumber,
  inversePointPair,
  logBase,
  logTex,
  powerTex,
  roundedCoordinate,
  selectableExponents,
} from "@/lib/logs";

type LabTab = "explorer" | "inverse" | "bases" | "calculator";

const TABS: { id: LabTab; letter: string; label: string }[] = [
  { id: "explorer", letter: "A", label: "Graph explorer" },
  { id: "inverse", letter: "B", label: "Inverse functions" },
  { id: "bases", letter: "C", label: "Base comparison" },
  { id: "calculator", letter: "D", label: "Log calculator" },
];

const PRESETS = [
  { id: "two", name: "Base 2", short: "b = 2", value: 2 },
  { id: "e", name: "Base e", short: "b ≈ 2.718", value: Math.E },
  { id: "ten", name: "Base 10", short: "b = 10", value: 10 },
  { id: "half", name: "Base 0.5", short: "b = 0.5", value: 0.5 },
];

const SLIDER_MIN = 0.1;
const SLIDER_MAX = 10;

function validPair(base: number, selected: SelectedPoint | null) {
  if (!selected) return null;
  const pair = inversePointPair(base, selected.t);
  if (!Number.isFinite(pair.expY)) return null;
  if (pair.expX < LAB_X_MIN - 1e-9 || pair.expX > LAB_X_MAX + 1e-9) return null;
  if (pair.expY < LAB_Y_MIN - 1e-9 || pair.expY > LAB_Y_MAX + 1e-9) return null;
  return pair;
}

function BaseControls({
  base,
  onChange,
}: {
  base: number;
  onChange: (next: number) => void;
}) {
  const isE = base === Math.E;
  const valueTex = isE ? "e \\approx 2.718" : formatNumber(base, 2);
  const sliderValue = Number(Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, base)).toFixed(2));
  const percent = ((sliderValue - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;

  return (
    <div className="lab-controls">
      <div className="lab-controls-head">
        <div>
          <h3 className="panel-title">Base controls</h3>
          <p className="lab-controls-note">Both graphs use the same base b. Valid bases satisfy b &gt; 0 and b ≠ 1.</p>
        </div>
        <span className={`lab-status ${base > 1 ? "status-two" : "status-one"}`}>
          {base > 1 ? "Growth · b > 1" : "Decay · 0 < b < 1"}
        </span>
      </div>

      <div className="lab-presets" role="group" aria-label="Base presets">
        {PRESETS.map((preset) => {
          const active = Math.abs(base - preset.value) < 1e-9;
          return (
            <button
              key={preset.id}
              type="button"
              className={`preset-button${active ? " is-active" : ""}`}
              aria-pressed={active}
              onClick={() => onChange(preset.value)}
            >
              <span className="preset-name">{preset.name}</span>
              <span className="preset-short">{preset.short}</span>
            </button>
          );
        })}
        <button type="button" className="preset-reset" onClick={() => onChange(2)}>
          Reset to 2
        </button>
      </div>

      <div className="slider-row">
        <div className="slider-head">
          <div className="slider-name">
            <span className="slider-letter">b</span>
            <span className="slider-hint">Drag to choose a custom base</span>
          </div>
          <span className="slider-value" aria-hidden="true"><Tex>{`b = ${valueTex}`}</Tex></span>
        </div>
        <div className="slider-control">
          <span className="slider-bound" aria-hidden="true">0.1</span>
          <input
            type="range"
            className="slider-input"
            min={SLIDER_MIN}
            max={SLIDER_MAX}
            step={0.01}
            value={sliderValue}
            aria-label="Base b"
            aria-valuetext={isE ? "e, approximately 2.718" : formatNumber(base, 2)}
            onChange={(event) => {
              const raw = Number(event.target.value);
              if (Math.abs(raw - 1) < 0.005) {
                onChange(base >= 1 ? 0.99 : 1.01);
              } else {
                onChange(raw);
              }
            }}
            style={{ "--slider-pct": `${Math.min(100, Math.max(0, percent))}%` } as CSSProperties}
          />
          <span className="slider-bound" aria-hidden="true">10</span>
        </div>
        <p className="lab-controls-note">
          The slider skips b = 1. Base 1 is not allowed because 1 raised to any power is always 1, so it
          cannot produce a logarithm.
        </p>
      </div>
    </div>
  );
}

function SelectionReadout({
  base,
  selected,
}: {
  base: number;
  selected: SelectedPoint | null;
}) {
  const isE = base === Math.E;
  const pair = validPair(base, selected);
  if (!selected || !pair) {
    return (
      <div className="inverse-empty">
        <p className="inverse-empty-title">No point selected yet</p>
        <p className="rule-text">
          Click or tap near either curve, or use the point buttons below, to inspect a point and its
          mirror image.
        </p>
      </div>
    );
  }

  const t = pair.expX;
  const y = pair.expY;
  const tTex = coordinateTex(t);
  const yTex = coordinateTex(y);
  const yRounded = roundedCoordinate(y);
  const yIsExact = Math.abs(yRounded - y) <= 1e-9 * Math.max(1, Math.abs(y));

  const fEq = yIsExact
    ? `f(${tTex}) = ${powerTex(base, tTex, isE)} = ${yTex}`
    : `f(${tTex}) = ${powerTex(base, tTex, isE)} \\approx ${yTex}`;
  const gEq = yIsExact
    ? `g(${yTex}) = ${logTex(base, y, isE)} = ${tTex}`
    : `g(${yTex}) = ${logTex(base, yRounded, isE)} \\approx ${tTex}`;

  return (
    <div className="inverse-readout">
      <div className="inverse-pair-grid">
        <div className="inverse-point-card">
          <span className="inverse-point-tag">On f(x) = bˣ</span>
          <p className="inverse-point-coords"><Tex>{`(${tTex}, ${yTex})`}</Tex></p>
          <p className="inverse-point-eq"><Tex>{fEq}</Tex></p>
        </div>
        <div className="inverse-point-card">
          <span className="inverse-point-tag">On g(x) = log_b(x)</span>
          <p className="inverse-point-coords"><Tex>{`(${yTex}, ${tTex})`}</Tex></p>
          <p className="inverse-point-eq"><Tex>{gEq}</Tex></p>
        </div>
      </div>
      <p className="inverse-swap-note">
        <RichText
          text={`You picked a point on $${selected.side === "exp" ? "f(x) = b^x" : "g(x) = \\log_b(x)"}$. Its mirror image swaps the coordinates: $(a, b)$ on $f$ becomes $(b, a)$ on $g$.`}
        />
      </p>
    </div>
  );
}

function PointStepper({
  base,
  selected,
  onSelect,
  onClear,
}: {
  base: number;
  selected: SelectedPoint | null;
  onSelect: (point: SelectedPoint) => void;
  onClear: () => void;
}) {
  const options = useMemo(() => selectableExponents(base), [base]);
  const currentIndex = selected
    ? options.findIndex((t) => Math.abs(t - selected.t) < 1e-9)
    : -1;

  const move = (direction: -1 | 1) => {
    if (options.length === 0) return;
    if (currentIndex === -1) {
      let best = options[0];
      for (const t of options) {
        if (Math.abs(t - 1) < Math.abs(best - 1)) best = t;
      }
      onSelect({ side: "exp", t: best });
      return;
    }
    const nextIndex = Math.min(options.length - 1, Math.max(0, currentIndex + direction));
    if (nextIndex !== currentIndex) onSelect({ side: "exp", t: options[nextIndex] });
  };

  return (
    <div className="loglab-stepper">
      <button
        type="button"
        className="button button-ghost"
        onClick={() => move(-1)}
        disabled={currentIndex === 0}
        aria-label="Previous point on f of x"
      >
        ← Previous point
      </button>
      <button
        type="button"
        className="button button-ghost"
        onClick={() => move(1)}
        disabled={currentIndex === options.length - 1}
        aria-label="Next point on f of x"
      >
        Next point →
      </button>
      {selected && (
        <button type="button" className="button button-quiet loglab-clear" onClick={onClear}>
          Clear
        </button>
      )}
    </div>
  );
}

export function LogLab() {
  const [tab, setTab] = useState<LabTab>("explorer");
  const [base, setBase] = useState(2);
  const [selected, setSelected] = useState<SelectedPoint | null>(null);
  const tabRefs = useRef<Record<LabTab, HTMLButtonElement | null>>({
    explorer: null,
    inverse: null,
    bases: null,
    calculator: null,
  });

  const isE = base === Math.E;
  const bTex = isE ? "e" : formatNumber(base, 2);
  const fTex = isE
    ? "f(x) = e^x"
    : Number.isInteger(base)
      ? `f(x) = ${base}^x`
      : `f(x) = \\left(${formatNumber(base, 2)}\\right)^x`;
  const gTex = isE ? "g(x) = \\ln(x)" : `g(x) = \\log_{${formatNumber(base, 2)}}(x)`;

  const chooseBase = (next: number) => {
    setBase(next);
    setSelected(null);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const next = TABS[nextIndex];
    setTab(next.id);
    requestAnimationFrame(() => tabRefs.current[next.id]?.focus());
  };

  const handleSelect = (point: SelectedPoint) => setSelected(point);
  const clearSelection = () => setSelected(null);
  const showExample = () => {
    setBase(2);
    setSelected({ side: "exp", t: 3 });
  };

  const showIdentity = tab === "inverse";
  const showsGraph = tab !== "calculator";

  const dynamicBaseText =
    base > 1
      ? `Here $b = ${bTex}$ is greater than $1$. Each step of 1 to the right multiplies $f(x)$ by $${bTex}$, so $f(x) = b^x$ grows faster and faster. The logarithm $g(x) = \\log_b(x)$ also increases, but much more slowly: adding 1 to the input multiplies the argument by $${bTex}$, which adds just 1 to the logarithm.`
      : `Here $0 < b = ${bTex} < 1$, so the base is between $0$ and $1$. Each step of 1 to the right multiplies $f(x)$ by $${bTex}$, a number less than $1$: the graph of $f$ decays toward the x-axis. Because the base is less than $1$, $g(x) = \\log_b(x)$ is also a decreasing function.`;

  const halfNote =
    base === 0.5
      ? " For base 0.5, notice that $0.5 = 2^{-1}$. So $f(x) = 0.5^x = 2^{-x}$ is the reflection of $2^x$ across the y-axis, and $g(x) = \\log_{0.5}(x) = -\\log_2(x)$ is the reflection of $\\log_2(x)$ across the x-axis."
      : "";

  return (
    <section className="lesson-section loglab-section" aria-labelledby="lab-title">
      <header className="part-header">
        <p className="eyebrow">05 — Interactive Logarithm Lab</p>
        <h1 id="lab-title" className="part-title">Interactive Logarithm Lab</h1>
        <p className="part-lead">
          Change the base and watch <Tex>{"f(x) = b^x"}</Tex> and <Tex>{"g(x) = \\log_b(x)"}</Tex>{" "}
          move together. Select points to see the reflection across <Tex>{"y = x"}</Tex>, compare
          bases, and use the calculator to evaluate any logarithm step by step.
        </p>
      </header>

      <div className="subtab-bar loglab-tabs" role="tablist" aria-label="Logarithm lab sections">
        {TABS.map((item, index) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={`loglab-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`loglab-panel-${item.id}`}
              tabIndex={active ? 0 : -1}
              className={`subtab${active ? " is-active" : ""}`}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="subtab-index">{item.letter}</span>
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        id={`loglab-panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`loglab-tab-${tab}`}
        tabIndex={0}
        className="tab-panel loglab-panel"
      >
        {tab === "explorer" && (
          <>
            <div className="loglab-panel-head">
              <div className="part-label-row">
                <span className="part-letter">Part A</span>
                <h2 className="tab-title">Exponential and logarithmic graph explorer</h2>
              </div>
              <p className="tab-lead">
                Both graphs use the same base <Tex>{"b"}</Tex>. The blue curve is{" "}
                <Tex>{"f(x) = b^x"}</Tex> and the green curve is <Tex>{"g(x) = \\log_b(x)"}</Tex>.
                Click or tap near either curve to select a point and read its coordinates.
              </p>
            </div>
          </>
        )}

        {tab === "inverse" && (
          <>
            <div className="loglab-panel-head">
              <div className="part-label-row">
                <span className="part-letter">Part B</span>
                <h2 className="tab-title">Exponential and logarithmic functions are inverses</h2>
              </div>
              <p className="tab-lead">
                The dashed gold line is <Tex>{"y = x"}</Tex>. The two curves are reflections of each
                other across this line. Select a point on one curve and its mirror point lights up on
                the other.
              </p>
            </div>
            <div className="callout callout-accent">
              <span className="callout-mark" aria-hidden="true">↔</span>
              <div>
                <p className="callout-title">The key example: (3, 8) on y = 2ˣ and (8, 3) on y = log₂(x)</p>
                <p className="callout-text">
                  <RichText text="With base 2, the input $x = 3$ gives $y = 2^3 = 8$, so the point $(3, 8)$ lies on the exponential graph. The logarithm reverses the question: $\log_2(8) = 3$, so the point $(8, 3)$ lies on the logarithmic graph. Swap the coordinates and you move from one graph to the other. Use the example button below the graph to highlight this pair." />
                </p>
              </div>
            </div>
          </>
        )}

        {tab === "bases" && (
          <div className="loglab-panel-head">
            <div className="part-label-row">
              <span className="part-letter">Part C</span>
              <h2 className="tab-title">Compare different bases</h2>
            </div>
            <p className="tab-lead">
              Use the presets for base 2, base <Tex>{"e"}</Tex>, base 10, and base 0.5 to see what
              changes and what stays the same. Bases greater than 1 give growth; bases between 0 and 1
              give decay.
            </p>
          </div>
        )}

        {tab === "calculator" && (
          <>
            <div className="loglab-panel-head">
              <div className="part-label-row">
                <span className="part-letter">Part D</span>
                <h2 className="tab-title">Interactive logarithm calculator</h2>
              </div>
              <p className="tab-lead">
                Enter a base greater than 0 and not equal to 1, then enter a positive argument. The
                calculator shows the logarithm, the equivalent exponential equation, and the steps used
                to evaluate it.
              </p>
            </div>
            <LogCalculator />
          </>
        )}

        {showsGraph && (
          <>
            <div className="lab-grid loglab-grid">
              <div className="lab-left">
                <div className="lab-graph-card">
                  <div className="lab-graph-head">
                    <div className="loglab-graph-title">
                      <span className="canvas-eyebrow">Live graph · base {bTex}</span>
                      <p className="loglab-graph-equations">
                        <Tex>{fTex}</Tex>
                        <span className="loglab-equation-sep" aria-hidden="true">and</span>
                        <Tex>{gTex}</Tex>
                      </p>
                    </div>
                    <div className="canvas-legend" aria-hidden="true">
                      <span><i className="legend-dot dot-exp" />f(x) = bˣ</span>
                      <span><i className="legend-dot dot-log" />g(x) = log_b(x)</span>
                      {showIdentity && <span><i className="legend-line" />y = x</span>}
                      <span><i className="legend-dash" />asymptotes</span>
                    </div>
                  </div>
                  <ExpLogPlot
                    base={base}
                    showIdentity={showIdentity}
                    selected={selected}
                    onSelect={handleSelect}
                  />
                  <p className="loglab-graph-hint">
                    Click or tap near either curve to snap to a point. Dashed lines on the axes mark the
                    asymptotes: <Tex>{"y = 0"}</Tex> for <Tex>{"f"}</Tex> and <Tex>{"x = 0"}</Tex> for{" "}
                    <Tex>{"g"}</Tex>.
                  </p>
                </div>
              </div>

              <div className="lab-right">
                <BaseControls base={base} onChange={chooseBase} />

                {tab === "inverse" && (
                  <>
                    <div className="info-card inverse-card">
                      <div className="panel-title-row">
                        <h3 className="panel-title">Inverse readout</h3>
                        <span className="pill pill-soft">a ↔ b</span>
                      </div>
                      <SelectionReadout base={base} selected={selected} />
                      <PointStepper
                        base={base}
                        selected={selected}
                        onSelect={handleSelect}
                        onClear={clearSelection}
                      />
                      <button type="button" className="button button-soft loglab-example-button" onClick={showExample}>
                        Show the example: (3, 8) ↔ (8, 3)
                      </button>
                    </div>

                    <div className="explain-card">
                      <span className="explain-label">Why they are inverses</span>
                      <p className="explain-text">
                        <RichText text="Suppose $(p, q)$ lies on $f(x) = b^x$. Then $q = b^p$. Converting to logarithmic form gives $p = \log_b(q)$, which says that $(q, p)$ lies on $g(x) = \log_b(x)$. Swapping the two coordinates is exactly a reflection across the line $y = x$." />
                      </p>
                      <p className="explain-text">
                        <RichText text="The functions undo each other: $g(f(x)) = \log_b(b^x) = x$ for every real $x$, and $f(g(x)) = b^{\log_b(x)} = x$ for every $x > 0$. Their domain and range swap: $f$ has domain $(-\infty, \infty)$ and range $(0, \infty)$, while $g$ has domain $(0, \infty)$ and range $(-\infty, \infty)$." />
                      </p>
                      <p className="explain-text">
                        <RichText text="The dashed gold segment joining a point to its mirror image is perpendicular to $y = x$, and its midpoint lies on $y = x$." />
                      </p>
                    </div>
                  </>
                )}

                {tab === "explorer" && (
                  <>
                    <div className="info-card">
                      <div className="panel-title-row">
                        <h3 className="panel-title">Live readout</h3>
                        <span className={`lab-status ${base > 1 ? "status-two" : "status-one"}`}>
                          {base > 1 ? "Exponential growth" : "Exponential decay"}
                        </span>
                      </div>
                      <SelectionReadout base={base} selected={selected} />
                      <PointStepper
                        base={base}
                        selected={selected}
                        onSelect={handleSelect}
                        onClear={clearSelection}
                      />
                    </div>

                    <div className="explain-card">
                      <span className="explain-label">What changing the base does</span>
                      <p className="explain-text"><RichText text={dynamicBaseText} /></p>
                      <p className="explain-text">
                        <RichText text="Some features never change: every $f(x) = b^x$ passes through $(0, 1)$, every $g(x) = \log_b(x)$ passes through $(1, 0)$, the horizontal asymptote is $y = 0$, and the vertical asymptote is $x = 0$." />
                      </p>
                    </div>
                  </>
                )}

                {tab === "bases" && (
                  <>
                    <div className="explain-card">
                      <span className="explain-label">Growth or decay?</span>
                      <p className="explain-text">
                        <RichText text={dynamicBaseText + halfNote} />
                      </p>
                      <p className="explain-text">
                        <RichText text="Changing the base changes how steep the curves are. All exponential graphs pass through $(0, 1)$ and all logarithmic graphs pass through $(1, 0)$. The asymptotes $y = 0$ and $x = 0$ stay the same." />
                      </p>
                    </div>
                    <div className="info-card">
                      <div className="panel-title-row">
                        <h3 className="panel-title">Inspect a point</h3>
                      </div>
                      <SelectionReadout base={base} selected={selected} />
                      <PointStepper
                        base={base}
                        selected={selected}
                        onSelect={handleSelect}
                        onClear={clearSelection}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            {tab === "explorer" && (
              <div className="callout">
                <span className="callout-mark" aria-hidden="true">i</span>
                <div>
                  <p className="callout-title">Reading the graph</p>
                  <p className="callout-text">
                    <RichText text="Use the base controls or the slider to change $b$. Watch the exponential curve approach the horizontal asymptote $y = 0$ in one direction, and the logarithmic curve approach the vertical asymptote $x = 0$ in one direction. The graphs are defined for the valid bases only: $b > 0$ and $b \ne 1$." />
                  </p>
                </div>
              </div>
            )}

            {tab === "inverse" && (
              <div className="callout">
                <span className="callout-mark" aria-hidden="true">i</span>
                <div>
                  <p className="callout-title">Try it with the controls</p>
                  <p className="callout-text">
                    <RichText text="Pick the example button to set $b = 2$ and select $(3, 8)$ on $f(x) = 2^x$. The mirror point $(8, 3)$ appears on $g(x) = \log_2(x)$, with the coordinates shown in the readout. Change the base and the reflection updates immediately. You can also click directly near either curve." />
                  </p>
                </div>
              </div>
            )}

            {tab === "bases" && (
              <div className="info-card loglab-compare-card">
                <h3 className="panel-title">Comparing the four presets</h3>
                <p className="rule-text">
                  <RichText text="The table compares $f(x) = b^x$ and $g(x) = \log_b(x)$ for each preset base. The highlighted row matches the graph's current base." />
                </p>
                <div className="table-scroll">
                  <table className="compare-table">
                    <thead>
                      <tr>
                        <th scope="col">Base <Tex>{"b"}</Tex></th>
                        <th scope="col"><Tex>{"f(1) = b"}</Tex></th>
                        <th scope="col"><Tex>{"f(2) = b^2"}</Tex></th>
                        <th scope="col"><Tex>{"g(2) = \\log_b(2)"}</Tex></th>
                        <th scope="col"><Tex>{"g(10) = \\log_b(10)"}</Tex></th>
                        <th scope="col">Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRESETS.map((preset) => {
                        const b = preset.value;
                        const active = Math.abs(base - b) < 1e-9;
                        return (
                          <tr key={preset.id} className={active ? "is-active-row" : undefined}>
                            <th scope="row">
                              <Tex>{preset.id === "e" ? "e" : formatNumber(b, 2)}</Tex>
                              {active && <span className="sr-only"> (current base)</span>}
                            </th>
                            <td><Tex>{formatNumber(b, 4)}</Tex></td>
                            <td><Tex>{formatNumber(b * b, 4)}</Tex></td>
                            <td><Tex>{formatNumber(logBase(b, 2), 4)}</Tex></td>
                            <td><Tex>{formatNumber(logBase(b, 10), 4)}</Tex></td>
                            <td>{b > 1 ? "Growth: f increases, g increases" : "Decay: f decreases, g decreases"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="callout callout-accent">
                  <span className="callout-mark" aria-hidden="true">↗</span>
                  <div>
                    <p className="callout-title">What changes when the base changes?</p>
                    <p className="callout-text">
                      <RichText text="A larger base greater than 1 makes $f(x) = b^x$ grow faster for $x > 0$ and makes $g(x) = \log_b(x)$ grow more slowly for $x > 1$. Base $e \approx 2.718$ sits between 2 and 10: for $x > 1$, $2^x < e^x < 10^x$ and $\log_{10}(x) < \ln(x) < \log_2(x)$. Base 0.5 is less than 1, so both curves decrease. Since $0.5 = 2^{-1}$, it is the decay mirror of base 2." />
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
