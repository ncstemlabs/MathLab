"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import { Math as Tex, RichText } from "@/components/ui/Math";
import { clamp, formatNumber } from "@/lib/geometry";
import { sliderStyle } from "./ui";

const W = 520;
const H = 430;
const CX = 260;
const CY = 210;
const UNIT = 36;
const X_MIN = -5.5;
const X_MAX = 5.5;
const Y_MIN = -4.5;
const Y_MAX = 4.5;

function snap(value: number): number {
  return Math.round(value * 4) / 4;
}

function PlaneFigure({
  x,
  y,
  r,
  svgRef,
  dragging,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}: {
  x: number;
  y: number;
  r: number;
  svgRef: RefObject<SVGSVGElement | null>;
  dragging: boolean;
  onPointerDown: (event: ReactPointerEvent<SVGElement>) => void;
  onPointerMove: (event: ReactPointerEvent<SVGElement>) => void;
  onPointerUp: (event: ReactPointerEvent<SVGElement>) => void;
}) {
  const px = CX + x * UNIT;
  const py = CY - y * UNIT;
  const radiusPx = r * UNIT;
  const distance = Math.hypot(x, y);
  const labelAnchor = px > CX + 120 ? "end" : "start";
  const labelX = px + (labelAnchor === "end" ? -12 : 12);
  const labelY = py + (y > 3.4 ? 22 : -12);
  const dx = x * UNIT;
  const dy = y * UNIT;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className={`uc-fig uc-plane-fig${dragging ? " is-dragging" : ""}`}
      role="img"
      aria-label={`Coordinate plane with a circle of radius ${formatNumber(r, 1)} centered at the origin and point P at (${formatNumber(x, 2)}, ${formatNumber(y, 2)}). Point P is ${formatNumber(distance, 2)} units from the origin.`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <defs>
        <clipPath id="uc-plane-clip">
          <rect x={22} y={22} width={W - 44} height={H - 44} rx={12} />
        </clipPath>
      </defs>

      <g clipPath="url(#uc-plane-clip)" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => X_MIN - 0.5 + i).map((gx) => (
          <line
            key={`gx-${gx}`}
            x1={CX + gx * UNIT}
            y1={22}
            x2={CX + gx * UNIT}
            y2={H - 22}
            stroke={gx === 0 ? "transparent" : "rgba(190, 206, 234, 0.11)"}
            strokeWidth={1}
          />
        ))}
        {Array.from({ length: 11 }, (_, i) => Y_MIN - 0.5 + i).map((gy) => (
          <line
            key={`gy-${gy}`}
            x1={22}
            y1={CY - gy * UNIT}
            x2={W - 22}
            y2={CY - gy * UNIT}
            stroke={gy === 0 ? "transparent" : "rgba(190, 206, 234, 0.11)"}
            strokeWidth={1}
          />
        ))}

        {/* Axes */}
        <line x1={22} y1={CY} x2={W - 22} y2={CY} stroke="rgba(190, 206, 234, 0.42)" strokeWidth={1.5} />
        <path d={`M ${W - 22} ${CY} l -9 -5 l 0 10 z`} fill="rgba(190, 206, 234, 0.55)" />
        <line x1={CX} y1={H - 22} x2={CX} y2={22} stroke="rgba(190, 206, 234, 0.42)" strokeWidth={1.5} />
        <path d={`M ${CX} 22 l -5 9 l 10 0 z`} fill="rgba(190, 206, 234, 0.55)" />
      </g>
      <text x={W - 34} y={CY - 10} textAnchor="end" fontSize={13} fontWeight={700} fill="#b8c6e2" className="uc-fig-halo">x</text>
      <text x={CX + 13} y={38} fontSize={13} fontWeight={700} fill="#b8c6e2" className="uc-fig-halo">y</text>
      <text x={CX - 11} y={CY + 18} textAnchor="end" fontSize={11} fontWeight={600} fill="#93a6c8" className="uc-fig-halo">O</text>
      {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((tick) => (
        <text key={`xt-${tick}`} x={CX + tick * UNIT} y={CY + 17} textAnchor="middle" fontSize={9.5} fill="#7f91b3">
          {tick}
        </text>
      ))}
      {[-4, -3, -2, -1, 1, 2, 3, 4].map((tick) => (
        <text key={`yt-${tick}`} x={CX - 8} y={CY - tick * UNIT + 3.5} textAnchor="end" fontSize={9.5} fill="#7f91b3">
          {tick}
        </text>
      ))}

      {/* Circle */}
      <circle cx={CX} cy={CY} r={radiusPx} fill="rgba(126, 166, 255, 0.08)" stroke="#8fb4ff" strokeWidth={2.2} />
      <line x1={CX} y1={CY} x2={CX + radiusPx} y2={CY} stroke="#3ddc97" strokeWidth={2.6} strokeLinecap="round" />
      <text x={CX + radiusPx / 2} y={CY - 10} textAnchor="middle" fontSize={12} fontWeight={750} fill="#3ddc97" className="uc-fig-halo">
        r = {formatNumber(r, 1)}
      </text>

      {/* Distance from origin to P */}
      {distance > 0.05 && (
        <line x1={CX} y1={CY} x2={px} y2={py} stroke="#ffb547" strokeWidth={2.2} strokeDasharray="6 5" strokeLinecap="round" />
      )}
      {distance > 0.7 && (
        <text
          x={CX + dx * 0.52 + (dy >= 0 ? -14 : 14)}
          y={CY - dy * 0.52 - 8}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill="#ffb547"
          className="uc-fig-halo"
        >
          d
        </text>
      )}

      {/* Point P */}
      <g
        className="uc-plane-handle"
        onPointerDown={(event) => {
          event.stopPropagation();
          onPointerDown(event);
        }}
      >
        <circle cx={px} cy={py} r={22} fill="rgba(255, 181, 71, 0.16)" />
        <circle cx={px} cy={py} r={8} fill="#ffb547" stroke="#0b1322" strokeWidth={2.4} />
      </g>
      <text x={labelX} y={labelY} textAnchor={labelAnchor} fontSize={13} fontWeight={800} fill="#fff3da" className="uc-fig-halo">
        P ({formatNumber(x, 2)}, {formatNumber(y, 2)})
      </text>
      <text x={26} y={H - 26} fontSize={10.5} fontWeight={600} fill="#93a6c8" className="uc-fig-halo">
        Drag P or use the controls
      </text>
    </svg>
  );
}

