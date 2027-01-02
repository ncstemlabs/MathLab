import { formatNumber } from "./geometry";

/**
 * Right-triangle trigonometry helpers for Lesson 04.
 * All angles are in degrees. Sides follow the standard naming:
 *   a = BC (opposite angle A), b = CA (opposite angle B), c = AB (hypotenuse).
 * The right angle is at C.
 */

const DEG_TO_RAD = Math.PI / 180;

export type AcuteAngleName = "A" | "B";
export type SideKey = "a" | "b" | "c";

export interface RightTriangleState {
  /** Leg BC, opposite angle A (vertical in the standard diagram). */
  a: number;
  /** Leg CA, opposite angle B (horizontal in the standard diagram). */
  b: number;
  /** Hypotenuse AB. */
  c: number;
  /** Angle at A, in degrees. */
  A: number;
  /** Angle at B, in degrees. */
  B: number;
}

export interface ReferenceSides {
  reference: AcuteAngleName;
  oppositeKey: "a" | "b";
  adjacentKey: "a" | "b";
  opposite: number;
  adjacent: number;
  hypotenuse: number;
  angle: number;
  otherAngle: number;
  /** Sine, cosine, and tangent of the selected reference angle. */
  sin: number;
  cos: number;
  tan: number;
}

export function toRad(deg: number): number {
  return deg * DEG_TO_RAD;
}

export function toDeg(rad: number): number {
  return rad / DEG_TO_RAD;
}

export function sinDeg(deg: number): number {
  return Math.sin(toRad(deg));
}

export function cosDeg(deg: number): number {
  return Math.cos(toRad(deg));
}

export function tanDeg(deg: number): number {
  return Math.tan(toRad(deg));
}

/** Inverse sine in degrees. Returns NaN outside the domain [-1, 1]. */
export function asinDeg(value: number): number {
  if (value < -1 || value > 1) return Number.NaN;
  return toDeg(Math.asin(value));
}

/** Inverse cosine in degrees. Returns NaN outside the domain [-1, 1]. */
export function acosDeg(value: number): number {
  if (value < -1 || value > 1) return Number.NaN;
  return toDeg(Math.acos(value));
}

/** Inverse tangent in degrees. */
export function atanDeg(value: number): number {
  return toDeg(Math.atan(value));
}

function validPositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/** Builds a right triangle from its two legs. Returns null for non-positive input. */
export function rightFromLegs(a: number, b: number): RightTriangleState | null {
  if (!validPositive(a) || !validPositive(b)) return null;
  const c = Math.hypot(a, b);
  const A = atanDeg(a / b);
  return { a, b, c, A, B: 90 - A };
}

/** Builds a right triangle from its hypotenuse and the acute angle at A (degrees). */
export function rightFromHypAngle(c: number, angleA: number): RightTriangleState | null {
  if (!validPositive(c) || !Number.isFinite(angleA) || angleA <= 0 || angleA >= 90) return null;
  const a = c * sinDeg(angleA);
  const b = c * cosDeg(angleA);
  return { a, b, c, A: angleA, B: 90 - angleA };
}

/** Builds a right triangle from a leg and an acute angle at A. */
export function rightFromSideAngle(
  known: "opposite" | "adjacent" | "hypotenuse",
  length: number,
  angleA: number,
): RightTriangleState | null {
  if (!validPositive(length) || !Number.isFinite(angleA) || angleA <= 0 || angleA >= 90) return null;
  const s = sinDeg(angleA);
  const co = cosDeg(angleA);
  if (known === "hypotenuse") return rightFromHypAngle(length, angleA);
  if (known === "opposite") {
    const c = length / s;
    const b = length / tanDeg(angleA);
    return { a: length, b, c, A: angleA, B: 90 - angleA };
  }
  const c = length / co;
  const a = length * tanDeg(angleA);
  return { a, b: length, c, A: angleA, B: 90 - angleA };
}

/** Pythagorean hypotenuse: c = √(a² + b²). Returns null for non-positive input. */
export function pythagoreanHypotenuse(a: number, b: number): number | null {
  if (!validPositive(a) || !validPositive(b)) return null;
  return Math.hypot(a, b);
}

/**
 * Missing leg of a right triangle: leg = √(c² − known²).
 * Returns null when the hypotenuse is not strictly longer than the known leg.
 */
export function pythagoreanLeg(hypotenuse: number, knownLeg: number): number | null {
  if (!validPositive(hypotenuse) || !validPositive(knownLeg)) return null;
  if (hypotenuse <= knownLeg) return null;
  return Math.sqrt(hypotenuse * hypotenuse - knownLeg * knownLeg);
}

