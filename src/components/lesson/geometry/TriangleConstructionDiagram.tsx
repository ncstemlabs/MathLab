"use client";

import { useId } from "react";
import {
  angleBisectorFoot,
  centroid,
  circumcenter,
  circumradius,
  footOfPerpendicular,
  incenter,
  inradius,
  midpoint,
  orthocenter,
  unitVector,
  type Pt,
  type Triangle,
} from "@/lib/geometry";

export type ConstructionKind = "median" | "altitude" | "perp-bisector" | "angle-bisector" | "centers";

const W = 600;
const H = 460;

const TRI: Triangle = {
  A: { x: 150, y: 310 },
  B: { x: 450, y: 310 },
  C: { x: 320, y: 120 },
};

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

const VERTEX_COLORS: Record<"A" | "B" | "C", string> = {
  A: COLORS.blue,
  B: COLORS.amber,
  C: COLORS.green,
};

const ARIA: Record<ConstructionKind, string> = {
  median:
    "Triangle A B C with all three medians drawn from each vertex to the midpoint of the opposite side. The medians meet at the centroid G.",
  altitude:
    "Triangle A B C with all three altitudes drawn from each vertex perpendicular to the opposite side. The altitudes meet at the orthocenter H.",
  "perp-bisector":
    "Triangle A B C with the perpendicular bisectors of all three sides drawn. They meet at the circumcenter O, and the circumcircle passes through A, B, and C.",
  "angle-bisector":
    "Triangle A B C with all three angle bisectors drawn. They meet at the incenter I, and the incircle touches all three sides.",
  centers:
    "Triangle A B C showing the four centers together: centroid G, orthocenter H, circumcenter O, and incenter I. They are four different points in this scalene triangle.",
};

