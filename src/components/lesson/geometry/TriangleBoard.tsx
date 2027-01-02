"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import {
  LAB_GRID,
  LAB_VIEW,
  VERTEX_KEYS,
  angleBisectorFoot,
  arcInfo,
  balancedAngles,
  centroid,
  circumcenter,
  clamp,
  distance,
  footOfPerpendicular,
  formatAngle,
  formatNumber,
  incenter,
  labToSvg,
  midpoint,
  moveLabVertex,
  orthocenter,
  pointAlong,
  svgToLab,
  triangleMetrics,
  trianglesEqual,
  unitVector,
  type Pt,
  type Triangle,
  type VertexKey,
} from "@/lib/geometry";

export type ConstructionKey = "median" | "altitude" | "angle-bisector" | "perp-bisector";

export interface TriangleBoardProps {
  /** Triangle vertices in lab grid units (x right, y up). */
  vertices: Triangle;
  /** When provided, the three vertices become draggable handles. */
  onChange?: (next: Triangle) => void;
  showAngles?: boolean;
  showSides?: boolean;
  showExterior?: boolean;
  constructions?: Partial<Record<ConstructionKey, boolean>>;
  ariaLabel: string;
  className?: string;
}

const BOARD = { x: 72, y: 54, w: 576, h: 432 };
const HANDLE_R = 22;

const COLORS = {
  edge: "#d7e3ff",
  muted: "#9fb0cf",
  halo: "#0b1322",
  text: "#eef3ff",
  grid: "rgba(150, 174, 216, 0.1)",
  gridBorder: "rgba(150, 174, 216, 0.24)",
  boardFill: "rgba(150, 174, 216, 0.035)",
  exterior: "#ff8fab",
  blue: "#5fa8ff",
  amber: "#ffb547",
  green: "#3ddc97",
  purple: "#c08bff",
  center: {
    median: "#5fa8ff",
    altitude: "#ffb547",
    "perp-bisector": "#3ddc97",
    "angle-bisector": "#c08bff",
  } as Record<ConstructionKey, string>,
  vertex: { A: "#5fa8ff", B: "#ffb547", C: "#3ddc97" } as Record<VertexKey, string>,
};

const NEIGHBORS: Record<VertexKey, [VertexKey, VertexKey]> = {
  A: ["B", "C"],
  B: ["C", "A"],
  C: ["A", "B"],
};

const OPPOSITE: Record<VertexKey, { side: "a" | "b" | "c"; keys: [VertexKey, VertexKey] }> = {
  A: { side: "a", keys: ["B", "C"] },
  B: { side: "b", keys: ["C", "A"] },
  C: { side: "c", keys: ["A", "B"] },
};

function clampUnit(v: Pt, fallback: Pt): Pt {
  const len = Math.hypot(v.x, v.y);
  if (len < 1e-6) return fallback;
  return { x: v.x / len, y: v.y / len };
}

