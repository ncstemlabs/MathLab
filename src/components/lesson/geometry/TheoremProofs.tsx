"use client";

import { useEffect, useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { arcInfo, angleBetween, formatAngle, pointAlong, type Pt } from "@/lib/geometry";

const COLORS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
  blue: "#5fa8ff",
  amber: "#ffb547",
  green: "#3ddc97",
  purple: "#c08bff",
  pink: "#ff8fab",
};

interface ProofStep {
  title: string;
  text: string;
  equation?: string;
}

interface ProofControlsProps {
  step: number;
  last: number;
  playing: boolean;
  onBack: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
  onJump: (step: number) => void;
}

function ProofControls({
  step,
  last,
  playing,
  onBack,
  onNext,
  onTogglePlay,
  onReset,
  onJump,
}: ProofControlsProps) {
  return (
    <div className="proof-controls">
      <div className="proof-buttons">
        <button type="button" className="button button-ghost" onClick={onBack} disabled={step === 0}>
          ← Back
        </button>
        <button type="button" className="button button-primary" onClick={onTogglePlay}>
          {playing ? "Pause" : step >= last ? "Play again" : "Play"}
        </button>
        <button type="button" className="button button-ghost" onClick={onNext} disabled={step === last}>
          Next step →
        </button>
        <button
          type="button"
          className="button button-quiet"
          onClick={onReset}
          disabled={step === 0 && !playing}
        >
          Reset
        </button>
      </div>
      <div className="proof-step-track" role="group" aria-label="Proof steps">
        {Array.from({ length: last + 1 }, (_, index) => (
          <button
            key={index}
            type="button"
            className={`proof-dot${index === step ? " is-active" : ""}${index < step ? " is-done" : ""}`}
            aria-label={`Step ${index + 1} of ${last + 1}`}
            aria-current={index === step ? "step" : undefined}
            onClick={() => onJump(index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <span className="proof-progress-text">Step {step + 1} of {last + 1}</span>
    </div>
  );
}

function HaloText({
  x,
  y,
  text,
  color,
  size = 14,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={700}
      fill={color}
      stroke={COLORS.halo}
      strokeWidth={5}
      strokeLinejoin="round"
      style={{ paintOrder: "stroke" }}
    >
      {text}
    </text>
  );
}

function Chevron({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M ${x - 6} ${y - 7} L ${x + 1} ${y} L ${x - 6} ${y + 7}`}
      fill="none"
      stroke={COLORS.muted}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/* --------------------------------------------------------------------------
   Triangle angle sum proof
   -------------------------------------------------------------------------- */

export function AngleSumProof() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = 4;

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((value) => Math.min(last, value + 1)), 2400);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  const A: Pt = { x: 75, y: 330 };
  const B: Pt = { x: 485, y: 330 };
  const C: Pt = { x: 300, y: 95 };
  const angleA = angleBetween(A, B, C);
  const angleB = angleBetween(B, A, C);
  const angleC = angleBetween(C, A, B);
  const aTxt = formatAngle(angleA);
  const bTxt = formatAngle(angleB);
  const cTxt = formatAngle(angleC);

  const L = { x: C.x - 90, y: C.y };
  const R = { x: C.x + 90, y: C.y };
  const arcA = arcInfo(A, B, C, 30, 15);
  const arcB = arcInfo(B, A, C, 30, 15);
  const arcC = arcInfo(C, A, B, 34, 15);
  const arcLeft = arcInfo(C, L, A, 32, 17);
  const arcRight = arcInfo(C, B, R, 32, 17);
  const lPoint = pointAlong(C, L, 72);
  const rPoint = pointAlong(C, R, 72);
  const straightArc = `M ${lPoint.x.toFixed(2)} ${lPoint.y.toFixed(2)} A 72 72 0 0 0 ${rPoint.x.toFixed(2)} ${rPoint.y.toFixed(2)}`;

  const steps: ProofStep[] = [
    {
      title: "Start with triangle ABC",
      text: `The three interior angles are A ≈ ${aTxt}, B ≈ ${bTxt}, and C ≈ ${cTxt}. We want to show that their sum is always 180°.`,
      equation: "A + B + C = 180^\\circ",
    },
    {
      title: "Draw a parallel line through C",
      text: "Through vertex C, draw the line parallel to side AB. Through a point not on a line, there is exactly one line parallel to the given line.",
      equation: "\\text{line through } C \\parallel AB",
    },
    {
      title: "Match angle A with an alternate interior angle",
      text: `Line AC works as a transversal across the two parallel lines. The angle at A and the angle on the left of C are alternate interior angles, so they are equal. The left part of the straight angle at C equals A ≈ ${aTxt}.`,
      equation: "\\text{left angle at } C = A",
    },
    {
      title: "Match angle B with the other alternate interior angle",
      text: `Line BC is also a transversal. The angle at B and the angle on the right of C are alternate interior angles, so they are equal. The right part of the straight angle at C equals B ≈ ${bTxt}.`,
      equation: "\\text{right angle at } C = B",
    },
    {
      title: "The three angles at C form a straight angle",
      text: `At C, the shaded angles A, C, and B sit side by side and fill the straight angle along the parallel line. A straight angle is 180°, so A + C + B = 180°. Check with the angles above: ${aTxt} + ${cTxt} + ${bTxt} = 180°.`,
      equation: "A + C + B = 180^\\circ",
    },
  ];
  const current = steps[step];

  return (
    <div className="proof-player">
      <div className="dark-canvas geo-canvas-card proof-canvas">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Animated proof</span>
          <span className="canvas-badge">Triangle angle sum</span>
        </div>
        <svg
          viewBox="0 0 560 420"
          className="proof-svg"
          role="img"
          aria-label={`Animated proof that the interior angles of a triangle add to 180 degrees. Step ${step + 1} of 5: ${current.title}.`}
        >
          {/* Triangle */}
          <path
            d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`}
            fill="rgba(215, 227, 255, 0.05)"
            stroke={COLORS.edge}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />

          {/* Base parallel markers */}
          <Chevron x={150} y={330} />
          <Chevron x={430} y={330} />

          {/* Parallel line through C */}
          <g className="proof-fade" style={{ opacity: step >= 1 ? 1 : 0 }}>
            <line x1={36} y1={C.y} x2={524} y2={C.y} stroke={COLORS.purple} strokeWidth={2.4} strokeDasharray="8 6" strokeLinecap="round" />
            <Chevron x={110} y={C.y} />
            <Chevron x={470} y={C.y} />
            <text x={524} y={C.y - 12} textAnchor="end" fontSize={11.5} fill={COLORS.purple}>
              line parallel to AB
            </text>
          </g>

          {/* Interior arcs at A, B, C */}
          <path
            d={arcA.d}
            fill="none"
            stroke={COLORS.blue}
            strokeWidth={step === 2 ? 3.8 : step >= 4 ? 3.1 : 2.5}
            strokeLinecap="round"
          />
          <HaloText x={arcA.label.x} y={arcA.label.y + 5} text="A" color={COLORS.blue} size={15} />

          <path
            d={arcB.d}
            fill="none"
            stroke={COLORS.amber}
            strokeWidth={step === 3 ? 3.8 : step >= 4 ? 3.1 : 2.5}
            strokeLinecap="round"
          />
          <HaloText x={arcB.label.x} y={arcB.label.y + 5} text="B" color={COLORS.amber} size={15} />

          <path
            d={arcC.d}
            fill="none"
            stroke={COLORS.green}
            strokeWidth={step >= 4 ? 3.2 : 2.5}
            strokeLinecap="round"
          />
          <HaloText x={arcC.label.x} y={arcC.label.y + 5} text="C" color={COLORS.green} size={15} />

          {/* Alternate interior angle at the left of C */}
          <g className="proof-fade" style={{ opacity: step >= 2 ? 1 : 0 }}>
            <path d={arcLeft.d} fill="none" stroke={COLORS.blue} strokeWidth={3.4} strokeLinecap="round" />
            <HaloText x={arcLeft.label.x} y={arcLeft.label.y + 5} text="A" color={COLORS.blue} size={15} />
          </g>

          {/* Alternate interior angle at the right of C */}
          <g className="proof-fade" style={{ opacity: step >= 3 ? 1 : 0 }}>
            <path d={arcRight.d} fill="none" stroke={COLORS.amber} strokeWidth={3.4} strokeLinecap="round" />
            <HaloText x={arcRight.label.x} y={arcRight.label.y + 5} text="B" color={COLORS.amber} size={15} />
          </g>

          {/* Straight angle bracket */}
          <g className="proof-fade" style={{ opacity: step >= 4 ? 1 : 0 }}>
            <path d={straightArc} fill="none" stroke={COLORS.purple} strokeWidth={2.4} strokeDasharray="6 5" strokeLinecap="round" />
            <HaloText x={C.x} y={C.y + 100} text="straight angle = 180°" color={COLORS.purple} size={13} />
          </g>

          {/* Vertices */}
          <circle cx={A.x} cy={A.y} r={5} fill={COLORS.blue} stroke={COLORS.halo} strokeWidth={1.6} />
          <circle cx={B.x} cy={B.y} r={5} fill={COLORS.amber} stroke={COLORS.halo} strokeWidth={1.6} />
          <circle cx={C.x} cy={C.y} r={5} fill={COLORS.green} stroke={COLORS.halo} strokeWidth={1.6} />
          <HaloText x={A.x - 16} y={A.y + 22} text="A" color={COLORS.blue} size={15} />
          <HaloText x={B.x + 16} y={B.y + 22} text="B" color={COLORS.amber} size={15} />
          <HaloText x={C.x + 14} y={C.y - 12} text="C" color={COLORS.green} size={15} anchor="start" />
        </svg>
      </div>

      <ProofControls
        step={step}
        last={last}
        playing={playing}
        onBack={() => {
          setPlaying(false);
          setStep((value) => Math.max(0, value - 1));
        }}
        onNext={() => {
          setPlaying(false);
          setStep((value) => Math.min(last, value + 1));
        }}
        onTogglePlay={() => {
          if (playing) {
            setPlaying(false);
            return;
          }
          if (step >= last) setStep(0);
          setPlaying(true);
        }}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
        onJump={(target) => {
          setPlaying(false);
          setStep(target);
        }}
      />

      <div className="proof-explain" role="status" aria-live="polite">
        <span className="proof-explain-label">Step {step + 1} of {last + 1}</span>
        <h3 className="proof-explain-title">{current.title}</h3>
        <p className="proof-explain-text"><RichText text={current.text} /></p>
        {current.equation && (
          <div className="proof-equation">
            <Tex display>{current.equation}</Tex>
          </div>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Exterior angle theorem proof
   -------------------------------------------------------------------------- */

export function ExteriorAngleProof() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = 4;

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((value) => Math.min(last, value + 1)), 2400);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  const A: Pt = { x: 180, y: 100 };
  const B: Pt = { x: 100, y: 320 };
  const C: Pt = { x: 480, y: 320 };
  const D: Pt = { x: 536, y: 320 };
  const angleA = angleBetween(A, B, C);
  const angleB = angleBetween(B, A, C);
  const angleC = angleBetween(C, B, A);
  const exterior = 180 - angleC;
  const aTxt = formatAngle(angleA);
  const bTxt = formatAngle(angleB);
  const cTxt = formatAngle(angleC);
  const extTxt = formatAngle(exterior);

  const arcA = arcInfo(A, B, C, 30, 15);
  const arcB = arcInfo(B, A, C, 30, 15);
  const arcC = arcInfo(C, B, A, 30, 15);
  const arcExt = arcInfo(C, D, A, 36, 18);

  const steps: ProofStep[] = [
    {
      title: "Start with triangle ABC",
      text: `Mark the three interior angles. Here A ≈ ${aTxt}, B ≈ ${bTxt}, and C ≈ ${cTxt}.`,
      equation: "A + B + C = 180^\\circ",
    },
    {
      title: "Extend side BC past C",
      text: "Extend side BC beyond vertex C to a point D. The angle between the extension CD and side CA is the exterior angle at C.",
      equation: "\\text{extend } BC \\text{ to } D",
    },
    {
      title: "The interior and exterior angles form a linear pair",
      text: `The interior angle C and the exterior angle at C sit next to each other on the straight line BCD. They are supplementary: C + exterior = 180°, so exterior = 180° − C. Here 180° − ${cTxt} = ${extTxt}.`,
      equation: "C + \\text{exterior} = 180^\\circ \\;\\Rightarrow\\; \\text{exterior} = 180^\\circ - C",
    },
    {
      title: "Use the triangle angle sum theorem",
      text: `The three interior angles add to 180°, so A + B + C = 180°. Subtracting C from both sides gives A + B = 180° − C.`,
      equation: "A + B + C = 180^\\circ \\;\\Rightarrow\\; A + B = 180^\\circ - C",
    },
    {
      title: "Both quantities equal 180° − C",
      text: `The exterior angle and A + B both equal 180° − C, so they must be equal: exterior = A + B. Check: ${aTxt} + ${bTxt} = ${extTxt}, which matches the exterior angle.`,
      equation: "\\text{exterior angle} = A + B",
    },
  ];
  const current = steps[step];

  const cStroke = step === 2 ? 3.8 : step >= 3 ? 3.1 : 2.5;
  const extStroke = step === 2 ? 3.8 : step >= 4 ? 3.6 : 2.8;
  const aStroke = step >= 3 ? 3.6 : 2.5;
  const bStroke = step >= 3 ? 3.6 : 2.5;

  return (
    <div className="proof-player">
      <div className="dark-canvas geo-canvas-card proof-canvas">
        <div className="diagram-head">
          <span className="canvas-eyebrow">Animated proof</span>
          <span className="canvas-badge">Exterior angle theorem</span>
        </div>
        <svg
          viewBox="0 0 560 420"
          className="proof-svg"
          role="img"
          aria-label={`Animated proof that an exterior angle of a triangle equals the sum of the two remote interior angles. Step ${step + 1} of 5: ${current.title}.`}
        >
          <path
            d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`}
            fill="rgba(215, 227, 255, 0.05)"
            stroke={COLORS.edge}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />

          {/* Extension of BC beyond C */}
          <g className="proof-fade" style={{ opacity: step >= 1 ? 1 : 0 }}>
            <line
              x1={C.x}
              y1={C.y}
              x2={D.x}
              y2={D.y}
              stroke={COLORS.pink}
              strokeWidth={2.8}
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
          </g>

          {/* Interior arcs */}
          <path d={arcA.d} fill="none" stroke={COLORS.blue} strokeWidth={aStroke} strokeLinecap="round" />
          <HaloText x={arcA.label.x} y={arcA.label.y + 5} text="A" color={COLORS.blue} size={15} />

          <path d={arcB.d} fill="none" stroke={COLORS.amber} strokeWidth={bStroke} strokeLinecap="round" />
          <HaloText x={arcB.label.x} y={arcB.label.y + 5} text="B" color={COLORS.amber} size={15} />

          <path d={arcC.d} fill="none" stroke={COLORS.green} strokeWidth={cStroke} strokeLinecap="round" />
          <HaloText x={arcC.label.x} y={arcC.label.y + 5} text="C" color={COLORS.green} size={15} />

          {/* Exterior angle */}
          <g className="proof-fade" style={{ opacity: step >= 1 ? 1 : 0 }}>
            <path d={arcExt.d} fill="none" stroke={COLORS.pink} strokeWidth={extStroke} strokeLinecap="round" />
            <HaloText x={arcExt.label.x} y={arcExt.label.y + 5} text="Exterior" color={COLORS.pink} size={12.5} />
          </g>

          {/* Vertices */}
          <circle cx={A.x} cy={A.y} r={5} fill={COLORS.blue} stroke={COLORS.halo} strokeWidth={1.6} />
          <circle cx={B.x} cy={B.y} r={5} fill={COLORS.amber} stroke={COLORS.halo} strokeWidth={1.6} />
          <circle cx={C.x} cy={C.y} r={5} fill={COLORS.green} stroke={COLORS.halo} strokeWidth={1.6} />
          <circle cx={D.x} cy={D.y} r={4.2} fill={COLORS.pink} stroke={COLORS.halo} strokeWidth={1.6} />
          <HaloText x={A.x - 12} y={A.y - 16} text="A" color={COLORS.blue} size={15} />
          <HaloText x={B.x - 4} y={B.y + 26} text="B" color={COLORS.amber} size={15} />
          <HaloText x={C.x + 2} y={C.y + 26} text="C" color={COLORS.green} size={15} />
          <HaloText x={D.x - 4} y={D.y + 26} text="D" color={COLORS.pink} size={15} />
        </svg>
      </div>

      <ProofControls
        step={step}
        last={last}
        playing={playing}
        onBack={() => {
          setPlaying(false);
          setStep((value) => Math.max(0, value - 1));
        }}
        onNext={() => {
          setPlaying(false);
          setStep((value) => Math.min(last, value + 1));
        }}
        onTogglePlay={() => {
          if (playing) {
            setPlaying(false);
            return;
          }
          if (step >= last) setStep(0);
          setPlaying(true);
        }}
        onReset={() => {
          setPlaying(false);
          setStep(0);
        }}
        onJump={(target) => {
          setPlaying(false);
          setStep(target);
        }}
      />

      <div className="proof-explain" role="status" aria-live="polite">
        <span className="proof-explain-label">Step {step + 1} of {last + 1}</span>
        <h3 className="proof-explain-title">{current.title}</h3>
        <p className="proof-explain-text"><RichText text={current.text} /></p>
        {current.equation && (
          <div className="proof-equation">
            <Tex display>{current.equation}</Tex>
          </div>
        )}
      </div>
    </div>
  );
}
