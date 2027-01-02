/** Shared SVG helpers and colours for Lesson 10 circle diagrams (always drawn on a dark canvas). */

export interface SvgPoint {
  x: number;
  y: number;
}

export const C = {
  edge: "#e8efff",
  soft: "#b8c6e2",
  muted: "#8ea2c4",
  halo: "#0b1322",
  grid: "rgba(255, 255, 255, 0.09)",
  axis: "rgba(255, 255, 255, 0.32)",
  blue: "#5fa8ff",
  blueSoft: "rgba(95, 168, 255, 0.2)",
  amber: "#ffb547",
  amberSoft: "rgba(255, 181, 71, 0.2)",
  green: "#3ddc97",
  greenSoft: "rgba(61, 220, 151, 0.18)",
  purple: "#c08bff",
  purpleSoft: "rgba(192, 139, 255, 0.2)",
  pink: "#ff8fab",
  pinkSoft: "rgba(255, 143, 171, 0.2)",
  red: "#ff7d7d",
  redSoft: "rgba(255, 125, 125, 0.18)",
  canvas: "#0b1322",
} as const;

/** A point on a circle in SVG coordinates (y down) at a maths angle measured counterclockwise from east. */
export function polarSvg(center: SvgPoint, radius: number, angleDeg: number): SvgPoint {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: center.x + radius * Math.cos(rad), y: center.y - radius * Math.sin(rad) };
}

/** Arc centred on `center`, from startDeg to endDeg measured counterclockwise in maths angles. */
export function arcPath(center: SvgPoint, radius: number, startDeg: number, endDeg: number): string {
  const span = endDeg - startDeg;
  if (Math.abs(span) < 1e-6) return "";
  const start = polarSvg(center, radius, startDeg);
  const end = polarSvg(center, radius, endDeg);
  const large = Math.abs(span) > 180 ? 1 : 0;
  const sweep = span > 0 ? 0 : 1;
  if (Math.abs(span) >= 359.999) {
    // Two half arcs make a full circle without a zero-length arc.
    const opposite = polarSvg(center, radius, startDeg + 180);
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 0 ${opposite.x.toFixed(2)} ${opposite.y.toFixed(2)} A ${radius} ${radius} 0 0 0 ${start.x.toFixed(2)} ${start.y.toFixed(2)}`;
  }
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${large} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

/** A filled sector from centre, starting at startDeg and ending at endDeg (counterclockwise). */
export function sectorPath(
  center: SvgPoint,
  radius: number,
  startDeg: number,
  endDeg: number,
): string {
  const span = endDeg - startDeg;
  if (Math.abs(span) < 1e-6) return "";
  if (Math.abs(span) >= 359.999) {
    const start = polarSvg(center, radius, startDeg);
    const opposite = polarSvg(center, radius, startDeg + 180);
    return `M ${center.x} ${center.y} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 1 0 ${opposite.x.toFixed(2)} ${opposite.y.toFixed(2)} A ${radius} ${radius} 0 1 0 ${start.x.toFixed(2)} ${start.y.toFixed(2)} Z`;
  }
  const start = polarSvg(center, radius, startDeg);
  const end = polarSvg(center, radius, endDeg);
  const large = Math.abs(span) > 180 ? 1 : 0;
  const sweep = span > 0 ? 0 : 1;
  return `M ${center.x} ${center.y} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${large} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

/** The smaller angle arc at a vertex between the rays vertex→p1 and vertex→p2. */
export function cornerArcPath(
  vertex: SvgPoint,
  p1: SvgPoint,
  p2: SvgPoint,
  radius: number,
): { d: string; mid: SvgPoint; angleDeg: number } {
  const a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
  const a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
  let delta = a2 - a1;
  while (delta <= -Math.PI) delta += 2 * Math.PI;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  const sweep = delta > 0 ? 1 : 0;
  const start = { x: vertex.x + radius * Math.cos(a1), y: vertex.y + radius * Math.sin(a1) };
  const end = { x: vertex.x + radius * Math.cos(a2), y: vertex.y + radius * Math.sin(a2) };
  const d = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  const midAngle = a1 + delta / 2;
  const mid = {
    x: vertex.x + (radius + 16) * Math.cos(midAngle),
    y: vertex.y + (radius + 16) * Math.sin(midAngle),
  };
  return { d, mid, angleDeg: Math.abs((delta * 180) / Math.PI) };
}

/** A small right-angle square marker at a vertex. */
export function rightAnglePath(
  vertex: SvgPoint,
  towardA: SvgPoint,
  towardB: SvgPoint,
  size = 11,
): string {
  const unit = (to: SvgPoint) => {
    const len = Math.hypot(to.x - vertex.x, to.y - vertex.y) || 1;
    return { x: (to.x - vertex.x) / len, y: (to.y - vertex.y) / len };
  };
  const u = unit(towardA);
  const v = unit(towardB);
  const p1 = { x: vertex.x + u.x * size, y: vertex.y + u.y * size };
  const p2 = { x: vertex.x + u.x * size + v.x * size, y: vertex.y + u.y * size + v.y * size };
  const p3 = { x: vertex.x + v.x * size, y: vertex.y + v.y * size };
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`;
}

/** Converts a maths point relative to a screen centre into SVG coordinates. */
export function mathToSvg(center: SvgPoint, point: SvgPoint, scale: number): SvgPoint {
  return { x: center.x + point.x * scale, y: center.y - point.y * scale };
}

/** Rounds and formats an SVG coordinate pair. */
export function pts(...points: SvgPoint[]): string {
  return points.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
}
