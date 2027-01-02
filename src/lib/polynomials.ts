/* ==========================================================================
   Lesson 10: Polynomials — exact and numerical polynomial engine
   Coefficients are stored in ascending order: [a0, a1, a2, ...].
   ========================================================================== */

export type Poly = number[];

export const POLYNOMIAL_MAX_DEGREE = 8;

/* --------------------------------------------------------------------------
   Basic cleaning, parsing, and formatting
   -------------------------------------------------------------------------- */

function cleanCoefficient(value: number): number {
  if (!Number.isFinite(value)) return value;
  if (Math.abs(value) < 1e-12) return 0;
  const rounded = Math.round(value);
  if (Math.abs(value - rounded) < 1e-10 * Math.max(1, Math.abs(value))) return rounded;
  return value;
}

export function trimPoly(coeffs: number[]): Poly {
  const cleaned = coeffs.map(cleanCoefficient);
  while (cleaned.length > 1 && Math.abs(cleaned[cleaned.length - 1]) < 1e-11) {
    cleaned.pop();
  }
  if (cleaned.length === 0) return [0];
  if (cleaned.length === 1 && Math.abs(cleaned[0]) < 1e-11) return [0];
  return cleaned;
}

export function isZeroCoeff(value: number): boolean {
  return Math.abs(value) < 1e-11;
}

export function isZeroPolynomial(poly: Poly): boolean {
  return poly.every(isZeroCoeff);
}

export function polyDegree(poly: Poly): number {
  const p = trimPoly(poly);
  return isZeroPolynomial(p) ? -1 : p.length - 1;
}

export function leadingCoefficient(poly: Poly): number {
  const p = trimPoly(poly);
  if (isZeroPolynomial(p)) return 0;
  return p[p.length - 1];
}

export function nonzeroTermCount(poly: Poly): number {
  return trimPoly(poly).filter((coefficient) => !isZeroCoeff(coefficient)).length;
}

export function formatNumber(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return "undefined";
  if (Math.abs(value) < 1e-10) return "0";
  const rounded = Math.round(value);
  if (Math.abs(value - rounded) < 1e-9 * Math.max(1, Math.abs(value))) return String(rounded);
  const abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-6)) {
    return value.toExponential(5).replace(/\.?0+e/, "e");
  }
  let text = value.toFixed(maxDecimals);
  text = text.replace(/0+$/, "").replace(/\.$/, "");
  return text === "-0" ? "0" : text;
}

export function formatApprox(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return "undefined";
  if (Math.abs(value) < 5 * 10 ** -(decimals + 1)) return "0";
  let text = value.toFixed(decimals);
  text = text.replace(/0+$/, "").replace(/\.$/, "");
  return text === "-0" ? "0" : text;
}

function formatAbsTermLatex(absCoefficient: number, exponent: number): string {
  if (exponent === 0) return formatNumber(absCoefficient);
  const coefficientText = Math.abs(absCoefficient - 1) < 1e-10 ? "" : formatNumber(absCoefficient);
  const variable = exponent === 1 ? "x" : `x^{${exponent}}`;
  return `${coefficientText}${variable}`;
}

export function formatPolynomialLatex(poly: Poly): string {
  const p = trimPoly(poly);
  if (isZeroPolynomial(p)) return "0";
  let latex = "";
  let first = true;
  for (let exponent = p.length - 1; exponent >= 0; exponent -= 1) {
    const coefficient = p[exponent];
    if (isZeroCoeff(coefficient)) continue;
    const negative = coefficient < 0;
    const body = formatAbsTermLatex(Math.abs(coefficient), exponent);
    if (first) {
      latex += negative ? `-${body}` : body;
      first = false;
    } else {
      latex += ` ${negative ? "-" : "+"} ${body}`;
    }
  }
  return latex || "0";
}

export function formatFactorLatex(poly: Poly): string {
  const p = trimPoly(poly);
  const latex = formatPolynomialLatex(p);
  return nonzeroTermCount(p) > 1 ? `(${latex})` : latex;
}

export function formatPowerFactorLatex(poly: Poly, count: number): string {
  const base = trimPoly(poly).length > 2 || nonzeroTermCount(poly) > 1 ? `(${formatPolynomialLatex(poly)})` : formatPolynomialLatex(poly);
  if (count <= 1) return base;
  if (nonzeroTermCount(poly) === 1) return `${base}^{${count}}`;
  return `(${formatPolynomialLatex(poly)})^{${count}}`;
}

export function degreeKind(degree: number): string {
  if (degree < 0) return "zero polynomial";
  if (degree === 0) return "constant";
  if (degree === 1) return "linear";
  if (degree === 2) return "quadratic";
  if (degree === 3) return "cubic";
  if (degree === 4) return "quartic";
  if (degree === 5) return "quintic";
  return `degree ${degree}`;
}

export function degreeLabel(poly: Poly): string {
  const degree = polyDegree(poly);
  if (degree < 0) return "Zero polynomial · degree undefined";
  return `Degree ${degree} · ${degreeKind(degree)}`;
}

export function termCountLabel(poly: Poly): string {
  const count = nonzeroTermCount(poly);
  if (isZeroPolynomial(poly)) return "Zero polynomial · no nonzero terms";
  if (count === 1) return "1 term · monomial";
  if (count === 2) return "2 terms · binomial";
  if (count === 3) return "3 terms · trinomial";
  return `${count} terms · polynomial`;
}

/* --------------------------------------------------------------------------
   Input parsing for whole polynomials and individual coefficients/exponents
   -------------------------------------------------------------------------- */

export type ParsePolynomialResult =
  | { ok: true; poly: Poly }
  | { ok: false; error: string };

export interface ParsePolynomialOptions {
  maxDegree?: number;
}

export function parsePolynomial(
  input: string,
  options: ParsePolynomialOptions = {},
): ParsePolynomialResult {
  const maxDegree = options.maxDegree ?? POLYNOMIAL_MAX_DEGREE;
  const normalized = input
    .trim()
    .replace(/[−–]/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/X/g, "x");
  if (/\d\s+(?=\d|\.\d)|\.\s+\d/.test(normalized)) {
    return {
      ok: false,
      error: "Separate terms with + or −, and write each number without spaces inside it.",
    };
  }
  const compact = normalized.replace(/\s+/g, "");
  if (!compact) return { ok: false, error: "Enter a polynomial expression in x." };

  const coefficients = new Map<number, number>();
  let index = 0;
  let firstTerm = true;

  const addTerm = (coefficient: number, exponent: number) => {
    coefficients.set(exponent, (coefficients.get(exponent) ?? 0) + coefficient);
  };

  const unexpected = (char: string): ParsePolynomialResult => {
    if (char === "/") {
      return {
        ok: false,
        error: "Division by a variable or expression is not allowed in a polynomial.",
      };
    }
    if (char === "(" || char === ")") {
      return {
        ok: false,
        error: "Enter the polynomial in expanded standard form without parentheses.",
      };
    }
    if (/[a-zA-Z]/.test(char)) {
      return {
        ok: false,
        error: "Only the variable x is allowed. A polynomial in one variable cannot contain other variables.",
      };
    }
    return {
      ok: false,
      error: `Unexpected character “${char}”. Use terms such as 3x^2 - 2x + 1.`,
    };
  };

  while (index < compact.length) {
    let sign = 1;
    if (firstTerm) {
      if (compact[index] === "+") index += 1;
      else if (compact[index] === "-") {
        sign = -1;
        index += 1;
      }
      if (index >= compact.length) {
        return { ok: false, error: "A polynomial term is missing after the sign." };
      }
    } else {
      const separator = compact[index];
      if (separator === "+") index += 1;
      else if (separator === "-") {
        sign = -1;
        index += 1;
      } else {
        if (separator === "*") {
          return { ok: false, error: "Use * only between a coefficient and x, as in 2*x^2." };
        }
        return unexpected(separator);
      }
      if (index >= compact.length) {
        return { ok: false, error: "A polynomial term is missing after the + or - sign." };
      }
    }

    let coefficientText = "";
    const numberMatch = /^(\d+(?:\.\d*)?|\.\d+)/.exec(compact.slice(index));
    if (numberMatch) {
      coefficientText = numberMatch[0];
      index += coefficientText.length;
      if (compact[index] === ".") {
        return { ok: false, error: "A coefficient can contain only one decimal point." };
      }
    }

    if (compact[index] === "*") {
      if (!coefficientText) {
        return { ok: false, error: "Use * only between a coefficient and x, as in 2*x^2." };
      }
      index += 1;
      if (compact[index] !== "x") {
        return { ok: false, error: "After * write x. A polynomial term has the form coefficient · x^whole number." };
      }
    }

    if (compact[index] === "x") {
      index += 1;
      let exponent = 1;
      if (compact[index] === "^") {
        index += 1;
        if (index >= compact.length) {
          return { ok: false, error: "Write a non-negative whole-number exponent after ^." };
        }
        if (compact[index] === "-") {
          return {
            ok: false,
            error: "Exponents cannot be negative in a polynomial. Use a non-negative whole number.",
          };
        }
        if (compact[index] === "+") index += 1;
        if (compact[index] === "(" || compact[index] === ".") {
          return {
            ok: false,
            error: "Exponents must be non-negative whole numbers. Fractional exponents are not allowed in a polynomial.",
          };
        }
        const exponentMatch = /^\d+/.exec(compact.slice(index));
        if (!exponentMatch) {
          return { ok: false, error: "Write a non-negative whole-number exponent after ^." };
        }
        const exponentText = exponentMatch[0];
        index += exponentText.length;
        if (compact[index] === "." || compact[index] === "/" || compact[index] === "(") {
          return {
            ok: false,
            error: "Exponents must be non-negative whole numbers. Fractional exponents are not allowed in a polynomial.",
          };
        }
        exponent = Number(exponentText);
        if (!Number.isSafeInteger(exponent)) {
          return { ok: false, error: "That exponent is too large for this lesson." };
        }
        if (exponent > maxDegree) {
          return { ok: false, error: `Use exponents from 0 to ${maxDegree} in this explorer.` };
        }
      } else if (compact[index] === "/") {
        return {
          ok: false,
          error: "Division by a variable is not allowed in a polynomial.",
        };
      }

      if (index < compact.length && compact[index] !== "+" && compact[index] !== "-") {
        const next = compact[index];
        if (next === "*") {
          return { ok: false, error: "Write the coefficient before x, as in 3x^2." };
        }
        return unexpected(next);
      }

      const coefficient = coefficientText ? Number(coefficientText) : 1;
      if (!Number.isFinite(coefficient)) {
        return { ok: false, error: "That coefficient is not a valid number." };
      }
      addTerm(sign * coefficient, exponent);
    } else {
      if (!coefficientText) {
        return unexpected(compact[index]);
      }
      if (index < compact.length && compact[index] !== "+" && compact[index] !== "-") {
        const next = compact[index];
        if (next === "^") {
          return { ok: false, error: "Only x can carry an exponent in a polynomial." };
        }
        return unexpected(next);
      }
      addTerm(sign * Number(coefficientText), 0);
    }

    firstTerm = false;
  }

  if (coefficients.size === 0) {
    return { ok: false, error: "Enter a polynomial expression in x." };
  }
  const highest = Math.max(...coefficients.keys());
  const result: Poly = Array.from({ length: highest + 1 }, (_, exponent) => coefficients.get(exponent) ?? 0);
  return { ok: true, poly: trimPoly(result) };
}

