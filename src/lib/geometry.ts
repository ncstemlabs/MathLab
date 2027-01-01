/**
 * Geometry helpers for Lesson 03: Angles & Triangles.
 *
 * All functions are pure. Coordinates use a standard maths frame (x right, y up)
 * unless a function name says "svg". Triangle vertex names follow the usual
 * convention: side a is opposite vertex A, b is opposite B, and c is opposite C.
 */

export interface Pt {
  x: number;
  y: number;
}

export type VertexKey = "A" | "B" | "C";

export interface Triangle {
  A: Pt;
  B: Pt;
  C: Pt;
}

export const VERTEX_KEYS: VertexKey[] = ["A", "B", "C"];

export const degToRad = (deg: number): number => (deg * Math.PI) / 180;
export const radToDeg = (rad: number): number => (rad * 180) / Math.PI;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function distance(p: Pt, q: Pt): number {
  return Math.hypot(q.x - p.x, q.y - p.y);
}

/** Formats a number with a set number of decimals, dropping needless trailing zeros. */
export function formatNumber(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  const rounded = Number(value.toFixed(digits));
  if (Object.is(rounded, -0)) return "0";
  return String(rounded);
}

export function formatAngle(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "—";
  return `${formatNumber(value, digits)}°`;
}

/* --------------------------------------------------------------------------
   Angle classification
   -------------------------------------------------------------------------- */

export type AngleKind = "zero" | "acute" | "right" | "obtuse" | "straight" | "reflex" | "full";

export interface AngleTypeInfo {
  id: Exclude<AngleKind, "zero">;
  name: string;
  range: string;
  rangeTex: string;
  description: string;
  sample: number;
}

export const ANGLE_TYPES: AngleTypeInfo[] = [
  {
    id: "acute",
    name: "Acute",
    range: "0° < θ < 90°",
    rangeTex: "0^\\circ < \\theta < 90^\\circ",
    description: "Less than a quarter turn.",
    sample: 55,
  },
  {
    id: "right",
    name: "Right",
    range: "θ = 90°",
    rangeTex: "\\theta = 90^\\circ",
    description: "Exactly a quarter turn, like the corner of this page.",
    sample: 90,
  },
  {
    id: "obtuse",
    name: "Obtuse",
    range: "90° < θ < 180°",
    rangeTex: "90^\\circ < \\theta < 180^\\circ",
    description: "More than a quarter turn but less than a half turn.",
    sample: 130,
  },
  {
    id: "straight",
    name: "Straight",
    range: "θ = 180°",
    rangeTex: "\\theta = 180^\\circ",
    description: "Exactly a half turn: a straight line.",
    sample: 180,
  },
  {
    id: "reflex",
    name: "Reflex",
    range: "180° < θ < 360°",
    rangeTex: "180^\\circ < \\theta < 360^\\circ",
    description: "More than a half turn but less than a full turn.",
    sample: 250,
  },
  {
    id: "full",
    name: "Full rotation",
    range: "θ = 360°",
    rangeTex: "\\theta = 360^\\circ",
    description: "One complete turn, back to the starting ray.",
    sample: 360,
  },
];

const ANGLE_EPS = 1e-6;

/** Classifies an angle measured in degrees from 0° up to 360°. */
export function classifyAngle(deg: number): AngleKind {
  if (deg <= ANGLE_EPS) return "zero";
  if (deg < 90 - ANGLE_EPS) return "acute";
  if (Math.abs(deg - 90) <= ANGLE_EPS) return "right";
  if (deg < 180 - ANGLE_EPS) return "obtuse";
  if (Math.abs(deg - 180) <= ANGLE_EPS) return "straight";
  if (deg < 360 - ANGLE_EPS) return "reflex";
  return "full";
}

export function angleKindLabel(kind: AngleKind): string {
  if (kind === "zero") return "Zero angle";
  const info = ANGLE_TYPES.find((type) => type.id === kind);
  return info ? info.name : kind;
}

export function angleKindDescription(deg: number): string {
  const kind = classifyAngle(deg);
  if (kind === "zero") return "At 0°, the two rays point in the same direction and the opening has closed.";
  const info = ANGLE_TYPES.find((type) => type.id === kind);
  return info ? info.description : "";
}

/* --------------------------------------------------------------------------
   Angles at a point and inside a triangle
   -------------------------------------------------------------------------- */

