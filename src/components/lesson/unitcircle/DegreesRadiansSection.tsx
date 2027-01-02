"use client";

import { useMemo, useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  DEG_TO_RAD,
  cosDeg,
  formatDegLabel,
  formatUnitNumber,
  radiansTexFromDegrees,
  sinDeg,
  toDegrees,
  toRadians,
  parseAngleInput,
  exactDegreesTextForRadians,
} from "@/lib/unitCircle";
import { unitCircleArcPath, unitCircleSvgPoint } from "@/components/graph/UnitCircleFigure";
import { sliderStyle } from "./ui";

const DEG_EXAMPLES = [30, 45, 60, 90, 180, 270, 360];

function TurnFigure({ degrees, label }: { degrees: number; label: string }) {
  const cx = 130;
  const cy = 112;
  const r = 72;
  const point = unitCircleSvgPoint(cx, cy, r, degrees);
  const arc = degrees >= 359.999 ? null : unitCircleArcPath(cx, cy, r, 0, degrees);
  const labelPos = unitCircleSvgPoint(cx, cy, r + 22, degrees / 2);
  return (
    <svg
      viewBox="0 0 260 220"
      className="uc-fig uc-turn-fig"
      role="img"
      aria-label={`Unit circle showing a ${degrees} degree rotation, which is ${label}.`}
    >
      <line x1={26} y1={cy} x2={234} y2={cy} stroke="rgba(190, 206, 234, 0.3)" strokeWidth={1.3} />
      <line x1={cx} y1={199} x2={cx} y2={25} stroke="rgba(190, 206, 234, 0.3)" strokeWidth={1.3} />
      <circle cx={cx} cy={cy} r={r} fill="rgba(126, 166, 255, 0.055)" stroke="rgba(143, 180, 255, 0.55)" strokeWidth={1.8} />
      {degrees >= 359.999 ? (
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ff8fab" strokeWidth={4} />
      ) : (
        arc && <path d={arc} fill="none" stroke="#ff8fab" strokeWidth={4} strokeLinecap="round" />
      )}
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="rgba(143, 180, 255, 0.65)" strokeWidth={2} strokeDasharray="4 4" />
      <line x1={cx} y1={cy} x2={point.x} y2={point.y} stroke="#3ddc97" strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4} fill="#eef3ff" />
      <circle cx={point.x} cy={point.y} r={6} fill="#ff8fab" stroke="#0b1322" strokeWidth={2} />
      <text x={labelPos.x} y={labelPos.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={750} fill="#ff8fab" className="uc-fig-halo">
        {degrees}°
      </text>
      <text x={cx + 10} y={cy + 17} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">O</text>
    </svg>
  );
}

