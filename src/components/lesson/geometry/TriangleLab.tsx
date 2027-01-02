"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { TriangleFigure } from "@/components/graph/TriangleFigure";
import { GeometryChallenge } from "@/components/lesson/geometry/GeometryChallenge";
import { InequalityExperiment } from "@/components/lesson/geometry/InequalityExperiment";
import { TriangleBoard, type ConstructionKey } from "@/components/lesson/geometry/TriangleBoard";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  TRIANGLE_PRESETS,
  VERTEX_KEYS,
  balancedAngles,
  centroid,
  clamp,
  circumcenter,
  formatAngle,
  formatNumber,
  incenter,
  labToSvg,
  orthocenter,
  triangleFromAngles,
  triangleMetrics,
  trianglesEqual,
  type Pt,
  type Triangle,
} from "@/lib/geometry";

type LabTab = "a" | "b" | "c" | "d" | "e";

const TABS: { id: LabTab; label: string; short: string }[] = [
  { id: "a", label: "A · Manipulate", short: "Manipulation" },
  { id: "b", label: "B · Angles", short: "Angle manipulation" },
  { id: "c", label: "C · Inequality", short: "Inequality experiment" },
  { id: "d", label: "D · Special lines", short: "Special lines explorer" },
  { id: "e", label: "E · Challenge", short: "Challenge mode" },
];

const VERTEX_COLORS: Record<"A" | "B" | "C", string> = {
  A: "var(--geo-blue)",
  B: "var(--geo-amber)",
  C: "var(--geo-green)",
};

function cloneTriangle(t: Triangle): Triangle {
  return { A: { ...t.A }, B: { ...t.B }, C: { ...t.C } };
}

function sideLabel(sideClass: string | null): string {
  if (sideClass === "equilateral") return "Equilateral";
  if (sideClass === "isosceles") return "Isosceles";
  if (sideClass === "scalene") return "Scalene";
  return "—";
}

function angleLabel(angleClass: string): string {
  if (angleClass === "acute") return "Acute triangle";
  if (angleClass === "right") return "Right triangle";
  if (angleClass === "obtuse") return "Obtuse triangle";
  return "Not a triangle";
}