/** Returns the smaller angle ∠p1-vertex-p2 in degrees, in [0, 180]. */
export function angleBetween(vertex: Pt, p1: Pt, p2: Pt): number {
  const u = { x: p1.x - vertex.x, y: p1.y - vertex.y };
  const v = { x: p2.x - vertex.x, y: p2.y - vertex.y };
  const cross = Math.abs(u.x * v.y - u.y * v.x);
  const dot = u.x * v.x + u.y * v.y;
  return radToDeg(Math.atan2(cross, dot));
}

/** Interior angle at one vertex of a triangle, in degrees. */
export function angleAtVertex(tri: Triangle, key: VertexKey): number {
  if (key === "A") return angleBetween(tri.A, tri.B, tri.C);
  if (key === "B") return angleBetween(tri.B, tri.A, tri.C);
  return angleBetween(tri.C, tri.A, tri.B);
}

export type SideClass = "equilateral" | "isosceles" | "scalene";
export type AngleClass = "acute" | "right" | "obtuse" | "degenerate";

export interface TriangleMetrics {
  sides: { a: number; b: number; c: number };
  angles: Record<VertexKey, number>;
  exterior: Record<VertexKey, number>;
  perimeter: number;
  area: number;
  valid: boolean;
  sideClass: SideClass | null;
  angleClass: AngleClass;
  rightVertices: VertexKey[];
  obtuseVertices: VertexKey[];
}

export function triangleMetrics(tri: Triangle): TriangleMetrics {
  const a = distance(tri.B, tri.C);
  const b = distance(tri.C, tri.A);
  const c = distance(tri.A, tri.B);
  const angles: Record<VertexKey, number> = {
    A: angleAtVertex(tri, "A"),
    B: angleAtVertex(tri, "B"),
    C: angleAtVertex(tri, "C"),
  };
  const area = Math.abs(
    (tri.B.x - tri.A.x) * (tri.C.y - tri.A.y) - (tri.C.x - tri.A.x) * (tri.B.y - tri.A.y),
  ) / 2;
  const valid = area > 1e-6 && a > 1e-9 && b > 1e-9 && c > 1e-9;

  let sideClass: SideClass | null = null;
  if (valid) {
    const eq = (x: number, y: number) => Math.abs(x - y) <= 1e-6 * Math.max(1, x, y);
    const ab = eq(a, b);
    const bc = eq(b, c);
    const ca = eq(c, a);
    sideClass = ab && bc && ca ? "equilateral" : ab || bc || ca ? "isosceles" : "scalene";
  }

  const rightVertices = VERTEX_KEYS.filter(
    (key) => valid && Math.abs(angles[key] - 90) <= 1e-6,
  );
  const obtuseVertices = VERTEX_KEYS.filter(
    (key) => valid && angles[key] > 90 + 1e-6,
  );
  const angleClass: AngleClass = !valid
    ? "degenerate"
    : obtuseVertices.length > 0
      ? "obtuse"
      : rightVertices.length > 0
        ? "right"
        : "acute";

  return {
    sides: { a, b, c },
    angles,
    exterior: {
      A: 180 - angles.A,
      B: 180 - angles.B,
      C: 180 - angles.C,
    },
    perimeter: a + b + c,
    area,
    valid,
    sideClass,
    angleClass,
    rightVertices,
    obtuseVertices,
  };
}

/**
 * Rounds each interior angle to one decimal place and moves the rounding
 * residue onto the largest angle, so the three displayed values always add to 180.0°.
 */
export function balancedAngles(angles: Record<VertexKey, number>): Record<VertexKey, number> {
  const rounded: Record<VertexKey, number> = {
    A: Number(angles.A.toFixed(1)),
    B: Number(angles.B.toFixed(1)),
    C: Number(angles.C.toFixed(1)),
  };
  const sum = rounded.A + rounded.B + rounded.C;
  const residue = Number((180 - sum).toFixed(1));
  if (Math.abs(residue) >= 0.05) {
    let largest: VertexKey = "A";
    for (const key of VERTEX_KEYS) {
      if (angles[key] > angles[largest]) largest = key;
    }
    rounded[largest] = Number((rounded[largest] + residue).toFixed(1));
  }
  return rounded;
}

/* --------------------------------------------------------------------------
   Triangle centres and special points
   -------------------------------------------------------------------------- */

export function midpoint(p: Pt, q: Pt): Pt {
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
}

export function centroid(tri: Triangle): Pt {
  return {
    x: (tri.A.x + tri.B.x + tri.C.x) / 3,
    y: (tri.A.y + tri.B.y + tri.C.y) / 3,
  };
}