export function parseDecimalInput(
  raw: string,
): { ok: true; value: number } | { ok: false; error: string } {
  const token = raw.trim().replace(/[−–]/g, "-");
  if (!token) return { ok: false, error: "Enter a number." };
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)) {
    return {
      ok: false,
      error: "Enter a decimal number, such as 2, -3, or 0.5. Fractions and other symbols are not allowed.",
    };
  }
  const value = Number(token);
  if (!Number.isFinite(value)) return { ok: false, error: "That number is not valid." };
  return { ok: true, value };
}

export function parseExponentInput(
  raw: string,
  maxDegree = POLYNOMIAL_MAX_DEGREE,
): { ok: true; value: number } | { ok: false; error: string } {
  const token = raw.trim();
  if (!token) return { ok: false, error: "Enter a whole-number exponent." };
  if (token.startsWith("-")) {
    return { ok: false, error: "Exponents cannot be negative. Use 0, 1, 2, …" };
  }
  if (!/^\+?\d+$/.test(token)) {
    return { ok: false, error: "Exponents must be whole numbers. Decimals and fractions are not allowed." };
  }
  const value = Number(token.replace("+", ""));
  if (!Number.isSafeInteger(value)) return { ok: false, error: "That exponent is too large." };
  if (value > maxDegree) {
    return { ok: false, error: `Use an exponent from 0 to ${maxDegree}.` };
  }
  return { ok: true, value };
}

/* --------------------------------------------------------------------------
   Core arithmetic
   -------------------------------------------------------------------------- */

export function addPoly(a: Poly, b: Poly): Poly {
  const length = Math.max(a.length, b.length);
  const result: Poly = [];
  for (let i = 0; i < length; i += 1) result.push((a[i] ?? 0) + (b[i] ?? 0));
  return trimPoly(result);
}

export function subtractPoly(a: Poly, b: Poly): Poly {
  const length = Math.max(a.length, b.length);
  const result: Poly = [];
  for (let i = 0; i < length; i += 1) result.push((a[i] ?? 0) - (b[i] ?? 0));
  return trimPoly(result);
}

export function negatePoly(poly: Poly): Poly {
  return trimPoly(poly.map((coefficient) => -coefficient));
}

export function multiplyPoly(a: Poly, b: Poly): Poly {
  if (isZeroPolynomial(a) || isZeroPolynomial(b)) return [0];
  const result = Array(a.length + b.length - 1).fill(0) as number[];
  for (let i = 0; i < a.length; i += 1) {
    for (let j = 0; j < b.length; j += 1) {
      result[i + j] += a[i] * b[j];
    }
  }
  return trimPoly(result);
}

export function evaluatePoly(poly: Poly, x: number): number {
  let value = 0;
  for (let i = poly.length - 1; i >= 0; i -= 1) value = value * x + poly[i];
  return value === 0 ? 0 : value;
}

export function derivativePoly(poly: Poly): Poly {
  const p = trimPoly(poly);
  if (p.length <= 1) return [0];
  const result: Poly = [];
  for (let i = 1; i < p.length; i += 1) result.push(p[i] * i);
  return trimPoly(result);
}

export function polyEqual(a: Poly, b: Poly, tolerance = 1e-8): boolean {
  const pa = trimPoly(a);
  const pb = trimPoly(b);
  const length = Math.max(pa.length, pb.length);
  for (let i = 0; i < length; i += 1) {
    const av = pa[i] ?? 0;
    const bv = pb[i] ?? 0;
    if (Math.abs(av - bv) > tolerance * Math.max(1, Math.abs(av), Math.abs(bv))) return false;
  }
  return true;
}

/* --------------------------------------------------------------------------
   Factoring
   -------------------------------------------------------------------------- */

export interface PolyFactor {
  coeffs: Poly;
  latex: string;
  kind: "linear" | "quadratic" | "polynomial";
  note?: string;
}

export interface FactorStep {
  title: string;
  detail: string;
  latex?: string;
}

export interface FactorResult {
  status: "zero" | "constant" | "factored" | "unsupported";
  original: Poly;
  constantFactor: number;
  factors: PolyFactor[];
  steps: FactorStep[];
  factoredLatex: string;
  pattern: string;
  completeOverRationals: boolean;
  scopeNote: string;
  verification: {
    expanded: Poly;
    matches: boolean;
  };
}