function PresetRow({
  vertices,
  onPick,
  label = "Triangle presets",
}: {
  vertices: Triangle;
  onPick: (triangle: Triangle) => void;
  label?: string;
}) {
  return (
    <div className="angle-presets lab-presets" role="group" aria-label={label}>
      {TRIANGLE_PRESETS.map((preset) => {
        const active = trianglesEqual(vertices, preset.triangle);
        return (
          <button
            key={preset.id}
            type="button"
            className={`calc-example${active ? " is-active" : ""}`}
            aria-pressed={active}
            title={preset.short}
            onClick={() => onPick(cloneTriangle(preset.triangle))}
          >
            {preset.name}
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part A — Triangle manipulation
   -------------------------------------------------------------------------- */

function ManipulatePanel({
  vertices,
  setVertices,
}: {
  vertices: Triangle;
  setVertices: (next: Triangle) => void;
}) {
  const metrics = triangleMetrics(vertices);
  const valid = metrics.valid;
  const balanced = valid ? balancedAngles(metrics.angles) : null;
  const exterior = balanced
    ? { A: 180 - balanced.A, B: 180 - balanced.B, C: 180 - balanced.C }
    : null;
  const extSum = exterior ? exterior.A + exterior.B + exterior.C : 0;

  const sides: { id: "a" | "b" | "c"; def: string; value: number; color: string }[] = [
    { id: "a", def: "BC", value: metrics.sides.a, color: VERTEX_COLORS.A },
    { id: "b", def: "CA", value: metrics.sides.b, color: VERTEX_COLORS.B },
    { id: "c", def: "AB", value: metrics.sides.c, color: VERTEX_COLORS.C },
  ];

  return (
    <div className="lab-panel-body">
      <p className="prose">
        Drag any vertex to reshape the triangle. Drag with a mouse or a finger, or focus a vertex
        and use the arrow keys. Every measurement below is calculated from the current coordinates.
      </p>

      <div className="lab-layout">
        <div className="dark-canvas geo-canvas-card lab-board-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Triangle Lab · Part A</span>
            <span className="canvas-badge">Drag the vertices</span>
          </div>
          <TriangleBoard
            vertices={vertices}
            onChange={setVertices}
            showAngles
            showSides
            showExterior
            ariaLabel={`Interactive triangle ABC on a 12 by 9 grid. Vertex A is at (${formatNumber(vertices.A.x, 2)}, ${formatNumber(vertices.A.y, 2)}), vertex B at (${formatNumber(vertices.B.x, 2)}, ${formatNumber(vertices.B.y, 2)}), and vertex C at (${formatNumber(vertices.C.x, 2)}, ${formatNumber(vertices.C.y, 2)}).${valid ? ` The triangle is ${metrics.sideClass} and ${metrics.angleClass}.` : " The three points are collinear, so they do not form a triangle."}`}
          />
          <p className="geo-canvas-hint">
            Drag A, B, or C with a mouse or touch. With a vertex focused, the arrow keys move it by
            0.25 units (hold Shift for 0.5). Each grid square is 1 unit.
          </p>
        </div>

        <div className="lab-side">
          <div className="info-card lab-readout">
            <div className="lab-readout-head">
              <h3 className="panel-title">Live measurements</h3>
              <span className="lab-unit-tag">grid units</span>
            </div>

            {!valid && (
              <div className="lab-warning" role="status">
                <strong>Not a triangle.</strong> Points A, B, and C lie on one straight line, so the
                figure is flat and has no interior angles. Move a vertex off the line to restore a
                triangle.
              </div>
            )}

            <div className="readout-chips">
              {valid ? (
                <>
                  <span className="geo-chip geo-chip-side">{sideLabel(metrics.sideClass)}</span>
                  <span className={`geo-chip geo-chip-${metrics.angleClass}`}>
                    {angleLabel(metrics.angleClass)}
                  </span>
                </>
              ) : (
                <span className="geo-chip geo-chip-invalid">Not a triangle · collinear</span>
              )}
            </div>

            <div className="readout-section">
              <p className="readout-section-title">Sides</p>
              <ul className="readout-list">
                {sides.map((side) => (
                  <li key={side.id} className="readout-row">
                    <span className="readout-dot" style={{ background: side.color }} aria-hidden="true" />
                    <span className="readout-name">
                      <span className="readout-symbol" style={{ color: side.color }}>{side.id}</span>
                      <span className="readout-def">{side.def}</span>
                    </span>
                    <span className="readout-value">{formatNumber(side.value, 2)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="readout-section">
              <p className="readout-section-title">
                Interior angles
                <span className="readout-sum">{valid && balanced ? `sum ${(balanced.A + balanced.B + balanced.C).toFixed(1)}°` : "sum —"}</span>
              </p>
              <ul className="readout-list">
                {VERTEX_KEYS.map((key) => (
                  <li key={key} className="readout-row">
                    <span className="readout-dot" style={{ background: VERTEX_COLORS[key] }} aria-hidden="true" />
                    <span className="readout-name">
                      <span className="readout-symbol" style={{ color: VERTEX_COLORS[key] }}>∠{key}</span>
                    </span>
                    <span className="readout-value">{valid && balanced ? formatAngle(balanced[key], 1) : "—"}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="readout-section">
              <p className="readout-section-title">
                Exterior angles
                <span className="readout-sum">{valid && exterior ? `sum ${extSum.toFixed(1)}°` : "sum —"}</span>
              </p>
              <ul className="readout-list">
                {VERTEX_KEYS.map((key) => (
                  <li key={key} className="readout-row">
                    <span className="readout-dot readout-dot-ext" aria-hidden="true" />
                    <span className="readout-name">
                      <span className="readout-symbol readout-symbol-ext">Ext ∠{key}</span>
                    </span>
                    <span className="readout-value">{valid && exterior ? formatAngle(exterior[key], 1) : "—"}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="readout-metrics">
              <div className="readout-metric">
                <span>Perimeter</span>
                <strong>{formatNumber(metrics.perimeter, 2)}</strong>
              </div>
              <div className="readout-metric">
                <span>Area</span>
                <strong>{valid ? formatNumber(metrics.area, 2) : "0"}</strong>
              </div>
            </div>
            <p className="readout-footnote">
              {valid
                ? "Interior angles are rounded to one decimal place and balanced so they add to 180.0°."
                : "A flat figure has zero area and no triangle classification."}
            </p>
          </div>

          <div className="lab-controls">
            <p className="lab-controls-title">Try a triangle type</p>
            <PresetRow vertices={vertices} onPick={setVertices} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part B — Angle manipulation
   -------------------------------------------------------------------------- */

const MIN_ANGLE = 10;

const ANGLE_PRESETS: { id: string; label: string; A: number; B: number }[] = [
  { id: "acute", label: "Acute · 70°, 50°, 60°", A: 70, B: 50 },
  { id: "right", label: "Right · 60°, 30°, 90°", A: 60, B: 30 },
  { id: "isosceles", label: "Isosceles · 70°, 70°, 40°", A: 70, B: 70 },
  { id: "obtuse", label: "Obtuse · 120°, 35°, 25°", A: 120, B: 35 },
];

function AnglesPanel() {
  const [pair, setPair] = useState({ A: 70, B: 50 });
  const angleC = 180 - pair.A - pair.B;
  const maxA = 170 - pair.B;
  const maxB = 170 - pair.A;

  const tri = triangleFromAngles(pair.A, pair.B) ?? cloneTriangle(TRIANGLE_PRESETS[0].triangle);
  const metrics = triangleMetrics(tri);

  const pctA = maxA > MIN_ANGLE ? ((pair.A - MIN_ANGLE) / (maxA - MIN_ANGLE)) * 100 : 0;
  const pctB = maxB > MIN_ANGLE ? ((pair.B - MIN_ANGLE) / (maxB - MIN_ANGLE)) * 100 : 0;

  const setA = (value: number) => {
    setPair((prev) => ({ ...prev, A: clamp(value, MIN_ANGLE, 170 - prev.B) }));
  };
  const setB = (value: number) => {
    setPair((prev) => ({ ...prev, B: clamp(value, MIN_ANGLE, 170 - prev.A) }));
  };

  return (
    <div className="lab-panel-body">
      <p className="prose">
        Set angles <Tex>{"A"}</Tex> and <Tex>{"B"}</Tex> with the sliders. The third angle is
        calculated for you: <Tex>{"C = 180^\\circ - A - B"}</Tex>. The triangle redraws immediately.
      </p>

      <div className="geo-lab-two">
        <div className="dark-canvas geo-canvas-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Triangle Lab · Part B</span>
            <span className="canvas-badge">Scaled to fit</span>
          </div>
          <TriangleFigure
            points={tri}
            width={560}
            height={380}
            pad={64}
            className="tri-lab-figure"
            showAngles
            angleText={[`${pair.A}°`, `${pair.B}°`, `${angleC}°`]}
            ariaLabel={`A triangle with interior angle A equal to ${pair.A} degrees, angle B equal to ${pair.B} degrees, and angle C equal to ${angleC} degrees.`}
          />
          <p className="geo-canvas-hint">
            The side lengths are scaled to fit the canvas; the three angles are exact.
          </p>
        </div>

        <div className="geo-side-stack">
          <div className="lab-controls">
            <div className="slider-row">
              <div className="slider-head">
                <div className="slider-name">
                  <span className="slider-letter" style={{ color: VERTEX_COLORS.A }}>A</span>
                  <span className="slider-hint">Interior angle at A</span>
                </div>
                <span className="slider-value" aria-hidden="true">{pair.A}°</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound" aria-hidden="true">{MIN_ANGLE}°</span>
                <input
                  type="range"
                  className="slider-input"
                  min={MIN_ANGLE}
                  max={maxA}
                  step={1}
                  value={pair.A}
                  aria-label="Interior angle A in degrees"
                  aria-valuetext={`${pair.A} degrees`}
                  onChange={(event) => setA(Number(event.target.value))}
                  style={{ "--slider-pct": `${Math.min(100, Math.max(0, pctA))}%` } as CSSProperties}
                />
                <span className="slider-bound" aria-hidden="true">{maxA}°</span>
              </div>
            </div>

            <div className="slider-row">
              <div className="slider-head">
                <div className="slider-name">
                  <span className="slider-letter" style={{ color: VERTEX_COLORS.B }}>B</span>
                  <span className="slider-hint">Interior angle at B</span>
                </div>
                <span className="slider-value" aria-hidden="true">{pair.B}°</span>
              </div>
              <div className="slider-control">
                <span className="slider-bound" aria-hidden="true">{MIN_ANGLE}°</span>
                <input
                  type="range"
                  className="slider-input"
                  min={MIN_ANGLE}
                  max={maxB}
                  step={1}
                  value={pair.B}
                  aria-label="Interior angle B in degrees"
                  aria-valuetext={`${pair.B} degrees`}
                  onChange={(event) => setB(Number(event.target.value))}
                  style={{ "--slider-pct": `${Math.min(100, Math.max(0, pctB))}%` } as CSSProperties}
                />
                <span className="slider-bound" aria-hidden="true">{maxB}°</span>
              </div>
            </div>

            <div className="angle-triple">
              <div className="angle-triple-item" style={{ borderColor: "rgba(95, 168, 255, 0.5)" }}>
                <span className="angle-triple-label" style={{ color: VERTEX_COLORS.A }}>A</span>
                <span className="angle-triple-value">{pair.A}°</span>
              </div>
              <div className="angle-triple-item" style={{ borderColor: "rgba(255, 181, 71, 0.5)" }}>
                <span className="angle-triple-label" style={{ color: VERTEX_COLORS.B }}>B</span>
                <span className="angle-triple-value">{pair.B}°</span>
              </div>
              <div className="angle-triple-item is-computed" style={{ borderColor: "rgba(61, 220, 151, 0.55)" }}>
                <span className="angle-triple-label" style={{ color: VERTEX_COLORS.C }}>C = 180° − A − B</span>
                <span className="angle-triple-value">{angleC}°</span>
              </div>
            </div>

            <div className="equation-strip">
              <Tex display>{`C = 180^\\circ - ${pair.A}^\\circ - ${pair.B}^\\circ = ${angleC}^\\circ`}</Tex>
            </div>

            <div className="readout-chips">
              <span className="geo-chip geo-chip-side">{sideLabel(metrics.sideClass)}</span>
              <span className={`geo-chip geo-chip-${metrics.angleClass}`}>{angleLabel(metrics.angleClass)}</span>
            </div>

            <p className="lab-controls-note">
              Each slider stops so that every angle stays at {MIN_ANGLE}° or more. That prevents
              invalid combinations: if A + B reached 180°, C would be 0° and there would be no
              triangle. When C is 90°, the other two angles add to 90° (complementary).
            </p>
          </div>

          <div className="lab-controls">
            <p className="lab-controls-title">Try a preset</p>
            <div className="angle-presets" role="group" aria-label="Angle presets">
              {ANGLE_PRESETS.map((preset) => {
                const active = pair.A === preset.A && pair.B === preset.B;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={`calc-example${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => setPair({ A: preset.A, B: preset.B })}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part C — Triangle inequality
   -------------------------------------------------------------------------- */

function InequalityPanel() {
  return (
    <div className="lab-panel-body">
      <p className="prose">
        Adjust the three side lengths below. A triangle exists only when the sum of any two sides is
        strictly greater than the third side. Watch the display switch between a valid triangle and
        a bar comparison that shows which inequality fails.
      </p>
      <InequalityExperiment />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part D — Special lines explorer
   -------------------------------------------------------------------------- */

const CONSTRUCTIONS: {
  kind: ConstructionKey;
  name: string;
  centerName: string;
  letter: string;
  color: string;
  desc: string;
}[] = [
  {
    kind: "median",
    name: "Medians",
    centerName: "Centroid G",
    letter: "G",
    color: "var(--geo-blue)",
    desc: "Vertex to the midpoint of the opposite side.",
  },
  {
    kind: "altitude",
    name: "Altitudes",
    centerName: "Orthocenter H",
    letter: "H",
    color: "var(--geo-amber)",
    desc: "Vertex perpendicular to the opposite side.",
  },
  {
    kind: "perp-bisector",
    name: "Perpendicular bisectors",
    centerName: "Circumcenter O",
    letter: "O",
    color: "var(--geo-green)",
    desc: "Through a side's midpoint, perpendicular to that side.",
  },
  {
    kind: "angle-bisector",
    name: "Angle bisectors",
    centerName: "Incenter I",
    letter: "I",
    color: "var(--geo-purple)",
    desc: "Splits a vertex angle into two equal angles.",
  },
];

const INITIAL_LINES: Record<ConstructionKey, boolean> = {
  median: true,
  altitude: false,
  "perp-bisector": false,
  "angle-bisector": false,
};

function SpecialLinesPanel({
  vertices,
  setVertices,
}: {
  vertices: Triangle;
  setVertices: (next: Triangle) => void;
}) {
  const [lines, setLines] = useState<Record<ConstructionKey, boolean>>(INITIAL_LINES);
  const metrics = triangleMetrics(vertices);
  const valid = metrics.valid;

  const centers: Record<ConstructionKey, Pt | null> = valid
    ? {
        median: centroid(vertices),
        altitude: orthocenter(vertices),
        "perp-bisector": circumcenter(vertices),
        "angle-bisector": incenter(vertices),
      }
    : { median: null, altitude: null, "perp-bisector": null, "angle-bisector": null };

  const activeKinds = CONSTRUCTIONS.filter((item) => lines[item.kind]);

  const positionNote = (kind: ConstructionKey): string => {
    if (!valid) return "Not defined for collinear points";
    if (kind === "median" || kind === "angle-bisector") return "Inside the triangle";
    if (kind === "altitude") {
      if (metrics.angleClass === "acute") return "Inside the triangle";
      if (metrics.angleClass === "right") {
        return `At the right-angle vertex ${metrics.rightVertices.join(", ")}`;
      }
      return "Outside the triangle";
    }
    if (metrics.angleClass === "acute") return "Inside the triangle";
    if (metrics.angleClass === "right") return "At the midpoint of the longest side";
    return "Outside the triangle";
  };

  const toggle = (kind: ConstructionKey) => {
    setLines((prev) => ({ ...prev, [kind]: !prev[kind] }));
  };

  const offGridNote = (point: Pt): string => {
    const svg = labToSvg(point);
    if (svg.x < 0 || svg.x > 720 || svg.y < 0 || svg.y > 540) return " · outside the grid view";
    return "";
  };

  return (
    <div className="lab-panel-body">
      <p className="prose">
        Turn the four constructions on and off. Each toggle draws the corresponding lines on the
        current triangle and highlights the center where those lines meet. Drag A, B, or C to watch
        the lines and centers move.
      </p>

      <div className="lab-layout">
        <div className="dark-canvas geo-canvas-card lab-board-card">
          <div className="diagram-head">
            <span className="canvas-eyebrow">Triangle Lab · Part D</span>
            <span className="canvas-badge">Drag the vertices</span>
          </div>
          <TriangleBoard
            vertices={vertices}
            onChange={setVertices}
            showAngles={false}
            showSides={false}
            constructions={lines}
            ariaLabel={`Interactive triangle ABC on a grid with special lines shown. ${activeKinds.length ? `Active constructions: ${activeKinds.map((item) => item.name.toLowerCase()).join(", ")}.` : "No special lines are currently selected."} ${valid ? `The triangle is ${metrics.sideClass} and ${metrics.angleClass}.` : "The three points are collinear."}`}
          />
          <p className="geo-canvas-hint">
            Drag A, B, or C to reshape the triangle. Every line and center is recalculated from the
            current coordinates.
          </p>
        </div>

        <div className="lab-side">
          <div className="lab-controls">
            <p className="lab-controls-title">Show special lines</p>
            <div className="construct-toggles" role="group" aria-label="Special lines to show">
              {CONSTRUCTIONS.map((item) => {
                const on = lines[item.kind];
                return (
                  <button
                    key={item.kind}
                    type="button"
                    role="switch"
                    aria-checked={on}
                    className={`construct-toggle${on ? " is-active" : ""}`}
                    onClick={() => toggle(item.kind)}
                  >
                    <span className="construct-toggle-dot" style={{ background: item.color }} aria-hidden="true" />
                    <span className="construct-toggle-copy">
                      <span className="construct-toggle-head">
                        <span className="construct-toggle-name">{item.name}</span>
                        <span className="construct-toggle-center" style={{ color: on ? item.color : undefined }}>
                          {item.centerName}
                        </span>
                      </span>
                      <span className="construct-toggle-desc">{item.desc}</span>
                    </span>
                    <span className="construct-toggle-switch" aria-hidden="true">
                      <span />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="info-card lab-readout">
            <div className="lab-readout-head">
              <h3 className="panel-title">Centers from current coordinates</h3>
              {valid && (
                <span className={`geo-chip geo-chip-${metrics.angleClass}`}>{angleLabel(metrics.angleClass)}</span>
              )}
            </div>

            {!valid ? (
              <div className="lab-warning" role="status">
                <strong>Not a triangle.</strong> The three points are collinear, so the constructions
                and their centers are not defined. Move a vertex off the line.
              </div>
            ) : activeKinds.length === 0 ? (
              <p className="rule-text">
                Turn on a construction above to draw its lines and highlight its center. Try
                comparing two constructions in the same scalene triangle: the centers are different
                points.
              </p>
            ) : (
              <ul className="center-readout-list">
                {activeKinds.map((item) => {
                  const point = centers[item.kind];
                  const coord = point
                    ? `(${formatNumber(point.x, 2)}, ${formatNumber(point.y, 2)})`
                    : "—";
                  return (
                    <li key={item.kind} className="center-readout-row">
                      <span className="readout-dot" style={{ background: item.color }} aria-hidden="true" />
                      <div className="center-readout-main">
                        <p className="center-readout-name">
                          <span style={{ color: item.color }}>{item.letter}</span> · {item.centerName}
                        </p>
                        <p className="center-readout-note">
                          {positionNote(item.kind)}
                          {point ? offGridNote(point) : ""}
                        </p>
                      </div>
                      <span className="center-readout-coord">{coord}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            {valid && (
              <p className="readout-footnote">
                Coordinates are in grid units, measured from the bottom-left corner of the grid.
                Right triangles put H at the right-angle vertex and O at the midpoint of the
                hypotenuse; obtuse triangles put H and O outside.
              </p>
            )}
          </div>

          <div className="lab-controls">
            <p className="lab-controls-title">Triangle shape</p>
            <PresetRow vertices={vertices} onPick={setVertices} label="Triangle shape presets" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Part E — Geometry challenge mode
   -------------------------------------------------------------------------- */

function ChallengePanel() {
  return (
    <div className="lab-panel-body">
      <p className="prose">
        Read each diagram and find the missing value. Enter a number of degrees and check your
        answer. You get feedback and a full explanation right away. The five challenges use angle
        sums, parallel lines, exterior angles, isosceles triangles, and ratio reasoning.
      </p>
      <GeometryChallenge />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Lab shell with accessible tabs
   -------------------------------------------------------------------------- */

export function TriangleLab() {
  const [tab, setTab] = useState<LabTab>("a");
  const [vertices, setVertices] = useState<Triangle>(() => cloneTriangle(TRIANGLE_PRESETS[0].triangle));
  const tabRefs = useRef<Record<LabTab, HTMLButtonElement | null>>({
    a: null,
    b: null,
    c: null,
    d: null,
    e: null,
  });

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section className="lesson-section geo-section" aria-labelledby="lab-title">
      <header className="part-header">
        <p className="eyebrow">06 — Interactive Triangle Lab</p>
        <h1 id="lab-title" className="part-title">Interactive Triangle Lab</h1>
        <p className="part-lead">
          This is your space to experiment. Drag vertices, change angles, test side lengths, explore
          centers, and take on challenges. Every number is calculated live from the geometry.
        </p>
      </header>

      <div className="lab-tabs" role="tablist" aria-label="Triangle Lab activities">
        {TABS.map((item, index) => {
          const selected = item.id === tab;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[item.id] = node;
              }}
              id={`lab-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`lab-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={`lab-tab${selected ? " is-active" : ""}`}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="lab-tab-letter">{item.id.toUpperCase()}</span>
              <span className="lab-tab-text">
                <span className="lab-tab-label">{item.label.split(" · ")[1]}</span>
                <span className="lab-tab-sub">{item.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`lab-panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`lab-tab-${tab}`}
        className="lab-panel"
      >
        {tab === "a" && <ManipulatePanel vertices={vertices} setVertices={setVertices} />}
        {tab === "b" && <AnglesPanel />}
        {tab === "c" && <InequalityPanel />}
        {tab === "d" && <SpecialLinesPanel vertices={vertices} setVertices={setVertices} />}
        {tab === "e" && <ChallengePanel />}
      </div>

      <div className="summary-panel">
        <h3 className="summary-title">What the lab shows</h3>
        <ul className="summary-list">
          <li><RichText text="The interior angles of every valid triangle add to $180^\circ$, and the exterior angles add to $360^\circ$. Rounded display values are balanced so the sum stays exact at one decimal place." /></li>
          <li><RichText text="Changing two angles fixes the third: $C = 180^\circ - A - B$. Changing the sides is limited by the triangle inequality: the sum of any two sides must be strictly greater than the third." /></li>
          <li><RichText text="Medians meet at the centroid, altitudes at the orthocenter, perpendicular bisectors at the circumcenter, and angle bisectors at the incenter. Each center is recalculated from the current vertices." /></li>
        </ul>
      </div>
    </section>
  );
}