export function FoundationsSection() {
  const [x, setX] = useState(3);
  const [y, setY] = useState(4);
  const [radius, setRadius] = useState(5);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const distance = Math.hypot(x, y);
  const relation =
    Math.abs(distance - radius) < 0.02 ? "on" : distance < radius ? "inside" : "outside";
  const radiusValue = radius;
  const circumference = 2 * Math.PI * radiusValue;
  const relationLabel =
    relation === "on"
      ? "On the circle: d = r"
      : relation === "inside"
        ? "Inside the circle: d < r"
        : "Outside the circle: d > r";

  const updateFromPointer = (event: ReactPointerEvent<SVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = ((event.clientX - rect.left) / rect.width) * W;
    const py = ((event.clientY - rect.top) / rect.height) * H;
    const nextX = clamp(snap((px - CX) / UNIT), X_MIN, X_MAX);
    const nextY = clamp(snap((CY - py) / UNIT), Y_MIN, Y_MAX);
    setX(nextX);
    setY(nextY);
  };

  const handlePointerDown = (event: ReactPointerEvent<SVGElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    try {
      svgRef.current?.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture can fail in older browsers; dragging still works inside the SVG.
    }
    setDragging(true);
    updateFromPointer(event);
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGElement>) => {
    if (!dragging) return;
    updateFromPointer(event);
  };

  const handlePointerUp = (event: ReactPointerEvent<SVGElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      svgRef.current?.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore when capture was not set.
    }
  };

  const applyPreset = (nextX: number, nextY: number, nextR: number) => {
    setX(nextX);
    setY(nextY);
    setRadius(nextR);
  };

  return (
    <section className="lesson-section uc-section uc-foundations-section" aria-labelledby="uc-foundations-title">
      <header className="part-header">
        <p className="eyebrow">01 — The Foundations</p>
        <h1 id="uc-foundations-title" className="part-title">The Foundations</h1>
        <p className="part-lead">
          Before the unit circle, start with the coordinate plane. Every point has an address, and
          a circle is a set of points that share one distance from a center.
        </p>
      </header>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">The coordinate plane</span>
        </div>
        <div className="uc-two-col">
          <div className="prose">
            <p>
              <RichText text="The **coordinate plane** has two perpendicular number lines. The horizontal line is the **x-axis**, the vertical line is the **y-axis**, and they cross at the **origin**, written $(0, 0)$." />
            </p>
            <p>
              <RichText text="Move right from the origin and $x$ is positive; move left and $x$ is negative. Move up and $y$ is positive; move down and $y$ is negative. A point is written as an **ordered pair** $(x, y)$: the horizontal coordinate always comes first." />
            </p>
            <p>
              <RichText text="The **distance from the origin** to a point $(x, y)$ is found with the Pythagorean theorem: $d = \sqrt{x^2 + y^2}$. That distance is the length of the segment from $O$ to the point." />
            </p>
          </div>
          <div className="uc-fact-grid">
            <article className="uc-fact-card">
              <span className="uc-fact-mark uc-fact-mark-x" aria-hidden="true">x</span>
              <h3 className="uc-fact-title">x-coordinate</h3>
              <p className="uc-fact-text">Horizontal position: positive right of the y-axis, negative left of it, zero on the y-axis.</p>
            </article>
            <article className="uc-fact-card">
              <span className="uc-fact-mark uc-fact-mark-y" aria-hidden="true">y</span>
              <h3 className="uc-fact-title">y-coordinate</h3>
              <p className="uc-fact-text">Vertical position: positive above the x-axis, negative below it, zero on the x-axis.</p>
            </article>
            <article className="uc-fact-card">
              <span className="uc-fact-mark uc-fact-mark-r" aria-hidden="true">O</span>
              <h3 className="uc-fact-title">Origin</h3>
              <p className="uc-fact-text">The point (0, 0), where the axes meet. It is the starting point for every distance.</p>
            </article>
            <article className="uc-fact-card">
              <span className="uc-fact-mark uc-fact-mark-d" aria-hidden="true">d</span>
              <h3 className="uc-fact-title">Distance from origin</h3>
              <p className="uc-fact-text">By the Pythagorean theorem, d = √(x² + y²). It is always zero or positive.</p>
            </article>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Interactive demonstration</span>
        </div>
        <div className="uc-explorer">
          <figure className="uc-canvas-card">
            <div className="diagram-head">
              <div>
                <span className="canvas-eyebrow">Coordinate plane laboratory</span>
                <p className="uc-canvas-title">Point, circle, and distance</p>
              </div>
              <span className="uc-canvas-badge">Drag the point</span>
            </div>
            <div className="dark-canvas uc-canvas-inner">
              <PlaneFigure
                x={x}
                y={y}
                r={radius}
                svgRef={svgRef}
                dragging={dragging}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
              />
            </div>
            <div className="uc-legend" aria-hidden="true">
              <span><i className="uc-dot uc-dot-x" />Point P</span>
              <span><i className="uc-dot uc-dot-r" />Circle radius r</span>
              <span><i className="uc-dot uc-dot-y" />Distance d from O</span>
            </div>
            <figcaption className="uc-canvas-hint">
              Drag point P on the grid, or use the x, y, and radius sliders. The dashed segment
              measures d, the distance from the origin.
            </figcaption>
          </figure>

          <div className="uc-side-stack">
            <div className="lab-controls uc-controls-card">
              <h3 className="panel-title">Move the point and resize the circle</h3>
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">x</span><span className="slider-hint">horizontal coordinate</span></span>
                  <span className="slider-value">{formatNumber(x, 2)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">−5.5</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={X_MIN}
                    max={X_MAX}
                    step={0.25}
                    value={x}
                    aria-label="x coordinate"
                    onChange={(event) => setX(Number(event.target.value))}
                    style={sliderStyle(x, X_MIN, X_MAX)}
                  />
                  <span className="slider-bound">5.5</span>
                </div>
              </div>
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">y</span><span className="slider-hint">vertical coordinate</span></span>
                  <span className="slider-value">{formatNumber(y, 2)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">−4.5</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={Y_MIN}
                    max={Y_MAX}
                    step={0.25}
                    value={y}
                    aria-label="y coordinate"
                    onChange={(event) => setY(Number(event.target.value))}
                    style={sliderStyle(y, Y_MIN, Y_MAX)}
                  />
                  <span className="slider-bound">4.5</span>
                </div>
              </div>
              <div className="slider-row">
                <div className="slider-head">
                  <span className="slider-name"><span className="slider-letter">r</span><span className="slider-hint">circle radius</span></span>
                  <span className="slider-value">{formatNumber(radius, 1)}</span>
                </div>
                <div className="slider-control">
                  <span className="slider-bound">1</span>
                  <input
                    type="range"
                    className="slider-input"
                    min={1}
                    max={5}
                    step={0.5}
                    value={radius}
                    aria-label="Circle radius"
                    onChange={(event) => setRadius(Number(event.target.value))}
                    style={sliderStyle(radius, 1, 5)}
                  />
                  <span className="slider-bound">5</span>
                </div>
              </div>
              <div className="uc-preset-row" role="group" aria-label="Point and radius presets">
                <button type="button" className="uc-chip" onClick={() => applyPreset(3, 4, 5)}>On circle: (3, 4), r = 5</button>
                <button type="button" className="uc-chip" onClick={() => applyPreset(1, 1, 3)}>Inside: (1, 1), r = 3</button>
                <button type="button" className="uc-chip" onClick={() => applyPreset(4, -2, 3)}>Outside: (4, −2), r = 3</button>
                <button type="button" className="uc-chip" onClick={() => applyPreset(0, 0, 3)}>Origin: (0, 0)</button>
              </div>
            </div>

            <div className="info-card uc-readout-card" aria-live="polite">
              <h3 className="panel-title">Live readout</h3>
              <dl className="info-list">
                <div className="info-row">
                  <dt>Ordered pair</dt>
                  <dd>P = ({formatNumber(x, 2)}, {formatNumber(y, 2)})</dd>
                </div>
                <div className="info-row">
                  <dt>Distance from origin</dt>
                  <dd>d = √(x² + y²) = {formatNumber(distance, 2)}</dd>
                </div>
                <div className="info-row">
                  <dt>Circle radius</dt>
                  <dd>r = {formatNumber(radiusValue, 1)}</dd>
                </div>
                <div className="info-row">
                  <dt>Circumference</dt>
                  <dd>C = 2πr = {formatNumber(circumference, 2)}</dd>
                </div>
              </dl>
              <p className={`uc-relation-badge is-${relation}`}>{relationLabel}</p>
              <p className="uc-small-note">
                Check the squares: x² + y² = {formatNumber(x * x + y * y, 3)} and r² = {formatNumber(radiusValue * radiusValue, 2)}.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">Circles</span>
        </div>
        <div className="prose">
          <p>
            <RichText text="A **circle** is the set of all points in a plane that are at the same distance from a fixed point called the **center**. That constant distance is the **radius**, written $r$. Every radius of the same circle has the same length." />
          </p>
          <p>
            <RichText text="The **circumference** is the distance all the way around the circle. Its formula is $C = 2\pi r$. The diameter is twice the radius, $d = 2r$, so the circumference is also $\pi d$." />
          </p>
        </div>
        <div className="uc-concept-grid">
          <article className="uc-concept-card">
            <span className="uc-concept-icon" aria-hidden="true">•</span>
            <h3 className="uc-concept-title">Center</h3>
            <p className="uc-concept-text">The fixed point every point on the circle is measured from. For the unit circle, the center is the origin.</p>
          </article>
          <article className="uc-concept-card">
            <span className="uc-concept-icon uc-icon-r" aria-hidden="true">r</span>
            <h3 className="uc-concept-title">Radius</h3>
            <p className="uc-concept-text">The constant distance from the center to any point on the circle. The unit circle has radius exactly 1.</p>
          </article>
          <article className="uc-concept-card">
            <span className="uc-concept-icon uc-icon-c" aria-hidden="true">C</span>
            <h3 className="uc-concept-title">Circumference</h3>
            <p className="uc-concept-text">The distance around the circle: C = 2πr. For r = 1, the circumference is exactly 2π.</p>
          </article>
          <article className="uc-concept-card">
            <span className="uc-concept-icon uc-icon-d" aria-hidden="true">d</span>
            <h3 className="uc-concept-title">Constant distance</h3>
            <p className="uc-concept-text">A point is on the circle only when its distance from the center equals r. That is the defining property of a circle.</p>
          </article>
        </div>
        <div className="callout callout-accent">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">The key idea</p>
            <p className="callout-text">
              <RichText text="For a circle of radius $r$ centered at the origin, every point $(x, y)$ on the circle satisfies $x^2 + y^2 = r^2$. When $r = 1$, this becomes $x^2 + y^2 = 1$ — the equation of the unit circle." />
            </p>
          </div>
        </div>
        <div className="equation-strip">
          <Tex display>{"d = \\sqrt{x^2 + y^2} \\qquad C = 2\\pi r \\qquad x^2 + y^2 = r^2"}</Tex>
        </div>
      </div>
    </section>
  );
}