/** Returns the sides and angle of a right triangle relative to a chosen acute reference angle. */
export function referenceSides(tri: RightTriangleState, reference: AcuteAngleName): ReferenceSides {
  const oppositeKey = reference === "A" ? "a" : "b";
  const adjacentKey = reference === "A" ? "b" : "a";
  const opposite = tri[oppositeKey];
  const adjacent = tri[adjacentKey];
  const angle = reference === "A" ? tri.A : tri.B;
  return {
    reference,
    oppositeKey,
    adjacentKey,
    opposite,
    adjacent,
    hypotenuse: tri.c,
    angle,
    otherAngle: 90 - angle,
    sin: opposite / tri.c,
    cos: adjacent / tri.c,
    tan: opposite / adjacent,
  };
}

/** Formats a numeric value with up to `digits` decimal places, dropping trailing zeros. */
export function formatValue(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  return formatNumber(value, digits);
}

/** Formats an angle in degrees with up to `digits` decimal places. */
export function formatDeg(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "—";
  return `${formatNumber(value, digits)}°`;
}

/** Formats a ratio with up to four decimal places. */
export function formatRatio(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return "—";
  return formatNumber(value, digits);
}

/** Clamps a value to an interval. */
export function clampValue(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Returns the complement of an acute angle: 90° − θ. */
export function complement(angle: number): number {
  return 90 - angle;
}

/* --------------------------------------------------------------------------
   Special angles
   -------------------------------------------------------------------------- */

export interface SpecialAngle {
  angle: 30 | 45 | 60;
  /** Short label for buttons and chips. */
  label: string;
  sinTex: string;
  cosTex: string;
  tanTex: string;
  sinValue: number;
  cosValue: number;
  tanValue: number;
  /** Exact side lengths for the reference diagram, with hypotenuse 2 for 30° and 60°, and 1 for 45° (legs scaled). */
  diagram: { opposite: number; adjacent: number; hypotenuse: number; oppositeTex: string; adjacentTex: string; hypotenuseTex: string };
  derivation: string;
}

export const SPECIAL_ANGLES: SpecialAngle[] = [
  {
    angle: 30,
    label: "30°",
    sinTex: "\\tfrac{1}{2}",
    cosTex: "\\tfrac{\\sqrt{3}}{2}",
    tanTex: "\\tfrac{\\sqrt{3}}{3}",
    sinValue: 0.5,
    cosValue: Math.sqrt(3) / 2,
    tanValue: Math.sqrt(3) / 3,
    diagram: { opposite: 1, adjacent: Math.sqrt(3), hypotenuse: 2, oppositeTex: "1", adjacentTex: "\\sqrt{3}", hypotenuseTex: "2" },
    derivation:
      "Start with an equilateral triangle of side 2 and cut it in half along an altitude. The half-triangle has hypotenuse 2, short leg 1, and long leg √3. The 30° angle faces the short leg, so sin 30° = 1/2, cos 30° = √3/2, and tan 30° = 1/√3 = √3/3.",
  },
  {
    angle: 45,
    label: "45°",
    sinTex: "\\tfrac{\\sqrt{2}}{2}",
    cosTex: "\\tfrac{\\sqrt{2}}{2}",
    tanTex: "1",
    sinValue: Math.SQRT1_2,
    cosValue: Math.SQRT1_2,
    tanValue: 1,
    diagram: { opposite: 1, adjacent: 1, hypotenuse: Math.SQRT2, oppositeTex: "1", adjacentTex: "1", hypotenuseTex: "\\sqrt{2}" },
    derivation:
      "Cut a unit square along its diagonal. The diagonal is √2 and it splits the right angle into two equal 45° angles. The two legs are equal, so sin 45° and cos 45° are both 1/√2 = √2/2, and tan 45° = 1/1 = 1.",
  },
  {
    angle: 60,
    label: "60°",
    sinTex: "\\tfrac{\\sqrt{3}}{2}",
    cosTex: "\\tfrac{1}{2}",
    tanTex: "\\sqrt{3}",
    sinValue: Math.sqrt(3) / 2,
    cosValue: 0.5,
    tanValue: Math.sqrt(3),
    diagram: { opposite: Math.sqrt(3), adjacent: 1, hypotenuse: 2, oppositeTex: "\\sqrt{3}", adjacentTex: "1", hypotenuseTex: "2" },
    derivation:
      "Use the same half-equilateral triangle as for 30°, but stand at the 60° angle. Now the long leg √3 is opposite the angle and the short leg 1 is adjacent. So sin 60° = √3/2, cos 60° = 1/2, and tan 60° = √3/1 = √3.",
  },
];

export function getSpecialAngle(angle: number): SpecialAngle | undefined {
  return SPECIAL_ANGLES.find((item) => item.angle === angle);
}

/** Computes the two similar triangles used in the ratio experiment. */
export function similarPair(angle: number, firstHyp: number, scale: number): {
  angle: number;
  first: RightTriangleState;
  second: RightTriangleState;
} | null {
  const first = rightFromHypAngle(firstHyp, angle);
  const second = rightFromHypAngle(firstHyp * scale, angle);
  if (!first || !second) return null;
  return { angle, first, second };
}
