"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { SectionHeader } from "@/components/lesson/stats/ui";
import {
  arcMetrics,
  circleEquation,
  formatNumber,
  piForm,
  type Point,
} from "@/lib/circles";
import { AreaRearrangeDemo } from "./AreaRearrange";
import { arcPath, C, cornerArcPath, polarSvg, rightAnglePath, sectorPath, type SvgPoint } from "./visual";

interface DeriveStep {
  title: string;
  body: string;
}

interface DeriveCardProps {
  number: number;
  title: string;
  intro: string;
  steps: DeriveStep[];
  formulaLatex: string;
  formulaAria: string;
  formulaNote: string;
  testIdPrefix: string;
  renderVisual: (step: number) => React.ReactNode;
}

function DeriveCard({
  number,
  title,
  intro,
  steps,
  formulaLatex,
  formulaAria,
  formulaNote,
  testIdPrefix,
  renderVisual,
}: DeriveCardProps) {
  const [step, setStep] = useState(0);
  const last = steps.length - 1;
  const current = steps[step];
  const showFormula = step === last;

  return (
    <article className="sd-derive-card ci-derive-card" data-testid={`derive-${number}`}>
      <div className="ci-derive-head">
        <span className="ci-derive-num" aria-hidden="true">{number}</span>
        <div>
          <p className="ci-eyebrow">Interactive derivation {number}</p>
          <h3 className="panel-title">{title}</h3>
          <p className="sd-small-note">{intro}</p>
        </div>
      </div>

      <div className="ci-derive-visual">{renderVisual(step)}</div>

      <div className="ci-derive-step" aria-live="polite">
        <div className="ci-derive-step-top">
          <span className="pill pill-soft">Step {step + 1} of {steps.length}</span>
          <div className="ci-derive-dots" aria-hidden="true">
            {steps.map((_, idx) => (
              <span key={idx} className={`ci-derive-dot${idx === step ? " is-active" : ""}${idx < step ? " is-done" : ""}`} />
            ))}
          </div>
        </div>
        <h4 className="ci-derive-step-title">{current.title}</h4>
        <p className="sd-small-note ci-derive-step-body">
          <RichText text={current.body} />
        </p>
        <div className="ci-derive-actions">
          <button
            type="button"
            className="button button-ghost ci-small-button"
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            disabled={step === 0}
            data-testid={`${testIdPrefix}-prev`}
          >
            ← Previous step
          </button>
          {step < last ? (
            <button
              type="button"
              className="button button-primary ci-small-button"
              onClick={() => setStep((value) => Math.min(last, value + 1))}
              data-testid={`${testIdPrefix}-next`}
            >
              Next step →
            </button>
          ) : (
            <button
              type="button"
              className="button button-soft ci-small-button"
              onClick={() => setStep(0)}
              data-testid={`${testIdPrefix}-restart`}
            >
              Start over
            </button>
          )}
        </div>
      </div>

      {showFormula && (
        <div className="ci-formula-reveal" role="status" data-testid={`${testIdPrefix}-formula`}>
          <span className="pill pill-accent">Final formula</span>
          <div role="img" aria-label={formulaAria}>
            <Tex display>{formulaLatex}</Tex>
          </div>
          <p className="sd-small-note">{formulaNote}</p>
        </div>
      )}
    </article>
  );
}

/* --------------------------------------------------------------------------
   Derivation 1 — Circumference
   -------------------------------------------------------------------------- */