/** Intersection of the perpendicular bisectors. Null for collinear points. */
export function circumcenter(tri: Triangle): Pt | null {
  const { A, B, C } = tri;
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  if (Math.abs(d) < 1e-9) return null;
  const a2 = A.x * A.x + A.y * A.y;
  const b2 = B.x * B.x + B.y * B.y;
  const c2 = C.x * C.x + C.y * C.y;
  const ux = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d;
  const uy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d;
  return { x: ux, y: uy };
}

/** Intersection of the altitudes. Uses H = A + B + C − 2O, where O is the circumcenter. */
export function orthocenter(tri: Triangle): Pt | null {
  const o = circumcenter(tri);
  if (!o) return null;
  return {
    x: tri.A.x + tri.B.x + tri.C.x - 2 * o.x,
    y: tri.A.y + tri.B.y + tri.C.y - 2 * o.y,
  };
}

/** Intersection of the angle bisectors, weighted by the opposite side lengths. */
export function incenter(tri: Triangle): Pt {
  const a = distance(tri.B, tri.C);
  const b = distance(tri.C, tri.A);
  const c = distance(tri.A, tri.B);
  const total = a + b + c;
  if (total < 1e-12) return centroid(tri);
  return {
    x: (a * tri.A.x + b * tri.B.x + c * tri.C.x) / total,
    y: (a * tri.A.y + b * tri.B.y + c * tri.C.y) / total,
  };
}

export function inradius(tri: Triangle): number {
  const m = triangleMetrics(tri);
  if (m.perimeter < 1e-9) return 0;
  return m.area / (m.perimeter / 2);
}

export function circumradius(tri: Triangle): number {
  const o = circumcenter(tri);
  return o ? distance(o, tri.A) : 0;
}

/** Foot of the perpendicular from p to the infinite line through a and b. */
export function footOfPerpendicular(p: Pt, a: Pt, b: Pt): Pt {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-12) return { ...a };
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  return { x: a.x + t * dx, y: a.y + t * dy };
}

/** Point where the internal angle bisector from a vertex meets the opposite side. */
export function angleBisectorFoot(tri: Triangle, key: VertexKey): Pt {
  const x = tri[key];
  const yKey: VertexKey = key === "A" ? "B" : key === "B" ? "C" : "A";
  const zKey: VertexKey = key === "A" ? "C" : key === "B" ? "A" : "B";
  const y = tri[yKey];
  const z = tri[zKey];
  const wz = distance(x, y); // |XY| weights Z
  const wy = distance(x, z); // |XZ| weights Y
  const total = wy + wz;
  if (total < 1e-12) return midpoint(y, z);
  return {
    x: (wy * y.x + wz * z.x) / total,
    y: (wy * y.y + wz * z.y) / total,
  };
}

/** Unit vector from p to q. Returns {0,0} if the points coincide. */
export function unitVector(p: Pt, q: Pt): Pt {
  const len = distance(p, q);
  if (len < 1e-12) return { x: 0, y: 0 };
  return { x: (q.x - p.x) / len, y: (q.y - p.y) / len };
}

/** Point reached by moving from a along the direction of b by a given distance. */
export function pointAlong(a: Pt, b: Pt, length: number): Pt {
  const u = unitVector(a, b);
  return { x: a.x + u.x * length, y: a.y + u.y * length };
}

/* --------------------------------------------------------------------------
   Constructing triangles from measurements
   -------------------------------------------------------------------------- */

/** Builds a triangle with side lengths a = BC, b = CA, c = AB. Null if invalid or flat. */
export function triangleFromSSS(a: number, b: number, c: number): Triangle | null {
  if (!(a > 0 && b > 0 && c > 0)) return null;
  const eps = 1e-9;
  if (a + b <= c + eps || b + c <= a + eps || c + a <= b + eps) return null;
  const A: Pt = { x: 0, y: 0 };
  const B: Pt = { x: c, y: 0 };
  const x = (b * b + c * c - a * a) / (2 * c);
  const hSq = b * b - x * x;
  if (hSq <= 0) return null;
  const C: Pt = { x, y: Math.sqrt(hSq) };
  return { A, B, C };
}

/**
 * Builds a triangle from two angles A and B (in degrees). The side AB has
 * length 1, so the result has a fixed scale and a valid shape.
 */
export function triangleFromAngles(angleA: number, angleB: number): Triangle | null {
  const angleC = 180 - angleA - angleB;
  if (angleA <= 0 || angleB <= 0 || angleC <= 0) return null;
  const sinC = Math.sin(degToRad(angleC));
  if (sinC < 1e-9) return null;
  const b = Math.sin(degToRad(angleB)) / sinC; // CA, opposite B
  const radA = degToRad(angleA);
  return {
    A: { x: 0, y: 0 },
    B: { x: 1, y: 0 },
    C: { x: b * Math.cos(radA), y: b * Math.sin(radA) },
  };
}

