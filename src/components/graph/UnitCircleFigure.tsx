import type { ReactNode } from "react";
import {
  SPECIAL_ANGLES,
  cosDeg,
  formatUnitNumber,
  normalizeDeg,
  referenceAngleDeg,
  sinDeg,
  toRadians,
  turnsAndRemainder,
  type QuadrantKey,
} from "@/lib/unitCircle";

/**
 * Shared SVG unit-circle figure for Lesson 05.
 * The dark canvas uses fixed high-contrast colours so it stays readable in both themes.
 */

export const UC_CANVAS = {
  axis: "rgba(190, 206, 234, 0.34)",
  axisLabel: "#b8c6e2",
  muted: "#93a6c8",
  circle: "#8fb4ff",
  circleFill: "rgba(126, 166, 255, 0.055)",
  x: "#5fa8ff",
  y: "#ffb547",
  radius: "#3ddc97",
  angle: "#ff8fab",
  ref: "#c9a6ff",
  point: "#ff8fab",
  pointRing: "rgba(255, 143, 171, 0.24)",
  tick: "rgba(190, 206, 234, 0.55)",
  quadrant: "rgba(190, 206, 234, 0.38)",
} as const;

export interface UnitCircleFigureProps {
  /** Angle in degrees. Negative and >360° values are supported. */
  angleDeg: number;
  /** Draw the right triangle from the point to the x-axis. */
  showTriangle?: boolean;
  /** Show decimal coordinates next to the point label. */
  showCoordinates?: boolean;
  /** Show small dots at every special angle. */
  showSpecialTicks?: boolean;
  /** Show faded quadrant numerals inside the circle. */
  showQuadrants?: boolean;
  /** Show the angle arc (default true). */
  showArc?: boolean;
  /** Optional text near the angle arc; null hides it. */
  arcLabel?: string | null;
  /** Label for the terminal point; null hides it. */
  pointLabel?: string | null;
  /** Labels for the triangle legs and radius. Pass null to hide all three. */
  legLabels?: { x?: string | null; y?: string | null; radius?: string | null } | null;
  /** Draw the reference-angle wedge and optional label. */
  showReference?: boolean;
  referenceLabel?: string | null;
  /** Accessible description of the diagram. */
  ariaLabel: string;
  className?: string;
}

interface SvgPt {
  x: number;
  y: number;
}

const VIEW_W = 420;
const VIEW_H = 360;
const CX = 210;
const CY = 180;
const R = 118;

export function unitCircleSvgPoint(cx: number, cy: number, radius: number, angleDeg: number): SvgPt {
  const rad = toRadians(angleDeg);
  return { x: cx + radius * Math.cos(rad), y: cy - radius * Math.sin(rad) };
}

/**
 * SVG arc path along a circle, using maths angles (CCW from east, y up).
 * Positive end-start draws counterclockwise on screen; negative draws clockwise.
 */
