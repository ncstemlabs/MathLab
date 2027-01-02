export interface QuizChoice {
  id: string;
  text: string;
  correct?: boolean;
  feedback: string;
}

export type QuizGraph =
  | { kind: "parabola"; a: number; b: number; c: number; ariaLabel?: string }
  | { kind: "log"; base: number; ariaLabel?: string }
  | { kind: "polynomial"; coeffs: number[]; ariaLabel?: string };

export type GeometryFigure =
  | { kind: "vertical-angles"; angle: number; unknown: "vertical" | "adjacent"; ariaLabel?: string }
  | {
      kind: "parallel-angles";
      angle: number;
      relation: "corresponding" | "same-side-interior" | "alternate-interior";
      ariaLabel?: string;
    }
  | { kind: "triangle-angles"; angles: [number | null, number | null, number | null]; ariaLabel?: string }
  | { kind: "exterior-angle"; a: number; b: number | null; exterior: number | null; ariaLabel?: string }
  | {
      kind: "trig-right";
      a: number;
      b: number;
      reference?: "A" | "B";
      sideText?: Partial<Record<"a" | "b" | "c", string | null>>;
      angleText?: Partial<Record<"A" | "B", string | null>>;
      highlight?: { opposite?: boolean; adjacent?: boolean; hypotenuse?: boolean };
      showRightLabel?: boolean;
      ariaLabel?: string;
    }
  | {
      kind: "trig-similar";
      angle: number;
      firstHyp: number;
      secondHyp: number;
      firstLabels: { opposite: string; hypotenuse: string };
      secondLabels: { opposite: string; hypotenuse: string };
      ariaLabel?: string;
    }
  | {
      kind: "unit-circle";
      angle: number;
      showTriangle?: boolean;
      arcLabel?: string | null;
      showQuadrants?: boolean;
      ariaLabel?: string;
    }
  | {
      kind: "circle-inscribed";
      arcDegrees?: number | null;
      angleDegrees?: number | null;
      unknown: "arc" | "angle";
      ariaLabel?: string;
    }
  | {
      kind: "circle-chord";
      radius: number;
      chord: number;
      ariaLabel?: string;
    }
  | {
      kind: "circle-tangent";
      radius: number;
      externalDistance: number;
      ariaLabel?: string;
    }
  | {
      kind: "circle-equation";
      center: [number, number];
      radius: number;
      ariaLabel?: string;
    };

import type { DataFigure } from "./stats";

