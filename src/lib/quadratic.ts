/**
 * Core quadratic mathematics shared by the lab, the derivations and the quiz.
 * Every graph and number shown in MathLab is computed from these functions.
 */

export const EPS = 1e-9;

export interface Vertex {
  x: number;
  y: number;
}

export type RootKind = "two" | "one" | "none" | "linear" | "constant" | "all";

export interface QuadraticAnalysis {
  a: number;
  b: number;
  c: number;
  isQuadratic: boolean;
  discriminant: number;
  vertex: Vertex | null;
  axis: number | null;
  yIntercept: number;
  opens: "up" | "down" | null;
  roots: number[];
  rootKind: RootKind;
  rootCount: 0 | 1 | 2 | "infinite";
}

export function evaluate(a: number, b: number, c: number, x: number): number {
  return a * x * x + b * x + c;
}

export function analyzeQuadratic(a: number, b: number, c: number): QuadraticAnalysis {
  const discriminant = b * b - 4 * a * c;
  const yIntercept = c;

  if (Math.abs(a) <= EPS) {
    // Not quadratic: the x^2 term is gone.
    if (Math.abs(b) <= EPS) {
      const kind: RootKind = Math.abs(c) <= EPS ? "all" : "constant";
      return {
        a, b, c, isQuadratic: false, discriminant: 0, vertex: null, axis: null,
        yIntercept, opens: null, roots: [],
        rootKind: kind, rootCount: kind === "all" ? "infinite" : 0,
      };
    }
    return {
      a, b, c, isQuadratic: false, discriminant, vertex: null, axis: null,
      yIntercept, opens: null, roots: [-c / b], rootKind: "linear", rootCount: 1,
    };
  }

  const vx = -b / (2 * a);
  const vy = evaluate(a, b, c, vx);
  const opens: "up" | "down" = a > 0 ? "up" : "down";

  if (discriminant > EPS) {
    const sq = Math.sqrt(discriminant);
    const r1 = (-b - sq) / (2 * a);
    const r2 = (-b + sq) / (2 * a);
    const roots = [Math.min(r1, r2), Math.max(r1, r2)];
    return {
      a, b, c, isQuadratic: true, discriminant,
      vertex: { x: vx, y: vy }, axis: vx, yIntercept, opens, roots,
      rootKind: "two", rootCount: 2,
    };
  }
  if (discriminant < -EPS) {
    return {
      a, b, c, isQuadratic: true, discriminant,
      vertex: { x: vx, y: vy }, axis: vx, yIntercept, opens, roots: [],
      rootKind: "none", rootCount: 0,
    };
  }
  return {
    a, b, c, isQuadratic: true, discriminant: 0,
    vertex: { x: vx, y: vy }, axis: vx, yIntercept, opens, roots: [vx],
    rootKind: "one", rootCount: 1,
  };
}

/* ------------------------------------------------------------------ */
/* Number formatting                                                    */
/* ------------------------------------------------------------------ */

export interface FormattedNumber {
  text: string;   // plain display text using a true minus sign
  tex: string;    // TeX source
  approx: boolean;
}

/** Round to a fixed number of decimals, removing trailing zeros and -0. */
export function roundTo(value: number, decimals = 3): number {
  const f = Math.pow(10, decimals);
  const r = Math.round((value + Number.EPSILON * Math.sign(value)) * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

export function formatNumber(value: number, decimals = 3): FormattedNumber {
  const rounded = roundTo(value, decimals);
  const approx = Math.abs(rounded - value) > 1e-7 && Math.abs(value) > 1e-7;
  const raw = rounded.toFixed(decimals).replace(/\.?0+$/, "");
  const clean = raw === "-0" || raw === "" ? "0" : raw;
  return {
    text: clean.replace("-", "\u2212"),
    tex: clean,
    approx,
  };
}

/** TeX for a coefficient, shown as a clean fraction when possible. */
export function coeffTex(value: number): string {
  const quarters = Math.round(value * 4);
  if (Math.abs(value * 4 - quarters) < 1e-9) {
    if (quarters === 0) return "0";
    const sign = quarters < 0 ? "-" : "";
    const n = Math.abs(quarters);
    const g = n % 4 === 0 ? 4 : n % 2 === 0 ? 2 : 1;
    const num = n / g;
    const den = 4 / g;
    return den === 1 ? `${sign}${num}` : `${sign}\\frac{${num}}{${den}}`;
  }
  return value.toFixed(2).replace(/\.?0+$/, "").replace("-", "-");
}

/** Plain compact value for SVG / aria labels. */
export function compactNumber(value: number, decimals = 2): string {
  return formatNumber(value, decimals).text;
}

/* ------------------------------------------------------------------ */
/* Polynomial TeX                                                       */
/* ------------------------------------------------------------------ */

/** Returns the TeX for ax^2 + bx + c without the "f(x) =" part. */
export function polynomialTex(a: number, b: number, c: number): string {
  type Term = { negative: boolean; body: string };
  const terms: Term[] = [];

  const addTerm = (value: number, variable: string) => {
    if (Math.abs(value) < 1e-9) return;
    const abs = Math.abs(value);
    const negative = value < 0;
    let coeff = "";
    if (Math.abs(abs - 1) > 1e-9) coeff = coeffTex(abs);
    terms.push({ negative, body: `${coeff}${variable}` });
  };

  addTerm(a, "x^2");
  addTerm(b, "x");
  if (Math.abs(c) > 1e-9) {
    terms.push({ negative: c < 0, body: coeffTex(Math.abs(c)) });
  }

  if (terms.length === 0) return "0";

  return terms
    .map((term, i) => {
      if (i === 0) return `${term.negative ? "-" : ""}${term.body}`;
      return `${term.negative ? "-" : "+"} ${term.body}`;
    })
    .join(" ");
}

/** TeX for f(x) = ax^2 + bx + c (or a custom left-hand side). */
export function functionTex(a: number, b: number, c: number, lhs = "f(x)"): string {
  return `${lhs} = ${polynomialTex(a, b, c)}`;
}

/** TeX for ax^2 + bx + c = 0 with a clean right-hand side. */
export function equationTex(a: number, b: number, c: number, lhs = ""): string {
  return `${lhs ? `${lhs} = ` : ""}${polynomialTex(a, b, c)} = 0`;
}

/** Wraps a TeX number in parentheses when it is negative. */
export function parenTex(value: number, decimals = 3): string {
  const f = formatNumber(value, decimals);
  return value < 0 ? `(${f.tex})` : f.tex;
}

/** TeX for the discriminant substitution: b^2 - 4ac. */
export function discriminantTex(a: number, b: number, c: number): string {
  const b2 = b * b;
  const fourAC = 4 * a * c;
  const disc = b2 - fourAC;
  // Slider values move in quarter steps, so b^2, 4ac and the discriminant are exact to 4 decimals.
  const raw = (v: number) => formatNumber(v, 4).tex;
  const bBase = b < 0 ? `(${raw(b)})` : raw(b);
  const mid = `${formatNumber(b2, 4).tex} - ${parenTex(fourAC, 4)}`;
  return `\\Delta = b^2 - 4ac = ${bBase}^2 - 4(${raw(a)})(${raw(c)}) = ${mid} = ${formatNumber(disc, 4).tex}`;
}

/** TeX for the vertex coordinates, rounded for display. */
export function vertexTex(v: Vertex, decimals = 3): string {
  const fx = formatNumber(v.x, decimals);
  const fy = formatNumber(v.y, decimals);
  return `(${fx.approx ? "\\approx " : ""}${fx.tex},\\ ${fy.approx ? "\\approx " : ""}${fy.tex})`;
}
