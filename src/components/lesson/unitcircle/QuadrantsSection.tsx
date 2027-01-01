"use client";

import { useState } from "react";
import { UnitCircleFigure } from "@/components/graph/UnitCircleFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  QUADRANTS,
  formatDegLabel,
  formatUnitNumber,
  quadrantDetail,
  radiansTexFromDegrees,
  referenceRule,
  trigSnapshot,
  type QuadrantId,
  type Sign,
} from "@/lib/unitCircle";
import { SignChip, sliderStyle } from "./ui";

const PRESETS = [
  { deg: 60, label: "Quadrant I · 60°" },
  { deg: 120, label: "Quadrant II · 120°" },
  { deg: 225, label: "Quadrant III · 225°" },
  { deg: 315, label: "Quadrant IV · 315°" },
];

function wordForSign(sign: Sign): string {
  if (sign === "+") return "positive";
  if (sign === "−") return "negative";
  if (sign === "0") return "zero";
  return "undefined";
}

function QuadrantCard({
  id,
  active,
  onExplore,
}: {
  id: QuadrantId;
  active: boolean;
  onExplore: (deg: number) => void;
}) {
  const q = quadrantDetail(id);
  return (
    <article className={`uc-quadrant-card uc-quadrant-${id.toLowerCase()}${active ? " is-active" : ""}`}>
      <header className="uc-quadrant-head">
        <div>
          <span className="uc-quadrant-roman" aria-hidden="true">{q.roman}</span>
          <h3 className="uc-quadrant-title">{q.name}</h3>
        </div>
        <span className="uc-quadrant-range">{q.rangeDeg}</span>
      </header>
      <div className="uc-quadrant-signs">
        <SignChip label="x" sign={q.xSign} tone="x" />
        <SignChip label="y" sign={q.ySign} tone="y" />
        <SignChip label="sin θ" sign={q.sinSign} tone="angle" />
        <SignChip label="cos θ" sign={q.cosSign} tone="angle" />
      </div>
      <p className="uc-quadrant-text">
        <strong>x is {wordForSign(q.xSign)}, y is {wordForSign(q.ySign)}.</strong>{" "}
        Sine = y is {wordForSign(q.sinSign)}; cosine = x is {wordForSign(q.cosSign)}. Tangent = y/x is{" "}
        {q.tanSign === "+"
          ? q.xSign === "+"
            ? "positive (positive ÷ positive)"
            : "positive (negative ÷ negative)"
          : "negative (opposite signs)"}.
      </p>
      <div className="uc-quadrant-foot">
        <span className="uc-astc-pill">ASTC · {q.mnemonic}</span>
        <button type="button" className="uc-mini-btn" onClick={() => onExplore(q.sampleDeg)}>
          Explore {q.sampleDeg}°
        </button>
      </div>
    </article>
  );
}