function ArcExplorer({ angle }: { angle: number }) {
  const cx = 210;
  const cy = 170;
  const r = 112;
  const rad = toRadians(angle);
  const point = unitCircleSvgPoint(cx, cy, r, angle);
  const full = angle >= 359.999;
  const arc = full ? null : unitCircleArcPath(cx, cy, r, 0, angle);
  const arcLabelPos = angle > 0.5 ? unitCircleSvgPoint(cx, cy, r + 22, angle / 2) : null;
  const cos = cosDeg(angle);
  const sin = sinDeg(angle);
  return (
    <svg
      viewBox="0 0 420 340"
      className="uc-fig uc-arc-fig"
      role="img"
      aria-label={`Unit circle with radius 1. An angle of ${formatUnitNumber(angle, 2)} degrees cuts off an arc of length ${formatUnitNumber(rad, 4)} units on the circle.`}
    >
      <line x1={26} y1={cy} x2={394} y2={cy} stroke="rgba(190, 206, 234, 0.32)" strokeWidth={1.4} />
      <line x1={cx} y1={314} x2={cx} y2={24} stroke="rgba(190, 206, 234, 0.32)" strokeWidth={1.4} />
      <text x={398} y={cy - 8} textAnchor="end" fontSize={12} fontWeight={700} fill="#b8c6e2" className="uc-fig-halo">x</text>
      <text x={cx + 12} y={34} fontSize={12} fontWeight={700} fill="#b8c6e2" className="uc-fig-halo">y</text>
      <text x={cx + 12} y={cy + 17} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">O</text>
      <text x={cx + r} y={cy + 19} textAnchor="middle" fontSize={10} fill="#93a6c8">1</text>
      <text x={cx - r} y={cy + 19} textAnchor="middle" fontSize={10} fill="#93a6c8">-1</text>
      <text x={cx - 15} y={cy - r + 4} textAnchor="end" fontSize={10} fill="#93a6c8">1</text>
      <text x={cx - 15} y={cy + r + 5} textAnchor="end" fontSize={10} fill="#93a6c8">-1</text>

      <circle cx={cx} cy={cy} r={r} fill="rgba(126, 166, 255, 0.055)" stroke="#8fb4ff" strokeWidth={2.2} />
      <text x={cx + r + 16} y={cy + 4} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">0°</text>
      <text x={cx + 2} y={cy - r - 12} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">90°</text>
      <text x={cx - r - 18} y={cy + 4} textAnchor="end" fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">180°</text>
      <text x={cx + 2} y={cy + r + 24} fontSize={10.5} fill="#93a6c8" className="uc-fig-halo">270°</text>

      {full ? (
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ff8fab" strokeWidth={5} />
      ) : (
        arc && <path d={arc} fill="none" stroke="#ff8fab" strokeWidth={5} strokeLinecap="round" />
      )}
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="rgba(143, 180, 255, 0.6)" strokeWidth={2} strokeDasharray="5 4" />
      <line x1={cx} y1={cy} x2={point.x} y2={point.y} stroke="#3ddc97" strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4.2} fill="#eef3ff" />
      <circle cx={point.x} cy={point.y} r={6.5} fill="#ff8fab" stroke="#0b1322" strokeWidth={2} />

      {arcLabelPos && (
        <text x={arcLabelPos.x} y={arcLabelPos.y + 4} textAnchor="middle" fontSize={12} fontWeight={750} fill="#ff8fab" className="uc-fig-halo">
          arc s
        </text>
      )}
      <g>
        <rect x={30} y={28} width={104} height={28} rx={14} fill="rgba(11, 19, 34, 0.82)" stroke="rgba(61, 220, 151, 0.5)" />
        <text x={82} y={46} textAnchor="middle" fontSize={11.5} fontWeight={750} fill="#3ddc97">r = 1</text>
      </g>
      <text x={cx + (cos * r) / 2 - 6} y={cy - (sin * r) / 2 + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#3ddc97" className="uc-fig-halo">
        radius
      </text>
    </svg>
  );
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Exact π form for integer degrees and simple terminating decimals such as 22.5 (π/8) or 30.5 (61π/360). */
function exactRadiansTexForDegrees(deg: number): string | null {
  const integerForm = radiansTexFromDegrees(deg);
  if (integerForm) return integerForm;
  if (!Number.isFinite(deg) || Math.abs(deg) > 100000) return null;
  const decimalText = deg.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  const dot = decimalText.indexOf(".");
  if (dot === -1) return null;
  const decimals = decimalText.length - dot - 1;
  const scale = 10 ** decimals;
  let numerator = Math.round(Math.abs(deg) * scale);
  let denominator = 180 * scale;
  const g = gcdInt(numerator, denominator);
  numerator /= g;
  denominator /= g;
  if (numerator === 0) return "0";
  if (denominator > 3600) return null;
  const sign = deg < 0 ? "-" : "";
  if (denominator === 1) return numerator === 1 ? `${sign}\\pi` : `${sign}${numerator}\\pi`;
  const top = numerator === 1 ? "\\pi" : `${numerator}\\pi`;
  return `${sign}\\dfrac{${top}}{${denominator}}`;
}

function ConversionCalculator() {
  const [mode, setMode] = useState<"deg-to-rad" | "rad-to-deg">("deg-to-rad");
  const [input, setInput] = useState("150");

  const parsed = useMemo(
    () => parseAngleInput(input, mode === "deg-to-rad" ? "deg" : "rad"),
    [input, mode],
  );

  const switchMode = (next: "deg-to-rad" | "rad-to-deg") => {
    setMode(next);
    setInput(next === "deg-to-rad" ? "150" : "5pi/6");
  };

  const examples =
    mode === "deg-to-rad"
      ? [
          { label: "30°", value: "30" },
          { label: "45°", value: "45" },
          { label: "60°", value: "60" },
          { label: "90°", value: "90" },
          { label: "180°", value: "180" },
          { label: "270°", value: "270" },
          { label: "360°", value: "360" },
        ]
      : [
          { label: "π/6", value: "pi/6" },
          { label: "π/4", value: "pi/4" },
          { label: "π/3", value: "pi/3" },
          { label: "π/2", value: "pi/2" },
          { label: "π", value: "pi" },
          { label: "3π/2", value: "3pi/2" },
          { label: "2π", value: "2pi" },
        ];

  const degValue = parsed.ok ? parsed.deg : null;
  const radValue = parsed.ok ? (mode === "deg-to-rad" ? toRadians(parsed.deg) : parsed.value) : null;

  let exactRadTex: string | null = null;
  let exactDeg = false;
  let exactDegLabel = "";
  if (parsed.ok && mode === "deg-to-rad") {
    exactRadTex = exactRadiansTexForDegrees(parsed.deg);
  }
  if (parsed.ok && mode === "rad-to-deg") {
    const exact = exactDegreesTextForRadians(parsed.value);
    if (exact) {
      exactDeg = true;
      exactDegLabel = exact.degLabel;
    }
  }

  return (
    <div className="uc-converter">
      <div className="uc-converter-head">
        <div>
          <h3 className="panel-title">Interactive conversion calculator</h3>
          <p className="uc-small-note">Choose a direction, type a value, and see the exact form when it exists.</p>
        </div>
        <div className="uc-unit-toggle" role="group" aria-label="Conversion direction">
          <button
            type="button"
            className={`uc-toggle${mode === "deg-to-rad" ? " is-active" : ""}`}
            aria-pressed={mode === "deg-to-rad"}
            onClick={() => switchMode("deg-to-rad")}
          >
            Degrees → Radians
          </button>
          <button
            type="button"
            className={`uc-toggle${mode === "rad-to-deg" ? " is-active" : ""}`}
            aria-pressed={mode === "rad-to-deg"}
            onClick={() => switchMode("rad-to-deg")}
          >
            Radians → Degrees
          </button>
        </div>
      </div>

      <div className="uc-converter-grid">
        <div className="uc-converter-input-side">
          <label htmlFor="uc-converter-input" className="numeric-label">
            {mode === "deg-to-rad" ? "Angle in degrees" : "Angle in radians"}
          </label>
          <input
            id="uc-converter-input"
            type="text"
            className="uc-text-input"
            value={input}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={mode === "deg-to-rad" ? "e.g. 150 or -30" : "e.g. 5pi/6 or 1.047"}
            aria-invalid={!parsed.ok}
            aria-describedby="uc-converter-help"
            onChange={(event) => setInput(event.target.value)}
          />
          <p id="uc-converter-help" className="uc-small-note">
            {mode === "deg-to-rad"
              ? "Enter degrees as a number. Exact π forms appear for integers and simple decimals such as 22.5."
              : "Enter radians as a decimal or a multiple of pi, like pi/2 or 7pi/6."}
          </p>
          {!parsed.ok && (
            <p className="uc-input-error" role="alert">{parsed.error}</p>
          )}
          <div className="uc-preset-row" role="group" aria-label="Conversion examples">
            {examples.map((example) => (
              <button
                key={example.label}
                type="button"
                className={`uc-chip${input.trim() === example.value ? " is-active" : ""}`}
                onClick={() => setInput(example.value)}
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>

        <div className="uc-converter-result" aria-live="polite">
          <span className="uc-result-label">{mode === "deg-to-rad" ? "Radians" : "Degrees"}</span>
          {!parsed.ok || degValue === null || radValue === null ? (
            <p className="uc-result-empty">Enter a valid angle to convert it.</p>
          ) : mode === "deg-to-rad" ? (
            <>
              <div className="uc-result-main" aria-label={exactRadTex ? "Exact result in radians" : "Approximate result in radians"}>
                {exactRadTex ? <Tex display>{exactRadTex}</Tex> : <span className="uc-result-number">{formatUnitNumber(radValue, 4)} rad</span>}
              </div>
              <p className="uc-result-approx">
                {exactRadTex ? <>≈ {formatUnitNumber(radValue, 4)} rad</> : <>Decimal approximation: {formatUnitNumber(radValue, 4)} rad</>}
              </p>
              <ol className="uc-converter-steps">
                <li><Tex>{`${formatUnitNumber(degValue, 4)}^\\circ \\times \\dfrac{\\pi}{180^\\circ}`}</Tex></li>
                <li><Tex>{`= \\dfrac{${formatUnitNumber(degValue, 4)}\\pi}{180}`}</Tex></li>
                {exactRadTex && <li><Tex>{`= ${exactRadTex}`}</Tex></li>}
              </ol>
              <p className="uc-small-note">
                Exact form is available for integers and simple decimals that reduce to a small fraction of π. {degValue < 0 || degValue > 360 ? `Coterminal with ${formatUnitNumber(((degValue % 360) + 360) % 360, 4)}°.` : ""}
              </p>
            </>
          ) : (
            <>
              <div className="uc-result-main" aria-label={exactDeg ? "Exact result in degrees" : "Approximate result in degrees"}>
                <span className="uc-result-number">{exactDeg ? exactDegLabel : `${formatUnitNumber(degValue, 4)}°`}</span>
              </div>
              <p className="uc-result-approx">
                {exactDeg ? "Exact whole number of degrees" : `Decimal approximation: ${formatUnitNumber(degValue, 4)}°`}
              </p>
              <ol className="uc-converter-steps">
                <li><Tex>{`${formatUnitNumber(radValue, 4)} \\text{ rad} \\times \\dfrac{180^\\circ}{\\pi}`}</Tex></li>
                <li><Tex>{`= ${formatUnitNumber(degValue, 4)}^\\circ`}</Tex></li>
              </ol>
              <p className="uc-small-note">
                Use Degrees × π/180 for the reverse direction. {exactDeg ? "" : "Exact degree form appears when the radian value is an exact multiple of π."}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function DegreesRadiansSection() {
  const [arcDeg, setArcDeg] = useState(90);
  const arcRad = toRadians(arcDeg);
  const oneRad = Math.abs(arcRad - 1) < 1e-6;
  const arcExactRadTex = oneRad
    ? null
    : Math.abs(arcDeg - Math.round(arcDeg)) < 1e-6
      ? radiansTexFromDegrees(Math.round(arcDeg))
      : null;

  return (
    <section className="lesson-section uc-section uc-degrees-radians-section" aria-labelledby="uc-degrees-title">
      <header className="part-header">
        <p className="eyebrow">03 — Degrees and Radians</p>
        <h1 id="uc-degrees-title" className="part-title">Degrees and Radians</h1>
        <p className="part-lead">
          An angle can be measured in two units. Degrees divide a full turn into 360 parts.
          Radians measure the same turn by the arc length it cuts off on the unit circle.
        </p>
      </header>

      {/* Part A */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part A</span>
          <h2 className="block-title">Degrees</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A **degree** is a unit of rotation. One full counterclockwise turn is defined as $360^\circ$, so $1^\circ$ is $\dfrac{1}{360}$ of a full turn. The number 360 comes from ancient astronomy and base-60 measurement systems, and it is convenient because 360 has many whole-number divisors." />
          </p>
          <p>
            <RichText text="A **quarter turn** is $90^\circ$ (a right angle), a **half turn** is $180^\circ$ (a straight angle), and a **full rotation** is $360^\circ$." />
          </p>
        </div>
        <div className="uc-turn-grid">
          <figure className="uc-turn-card">
            <div className="dark-canvas uc-turn-canvas"><TurnFigure degrees={90} label="a quarter turn" /></div>
            <figcaption><strong>Quarter rotation</strong><span>90° · one right angle</span></figcaption>
          </figure>
          <figure className="uc-turn-card">
            <div className="dark-canvas uc-turn-canvas"><TurnFigure degrees={180} label="a half turn" /></div>
            <figcaption><strong>Half rotation</strong><span>180° · a straight angle</span></figcaption>
          </figure>
          <figure className="uc-turn-card">
            <div className="dark-canvas uc-turn-canvas"><TurnFigure degrees={360} label="a full turn" /></div>
            <figcaption><strong>Full rotation</strong><span>360° · back to the start</span></figcaption>
          </figure>
        </div>
        <div className="callout">
          <span className="callout-mark" aria-hidden="true">°</span>
          <div>
            <p className="callout-title">Degrees measure rotation</p>
            <p className="callout-text">
              <RichText text="Start on the positive x-axis and rotate counterclockwise. $90^\circ$ lands on the positive y-axis, $180^\circ$ on the negative x-axis, $270^\circ$ on the negative y-axis, and $360^\circ$ returns to the start." />
            </p>
          </div>
        </div>
      </div>

      {/* Part B */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part B</span>
          <h2 className="block-title">Radians</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A **radian** measures an angle by the length of the arc it cuts off on a circle. Imagine laying the radius along the edge of the circle like a piece of string. When the arc length $s$ equals the radius $r$, the angle at the center is exactly **one radian**." />
          </p>
          <p>
            <RichText text="In general, the angle in radians is the ratio of arc length to radius: $\theta = \dfrac{s}{r}$, so $s = r\theta$ when $\theta$ is measured in radians." />
          </p>
        </div>
        <div className="uc-formula-grid">
          <div className="uc-formula-card">
            <span className="uc-formula-chip-label">Angle in radians</span>
            <Tex display>{"\\theta = \\dfrac{s}{r}"}</Tex>
            <p className="uc-formula-desc">θ = angle in radians, s = arc length, r = radius.</p>
          </div>
          <div className="uc-formula-card">
            <span className="uc-formula-chip-label">One full revolution</span>
            <Tex display>{"s = 2\\pi r \\;\\Rightarrow\\; \\theta = \\dfrac{2\\pi r}{r} = 2\\pi"}</Tex>
            <p className="uc-formula-desc">The full circumference is 2πr, so a full turn is 2π radians.</p>
          </div>
          <div className="uc-formula-card">
            <span className="uc-formula-chip-label">On the unit circle</span>
            <Tex display>{"r = 1 \\;\\Rightarrow\\; \\theta = s"}</Tex>
            <p className="uc-formula-desc">The numerical radian measure equals the arc length.</p>
          </div>
        </div>

        <div className="uc-key-conversions">
          <div><Tex>{"360^\\circ = 2\\pi"}</Tex><span>full circle</span></div>
          <div><Tex>{"180^\\circ = \\pi"}</Tex><span>half circle</span></div>
          <div><Tex>{"90^\\circ = \\dfrac{\\pi}{2}"}</Tex><span>quarter circle</span></div>
        </div>

        <div className="uc-explorer">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Arc length laboratory</span>
                <p className="uc-canvas-title">The highlighted arc is s</p>
              </div>
              <span className="uc-canvas-badge">r = 1</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <ArcExplorer angle={arcDeg} />
            </div>
            <div className="uc-legend" aria-hidden="true">
              <span><i className="uc-dot uc-dot-angle" />Arc length s</span>
              <span><i className="uc-dot uc-dot-r" />Radius r = 1</span>
              <span><i className="uc-dot uc-dot-y" />Rotating radius</span>
            </div>
            <figcaption className="uc-canvas-hint">
              Move the slider to change the angle. On the unit circle, the pink arc length s equals
              the angle θ in radians.
            </figcaption>
          </figure>

          <div className="uc-side-stack">
            <div className="lab-controls uc-controls-card">
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">θ</span><span className="slider-hint">central angle</span></span>
                  <span className="slider-value">{formatDegLabel(arcDeg, 2)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">0°</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={0}
                    max={360}
                    step={1}
                    value={arcDeg}
                    aria-label="Central angle in degrees for the arc length explorer"
                    onChange={(event) => setArcDeg(Number(event.target.value))}
                    style={sliderStyle(arcDeg, 0, 360)}
                  />
                  <span className="slider-bound">360°</span>
                </div>
              </div>
              <div className="uc-preset-row" role="group" aria-label="Arc angle presets">
                <button
                  type="button"
                  className={`uc-chip${oneRad ? " is-active" : ""}`}
                  aria-pressed={oneRad}
                  onClick={() => setArcDeg(toDegrees(1))}
                >
                  1 rad
                </button>
                {[90, 180, 270, 360].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`uc-chip${Math.abs(arcDeg - preset) < 1e-6 ? " is-active" : ""}`}
                    aria-pressed={Math.abs(arcDeg - preset) < 1e-6}
                    onClick={() => setArcDeg(preset)}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>

            <div className="info-card uc-readout-card" aria-live="polite">
              <h3 className="panel-title">Radian measure and arc length</h3>
              <dl className="info-list">
                <div className="info-row">
                  <dt>Angle θ</dt>
                  <dd>{formatDegLabel(arcDeg, 2)}</dd>
                </div>
                <div className="info-row">
                  <dt>Radian measure</dt>
                  <dd>
                    {oneRad ? "1 rad" : arcExactRadTex ? <Tex>{arcExactRadTex}</Tex> : `${formatUnitNumber(arcRad, 4)} rad`}
                    {!oneRad && <span className="uc-inline-approx"> ≈ {formatUnitNumber(arcRad, 4)} rad</span>}
                  </dd>
                </div>
                <div className="info-row">
                  <dt>Arc length s = rθ</dt>
                  <dd>s = 1 × {formatUnitNumber(arcRad, 4)} = {formatUnitNumber(arcRad, 4)}</dd>
                </div>
                <div className="info-row">
                  <dt>Radius r</dt>
                  <dd>1 (unit circle)</dd>
                </div>
              </dl>
              <p className="uc-relation-badge is-on">
                {oneRad ? "One radian: arc length = radius = 1" : "On the unit circle: s = θ in radians"}
              </p>
              <p className="uc-small-note">
                Because the radius is 1, dividing arc length by radius does not change the number:
                θ = s / 1 = s.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part C */}
      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Part C</span>
          <h2 className="block-title">Degree–radian conversion</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A full turn is $360^\circ$ or $2\pi$ radians, so $180^\circ = \pi$ radians. Divide both sides by 180 to convert degrees to radians, or by π to convert radians to degrees:" />
          </p>
        </div>
        <div className="uc-formula-grid uc-formula-grid-2">
          <div className="uc-formula-card uc-formula-card-accent">
            <span className="uc-formula-chip-label">Degrees → radians</span>
            <Tex display>{"\\text{Radians} = \\text{Degrees} \\times \\dfrac{\\pi}{180}"}</Tex>
            <p className="uc-formula-desc">Multiply by π/180. Degrees cancel, leaving radians.</p>
          </div>
          <div className="uc-formula-card uc-formula-card-accent">
            <span className="uc-formula-chip-label">Radians → degrees</span>
            <Tex display>{"\\text{Degrees} = \\text{Radians} \\times \\dfrac{180}{\\pi}"}</Tex>
            <p className="uc-formula-desc">Multiply by 180/π. Radians cancel, leaving degrees.</p>
          </div>
        </div>

        <div className="uc-worked-grid">
          {DEG_EXAMPLES.map((deg) => {
            const tex = radiansTexFromDegrees(deg);
            return (
              <div key={deg} className="uc-mini-worked">
                <span className="uc-mini-worked-deg">{deg}°</span>
                <span className="uc-mini-worked-arrow" aria-hidden="true">→</span>
                <span className="uc-mini-worked-rad"><Tex>{tex ?? ""}</Tex></span>
                <span className="uc-mini-worked-approx">≈ {formatUnitNumber(deg * DEG_TO_RAD, 4)} rad</span>
              </div>
            );
          })}
        </div>

        <ConversionCalculator />
      </div>
    </section>
  );
}
