"use client";

import Link from "next/link";
import { useState } from "react";
import { UnitCircleFigure } from "@/components/graph/UnitCircleFigure";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { formatDegLabel, formatUnitNumber, trigSnapshot } from "@/lib/unitCircle";
import { sliderStyle } from "./ui";

const PRESETS = [30, 45, 60, 120, 135, 225, 300, 330];

function TanExample({ deg, value }: { deg: number; value: string }) {
  return (
    <div className="uc-tan-mini">
      <span className="uc-tan-mini-angle">{deg}°</span>
      <span className="uc-tan-mini-value">{value}</span>
    </div>
  );
}

export function CoordinatesTrigSection() {
  const [angle, setAngle] = useState(50);
  const snap = trigSnapshot(angle);
  const tanUndefined = snap.tan === null;

  return (
    <section className="lesson-section uc-section uc-coordinates-section" aria-labelledby="uc-coordinates-title">
      <header className="part-header">
        <p className="eyebrow">04 — Coordinates and Trigonometry</p>
        <h1 id="uc-coordinates-title" className="part-title">Coordinates Meet Trigonometry</h1>
        <p className="part-lead">
          Here is the central idea of the whole lesson: on the unit circle, the coordinates of a
          point are the cosine and sine of its angle. Every right-triangle ratio from Lesson 04 is
          hidden inside the circle.
        </p>
      </header>

      <div className="part-block">
        <div className="uc-formula-hero">
          <span className="uc-formula-hero-label">The central relationship</span>
          <Tex display>{"(x, y) = (\\cos\\theta,\\; \\sin\\theta)"}</Tex>
          <p className="uc-formula-hero-note">
            For an angle θ measured counterclockwise from the positive x-axis, the point where the
            terminal side meets the unit circle has x-coordinate cos θ and y-coordinate sin θ.
          </p>
        </div>

        <div className="prose">
          <p>
            <RichText text="Remember the right-triangle definitions from **Lesson 04**: for an acute angle $\theta$, $\cos\theta = \dfrac{\text{adjacent}}{\text{hypotenuse}}$ and $\sin\theta = \dfrac{\text{opposite}}{\text{hypotenuse}}$. On the unit circle, the hypotenuse is the radius, so it has length **1**." />
          </p>
          <p>
            <RichText text="Draw a radius from the origin to a point $P = (x, y)$ on the circle, then drop a perpendicular from $P$ to the x-axis. The vertical side has length $|y|$ and the horizontal side has length $|x|$. Dividing by the hypotenuse $1$ leaves the side length unchanged:" />
          </p>
        </div>

        <div className="uc-trig-bridge">
          <article className="uc-bridge-card uc-bridge-x">
            <span className="uc-bridge-tag">Cosine · x-coordinate</span>
            <Tex display>{"\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}} = \\dfrac{x}{1} = x"}</Tex>
            <p className="uc-bridge-text">The horizontal component is x. On the unit circle, cos θ = x.</p>
          </article>
          <article className="uc-bridge-card uc-bridge-y">
            <span className="uc-bridge-tag">Sine · y-coordinate</span>
            <Tex display>{"\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}} = \\dfrac{y}{1} = y"}</Tex>
            <p className="uc-bridge-text">The vertical component is y. On the unit circle, sin θ = y.</p>
          </article>
          <article className="uc-bridge-card uc-bridge-tan">
            <span className="uc-bridge-tag">Tangent · ratio y / x</span>
            <Tex display>{"\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{y}{x}"}</Tex>
            <p className="uc-bridge-text">Tangent compares the two coordinates. It is undefined when x = 0.</p>
          </article>
        </div>

        <div className="callout">
          <span className="callout-mark" aria-hidden="true">↗</span>
          <div>
            <p className="callout-title">Connected to Lesson 04</p>
            <p className="callout-text">
              <RichText text="In a right triangle, opposite and adjacent are side lengths, so they are always positive. On the unit circle, $x$ and $y$ can be negative. Those signs are exactly what let sine, cosine, and tangent describe angles beyond $90^\circ$. For the reference triangle, the side lengths are $|x|$ and $|y|$; the coordinate signs extend the ratios to all four quadrants." />{" "}
              <Link href="/lessons/right-triangles#ratios" className="text-link">
                Review sine, cosine, and tangent in Lesson 04
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Live demonstration</span>
          <h2 className="block-title">Watch coordinates become sine and cosine</h2>
        </div>

        <div className="uc-explorer">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Unit circle explorer</span>
                <p className="uc-canvas-title">Coordinates and ratios together</p>
              </div>
              <span className="uc-canvas-badge">θ = {formatDegLabel(angle, 0)}</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <UnitCircleFigure
                angleDeg={angle}
                showTriangle
                showCoordinates
                showSpecialTicks
                arcLabel={`${formatUnitNumber(angle, 0)}°`}
                pointLabel="P"
                legLabels={{ x: "x", y: "y", radius: "1" }}
                ariaLabel={`The unit circle with angle theta equal to ${formatUnitNumber(angle, 0)} degrees. Point P is at (${formatUnitNumber(snap.x, 4)}, ${formatUnitNumber(snap.y, 4)}), so x equals cosine theta and y equals sine theta.`}
              />
            </div>
            <div className="uc-legend" aria-hidden="true">
              <span><i className="uc-dot uc-dot-x" />Adjacent leg · x = cos θ</span>
              <span><i className="uc-dot uc-dot-y" />Opposite leg · y = sin θ</span>
              <span><i className="uc-dot uc-dot-r" />Hypotenuse · 1</span>
            </div>
            <figcaption className="uc-canvas-hint">
              The horizontal leg has length |x| and the vertical leg has length |y|. The coordinate
              signs follow the quadrant; the hypotenuse is always 1.
            </figcaption>
          </figure>

          <div className="uc-side-stack">
            <div className="lab-controls uc-controls-card">
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">θ</span><span className="slider-hint">angle from the positive x-axis</span></span>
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
                    aria-label="Angle theta in degrees"
                    onChange={(event) => setAngle(Number(event.target.value))}
                    style={sliderStyle(angle, 0, 360)}
                  />
                  <span className="slider-bound">360°</span>
                </div>
              </div>
              <div className="uc-preset-row" role="group" aria-label="Angle presets">
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`uc-chip${angle === preset ? " is-active" : ""}`}
                    aria-pressed={angle === preset}
                    onClick={() => setAngle(preset)}
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>

            <div className="info-card uc-readout-card" aria-live="polite">
              <h3 className="panel-title">Live values at θ = {formatDegLabel(angle, 0)}</h3>
              <div className="uc-value-row uc-value-x">
                <span className="uc-value-label">cos θ = x</span>
                <span className="uc-value-number">{formatUnitNumber(snap.cos, 4)}</span>
                <span className="uc-value-sub">adjacent / hypotenuse = {formatUnitNumber(snap.x, 4)} / 1</span>
              </div>
              <div className="uc-value-row uc-value-y">
                <span className="uc-value-label">sin θ = y</span>
                <span className="uc-value-number">{formatUnitNumber(snap.sin, 4)}</span>
                <span className="uc-value-sub">opposite / hypotenuse = {formatUnitNumber(snap.y, 4)} / 1</span>
              </div>
              <div className="uc-value-row uc-value-tan">
                <span className="uc-value-label">tan θ = y / x</span>
                <span className={`uc-value-number${tanUndefined ? " is-undefined" : ""}`}>
                  {tanUndefined ? "undefined" : formatUnitNumber(snap.tan ?? 0, 4)}
                </span>
                {tanUndefined ? (
                  <span className="uc-value-sub">x = cos θ = 0, so y / 0 is undefined</span>
                ) : (
                  <span className="uc-value-sub">y / x = {formatUnitNumber(snap.y, 4)} / {formatUnitNumber(snap.x, 4)}</span>
                )}
              </div>
              <p className="uc-relation-badge is-on">(x, y) = (cos θ, sin θ)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Tangent</span>
          <h2 className="block-title">When is tangent undefined?</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Tangent is the ratio of sine to cosine: $\tan\theta = \dfrac{\sin\theta}{\cos\theta} = \dfrac{y}{x}$. A fraction is undefined when its denominator is zero, so tangent is undefined whenever $x = \cos\theta = 0$." />
          </p>
          <p>
            <RichText text="On the unit circle, $x = 0$ at the top and the bottom of the circle: $\theta = 90^\circ$ and $\theta = 270^\circ$, plus every angle coterminal with them. At $90^\circ$ the point is $(0, 1)$, so $\tan 90^\circ = \dfrac{1}{0}$ has no value." />
          </p>
        </div>
        <div className="callout callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Dividing by zero is not allowed</p>
            <p className="callout-text">
              <RichText text="When $x = 0$, the terminal side lies on the y-axis. Sine is $1$ or $-1$, cosine is $0$, and tangent has no defined value. When $y = 0$ instead, tangent is defined and equals $0$: for example, $\tan 180^\circ = \dfrac{0}{-1} = 0$." />
            </p>
          </div>
        </div>
        <div className="uc-tan-mini-grid" aria-label="Tangent values at selected angles">
          <TanExample deg={0} value="0" />
          <TanExample deg={45} value="1" />
          <TanExample deg={90} value="undefined" />
          <TanExample deg={135} value="-1" />
          <TanExample deg={180} value="0" />
          <TanExample deg={270} value="undefined" />
        </div>
      </div>
    </section>
  );
}