function HaloText({
  x,
  y,
  text,
  color,
  size = 13,
  anchor = "start",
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

function CenterDot({ point, color }: { point: Pt; color: string }) {
  return (
    <g>
      <circle cx={point.x} cy={point.y} r={8} fill={color} stroke={COLORS.halo} strokeWidth={2.6} />
      <circle cx={point.x} cy={point.y} r={3} fill={COLORS.halo} opacity={0.55} />
    </g>
  );
}

function RightAngleMark({ foot, toward, from }: { foot: Pt; toward: Pt; from: Pt }) {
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
      stroke={COLORS.amber}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Dark-canvas diagram of one triangle construction or all four centers together. */
export function TriangleConstructionDiagram({
  kind,
  className,
}: {
  kind: ConstructionKind;
  className?: string;
}) {
  const rawId = useId();
  const clipId = `geo-clip-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  const tri = TRI;
  const G = centroid(tri);
  const O = circumcenter(tri);
  const Hpt = orthocenter(tri);
  const I = incenter(tri);
  const rIn = inradius(tri);
  const rOut = circumradius(tri);

  const midBC = midpoint(tri.B, tri.C);
  const midCA = midpoint(tri.C, tri.A);
  const midAB = midpoint(tri.A, tri.B);

  const feet = {
    A: footOfPerpendicular(tri.A, tri.B, tri.C),
    B: footOfPerpendicular(tri.B, tri.C, tri.A),
    C: footOfPerpendicular(tri.C, tri.A, tri.B),
  };

  const bisectors = {
    A: angleBisectorFoot(tri, "A"),
    B: angleBisectorFoot(tri, "B"),
    C: angleBisectorFoot(tri, "C"),
  };

  const perpendicularBisectors = [
    { Y: tri.B, Z: tri.C },
    { Y: tri.C, Z: tri.A },
    { Y: tri.A, Z: tri.B },
  ].map(({ Y, Z }) => {
    const mid = midpoint(Y, Z);
    const u = unitVector(Y, Z);
    const dir = { x: -u.y, y: u.x };
    return {
      mid,
      p1: { x: mid.x - dir.x * 420, y: mid.y - dir.y * 420 },
      p2: { x: mid.x + dir.x * 420, y: mid.y + dir.y * 420 },
    };
  });

  const dashes = "7 6";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`construct-svg${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={ARIA[kind]}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={0} y={0} width={W} height={H} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Circles for circumcircle / incircle */}
        {(kind === "perp-bisector" || kind === "centers") && O && (
          <circle
            cx={O.x}
            cy={O.y}
            r={rOut}
            fill={kind === "centers" ? "none" : "rgba(61, 220, 151, 0.06)"}
            stroke={COLORS.green}
            strokeWidth={kind === "centers" ? 1.4 : 1.9}
            strokeDasharray={kind === "centers" ? "6 6" : undefined}
            opacity={kind === "centers" ? 0.6 : 1}
          />
        )}
        {(kind === "angle-bisector" || kind === "centers") && (
          <circle
            cx={I.x}
            cy={I.y}
            r={rIn}
            fill={kind === "centers" ? "none" : "rgba(192, 139, 255, 0.08)"}
            stroke={COLORS.purple}
            strokeWidth={kind === "centers" ? 1.4 : 1.9}
            strokeDasharray={kind === "centers" ? "4 5" : undefined}
            opacity={kind === "centers" ? 0.6 : 1}
          />
        )}

        {/* Medians */}
        {kind === "median" && (
          <>
            {[
              { from: tri.A, to: midBC },
              { from: tri.B, to: midCA },
              { from: tri.C, to: midAB },
            ].map((segment, index) => (
              <line
                key={`median-${index}`}
                x1={segment.from.x}
                y1={segment.from.y}
                x2={segment.to.x}
                y2={segment.to.y}
                stroke={COLORS.blue}
                strokeWidth={2.3}
                strokeLinecap="round"
              />
            ))}
            {[midBC, midCA, midAB].map((point, index) => (
              <circle key={`mid-${index}`} cx={point.x} cy={point.y} r={4} fill={COLORS.blue} stroke={COLORS.halo} strokeWidth={1.8} />
            ))}
          </>
        )}

        {/* Altitudes */}
        {kind === "altitude" && (
          <>
            {([
              { key: "A" as const, from: tri.A, foot: feet.A, Y: tri.B, Z: tri.C },
              { key: "B" as const, from: tri.B, foot: feet.B, Y: tri.C, Z: tri.A },
              { key: "C" as const, from: tri.C, foot: feet.C, Y: tri.A, Z: tri.B },
            ]).map((item) => {
              const dx = item.Z.x - item.Y.x;
              const dy = item.Z.y - item.Y.y;
              const lenSq = dx * dx + dy * dy;
              const t = ((item.foot.x - item.Y.x) * dx + (item.foot.y - item.Y.y) * dy) / lenSq;
              const outside = t < 0 || t > 1;
              const nearest = t < 0 ? item.Y : item.Z;
              return (
                <g key={`alt-${item.key}`}>
                  {outside && (
                    <line
                      x1={nearest.x}
                      y1={nearest.y}
                      x2={item.foot.x}
                      y2={item.foot.y}
                      stroke={COLORS.amber}
                      strokeWidth={1.8}
                      strokeDasharray={dashes}
                      strokeLinecap="round"
                      opacity={0.8}
                    />
                  )}
                  <line
                    x1={item.from.x}
                    y1={item.from.y}
                    x2={item.foot.x}
                    y2={item.foot.y}
                    stroke={COLORS.amber}
                    strokeWidth={2.3}
                    strokeLinecap="round"
                  />
                  <RightAngleMark foot={item.foot} toward={t < 0.5 ? item.Y : item.Z} from={item.from} />
                  <circle cx={item.foot.x} cy={item.foot.y} r={4} fill={COLORS.amber} stroke={COLORS.halo} strokeWidth={1.8} />
                </g>
              );
            })}
          </>
        )}

        {/* Perpendicular bisectors */}
        {kind === "perp-bisector" && (
          <>
            {perpendicularBisectors.map((line, index) => (
              <g key={`pb-${index}`}>
                <line x1={line.p1.x} y1={line.p1.y} x2={line.p2.x} y2={line.p2.y} stroke={COLORS.green} strokeWidth={2.2} strokeLinecap="round" />
                <circle cx={line.mid.x} cy={line.mid.y} r={4} fill={COLORS.green} stroke={COLORS.halo} strokeWidth={1.8} />
              </g>
            ))}
          </>
        )}

        {/* Angle bisectors */}
        {kind === "angle-bisector" && (
          <>
            {([
              { from: tri.A, to: bisectors.A },
              { from: tri.B, to: bisectors.B },
              { from: tri.C, to: bisectors.C },
            ]).map((segment, index) => (
              <g key={`ab-${index}`}>
                <line x1={segment.from.x} y1={segment.from.y} x2={segment.to.x} y2={segment.to.y} stroke={COLORS.purple} strokeWidth={2.3} strokeLinecap="round" />
                <circle cx={segment.to.x} cy={segment.to.y} r={3.8} fill={COLORS.purple} stroke={COLORS.halo} strokeWidth={1.8} />
              </g>
            ))}
          </>
        )}
      </g>

      {/* Triangle edges */}
      <path
        d={`M ${tri.A.x} ${tri.A.y} L ${tri.B.x} ${tri.B.y} L ${tri.C.x} ${tri.C.y} Z`}
        fill="rgba(215, 227, 255, 0.05)"
        stroke={COLORS.edge}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />

      {/* Vertex dots and labels */}
      {(["A", "B", "C"] as const).map((key) => {
        const p = tri[key];
        return (
          <g key={`vertex-${key}`}>
            <circle cx={p.x} cy={p.y} r={5} fill={VERTEX_COLORS[key]} stroke={COLORS.halo} strokeWidth={1.8} />
          </g>
        );
      })}
      <HaloText x={tri.A.x - 14} y={tri.A.y + 24} text="A" color={VERTEX_COLORS.A} size={15} anchor="end" />
      <HaloText x={tri.B.x + 14} y={tri.B.y + 24} text="B" color={VERTEX_COLORS.B} size={15} anchor="start" />
      <HaloText x={tri.C.x} y={tri.C.y - 16} text="C" color={VERTEX_COLORS.C} size={15} anchor="middle" />

      {/* Centers */}
      {kind === "median" && (
        <>
          <CenterDot point={G} color={COLORS.blue} />
          <HaloText x={G.x + 14} y={G.y - 8} text="Centroid G" color={COLORS.blue} size={13} />
        </>
      )}
      {kind === "altitude" && Hpt && (
        <>
          <CenterDot point={Hpt} color={COLORS.amber} />
          <HaloText x={Hpt.x + 14} y={Hpt.y - 8} text="Orthocenter H" color={COLORS.amber} size={13} />
        </>
      )}
      {kind === "perp-bisector" && O && (
        <>
          <CenterDot point={O} color={COLORS.green} />
          <HaloText x={O.x + 14} y={O.y - 6} text="Circumcenter O" color={COLORS.green} size={13} />
        </>
      )}
      {kind === "angle-bisector" && (
        <>
          <CenterDot point={I} color={COLORS.purple} />
          <HaloText x={I.x + 14} y={I.y - 8} text="Incenter I" color={COLORS.purple} size={13} />
        </>
      )}
      {kind === "centers" && (
        <>
          <CenterDot point={G} color={COLORS.blue} />
          <CenterDot point={Hpt ?? G} color={COLORS.amber} />
          <CenterDot point={O ?? G} color={COLORS.green} />
          <CenterDot point={I} color={COLORS.purple} />
          <HaloText x={G.x - 17} y={G.y + 17} text="G" color={COLORS.blue} size={14} anchor="end" />
          <HaloText x={(Hpt ?? G).x + 14} y={(Hpt ?? G).y - 4} text="H" color={COLORS.amber} size={14} />
          <HaloText x={(O ?? G).x - 16} y={(O ?? G).y + 18} text="O" color={COLORS.green} size={14} anchor="end" />
          <HaloText x={I.x + 15} y={I.y + 6} text="I" color={COLORS.purple} size={14} />
        </>
      )}
    </svg>
  );
}
