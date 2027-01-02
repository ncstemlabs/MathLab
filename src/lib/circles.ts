/**
 * Pure geometry helpers for Lesson 10: Circles.
 *
 * All functions use a standard mathematics frame: x points right and y points up.
 * Angles are measured counterclockwise from the positive x-axis unless a name
 * says otherwise. Every calculation is live and derived from its inputs.
 */

export interface Point {
  x: number;
  y: number;
}

export const TAU = Math.PI * 2;
export const RAD_TO_DEG = 180 / Math.PI;
export const DEG_TO_RAD = Math.PI / 180;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function toRadians(degrees: number): number {
  return degrees * DEG_TO_RAD;
}

export function toDegrees(radians: number): number {
  return radians * RAD_TO_DEG;
}

/** Formats a number with at most `digits` decimals, with no trailing zeros or negative zero. */
export function formatNumber(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  const factor = 10 ** digits;
  const rounded = Math.round((value + Math.sign(value) * Number.EPSILON) * factor) / factor;
  if (Object.is(rounded, -0) || Math.abs(rounded) < 1e-12) return "0";
  return String(rounded);
}

/** Formats a length, angle, or area with its unit. */
export function formatMeasure(value: number, unit: string, digits = 2): string {
  return `${formatNumber(value, digits)}${unit}`;
}

export interface PiForm {
  /** An exact coefficient-of-pi form such as "14π" or "7π/4", when the coefficient is a small rational. */
  exact: string | null;
  latexExact: string | null;
  /** Decimal approximation. */
  approx: string;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Attempts to write a value as a simple rational multiple of pi, and always
 * supplies a decimal approximation. Example: 14π → exact "14π", approx "43.98".
 */
export function piForm(value: number, digits = 2): PiForm {
  const approx = formatNumber(value, digits);
  if (!Number.isFinite(value)) return { exact: null, latexExact: null, approx: "—" };
  if (Math.abs(value) < 1e-12) {
    return { exact: "0", latexExact: "0", approx: "0" };
  }
  const ratio = value / Math.PI;
  for (let denominator = 1; denominator <= 12; denominator += 1) {
    const numerator = Math.round(ratio * denominator);
    if (numerator === 0) continue;
    if (Math.abs(ratio - numerator / denominator) <= 1e-9 * Math.max(1, Math.abs(ratio))) {
      const g = gcd(numerator, denominator);
      const n = numerator / g;
      const d = denominator / g;
      const sign = n < 0 ? "-" : "";
      const absN = Math.abs(n);
      if (d === 1) {
        const exact = `${sign}${absN === 1 ? "" : absN}π`;
        const latexExact = `${sign}${absN === 1 ? "" : absN}\\pi`;
        return { exact, latexExact, approx };
      }
      const exact = `${sign}${absN === 1 ? "" : absN}π/${d}`;
      const latexExact = `${sign}\\dfrac{${absN === 1 ? "" : absN}\\pi}{${d}}`;
      return { exact, latexExact, approx };
    }
  }
  return { exact: null, latexExact: null, approx };
}

/* --------------------------------------------------------------------------
   Input parsing and validation
   -------------------------------------------------------------------------- */

export interface ParsedNumber {
  ok: boolean;
  value: number | null;
  error: string | null;
}

/** Parses a plain decimal input, rejecting empty text and spaces inside a number. */
export function parseDecimal(raw: string): ParsedNumber {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, value: null, error: "Enter a number." };
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, value: null, error: "Use digits only, such as 4 or 2.5." };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, value: null, error: "That number is too large." };
  }
  return { ok: true, value, error: null };
}

/** Validates a positive radius or other strictly positive measurement. */
export function parsePositive(raw: string, label = "value"): ParsedNumber {
  const parsed = parseDecimal(raw);
  if (!parsed.ok) return parsed;
  const value = parsed.value as number;
  if (!(value > 0)) {
    return { ok: false, value: null, error: `The ${label} must be greater than 0.` };
  }
  return { ok: true, value, error: null };
}

/**
 * Parses a radian measure. Accepts decimals, "pi", "2pi/3", "π/2", and
 * "3*pi/4". Returns radians.
 */