/**
 * Scales and translates points uniformly so they fit inside a rectangle.
 * The result is in SVG coordinates (y down), centred in the rectangle.
 */
export function fitPointsToSvg(
  points: Pt[],
  width: number,
  height: number,
  pad: number,
): Pt[] {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = maxX - minX;
  const spanY = maxY - minY;
  const availW = Math.max(1, width - 2 * pad);
  const availH = Math.max(1, height - 2 * pad);
  const scaleX = spanX > 1e-9 ? availW / spanX : Number.POSITIVE_INFINITY;
  const scaleY = spanY > 1e-9 ? availH / spanY : Number.POSITIVE_INFINITY;
  let scale = Math.min(scaleX, scaleY);
  if (!Number.isFinite(scale)) scale = 1;
  const usedW = spanX * scale;
  const usedH = spanY * scale;
  const left = (width - usedW) / 2;
  const top = (height - usedH) / 2;
  return points.map((p) => ({
    x: left + (p.x - minX) * scale,
    y: height - (top + (p.y - minY) * scale),
  }));
}

export function fitTriangleToSvg(
  tri: Triangle,
  width: number,
  height: number,
  pad: number,
): Triangle {
  const [A, B, C] = fitPointsToSvg([tri.A, tri.B, tri.C], width, height, pad);
  return { A, B, C };
}

/* --------------------------------------------------------------------------
   SVG arcs
   -------------------------------------------------------------------------- */

export interface ArcInfo {
  d: string;
  /** Middle direction of the arc, in radians, in SVG coordinates (y down). */
  midAngle: number;
  /** Point on the arc at its middle. */
  mid: Pt;
  /** Point at the middle direction, pushed out by `labelGap` beyond the radius. */
  label: Pt;
}

/**
 * Draws the minor arc at `center` between the rays to p1 and p2.
 * Coordinates are SVG coordinates (y down). The arc radius is given in pixels.
 */
export function arcInfo(
  center: Pt,
  p1: Pt,
  p2: Pt,
  radius: number,
  labelGap = 16,
): ArcInfo {
  const a1 = Math.atan2(p1.y - center.y, p1.x - center.x);
  const a2 = Math.atan2(p2.y - center.y, p2.x - center.x);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweep = diff > 0 ? 1 : 0;
  const largeArc = Math.abs(diff) > Math.PI ? 1 : 0;
  const start = { x: center.x + radius * Math.cos(a1), y: center.y + radius * Math.sin(a1) };
  const end = {
    x: center.x + radius * Math.cos(a1 + diff),
    y: center.y + radius * Math.sin(a1 + diff),
  };
  const d = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${largeArc} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  const midAngle = a1 + diff / 2;
  const mid = { x: center.x + radius * Math.cos(midAngle), y: center.y + radius * Math.sin(midAngle) };
  const label = {
    x: center.x + (radius + labelGap) * Math.cos(midAngle),
    y: center.y + (radius + labelGap) * Math.sin(midAngle),
  };
  return { d, midAngle, mid, label };
}

/** Point on a circle at a maths angle (counterclockwise from east, y up) in SVG space. */
export function polarSvg(center: Pt, radius: number, angleDeg: number): Pt {
  const rad = degToRad(angleDeg);
  return { x: center.x + radius * Math.cos(rad), y: center.y - radius * Math.sin(rad) };
}

/* --------------------------------------------------------------------------
   Triangle Lab constants and helpers
   -------------------------------------------------------------------------- */

export const LAB_VIEW = { width: 720, height: 540 } as const;
export const LAB_GRID = { width: 12, height: 9, scale: 48, originX: 72, originY: 486 } as const;
export const LAB_BOUNDS = { minX: 0.5, maxX: 11.5, minY: 0.5, maxY: 8.5 } as const;

export function labToSvg(p: Pt): Pt {
  return {
    x: LAB_GRID.originX + p.x * LAB_GRID.scale,
    y: LAB_GRID.originY - p.y * LAB_GRID.scale,
  };
}

export function svgToLab(p: Pt): Pt {
  return {
    x: (p.x - LAB_GRID.originX) / LAB_GRID.scale,
    y: (LAB_GRID.originY - p.y) / LAB_GRID.scale,
  };
}

export interface TrianglePreset {
  id: string;
  name: string;
  short: string;
  triangle: Triangle;
}

