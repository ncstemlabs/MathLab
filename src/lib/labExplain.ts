import { analyzeQuadratic, formatNumber, polynomialTex, type QuadraticAnalysis } from "./quadratic";
import type { Coeffs } from "./lab";

export type LabChange =
  | { kind: "init" }
  | { kind: "reset" }
  | { kind: "preset"; presetId: string; name: string; next: Coeffs }
  | { kind: "a" | "b" | "c"; prev: Coeffs; next: Coeffs };

/** Exact coefficient value (slider steps are quarters, so two decimals are exact). */
const num = (value: number) => formatNumber(value, 2).tex;

/** Readable approximation of a coordinate, for use inside parentheses. */
const coord = (value: number) => {
  const f = formatNumber(value, 2);
  return `\\approx ${f.tex}`;
};

/** TeX for "x = value" or "x \approx value". */
const xIs = (value: number) => {
  const f = formatNumber(value, 3);
  return `x ${f.approx ? "\\approx" : "="} ${f.tex}`;
};

/** Vertex coordinates such as (1, -4) or (\approx 0.33, \approx -0.11). */
const point = (x: number, y: number) => {
  const fx = formatNumber(x, 2);
  const fy = formatNumber(y, 2);
  return `(${fx.approx ? "\\approx " : ""}${fx.tex},\\ ${fy.approx ? "\\approx " : ""}${fy.tex})`;
};

/** Discriminants of quarter-step coefficients are multiples of 1/16, so four decimals are exact. */
const discNum = (value: number) => formatNumber(value, 4).tex;

const absNum = (value: number) => num(Math.abs(value));

function widthWord(absA: number): string {
  if (absA > 1 + 1e-9) return "narrower than $y = x^2$";
  if (absA < 1 - 1e-9) return "wider than $y = x^2$";
  return "the same width as $y = x^2$";
}

function widthComparison(absA: number): string {
  if (absA > 1 + 1e-9) return `$|a| = ${absNum(absA)} > 1$`;
  if (absA < 1 - 1e-9) return `$|a| = ${absNum(absA)} < 1$`;
  return "$|a| = 1$";
}

function vertexSentence(an: QuadraticAnalysis): string {
  if (!an.vertex || an.axis === null) return "";
  return `The vertex is at $${point(an.vertex.x, an.vertex.y)}$ and the axis of symmetry is $${xIs(an.axis)}$.`;
}

export function rootsSentence(an: QuadraticAnalysis): string {
  if (!an.isQuadratic) {
    if (an.rootKind === "linear") {
      return `Because $a = 0$, the graph is a straight line, not a parabola. It crosses the x-axis once, at $${xIs(an.roots[0])}$.`;
    }
    if (an.rootKind === "all") {
      return "Here $a = 0$, $b = 0$, and $c = 0$, so $f(x) = 0$ for every $x$: the graph is the horizontal line $y = 0$.";
    }
    return `With $a = 0$ and $b = 0$, $f(x) = ${num(an.c)}$ is a horizontal line. It never crosses the x-axis, so there are no roots.`;
  }
  switch (an.rootKind) {
    case "two":
      return `The discriminant is $\\Delta = ${discNum(an.discriminant)} > 0$, so the parabola crosses the x-axis twice, at $${xIs(an.roots[0])}$ and $${xIs(an.roots[1])}$.`;
    case "one":
      return `The discriminant is $\\Delta = 0$, so the parabola touches the x-axis exactly once, at $${xIs(an.roots[0])}$. This is one repeated real root.`;
    default:
      return `The discriminant is $\\Delta = ${discNum(an.discriminant)} < 0$, so the parabola never touches the x-axis. The equation has no real roots.`;
  }
}

function openingSentence(an: QuadraticAnalysis): string {
  if (!an.isQuadratic) return "";
  return an.opens === "up" ? "The parabola opens upward." : "The parabola opens downward.";
}