export interface QuizQuestion {
  id: string;
  type: "mc" | "numeric" | "expression";
  category: string;
  prompt: string;
  graph?: QuizGraph;
  figure?: GeometryFigure;
  dataFigure?: DataFigure;
  choices?: QuizChoice[];
  answer?: number;
  tolerance?: number;
  accepted?: string[];
  answerText?: string;
  inputHelp?: string;
  placeholder?: string;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    type: "mc",
    category: "Recognising quadratics",
    prompt: "Which of these is a quadratic equation in $x$?",
    choices: [
      { id: "a", text: "$3x + 5 = 0$", feedback: "This equation is linear: the highest power of $x$ is 1." },
      { id: "b", text: "$2x^2 - 7x + 1 = 0$", correct: true, feedback: "Exactly. The highest power of $x$ is 2, and the coefficient of $x^2$ is not zero." },
      { id: "c", text: "$x^3 - x + 4 = 0$", feedback: "The highest power here is 3, so this is a cubic equation, not a quadratic one." },
      { id: "d", text: "$\\frac{1}{x} + 2 = 0$", feedback: "Here $x$ is in the denominator. A quadratic must be a polynomial with highest power 2." },
    ],
    explanation:
      "A quadratic equation in one variable can be written as $ax^2 + bx + c = 0$ with $a \\ne 0$. Only $2x^2 - 7x + 1 = 0$ has degree 2 with a nonzero $x^2$ coefficient.",
  },
  {
    id: "q2",
    type: "mc",
    category: "Coefficients",
    prompt: "In the equation $4x^2 - x + 9 = 0$, what are the values of $a$, $b$, and $c$?",
    choices: [
      { id: "a", text: "$a = 4,\\; b = 1,\\; c = 9$", feedback: "The linear term is $-x$, which means $-1 \\cdot x$. So $b = -1$, not $1$." },
      { id: "b", text: "$a = 4,\\; b = -1,\\; c = 9$", correct: true, feedback: "Correct. $a$ multiplies $x^2$, $b$ multiplies $x$, and $c$ is the constant term." },
      { id: "c", text: "$a = 4,\\; b = 9,\\; c = -1$", feedback: "$b$ belongs to the $x$ term, and $c$ is the constant term that has no $x$." },
      { id: "d", text: "$a = 2,\\; b = -1,\\; c = 9$", feedback: "The coefficient of $x^2$ is $4$, not $2$. The exponent $2$ is not part of the coefficient." },
    ],
    explanation:
      "Match each term to the general form $ax^2 + bx + c = 0$. The coefficient of $x^2$ is $a = 4$. The coefficient of $x$ is $b = -1$, because $-x = -1 \\cdot x$. The constant term is $c = 9$.",
  },
  {
    id: "q3",
    type: "mc",
    category: "Parabola shape",
    prompt: "How does the graph of $f(x) = -3x^2 + 6x + 1$ compare with the graph of $y = x^2$?",
    choices: [
      { id: "a", text: "It opens upward and is wider.", feedback: "A negative $a$ makes it open downward, and $|a| = 3 > 1$ makes it narrower." },
      { id: "b", text: "It opens downward and is wider.", feedback: "It does open downward, but $|a| = 3 > 1$ makes it narrower than $y = x^2$, not wider." },
      { id: "c", text: "It opens downward and is narrower.", correct: true, feedback: "Correct. $a = -3 < 0$ opens downward, and $|-3| = 3 > 1$ makes it narrower." },
      { id: "d", text: "It opens upward and is narrower.", feedback: "The sign of $a$ sets the direction. Because $a = -3$ is negative, the parabola opens downward." },
    ],
    explanation:
      "The sign of $a$ sets the direction: $a = -3$ is negative, so the parabola opens downward. The magnitude $|a| = 3$ is greater than 1, so the parabola is narrower (steeper) than $y = x^2$. The terms $+6x$ and $+1$ only move the parabola; they do not change its direction or width.",
  },
  {
    id: "q4",
    type: "mc",
    category: "Vertex",
    prompt: "What is the vertex of the parabola $f(x) = x^2 - 6x + 5$?",
    choices: [
      { id: "a", text: "$(3, -4)$", correct: true, feedback: "Correct. $x = -\\frac{b}{2a} = 3$ and $f(3) = -4$." },
      { id: "b", text: "$(-3, -4)$", feedback: "The x-coordinate is $x = -\\frac{b}{2a} = -\\frac{-6}{2(1)} = 3$. Check the sign carefully." },
      { id: "c", text: "$(3, 4)$", feedback: "The x-coordinate is right, but $f(3) = 9 - 18 + 5 = -4$, so the y-coordinate is $-4$." },
      { id: "d", text: "$(6, 5)$", feedback: "$6$ is $-b$, not $-\\frac{b}{2a}$. And $5$ is the constant term $c$, not the y-coordinate of the vertex." },
    ],
    explanation:
      "The x-coordinate of the vertex is $x = -\\frac{b}{2a} = -\\frac{-6}{2(1)} = 3$. Then $f(3) = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4$. So the vertex is $(3, -4)$, the lowest point of this upward-opening parabola.",
  },
  {
    id: "q5",
    type: "mc",
    category: "Roots",
    prompt: "The graph of $y = x^2 + 4$ has no x-intercepts. What does this tell you about the equation $x^2 + 4 = 0$?",
    choices: [
      { id: "a", text: "It has two real solutions.", feedback: "If it had real solutions, the parabola would cross the x-axis at those x-values. It does not." },
      { id: "b", text: "It has exactly one real solution, $x = -2$.", feedback: "Check $x = -2$: $(-2)^2 + 4 = 8 \\ne 0$. A square is never negative, so $x^2 = -4$ has no real solution." },
      { id: "c", text: "It has no real solutions.", correct: true, feedback: "Correct. Setting $y = 0$ gives $x^2 = -4$, and no real number squares to a negative number." },
      { id: "d", text: "It has infinitely many solutions.", feedback: "Only an equation like $0 = 0$ has infinitely many solutions. Here $x^2 + 4$ is never zero for a real $x$." },
    ],
    explanation:
      "The x-intercepts of $y = x^2 + 4$ are the solutions of $x^2 + 4 = 0$. Since $x^2 \\ge 0$ for every real number, $x^2 + 4 \\ge 4 > 0$. The graph stays above the x-axis, so the equation has no real solutions.",
  },
  {
    id: "q6",
    type: "mc",
    category: "The discriminant",
    prompt: "What is the discriminant of $2x^2 - 5x + 4 = 0$, and how many real roots does the equation have?",
    choices: [
      { id: "a", text: "$\\Delta = 57$; two distinct real roots", feedback: "Check the sign: $b^2 - 4ac = (-5)^2 - 4(2)(4) = 25 - 32 = -7$, not $25 + 32$." },
      { id: "b", text: "$\\Delta = -7$; no real roots", correct: true, feedback: "Correct. $25 - 32 = -7 < 0$, so there are no real roots." },
      { id: "c", text: "$\\Delta = 9$; two distinct real roots", feedback: "$4(2)(4) = 32$, so $\\Delta = 25 - 32 = -7$. The value 9 would come from $25 - 16$." },
      { id: "d", text: "$\\Delta = -7$; one repeated real root", feedback: "The discriminant is right, but a repeated root needs $\\Delta = 0$. A negative discriminant means no real roots." },
    ],
    explanation:
      "$\\Delta = b^2 - 4ac = (-5)^2 - 4(2)(4) = 25 - 32 = -7$. Because $\\Delta < 0$, the parabola never touches the x-axis, so the equation has no real roots.",
  },
  {
    id: "q7",
    type: "numeric",
    category: "Quadratic formula",
    prompt: "Use the quadratic formula to solve $x^2 - 3x - 10 = 0$. Enter the positive solution.",
    answer: 5,
    tolerance: 1e-6,
    placeholder: "Enter a number",
    explanation:
      "Here $a = 1$, $b = -3$, and $c = -10$. First find the discriminant: $\\Delta = (-3)^2 - 4(1)(-10) = 9 + 40 = 49$. Then $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{3 \\pm \\sqrt{49}}{2} = \\frac{3 \\pm 7}{2}$. The solutions are $x = \\frac{10}{2} = 5$ and $x = \\frac{-4}{2} = -2$. The positive solution is $5$.",
  },
  {
    id: "q8",
    type: "mc",
    category: "Interpreting graphs",
    prompt: "The graph of $f(x) = -x^2 - 2x + 3$ is shown. Based on the graph, which statement is true?",
    graph: { kind: "parabola", a: -1, b: -2, c: 3 },
    choices: [
      { id: "a", text: "The equation $-x^2 - 2x + 3 = 0$ has two real solutions: $x = -3$ and $x = 1$.", correct: true, feedback: "Correct. These are the two x-intercepts of the parabola." },
      { id: "b", text: "The equation has one repeated real solution at $x = -1$.", feedback: "$x = -1$ is the x-coordinate of the vertex, not a root: $f(-1) = 4 \\ne 0$. The graph crosses the x-axis at two different points." },
      { id: "c", text: "The equation has no real solutions because the parabola opens downward.", feedback: "A downward-opening parabola can still cross the x-axis. This one crosses at $x = -3$ and $x = 1$." },
      { id: "d", text: "The vertex $(-1, 4)$ is a solution of the equation.", feedback: "A solution of $f(x) = 0$ must have $y = 0$. The vertex has $y = 4$, so it is the maximum point, not a root." },
    ],
    explanation:
      "The solutions of $-x^2 - 2x + 3 = 0$ are the x-intercepts of the graph. The parabola crosses the x-axis at $(-3, 0)$ and $(1, 0)$, so the solutions are $x = -3$ and $x = 1$. Check: $f(1) = -1 - 2 + 3 = 0$ and $f(-3) = -9 + 6 + 3 = 0$.",
  },
  {
    id: "q9",
    type: "mc",
    category: "Conceptual reasoning",
    prompt: "The equation $2x^2 - 8x + 6 = 0$ has the solutions $x = 1$ and $x = 3$. If you divide both sides by $2$ to get $x^2 - 4x + 3 = 0$, what happens to the solutions?",
    choices: [
      { id: "a", text: "They become $x = \\frac{1}{2}$ and $x = \\frac{3}{2}$.", feedback: "Dividing the whole equation by 2 does not divide the solutions. Test $x = 1$: $1^2 - 4(1) + 3 = 0$, so it still works." },
      { id: "b", text: "They stay the same: $x = 1$ and $x = 3$.", correct: true, feedback: "Correct. The two equations are equivalent." },
      { id: "c", text: "They disappear, because the equation changed.", feedback: "The equations are equivalent: dividing both sides by the same nonzero number keeps the same solutions." },
      { id: "d", text: "They double to $x = 2$ and $x = 6$.", feedback: "Check $x = 2$: $4 - 8 + 3 = -1 \\ne 0$. The solutions do not change when both sides are divided by 2." },
    ],
    explanation:
      "Dividing both sides of an equation by the same nonzero number produces an equivalent equation with exactly the same solutions. Substituting $x = 1$ or $x = 3$ makes $x^2 - 4x + 3$ equal to zero. This is the same balanced move we use in Step 1 of the derivation, when we divide by $a$.",
  },
  {
    id: "q10",
    type: "numeric",
    category: "Application",
    prompt: "A ball is launched from a platform. Its height in meters after $t$ seconds is modeled by $h(t) = -5t^2 + 20t + 1$. What is the maximum height the ball reaches, in meters?",
    answer: 21,
    tolerance: 1e-6,
    placeholder: "Enter height in meters",
    explanation:
      "The graph of $h$ is a downward-opening parabola because $a = -5 < 0$, so the maximum height is at the vertex. The time is $t = -\\frac{b}{2a} = -\\frac{20}{2(-5)} = 2$ seconds. The height is $h(2) = -5(2)^2 + 20(2) + 1 = -20 + 40 + 1 = 21$ meters.",
  },
];

export const QUIZ_TOTAL = QUIZ_QUESTIONS.length;

/** Parses a student's numerical answer. Returns null when the input is not a number. */
export function parseNumericAnswer(input: string): number | null {
  const cleaned = input.trim().replace(/\s+/g, "").replace(",", ".");
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function isNumericallyCorrect(input: number, answer: number, tolerance = 1e-6): boolean {
  return Math.abs(input - answer) <= Math.max(tolerance, Math.abs(answer) * 1e-9);
}

/**
 * Normalises a typed mathematical expression so that spacing, underscores, and
 * optional parentheses do not change whether the answer is accepted.
 * Example: "log_4(64) = 3" and "log4 64 = 3" both become "log464=3".
 */
export function normalizeExpressionAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/\s+/g, "")
    .replace(/_/g, "")
    .replace(/[()]/g, "")
    .replace(/[.;]+$/g, "");
}

export function isExpressionCorrect(input: string, accepted: string[] = []): boolean {
  const normalized = normalizeExpressionAnswer(input);
  if (!normalized) return false;
  return accepted.some((answer) => normalizeExpressionAnswer(answer) === normalized);
}