export function QuadrantsSection() {
  const [angle, setAngle] = useState(120);
  const snap = trigSnapshot(angle);
  const activeQuadrant = snap.quadrant === "axis" ? null : quadrantDetail(snap.quadrant);
  const refTex = Math.abs(snap.refDeg - Math.round(snap.refDeg)) < 1e-9 ? radiansTexFromDegrees(Math.round(snap.refDeg)) : null;
  const rule = referenceRule(snap.quadrant);

  let explanation: string;
  if (snap.axis === "pos-x") {
    explanation = "The terminal side lies on the positive x-axis. The point is (1, 0): x is positive, y is zero, sine is 0, cosine is positive, and tangent is 0 / 1 = 0.";
  } else if (snap.axis === "pos-y") {
    explanation = "The terminal side lies on the positive y-axis. The point is (0, 1): x is zero, y is positive, sine is positive, cosine is 0, and tangent is 1 / 0, which is undefined.";
  } else if (snap.axis === "neg-x") {
    explanation = "The terminal side lies on the negative x-axis. The point is (-1, 0): x is negative, y is zero, sine is 0, cosine is negative, and tangent is 0 / (-1) = 0.";
  } else if (snap.axis === "neg-y") {
    explanation = "The terminal side lies on the negative y-axis. The point is (0, -1): x is zero, y is negative, sine is negative, cosine is 0, and tangent is (-1) / 0, which is undefined.";
  } else if (activeQuadrant) {
    explanation = `${activeQuadrant.name}: x is ${wordForSign(activeQuadrant.xSign)} and y is ${wordForSign(activeQuadrant.ySign)}. Sine is the y-coordinate, so sine is ${wordForSign(activeQuadrant.sinSign)}. Cosine is the x-coordinate, so cosine is ${wordForSign(activeQuadrant.cosSign)}. Tangent = y/x is ${wordForSign(activeQuadrant.tanSign)}.`;
  } else {
    explanation = "";
  }

  return (
    <section className="lesson-section uc-section uc-quadrants-section" aria-labelledby="uc-quadrants-title">
      <header className="part-header">
        <p className="eyebrow">05 — The Four Quadrants</p>
        <h1 id="uc-quadrants-title" className="part-title">The Four Quadrants</h1>
        <p className="part-lead">
          The two axes divide the plane into four quadrants. Because sine and cosine are the
          coordinates y and x, the quadrant tells you their signs immediately.
        </p>
      </header>

      <div className="part-block">
        <div className="prose">
          <p>
            <RichText text="Angles between $0^\circ$ and $90^\circ$ end in **Quadrant I**. From $90^\circ$ to $180^\circ$ they end in **Quadrant II**, from $180^\circ$ to $270^\circ$ in **Quadrant III**, and from $270^\circ$ to $360^\circ$ in **Quadrant IV**. Angles on an axis ($0^\circ, 90^\circ, 180^\circ, 270^\circ$) belong to no quadrant." />
          </p>
          <p>
            <RichText text="Do not memorize the signs as isolated facts. Read them from the coordinates: sine is always $y$, cosine is always $x$, and tangent is $y/x$. The sign of a quotient is positive when both coordinates have the same sign." />
          </p>
        </div>

        <div className="uc-quadrant-grid">
          {QUADRANTS.map((q) => (
            <QuadrantCard
              key={q.id}
              id={q.id}
              active={!snap.axis && snap.quadrant === q.id}
              onExplore={setAngle}
            />
          ))}
        </div>

        <div className="uc-astc-strip">
          <div className="uc-astc-intro">
            <span className="pill pill-soft">Optional memory aid</span>
            <h3 className="uc-astc-title">ASTC: All · Sine · Tangent · Cosine</h3>
            <p className="uc-astc-text">
              Read counterclockwise from Quadrant I. ASTC is only a reminder — if you forget it,
              check the signs of x and y and rebuild the answer.
            </p>
          </div>
          <div className="uc-astc-cells" aria-label="ASTC mnemonic by quadrant">
            {QUADRANTS.map((q) => (
              <div key={q.id} className={`uc-astc-cell uc-quadrant-${q.id.toLowerCase()}`}>
                <span className="uc-astc-letter">{q.mnemonic.charAt(0)}</span>
                <span className="uc-astc-word">{q.mnemonic}</span>
                <span className="uc-astc-quad">Quadrant {q.roman}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Interactive explorer</span>
          <h2 className="block-title">Move the angle and read the signs</h2>
        </div>

        <div className="uc-explorer">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Quadrant explorer</span>
                <p className="uc-canvas-title">{snap.quadrantLabel}</p>
              </div>
              <span className="uc-canvas-badge">θ = {formatDegLabel(angle, 0)}</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <UnitCircleFigure
                angleDeg={angle}
                showTriangle
                showCoordinates
                showArc
                showReference
                referenceLabel={snap.refDeg > 0.001 ? `${formatUnitNumber(snap.refDeg, 2)}°` : null}
                arcLabel={`${formatUnitNumber(angle, 0)}°`}
                pointLabel="P"
                legLabels={{ x: "x", y: "y", radius: "1" }}
                ariaLabel={`The unit circle with theta at ${formatUnitNumber(angle, 0)} degrees, ${snap.quadrantLabel.toLowerCase()}. Point P is at (${formatUnitNumber(snap.x, 3)}, ${formatUnitNumber(snap.y, 3)}). The reference angle is ${formatUnitNumber(snap.refDeg, 2)} degrees.`}
              />
            </div>
            <figcaption className="uc-canvas-hint">
              The violet dashed wedge is the reference angle: the smallest positive angle between
              the terminal side and the x-axis. It is always between 0° and 90°.
            </figcaption>
          </figure>

          <div className="uc-side-stack">
            <div className="lab-controls uc-controls-card">
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">θ</span><span className="slider-hint">drag the slider to move around the circle</span></span>
                  <span className="slider-value">{formatDegLabel(angle, 0)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">0°</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={0}
                    max={360}
                    step={1}
                    value={angle}
                    aria-label="Angle theta in degrees for the quadrant explorer"
                    onChange={(event) => setAngle(Number(event.target.value))}
                    style={sliderStyle(angle, 0, 360)}
                  />
                  <span className="slider-bound">360°</span>
                </div>
              </div>
              <div className="uc-preset-row" role="group" aria-label="Quadrant presets">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.deg}
                    type="button"
                    className={`uc-chip${angle === preset.deg ? " is-active" : ""}`}
                    aria-pressed={angle === preset.deg}
                    onClick={() => setAngle(preset.deg)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="info-card uc-readout-card" aria-live="polite">
              <div className="uc-readout-head">
                <h3 className="panel-title">{snap.quadrantLabel}</h3>
                {activeQuadrant && <span className="pill pill-soft">ASTC · {activeQuadrant.mnemonic}</span>}
              </div>
              <p className="uc-coord-line">
                (x, y) = ({formatUnitNumber(snap.x, 4)}, {formatUnitNumber(snap.y, 4)})
              </p>
              <div className="uc-sign-row">
                <SignChip label="x" sign={snap.xSign} tone="x" />
                <SignChip label="y" sign={snap.ySign} tone="y" />
                <SignChip label="sin θ" sign={snap.sinSign} tone="angle" />
                <SignChip label="cos θ" sign={snap.cosSign} tone="angle" />
                <SignChip label="tan θ" sign={snap.tanSign} tone="angle" />
              </div>
              <div className="uc-ref-box">
                <span className="uc-ref-label">Reference angle</span>
                <strong className="uc-ref-value">
                  {formatUnitNumber(snap.refDeg, 2)}°
                  {refTex && (
                    <span className="uc-ref-rad">
                      {" = "}
                      <Tex>{refTex}</Tex>
                    </span>
                  )}
                </strong>
                {!snap.axis && (
                  <span className="uc-ref-rule">
                    <Tex>{rule.deg}</Tex>
                    <span className="uc-inline-approx"> = {formatUnitNumber(snap.refDeg, 2)}°</span>
                  </span>
                )}
              </div>
              <p className="uc-explain-line">{explanation}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