export function parseRadians(raw: string): ParsedNumber {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, value: null, error: "Enter an angle in radians." };
  const compact = trimmed.replace(/π/g, "pi").replace(/\s+/g, "").toLowerCase();
  const plain = parseDecimal(compact);
  if (plain.ok) return plain;

  const piMatch = compact.match(/^([+-]?)(?:(\d+(?:\.\d+)?)\*?)?pi(?:\/(\d+(?:\.\d+)?))?$/);
  if (!piMatch) {
    return {
      ok: false,
      value: null,
      error: "Use a decimal or a multiple of pi, such as pi/3 or 2pi.",
    };
  }
  const sign = piMatch[1] === "-" ? -1 : 1;
  const coefficient = piMatch[2] ? Number(piMatch[2]) : 1;
  const denominator = piMatch[3] ? Number(piMatch[3]) : 1;
  if (!(denominator > 0)) {
    return { ok: false, value: null, error: "The denominator must be greater than 0." };
  }
  const value = sign * coefficient * Math.PI / denominator;
  if (!Number.isFinite(value)) {
    return { ok: false, value: null, error: "That angle is too large." };
  }
  return { ok: true, value, error: null };
}

/* --------------------------------------------------------------------------
   Circumference, area, arcs, and sectors
   -------------------------------------------------------------------------- */

export interface CircleMetrics {
  radius: number;
  diameter: number;
  circumference: number;
  area: number;
}

export function circleMetrics(radius: number): CircleMetrics | null {
  if (!Number.isFinite(radius) || !(radius > 0)) return null;
  return {
    radius,
    diameter: 2 * radius,
    circumference: TAU * radius,
    area: Math.PI * radius * radius,
  };
}

export interface ArcMetrics {
  radius: number;
  thetaDeg: number;
  thetaRad: number;
  fraction: number;
  arcLength: number;
  sectorArea: number;
  chordLength: number;
  /** The smaller of the central angle and its reflex partner, in [0, 180]. */
  minorArcDeg: number;
  majorArcDeg: number;
  arcType: "zero" | "minor" | "semicircle" | "major" | "full";
  sectorIsReflex: boolean;
}

/** Computes arc length, sector area, chord length, and fraction for a central angle in degrees. */
export function arcMetrics(radius: number, thetaDeg: number): ArcMetrics | null {
  if (!Number.isFinite(radius) || !(radius > 0)) return null;
  if (!Number.isFinite(thetaDeg)) return null;
  const theta = clamp(thetaDeg, 0, 360);
  const thetaRad = toRadians(theta);
  const fraction = theta / 360;
  const minor = Math.min(theta, 360 - theta);
  const major = Math.max(theta, 360 - theta);
  let arcType: ArcMetrics["arcType"] = "minor";
  if (theta <= 1e-9) arcType = "zero";
  else if (Math.abs(theta - 180) <= 1e-9) arcType = "semicircle";
  else if (Math.abs(theta - 360) <= 1e-9) arcType = "full";
  else if (theta > 180) arcType = "major";
  return {
    radius,
    thetaDeg: theta,
    thetaRad,
    fraction,
    arcLength: radius * thetaRad,
    sectorArea: 0.5 * radius * radius * thetaRad,
    chordLength: 2 * radius * Math.sin(thetaRad / 2),
    minorArcDeg: minor,
    majorArcDeg: major,
    arcType,
    sectorIsReflex: theta > 180 + 1e-9,
  };
}

/** Computes the same quantities when the central angle is given in radians. */
export function arcMetricsRadians(radius: number, thetaRad: number): ArcMetrics | null {
  if (!Number.isFinite(thetaRad)) return null;
  return arcMetrics(radius, toDegrees(thetaRad));
}

export function arcLengthDegrees(radius: number, thetaDeg: number): number | null {
  const metrics = arcMetrics(radius, thetaDeg);
  return metrics ? metrics.arcLength : null;
}

export function sectorAreaDegrees(radius: number, thetaDeg: number): number | null {
  const metrics = arcMetrics(radius, thetaDeg);
  return metrics ? metrics.sectorArea : null;
}

export function arcLengthRadians(radius: number, thetaRad: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(thetaRad)) return null;
  return radius * thetaRad;
}

export function sectorAreaRadians(radius: number, thetaRad: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(thetaRad)) return null;
  return 0.5 * radius * radius * thetaRad;
}

/** Central angle in degrees that produces an arc of length s on a circle of radius r. */
export function centralAngleFromArcLength(radius: number, arcLength: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(arcLength) || arcLength < 0) return null;
  return toDegrees(arcLength / radius);
}

/** Central angle in degrees that produces a sector of area A on a circle of radius r. */
export function centralAngleFromSectorArea(radius: number, area: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(area) || area < 0) return null;
  return (area / (Math.PI * radius * radius)) * 360;
}