export function describeLabChange(change: LabChange, current: Coeffs): string {
  const { a, b, c } = current;
  const an = analyzeQuadratic(a, b, c);
  const equation = `$f(x) = ${polynomialTex(a, b, c)}$`;

  if (change.kind === "init" || change.kind === "reset") {
    return `This is the default example, ${equation}. ${openingSentence(an)} ${vertexSentence(an)} ${rootsSentence(an)}`;
  }

  if (change.kind === "preset") {
    const extra = an.isQuadratic && Math.abs(Math.abs(a) - 1) > 1e-9
      ? ` Because ${widthComparison(Math.abs(a))}, the parabola is ${widthWord(Math.abs(a))}.`
      : "";
    return `Preset: **${change.name}**. This sets $a = ${num(a)}$, $b = ${num(b)}$, and $c = ${num(c)}$, so ${equation}. ${openingSentence(an)}${extra} ${vertexSentence(an)} ${rootsSentence(an)}`;
  }

  const prev = change.prev;
  const prevAn = analyzeQuadratic(prev.a, prev.b, prev.c);

  if (change.kind === "a") {
    if (Math.abs(a) < 1e-9) {
      return `You set $a = 0$. The $x^2$ term disappears, so $f(x) = ${polynomialTex(a, b, c)}$ is the equation of a straight line, not a parabola. This is exactly why a quadratic equation needs $a \\ne 0$. ${rootsSentence(an)}`;
    }
    if (Math.abs(prev.a) < 1e-9) {
      return `Now $a = ${num(a)}$, so the $x^2$ term is back and the graph is a parabola again. ${openingSentence(an)} Because ${widthComparison(Math.abs(a))}, it is ${widthWord(Math.abs(a))}. ${vertexSentence(an)}`;
    }
    const prevDir = prev.a > 0 ? "upward" : "downward";
    const signSentence =
      Math.sign(a) === Math.sign(prev.a)
        ? `Both values are ${a > 0 ? "positive" : "negative"}, so the parabola still opens ${prevDir}.`
        : `The sign of $a$ changed from ${num(prev.a)} to ${num(a)}, so the parabola now opens ${a > 0 ? "upward" : "downward"} instead of ${prevDir}.`;
    const prevAbs = Math.abs(prev.a);
    const absA = Math.abs(a);
    let widthSentence: string;
    if (Math.abs(absA - prevAbs) < 1e-9) {
      widthSentence = `The width does not change: $|a| = ${absNum(absA)}$ still gives ${widthWord(absA)}.`;
    } else {
      widthSentence = `Because $|a|$ changed from ${absNum(prevAbs)} to ${absNum(absA)}, the parabola is now ${absA > prevAbs ? "narrower" : "wider"} than before. Since ${widthComparison(absA)}, it is ${widthWord(absA)}.`;
    }
    return `You changed $a$ from ${num(prev.a)} to ${num(a)}. ${signSentence} ${widthSentence} ${vertexSentence(an)}`;
  }

  if (change.kind === "b") {
    if (Math.abs(a) < 1e-9) {
      const slopeSentence =
        Math.abs(b) < 1e-9
          ? "The slope is now 0, so the line is horizontal."
          : b > 0
            ? "The slope is now positive, so the line rises from left to right."
            : "The slope is now negative, so the line falls from left to right.";
      return `With $a = 0$, $f(x) = ${polynomialTex(a, b, c)}$ is a line. Changing $b$ from ${num(prev.b)} to ${num(b)} changes its slope from ${num(prev.b)} to ${num(b)}. ${slopeSentence}`;
    }
    const axis = an.axis as number;
    const prevAxis = prevAn.axis as number;
    let shift: string;
    if (axis > prevAxis + 1e-9) shift = "This moves the axis to the right.";
    else if (axis < prevAxis - 1e-9) shift = "This moves the axis to the left.";
    else shift = "The axis stays in the same place.";
    const onAxis = Math.abs(b) < 1e-9 ? " With $b = 0$, the vertex sits on the y-axis." : "";
    return `You changed $b$ from ${num(prev.b)} to ${num(b)}. The axis of symmetry is $x = -\\dfrac{b}{2a}$. It moves from $${xIs(prevAxis)}$ to $${xIs(axis)}$. ${shift}${onAxis} The vertex is now at $${point(an.vertex!.x, an.vertex!.y)}$. The width and the y-intercept do not change.`;
  }

  // change.kind === "c"
  const direction = c > prev.c ? "up" : "down";
  const amount = Math.abs(c - prev.c);
  const shape =
    Math.abs(a) < 1e-9
      ? "The slope of the line does not change."
      : "The whole parabola shifts vertically. Its width, direction, and axis of symmetry do not change.";
  return `You changed $c$ from ${num(prev.c)} to ${num(c)}. The y-intercept moves ${direction} from $(0, ${num(prev.c)})$ to $(0, ${num(c)})$ — a vertical shift of ${num(amount)}. ${shape}`;
}

export function describeDiscriminant(a: number, b: number, c: number): string {
  const an = analyzeQuadratic(a, b, c);
  if (!an.isQuadratic) {
    return "When $a = 0$ the equation is not quadratic, so the discriminant test does not apply. A straight line can cross the x-axis at most once.";
  }
  if (an.rootKind === "two") {
    return `Because $\\Delta = ${discNum(an.discriminant)} > 0$, the parabola crosses the x-axis twice. The equation $ax^2 + bx + c = 0$ has two distinct real roots: $${xIs(an.roots[0])}$ and $${xIs(an.roots[1])}$.`;
  }
  if (an.rootKind === "one") {
    return `Because $\\Delta = 0$, the parabola touches the x-axis at exactly one point, its vertex $\\left(-\\dfrac{b}{2a}, 0\\right)$. The equation has one repeated real root: $${xIs(an.roots[0])}$.`;
  }
  return `Because $\\Delta = ${discNum(an.discriminant)} < 0$, the parabola never touches the x-axis. The equation $ax^2 + bx + c = 0$ has no real roots.`;
}

// Keep the helper referenced for future extensions.
void coord;
