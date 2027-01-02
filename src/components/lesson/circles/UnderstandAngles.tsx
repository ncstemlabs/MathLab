"use client";

import { useState } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";
import { arcKind, arcTypeLabel, formatNumber } from "@/lib/circles";
import { arcPath, C, cornerArcPath, polarSvg, rightAnglePath, sectorPath, type SvgPoint } from "./visual";

/* --------------------------------------------------------------------------
   D — Central angles and arcs
   -------------------------------------------------------------------------- */

const CENTER_W = 560;
const CENTER_H = 340;
const CO: SvgPoint = { x: 280, y: 178 };
const CR = 112;

function CentralAngleVisual({ theta }: { theta: number }) {
  const clamped = Math.max(0, Math.min(360, theta));
  const kind = arcKind(clamped);
  const minor = Math.min(clamped, 360 - clamped);
  const major = Math.max(clamped, 360 - clamped);
  const A = polarSvg(CO, CR, 0);
  const B = polarSvg(CO, CR, clamped);
  const midSwept = clamped / 2;
  const midRemainder = clamped + (360 - clamped) / 2;
  const angleLabel = polarSvg(CO, 64, clamped >= 360 ? 180 : clamped > 180 ? clamped / 2 : clamped / 2);
  const sectorLabel = polarSvg(CO, CR * 0.62, midSwept);
  const highlightSwept = clamped > 0;
  const showSwept = clamped > 0.01;

  const arcNote =
    kind === "zero"
      ? "No arc: the two radii coincide."
      : kind === "semicircle"
        ? "Semicircle: the central angle is 180° and its arc is 180°."
        : kind === "full"
          ? "Full circle: the central angle is 360° and the arc is the whole circumference."
          : kind === "minor"
            ? "The highlighted arc is a minor arc. Its measure equals the central angle."
            : "The highlighted arc is a major arc. Its measure equals the reflex central angle.";

  return (
    <div className="ci-central-wrap">
      <svg
        viewBox={`0 0 ${CENTER_W} ${CENTER_H}`}
        className="ci-center-svg"
        role="img"
        aria-label={`Circle centre O. Central angle AOB is ${formatNumber(clamped, 1)} degrees. The highlighted arc is ${arcTypeLabel(kind).toLowerCase()} of ${formatNumber(clamped, 1)} degrees.`}
      >
        <circle cx={CO.x} cy={CO.y} r={CR} fill="none" stroke={C.muted} strokeWidth={2.2} />
        {showSwept && clamped < 360 && (
          <>
            <path d={sectorPath(CO, CR, 0, clamped)} fill={clamped > 180 ? "rgba(192,139,255,0.14)" : "rgba(95,168,255,0.14)"} />
            <path d={arcPath(CO, CR, clamped, 360)} fill="none" stroke={C.muted} strokeWidth={2.4} strokeDasharray="5 6" />
          </>
        )}
        {clamped >= 360 && (
          <>
            <circle cx={CO.x} cy={CO.y} r={CR} fill="rgba(95,168,255,0.12)" />
            <circle cx={CO.x} cy={CO.y} r={CR} fill="none" stroke={C.blue} strokeWidth={5} />
          </>
        )}
        {showSwept && clamped < 360 && (
          <path
            d={arcPath(CO, CR, 0, clamped)}
            fill="none"
            stroke={clamped > 180 ? C.purple : C.blue}
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}
        {clamped > 0 && clamped < 360 && (
          <path
            d={cornerArcPath(CO, A, B, 34).d}
            fill="none"
            stroke={C.green}
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}
        <line x1={CO.x} y1={CO.y} x2={A.x} y2={A.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
        {clamped > 0 && clamped < 360 && (
          <line x1={CO.x} y1={CO.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
        )}
        <circle cx={CO.x} cy={CO.y} r={5} fill={C.edge} stroke={C.halo} strokeWidth={1.6} />
        <text x={CO.x - 13} y={CO.y + 19} textAnchor="end" fontSize={13.5} fontWeight={750} fill={C.edge}>O</text>
        <text x={A.x + 13} y={A.y + 5} fontSize={13} fontWeight={700} fill={C.blue}>A</text>
        {clamped > 0 && clamped < 360 && (
          <text x={B.x + (Math.cos((clamped * Math.PI) / 180) >= 0 ? 12 : -12)} y={B.y - 8} textAnchor={Math.cos((clamped * Math.PI) / 180) >= 0 ? "start" : "end"} fontSize={13} fontWeight={700} fill={C.blue}>
            B
          </text>
        )}
        {clamped > 0 && (
          <text x={angleLabel.x} y={angleLabel.y + 4} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.green}>
            {formatNumber(clamped, 1)}°
          </text>
        )}
        {highlightSwept && clamped < 360 && (
          clamped === 180 ? (
            <text
              x={polarSvg(CO, CR + 24, midSwept).x}
              y={polarSvg(CO, CR + 24, midSwept).y + 4}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={750}
              fill={C.blue}
            >
              semicircle arc 180°
            </text>
          ) : (
            <>
              <text
                x={polarSvg(CO, CR + 24, midSwept).x}
                y={polarSvg(CO, CR + 24, midSwept).y + 4}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={750}
                fill={clamped > 180 ? C.purple : C.blue}
              >
                {clamped > 180 ? `major arc ${formatNumber(clamped, 1)}°` : `minor arc ${formatNumber(clamped, 1)}°`}
              </text>
              <text
                x={polarSvg(CO, CR + 24, midRemainder).x}
                y={polarSvg(CO, CR + 24, midRemainder).y + 4}
                textAnchor="middle"
                fontSize={12}
                fontWeight={650}
                fill={C.muted}
              >
                {clamped > 180 ? `minor arc ${formatNumber(360 - clamped, 1)}°` : `major arc ${formatNumber(360 - clamped, 1)}°`}
              </text>
            </>
          )
        )}
        {clamped === 0 && (
          <text x={CO.x} y={CO.y + CR + 34} textAnchor="middle" fontSize={13} fill={C.soft}>
            Central angle 0°: no arc yet. Move the slider to open the angle.
          </text>
        )}
        {clamped === 360 && (
          <text x={CO.x} y={CO.y + 4} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.blue}>
            360°
          </text>
        )}
        {clamped > 0 && clamped < 360 && clamped !== 180 && (
          <text x={sectorLabel.x} y={sectorLabel.y + 4} textAnchor="middle" fontSize={11} fontWeight={650} fill={C.soft} opacity={0.78}>
            {formatNumber(clamped / 360, 3)} of circle
          </text>
        )}
      </svg>
      <div className="ci-readout-strip" aria-live="polite">
        <div><span>Central angle</span><strong>{formatNumber(clamped, 1)}°</strong></div>
        <div><span>Arc type</span><strong>{arcTypeLabel(kind)}</strong></div>
        <div><span>Minor arc</span><strong>{clamped === 180 ? "—" : `${formatNumber(minor, 1)}°`}</strong></div>
        <div><span>Major arc</span><strong>{clamped === 180 ? "—" : `${formatNumber(major, 1)}°`}</strong></div>
      </div>
      <p className="sd-small-note ci-center-note">{arcNote}</p>
    </div>
  );
}

export function CentralAnglesSection() {
  const [theta, setTheta] = useState(120);
  const kind = arcKind(theta);
  const minor = Math.min(theta, 360 - theta);
  const major = Math.max(theta, 360 - theta);
  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-central-title">
      <SectionHeader
        id="ci-central-title"
        eyebrow="04 — Understand"
        title="Central Angles and Arcs"
        lead="A central angle has its vertex at the centre of the circle. Its sides are two radii, and it intercepts the arc between their endpoints on the circle."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Angles at the centre</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`An angle with its vertex at the circle's centre is a **central angle**. For example, $\angle AOB$ below has vertex $O$ and sides $OA$ and $OB$, which are radii. The part of the circle between $A$ and $B$ is the **intercepted arc** $AB$.`} />
          </p>
          <p>
            <RichText text="An arc can be a **minor arc** (less than a semicircle, under 180°), a **semicircle** (exactly 180°), or a **major arc** (more than a semicircle, over 180°). The measure of a minor arc equals the measure of its central angle." />
          </p>
        </div>

        <div className="ci-explore-card">
          <div className="ci-explore-head">
            <div>
              <p className="ci-eyebrow">Try it · Central angle and intercepted arc</p>
              <h3 className="panel-title">Open the angle and watch the arc follow</h3>
            </div>
            <div className="ci-inline-field ci-inline-field-wide">
              <label htmlFor="ci-central-slider" className="sd-field-label">Central angle θ = {theta}°</label>
              <input
                id="ci-central-slider"
                type="range"
                min={0}
                max={360}
                step={1}
                value={theta}
                onChange={(event) => setTheta(Number(event.target.value))}
                className="ci-range"
                data-testid="central-angle-slider"
              />
            </div>
          </div>
          <div className="ci-preset-row" role="group" aria-label="Central angle presets">
            {[0, 60, 120, 180, 240, 300, 360].map((preset) => (
              <button
                key={preset}
                type="button"
                className={`sd-chip${theta === preset ? " is-active" : ""}`}
                onClick={() => setTheta(preset)}
                data-testid={`central-preset-${preset}`}
              >
                {preset}°
              </button>
            ))}
          </div>
          <div className="dark-canvas ci-diagram-card">
            <CentralAngleVisual theta={theta} />
          </div>
        </div>

        <div className="ci-fact-grid ci-fact-grid-3">
          <article className="info-card ci-fact-card">
            <span className="pill pill-soft">Minor arc</span>
            <h3 className="panel-title">Under 180°</h3>
            <p className="sd-small-note">The shorter arc between two points. Its measure equals the smaller central angle. For example, a 120° central angle intercepts a 120° minor arc.</p>
          </article>
          <article className="info-card ci-fact-card">
            <span className="pill pill-soft">Semicircle</span>
            <h3 className="panel-title">Exactly 180°</h3>
            <p className="sd-small-note">The endpoints of the arc are the endpoints of a diameter. The central angle is a straight angle, 180°, and the arc is half the circle.</p>
          </article>
          <article className="info-card ci-fact-card">
            <span className="pill pill-soft">Major arc</span>
            <h3 className="panel-title">Over 180°</h3>
            <p className="sd-small-note">The longer arc between two points. It corresponds to the reflex central angle, and the minor and major arcs add to 360°.</p>
          </article>
        </div>

        <div className="callout callout-accent ci-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">The key relationship</p>
            <p className="callout-text">
              <RichText text={String.raw`The measure of a minor arc equals the measure of its central angle. If $\angle AOB = 72^\circ$, then minor arc $AB = 72^\circ$. The major arc from $A$ to $B$ is the rest of the circle: $360^\circ - 72^\circ = 288^\circ$.`} />
            </p>
            <p className="sd-small-note">
              Worked values: when θ = {formatNumber(theta, 0)}°, minor arc = {formatNumber(minor, 0)}° and major arc ={" "}
              {formatNumber(major, 0)}°. The highlighted arc is currently a {arcTypeLabel(kind).toLowerCase()}.
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Finding a major arc"
          prompt="A central angle measures $130^\\circ$. What is the measure of the corresponding major arc?"
          options={[
            { text: "$130^\\circ$", feedback: "That is the minor arc, equal to the central angle. The major arc is the rest of the circle." },
            { text: "$230^\\circ$", correct: true, feedback: "Correct. The minor and major arcs add to $360^\\circ$, so $360^\\circ - 130^\\circ = 230^\\circ$." },
            { text: "$260^\\circ$", feedback: "This doubles the central angle. To find the major arc, subtract the minor arc from 360°." },
            { text: "$50^\\circ$", feedback: "This subtracts 130° from 180°, which would give a supplementary angle, not the major arc." },
          ]}
          explanation="The minor arc equals the 130° central angle. The major and minor arcs together make the whole circle: $360^\\circ - 130^\\circ = 230^\\circ$."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   E — Inscribed angles
   -------------------------------------------------------------------------- */

const IN_W = 560;
const IN_H = 340;
const IO: SvgPoint = { x: 280, y: 176 };
const IR = 108;

function InscribedAngleVisual({ arc }: { arc: number }) {
  const safeArc = Math.max(20, Math.min(180, arc));
  const half = safeArc / 2;
  const A = polarSvg(IO, IR, 270 - half);
  const B = polarSvg(IO, IR, 270 + half);
  const Cp = polarSvg(IO, IR, 82);
  const central = safeArc;
  const inscribed = safeArc / 2;
  const corner = cornerArcPath(Cp, A, B, 30);
  const arcLabelPos = polarSvg(IO, IR + 24, 270);
  const centralArc = cornerArcPath(IO, A, B, 34);
  const centralLabel = centralArc.mid;

  return (
    <div className="ci-central-wrap">
      <svg
        viewBox={`0 0 ${IN_W} ${IN_H}`}
        className="ci-inscribed-svg"
        role="img"
        aria-label={`Circle with points A and B at the bottom and C at the top. Intercepted arc AB is ${formatNumber(safeArc)} degrees. Central angle AOB is ${formatNumber(central)} degrees. Inscribed angle ACB is ${formatNumber(inscribed)} degrees, which is half of the arc.`}
      >
        <circle cx={IO.x} cy={IO.y} r={IR} fill="none" stroke={C.muted} strokeWidth={2.2} />
        <path
          d={arcPath(IO, IR, 270 - half, 270 + half)}
          fill="none"
          stroke={C.amber}
          strokeWidth={5.5}
          strokeLinecap="round"
        />
        <line x1={IO.x} y1={IO.y} x2={A.x} y2={A.y} stroke={C.purple} strokeWidth={2} strokeDasharray="5 4" />
        <line x1={IO.x} y1={IO.y} x2={B.x} y2={B.y} stroke={C.purple} strokeWidth={2} strokeDasharray="5 4" />
        <path d={centralArc.d} fill="none" stroke={C.purple} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={Cp.x} y1={Cp.y} x2={A.x} y2={A.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={Cp.x} y1={Cp.y} x2={B.x} y2={B.y} stroke={C.blue} strokeWidth={2.8} strokeLinecap="round" />
        <path d={corner.d} fill="none" stroke={C.blue} strokeWidth={3} strokeLinecap="round" />
        <circle cx={IO.x} cy={IO.y} r={4.5} fill={C.edge} stroke={C.halo} strokeWidth={1.6} />
        <text x={IO.x + 11} y={IO.y + 4} fontSize={12} fontWeight={700} fill={C.soft}>O</text>
        {[A, B].map((p, idx) => (
          <circle key={idx} cx={p.x} cy={p.y} r={5} fill={C.amber} stroke={C.halo} strokeWidth={1.6} />
        ))}
        <circle cx={Cp.x} cy={Cp.y} r={5} fill={C.blue} stroke={C.halo} strokeWidth={1.6} />
        <text x={A.x - 14} y={A.y + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={C.amber}>A</text>
        <text x={B.x + 14} y={B.y + 5} textAnchor="start" fontSize={13} fontWeight={700} fill={C.amber}>B</text>
        <text x={Cp.x + 15} y={Cp.y + 4} textAnchor="start" fontSize={13} fontWeight={700} fill={C.blue}>C</text>
        <text x={arcLabelPos.x} y={arcLabelPos.y + 5} textAnchor="middle" fontSize={13.5} fontWeight={750} fill={C.amber}>
          arc AB = {formatNumber(safeArc)}°
        </text>
        <text x={centralLabel.x} y={centralLabel.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={750} fill={C.purple}>
          {formatNumber(central)}°
        </text>
        <text x={corner.mid.x} y={corner.mid.y + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.blue}>
          {formatNumber(inscribed)}°
        </text>
      </svg>
      <div className="ci-readout-strip ci-readout-strip-3" aria-live="polite">
        <div><span>Intercepted arc AB</span><strong>{formatNumber(safeArc)}°</strong></div>
        <div><span>Central angle AOB</span><strong>{formatNumber(central)}°</strong></div>
        <div><span>Inscribed angle ACB</span><strong>{formatNumber(inscribed)}°</strong></div>
      </div>
      <div className="ci-equation-banner">
        <Tex>{"\\angle ACB = \\tfrac{1}{2}\\,\\widehat{AB}"}</Tex>
        <span className="sd-small-note">
          {formatNumber(inscribed)}° = ½ × {formatNumber(safeArc)}° · central angle = 2 × inscribed angle
        </span>
      </div>
    </div>
  );
}

function SameArcDiagram() {
  const O: SvgPoint = { x: 280, y: 150 };
  const R = 102;
  const ARC_START = 233;
  const ARC_END = 307;
  const arcMeasure = ARC_END - ARC_START;
  const inscribedMeasure = arcMeasure / 2;
  const A = polarSvg(O, R, ARC_START);
  const B = polarSvg(O, R, ARC_END);
  const Cp = polarSvg(O, R, 118);
  const D = polarSvg(O, R, 48);
  const arcC = cornerArcPath(Cp, A, B, 26);
  const arcD = cornerArcPath(D, A, B, 26);
  const arcLabel = polarSvg(O, R + 24, 270);
  return (
    <svg viewBox="0 0 560 310" className="ci-static-svg" role="img" aria-label="Two inscribed angles, ACB and ADB, intercept the same arc AB from points C and D. Both angles are equal.">
      <circle cx={O.x} cy={O.y} r={R} fill="none" stroke={C.muted} strokeWidth={2.2} />
      <path d={arcPath(O, R, ARC_START, ARC_END)} fill="none" stroke={C.amber} strokeWidth={5.5} strokeLinecap="round" />
      {[
        [Cp, A],
        [Cp, B],
        [D, A],
        [D, B],
      ].map(([from, to], idx) => (
        <line key={idx} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={idx < 2 ? C.blue : C.purple} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      <path d={arcC.d} fill="none" stroke={C.blue} strokeWidth={2.8} />
      <path d={arcD.d} fill="none" stroke={C.purple} strokeWidth={2.8} />
      {[A, B].map((p, idx) => (
        <circle key={idx} cx={p.x} cy={p.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      ))}
      <circle cx={Cp.x} cy={Cp.y} r={4.8} fill={C.blue} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={D.x} cy={D.y} r={4.8} fill={C.purple} stroke={C.halo} strokeWidth={1.5} />
      <text x={A.x - 13} y={A.y + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={C.amber}>A</text>
      <text x={B.x + 13} y={B.y + 4} textAnchor="start" fontSize={13} fontWeight={700} fill={C.amber}>B</text>
      <text x={Cp.x - 15} y={Cp.y} textAnchor="end" fontSize={13} fontWeight={700} fill={C.blue}>C</text>
      <text x={D.x + 15} y={D.y} textAnchor="start" fontSize={13} fontWeight={700} fill={C.purple}>D</text>
      <text x={arcC.mid.x} y={arcC.mid.y + 5} textAnchor="middle" fontSize={13.5} fontWeight={750} fill={C.blue}>{formatNumber(inscribedMeasure)}°</text>
      <text x={arcD.mid.x} y={arcD.mid.y + 5} textAnchor="middle" fontSize={13.5} fontWeight={750} fill={C.purple}>{formatNumber(inscribedMeasure)}°</text>
      <text x={arcLabel.x} y={arcLabel.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.amber}>arc AB = {formatNumber(arcMeasure)}°</text>
    </svg>
  );
}

function SemicircleDiagram() {
  const O: SvgPoint = { x: 280, y: 162 };
  const R = 96;
  const A = polarSvg(O, R, 180);
  const B = polarSvg(O, R, 0);
  const Cc = polarSvg(O, R, 64);
  return (
    <svg viewBox="0 0 560 300" className="ci-static-svg" role="img" aria-label="A semicircle with diameter AB and point C on the circle. Angle ACB is a right angle of 90 degrees.">
      <path d={arcPath(O, R, 0, 180)} fill="none" stroke={C.amber} strokeWidth={5.5} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.amber} strokeWidth={3} strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={Cc.x} y2={Cc.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={B.x} y1={B.y} x2={Cc.x} y2={Cc.y} stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" />
      <path d={rightAnglePath(Cc, A, B, 14)} fill="none" stroke={C.green} strokeWidth={2.4} />
      <circle cx={O.x} cy={O.y} r={4.2} fill={C.edge} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={A.x} cy={A.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={B.x} cy={B.y} r={4.8} fill={C.amber} stroke={C.halo} strokeWidth={1.5} />
      <circle cx={Cc.x} cy={Cc.y} r={4.8} fill={C.blue} stroke={C.halo} strokeWidth={1.5} />
      <text x={A.x - 13} y={A.y + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={C.amber}>A</text>
      <text x={B.x + 13} y={B.y + 5} textAnchor="start" fontSize={13} fontWeight={700} fill={C.amber}>B</text>
      <text x={Cc.x + 14} y={Cc.y - 4} textAnchor="start" fontSize={13} fontWeight={700} fill={C.blue}>C</text>
      <text x={O.x} y={O.y + 22} textAnchor="middle" fontSize={12} fontWeight={650} fill={C.soft}>O</text>
      <text x={O.x} y={O.y + 50} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.amber}>diameter AB</text>
      <text x={Cc.x - 28} y={Cc.y + 46} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.green}>90°</text>
      <text x={O.x} y={O.y - R - 14} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.amber}>semicircle arc = 180°</text>
    </svg>
  );
}

export function InscribedAnglesSection() {
  const [arc, setArc] = useState(116);
  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-inscribed-title">
      <SectionHeader
        id="ci-inscribed-title"
        eyebrow="05 — Understand"
        title="Inscribed Angles"
        lead="An inscribed angle has its vertex on the circle, and its sides are chords. Its measure is always half the measure of the arc it intercepts."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">E</span>
          <h2 className="block-title">Angles on the circle</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`In the diagram below, point $C$ lies **on** the circle, and segments $CA$ and $CB$ are chords. So $\angle ACB$ is an **inscribed angle**. It intercepts the arc $AB$ that does not contain $C$.`} />
          </p>
          <p>
            <RichText text={String.raw`The **Inscribed Angle Theorem** says that an inscribed angle is half the measure of its intercepted arc. Equivalently, the central angle on the same arc is twice the inscribed angle.`} />
          </p>
        </div>

        <div className="ci-formula-pair">
          <div className="info-card ci-formula-card">
            <span className="pill pill-accent">Inscribed angle</span>
            <div className="ci-formula-display"><Tex display>{"\\theta = \\tfrac{1}{2}\\,\\widehat{AB}"}</Tex></div>
            <p className="sd-small-note">θ is the inscribed angle; <Tex>{"\\widehat{AB}"}</Tex> is the measure of its intercepted arc.</p>
          </div>
          <div className="info-card ci-formula-card">
            <span className="pill pill-accent">Arc from an inscribed angle</span>
            <div className="ci-formula-display"><Tex display>{"\\widehat{AB} = 2\\theta"}</Tex></div>
            <p className="sd-small-note">Double the inscribed angle to get the intercepted arc. The central angle on the same arc equals the arc, so it is also 2θ.</p>
          </div>
        </div>

        <div className="ci-explore-card">
          <div className="ci-explore-head">
            <div>
              <p className="ci-eyebrow">Try it · The theorem in action</p>
              <h3 className="panel-title">Change the intercepted arc</h3>
            </div>
            <div className="ci-inline-field ci-inline-field-wide">
              <label htmlFor="ci-inscribed-slider" className="sd-field-label">Arc AB = {arc}°</label>
              <input
                id="ci-inscribed-slider"
                type="range"
                min={20}
                max={180}
                step={2}
                value={arc}
                onChange={(event) => setArc(Number(event.target.value))}
                className="ci-range"
                data-testid="inscribed-arc-slider"
              />
            </div>
          </div>
          <div className="ci-preset-row" role="group" aria-label="Arc presets">
            {[40, 80, 120, 180].map((preset) => (
              <button
                key={preset}
                type="button"
                className={`sd-chip${arc === preset ? " is-active" : ""}`}
                onClick={() => setArc(preset)}
                data-testid={`inscribed-preset-${preset}`}
              >
                {preset}°
              </button>
            ))}
            <button
              type="button"
              className="sd-chip"
              onClick={() => setArc(116)}
              data-testid="inscribed-preset-reset"
            >
              Reset to 116°
            </button>
          </div>
          <div className="dark-canvas ci-diagram-card">
            <InscribedAngleVisual arc={arc} />
          </div>
          <p className="sd-small-note ci-explore-lead">
            The orange arc is the intercepted arc. The purple angle at the centre equals that arc. The blue angle at{" "}
            <Tex>{"C"}</Tex> is always half as large. At <Tex>{"\\widehat{AB} = 180^\\circ"}</Tex>, the inscribed angle is{" "}
            <Tex>{"90^\\circ"}</Tex>.
          </p>
        </div>

        <div className="ci-two-col">
          <article className="info-card ci-diagram-card-light">
            <span className="pill pill-soft">Same arc, same angle</span>
            <h3 className="panel-title">Inscribed angles intercepting the same arc are equal</h3>
            <div className="dark-canvas ci-small-canvas">
              <SameArcDiagram />
            </div>
            <p className="sd-small-note">
              Both <Tex>{"\\angle ACB"}</Tex> and <Tex>{"\\angle ADB"}</Tex> intercept the same arc <Tex>{"AB"}</Tex> (74°).
              Each angle is half of 74°, so both measure 37°. The vertex can move anywhere on the major arc and the angle
              stays the same.
            </p>
          </article>
          <article className="info-card ci-diagram-card-light">
            <span className="pill pill-soft">Thales&apos; theorem</span>
            <h3 className="panel-title">An angle inscribed in a semicircle is 90°</h3>
            <div className="dark-canvas ci-small-canvas">
              <SemicircleDiagram />
            </div>
            <p className="sd-small-note">
              If <Tex>{"AB"}</Tex> is a diameter, the intercepted arc is a semicircle: 180°. Half of 180° is 90°, so{" "}
              <Tex>{"\\angle ACB = 90^\\circ"}</Tex> wherever <Tex>{"C"}</Tex> sits on the circle (except at <Tex>{"A"}</Tex> or{" "}
              <Tex>{"B"}</Tex>).
            </p>
          </article>
        </div>

        <div className="ci-example-block">
          <h3 className="panel-title">Worked examples</h3>
          <div className="table-scroll">
            <table className="sd-table ci-table">
              <caption className="sr-only">Inscribed angle worked examples</caption>
              <thead>
                <tr>
                  <th scope="col">Given</th>
                  <th scope="col">Use the relationship</th>
                  <th scope="col">Answer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="sd-table-key">Intercepted arc = 116°</td>
                  <td><Tex>{"\\theta = \\tfrac{1}{2}(116^\\circ)"}</Tex></td>
                  <td><Tex>{"\\theta = 58^\\circ"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Inscribed angle = 43°</td>
                  <td><Tex>{"\\widehat{AB} = 2(43^\\circ)"}</Tex></td>
                  <td><Tex>{"\\widehat{AB} = 86^\\circ"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Central angle = 140°</td>
                  <td><Tex>{"\\text{arc} = 140^\\circ,\\quad \\theta = \\tfrac{1}{2}(140^\\circ)"}</Tex></td>
                  <td><Tex>{"\\theta = 70^\\circ"}</Tex></td>
                </tr>
                <tr>
                  <td className="sd-table-key">Inscribed angle in a semicircle</td>
                  <td><Tex>{"\\theta = \\tfrac{1}{2}(180^\\circ)"}</Tex></td>
                  <td><Tex>{"\\theta = 90^\\circ"}</Tex></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="callout callout-warn ci-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Common mistakes</p>
            <p className="callout-text">
              <RichText text={String.raw`**Doubling when you should halve:** the inscribed angle is the smaller value, half the arc. **Using the wrong arc:** an inscribed angle intercepts the arc that lies inside the angle and does **not** contain the vertex. **Using a side instead of an arc:** chords have lengths, arcs have degree measures; the theorem compares an angle to an arc measure, not a chord length. **Assuming every vertex angle is inscribed:** the vertex must lie on the circle itself.`} />
            </p>
          </div>
        </div>

        <QuickCheck
          label="Quick check · Finding an arc"
          prompt="An inscribed angle measures $29^\\circ$. What is the measure of its intercepted arc?"
          options={[
            { text: "$14.5^\\circ$", feedback: "This halves the angle. The arc is twice the inscribed angle, not half." },
            { text: "$29^\\circ$", feedback: "The inscribed angle equals half the arc, so the arc must be larger than 29° unless the angle is 0°." },
            { text: "$58^\\circ$", correct: true, feedback: "Correct. The intercepted arc is twice the inscribed angle: $2(29^\\circ) = 58^\\circ$." },
            { text: "$116^\\circ$", feedback: "This is four times the inscribed angle, which would be the central angle of a different arc. The arc is $2\\theta$." },
          ]}
          explanation="The inscribed angle is half its intercepted arc, so arc = $2\\theta = 2(29^\\circ) = 58^\\circ$. The central angle on that arc is also 58°, which is twice the inscribed angle."
        />

        <ShortAnswerCheck
          label="Short check · Central angle and inscribed angle"
          prompt="In a circle, a central angle measures $154^\\circ$. An inscribed angle intercepts the same arc. Find the inscribed angle in degrees."
          answer={77}
          tolerance={0.01}
          placeholder="Enter the inscribed angle in degrees"
          explanation="The arc measures 154° because it equals its central angle. The inscribed angle is half the arc: 154° ÷ 2 = 77°."
        />
      </div>
    </section>
  );
}