/** Converts a full-circle fraction such as 1/4 to degrees and radians. */
export function angleFromFraction(fraction: number): { degrees: number; radians: number } | null {
  if (!Number.isFinite(fraction)) return null;
  const degrees = clamp(fraction, 0, 1) * 360;
  return { degrees, radians: toRadians(degrees) };
}

/* --------------------------------------------------------------------------
   Central and inscribed angles
   -------------------------------------------------------------------------- */

/** An inscribed angle is half the measure of its intercepted arc. */
export function inscribedAngleFromArc(arcDeg: number): number | null {
  if (!Number.isFinite(arcDeg) || arcDeg < 0 || arcDeg > 360) return null;
  return arcDeg / 2;
}

/** The intercepted arc is twice the inscribed angle that intercepts it. */
export function arcFromInscribedAngle(angleDeg: number): number | null {
  if (!Number.isFinite(angleDeg) || angleDeg < 0 || angleDeg > 180) return null;
  return 2 * angleDeg;
}

/** The central angle on the same arc is twice the inscribed angle. */
export function centralAngleFromInscribed(angleDeg: number): number | null {
  if (!Number.isFinite(angleDeg) || angleDeg < 0 || angleDeg > 180) return null;
  return 2 * angleDeg;
}

/** Classifies a central angle's arc as minor, semicircle, major, or full. */
export function arcKind(thetaDeg: number): "zero" | "minor" | "semicircle" | "major" | "full" {
  const theta = clamp(thetaDeg, 0, 360);
  if (theta <= 1e-9) return "zero";
  if (Math.abs(theta - 180) <= 1e-9) return "semicircle";
  if (Math.abs(theta - 360) <= 1e-9) return "full";
  return theta < 180 ? "minor" : "major";
}

/* --------------------------------------------------------------------------
   Chords and perpendicular bisectors
   -------------------------------------------------------------------------- */

export interface ChordMetrics {
  radius: number;
  /** Minor central angle subtended by the chord, in degrees, in [0, 180]. */
  centralAngleDeg: number;
  chordLength: number;
  /** Perpendicular distance from the centre to the chord's line. */
  distanceFromCenter: number;
}

/** Computes chord length and distance from the centre from a central angle. */
export function chordMetrics(radius: number, centralAngleDeg: number): ChordMetrics | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(centralAngleDeg)) return null;
  const theta = Math.min(180, Math.abs(centralAngleDeg) % 360);
  const minor = theta > 180 ? 360 - theta : theta;
  const half = toRadians(minor / 2);
  return {
    radius,
    centralAngleDeg: minor,
    chordLength: 2 * radius * Math.sin(half),
    distanceFromCenter: radius * Math.cos(half),
  };
}

/** Computes the chord length from its perpendicular distance from the centre. */
export function chordFromDistance(radius: number, distance: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(distance)) return null;
  if (distance < 0 || distance > radius + 1e-9) return null;
  const d = Math.min(radius, Math.max(0, distance));
  return 2 * Math.sqrt(Math.max(0, radius * radius - d * d));
}

/** Computes the perpendicular distance from the centre to a chord of the given length. */
export function distanceFromChord(radius: number, chordLength: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(chordLength)) return null;
  if (chordLength < 0 || chordLength > 2 * radius + 1e-9) return null;
  const half = Math.min(2 * radius, Math.max(0, chordLength)) / 2;
  return Math.sqrt(Math.max(0, radius * radius - half * half));
}

/** Minor central angle subtended by a chord of the given length. */
export function centralAngleFromChord(radius: number, chordLength: number): number | null {
  if (!Number.isFinite(radius) || !(radius > 0) || !Number.isFinite(chordLength)) return null;
  if (chordLength < 0 || chordLength > 2 * radius + 1e-9) return null;
  const ratio = Math.min(1, Math.max(0, chordLength / (2 * radius)));
  return 2 * toDegrees(Math.asin(ratio));
}

export function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/** The midpoint of a chord and the centre both lie on the chord's perpendicular bisector. */
export function chordBisectorCheck(center: Point, a: Point, b: Point): {
  mid: Point;
  midpointDistance: number;
  endpointDistanceA: number;
  endpointDistanceB: number;
  isPerpendicular: boolean;
} {
  const mid = midpoint(a, b);
  const centerToMid = { x: mid.x - center.x, y: mid.y - center.y };
  const chord = { x: b.x - a.x, y: b.y - a.y };
  const dot = centerToMid.x * chord.x + centerToMid.y * chord.y;
  return {
    mid,
    midpointDistance: distance(center, mid),
    endpointDistanceA: distance(a, mid),
    endpointDistanceB: distance(b, mid),
    isPerpendicular: Math.abs(dot) <= 1e-7 * Math.max(1, Math.hypot(chord.x, chord.y) * Math.hypot(centerToMid.x, centerToMid.y)),
  };
}