export function unitCircleArcPath(
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number,
): string | null {
  const diff = endDeg - startDeg;
  if (Math.abs(diff) < 0.01) return null;
  const start = unitCircleSvgPoint(cx, cy, radius, startDeg);
  const end = unitCircleSvgPoint(cx, cy, radius, endDeg);
  const largeArc = Math.abs(diff) > 180 ? 1 : 0;
  const sweep = diff > 0 ? 0 : 1;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${largeArc} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

/** Reference wedge end points for a normalised angle: [startDeg, endDeg] on the nearer x-axis. */
export function referenceWedgeAngles(angleDeg: number): [number, number] | null {
  const norm = normalizeDeg(angleDeg);
  const ref = referenceAngleDeg(angleDeg);
  if (ref < 1e-6) return null;
  if (norm < 90) return [0, norm];
  if (norm < 180) return [norm, 180];
  if (norm < 270) return [180, norm];
  return [norm, 360];
}

function FigText({
  x,
  y,
  text,
  fill,
  size = 12,
  anchor = "middle",
  weight = 650,
  opacity,
}: {
  x: number;
  y: number;
  text: string;
  fill: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      opacity={opacity}
      className="uc-fig-halo"
    >
      {text}
    </text>
  );
}

function Halo({ children }: { children: ReactNode }) {
  return <g className="uc-fig-halo-group">{children}</g>;
}

export function UnitCircleFigure({
  angleDeg,
  showTriangle = false,
  showCoordinates = false,
  showSpecialTicks = false,
  showQuadrants = false,
  showArc = true,
  arcLabel,
  pointLabel = "P",
  legLabels,
  showReference = false,
  referenceLabel,
  ariaLabel,
  className,
}: UnitCircleFigureProps) {
  const safeAngle = Number.isFinite(angleDeg) ? angleDeg : 0;
  const norm = normalizeDeg(safeAngle);
  const cos = cosDeg(safeAngle);
  const sin = sinDeg(safeAngle);
  const x = Math.abs(cos) < 1e-9 ? 0 : cos;
  const y = Math.abs(sin) < 1e-9 ? 0 : sin;
  const point = { x: CX + x * R, y: CY - y * R };
  const foot = { x: CX + x * R, y: CY };

  const { remainder } = turnsAndRemainder(safeAngle);
  const mainArc = showArc && Math.abs(remainder) > 0.01
    ? unitCircleArcPath(CX, CY, R * 0.3, 0, remainder)
    : null;
  const mainArcMid = remainder / 2;
  const mainArcLabelPos = unitCircleSvgPoint(CX, CY, R * 0.66, mainArcMid);

  const wedge = showReference ? referenceWedgeAngles(safeAngle) : null;
  const wedgeArc = wedge ? unitCircleArcPath(CX, CY, R * 0.5, wedge[0], wedge[1]) : null;
  const wedgeLabelPos = wedge
    ? unitCircleSvgPoint(CX, CY, R * 0.34, (wedge[0] + wedge[1]) / 2)
    : null;

  const labels = legLabels === null
    ? { x: null, y: null, radius: null }
    : {
        x: legLabels?.x === undefined ? "x" : legLabels.x,
        y: legLabels?.y === undefined ? "y" : legLabels.y,
        radius: legLabels?.radius === undefined ? "1" : legLabels.radius,
      };

  const triangleUsable = showTriangle && Math.abs(x) > 0.035 && Math.abs(y) > 0.035;
  const legVisible = showTriangle && Math.abs(x) > 0.025 && Math.abs(y) > 0.025;
  const ux = Math.cos(toRadians(safeAngle));
  const uy = -Math.sin(toRadians(safeAngle));
  const radiusMid = { x: (CX + point.x) / 2, y: (CY + point.y) / 2 };
  const radiusLabelPos = {
    x: radiusMid.x + uy * 13,
    y: radiusMid.y - ux * 13 + 4,
  };

  const showXLegLabel = legVisible && labels.x && R * Math.abs(x) > 34;
  const showYLegLabel = legVisible && labels.y && R * Math.abs(y) > 34;

  // Point label sits just outside the circle, with coordinates on a second line.
  const outside = { x: ux * 14, y: uy * 14 };
  const pointAnchor: "start" | "middle" | "end" = ux > 0.28 ? "start" : ux < -0.28 ? "end" : "middle";
  const pointLabelX = point.x + outside.x;
  const pointLabelY = point.y + outside.y + (uy > 0.4 ? 12 : 4);
  const coordsText = `(${formatUnitNumber(x, 3)}, ${formatUnitNumber(y, 3)})`;

  const uniqueDots = SPECIAL_ANGLES.filter((item) => item.deg < 360);
  const normalizedForSelection = normalizeDeg(safeAngle);

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={`uc-fig${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Axes */}
      <line x1={26} y1={CY} x2={VIEW_W - 24} y2={CY} stroke={UC_CANVAS.axis} strokeWidth={1.4} />
      <path d={`M ${VIEW_W - 24} ${CY} l -8 -4.5 l 0 9 z`} fill={UC_CANVAS.axis} />
      <line x1={CX} y1={VIEW_H - 28} x2={CX} y2={24} stroke={UC_CANVAS.axis} strokeWidth={1.4} />
      <path d={`M ${CX} 24 l -4.5 8 l 9 0 z`} fill={UC_CANVAS.axis} />
      <FigText x={VIEW_W - 20} y={CY - 9} text="x" fill={UC_CANVAS.axisLabel} size={13} weight={700} />
      <FigText x={CX + 13} y={32} text="y" fill={UC_CANVAS.axisLabel} size={13} weight={700} />
      <FigText x={CX - 11} y={CY + 16} text="O" fill={UC_CANVAS.muted} size={10.5} weight={600} />
      <FigText x={CX + R} y={CY + 18} text="1" fill={UC_CANVAS.muted} size={10.5} weight={600} />
      <FigText x={CX - R} y={CY + 18} text="-1" fill={UC_CANVAS.muted} size={10.5} weight={600} />
      <FigText x={CX - 16} y={CY - R + 4} text="1" fill={UC_CANVAS.muted} size={10.5} weight={600} />
      <FigText x={CX - 18} y={CY + R + 5} text="-1" fill={UC_CANVAS.muted} size={10.5} weight={600} />

      {/* Unit circle */}
      <circle cx={CX} cy={CY} r={R} fill={UC_CANVAS.circleFill} stroke={UC_CANVAS.circle} strokeWidth={2} />

      {showSpecialTicks && (
        <g aria-hidden="true">
          {uniqueDots.map((item) => {
            const dot = unitCircleSvgPoint(CX, CY, R, item.deg);
            const isSelected = Math.abs(normalizedForSelection - item.deg) < 1e-6;
            return (
              <circle
                key={item.id}
                cx={dot.x}
                cy={dot.y}
                r={isSelected ? 4.6 : 3}
                fill={isSelected ? UC_CANVAS.angle : UC_CANVAS.tick}
                opacity={isSelected ? 1 : 0.8}
              />
            );
          })}
        </g>
      )}

      {showQuadrants && (
        <g aria-hidden="true">
          <FigText x={CX + R * 0.63} y={CY - R * 0.57 + 4} text="I" fill={UC_CANVAS.quadrant} size={13} />
          <FigText x={CX - R * 0.63} y={CY - R * 0.57 + 4} text="II" fill={UC_CANVAS.quadrant} size={13} />
          <FigText x={CX - R * 0.63} y={CY + R * 0.63 + 4} text="III" fill={UC_CANVAS.quadrant} size={13} />
          <FigText x={CX + R * 0.63} y={CY + R * 0.63 + 4} text="IV" fill={UC_CANVAS.quadrant} size={13} />
        </g>
      )}

      {/* Right triangle */}
      {legVisible && (
        <g aria-hidden="true">
          {Math.abs(x) > 0.025 && (
            <line x1={CX} y1={CY} x2={foot.x} y2={CY} stroke={UC_CANVAS.x} strokeWidth={3.2} strokeLinecap="round" />
          )}
          {Math.abs(y) > 0.025 && (
            <line x1={foot.x} y1={CY} x2={point.x} y2={point.y} stroke={UC_CANVAS.y} strokeWidth={3.2} strokeLinecap="round" />
          )}
          {triangleUsable && (
            <path
              d={(() => {
                const dx = x > 0 ? -1 : 1;
                const dy = y > 0 ? -1 : 1;
                const size = 10;
                const p1 = { x: foot.x + dx * size, y: foot.y };
                const p2 = { x: foot.x + dx * size, y: foot.y + dy * size };
                const p3 = { x: foot.x, y: foot.y + dy * size };
                return `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y}`;
              })()}
              fill="none"
              stroke={UC_CANVAS.axisLabel}
              strokeWidth={1.3}
              opacity={0.75}
            />
          )}
        </g>
      )}

      {/* Radius / hypotenuse */}
      <line x1={CX} y1={CY} x2={point.x} y2={point.y} stroke={UC_CANVAS.radius} strokeWidth={3.2} strokeLinecap="round" />

      {/* Angle arc */}
      {mainArc && (
        <path d={mainArc} fill="none" stroke={UC_CANVAS.angle} strokeWidth={2.8} strokeLinecap="round" />
      )}
      {(arcLabel === undefined ? null : arcLabel) && mainArc && (
        <FigText
          x={mainArcLabelPos.x}
          y={mainArcLabelPos.y + 4}
          text={arcLabel ?? ""}
          fill={UC_CANVAS.angle}
          size={12.5}
          weight={750}
        />
      )}

      {/* Reference wedge */}
      {wedgeArc && (
        <g aria-hidden="true">
          <path d={wedgeArc} fill="none" stroke={UC_CANVAS.ref} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="4 4" />
          {wedgeLabelPos && referenceLabel !== null && (
            <FigText
              x={wedgeLabelPos.x}
              y={wedgeLabelPos.y + 4}
              text={referenceLabel ?? ""}
              fill={UC_CANVAS.ref}
              size={11.5}
              weight={750}
            />
          )}
        </g>
      )}

      {/* Leg labels */}
      <Halo>
        {showXLegLabel && (
          <FigText
            x={CX + (x * R) / 2}
            y={CY + (y > 0 ? -11 : 17)}
            text={labels.x ?? ""}
            fill={UC_CANVAS.x}
            size={12.5}
            weight={750}
          />
        )}
        {showYLegLabel && (
          <FigText
            x={foot.x + (x > 0 ? -15 : 15)}
            y={CY - (y * R) / 2 + 4}
            text={labels.y ?? ""}
            fill={UC_CANVAS.y}
            size={12.5}
            weight={750}
          />
        )}
        {legVisible && labels.radius && (
          <FigText
            x={radiusLabelPos.x}
            y={radiusLabelPos.y}
            text={labels.radius}
            fill={UC_CANVAS.radius}
            size={12.5}
            weight={750}
          />
        )}
      </Halo>

      {/* Right-angle marker and terminal point */}
      <circle cx={point.x} cy={point.y} r={11} fill={UC_CANVAS.pointRing} />
      <circle cx={point.x} cy={point.y} r={5.6} fill={UC_CANVAS.point} stroke="#0b1322" strokeWidth={2} />

      {pointLabel !== null && (
        <Halo>
          <FigText
            x={pointLabelX}
            y={pointLabelY}
            text={pointLabel}
            fill={UC_CANVAS.point}
            size={13.5}
            weight={800}
            anchor={pointAnchor}
          />
          {showCoordinates && (
            <FigText
              x={pointLabelX}
              y={pointLabelY + 15}
              text={coordsText}
              fill="#eef3ff"
              size={11}
              weight={600}
              anchor={pointAnchor}
            />
          )}
        </Halo>
      )}
    </svg>
  );
}

export type { QuadrantKey };