interface Fraction {
  num: number;
  den: number;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

export function reduceFraction(num: number, den: number): Fraction {
  if (den === 0) return { num: Number.NaN, den: 0 };
  let n = Math.round(num);
  let d = Math.round(den);
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcdInt(n, d) || 1;
  return { num: n / g, den: d / g };
}

function formatRationalLatex(num: number, den: number): string {
  const reduced = reduceFraction(num, den);
  if (reduced.den === 1) return String(reduced.num);
  const sign = reduced.num < 0 ? "-" : "";
  return `${sign}\\dfrac{${Math.abs(reduced.num)}}{${reduced.den}}`;
}

function formatIntegerTermLatex(coefficient: number, exponent: number): string {
  return formatAbsTermLatex(Math.abs(coefficient), exponent);
}

function linearFactorFromRoot(root: Fraction): Poly {
  // Factor (den·x − num) has root num/den.
  return trimPoly([-root.num, root.den]);
}

function scaleToIntegers(
  poly: Poly,
  maxDecimals = 6,
): { ints: number[]; scale: number } | null {
  const p = trimPoly(poly);
  for (let places = 0; places <= maxDecimals; places += 1) {
    const scale = 10 ** places;
    const scaled = p.map((coefficient) => coefficient * scale);
    if (scaled.every((value) => Math.abs(value - Math.round(value)) <= 1e-7 * Math.max(1, Math.abs(value)))) {
      return { ints: scaled.map((value) => (Math.round(value) === 0 ? 0 : Math.round(value))), scale };
    }
  }
  return null;
}

function positiveDivisors(value: number): number[] {
  const n = Math.abs(Math.round(value));
  if (n === 0) return [];
  const divisors: number[] = [];
  const limit = Math.floor(Math.sqrt(n));
  for (let d = 1; d <= limit; d += 1) {
    if (n % d === 0) {
      divisors.push(d);
      const partner = n / d;
      if (partner !== d) divisors.push(partner);
    }
  }
  divisors.sort((a, b) => a - b);
  return divisors;
}

function rationalRootCandidates(
  intPoly: number[],
): { candidates: Fraction[]; complete: boolean } {
  const poly = trimPoly(intPoly).map((value) => Math.round(value));
  const degree = poly.length - 1;
  if (degree < 1) return { candidates: [], complete: true };
  const constant = Math.round(poly[0]);
  const leading = Math.round(poly[poly.length - 1]);
  const candidateMap = new Map<string, Fraction>();
  if (constant === 0) {
    candidateMap.set("0/1", { num: 0, den: 1 });
  }
  if (Math.abs(constant) > 1e8 || Math.abs(leading) > 1e8) {
    return { candidates: constant === 0 ? [{ num: 0, den: 1 }] : [], complete: false };
  }
  const numerators = constant === 0 ? [1] : positiveDivisors(constant);
  const denominators = positiveDivisors(leading);
  if (numerators.length * denominators.length > 1500) {
    return { candidates: constant === 0 ? [{ num: 0, den: 1 }] : [], complete: false };
  }
  const pushCandidate = (num: number, den: number) => {
    const reduced = reduceFraction(num, den);
    candidateMap.set(`${reduced.num}/${reduced.den}`, reduced);
  };
  if (constant !== 0) {
    for (const p of numerators) {
      for (const q of denominators) {
        pushCandidate(p, q);
        pushCandidate(-p, q);
      }
    }
  }
  const candidates = [...candidateMap.values()].sort((a, b) => a.num / a.den - b.num / b.den);
  return { candidates, complete: true };
}

function isExactRationalRoot(intPoly: number[], root: Fraction): boolean {
  const p = trimPoly(intPoly).map((value) => BigInt(Math.round(value)));
  const n = p.length - 1;
  if (n < 1) return false;
  const numerator = BigInt(root.num);
  const denominator = BigInt(root.den);
  let sum = 0n;
  for (let i = 0; i <= n; i += 1) {
    if (p[i] === 0n) continue;
    sum += p[i] * numerator ** BigInt(i) * denominator ** BigInt(n - i);
  }
  return sum === 0n;
}

function divideIntByLinearFactor(
  intPoly: number[],
  root: Fraction,
): Poly | null {
  const p = trimPoly(intPoly).map((value) => Math.round(value));
  const degree = p.length - 1;
  if (degree < 1) return null;
  const descending = [...p].reverse();
  const c = root.num / root.den;
  const synthetic = [descending[0]];
  for (let i = 1; i < descending.length; i += 1) {
    synthetic.push(descending[i] + c * synthetic[synthetic.length - 1]);
  }
  const remainder = synthetic[synthetic.length - 1];
  if (Math.abs(remainder) > 1e-6) return null;
  const rawQuotient = synthetic.slice(0, -1).reverse().map((value) => value / root.den);
  if (rawQuotient.some((value) => Math.abs(value - Math.round(value)) > 1e-6)) return null;
  return trimPoly(rawQuotient.map((value) => Math.round(value)));
}

function makeFactorObject(
  coeffs: Poly,
  kind: PolyFactor["kind"],
  note?: string,
): PolyFactor {
  const clean = trimPoly(coeffs);
  return {
    coeffs: clean,
    latex: formatFactorLatex(clean),
    kind,
    note,
  };
}

interface FactorFlags {
  grouping: boolean;
  differenceSquares: boolean;
  perfectSquare: boolean;
  irreducibleReal: boolean;
  irreducibleRational: boolean;
  cubicIrreducible: boolean;
  incomplete: boolean;
  monomial: boolean;
}

function emptyFactorFlags(): FactorFlags {
  return {
    grouping: false,
    differenceSquares: false,
    perfectSquare: false,
    irreducibleReal: false,
    irreducibleRational: false,
    cubicIrreducible: false,
    incomplete: false,
    monomial: false,
  };
}

function addQuadraticFactor(
  quadratic: Poly,
  factors: PolyFactor[],
  steps: FactorStep[],
  flags: FactorFlags,
): void {
  const q = trimPoly(quadratic);
  const [c, b, a] = [q[0] ?? 0, q[1] ?? 0, q[2] ?? 0];
  const discriminant = b * b - 4 * a * c;
  const qLatex = formatPolynomialLatex(q);

  if (discriminant < 0) {
    factors.push(makeFactorObject(q, "quadratic", "No real roots"));
    flags.irreducibleReal = true;
    steps.push({
      title: "Check the quadratic factor",
      detail: `The discriminant is ${discriminant}, which is negative. Therefore ${qLatex} has no real roots and is irreducible over the real numbers.`,
      latex: `\\Delta = b^{2} - 4ac = (${formatNumber(b)})^{2} - 4(${formatNumber(a)})(${formatNumber(c)}) = ${discriminant} < 0`,
    });
    return;
  }

  if (discriminant === 0) {
    const root = reduceFraction(-b, 2 * a);
    const linear = linearFactorFromRoot(root);
    const check = multiplyPoly(linear, linear);
    const validSquare = polyEqual(check, q);
    factors.push(makeFactorObject(linear, "linear"));
    factors.push(makeFactorObject(linear, "linear"));
    if (validSquare) flags.perfectSquare = true;
    steps.push({
      title: "Factor the quadratic using its discriminant",
      detail: `The discriminant is ${discriminant} = 0, so there is one repeated rational root, x = ${formatRationalLatex(root.num, root.den)}. The quadratic is a perfect-square trinomial.`,
      latex: `\\Delta = (${formatNumber(b)})^{2} - 4(${formatNumber(a)})(${formatNumber(c)}) = 0, \\qquad ${qLatex} = ${formatPowerFactorLatex(linear, 2)}`,
    });
    return;
  }

  const squareRoot = Math.sqrt(discriminant);
  if (Number.isInteger(squareRoot)) {
    const rootOne = reduceFraction(-b + squareRoot, 2 * a);
    const rootTwo = reduceFraction(-b - squareRoot, 2 * a);
    const roots = [rootOne, rootTwo].sort((r1, r2) => r1.num / r1.den - r2.num / r2.den);
    const linearOne = linearFactorFromRoot(roots[0]);
    const linearTwo = linearFactorFromRoot(roots[1]);
    const product = multiplyPoly(linearOne, linearTwo);
    const valid = polyEqual(product, q);
    factors.push(makeFactorObject(linearOne, "linear"));
    factors.push(makeFactorObject(linearTwo, "linear"));
    const isDifferenceOfSquares = b === 0 && c < 0;
    if (isDifferenceOfSquares && valid) flags.differenceSquares = true;
    steps.push({
      title: "Factor the quadratic using its discriminant",
      detail: `The discriminant is ${discriminant} = ${squareRoot}^{2}, a perfect square, so the roots are rational: x = ${formatRationalLatex(roots[0].num, roots[0].den)} and x = ${formatRationalLatex(roots[1].num, roots[1].den)}.`,
      latex: `\\Delta = (${formatNumber(b)})^{2} - 4(${formatNumber(a)})(${formatNumber(c)}) = ${discriminant}${isDifferenceOfSquares && valid ? " \\quad (\\text{difference of squares})" : ""}`,
    });
    if (isDifferenceOfSquares && valid) {
      steps.push({
        title: "Recognise the difference of squares",
        detail: "The quadratic has a square leading term, a square constant term, and no x term. It factors as a difference of squares.",
        latex: `${qLatex} = ${formatFactorLatex(linearOne)}${formatFactorLatex(linearTwo)}`,
      });
    }
  } else {
    factors.push(makeFactorObject(q, "quadratic", "Irreducible over the rationals"));
    flags.irreducibleRational = true;
    steps.push({
      title: "Check whether the quadratic has rational factors",
      detail: `The discriminant is ${discriminant}, which is positive but not a perfect square. The roots are real but irrational, so ${qLatex} is irreducible over the rational numbers. Over the real numbers it factors into linear factors with irrational coefficients.`,
      latex: `x = \\dfrac{${-b} \\pm \\sqrt{${discriminant}}}{${2 * a}}`,
    });
  }
}

function tryGroupingCubic(
  cubic: Poly,
  factors: PolyFactor[],
  steps: FactorStep[],
  flags: FactorFlags,
): boolean {
  if (cubic.length !== 4) return false;
  const [d, c, b, a] = cubic;
  if ([a, b, c, d].some((value) => isZeroCoeff(value))) return false;
  if (![a, b, c, d].every((value) => Math.abs(value - Math.round(value)) < 1e-8)) return false;
  const ai = Math.round(a);
  const bi = Math.round(b);
  const ci = Math.round(c);
  const di = Math.round(d);
  const g1 = gcdInt(ai, bi);
  const g2 = gcdInt(ci, di);
  if (g1 === 0 || g2 === 0) return false;
  const u1 = ai / g1;
  const v1 = bi / g1;
  const u2 = ci / g2;
  const v2 = di / g2;
  if (u1 !== u2 || v1 !== v2) return false;
  const linear = trimPoly([v1, u1]);
  const quadratic = trimPoly([g2, 0, g1]);
  const check = multiplyPoly(linear, quadratic);
  if (!polyEqual(check, cubic)) return false;
  const cubed = formatPolynomialLatex(cubic);
  const linearLatex = formatFactorLatex(linear);
  const quadraticLatex = formatFactorLatex(quadratic);
  const firstCoefficient = g1 === 1 ? "" : formatNumber(g1);
  const secondCoefficient = g2 === 1 ? "" : formatNumber(g2);
  flags.grouping = true;
  steps.push({
    title: "Factor by grouping",
    detail: `Group the first two terms and the last two terms. Factor out the greatest common factor of each group. Both groups then share the common binomial factor ${formatPolynomialLatex(linear)}.`,
    latex: `${cubed} = ${firstCoefficient}x^{2}${linearLatex} + ${secondCoefficient}${linearLatex} = ${linearLatex}${quadraticLatex}`,
  });
  factors.push(makeFactorObject(linear, "linear"));
  const [qc, qb, qa] = quadratic;
  if (qa === 0) return true;
  if (quadratic.length === 3) {
    // The quadratic quotient should be primitive; factor it with the quadratic routine.
    addQuadraticFactor(quadratic, factors, steps, flags);
  } else if (qb === 0 && qc === 0) {
    factors.push(makeFactorObject(quadratic, "quadratic"));
  } else {
    factors.push(makeFactorObject(quadratic, "quadratic"));
  }
  return true;
}

function factorPrimitivePolynomial(
  primitive: Poly,
  factors: PolyFactor[],
  steps: FactorStep[],
  flags: FactorFlags,
): boolean {
  const q = trimPoly(primitive);
  const degree = polyDegree(q);
  if (degree <= 0) return true;
  if (degree === 1) {
    factors.push(makeFactorObject(q, "linear"));
    return true;
  }
  if (degree === 2) {
    addQuadraticFactor(q, factors, steps, flags);
    return true;
  }

  if (degree === 3 && tryGroupingCubic(q, factors, steps, flags)) {
    return true;
  }

  let remaining = q.slice();
  let searchComplete = true;
  let extractedAny = false;

  while (polyDegree(remaining) > 2) {
    const { candidates, complete } = rationalRootCandidates(remaining);
    if (!complete) {
      searchComplete = false;
      break;
    }
    let chosen: Fraction | null = null;
    for (const candidate of candidates) {
      if (isExactRationalRoot(remaining, candidate)) {
        chosen = candidate;
        break;
      }
    }
    if (!chosen) break;
    const before = remaining.slice();
    const quotient = divideIntByLinearFactor(remaining, chosen);
    if (!quotient) break;
    const linear = linearFactorFromRoot(chosen);
    factors.push(makeFactorObject(linear, "linear"));
    steps.push({
      title: "Use the Rational Root Theorem",
      detail: `x = ${formatRationalLatex(chosen.num, chosen.den)} is a rational zero, so ${formatPolynomialLatex(linear)} is a factor. Dividing leaves a polynomial of degree ${polyDegree(quotient)}.`,
      latex: `${formatPolynomialLatex(before)} = ${formatFactorLatex(linear)}${formatFactorLatex(quotient)}`,
    });
    remaining = quotient;
    extractedAny = true;
    // Continue: the same root can appear again, and new candidates come from the quotient.
  }

  const remainingDegree = polyDegree(remaining);
  if (remainingDegree === 0) return true;
  if (remainingDegree === 1) {
    factors.push(makeFactorObject(remaining, "linear"));
    return true;
  }
  if (remainingDegree === 2) {
    addQuadraticFactor(remaining, factors, steps, flags);
    return true;
  }

  if (remainingDegree === 3 && searchComplete) {
    factors.push(makeFactorObject(remaining, "polynomial", "Irreducible over the rationals"));
    flags.cubicIrreducible = true;
    steps.push({
      title: "Check for further rational roots",
      detail: `No rational zero remains. A cubic with rational coefficients that has no rational zero is irreducible over the rational numbers, so ${formatPolynomialLatex(remaining)} is an irreducible cubic factor over the rationals. Over the real numbers it can still split into linear factors.`,
    });
    return true;
  }

  factors.push(makeFactorObject(remaining, "polynomial", "Not fully factored by this tool"));
  flags.incomplete = true;
  steps.push({
    title: "Stop without claiming a complete factorization",
    detail: extractedAny
      ? `No more rational roots were found for the remaining degree-${remainingDegree} factor. It may still factor into lower-degree factors with irrational coefficients, so this is a partial factorization only.`
      : `No rational root was found for this degree-${remainingDegree} polynomial, and it may still factor into lower-degree factors. This explorer does not claim the factorization is complete.`,
    latex: formatPolynomialLatex(remaining),
  });
  return false;
}

function joinFactorsLatex(constantFactor: number, factors: PolyFactor[]): string {
  const groups: { poly: Poly; count: number }[] = [];
  for (const factor of factors) {
    const existing = groups.find(
      (group) => group.poly.length === factor.coeffs.length && group.poly.every((value, index) => Math.abs(value - factor.coeffs[index]) < 1e-9),
    );
    if (existing) existing.count += 1;
    else groups.push({ poly: factor.coeffs, count: 1 });
  }
  const factorLatex = groups
    .map((group) => formatPowerFactorLatex(group.poly, group.count))
    .join("");
  const isMinusOne = Math.abs(constantFactor + 1) < 1e-9;
  const isOne = Math.abs(constantFactor - 1) < 1e-9;
  if (!factorLatex) return formatNumber(constantFactor);
  if (isOne) return factorLatex;
  if (isMinusOne) return `-${factorLatex}`;
  return `${formatNumber(constantFactor)}${factorLatex}`;
}

export function factorPolynomial(polyInput: Poly): FactorResult {
  const original = trimPoly(polyInput);
  const degree = polyDegree(original);

  if (degree < 0) {
    return {
      status: "zero",
      original,
      constantFactor: 0,
      factors: [],
      steps: [
        {
          title: "Zero polynomial",
          detail: "Every coefficient is zero. The zero polynomial has undefined degree and no unique factorization into nonconstant polynomial factors.",
        },
      ],
      factoredLatex: "0",
      pattern: "Zero polynomial",
      completeOverRationals: true,
      scopeNote: "The zero polynomial is not assigned a unique factorization.",
      verification: { expanded: [0], matches: true },
    };
  }

  if (degree === 0) {
    const constant = original[0];
    return {
      status: "constant",
      original,
      constantFactor: constant,
      factors: [],
      steps: [
        {
          title: "Constant polynomial",
          detail: "A nonzero constant has degree 0 and no variable factors. Its only polynomial factorization is a constant times 1.",
        },
      ],
      factoredLatex: formatNumber(constant),
      pattern: "Constant polynomial",
      completeOverRationals: true,
      scopeNote: "A nonzero constant has no nonconstant polynomial factors.",
      verification: { expanded: [constant], matches: true },
    };
  }

  const scaled = scaleToIntegers(original);
  if (!scaled) {
    return {
      status: "unsupported",
      original,
      constantFactor: 1,
      factors: [],
      steps: [
        {
          title: "Factoring is not available for this input",
          detail: "This factor laboratory works with coefficients that have at most six decimal places. No factorization is claimed for this input.",
        },
      ],
      factoredLatex: formatPolynomialLatex(original),
      pattern: "Not factored",
      completeOverRationals: false,
      scopeNote: "No factorization claim is made for this input.",
      verification: { expanded: original, matches: true },
    };
  }

  // Numerical content and the largest common power of x.
  const ints = scaled.ints;
  let content = 0;
  for (const value of ints) content = gcdInt(content, Math.abs(value));
  if (content === 0) content = 1;
  const sign = original[degree] < 0 ? -1 : 1;
  const constantFactor = (sign * content) / scaled.scale;
  let minDegree = 0;
  while (minDegree < ints.length && ints[minDegree] === 0) minDegree += 1;
  // Divide by the numerical content and remove x^minDegree. The sign keeps the remaining leading coefficient positive.
  const remainingInts = trimPoly(
    ints.slice(minDegree).map((value) => Math.round((value / content) * sign)),
  ).map((value) => Math.round(value));
  const quotient = trimPoly(remainingInts);

  const factors: PolyFactor[] = [];
  const steps: FactorStep[] = [];
  const flags = emptyFactorFlags();

  for (let i = 0; i < minDegree; i += 1) {
    factors.push(makeFactorObject([0, 1], "linear"));
  }

  const gcfDisplay = (() => {
    const coefficientPart =
      Math.abs(Math.abs(constantFactor) - 1) < 1e-9
        ? constantFactor < 0 ? "-" : ""
        : formatNumber(constantFactor);
    if (minDegree === 0) return coefficientPart || "1";
    const variable = minDegree === 1 ? "x" : `x^{${minDegree}}`;
    return `${coefficientPart}${variable}`;
  })();
  const hasNontrivialGcf = minDegree > 0 || Math.abs(Math.abs(constantFactor) - 1) > 1e-9;
  if (hasNontrivialGcf) {
    const quotientText =
      polyDegree(quotient) === 0
        ? ""
        : nonzeroTermCount(quotient) > 1
          ? `(${formatPolynomialLatex(quotient)})`
          : formatPolynomialLatex(quotient);
    steps.push({
      title: "Factor out the greatest common factor",
      detail:
        polyDegree(quotient) === 0
          ? `The greatest common factor of all the terms is ${gcfDisplay}, which accounts for the whole expression.`
          : `The greatest common factor of the terms is ${gcfDisplay}. Factoring it out leaves a polynomial with no common numerical factor and no remaining common power of x.`,
      latex: `${formatPolynomialLatex(original)} = ${gcfDisplay}${quotientText}`,
    });
  } else {
    steps.push({
      title: "Look for a common factor",
      detail: "The terms share no common factor other than 1, and the constant term is nonzero, so there is no common x factor.",
    });
  }

  if (minDegree > 0 && degree === minDegree) flags.monomial = true;

  let completeOverRationals = true;
  if (polyDegree(quotient) >= 1) {
    completeOverRationals = factorPrimitivePolynomial(quotient, factors, steps, flags);
  }

  const expandedCheck = factors.reduce(
    (product, factor) => multiplyPoly(product, factor.coeffs),
    [constantFactor] as Poly,
  );
  const matches = polyEqual(expandedCheck, original, 1e-6);
  const joinedFactoredLatex = joinFactorsLatex(constantFactor, factors);
  const factoredLatex =
    !completeOverRationals &&
    factors.length === 1 &&
    factors[0].kind === "polynomial" &&
    Math.abs(constantFactor - 1) < 1e-9
      ? formatPolynomialLatex(original)
      : joinedFactoredLatex;

  let pattern = "Linear factors";
  if (!completeOverRationals) {
    pattern = "Partial factorization";
  } else if (flags.monomial) {
    pattern = "Monomial · greatest common factor";
  } else {
    const initialQuotientDegree = polyDegree(quotient);
    const isIntegerSquare = (value: number): boolean => {
      if (value < 0 || !Number.isInteger(value)) return false;
      const root = Math.round(Math.sqrt(value));
      return root * root === value;
    };
    const topDifferenceSquares =
      minDegree === 0 &&
      initialQuotientDegree > 2 &&
      initialQuotientDegree % 2 === 0 &&
      quotient.length === initialQuotientDegree + 1 &&
      quotient[initialQuotientDegree] > 0 &&
      quotient[0] < 0 &&
      isIntegerSquare(quotient[initialQuotientDegree]) &&
      isIntegerSquare(-quotient[0]) &&
      quotient.slice(1, initialQuotientDegree).every((value) => Math.abs(value) < 1e-9);
    const linearCount = factors.filter((factor) => factor.kind === "linear").length;

    if (flags.grouping) {
      pattern = hasNontrivialGcf ? "Greatest common factor + factoring by grouping" : "Factoring by grouping";
    } else {
      const labels: string[] = [];
      if (hasNontrivialGcf) labels.push("Greatest common factor");
      if (topDifferenceSquares) {
        labels.push("Difference of squares");
      } else if (initialQuotientDegree === 2) {
        if (flags.differenceSquares) labels.push("Difference of squares");
        else if (flags.perfectSquare) labels.push("Perfect-square trinomial");
        else if (flags.irreducibleReal) labels.push(hasNontrivialGcf ? "irreducible quadratic factor" : "Irreducible over the real numbers");
        else if (flags.irreducibleRational) labels.push(hasNontrivialGcf ? "irreducible quadratic over the rationals" : "Irreducible quadratic over the rationals");
        else labels.push("Quadratic trinomial");
      } else if (flags.perfectSquare) {
        labels.push("Linear factors with a repeated root");
      } else if (flags.cubicIrreducible) {
        labels.push("Irreducible cubic over the rationals");
      } else if (flags.irreducibleReal) {
        labels.push(linearCount > 0 ? "Linear and irreducible quadratic factors" : "Irreducible over the real numbers");
      } else if (flags.irreducibleRational) {
        labels.push(linearCount > 0 ? "Linear and irreducible quadratic factors" : "Irreducible quadratic over the rationals");
      } else {
        labels.push("Linear factors");
      }
      pattern = labels.join(" + ");
    }
  }

  let scopeNote = "";
  if (!completeOverRationals) {
    scopeNote = "Partial factorization only: this tool did not find a complete factorization, so it does not claim the polynomial is fully factored.";
  } else if (flags.incomplete) {
    scopeNote = "Partial factorization only.";
  } else if (flags.irreducibleRational) {
    scopeNote = "Fully factored over the rational numbers. The quadratic factor has no rational linear factors; over the real numbers it splits into linear factors with irrational coefficients.";
  } else if (flags.irreducibleReal) {
    scopeNote = "Fully factored over the real numbers: every factor is linear or an irreducible quadratic with no real roots.";
  } else if (flags.cubicIrreducible) {
    scopeNote = "Fully factored over the rational numbers. The cubic factor is irreducible over the rationals; over the real numbers it can split further into linear factors.";
  } else {
    scopeNote = "Fully factored over the rational numbers into constant, linear, and irreducible quadratic factors. Each linear factor has a rational root.";
  }

  steps.push({
    title: "Write the factorization",
    detail: scopeNote,
    latex: `${formatPolynomialLatex(original)} = ${factoredLatex}`,
  });

  return {
    status: "factored",
    original,
    constantFactor,
    factors,
    steps,
    factoredLatex,
    pattern,
    completeOverRationals,
    scopeNote,
    verification: { expanded: expandedCheck, matches },
  };
}

/* --------------------------------------------------------------------------
   Polynomial division: long division and synthetic division
   -------------------------------------------------------------------------- */

export interface LongDivisionStep {
  index: number;
  quotientTerm: Poly;
  product: Poly;
  remainderBefore: Poly;
  remainderAfter: Poly;
  quotientTermLatex: string;
  productLatex: string;
  remainderBeforeLatex: string;
  remainderAfterLatex: string;
}

export interface DivisionResult {
  dividend: Poly;
  divisor: Poly;
  quotient: Poly;
  remainder: Poly;
  steps: LongDivisionStep[];
  dividendLatex: string;
  divisorLatex: string;
  quotientLatex: string;
  remainderLatex: string;
  identityOk: boolean;
  identityLatex: string;
}

export type DivisionOutcome =
  | { ok: true; result: DivisionResult }
  | { ok: false; error: string };

function formatAddedRemainderLatex(remainder: Poly): string {
  const clean = trimPoly(remainder);
  const text = formatPolynomialLatex(clean);
  if (polyDegree(clean) <= 0) {
    return clean[0] < 0 ? `- ${formatNumber(Math.abs(clean[0]))}` : `+ ${text}`;
  }
  return text.startsWith("-") ? `+ (${text})` : `+ ${text}`;
}

export function verifyDivisionIdentity(
  dividend: Poly,
  divisor: Poly,
  quotient: Poly,
  remainder: Poly,
): boolean {
  const product = multiplyPoly(divisor, quotient);
  const expected = trimPoly(dividend);
  const length = Math.max(product.length, remainder.length, expected.length);
  for (let i = 0; i < length; i += 1) {
    const productValue = product[i] ?? 0;
    const remainderValue = remainder[i] ?? 0;
    const expectedValue = expected[i] ?? 0;
    const difference = Math.abs(productValue + remainderValue - expectedValue);
    // Tolerance scales with every term that contributes to this coefficient, so a
    // legitimate cancellation between large intermediate products is not mistaken
    // for a failed identity.
    let coefficientScale = Math.abs(expectedValue) + Math.abs(remainderValue);
    for (let j = Math.max(0, i - (quotient.length - 1)); j <= Math.min(i, divisor.length - 1); j += 1) {
      coefficientScale += Math.abs(divisor[j] * quotient[i - j]);
    }
    const tolerance = 1e-8 * Math.max(1, coefficientScale);
    if (difference > tolerance) return false;
  }
  return true;
}

export function dividePolynomials(dividendInput: Poly, divisorInput: Poly): DivisionOutcome {
  const dividend = trimPoly(dividendInput);
  const divisor = trimPoly(divisorInput);
  if (isZeroPolynomial(divisor)) {
    return { ok: false, error: "The divisor cannot be the zero polynomial." };
  }
  if (isZeroPolynomial(dividend)) {
    const result: DivisionResult = {
      dividend,
      divisor,
      quotient: [0],
      remainder: [0],
      steps: [],
      dividendLatex: "0",
      divisorLatex: formatPolynomialLatex(divisor),
      quotientLatex: "0",
      remainderLatex: "0",
      identityOk: true,
      identityLatex: `0 = (${formatPolynomialLatex(divisor)})(0) + 0`,
    };
    return { ok: true, result };
  }

  const divisorDegree = polyDegree(divisor);
  let remainder = dividend.slice();
  const quotientLength = Math.max(1, polyDegree(dividend) - divisorDegree + 1);
  const quotient = Array(quotientLength).fill(0) as number[];
  const steps: LongDivisionStep[] = [];
  const divisorLead = divisor[divisorDegree];
  let guard = 0;

  while (polyDegree(remainder) >= divisorDegree && !isZeroPolynomial(remainder) && guard < 60) {
    guard += 1;
    const remainderDegree = polyDegree(remainder);
    const remainderLead = remainder[remainderDegree];
    const ratio = remainderLead / divisorLead;
    const termDegree = remainderDegree - divisorDegree;
    const quotientTerm = trimPoly([...Array(termDegree).fill(0), ratio] as number[]);
    quotient[termDegree] = (quotient[termDegree] ?? 0) + ratio;
    const product = trimPoly([...Array(termDegree).fill(0), ...divisor.map((coefficient) => coefficient * ratio)] as number[]);
    const before = remainder;
    const rawNext = subtractPoly(remainder, product);
    // The leading terms cancel exactly in exact arithmetic. Remove any tiny floating-point
    // residue at that degree so the remainder degree strictly decreases at every step.
    const leadingScale = Math.max(1, Math.abs(remainderLead), Math.abs(product[remainderDegree] ?? 0));
    if (remainderDegree < rawNext.length && Math.abs(rawNext[remainderDegree]) <= 1e-8 * leadingScale) {
      rawNext[remainderDegree] = 0;
    }
    const nextRemainder = trimPoly(rawNext);
    steps.push({
      index: steps.length + 1,
      quotientTerm,
      product,
      remainderBefore: before,
      remainderAfter: nextRemainder,
      quotientTermLatex: formatPolynomialLatex(quotientTerm),
      productLatex: formatPolynomialLatex(product),
      remainderBeforeLatex: formatPolynomialLatex(before),
      remainderAfterLatex: formatPolynomialLatex(nextRemainder),
    });
    if (polyDegree(nextRemainder) >= remainderDegree) break;
    remainder = nextRemainder;
  }

  const cleanedQuotient = trimPoly(quotient);
  const cleanedRemainder = trimPoly(remainder);
  const identityOk = verifyDivisionIdentity(dividend, divisor, cleanedQuotient, cleanedRemainder);
  const result: DivisionResult = {
    dividend,
    divisor,
    quotient: cleanedQuotient,
    remainder: cleanedRemainder,
    steps,
    dividendLatex: formatPolynomialLatex(dividend),
    divisorLatex: formatPolynomialLatex(divisor),
    quotientLatex: formatPolynomialLatex(cleanedQuotient),
    remainderLatex: formatPolynomialLatex(cleanedRemainder),
    identityOk,
    identityLatex: `${formatPolynomialLatex(dividend)} = (${formatPolynomialLatex(divisor)})(${formatPolynomialLatex(cleanedQuotient)}) ${formatAddedRemainderLatex(cleanedRemainder)}`,
  };
  return { ok: true, result };
}

export function syntheticDivisorC(divisorInput: Poly): number | null {
  const divisor = trimPoly(divisorInput);
  if (polyDegree(divisor) !== 1) return null;
  const constant = divisor[0];
  const lead = divisor[1];
  if (Math.abs(lead - 1) > 1e-9) return null;
  const c = -constant;
  return Math.abs(c) < 1e-12 ? 0 : c;
}

export interface SyntheticStep {
  index: number;
  product: number | null;
  bringDown: number;
  sum: number;
  detail: string;
}

export interface SyntheticResult {
  dividend: Poly;
  divisor: Poly;
  c: number;
  quotient: Poly;
  remainder: number;
  dividendDesc: number[];
  quotientDesc: number[];
  productRow: (number | null)[];
  sumRow: number[];
  steps: SyntheticStep[];
  dividendLatex: string;
  divisorLatex: string;
  quotientLatex: string;
  remainderLatex: string;
  identityOk: boolean;
  identityLatex: string;
}

export function syntheticDivide(dividendInput: Poly, c: number): SyntheticResult {
  const dividend = trimPoly(dividendInput);
  const desc = isZeroPolynomial(dividend) ? [0] : [...dividend].reverse();
  const degree = desc.length - 1;
  const productRow: (number | null)[] = [null];
  const sumRow: number[] = [desc[0]];
  const steps: SyntheticStep[] = [
    {
      index: 0,
      product: null,
      bringDown: desc[0],
      sum: desc[0],
      detail: `Bring down the leading coefficient ${formatNumber(desc[0])}.`,
    },
  ];
  let carry = desc[0];
  for (let column = 1; column <= degree; column += 1) {
    const product = carry * c;
    const sum = desc[column] + product;
    productRow.push(product);
    sumRow.push(sum);
    steps.push({
      index: column,
      product,
      bringDown: desc[column],
      sum,
      detail: `Multiply ${formatNumber(carry)} by ${formatNumber(c)} to get ${formatNumber(product)}. Add to ${formatNumber(desc[column])} to get ${formatNumber(sum)}.`,
    });
    carry = sum;
  }
  const quotientDesc = sumRow.slice(0, -1);
  const quotient = quotientDesc.length === 0 ? [0] : trimPoly([...quotientDesc].reverse());
  const remainder = cleanCoefficient(sumRow[sumRow.length - 1]);
  const divisor: Poly = [-c, 1];
  const identityOk = verifyDivisionIdentity(dividend, divisor, quotient, [remainder]);
  const divisorLatex = formatPolynomialLatex(divisor);
  const resultIdentity = `${formatPolynomialLatex(dividend)} = (${divisorLatex})(${formatPolynomialLatex(quotient)}) ${formatAddedRemainderLatex([remainder])}`;
  return {
    dividend,
    divisor,
    c,
    quotient,
    remainder,
    dividendDesc: desc,
    quotientDesc,
    productRow,
    sumRow,
    steps,
    dividendLatex: formatPolynomialLatex(dividend),
    divisorLatex,
    quotientLatex: formatPolynomialLatex(quotient),
    remainderLatex: formatNumber(remainder),
    identityOk,
    identityLatex: resultIdentity,
  };
}

/* --------------------------------------------------------------------------
   Exact rational reconstruction for display
   -------------------------------------------------------------------------- */

export function numberToFraction(value: number, maxDenominator = 10000, tolerance = 1e-9): Fraction | null {
  if (!Number.isFinite(value)) return null;
  if (Math.abs(value - Math.round(value)) < tolerance) return { num: Math.round(value), den: 1 };
  const sign = value < 0 ? -1 : 1;
  const x = Math.abs(value);
  let previousNumerator = 0;
  let numerator = 1;
  let previousDenominator = 1;
  let denominator = 0;
  let remainder = x;
  for (let i = 0; i < 30; i += 1) {
    const integerPart = Math.floor(remainder);
    const nextNumerator = integerPart * numerator + previousNumerator;
    const nextDenominator = integerPart * denominator + previousDenominator;
    if (nextDenominator > maxDenominator) break;
    previousNumerator = numerator;
    numerator = nextNumerator;
    previousDenominator = denominator;
    denominator = nextDenominator;
    if (Math.abs(x - numerator / denominator) <= tolerance * Math.max(1, x)) {
      return reduceFraction(sign * numerator, denominator);
    }
    const fractional = remainder - integerPart;
    if (fractional < 1e-14) break;
    remainder = 1 / fractional;
  }
  return null;
}

/* --------------------------------------------------------------------------
   Real zeros and polynomial analysis (exact where possible, numerical otherwise)
   -------------------------------------------------------------------------- */

export interface RealRoot {
  value: number;
  multiplicity: number;
  exact: boolean;
  exactLatex: string | null;
  behavior: "crosses" | "touches";
}

export interface TurningPoint {
  x: number;
  y: number;
  kind: "minimum" | "maximum";
  exact: boolean;
  xLatex: string | null;
  yLatex: string | null;
}

export interface EndBehavior {
  left: "up" | "down" | "flat";
  right: "up" | "down" | "flat";
  description: string;
}

export interface PolynomialAnalysis {
  poly: Poly;
  degree: number;
  leading: number;
  isZero: boolean;
  isConstant: boolean;
  roots: RealRoot[];
  yIntercept: number;
  turningPoints: TurningPoint[];
  endBehavior: EndBehavior;
  bounds: {
    maxRealZeros: number;
    maxTurningPoints: number;
    realZerosWithMultiplicity: number;
    distinctRealZeros: number;
    actualTurningPoints: number;
  };
}

function exactQuadraticRoots(a: number, b: number, c: number): RealRoot[] {
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return [];
  if (discriminant === 0) {
    const root = reduceFraction(-b, 2 * a);
    return [
      {
        value: root.num / root.den,
        multiplicity: 2,
        exact: true,
        exactLatex: formatRationalLatex(root.num, root.den),
        behavior: "touches",
      },
    ];
  }
  const square = Math.sqrt(discriminant);
  const roots: RealRoot[] = [];
  if (Number.isInteger(square)) {
    const fractionList = [reduceFraction(-b + square, 2 * a), reduceFraction(-b - square, 2 * a)];
    fractionList.sort((r1, r2) => r1.num / r1.den - r2.num / r2.den);
    for (const root of fractionList) {
      roots.push({
        value: root.num / root.den,
        multiplicity: 1,
        exact: true,
        exactLatex: formatRationalLatex(root.num, root.den),
        behavior: "crosses",
      });
    }
    return roots;
  }

  // Extract the largest square factor from the integer discriminant: discriminant = square² × rest.
  let squareFactor = 1;
  let rest = discriminant;
  for (let p = 2; p * p <= rest; p += 1) {
    while (rest % (p * p) === 0) {
      rest /= p * p;
      squareFactor *= p;
    }
  }
  let den = 2 * a;
  let linearCoefficient = -b;
  let radicalCoefficient = squareFactor;
  if (den < 0) {
    den = -den;
    linearCoefficient = -linearCoefficient;
    radicalCoefficient = -radicalCoefficient;
  }
  const common = gcdInt(gcdInt(linearCoefficient, radicalCoefficient), den) || 1;
  linearCoefficient /= common;
  radicalCoefficient /= common;
  den /= common;

  const buildLatex = (sign: 1 | -1): string => {
    const radicalPart =
      sign === 1
        ? radicalCoefficient > 0
          ? `+ ${radicalCoefficient === 1 ? "" : radicalCoefficient}\\sqrt{${rest}}`
          : `- ${Math.abs(radicalCoefficient) === 1 ? "" : Math.abs(radicalCoefficient)}\\sqrt{${rest}}`
        : radicalCoefficient > 0
          ? `- ${radicalCoefficient === 1 ? "" : radicalCoefficient}\\sqrt{${rest}}`
          : `+ ${Math.abs(radicalCoefficient) === 1 ? "" : Math.abs(radicalCoefficient)}\\sqrt{${rest}}`;
    if (linearCoefficient === 0) {
      const negative = (sign === 1 ? 1 : -1) * Math.sign(radicalCoefficient) < 0;
      const magnitude = Math.abs(radicalCoefficient) === 1 ? "" : `${Math.abs(radicalCoefficient)}`;
      const radical = `${magnitude}\\sqrt{${rest}}`;
      if (den === 1) return `${negative ? "-" : ""}${radical}`;
      return `${negative ? "-" : ""}\\dfrac{${radical}}{${den}}`;
    }
    const numerator = `${linearCoefficient} ${radicalPart}`;
    return den === 1 ? numerator : `\\dfrac{${numerator}}{${den}}`;
  };

  const radicalValue = squareFactor * Math.sqrt(rest);
  const plusValue = (-b + radicalValue) / (2 * a);
  const minusValue = (-b - radicalValue) / (2 * a);
  roots.push({
    value: plusValue,
    multiplicity: 1,
    exact: true,
    exactLatex: buildLatex(1),
    behavior: "crosses",
  });
  roots.push({
    value: minusValue,
    multiplicity: 1,
    exact: true,
    exactLatex: buildLatex(-1),
    behavior: "crosses",
  });
  roots.sort((r1, r2) => r1.value - r2.value);
  return roots;
}

function evalWithScale(poly: Poly, x: number): { value: number; scale: number } {
  let value = 0;
  let scale = 0;
  let power = 1;
  for (let i = 0; i < poly.length; i += 1) {
    value += poly[i] * power;
    scale += Math.abs(poly[i]) * Math.abs(power);
    power *= x;
  }
  return { value, scale: Math.max(scale, 1e-300) };
}

function dedupeNumericRoots(
  roots: { value: number; multiplicity: number }[],
  tolerance = 1e-6,
): { value: number; multiplicity: number }[] {
  const sorted = [...roots].sort((a, b) => a.value - b.value);
  const merged: { value: number; multiplicity: number }[] = [];
  for (const root of sorted) {
    const last = merged[merged.length - 1];
    if (last && Math.abs(last.value - root.value) <= tolerance * Math.max(1, Math.abs(root.value))) {
      if (root.multiplicity > last.multiplicity) {
        last.value = root.value;
        last.multiplicity = root.multiplicity;
      }
    } else {
      merged.push({ ...root });
    }
  }
  return merged;
}

function numericRealRoots(polyInput: Poly): { value: number; multiplicity: number }[] {
  const p = trimPoly(polyInput);
  const degree = polyDegree(p);
  if (degree <= 0) return [];
  if (degree === 1) return [{ value: -p[0] / p[1], multiplicity: 1 }];
  if (degree === 2) {
    const [c, b, a] = [p[0], p[1], p[2]];
    const discriminant = b * b - 4 * a * c;
    const tolerance = 1e-12 * Math.max(1, b * b, Math.abs(4 * a * c));
    if (discriminant < -tolerance) return [];
    if (Math.abs(discriminant) <= tolerance) {
      return [{ value: -b / (2 * a), multiplicity: 2 }];
    }
    const squareRoot = Math.sqrt(discriminant);
    return dedupeNumericRoots([
      { value: (-b + squareRoot) / (2 * a), multiplicity: 1 },
      { value: (-b - squareRoot) / (2 * a), multiplicity: 1 },
    ]);
  }

  const derivative = derivativePoly(p);
  const critical = numericRealRoots(derivative);
  const criticalValues = [...new Set(critical.map((root) => root.value))].sort((a, b) => a - b);
  const lead = Math.abs(p[p.length - 1]) || 1;
  const cauchy = 1 + Math.max(...p.slice(0, -1).map((coefficient) => Math.abs(coefficient) / lead));
  const bound = Math.min(1e7, Math.max(2, cauchy + 1));
  const points = [
    -bound,
    ...criticalValues.filter((value) => value > -bound + 1e-9 && value < bound - 1e-9),
    bound,
  ].sort((a, b) => a - b);

  const roots: { value: number; multiplicity: number }[] = [];

  for (const c of criticalValues) {
    const atC = evalWithScale(p, c);
    if (Math.abs(atC.value) > 1e-8 * atC.scale) continue;
    let multiplicity = 0;
    let current = p;
    while (polyDegree(current) >= 1) {
      const evaluated = evalWithScale(current, c);
      if (Math.abs(evaluated.value) > 1e-8 * evaluated.scale) break;
      multiplicity += 1;
      current = derivativePoly(current);
    }
    if (multiplicity > 0) roots.push({ value: c, multiplicity });
  }

  for (let i = 0; i < points.length - 1; i += 1) {
    const left = points[i];
    const right = points[i + 1];
    if (right - left < 1e-12) continue;
    const leftEval = evalWithScale(p, left);
    const rightEval = evalWithScale(p, right);
    if (Math.abs(leftEval.value) <= 1e-10 * leftEval.scale || Math.abs(rightEval.value) <= 1e-10 * rightEval.scale) {
      continue;
    }
    if (leftEval.value * rightEval.value > 0) continue;
    let a = left;
    let b = right;
    let fa = leftEval.value;
    for (let step = 0; step < 100; step += 1) {
      const middle = (a + b) / 2;
      const fm = evaluatePoly(p, middle);
      if (fm === 0 || Math.abs(b - a) < 1e-13 * Math.max(1, Math.abs(middle))) {
        a = middle;
        b = middle;
        break;
      }
      if (fa * fm <= 0) {
        b = middle;
      } else {
        a = middle;
        fa = fm;
      }
    }
    roots.push({ value: (a + b) / 2, multiplicity: 1 });
  }

  return dedupeNumericRoots(roots);
}

function mergeRoots(roots: RealRoot[]): RealRoot[] {
  const sorted = [...roots].sort((a, b) => a.value - b.value);
  const merged: RealRoot[] = [];
  for (const root of sorted) {
    const last = merged[merged.length - 1];
    if (last && Math.abs(last.value - root.value) <= 1e-6 * Math.max(1, Math.abs(root.value))) {
      last.multiplicity += root.multiplicity;
      if (!last.exact && root.exact) {
        last.exact = true;
        last.exactLatex = root.exactLatex;
      }
      last.behavior = last.multiplicity % 2 === 0 ? "touches" : "crosses";
    } else {
      merged.push({ ...root });
    }
  }
  return merged;
}

function findRealRootsInternal(polyInput: Poly): RealRoot[] {
  const p = trimPoly(polyInput);
  const degree = polyDegree(p);
  if (degree <= 0) return [];

  const scaled = scaleToIntegers(p);
  if (!scaled) {
    return dedupeNumericRoots(numericRealRoots(p)).map((root) => ({
      value: root.value,
      multiplicity: root.multiplicity,
      exact: false,
      exactLatex: null,
      behavior: root.multiplicity % 2 === 0 ? "touches" : "crosses",
    }));
  }

  const ints = scaled.ints;
  let content = 0;
  for (const value of ints) content = gcdInt(content, Math.abs(value));
  if (content === 0) content = 1;
  let intPoly = trimPoly(ints.map((value) => Math.round(value / content))).map((value) => Math.round(value));
  const roots: RealRoot[] = [];

  // Factor out x = 0 roots.
  let zeroMultiplicity = 0;
  while (intPoly.length > 1 && Math.round(intPoly[0]) === 0) {
    intPoly = intPoly.slice(1);
    zeroMultiplicity += 1;
  }
  if (zeroMultiplicity > 0) {
    roots.push({
      value: 0,
      multiplicity: zeroMultiplicity,
      exact: true,
      exactLatex: "0",
      behavior: zeroMultiplicity % 2 === 0 ? "touches" : "crosses",
    });
  }

  // Extract rational roots while the degree is above 2.
  let guard = 0;
  while (polyDegree(intPoly) > 2 && guard < 12) {
    guard += 1;
    const { candidates } = rationalRootCandidates(intPoly);
    const chosen = candidates.find((candidate) => isExactRationalRoot(intPoly, candidate));
    if (!chosen) break;
    const quotient = divideIntByLinearFactor(intPoly, chosen);
    if (!quotient) break;
    roots.push({
      value: chosen.num / chosen.den,
      multiplicity: 1,
      exact: true,
      exactLatex: formatRationalLatex(chosen.num, chosen.den),
      behavior: "crosses",
    });
    intPoly = trimPoly(quotient).map((value) => Math.round(value));
  }

  const remainingDegree = polyDegree(intPoly);
  if (remainingDegree === 1) {
    const root = reduceFraction(-intPoly[0], intPoly[1]);
    roots.push({
      value: root.num / root.den,
      multiplicity: 1,
      exact: true,
      exactLatex: formatRationalLatex(root.num, root.den),
      behavior: "crosses",
    });
  } else if (remainingDegree === 2) {
    roots.push(...exactQuadraticRoots(intPoly[2], intPoly[1], intPoly[0]));
  } else if (remainingDegree >= 3) {
    for (const root of numericRealRoots(intPoly)) {
      roots.push({
        value: root.value,
        multiplicity: root.multiplicity,
        exact: false,
        exactLatex: null,
        behavior: root.multiplicity % 2 === 0 ? "touches" : "crosses",
      });
    }
  }

  return mergeRoots(roots);
}

export function findRealRoots(poly: Poly): RealRoot[] {
  if (isZeroPolynomial(poly)) return [];
  return findRealRootsInternal(poly);
}

function endBehaviorFor(degree: number, leading: number): EndBehavior {
  if (degree < 0 || leading === 0) {
    return { left: "flat", right: "flat", description: "The zero polynomial is the horizontal line y = 0." };
  }
  if (degree === 0) {
    return {
      left: "flat",
      right: "flat",
      description: `The graph is the horizontal line y = ${formatNumber(leading)}.`,
    };
  }
  const even = degree % 2 === 0;
  const positive = leading > 0;
  if (even && positive) {
    return {
      left: "up",
      right: "up",
      description: "Even degree and positive leading coefficient: both ends rise as x → ±∞.",
    };
  }
  if (even && !positive) {
    return {
      left: "down",
      right: "down",
      description: "Even degree and negative leading coefficient: both ends fall as x → ±∞.",
    };
  }
  if (!even && positive) {
    return {
      left: "down",
      right: "up",
      description: "Odd degree and positive leading coefficient: the left end falls and the right end rises.",
    };
  }
  return {
    left: "up",
    right: "down",
    description: "Odd degree and negative leading coefficient: the left end rises and the right end falls.",
  };
}

export function analyzePolynomial(polyInput: Poly): PolynomialAnalysis {
  const poly = trimPoly(polyInput);
  const degree = polyDegree(poly);
  const leading = leadingCoefficient(poly);
  const zero = degree < 0;
  const constant = degree === 0;
  const yIntercept = poly[0] ?? 0;

  if (zero || constant) {
    return {
      poly,
      degree,
      leading,
      isZero: zero,
      isConstant: constant,
      roots: [],
      yIntercept,
      turningPoints: [],
      endBehavior: endBehaviorFor(degree, leading),
      bounds: {
        maxRealZeros: 0,
        maxTurningPoints: 0,
        realZerosWithMultiplicity: 0,
        distinctRealZeros: 0,
        actualTurningPoints: 0,
      },
    };
  }

  const roots = findRealRootsInternal(poly);
  const derivative = derivativePoly(poly);
  const criticalRoots = findRealRootsInternal(derivative);
  const turningPoints: TurningPoint[] = [];

  for (const critical of criticalRoots) {
    if (critical.multiplicity % 2 === 0) continue;
    const x = critical.value;
    const y = evaluatePoly(poly, x);
    const delta = Math.max(1e-5, Math.abs(x) * 1e-5);
    const leftSlope = evaluatePoly(derivative, x - delta);
    const rightSlope = evaluatePoly(derivative, x + delta);
    const kind: TurningPoint["kind"] = leftSlope > rightSlope ? "maximum" : "minimum";
    const yFraction = numberToFraction(y, 10000, 1e-8);
    const rationalX = critical.exact && critical.exactLatex !== null && !critical.exactLatex.includes("\\sqrt");
    const exact = rationalX && yFraction !== null;
    turningPoints.push({
      x,
      y,
      kind,
      exact,
      xLatex: exact ? critical.exactLatex : null,
      yLatex: exact && yFraction ? formatRationalLatex(yFraction.num, yFraction.den) : null,
    });
  }
  turningPoints.sort((a, b) => a.x - b.x);

  const realZerosWithMultiplicity = roots.reduce((sum, root) => sum + root.multiplicity, 0);
  return {
    poly,
    degree,
    leading,
    isZero: false,
    isConstant: false,
    roots,
    yIntercept,
    turningPoints,
    endBehavior: endBehaviorFor(degree, leading),
    bounds: {
      maxRealZeros: degree,
      maxTurningPoints: degree - 1,
      realZerosWithMultiplicity,
      distinctRealZeros: roots.length,
      actualTurningPoints: turningPoints.length,
    },
  };
}

export interface GraphWindow {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export function getGraphWindow(analysis: PolynomialAnalysis): GraphWindow {
  const poly = analysis.poly;
  const features = [0, ...analysis.roots.map((root) => root.value), ...analysis.turningPoints.map((point) => point.x)];
  let xMinFeature = Math.min(-1, ...features);
  let xMaxFeature = Math.max(1, ...features);
  let span = xMaxFeature - xMinFeature;
  if (span < 4) {
    const center = (xMinFeature + xMaxFeature) / 2;
    xMinFeature = center - 2;
    xMaxFeature = center + 2;
    span = 4;
  }
  const xPadding = span * 0.18;
  let xMin = xMinFeature - xPadding;
  let xMax = xMaxFeature + xPadding;
  if (xMin > 0) {
    xMin = -Math.abs(xMin) * 0.4 - 1;
  }
  if (xMax < 0) {
    xMax = Math.abs(xMax) * 0.4 + 1;
  }