/** Returns points on a circle at the given maths angle. */
export function pointOnCircle(center: Point, radius: number, angleDeg: number): Point {
  const rad = toRadians(angleDeg);
  return { x: center.x + radius * Math.cos(rad), y: center.y + radius * Math.sin(rad) };
}

/* --------------------------------------------------------------------------
   Tangents
   -------------------------------------------------------------------------- */

export function tangentLength(externalDistance: number, radius: number): number | null {
  if (!Number.isFinite(externalDistance) || !Number.isFinite(radius) || !(radius > 0)) return null;
  if (externalDistance < radius - 1e-9) return null;
  const d = Math.max(radius, externalDistance);
  return Math.sqrt(Math.max(0, d * d - radius * radius));
}

export interface TangentConstruction {
  center: Point;
  radius: number;
  point: Point;
  distance: number;
  tangentLength: number;
  /** One tangency point when the point is on the circle, otherwise two. */
  tangentPoints: Point[];
  /** Angle between the radius to each tangency point and the tangent segment: always 90°. */
  radiusTangentAngleDeg: number;
}

/**
 * Constructs the tangent points from an external point to a circle.
 * Returns null when the point is inside the circle.
 */
export function tangentConstruction(center: Point, radius: number, point: Point): TangentConstruction | null {
  if (!Number.isFinite(radius) || !(radius > 0)) return null;
  const p = { x: point.x - center.x, y: point.y - center.y };
  const d = Math.hypot(p.x, p.y);
  if (d < radius - 1e-9) return null;
  if (Math.abs(d - radius) <= 1e-9) {
    return {
      center,
      radius,
      point,
      distance: d,
      tangentLength: 0,
      tangentPoints: [{ ...point }],
      radiusTangentAngleDeg: 90,
    };
  }
  const d2 = d * d;
  const l = Math.sqrt(Math.max(0, d2 - radius * radius));
  const base = { x: (radius * radius * p.x) / d2, y: (radius * radius * p.y) / d2 };
  const offset = { x: (-p.y * radius * l) / d2, y: (p.x * radius * l) / d2 };
  return {
    center,
    radius,
    point,
    distance: d,
    tangentLength: l,
    tangentPoints: [
      { x: center.x + base.x + offset.x, y: center.y + base.y + offset.y },
      { x: center.x + base.x - offset.x, y: center.y + base.y - offset.y },
    ],
    radiusTangentAngleDeg: 90,
  };
}

/* --------------------------------------------------------------------------
   Equations of circles
   -------------------------------------------------------------------------- */

export interface CircleEquation {
  center: Point;
  radius: number;
  rSquared: number;
  latex: string;
  plain: string;
  generalLatex: string;
  generalPlain: string;
}

function formatSignedTerm(value: number, digits = 4): string {
  return formatNumber(value, digits);
}

function binomialLatex(variable: string, value: number): string {
  if (Math.abs(value) < 1e-12) return `${variable}^2`;
  const sign = value > 0 ? "-" : "+";
  return `(${variable} ${sign} ${formatNumber(Math.abs(value), 4)})^2`;
}

function binomialPlain(variable: string, value: number): string {
  if (Math.abs(value) < 1e-12) return `${variable}²`;
  const sign = value > 0 ? "−" : "+";
  return `(${variable} ${sign} ${formatNumber(Math.abs(value), 4)})²`;
}

/** Builds standard and expanded equations for a circle with centre (h, k) and radius r. */
export function circleEquation(center: Point, radius: number): CircleEquation | null {
  if (!Number.isFinite(radius) || !(radius > 0)) return null;
  if (!Number.isFinite(center.x) || !Number.isFinite(center.y)) return null;
  const rSquared = radius * radius;
  const h = center.x;
  const k = center.y;
  const leftLatex = `${binomialLatex("x", h)} + ${binomialLatex("y", k)}`;
  const leftPlain = `${binomialPlain("x", h)} + ${binomialPlain("y", k)}`;
  const rhs = formatNumber(rSquared, 4);
  const rhsPlain = formatNumber(rSquared, 4).replace("-", "−");

  const d = -2 * h;
  const e = -2 * k;
  const f = h * h + k * k - rSquared;
  const term = (coefficient: number, variable: string) => {
    if (Math.abs(coefficient) < 1e-12) return "";
    const sign = coefficient > 0 ? " + " : " - ";
    const abs = Math.abs(coefficient);
    const coefficientText = Math.abs(abs - 1) < 1e-12 ? "" : formatNumber(abs, 4);
    return `${sign}${coefficientText}${variable}`;
  };
  const constTerm = Math.abs(f) < 1e-12 ? "" : `${f > 0 ? " + " : " - "}${formatNumber(Math.abs(f), 4)}`;
  const generalLatex = `x^2 + y^2${term(d, "x")}${term(e, "y")}${constTerm} = 0`;
  const generalPlain = `x² + y²${term(d, "x").replace(/-/g, "−")}${term(e, "y").replace(/-/g, "−")}${constTerm.replace(/-/g, "−")} = 0`;

  return {
    center: { ...center },
    radius,
    rSquared,
    latex: `${leftLatex} = ${rhs}`,
    plain: `${leftPlain} = ${rhsPlain}`,
    generalLatex,
    generalPlain,
  };
}

