"use client";

import { useId, useState, type CSSProperties } from "react";
import { RightTriangleDiagram } from "@/components/graph/RightTriangleDiagram";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { parseNumericAnswer } from "@/lib/quiz";
import {
  formatValue,
  pythagoreanHypotenuse,
  pythagoreanLeg,
  rightFromLegs,
} from "@/lib/trig";

/* --------------------------------------------------------------------------
   Square-area derivation
   -------------------------------------------------------------------------- */

const PROOF_STEPS = [
  "Start with a right triangle whose legs are 3 and 4. Its hypotenuse is 5.",
  "Build a square on the leg of length 3. Its area is 3² = 9 unit squares.",
  "Build a square on the leg of length 4. Its area is 4² = 16 unit squares.",
  "Add the two smaller areas: 9 + 16 = 25 unit squares.",
  "Build a square on the hypotenuse of length 5. Its area is 5² = 25 unit squares.",
  "The two smaller areas exactly fill the largest square, so a² + b² = c².",
];

const MAP = {
  x: (x: number) => 150 + x * 30,
  y: (y: number) => 240 - y * 30,
};

function PythagorasProof() {
  const [step, setStep] = useState(0);
  const { x: X, y: Y } = MAP;
  const leg3 = step >= 1;
  const leg4 = step >= 2;
  const hyp = step >= 4;
  const combined = step >= 3;

  const Halo = {
    stroke: "#0b1322",
    strokeWidth: 5,
    strokeLinejoin: "round" as const,
    style: { paintOrder: "stroke" as const },
  };

  return (
    <div className="trig-proof">
      <div className="dark-canvas trig-canvas-card">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Why a² + b² = c²</span>
          <span className="canvas-badge">Area proof · 3–4–5</span>
        </div>
        <svg
          viewBox="0 0 390 360"
          className="trig-proof-svg"
          role="img"
          aria-label={`A right triangle with a square of area 9 on the leg of length 3, a square of area 16 on the leg of length 4, and a square of area 25 on the hypotenuse of length 5. Step ${step + 1} of ${PROOF_STEPS.length}: ${PROOF_STEPS[step]}`}
        >
          {/* Square on the leg of length 3 (area 9) */}
          <polygon
            points={`${X(0)},${Y(0)} ${X(3)},${Y(0)} ${X(3)},${Y(-3)} ${X(0)},${Y(-3)}`}
            fill={leg3 ? "rgba(255, 181, 71, 0.2)" : "rgba(215, 227, 255, 0.03)"}
            stroke={leg3 ? "#ffb547" : "#9fb0cf"}
            strokeWidth={leg3 ? 2.6 : 1.8}
            strokeLinejoin="round"
          />
          {[1, 2].map((i) => (
            <g key={`grid3-${i}`} stroke="#ffb547" strokeWidth={1} opacity={leg3 ? 0.4 : 0.18}>
              <line x1={X(i)} y1={Y(0)} x2={X(i)} y2={Y(-3)} />
              <line x1={X(0)} y1={Y(-i)} x2={X(3)} y2={Y(-i)} />
            </g>
          ))}
          <text
            x={X(1.5)}
            y={Y(-1.5) + 4.5}
            textAnchor="middle"
            fontSize={14}
            fontWeight={750}
            fill={leg3 ? "#ffb547" : "#9fb0cf"}
            {...Halo}
          >
            3² = 9
          </text>

          {/* Square on the leg of length 4 (area 16) */}
          <polygon
            points={`${X(0)},${Y(0)} ${X(0)},${Y(4)} ${X(-4)},${Y(4)} ${X(-4)},${Y(0)}`}
            fill={leg4 ? "rgba(95, 168, 255, 0.2)" : "rgba(215, 227, 255, 0.03)"}
            stroke={leg4 ? "#5fa8ff" : "#9fb0cf"}
            strokeWidth={leg4 ? 2.6 : 1.8}
            strokeLinejoin="round"
          />
          {[1, 2, 3].map((i) => (
            <g key={`grid4-${i}`} stroke="#5fa8ff" strokeWidth={1} opacity={leg4 ? 0.4 : 0.18}>
              <line x1={X(-i)} y1={Y(0)} x2={X(-i)} y2={Y(4)} />
              <line x1={X(-4)} y1={Y(i)} x2={X(0)} y2={Y(i)} />
            </g>
          ))}
          <text
            x={X(-2)}
            y={Y(2) + 4.5}
            textAnchor="middle"
            fontSize={14}
            fontWeight={750}
            fill={leg4 ? "#5fa8ff" : "#9fb0cf"}
            {...Halo}
          >
            4² = 16
          </text>

          {/* Square on the hypotenuse (area 25) */}
          <polygon
            points={`${X(3)},${Y(0)} ${X(0)},${Y(4)} ${X(4)},${Y(7)} ${X(7)},${Y(3)}`}
            fill={hyp ? "rgba(61, 220, 151, 0.2)" : "rgba(215, 227, 255, 0.03)"}
            stroke={hyp ? "#3ddc97" : "#9fb0cf"}
            strokeWidth={hyp ? 2.8 : 1.8}
            strokeLinejoin="round"
          />
          <text
            x={X(3.5)}
            y={Y(3.5) + 4.5}
            textAnchor="middle"
            fontSize={15}
            fontWeight={780}
            fill={hyp ? "#3ddc97" : "#9fb0cf"}
            {...Halo}
          >
            5² = 25
          </text>

          {/* Right triangle */}
          <polygon
            points={`${X(0)},${Y(0)} ${X(3)},${Y(0)} ${X(0)},${Y(4)}`}
            fill="rgba(215, 227, 255, 0.08)"
            stroke="#eef3ff"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path
            d={`M ${X(0) + 14} ${Y(0)} L ${X(0) + 14} ${Y(0) - 14} L ${X(0)} ${Y(0) - 14}`}
            fill="none"
            stroke="#eef3ff"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={X(0)} cy={Y(0)} r={4.5} fill="#3ddc97" stroke="#0b1322" strokeWidth={1.6} />
          <circle cx={X(3)} cy={Y(0)} r={4.5} fill="#5fa8ff" stroke="#0b1322" strokeWidth={1.6} />
          <circle cx={X(0)} cy={Y(4)} r={4.5} fill="#ffb547" stroke="#0b1322" strokeWidth={1.6} />
          <text x={X(0) - 12} y={Y(1.4) + 4} textAnchor="end" fontSize={14} fontWeight={750} fill="#ffb547" {...Halo}>
            a
          </text>
          <text x={X(2.1)} y={Y(0) - 10} textAnchor="middle" fontSize={14} fontWeight={750} fill="#5fa8ff" {...Halo}>
            b
          </text>
          <text x={X(2.25)} y={Y(2.2)} textAnchor="end" fontSize={14} fontWeight={750} fill="#3ddc97" {...Halo}>
            c
          </text>

          {combined && (
            <text x={X(-0.5)} y={Y(6.75)} textAnchor="middle" fontSize={15} fontWeight={800} fill="#eef3ff" {...Halo}>
              9 + 16 = 25
            </text>
          )}
        </svg>
        <p className="trig-canvas-hint">
          Each small square in the grid is 1 square unit. The two leg squares contain 9 and 16
          squares; the hypotenuse square contains 25.
        </p>
      </div>

      <div className="trig-proof-steps">
        <div className="trig-proof-head">
          <span className="pill pill-accent">Derivation step {step + 1} of {PROOF_STEPS.length}</span>
        </div>
        <p className="trig-proof-explain" aria-live="polite">{PROOF_STEPS[step]}</p>
        <div className="eq-strip trig-proof-equation">
          <Tex display>
            {step < 3
              ? "a^2 + b^2 = c^2"
              : step === 3
                ? "3^2 + 4^2 = 9 + 16 = 25"
                : "3^2 + 4^2 = 5^2 \\;\\Rightarrow\\; a^2 + b^2 = c^2"}
          </Tex>
        </div>
        <div className="trig-proof-controls">
          <button
            type="button"
            className="button button-ghost"
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
          >
            Previous
          </button>
          <button
            type="button"
            className="button button-primary"
            disabled={step === PROOF_STEPS.length - 1}
            onClick={() => setStep((value) => Math.min(PROOF_STEPS.length - 1, value + 1))}
          >
            Next step
          </button>
        </div>
        <div className="trig-step-dots" role="group" aria-label="Choose a derivation step">
          {PROOF_STEPS.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`trig-step-dot${index === step ? " is-active" : ""}${index < step ? " is-done" : ""}`}
              aria-label={`Step ${index + 1}`}
              aria-pressed={index === step}
              onClick={() => setStep(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <p className="trig-proof-note">
          The square method works for any right triangle. If you cut the two leg squares into unit
          squares and rearrange them, they cover the square on the hypotenuse exactly. For a general
          right triangle this becomes <Tex>{"a^2 + b^2 = c^2"}</Tex>.
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Interactive Pythagorean laboratory
   -------------------------------------------------------------------------- */

type LabMode = "legs" | "sides";
type Unknown = "c" | "a" | "b";

const SIDE_PRESETS: Record<Unknown, { first: string; second: string; label: string }[]> = {
  c: [
    { first: "3", second: "4", label: "3-4-5" },
    { first: "6", second: "8", label: "6-8-10" },
    { first: "8", second: "15", label: "8-15-17" },
  ],
  a: [
    { first: "5", second: "13", label: "b = 5, c = 13" },
    { first: "9", second: "15", label: "b = 9, c = 15" },
  ],
  b: [
    { first: "7", second: "25", label: "a = 7, c = 25" },
    { first: "12", second: "20", label: "a = 12, c = 20" },
  ],
};

const INPUT_LABELS: Record<Unknown, [string, string]> = {
  c: ["Leg a", "Leg b"],
  a: ["Known leg b", "Hypotenuse c"],
  b: ["Known leg a", "Hypotenuse c"],
};

function PythagorasLab() {
  const idPrefix = useId().replace(/:/g, "");
  const [mode, setMode] = useState<LabMode>("legs");
  const [unknown, setUnknown] = useState<Unknown>("c");
  const [sidesA, setSidesA] = useState("3");
  const [sidesB, setSidesB] = useState("4");
  const [legA, setLegA] = useState(3);
  const [legB, setLegB] = useState(4);

  /* --- Mode 1: two legs on sliders --- */
  const tri = rightFromLegs(legA, legB)!;
  const c2 = legA * legA + legB * legB;
  const isWhole = Math.abs(tri.c - Math.round(tri.c)) < 1e-9;
  const pctA = ((legA - 1) / 11) * 100;
  const pctB = ((legB - 1) / 11) * 100;
  const legsFigure = (
    <RightTriangleDiagram
      a={tri.a}
      b={tri.b}
      reference="A"
      sideText={{
        a: formatValue(tri.a, 2),
        b: formatValue(tri.b, 2),
        c: formatValue(tri.c, 2),
      }}
      angleText={{ A: null, B: null }}
      highlight={{ hypotenuse: true }}
      width={440}
      height={264}
      ariaLabel={`A right triangle with legs ${formatValue(tri.a, 2)} and ${formatValue(tri.b, 2)} and hypotenuse ${formatValue(tri.c, 2)}.`}
    />
  );

  /* --- Mode 2: enter any two sides --- */
  const raw1 = mode === "sides" ? parseNumericAnswer(sidesA) : null;
  const raw2 = mode === "sides" ? parseNumericAnswer(sidesB) : null;
  const [label1, label2] = INPUT_LABELS[unknown];
  let sidesError: string | null = null;
  let result: { a: number; b: number; c: number; computed: number } | null = null;

  if (mode === "sides") {
    if (sidesA.trim() === "" || sidesB.trim() === "") {
      sidesError = "Enter both known side lengths.";
    } else if (raw1 === null || raw2 === null) {
      sidesError = "Enter a positive number for each known side, like 5 or 12.5.";
    } else if (raw1 <= 0 || raw2 <= 0) {
      sidesError = "Side lengths must be greater than zero.";
    } else if (unknown === "c") {
      const c = pythagoreanHypotenuse(raw1, raw2)!;
      result = { a: raw1, b: raw2, c, computed: c };
    } else {
      const knownLeg = raw1;
      const hyp = raw2;
      const missing = pythagoreanLeg(hyp, knownLeg);
      if (missing === null) {
        sidesError = `The hypotenuse must be strictly longer than the known leg. Here c = ${formatValue(hyp, 2)} must be greater than ${unknown === "a" ? "b" : "a"} = ${formatValue(knownLeg, 2)}. If they are equal, the triangle is flat, not a right triangle.`;
      } else if (unknown === "a") {
        result = { a: missing, b: knownLeg, c: hyp, computed: missing };
      } else {
        result = { a: knownLeg, b: missing, c: hyp, computed: missing };
      }
    }
  }

  const sidesFigure = result ? (
    <RightTriangleDiagram
      a={result.a}
      b={result.b}
      reference="A"
      sideText={{
        a: unknown === "a" ? `${formatValue(result.a, 2)} (a)` : formatValue(result.a, 2),
        b: unknown === "b" ? `${formatValue(result.b, 2)} (b)` : formatValue(result.b, 2),
        c: unknown === "c" ? `${formatValue(result.c, 2)} (c)` : formatValue(result.c, 2),
      }}
      angleText={{ A: null, B: null }}
      highlight={{ hypotenuse: unknown === "c" }}
      width={440}
      height={264}
      ariaLabel={`A right triangle with legs ${formatValue(result.a, 2)} and ${formatValue(result.b, 2)} and hypotenuse ${formatValue(result.c, 2)}.`}
    />
  ) : null;

  return (
    <div className="trig-pyth-lab">
      <div className="trig-mode-row" role="group" aria-label="Pythagorean laboratory mode">
        <button
          type="button"
          className={`geo-toggle trig-toggle${mode === "legs" ? " is-active" : ""}`}
          aria-pressed={mode === "legs"}
          onClick={() => setMode("legs")}
        >
          Two legs → hypotenuse
        </button>
        <button
          type="button"
          className={`geo-toggle trig-toggle${mode === "sides" ? " is-active" : ""}`}
          aria-pressed={mode === "sides"}
          onClick={() => setMode("sides")}
        >
          Any two sides → third side
        </button>
      </div>

      {mode === "legs" ? (
        <>
          <div className="trig-lab-two">
            <div className="dark-canvas trig-canvas-card">
              <div className="diagram-head">
                <span className="canvas-eyebrow">Pythagorean laboratory</span>
                <span className="canvas-badge">c² = a² + b²</span>
              </div>
              {legsFigure}
              <p className="trig-canvas-hint">
                Drag the sliders or use the arrow keys. The hypotenuse is recalculated from the two
                legs every time.
              </p>
            </div>

            <div className="trig-side-stack">
              <div className="lab-controls">
                <div className="slider-row">
                  <div className="slider-head">
                    <div className="slider-name">
                      <span className="slider-letter trig-tone-opposite">a</span>
                      <span className="slider-hint">Vertical leg</span>
                    </div>
                    <span className="slider-value" aria-hidden="true">{formatValue(legA, 2)}</span>
                  </div>
                  <div className="slider-control">
                    <span className="slider-bound" aria-hidden="true">1</span>
                    <input
                      type="range"
                      className="slider-input"
                      min={1}
                      max={12}
                      step={0.5}
                      value={legA}
                      aria-label="Length of leg a"
                      aria-valuetext={`${legA} units`}
                      onChange={(event) => setLegA(Number(event.target.value))}
                      style={{ "--slider-pct": `${pctA}%` } as CSSProperties}
                    />
                    <span className="slider-bound" aria-hidden="true">12</span>
                  </div>
                </div>
                <div className="slider-row">
                  <div className="slider-head">
                    <div className="slider-name">
                      <span className="slider-letter trig-tone-adjacent">b</span>
                      <span className="slider-hint">Horizontal leg</span>
                    </div>
                    <span className="slider-value" aria-hidden="true">{formatValue(legB, 2)}</span>
                  </div>
                  <div className="slider-control">
                    <span className="slider-bound" aria-hidden="true">1</span>
                    <input
                      type="range"
                      className="slider-input"
                      min={1}
                      max={12}
                      step={0.5}
                      value={legB}
                      aria-label="Length of leg b"
                      aria-valuetext={`${legB} units`}
                      onChange={(event) => setLegB(Number(event.target.value))}
                      style={{ "--slider-pct": `${pctB}%` } as CSSProperties}
                    />
                    <span className="slider-bound" aria-hidden="true">12</span>
                  </div>
                </div>
                <div className="trig-lab-presets" role="group" aria-label="Pythagorean triples">
                  {[
                    { a: 3, b: 4, label: "3-4-5" },
                    { a: 6, b: 8, label: "6-8-10" },
                    { a: 5, b: 12, label: "5-12-13" },
                    { a: 7, b: 9, label: "7-9 (not perfect)" },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className={`calc-example trig-chip-btn${legA === preset.a && legB === preset.b ? " is-active" : ""}`}
                      onClick={() => {
                        setLegA(preset.a);
                        setLegB(preset.b);
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="trig-calc-card" aria-live="polite">
                <p className="trig-calc-title">Step-by-step calculation</p>
                <ol className="trig-calc-steps">
                  <li>
                    <span className="trig-calc-label">Write the theorem</span>
                    <Tex display>{"c^2 = a^2 + b^2"}</Tex>
                  </li>
                  <li>
                    <span className="trig-calc-label">Substitute the legs</span>
                    <Tex display>{`c^2 = ${formatValue(legA, 2)}^2 + ${formatValue(legB, 2)}^2 = ${formatValue(legA * legA, 2)} + ${formatValue(legB * legB, 2)} = ${formatValue(c2, 2)}`}</Tex>
                  </li>
                  <li>
                    <span className="trig-calc-label">Take the positive square root</span>
                    <Tex display>{`c = \\sqrt{${formatValue(c2, 2)}} \\approx ${formatValue(tri.c, 3)}`}</Tex>
                  </li>
                </ol>
                <div className="trig-result-row">
                  <span className="trig-result-label">Hypotenuse c</span>
                  <strong className="trig-result-value trig-tone-hypotenuse">{formatValue(tri.c, 3)}</strong>
                </div>
                <p className="trig-calc-note">
                  {isWhole
                    ? "The result is a whole number, so the sides form a Pythagorean triple."
                    : "The result is not a whole number. The decimal is rounded to three places; the exact value is √" + formatValue(c2, 2) + "."}
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="trig-mode-row" role="group" aria-label="Choose the unknown side">
            {(
              [
                { id: "c" as const, label: "Find hypotenuse c" },
                { id: "a" as const, label: "Find leg a" },
                { id: "b" as const, label: "Find leg b" },
              ]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`geo-toggle trig-toggle${unknown === item.id ? " is-active" : ""}`}
                aria-pressed={unknown === item.id}
                onClick={() => setUnknown(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="trig-lab-two">
            <div className="dark-canvas trig-canvas-card">
              <div className="diagram-head">
                <span className="canvas-eyebrow">Enter any two known sides</span>
                <span className="canvas-badge">Solve for the third</span>
              </div>
              {sidesFigure ? (
                sidesFigure
              ) : (
                <div className="trig-canvas-placeholder" role="status">
                  <strong>No valid triangle yet.</strong>
                  <span>{sidesError ?? "Enter two positive side lengths to see the triangle."}</span>
                </div>
              )}
              <p className="trig-canvas-hint">
                The diagram is scaled to fit. The right angle stays at C and c is always the
                hypotenuse.
              </p>
            </div>

            <div className="trig-side-stack">
              <div className="lab-controls">
                <div className="trig-input-grid">
                  <div className="trig-field">
                    <label htmlFor={`${idPrefix}-side1`} className="numeric-label">{label1}</label>
                    <div className={`numeric-field${sidesError && raw1 === null ? " has-error" : ""}`}>
                      <input
                        id={`${idPrefix}-side1`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        value={sidesA}
                        onChange={(event) => setSidesA(event.target.value)}
                        aria-invalid={Boolean(sidesError && raw1 === null)}
                      />
                    </div>
                  </div>
                  <div className="trig-field">
                    <label htmlFor={`${idPrefix}-side2`} className="numeric-label">{label2}</label>
                    <div className={`numeric-field${sidesError && raw2 === null ? " has-error" : ""}`}>
                      <input
                        id={`${idPrefix}-side2`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        value={sidesB}
                        onChange={(event) => setSidesB(event.target.value)}
                        aria-invalid={Boolean(sidesError && raw2 === null)}
                      />
                    </div>
                  </div>
                </div>

                <div className="trig-lab-presets" role="group" aria-label="Example side lengths">
                  {SIDE_PRESETS[unknown].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className={`calc-example trig-chip-btn${sidesA === preset.first && sidesB === preset.second ? " is-active" : ""}`}
                      onClick={() => {
                        setSidesA(preset.first);
                        setSidesB(preset.second);
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <p className="lab-controls-note">
                  {unknown === "c"
                    ? "Both inputs are legs. The hypotenuse is always longer than either leg, so any two positive numbers work."
                    : `One input is a leg and the other is the hypotenuse. The hypotenuse must be strictly longer than the leg, or no right triangle exists.`}
                </p>
              </div>

              <div className={`trig-calc-card${sidesError ? " is-invalid" : ""}`} aria-live="polite">
                {sidesError ? (
                  <>
                    <p className="trig-calc-title">Check the input</p>
                    <p className="trig-input-error" role="alert">{sidesError}</p>
                    <p className="trig-calc-note">
                      A right triangle needs two positive side lengths, and its hypotenuse must be
                      the longest side.
                    </p>
                  </>
                ) : result ? (
                  <>
                    <p className="trig-calc-title">Step-by-step calculation</p>
                    <ol className="trig-calc-steps">
                      {unknown === "c" && raw1 !== null && raw2 !== null && (
                        <>
                          <li>
                            <span className="trig-calc-label">Write the theorem</span>
                            <Tex display>{"c^2 = a^2 + b^2"}</Tex>
                          </li>
                          <li>
                            <span className="trig-calc-label">Substitute the known legs</span>
                            <Tex display>{`c^2 = ${formatValue(raw1, 2)}^2 + ${formatValue(raw2, 2)}^2 = ${formatValue(raw1 * raw1 + raw2 * raw2, 2)}`}</Tex>
                          </li>
                          <li>
                            <span className="trig-calc-label">Take the positive square root</span>
                            <Tex display>{`c = \\sqrt{${formatValue(raw1 * raw1 + raw2 * raw2, 2)}} \\approx ${formatValue(result.c, 3)}`}</Tex>
                          </li>
                        </>
                      )}
                      {unknown !== "c" && raw1 !== null && raw2 !== null && (
                        <>
                          <li>
                            <span className="trig-calc-label">Rearrange the theorem for the missing leg</span>
                            <Tex display>{`${unknown}^2 = c^2 - ${unknown === "a" ? "b" : "a"}^2`}</Tex>
                          </li>
                          <li>
                            <span className="trig-calc-label">Substitute the known sides</span>
                            <Tex display>{`${unknown}^2 = ${formatValue(raw2, 2)}^2 - ${formatValue(raw1, 2)}^2 = ${formatValue(raw2 * raw2 - raw1 * raw1, 2)}`}</Tex>
                          </li>
                          <li>
                            <span className="trig-calc-label">Take the positive square root</span>
                            <Tex display>{`${unknown} = \\sqrt{${formatValue(raw2 * raw2 - raw1 * raw1, 2)}} \\approx ${formatValue(result.computed, 3)}`}</Tex>
                          </li>
                        </>
                      )}
                    </ol>
                    <div className="trig-result-row">
                      <span className="trig-result-label">
                        {unknown === "c" ? "Hypotenuse c" : `Leg ${unknown}`}
                      </span>
                      <strong className="trig-result-value trig-tone-hypotenuse">
                        {formatValue(result.computed, 3)}
                      </strong>
                    </div>
                    <p className="trig-calc-note">
                      Check: {formatValue(result.a, 3)}² + {formatValue(result.b, 3)}² ={" "}
                      {formatValue(result.a * result.a + result.b * result.b, 3)} ≈{" "}
                      {formatValue(result.c * result.c, 3)} = c².
                    </p>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Section shell
   -------------------------------------------------------------------------- */

export function PythagoreanSection() {
  return (
    <section className="lesson-section trig-section" aria-labelledby="pythagorean-title">
      <header className="part-header">
        <p className="eyebrow">02 — The Pythagorean Theorem</p>
        <h1 id="pythagorean-title" className="part-title">The Pythagorean Theorem</h1>
        <p className="part-lead">
          In every right triangle, the squares of the two legs add to the square of the hypotenuse.
          See why this is true with areas, then use it to find any missing side.
        </p>
      </header>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">The rule</span>
          <h2 className="block-title">a² + b² = c²</h2>
        </div>

        <p className="prose">
          The <strong>Pythagorean theorem</strong> says that in a right triangle, the sum of the
          squares of the legs equals the square of the hypotenuse. Here <Tex>{"a"}</Tex> and{" "}
          <Tex>{"b"}</Tex> are the lengths of the legs, and <Tex>{"c"}</Tex> is the length of the
          hypotenuse — the side opposite the right angle.
        </p>

        <div className="trig-split">
          <div className="info-card">
            <span className="pill pill-accent">What the letters mean</span>
            <h3 className="panel-title">The hypotenuse is c</h3>
            <ul className="trig-side-list">
              <li>
                <span className="trig-side-dot" style={{ background: "var(--trig-opposite)" }} />
                <div>
                  <span className="trig-side-name">a and b: the legs</span>
                  <span className="trig-side-desc">The two sides that meet at the 90° angle. They can be swapped without changing the equation.</span>
                </div>
              </li>
              <li>
                <span className="trig-side-dot" style={{ background: "var(--trig-hypotenuse)" }} />
                <div>
                  <span className="trig-side-name">c: the hypotenuse</span>
                  <span className="trig-side-desc">Always opposite the 90° angle and always the longest side, so c alone is squared on the right-hand side.</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="trig-note-card">
            <p>
              <strong>Why only right triangles?</strong> The theorem is proved by building squares
              on the sides and comparing areas. That exact area relationship holds only when the
              angle between the two legs is 90°. For an acute triangle, <Tex>{"a^2 + b^2 > c^2"}</Tex>;
              for an obtuse triangle, <Tex>{"a^2 + b^2 < c^2"}</Tex>. Only a right angle gives
              exact equality.
            </p>
            <p>
              <strong>Find a leg instead:</strong> rearrange the same equation to get{" "}
              <Tex>{"a^2 = c^2 - b^2"}</Tex> or <Tex>{"b^2 = c^2 - a^2"}</Tex>. Subtract the known
              leg&apos;s square from the hypotenuse&apos;s square, then take the square root.
            </p>
          </div>
        </div>

        <div className="trig-worked-grid">
          <article className="worked-card">
            <div className="worked-head">
              <span className="pill pill-accent">Worked example 1 · Hypotenuse</span>
              <h3 className="worked-title">Find c when the legs are 6 and 8</h3>
            </div>
            <ol className="worked-steps">
              <li>
                <p className="worked-step-title">Write the theorem</p>
                <Tex display>{"a^2 + b^2 = c^2"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Substitute the legs</p>
                <Tex display>{"6^2 + 8^2 = c^2 \\;\\Rightarrow\\; 36 + 64 = c^2 \\;\\Rightarrow\\; 100 = c^2"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Take the positive square root</p>
                <Tex display>{"c = \\sqrt{100} = 10"}</Tex>
              </li>
            </ol>
            <div className="worked-answer">
              <span className="worked-answer-label">Hypotenuse</span>
              <Tex>{"c = 10"}</Tex>
            </div>
          </article>

          <article className="worked-card">
            <div className="worked-head">
              <span className="pill pill-accent">Worked example 2 · Missing leg</span>
              <h3 className="worked-title">Find a leg when c = 13 and one leg is 5</h3>
            </div>
            <ol className="worked-steps">
              <li>
                <p className="worked-step-title">Rearrange for the missing leg</p>
                <Tex display>{"a^2 = c^2 - b^2"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Substitute and subtract</p>
                <Tex display>{"a^2 = 13^2 - 5^2 = 169 - 25 = 144"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Take the positive square root</p>
                <Tex display>{"a = \\sqrt{144} = 12"}</Tex>
              </li>
            </ol>
            <div className="worked-answer">
              <span className="worked-answer-label">Missing leg</span>
              <Tex>{"a = 12"}</Tex>
            </div>
          </article>

          <article className="worked-card">
            <div className="worked-head">
              <span className="pill pill-accent">Worked example 3 · Perfect square</span>
              <h3 className="worked-title">Legs 9 and 12 give a whole-number hypotenuse</h3>
            </div>
            <ol className="worked-steps">
              <li>
                <p className="worked-step-title">Square each leg and add</p>
                <Tex display>{"c^2 = 9^2 + 12^2 = 81 + 144 = 225"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Recognise 225 as a perfect square</p>
                <Tex display>{"225 = 15^2 \\;\\Rightarrow\\; c = 15"}</Tex>
              </li>
            </ol>
            <div className="worked-answer">
              <span className="worked-answer-label">Hypotenuse</span>
              <Tex>{"c = 15"}</Tex>
            </div>
            <p className="trig-worked-note">The triple 9-12-15 is a scaled copy of 3-4-5, multiplied by 3.</p>
          </article>

          <article className="worked-card">
            <div className="worked-head">
              <span className="pill pill-accent">Worked example 4 · Not a perfect square</span>
              <h3 className="worked-title">Legs 5 and 7 give a decimal hypotenuse</h3>
            </div>
            <ol className="worked-steps">
              <li>
                <p className="worked-step-title">Square each leg and add</p>
                <Tex display>{"c^2 = 5^2 + 7^2 = 25 + 49 = 74"}</Tex>
              </li>
              <li>
                <p className="worked-step-title">Take the square root</p>
                <Tex display>{"c = \\sqrt{74} \\approx 8.6023"}</Tex>
              </li>
            </ol>
            <div className="worked-answer">
              <span className="worked-answer-label">Hypotenuse</span>
              <Tex>{"c = \\sqrt{74} \\approx 8.60"}</Tex>
            </div>
            <p className="trig-worked-note">74 is not a perfect square, so keep √74 as the exact answer and round only at the end.</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Derivation</span>
          <h2 className="block-title">Why the theorem works: areas of squares</h2>
        </div>
        <PythagorasProof />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Laboratory</span>
          <h2 className="block-title">Interactive Pythagorean laboratory</h2>
        </div>
        <PythagorasLab />
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">Key ideas from The Pythagorean Theorem</h3>
        <ul className="summary-list">
          <li><RichText text="In a right triangle, $a^2 + b^2 = c^2$, where $a$ and $b$ are the legs and $c$ is the hypotenuse." /></li>
          <li><RichText text="The theorem holds only for right triangles. It comes from comparing the areas of squares built on the three sides." /></li>
          <li><RichText text="To find the hypotenuse, add the squares of the legs. To find a leg, subtract the known leg's square from the hypotenuse's square." /></li>
          <li><RichText text="Always take the positive square root for a length. If the result is not a perfect square, keep the radical exact or round at the end." /></li>
        </ul>
      </div>
    </section>
  );
}