  const sampleX = [xMin, xMax];
  for (const root of analysis.roots) sampleX.push(root.value);
  for (const point of analysis.turningPoints) sampleX.push(point.x);
  const yValues = [0, analysis.yIntercept, ...sampleX.map((x) => evaluatePoly(poly, x))].filter(Number.isFinite);
  let yMinValue = Math.min(...yValues);
  let yMaxValue = Math.max(...yValues);
  if (analysis.isConstant) {
    yMinValue = Math.min(yMinValue, analysis.yIntercept) - 2;
    yMaxValue = Math.max(yMaxValue, analysis.yIntercept) + 2;
  }
  let ySpan = yMaxValue - yMinValue;
  if (ySpan < 2) {
    const center = (yMinValue + yMaxValue) / 2;
    yMinValue = center - 1.5;
    yMaxValue = center + 1.5;
    ySpan = 3;
  } else {
    const padding = ySpan * 0.16;
    yMinValue -= padding;
    yMaxValue += padding;
  }
  if (yMinValue > 0) yMinValue = -Math.max(0.5, yMaxValue * 0.1);
  if (yMaxValue < 0) yMaxValue = Math.max(0.5, -yMinValue * 0.1);
  return { xMin, xMax, yMin: yMinValue, yMax: yMaxValue };
}

/* --------------------------------------------------------------------------
   Step helpers for the operations workspaces
   -------------------------------------------------------------------------- */

export function buildAdditionSteps(
  a: Poly,
  b: Poly,
  operation: "add" | "subtract",
): { title: string; detail: string; latex: string }[] {
  const pa = trimPoly(a);
  const pb = trimPoly(b);
  const signedB = operation === "subtract" ? negatePoly(pb) : pb;
  const result = operation === "subtract" ? subtractPoly(pa, pb) : addPoly(pa, pb);
  const degree = Math.max(polyDegree(pa), polyDegree(pb));
  const steps: { title: string; detail: string; latex: string }[] = [];

  const symbol = operation === "add" ? "+" : "-";
  steps.push({
    title: "Write the operation",
    detail: operation === "add" ? "Addition adds the coefficients of matching powers of x." : "Subtraction adds the opposite of every term in the second polynomial.",
    latex: `(${formatPolynomialLatex(pa)}) ${symbol} (${formatPolynomialLatex(pb)})`,
  });

  if (operation === "subtract") {
    steps.push({
      title: "Distribute the negative sign",
      detail: "The minus sign applies to every term of the second polynomial, not only to its first term.",
      latex: `= ${formatPolynomialLatex(pa)} + (${formatPolynomialLatex(signedB)})`,
    });
  }

  const groups: string[] = [];
  for (let exponent = degree; exponent >= 0; exponent -= 1) {
    const coefficientA = pa[exponent] ?? 0;
    const coefficientB = signedB[exponent] ?? 0;
    if (isZeroCoeff(coefficientA) && isZeroCoeff(coefficientB)) continue;
    const termALatex = formatIntegerTermLatex(coefficientA, exponent);
    const termBLatex = formatIntegerTermLatex(coefficientB, exponent);
    const signA = coefficientA < 0 ? "-" : "";
    const signB = coefficientB < 0 ? "-" : "+";
    if (isZeroCoeff(coefficientA)) {
      groups.push(`${signB === "-" ? "-" : ""}${termBLatex}`);
    } else if (isZeroCoeff(coefficientB)) {
      groups.push(`${signA}${termALatex}`);
    } else {
      groups.push(`\\left(${signA}${termALatex} ${signB} ${termBLatex}\\right)`);
    }
  }
  steps.push({
    title: "Group like terms",
    detail: "Like terms have the same variable part and exponent. Group each matching power of x before combining.",
    latex: groups.length > 0 ? groups.join(" + ").replace(/\+ -/g, "- ") : "0",
  });

  steps.push({
    title: "Combine the coefficients and write in standard form",
    detail: "Add the numbers multiplying each power of x. Keep the descending order from the highest power to the constant term.",
    latex: formatPolynomialLatex(result),
  });

  return steps;
}

export function buildMultiplicationSteps(
  a: Poly,
  b: Poly,
): { title: string; detail: string; latex: string }[] {
  const pa = trimPoly(a);
  const pb = trimPoly(b);
  const result = multiplyPoly(pa, pb);
  const steps: { title: string; detail: string; latex: string }[] = [];
  steps.push({
    title: "Write the product",
    detail: "Every term of the first polynomial multiplies every term of the second polynomial.",
    latex: `(${formatPolynomialLatex(pa)})(${formatPolynomialLatex(pb)})`,
  });

  if (isZeroPolynomial(pa) || isZeroPolynomial(pb)) {
    steps.push({
      title: "Multiply by zero",
      detail: "One factor is the zero polynomial, so every product is zero.",
      latex: "0",
    });
    return steps;
  }

  const termsA: { coefficient: number; exponent: number }[] = [];
  const termsB: { coefficient: number; exponent: number }[] = [];
  for (let exponent = polyDegree(pa); exponent >= 0; exponent -= 1) {
    if (!isZeroCoeff(pa[exponent] ?? 0)) termsA.push({ coefficient: pa[exponent], exponent });
  }
  for (let exponent = polyDegree(pb); exponent >= 0; exponent -= 1) {
    if (!isZeroCoeff(pb[exponent] ?? 0)) termsB.push({ coefficient: pb[exponent], exponent });
  }

  if (termsA.length > 1) {
    const distributed = termsA.map((term) => {
      const factor = formatAbsTermLatex(Math.abs(term.coefficient), term.exponent);
      const sign = term.coefficient < 0 ? "-" : "";
      return `${sign}${factor}${pb.length > 2 || nonzeroTermCount(pb) > 1 ? `\\left(${formatPolynomialLatex(pb)}\\right)` : `(${formatPolynomialLatex(pb)})`}`;
    });
    steps.push({
      title: "Distribute each term",
      detail: "Use the distributive property: multiply each term of the first polynomial by the whole second polynomial.",
      latex: distributed.join(" + ").replace(/\+ -/g, "- "),
    });
  }

  const partialLatex: string[] = [];
  for (const termA of termsA) {
    for (const termB of termsB) {
      const coefficient = termA.coefficient * termB.coefficient;
      const exponent = termA.exponent + termB.exponent;
      const abs = Math.abs(coefficient);
      const coefficientText = Math.abs(abs - 1) < 1e-10 && exponent > 0 ? "" : formatNumber(abs);
      const variable = exponent === 0 ? "" : exponent === 1 ? "x" : `x^{${exponent}}`;
      partialLatex.push(`${coefficient < 0 ? "-" : ""}${coefficientText}${variable}`);
    }
  }
  steps.push({
    title: "Multiply every pair of terms",
    detail: "For each pair, multiply the coefficients and add the exponents of x. Then collect the partial products.",
    latex: partialLatex.join(" + ").replace(/\+ -/g, "- "),
  });

  const degree = polyDegree(result);
  const combined: string[] = [];
  let written = false;
  for (let exponent = degree; exponent >= 0; exponent -= 1) {
    const coefficient = result[exponent] ?? 0;
    if (isZeroCoeff(coefficient)) continue;
    const abs = Math.abs(coefficient);
    const coefficientText = Math.abs(abs - 1) < 1e-10 && exponent > 0 ? "" : formatNumber(abs);
    const variable = exponent === 0 ? "" : exponent === 1 ? "x" : `x^{${exponent}}`;
    const body = `${coefficientText}${variable}`;
    combined.push(written ? ` ${coefficient < 0 ? "-" : "+"} ${body}` : `${coefficient < 0 ? "-" : ""}${body}`);
    written = true;
  }
  steps.push({
    title: "Combine like terms",
    detail: "Terms with the same exponent of x are like terms. Add their coefficients to write the result in standard form.",
    latex: combined.join("") || "0",
  });

  const degreeSum = polyDegree(pa) + polyDegree(pb);
  if (degreeSum >= 0) {
    steps.push({
      title: "Check the degree",
      detail: "The degree of a product of nonzero polynomials is the sum of the degrees of the factors.",
      latex: `\\deg(A \\cdot B) = \\deg(A) + \\deg(B) = ${polyDegree(pa)} + ${polyDegree(pb)} = ${degreeSum}`,
    });
  }
  return steps;
}

export { formatRationalLatex };