/** Converts x² + y² + Dx + Ey + F = 0 into centre and radius, when it is a real circle. */
export function circleFromGeneralForm(
  d: number,
  e: number,
  f: number,
): { center: Point; radius: number } | null {
  if (![d, e, f].every(Number.isFinite)) return null;
  const center = { x: -d / 2, y: -e / 2 };
  const rSquared = (d * d + e * e) / 4 - f;
  if (!(rSquared > 0)) return null;
  return { center, radius: Math.sqrt(rSquared) };
}

/** Builds a circle from the two endpoints of a diameter. */
export function circleFromDiameter(a: Point, b: Point): { center: Point; radius: number } | null {
  if (![a.x, a.y, b.x, b.y].every(Number.isFinite)) return null;
  const center = midpoint(a, b);
  const radius = distance(a, b) / 2;
  if (!(radius > 0)) return null;
  return { center, radius };
}

export type PointRelation = "inside" | "on" | "outside";

export interface PointRelationResult {
  relation: PointRelation;
  distance: number;
  squaredDistance: number;
  radiusSquared: number;
  /** squaredDistance − radiusSquared: negative inside, zero on, positive outside. */
  delta: number;
}

/** Tests whether a point lies on, inside, or outside a circle. */
export function pointCircleRelation(center: Point, radius: number, point: Point): PointRelationResult | null {
  if (!Number.isFinite(radius) || !(radius > 0)) return null;
  const squaredDistance = (point.x - center.x) ** 2 + (point.y - center.y) ** 2;
  const radiusSquared = radius * radius;
  const delta = squaredDistance - radiusSquared;
  const tolerance = 1e-8 * Math.max(1, radiusSquared, squaredDistance);
  const relation: PointRelation = Math.abs(delta) <= tolerance ? "on" : delta < 0 ? "inside" : "outside";
  return {
    relation,
    distance: Math.sqrt(squaredDistance),
    squaredDistance,
    radiusSquared,
    delta,
  };
}

/** Returns whether a point is exactly on a circle, using a scale-aware tolerance. */
export function isPointOnCircle(center: Point, radius: number, point: Point, tolerance = 1e-8): boolean {
  const result = pointCircleRelation(center, radius, point);
  if (!result) return false;
  const scale = Math.max(1, result.radiusSquared, result.squaredDistance);
  return Math.abs(result.squaredDistance - result.radiusSquared) <= tolerance * scale;
}

/** The distance between two points. */
export function distanceBetween(a: Point, b: Point): number {
  return distance(a, b);
}

/** Formats a signed coordinate pair such as (2, −3). */
export function formatPoint(point: Point, digits = 2): string {
  const x = formatNumber(point.x, digits);
  const y = formatNumber(point.y, digits);
  return `(${x.replace("-", "−")}, ${y.replace("-", "−")})`;
}

/** Returns the readable name for an arc type. */
export function arcTypeLabel(type: ArcMetrics["arcType"]): string {
  switch (type) {
    case "zero":
      return "No arc (0°)";
    case "minor":
      return "Minor arc";
    case "semicircle":
      return "Semicircle (180°)";
    case "major":
      return "Major arc";
    default:
      return "Full circle (360°)";
  }
}

/** Small helper for tests and labs that prefer a guard-free circumference formula. */
export function circumference(radius: number): number {
  return TAU * radius;
}

/** Small helper for labs: area from radius. */
export function circleArea(radius: number): number {
  return Math.PI * radius * radius;
}

/** Kept for symmetry with the other lesson engines. */
export function diameter(radius: number): number {
  return 2 * radius;
}

export function signedTermNumber(value: number): string {
  return formatSignedTerm(value, 4);
}