export const TRIANGLE_PRESETS: TrianglePreset[] = [
  {
    id: "scalene",
    name: "Scalene acute",
    short: "All sides differ",
    triangle: { A: { x: 2, y: 2 }, B: { x: 9, y: 2 }, C: { x: 4.5, y: 7 } },
  },
  {
    id: "isosceles",
    name: "Isosceles",
    short: "Two equal sides",
    triangle: { A: { x: 3, y: 2 }, B: { x: 9, y: 2 }, C: { x: 6, y: 7 } },
  },
  {
    id: "equilateral",
    name: "Equilateral",
    short: "Three equal sides",
    triangle: {
      A: { x: 3, y: 1.5 },
      B: { x: 9, y: 1.5 },
      C: { x: 6, y: 1.5 + 3 * Math.sqrt(3) },
    },
  },
  {
    id: "right",
    name: "Right",
    short: "One 90° angle",
    triangle: { A: { x: 2.5, y: 2 }, B: { x: 8.5, y: 2 }, C: { x: 2.5, y: 6 } },
  },
  {
    id: "obtuse",
    name: "Obtuse",
    short: "One angle over 90°",
    triangle: { A: { x: 2, y: 2 }, B: { x: 9, y: 2 }, C: { x: 4, y: 5 } },
  },
];

/** Clamps a dragged point to the grid area and snaps it to a quarter-unit grid. */
export function snapLabPoint(raw: Pt): Pt {
  return {
    x: clamp(Math.round(raw.x * 4) / 4, LAB_BOUNDS.minX, LAB_BOUNDS.maxX),
    y: clamp(Math.round(raw.y * 4) / 4, LAB_BOUNDS.minY, LAB_BOUNDS.maxY),
  };
}

/**
 * Moves one vertex of the lab triangle. The point snaps to the grid and is
 * rejected if it would land too close to another vertex.
 */
export function moveLabVertex(tri: Triangle, key: VertexKey, raw: Pt): Triangle {
  const next = snapLabPoint(raw);
  for (const other of VERTEX_KEYS) {
    if (other === key) continue;
    if (distance(tri[other], next) < 0.75) return tri;
  }
  return { ...tri, [key]: next };
}

export function trianglesEqual(a: Triangle, b: Triangle): boolean {
  return VERTEX_KEYS.every(
    (key) => Math.abs(a[key].x - b[key].x) < 1e-9 && Math.abs(a[key].y - b[key].y) < 1e-9,
  );
}

/* --------------------------------------------------------------------------
   Triangle inequality
   -------------------------------------------------------------------------- */

export interface InequalityCheck {
  id: "ab" | "bc" | "ca";
  label: string;
  /** The two sides being added. */
  x: number;
  y: number;
  /** The side compared against the sum. */
  target: number;
  sum: number;
  holds: boolean;
  equality: boolean;
}

export interface TriangleInequalityResult {
  valid: boolean;
  degenerate: boolean;
  checks: InequalityCheck[];
  failed: InequalityCheck | null;
  longestId: "a" | "b" | "c";
  longest: number;
  shorterSum: number;
  shorterIds: ["a" | "b" | "c", "a" | "b" | "c"];
}

export function checkTriangleInequality(a: number, b: number, c: number): TriangleInequalityResult {
  const eps = 1e-9;
  const make = (
    id: InequalityCheck["id"],
    label: string,
    x: number,
    y: number,
    target: number,
  ): InequalityCheck => {
    const sum = x + y;
    return {
      id,
      label,
      x,
      y,
      target,
      sum,
      holds: sum > target + eps,
      equality: Math.abs(sum - target) <= eps,
    };
  };
  const checks: InequalityCheck[] = [
    make("ab", "a + b > c", a, b, c),
    make("bc", "b + c > a", b, c, a),
    make("ca", "c + a > b", c, a, b),
  ];
  const valid = checks.every((check) => check.holds);
  const degenerate = !valid && checks.some((check) => check.equality);
  const failed = checks.find((check) => !check.holds) ?? null;

  const sides: { id: "a" | "b" | "c"; value: number }[] = [
    { id: "a", value: a },
    { id: "b", value: b },
    { id: "c", value: c },
  ];
  const sorted = [...sides].sort((x, y) => y.value - x.value);
  const longest = sorted[0];
  const shorter = sorted.slice(1) as { id: "a" | "b" | "c"; value: number }[];

  return {
    valid,
    degenerate,
    checks,
    failed,
    longestId: longest.id,
    longest: longest.value,
    shorterSum: shorter[0].value + shorter[1].value,
    shorterIds: [shorter[0].id, shorter[1].id],
  };
}