function CircumferenceDeriveVisual() {
  const [radius, setRadius] = useState(3);
  const d = 2 * radius;
  const circumference = 2 * Math.PI * radius;
  const rPx = 22 * radius;
  const center: SvgPoint = { x: 126, y: 132 };
  const barScale = 9.6;
  const barX = 260;
  const dWidth = d * barScale;
  const cWidth = circumference * barScale;
  const ratio = circumference / d;
  const left = polarSvg(center, rPx, 180);
  const right = polarSvg(center, rPx, 0);
  const radiusEnd = polarSvg(center, rPx, 40);

  return (
    <div className="ci-derive-demo">
      <div className="dark-canvas ci-derive-canvas">
        <svg
          viewBox="0 0 660 272"
          className="ci-static-svg"
          role="img"
          aria-label={`Circle radius ${radius}, diameter ${d}, circumference ${formatNumber(circumference, 3)}. The circumference bar is about 3.14 diameters long.`}
        >
          <circle cx={center.x} cy={center.y} r={rPx} fill="rgba(95,168,255,0.08)" stroke={C.blue} strokeWidth={2.8} />
          <line x1={center.x} y1={center.y} x2={left.x} y2={left.y} stroke={C.green} strokeWidth={2.2} strokeDasharray="6 4" />
          <line x1={center.x} y1={center.y} x2={right.x} y2={right.y} stroke={C.green} strokeWidth={2.2} strokeDasharray="6 4" />
          <line x1={center.x} y1={center.y} x2={radiusEnd.x} y2={radiusEnd.y} stroke={C.amber} strokeWidth={2.8} strokeLinecap="round" />
          <circle cx={center.x} cy={center.y} r={4.2} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
          <text x={center.x - 10} y={center.y + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.edge}>O</text>
          <text x={(center.x + radiusEnd.x) / 2 + 8} y={(center.y + radiusEnd.y) / 2 - 8} fontSize={12.5} fontWeight={700} fill={C.amber}>r = {radius}</text>
          <text x={center.x} y={center.y - rPx - 14} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.green}>d = {d}</text>

          <text x={barX} y={62} fontSize={12.5} fontWeight={700} fill={C.green}>diameter d = 2r</text>
          <rect x={barX} y={72} width={dWidth} height={15} rx={5} fill="rgba(61,220,151,0.28)" stroke={C.green} strokeWidth={1.6} />
          <text x={barX + dWidth + 10} y={85} fontSize={12.5} fontWeight={700} fill={C.green}>{d}</text>

          <text x={barX} y={124} fontSize={12.5} fontWeight={700} fill={C.amber}>unrolled circumference C</text>
          <rect x={barX} y={134} width={cWidth} height={21} rx={7} fill="rgba(255,181,71,0.26)" stroke={C.amber} strokeWidth={2} />
          {[1, 2, 3].map((k) => {
            const x = barX + k * dWidth;
            if (x > barX + cWidth) return null;
            return (
              <g key={k}>
                <line x1={x} y1={129} x2={x} y2={160} stroke={C.edge} strokeWidth={1.5} strokeDasharray="3 3" />
                <text x={x} y={176} textAnchor="middle" fontSize={11.5} fontWeight={650} fill={C.soft}>{k}d</text>
              </g>
            );
          })}
          <text x={barX + cWidth + 10} y={150} fontSize={13.5} fontWeight={750} fill={C.amber}>C ≈ {formatNumber(circumference, 2)}</text>
          <text x={barX} y={218} fontSize={13} fontWeight={700} fill={C.soft}>
            C ÷ d = {formatNumber(ratio, 5)} … always the same number, π
          </text>
          <text x={barX} y={242} fontSize={12} fill={C.muted}>
            After 3 whole diameters, a small piece about 0.14159d remains.
          </text>
        </svg>
      </div>
      <div className="ci-derive-controls">
        <label className="ci-inline-field ci-inline-field-wide" htmlFor="ci-d1-radius">
          <span className="sd-field-label">Radius r = {radius}</span>
          <input
            id="ci-d1-radius"
            type="range"
            min={1}
            max={5}
            step={0.5}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="ci-range"
            data-testid="derive1-radius"
          />
        </label>
        <div className="ci-readout-strip ci-readout-strip-3" aria-live="polite">
          <div><span>Diameter d</span><strong>{d}</strong></div>
          <div><span>Circumference C</span><strong>{formatNumber(circumference, 3)}</strong></div>
          <div><span>C ÷ d</span><strong>{formatNumber(ratio, 5)}</strong></div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 2 — Area
   -------------------------------------------------------------------------- */

const AREA_DERIVE_STEPS: DeriveStep[] = [
  {
    title: "Cut the circle into sectors",
    body: "Start with a circle of radius $r$. Cut it into many equal sectors, like slices of a pizza. Each sector has two straight sides of length $r$ and a short arc on the edge.",
  },
  {
    title: "Alternate the sectors",
    body: "Unroll the sectors and place them alternately pointing up and down. Neighbouring sectors interlock because their straight sides are all radii of the same length $r$.",
  },
  {
    title: "Watch the shape approach a rectangle",
    body: "Use more sectors and slide the unroll control to 100%. Thin sectors stand almost upright, so the rearranged shape becomes closer and closer to a rectangle. Its height approaches $r$.",
  },
  {
    title: "Find the base and height",
    body: "Half the arcs form the top edge and half form the bottom edge. Together, the top arcs make half of the whole circumference: $\\frac{1}{2}(2\\pi r) = \\pi r$. The height is a radius, $r$.",
  },
  {
    title: "Multiply base by height",
    body: "Area of a rectangle is base × height. As the number of sectors grows without limit, the rearranged shape approaches a rectangle of base $\\pi r$ and height $r$, so its area approaches $\\pi r \\times r = \\pi r^2$.",
  },
];

function AreaDeriveVisual({ step }: { step: number }) {
  const sectors = step === 0 ? 16 : step === 1 ? 24 : step === 2 ? 24 : 48;
  const progress = step === 0 ? 0 : step === 1 ? 0.4 : 1;
  return (
    <div className="ci-derive-demo">
      <AreaRearrangeDemo
        key={`area-step-${step}`}
        initialSectors={sectors}
        initialProgress={progress}
        testIdPrefix="derive2-area"
        title="Circle → approximate rectangle"
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivations 3 & 4 — Arc length and sector area as fractions
   -------------------------------------------------------------------------- */

function ArcSectorDeriveVisual({ mode, step }: { mode: "arc" | "sector"; step: number }) {
  const [radius, setRadius] = useState(6);
  const [theta, setTheta] = useState(mode === "arc" ? 120 : 90);
  const metrics = arcMetrics(radius, theta);
  if (!metrics) return null;
  const fraction = metrics.fraction;
  const value = mode === "arc" ? metrics.arcLength : metrics.sectorArea;
  const info = piForm(value);
  const wholeValue = mode === "arc" ? metrics.radius * 2 * Math.PI : Math.PI * metrics.radius * metrics.radius;
  const wholeInfo = piForm(wholeValue);
  const O: SvgPoint = { x: 142, y: 150 };
  const R = 94;
  const end = polarSvg(O, R, theta);
  const start = polarSvg(O, R, 0);
  const midAngle = theta / 2;
  const arcMid = polarSvg(O, R + 20, midAngle);
  const arcColor = mode === "arc" ? C.amber : C.blue;

  return (
    <div className="ci-derive-demo">
      <div className="dark-canvas ci-derive-canvas">
        <svg
          viewBox="0 0 640 300"
          className="ci-static-svg"
          role="img"
          aria-label={`Circle of radius ${radius}. The highlighted sector has central angle ${theta} degrees, which is ${formatNumber(fraction, 4)} of a full turn. ${mode === "arc" ? `Arc length is ${formatNumber(value, 3)}.` : `Sector area is ${formatNumber(value, 3)}.`}`}
        >
          <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
          {theta > 0 && (
            <>
              <path d={sectorPath(O, R, 0, theta)} fill={mode === "sector" ? "rgba(95,168,255,0.26)" : "rgba(255,181,71,0.1)"} />
              <path
                d={arcPath(O, R, 0, theta)}
                fill="none"
                stroke={mode === "arc" ? C.amber : C.blue}
                strokeWidth={6}
                strokeLinecap="round"
              />
            </>
          )}
          <line x1={O.x} y1={O.y} x2={start.x} y2={start.y} stroke={C.blue} strokeWidth={2.5} strokeLinecap="round" />
          {theta > 0 && theta < 360 && (
            <line x1={O.x} y1={O.y} x2={end.x} y2={end.y} stroke={C.blue} strokeWidth={2.5} strokeLinecap="round" />
          )}
          {theta > 0 && theta < 360 && <path d={cornerArcPath(O, start, end, 28).d} fill="none" stroke={C.green} strokeWidth={2.5} />}
          <circle cx={O.x} cy={O.y} r={4.5} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
          <text x={O.x - 11} y={O.y + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.edge}>O</text>
          <text x={O.x + 34} y={O.y - 34} fontSize={12.5} fontWeight={750} fill={C.green}>{formatNumber(theta, 0)}°</text>
          {theta > 0 && theta < 360 && mode === "arc" && (
            <text x={arcMid.x} y={arcMid.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={750} fill={C.amber}>s</text>
          )}
          {theta > 0 && theta < 360 && mode === "sector" && (
            <text x={polarSvg(O, R * 0.58, midAngle).x} y={polarSvg(O, R * 0.58, midAngle).y + 4} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.edge}>A</text>
          )}
          <text x={O.x + R / 2} y={O.y - 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.blue}>r = {radius}</text>

          <text x={296} y={52} fontSize={12.5} fontWeight={750} fill={C.soft}>
            {mode === "arc" ? "Full circumference" : "Full circle area"}
          </text>
          <text x={296} y={74} fontSize={14} fontWeight={750} fill={C.edge}>
            {mode === "arc" ? "C = 2πr" : "A = πr²"} = {wholeInfo.exact ?? formatNumber(wholeValue, 2)}
            {wholeInfo.exact ? ` ≈ ${wholeInfo.approx}` : ""}
          </text>

          <text x={296} y={116} fontSize={12.5} fontWeight={750} fill={C.soft}>
            Fraction of full turn: θ / 360°
          </text>
          <text x={296} y={140} fontSize={15} fontWeight={800} fill={C.green}>
            {formatNumber(theta, 0)}° / 360° = {formatNumber(fraction, 4)}
          </text>
          <rect x={296} y={158} width={300} height={18} rx={9} fill="rgba(255,255,255,0.08)" stroke={C.muted} strokeWidth={1.2} />
          <rect x={296} y={158} width={300 * fraction} height={18} rx={9} fill={arcColor} opacity={0.75} />
          <text x={296} y={202} fontSize={12.5} fontWeight={750} fill={C.soft}>
            {mode === "arc" ? "Arc length is the same fraction of the circumference" : "Sector area is the same fraction of the circle's area"}
          </text>
          <text x={296} y={232} fontSize={15} fontWeight={800} fill={arcColor}>
            {mode === "arc" ? "s" : "A"} = {formatNumber(fraction, 4)} × {formatNumber(wholeValue, 2)} = {info.exact ?? formatNumber(value, 2)}
            {info.exact ? ` ≈ ${info.approx}` : ""}
          </text>
          <text x={296} y={262} fontSize={12} fill={C.muted}>
            Angle in radians: θ = {formatNumber(metrics.thetaRad, 4)} rad
          </text>
        </svg>
      </div>
      <div className="ci-derive-controls ci-derive-controls-2">
        <label className="ci-inline-field" htmlFor={`ci-d${mode}-radius`}>
          <span className="sd-field-label">Radius r = {radius}</span>
          <input
            id={`ci-d${mode}-radius`}
            type="range"
            min={2}
            max={10}
            step={1}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="ci-range"
          />
        </label>
        <label className="ci-inline-field" htmlFor={`ci-d${mode}-theta`}>
          <span className="sd-field-label">Central angle θ = {theta}°</span>
          <input
            id={`ci-d${mode}-theta`}
            type="range"
            min={0}
            max={360}
            step={5}
            value={theta}
            onChange={(event) => setTheta(Number(event.target.value))}
            className="ci-range"
            data-testid={`derive${mode === "arc" ? 3 : 4}-theta`}
          />
        </label>
      </div>
      {step === 3 && (
        <p className="sd-small-note ci-derive-tip">
          Try the same calculation with radians: θ = {formatNumber(metrics.thetaRad, 4)} rad, r = {radius}. Then{" "}
          {mode === "arc" ? `s = rθ = ${radius}(${formatNumber(metrics.thetaRad, 4)}) = ${formatNumber(metrics.arcLength, 3)}.` : `A = ½r²θ = ½(${radius})²(${formatNumber(metrics.thetaRad, 4)}) = ${formatNumber(metrics.sectorArea, 3)}.`}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 5 — Inscribed angle theorem
   -------------------------------------------------------------------------- */

function Tick({ a, b, color, double = false }: { a: SvgPoint; b: SvgPoint; color: string; double?: boolean }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return (
    <g>
      <line x1={mx - nx * 5} y1={my - ny * 5} x2={mx + nx * 5} y2={my + ny * 5} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      {double && (
        <line x1={mx - nx * 5 + dx / len * 4} y1={my - ny * 5 + dy / len * 4} x2={mx + nx * 5 + dx / len * 4} y2={my + ny * 5 + dy / len * 4} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      )}
    </g>
  );
}

function InscribedDeriveVisual({ step }: { step: number }) {
  const [cPos, setCPos] = useState(90);
  const O: SvgPoint = { x: 196, y: 178 };
  const R = 106;
  const A = polarSvg(O, R, 210);
  const B = polarSvg(O, R, 330);
  const Cc = polarSvg(O, R, cPos);
  const inscribed = cornerArcPath(Cc, A, B, 34);
  const central = cornerArcPath(O, A, B, 34);
  const atA = cornerArcPath(A, O, Cc, 21);
  const atB = cornerArcPath(B, O, Cc, 21);
  const cx = cornerArcPath(Cc, A, O, 21);
  const cy = cornerArcPath(Cc, B, O, 21);
  const showRadii = step >= 1;
  const showSplit = step >= 2;
  const arcLabel = polarSvg(O, R + 24, 270);

  // Keep the labels for the split angles near the angle they describe.
  const clampLabel = (p: SvgPoint) => ({ x: Math.max(54, Math.min(390, p.x)), y: Math.max(36, Math.min(300, p.y)) });

  return (
    <div className="ci-derive-demo">
      <div className="ci-derive-split">
        <div className="dark-canvas ci-derive-canvas">
          <svg
            viewBox="0 0 420 340"
            className="ci-static-svg"
            role="img"
            aria-label={`Circle centre O. Points A and B are on the lower part of the circle, and C is on the major arc. Intercepted arc AB is 120 degrees. Inscribed angle ACB is ${formatNumber(inscribed.angleDeg, 1)} degrees. Central angle AOB is ${formatNumber(central.angleDeg, 1)} degrees.`}
          >
            <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
            <path d={arcPath(O, R, 210, 330)} fill="none" stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
            {showRadii && (
              <>
                <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={C.purple} strokeWidth={1.8} strokeDasharray="5 4" />
                <line x1={O.x} y1={O.y} x2={B.x} y2={B.y} stroke={C.purple} strokeWidth={1.8} strokeDasharray="5 4" />
                <line x1={O.x} y1={O.y} x2={Cc.x} y2={Cc.y} stroke={C.green} strokeWidth={1.8} strokeDasharray="5 4" />
                <path d={central.d} fill="none" stroke={C.green} strokeWidth={2.8} strokeLinecap="round" />
              </>
            )}
            <line x1={Cc.x} y1={Cc.y} x2={A.x} y2={A.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
            <line x1={Cc.x} y1={Cc.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
            <path d={inscribed.d} fill="none" stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
            {showSplit && (
              <>
                <path d={atA.d} fill="none" stroke={C.soft} strokeWidth={1.8} />
                <path d={atB.d} fill="none" stroke={C.soft} strokeWidth={1.8} />
                <path d={cx.d} fill="none" stroke={C.blue} strokeWidth={2} />
                <path d={cy.d} fill="none" stroke={C.blue} strokeWidth={2} />
                <Tick a={O} b={A} color={C.purple} />
                <Tick a={O} b={Cc} color={C.purple} />
                <Tick a={O} b={B} color={C.green} double />
                <Tick a={O} b={Cc} color={C.green} double />
              </>
            )}
            <circle cx={O.x} cy={O.y} r={4.4} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
            <circle cx={A.x} cy={A.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
            <circle cx={B.x} cy={B.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
            <circle cx={Cc.x} cy={Cc.y} r={5} fill={C.blue} stroke={C.halo} strokeWidth={1.5} />
            <text x={O.x - 12} y={O.y + 17} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.edge}>O</text>
            <text x={A.x - 13} y={A.y + 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.amber}>A</text>
            <text x={B.x + 13} y={B.y + 6} textAnchor="start" fontSize={12.5} fontWeight={700} fill={C.amber}>B</text>
            <text x={Cc.x + 13} y={Cc.y - 5} fontSize={12.5} fontWeight={700} fill={C.blue}>C</text>
            <text x={arcLabel.x} y={arcLabel.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={750} fill={C.amber}>arc AB = 120°</text>
            <text x={inscribed.mid.x} y={inscribed.mid.y + 4} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.blue}>
              {formatNumber(inscribed.angleDeg, 1)}°
            </text>
            {showRadii && (
              <text x={central.mid.x} y={central.mid.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={750} fill={C.green}>
                {formatNumber(central.angleDeg, 1)}°
              </text>
            )}
            {showSplit && (
              <>
                <text x={clampLabel(cx.mid).x} y={clampLabel(cx.mid).y} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.blue}>x</text>
                <text x={clampLabel(cy.mid).x} y={clampLabel(cy.mid).y} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.blue}>y</text>
                <text x={clampLabel(atA.mid).x} y={clampLabel(atA.mid).y} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.soft}>x</text>
                <text x={clampLabel(atB.mid).x} y={clampLabel(atB.mid).y} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.soft}>y</text>
              </>
            )}
          </svg>
        </div>
        <div className="ci-derive-side">
          <div className="ci-readout-strip ci-readout-strip-vertical" aria-live="polite">
            <div><span>Intercepted arc AB</span><strong>120°</strong></div>
            <div><span>Central angle AOB</span><strong>{formatNumber(central.angleDeg, 1)}°</strong></div>
            <div><span>Inscribed angle ACB</span><strong>{formatNumber(inscribed.angleDeg, 1)}°</strong></div>
          </div>
          <label className="ci-inline-field" htmlFor="ci-derive5-c">
            <span className="sd-field-label">Move C along the major arc: {cPos}°</span>
            <input
              id="ci-derive5-c"
              type="range"
              min={30}
              max={150}
              step={2}
              value={cPos}
              onChange={(event) => setCPos(Number(event.target.value))}
              className="ci-range"
              data-testid="derive5-c-slider"
            />
          </label>
          <p className="sd-small-note">
            Notice that as C moves, the shape of the inscribed angle changes, but its measure stays exactly half of 120°.
            The arc AB does not move.
          </p>
          {step === 0 && (
            <p className="sd-small-note ci-derive-tip">
              The blue angle at C opens onto the orange arc AB. Compare it with the 120° arc.
            </p>
          )}
          {step === 2 && (
            <p className="sd-small-note ci-derive-tip">
              The dashed radius OC splits the inscribed angle into x + y. Each small triangle has two equal radii, so its
              base angles match: the angles at A and C are both x, and the angles at B and C are both y.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Derivation 6 — Equation of a circle from the Pythagorean theorem
   -------------------------------------------------------------------------- */

function EquationDeriveVisual({ step }: { step: number }) {
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [r, setR] = useState(4);
  const [angle, setAngle] = useState(52);
  const rad = (angle * Math.PI) / 180;
  const px = h + r * Math.cos(rad);
  const py = k + r * Math.sin(rad);
  const center: Point = { x: h, y: k };
  const p: Point = { x: px, y: py };
  const foot: Point = { x: px, y: k };
  const equation = circleEquation(center, r);

  const xMin = Math.min(-2, Math.floor(h - r - 1));
  const xMax = Math.max(2, Math.ceil(h + r + 1));
  const yMin = Math.min(-2, Math.floor(k - r - 1));
  const yMax = Math.max(2, Math.ceil(k + r + 1));
  const W = 640;
  const H = 374;
  const left = 24;
  const right = W - 24;
  const top = 16;
  const bottom = H - 30;
  const scale = Math.min((right - left) / (xMax - xMin), (bottom - top) / (yMax - yMin));
  const plotW = (xMax - xMin) * scale;
  const plotH = (yMax - yMin) * scale;
  const ox = left + (right - left - plotW) / 2;
  const oy = top + (bottom - top - plotH) / 2;
  const toSvg = (x: number, y: number): SvgPoint => ({
    x: ox + (x - xMin) * scale,
    y: oy + (yMax - y) * scale,
  });
  const O = toSvg(h, k);
  const P = toSvg(px, py);
  const F = toSvg(foot.x, foot.y);
  const origin = toSvg(0, 0);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let x = xMin; x <= xMax; x += 1) xs.push(x);
  for (let y = yMin; y <= yMax; y += 1) ys.push(y);

  return (
    <div className="ci-derive-demo">
      <div className="dark-canvas ci-derive-canvas">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="ci-static-svg"
          role="img"
          aria-label={`Coordinate plane with a circle centred at (${formatNumber(h)}, ${formatNumber(k)}) and radius ${r}. Point P at (${formatNumber(px, 2)}, ${formatNumber(py, 2)}) lies on the circle. A right triangle shows horizontal leg ${formatNumber(Math.abs(px - h), 2)}, vertical leg ${formatNumber(Math.abs(py - k), 2)}, and hypotenuse r = ${r}.`}
        >
          <defs>
            <clipPath id="ci-derive-equation-clip">
              <rect x={left} y={top} width={right - left} height={bottom - top} rx={12} />
            </clipPath>
          </defs>
          <rect x={left} y={top} width={right - left} height={bottom - top} rx={12} fill="rgba(255,255,255,0.025)" />
          <g clipPath="url(#ci-derive-equation-clip)">
            {xs.map((x) => {
              const a = toSvg(x, yMin);
              const b = toSvg(x, yMax);
              return <line key={`x-${x}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={x === 0 ? C.axis : C.grid} strokeWidth={x === 0 ? 1.6 : 1} />;
            })}
            {ys.map((y) => {
              const a = toSvg(xMin, y);
              const b = toSvg(xMax, y);
              return <line key={`y-${y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={y === 0 ? C.axis : C.grid} strokeWidth={y === 0 ? 1.6 : 1} />;
            })}
            <circle cx={O.x} cy={O.y} r={r * scale} fill="rgba(255,181,71,0.08)" stroke={C.amber} strokeWidth={2.6} />
            <line x1={O.x} y1={O.y} x2={F.x} y2={F.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
            <line x1={F.x} y1={F.y} x2={P.x} y2={P.y} stroke={C.pink} strokeWidth={2.6} strokeLinecap="round" />
            <line x1={O.x} y1={O.y} x2={P.x} y2={P.y} stroke={C.purple} strokeWidth={2.8} strokeLinecap="round" />
            <path d={rightAnglePath(F, O, P, 11)} fill="none" stroke={C.green} strokeWidth={2} />
          </g>
          {xs.map((x) => (
            <text key={`xl-${x}`} x={toSvg(x, 0).x} y={Math.min(bottom - 4, origin.y + 15)} textAnchor="middle" fontSize={9.5} fill={C.muted}>{x}</text>
          ))}
          {ys.map((y) => (
            <text key={`yl-${y}`} x={Math.max(left + 10, origin.x - 7)} y={toSvg(0, y).y + 4} textAnchor="end" fontSize={9.5} fill={C.muted}>{y}</text>
          ))}
          <circle cx={O.x} cy={O.y} r={4.6} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
          <circle cx={P.x} cy={P.y} r={4.8} fill={C.purple} stroke={C.halo} strokeWidth={1.5} />
          <text x={O.x - 9} y={O.y + 19} textAnchor="end" fontSize={12} fontWeight={750} fill={C.amber} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
            ({formatNumber(h, 1)}, {formatNumber(k, 1)})
          </text>
          <text x={P.x + 10} y={P.y - 8} fontSize={12} fontWeight={750} fill={C.purple} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
            P({formatNumber(px, 2)}, {formatNumber(py, 2)})
          </text>
          {Math.abs(px - h) > 0.35 && (
            <text x={(O.x + F.x) / 2} y={(O.y + F.y) / 2 + 20} textAnchor="middle" fontSize={12} fontWeight={750} fill={C.blue} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
              |x − h| = {formatNumber(Math.abs(px - h), 2)}
            </text>
          )}
          {Math.abs(py - k) > 0.35 && (
            <text x={(F.x + P.x) / 2 + 10} y={(F.y + P.y) / 2 + 4} fontSize={12} fontWeight={750} fill={C.pink} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
              |y − k| = {formatNumber(Math.abs(py - k), 2)}
            </text>
          )}
          <text x={(O.x + P.x) / 2 - 12} y={(O.y + P.y) / 2 - 8} fontSize={12.5} fontWeight={800} fill={C.purple} stroke={C.halo} strokeWidth={4} style={{ paintOrder: "stroke" }}>
            r = {r}
          </text>
        </svg>
      </div>
      <div className="ci-derive-controls ci-derive-grid-controls">
        <label className="ci-inline-field" htmlFor="ci-d6-h">
          <span className="sd-field-label">Centre h = {formatNumber(h, 1)}</span>
          <input id="ci-d6-h" type="range" min={-3} max={4} step={0.5} value={h} onChange={(event) => setH(Number(event.target.value))} className="ci-range" data-testid="derive6-h" />
        </label>
        <label className="ci-inline-field" htmlFor="ci-d6-k">
          <span className="sd-field-label">Centre k = {formatNumber(k, 1)}</span>
          <input id="ci-d6-k" type="range" min={-3} max={3} step={0.5} value={k} onChange={(event) => setK(Number(event.target.value))} className="ci-range" data-testid="derive6-k" />
        </label>
        <label className="ci-inline-field" htmlFor="ci-d6-r">
          <span className="sd-field-label">Radius r = {r}</span>
          <input id="ci-d6-r" type="range" min={2} max={5} step={0.5} value={r} onChange={(event) => setR(Number(event.target.value))} className="ci-range" data-testid="derive6-r" />
        </label>
        <label className="ci-inline-field" htmlFor="ci-d6-angle">
          <span className="sd-field-label">Point P around circle: {angle}°</span>
          <input id="ci-d6-angle" type="range" min={0} max={360} step={1} value={angle} onChange={(event) => setAngle(Number(event.target.value))} className="ci-range" data-testid="derive6-angle" />
        </label>
      </div>
      <div className="ci-preset-row">
        <span className="sd-small-note">Quick centres:</span>
        <button type="button" className="sd-chip" onClick={() => { setH(0); setK(0); }} data-testid="derive6-origin">Origin (0, 0)</button>
        <button type="button" className="sd-chip" onClick={() => { setH(2); setK(-1); }} data-testid="derive6-shifted">Shifted (2, −1)</button>
        <button type="button" className="sd-chip" onClick={() => { setH(-2); setK(2); }} data-testid="derive6-shifted-negative">Shifted (−2, 2)</button>
      </div>
      <div className="ci-equation-banner" aria-live="polite">
        <Tex>{equation ? equation.latex : ""}</Tex>
        <span className="sd-small-note">
          Right triangle: ({formatNumber(Math.abs(px - h), 2)})² + ({formatNumber(Math.abs(py - k), 2)})² = {r}² ={" "}
          {r * r}. Using signed differences, that is (x − h)² + (y − k)² = r².
        </span>
      </div>
      {step === 0 && (
        <p className="sd-small-note ci-derive-tip">
          Start with the centre at the origin. The horizontal and vertical legs of the right triangle are the coordinates x
          and y of point P, and the hypotenuse is the radius r.
        </p>
      )}
      {step === 2 && (
        <p className="sd-small-note ci-derive-tip">
          Move the centre sliders, or choose a shifted centre. The legs shorten or lengthen by h and k: the horizontal leg
          becomes |x − h| and the vertical leg becomes |y − k|.
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Section shell
   -------------------------------------------------------------------------- */

export function CirclesDeriveSection() {
  const arcFormulaInfo = piForm(4 * Math.PI);

  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-derive-title">
      <SectionHeader
        id="ci-derive-title"
        eyebrow="10 — Derive"
        title="Where the Formulas Come From"
        lead="Six guided derivations build the circle formulas from reasoning, not memory. In each one, start with the visual, follow the steps, and reveal the formula only after the argument is complete."
      />

      <div className="ci-derive-list">
        <DeriveCard
          number={1}
          title="Circumference: C = 2πr"
          intro="Where does 2πr come from? Compare the distance around a circle with the distance across it."
          testIdPrefix="derive1"
          renderVisual={(step) => <CircumferenceDeriveVisual />}
          steps={[
            {
              title: "Start with a circle",
              body: "The diameter $d$ goes straight across through the centre. The circumference $C$ is the distance all the way around the edge. Move the radius slider: both lengths change, but their ratio might not.",
            },
            {
              title: "Compare circumference with diameter",
              body: "Unroll the circumference into a straight bar. Lay diameters end to end along it. Three whole diameters fit, with a small piece left over. That leftover piece is about $0.14159$ of a diameter.",
            },
            {
              title: "The ratio is always π",
              body: "For every circle, no matter its size, $C \\div d$ gives the same irrational number $\\pi \\approx 3.14159$. So $\\dfrac{C}{d} = \\pi$, which is the definition of π as the circumference-to-diameter ratio. Multiply both sides by $d$: $C = \\pi d$.",
            },
            {
              title: "Replace d with 2r",
              body: "A diameter is two radii: $d = 2r$. Substitute $2r$ for $d$ in $C = \\pi d$: $C = \\pi(2r) = 2\\pi r$. The two circumference formulas are equivalent.",
            },
          ]}
          formulaLatex="C = 2\\pi r = \\pi d"
          formulaAria="Circumference C equals 2 pi r, which equals pi d"
          formulaNote="Both forms give the same length. Use C = 2πr with a radius and C = πd with a diameter."
        />

        <DeriveCard
          number={2}
          title="Area: A = πr²"
          intro="Cut a circle into sectors and rearrange them. The shape approaches a rectangle whose base and height you can measure."
          testIdPrefix="derive2"
          renderVisual={(step) => <AreaDeriveVisual step={step} />}
          steps={AREA_DERIVE_STEPS}
          formulaLatex="A = \\pi r^2"
          formulaAria="Area A equals pi times r squared"
          formulaNote="Use more sectors in the visual to see the base approach πr and the height approach r. Area is in square units."
        />

        <DeriveCard
          number={3}
          title="Arc length as a fraction of circumference"
          intro="An arc is part of the edge. Its share of the circumference is set by the central angle's share of a full turn."
          testIdPrefix="derive3"
          renderVisual={(step) => <ArcSectorDeriveVisual mode="arc" step={step} />}
          steps={[
            {
              title: "Start with the whole circumference",
              body: "A full circle has circumference $C = 2\\pi r$. A full turn at the centre is $360^\\circ$ (or $2\\pi$ radians).",
            },
            {
              title: "Find the angle's fraction of a full turn",
              body: "A central angle of $\\theta$ degrees is the fraction $\\dfrac{\\theta}{360^\\circ}$ of one full turn. For example, $90^\\circ$ is $\\dfrac{90}{360} = \\dfrac{1}{4}$ of a full turn.",
            },
            {
              title: "Take the same fraction of the circumference",
              body: "The arc is cut off by the same central angle, so it is the same fraction of the whole edge: $s = \\dfrac{\\theta}{360^\\circ} \\cdot C$. Substitute $C = 2\\pi r$ to get $s = \\dfrac{\\theta}{360^\\circ} \\cdot 2\\pi r$.",
            },
            {
              title: "Check with radians",
              body: "In radians, a full turn is $2\\pi$, so the fraction is $\\dfrac{\\theta}{2\\pi}$. Multiply by $2\\pi r$: $s = \\dfrac{\\theta}{2\\pi}(2\\pi r) = r\\theta$. For example, $r = 6$ and $\\theta = \\frac{2\\pi}{3}$ gives $s = 6 \\cdot \\frac{2\\pi}{3} = 4\\pi \\approx " + arcFormulaInfo.approx + "$.",
            },
          ]}
          formulaLatex="s = \\dfrac{\\theta}{360^\\circ}\\,(2\\pi r) \\qquad s = r\\theta \\;\\;(\\theta \\text{ in radians})"
          formulaAria="Arc length s equals theta over 360 degrees times 2 pi r. In radians, s equals r theta."
          formulaNote="Choose the formula that matches the angle unit. Never put degrees into s = rθ."
        />

        <DeriveCard
          number={4}
          title="Sector area as a fraction of circle area"
          intro="A sector is a slice of the whole disc. Its area has the same fraction of πr² as its central angle has of a full turn."
          testIdPrefix="derive4"
          renderVisual={(step) => <ArcSectorDeriveVisual mode="sector" step={step} />}
          steps={[
            {
              title: "Start with the whole circle's area",
              body: "A full circle of radius $r$ has area $\\pi r^2$. A full turn is $360^\\circ$ (or $2\\pi$ radians).",
            },
            {
              title: "Measure how much of the turn the sector covers",
              body: "The two radii of a sector make a central angle $\\theta$. The sector covers the fraction $\\dfrac{\\theta}{360^\\circ}$ of the full circle. For instance, $120^\\circ$ is $\\dfrac{120}{360} = \\dfrac{1}{3}$ of the circle.",
            },
            {
              title: "Take that fraction of the area",
              body: "Multiply the whole area by the fraction: $A = \\dfrac{\\theta}{360^\\circ} \\cdot \\pi r^2$. It is the same reasoning as arc length, but the whole amount is an area instead of a length.",
            },
            {
              title: "Check with radians",
              body: "With θ in radians, the fraction is $\\dfrac{\\theta}{2\\pi}$. Multiply by $\\pi r^2$: $A = \\dfrac{\\theta}{2\\pi}(\\pi r^2) = \\dfrac{1}{2}r^2\\theta$. Example: $r = 6$ and $\\theta = \\frac{\\pi}{2}$ gives $A = \\frac{1}{2}(36)\\left(\\frac{\\pi}{2}\\right) = 9\\pi \\approx 28.27$.",
            },
          ]}
          formulaLatex="A = \\dfrac{\\theta}{360^\\circ}\\,(\\pi r^2) \\qquad A = \\tfrac{1}{2}r^2\\theta \\;\\;(\\theta \\text{ in radians})"
          formulaAria="Sector area A equals theta over 360 degrees times pi r squared. In radians, A equals one half r squared theta."
          formulaNote="A sector area is an area, so its units are square units. Check that the angle unit matches the formula."
        />

        <DeriveCard
          number={5}
          title="The Inscribed Angle Theorem"
          intro="Why is an inscribed angle exactly half its intercepted arc? Move point C and follow the angle split."
          testIdPrefix="derive5"
          renderVisual={(step) => <InscribedDeriveVisual step={step} />}
          steps={[
            {
              title: "Start with an inscribed angle and its arc",
              body: "Points $A$ and $B$ stay fixed on the circle, so arc $AB$ stays $120^\\circ$. Move point $C$ along the major arc. The blue inscribed angle $\\angle ACB$ changes shape, but watch its measure: it stays $60^\\circ$.",
            },
            {
              title: "Draw radii to the centre",
              body: "Join the centre $O$ to $A$, $B$, and $C$. The central angle $\\angle AOB$ intercepts the same arc $AB$, so it measures $120^\\circ$, the same as the arc. Now compare $\\angle ACB$ with $\\angle AOB$.",
            },
            {
              title: "Split the inscribed angle into two isosceles triangles",
              body: "Radius $OC$ divides $\\angle ACB$ into two parts, $x$ and $y$, so $\\angle ACB = x + y$. In triangle $OAC$, $OA = OC$ because both are radii, so the base angles are equal: $\\angle OAC = \\angle OCA = x$. In triangle $OBC$, $OB = OC$, so $\\angle OBC = \\angle OCB = y$.",
            },
            {
              title: "Relate the angles at the centre",
              body: "In triangle $OAC$, the angle at $O$ is $\\angle AOC = 180^\\circ - 2x$. In triangle $OBC$, $\\angle BOC = 180^\\circ - 2y$. The three angles around $O$ add to $360^\\circ$, so the remaining central angle is $\\angle AOB = 360^\\circ - (180^\\circ - 2x) - (180^\\circ - 2y) = 2x + 2y = 2(x + y)$.",
            },
            {
              title: "Divide by two",
              body: "We found $\\angle AOB = 2(x + y)$ and $\\angle ACB = x + y$. Therefore $\\angle ACB = \\frac{1}{2}\\angle AOB$. The central angle equals the intercepted arc $AB$, so the inscribed angle is half the intercepted arc.",
            },
          ]}
          formulaLatex="\\theta_{\\text{inscribed}} = \\tfrac{1}{2}\\,\\widehat{AB}"
          formulaAria="The inscribed angle equals one half of the measure of its intercepted arc"
          formulaNote="Equivalently, the central angle on the same arc is twice the inscribed angle. Inscribed angles on the same arc are equal."
        />

        <DeriveCard
          number={6}
          title="Equation of a circle from the Pythagorean theorem"
          intro="A circle is a set of points at a fixed distance from a centre. The distance formula is the Pythagorean theorem, so the equation follows directly."
          testIdPrefix="derive6"
          renderVisual={(step) => <EquationDeriveVisual step={step} />}
          steps={[
            {
              title: "Start with a circle centred at the origin",
              body: "Let a point $P(x, y)$ lie on a circle centred at $(0, 0)$ with radius $r$. Drop a perpendicular from $P$ to the x-axis. This makes a right triangle with horizontal leg $|x|$, vertical leg $|y|$, and hypotenuse $r$.",
            },
            {
              title: "Apply the Pythagorean theorem",
              body: "The theorem says $\\text{leg}^2 + \\text{leg}^2 = \\text{hypotenuse}^2$, so $|x|^2 + |y|^2 = r^2$. Since a square is never negative, $|x|^2 = x^2$ and $|y|^2 = y^2$. Thus $x^2 + y^2 = r^2$.",
            },
            {
              title: "Move the centre to (h, k)",
              body: "Now put the centre at $(h, k)$. The horizontal distance from the centre to $P$ is $|x - h|$ and the vertical distance is $|y - k|$. Use the sliders or quick centres above to shift the circle; the right triangle moves with it.",
            },
            {
              title: "Apply the theorem again",
              body: "The legs are now $|x - h|$ and $|y - k|$, and the hypotenuse is still $r$. So $|x - h|^2 + |y - k|^2 = r^2$, which is the same as $(x - h)^2 + (y - k)^2 = r^2$. Every point on the circle satisfies it, and no other point does.",
            },
          ]}
          formulaLatex="(x - h)^2 + (y - k)^2 = r^2"
          formulaAria="x minus h squared plus y minus k squared equals r squared"
          formulaNote="Centre (h, k), radius r > 0. When h = 0 and k = 0, the equation simplifies to x² + y² = r²."
        />
      </div>
    </section>
  );
}