function HaloText({
  x,
  y,
  text,
  color,
  size = 13,
  anchor = "middle",
  weight = 700,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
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

function CenterDot({ point, color }: { point: Pt; color: string }) {
  return (
    <g>
      <circle cx={point.x} cy={point.y} r={8} fill={color} stroke={COLORS.halo} strokeWidth={2.6} />
      <circle cx={point.x} cy={point.y} r={3} fill={COLORS.halo} opacity={0.55} />
    </g>
  );
}

function RightAngleMark({ foot, toward, from, color }: { foot: Pt; toward: Pt; from: Pt; color: string }) {
  const u = unitVector(foot, toward);
  const v = unitVector(foot, from);
  const s = 9;
  const p1 = { x: foot.x + u.x * s, y: foot.y + u.y * s };
  const p2 = { x: p1.x + v.x * s, y: p1.y + v.y * s };
  const p3 = { x: foot.x + v.x * s, y: foot.y + v.y * s };
  return (
    <path
      d={`M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/**
 * The large interactive triangle board used by the Triangle Lab. It draws a
 * 12 × 9 grid, the current triangle, optional measurements, optional special
 * lines, and draggable vertex handles when `onChange` is supplied.
 */
export function TriangleBoard({
  vertices,
  onChange,
  showAngles = true,
  showSides = true,
  showExterior = false,
  constructions,
  ariaLabel,
  className,
}: TriangleBoardProps) {
  const rawId = useId();
  const clipId = `tri-board-clip-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const dragKeyRef = useRef<VertexKey | null>(null);
  const [activeKey, setActiveKey] = useState<VertexKey | null>(null);

  const svgTri: Triangle = {
    A: labToSvg(vertices.A),
    B: labToSvg(vertices.B),
    C: labToSvg(vertices.C),
  };
  const px = svgTri;
  const metrics = triangleMetrics(svgTri);
  const labMetrics = triangleMetrics(vertices);
  const center = centroid(svgTri);
  const balanced = metrics.valid ? balancedAngles(metrics.angles) : metrics.angles;
  const displayAngles: Record<VertexKey, number> = {
    A: balanced.A,
    B: balanced.B,
    C: balanced.C,
  };
  const displayExterior: Record<VertexKey, number> = {
    A: 180 - displayAngles.A,
    B: 180 - displayAngles.B,
    C: 180 - displayAngles.C,
  };

  const G = centroid(svgTri);
  const O = metrics.valid ? circumcenter(svgTri) : null;
  const Hpt = metrics.valid ? orthocenter(svgTri) : null;
  const I = metrics.valid ? incenter(svgTri) : null;
  const rCircum = O ? distance(O, svgTri.A) : 0;

  const activeConstructions = constructions ?? {};
  const anyConstruction = (["median", "altitude", "angle-bisector", "perp-bisector"] as ConstructionKey[]).some(
    (key) => activeConstructions[key] === true,
  );

  const toSvgPoint = (clientX: number, clientY: number): Pt | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const local = pt.matrixTransform(ctm.inverse());
    return { x: local.x, y: local.y };
  };

  const applyMove = (key: VertexKey, next: Triangle) => {
    if (!onChange) return;
    if (!trianglesEqual(next, vertices)) onChange(next);
  };

  const handlePointerDown = (key: VertexKey) => (event: ReactPointerEvent<SVGGElement>) => {
    if (!onChange) return;
    event.preventDefault();
    event.stopPropagation();
    dragKeyRef.current = key;
    setActiveKey(key);
    try {
      svgRef.current?.setPointerCapture(event.pointerId);
    } catch {
      /* pointer capture is optional */
    }
    event.currentTarget.focus({ preventScroll: true });
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const key = dragKeyRef.current;
    if (!key || !onChange) return;
    const local = toSvgPoint(event.clientX, event.clientY);
    if (!local) return;
    applyMove(key, moveLabVertex(vertices, key, svgToLab(local)));
  };

  const endDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!dragKeyRef.current) return;
    dragKeyRef.current = null;
    setActiveKey(null);
    try {
      if (svgRef.current?.hasPointerCapture(event.pointerId)) {
        svgRef.current.releasePointerCapture(event.pointerId);
      }
    } catch {
      /* ignore */
    }
  };

  const handleKeyDown = (key: VertexKey) => (event: KeyboardEvent<SVGGElement>) => {
    if (!onChange) return;
    const step = event.shiftKey ? 0.5 : 0.25;
    let dx = 0;
    let dy = 0;
    if (event.key === "ArrowLeft") dx = -step;
    else if (event.key === "ArrowRight") dx = step;
    else if (event.key === "ArrowUp") dy = step;
    else if (event.key === "ArrowDown") dy = -step;
    else return;
    event.preventDefault();
    const current = vertices[key];
    applyMove(key, moveLabVertex(vertices, key, { x: current.x + dx, y: current.y + dy }));
  };

  // Side labels use grid units so they match the readout beside the board.
  const sides: { id: "a" | "b" | "c"; from: VertexKey; to: VertexKey; value: number }[] = [
    { id: "a", from: "B", to: "C", value: labMetrics.sides.a },
    { id: "b", from: "C", to: "A", value: labMetrics.sides.b },
    { id: "c", from: "A", to: "B", value: labMetrics.sides.c },
  ];

  const inView = (p: Pt, margin = 14) =>
    p.x >= -margin && p.x <= LAB_VIEW.width + margin && p.y >= -margin && p.y <= LAB_VIEW.height + margin;

  const boardCenterOrder: ConstructionKey[] = ["median", "altitude", "angle-bisector", "perp-bisector"];

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${LAB_VIEW.width} ${LAB_VIEW.height}`}
      className={`tri-board${className ? ` ${className}` : ""}`}
      role={onChange ? "group" : "img"}
      aria-roledescription={onChange ? "interactive triangle board" : undefined}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={6} />
        </clipPath>
      </defs>

      {/* Grid */}
      <g aria-hidden="true">
        <rect
          x={BOARD.x}
          y={BOARD.y}
          width={BOARD.w}
          height={BOARD.h}
          rx={6}
          fill={COLORS.boardFill}
          stroke={COLORS.gridBorder}
          strokeWidth={1.2}
        />
        {Array.from({ length: LAB_GRID.width - 1 }, (_, i) => {
          const x = BOARD.x + (i + 1) * LAB_GRID.scale;
          return <line key={`gx-${i}`} x1={x} y1={BOARD.y} x2={x} y2={BOARD.y + BOARD.h} stroke={COLORS.grid} strokeWidth={1} />;
        })}
        {Array.from({ length: LAB_GRID.height - 1 }, (_, i) => {
          const y = BOARD.y + (i + 1) * LAB_GRID.scale;
          return <line key={`gy-${i}`} x1={BOARD.x} y1={y} x2={BOARD.x + BOARD.w} y2={y} stroke={COLORS.grid} strokeWidth={1} />;
        })}
      </g>

      {/* Special-line constructions (clipped to the board) */}
      {metrics.valid && anyConstruction && (
        <g clipPath={`url(#${clipId})`}>
          {activeConstructions["perp-bisector"] && O && rCircum < 2400 && (
            <circle
              cx={O.x}
              cy={O.y}
              r={rCircum}
              fill="none"
              stroke={COLORS.green}
              strokeWidth={1.5}
              strokeDasharray="6 6"
              opacity={0.5}
            />
          )}

          {activeConstructions.median &&
            VERTEX_KEYS.map((key) => {
              const [k1, k2] = OPPOSITE[key].keys;
              const mid = midpoint(px[k1], px[k2]);
              return (
                <g key={`median-${key}`}>
                  <line x1={px[key].x} y1={px[key].y} x2={mid.x} y2={mid.y} stroke={COLORS.blue} strokeWidth={2.2} strokeLinecap="round" />
                  <circle cx={mid.x} cy={mid.y} r={3.6} fill={COLORS.blue} stroke={COLORS.halo} strokeWidth={1.6} />
                </g>
              );
            })}

          {activeConstructions.altitude &&
            VERTEX_KEYS.map((key) => {
              const [k1, k2] = OPPOSITE[key].keys;
              const Y = px[k1];
              const Z = px[k2];
              const foot = footOfPerpendicular(px[key], Y, Z);
              const dx = Z.x - Y.x;
              const dy = Z.y - Y.y;
              const lenSq = dx * dx + dy * dy;
              const t = lenSq > 1e-9 ? ((foot.x - Y.x) * dx + (foot.y - Y.y) * dy) / lenSq : 0.5;
              const outside = t < 0 || t > 1;
              const nearest = t < 0 ? Y : Z;
              return (
                <g key={`alt-${key}`}>
                  {outside && (
                    <line
                      x1={nearest.x}
                      y1={nearest.y}
                      x2={foot.x}
                      y2={foot.y}
                      stroke={COLORS.amber}
                      strokeWidth={1.7}
                      strokeDasharray="6 5"
                      strokeLinecap="round"
                      opacity={0.8}
                    />
                  )}
                  <line x1={px[key].x} y1={px[key].y} x2={foot.x} y2={foot.y} stroke={COLORS.amber} strokeWidth={2.2} strokeLinecap="round" />
                  <RightAngleMark foot={foot} toward={t < 0.5 ? Y : Z} from={px[key]} color={COLORS.amber} />
                  <circle cx={foot.x} cy={foot.y} r={3.4} fill={COLORS.amber} stroke={COLORS.halo} strokeWidth={1.6} />
                </g>
              );
            })}

          {activeConstructions["angle-bisector"] &&
            VERTEX_KEYS.map((key) => {
              const foot = angleBisectorFoot(svgTri, key);
              return (
                <g key={`bis-${key}`}>
                  <line x1={px[key].x} y1={px[key].y} x2={foot.x} y2={foot.y} stroke={COLORS.purple} strokeWidth={2.2} strokeLinecap="round" />
                  <circle cx={foot.x} cy={foot.y} r={3.4} fill={COLORS.purple} stroke={COLORS.halo} strokeWidth={1.6} />
                </g>
              );
            })}

          {activeConstructions["perp-bisector"] &&
            sides.map((side) => {
              const p1 = px[side.from];
              const p2 = px[side.to];
              const mid = midpoint(p1, p2);
              const u = unitVector(p1, p2);
              const dir = { x: -u.y, y: u.x };
              const reach = 900;
              return (
                <g key={`pb-${side.id}`}>
                  <line
                    x1={mid.x - dir.x * reach}
                    y1={mid.y - dir.y * reach}
                    x2={mid.x + dir.x * reach}
                    y2={mid.y + dir.y * reach}
                    stroke={COLORS.green}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                  <circle cx={mid.x} cy={mid.y} r={3.6} fill={COLORS.green} stroke={COLORS.halo} strokeWidth={1.6} />
                </g>
              );
            })}
        </g>
      )}

      {/* Triangle */}
      <path
        d={`M ${px.A.x} ${px.A.y} L ${px.B.x} ${px.B.y} L ${px.C.x} ${px.C.y} Z`}
        fill={metrics.valid ? "rgba(95, 168, 255, 0.1)" : "none"}
        stroke={COLORS.edge}
        strokeWidth={2.7}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {!metrics.valid && (
        <HaloText
          x={LAB_VIEW.width / 2}
          y={BOARD.y + 30}
          text="Not a triangle: A, B, and C lie on one straight line"
          color={COLORS.exterior}
          size={14}
        />
      )}

      {/* Exterior angles */}
      {metrics.valid &&
        showExterior &&
        VERTEX_KEYS.map((key) => {
          const v = px[key];
          const [prev, next] = NEIGHBORS[key];
          const before = px[prev];
          const after = px[next];
          const extLen = clamp(distance(v, before) * 0.38, 28, 64);
          const extPoint = pointAlong(before, v, distance(before, v) + extLen);
          const arc = arcInfo(v, extPoint, after, 24, 16);
          return (
            <g key={`ext-${key}`}>
              <line
                x1={v.x}
                y1={v.y}
                x2={extPoint.x}
                y2={extPoint.y}
                stroke={COLORS.exterior}
                strokeWidth={2}
                strokeDasharray="5 5"
                strokeLinecap="round"
                opacity={0.8}
              />
              <path d={arc.d} fill="none" stroke={COLORS.exterior} strokeWidth={2.3} strokeLinecap="round" />
              {metrics.exterior[key] > 8 && (
                <HaloText
                  x={arc.label.x}
                  y={arc.label.y + 4}
                  text={formatAngle(displayExterior[key], 1)}
                  color={COLORS.exterior}
                  size={11.5}
                  weight={650}
                />
              )}
            </g>
          );
        })}

      {/* Interior angle arcs */}
      {metrics.valid &&
        showAngles &&
        VERTEX_KEYS.map((key) => {
          const v = px[key];
          const [n1, n2] = NEIGHBORS[key];
          const arc = arcInfo(v, px[n1], px[n2], 28, 16);
          return (
            <g key={`angle-${key}`}>
              <path d={arc.d} fill="none" stroke={COLORS.vertex[key]} strokeWidth={2.4} strokeLinecap="round" />
              {metrics.angles[key] > 8 && (
                <HaloText
                  x={arc.label.x}
                  y={arc.label.y + 4}
                  text={formatAngle(displayAngles[key], 1)}
                  color={COLORS.vertex[key]}
                  size={12.5}
                  weight={680}
                />
              )}
            </g>
          );
        })}

      {/* Side labels */}
      {metrics.valid &&
        showSides &&
        sides.map((side) => {
          const p1 = px[side.from];
          const p2 = px[side.to];
          const len = distance(p1, p2);
          if (len < 42) return null;
          const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
          const outward = clampUnit({ x: mid.x - center.x, y: mid.y - center.y }, { x: 0, y: 1 });
          return (
            <HaloText
              key={`side-${side.id}`}
              x={mid.x + outward.x * 20}
              y={mid.y + outward.y * 20 + 4}
              text={formatNumber(side.value, 2)}
              color={COLORS.edge}
              size={12.5}
              weight={650}
            />
          );
        })}

      {/* Center dots and letters for the special lines explorer */}
      {metrics.valid &&
        anyConstruction &&
        boardCenterOrder.map((kind) => {
          if (!activeConstructions[kind]) return null;
          const point = kind === "median" ? G : kind === "altitude" ? Hpt : kind === "perp-bisector" ? O : I;
          if (!point || !inView(point)) return null;
          const color = COLORS.center[kind];
          const letter = kind === "median" ? "G" : kind === "altitude" ? "H" : kind === "perp-bisector" ? "O" : "I";
          const labelPos =
            kind === "median"
              ? { x: point.x - 14, y: point.y + 18, anchor: "end" as const }
              : kind === "altitude"
                ? { x: point.x - 14, y: point.y - 9, anchor: "end" as const }
                : kind === "perp-bisector"
                  ? { x: point.x + 14, y: point.y - 9, anchor: "start" as const }
                  : { x: point.x + 14, y: point.y + 18, anchor: "start" as const };
          return (
            <g key={`center-${kind}`}>
              <CenterDot point={point} color={color} />
              <HaloText x={labelPos.x} y={labelPos.y} text={letter} color={color} size={15} anchor={labelPos.anchor} />
            </g>
          );
        })}

      {/* Vertex labels */}
      {VERTEX_KEYS.map((key) => {
        const p = px[key];
        const outward = clampUnit({ x: p.x - center.x, y: p.y - center.y }, { x: 0, y: -1 });
        return (
          <HaloText
            key={`vlabel-${key}`}
            x={p.x + outward.x * 22}
            y={p.y + outward.y * 22 + 5}
            text={key}
            color={COLORS.vertex[key]}
            size={15}
          />
        );
      })}

      {/* Vertex dots (static) or draggable handles */}
      {onChange
        ? VERTEX_KEYS.map((key) => {
            const p = px[key];
            const color = COLORS.vertex[key];
            const active = activeKey === key;
            return (
              <g
                key={`handle-${key}`}
                className={`tri-handle${active ? " is-active" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={`Vertex ${key} at grid position ${formatNumber(vertices[key].x, 2)}, ${formatNumber(vertices[key].y, 2)}. Drag to move, or use the arrow keys.`}
                onPointerDown={handlePointerDown(key)}
                onKeyDown={handleKeyDown(key)}
              >
                <circle cx={p.x} cy={p.y} r={HANDLE_R} fill="rgba(0,0,0,0)" />
                <circle className="tri-handle-ring" cx={p.x} cy={p.y} r={active ? 15 : 12.5} fill="none" stroke={active ? "#eef3ff" : "transparent"} strokeWidth={2} />
                <circle cx={p.x} cy={p.y} r={9} fill={color} stroke={COLORS.halo} strokeWidth={2.4} />
                <circle cx={p.x} cy={p.y} r={3} fill={COLORS.halo} opacity={0.55} />
              </g>
            );
          })
        : VERTEX_KEYS.map((key) => (
            <circle
              key={`dot-${key}`}
              cx={px[key].x}
              cy={px[key].y}
              r={5.2}
              fill={COLORS.vertex[key]}
              stroke={COLORS.halo}
              strokeWidth={1.8}
            />
          ))}
    </svg>
  );
}
