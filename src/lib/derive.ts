export interface DerivationStep {
  title: string;
  operation: string;
  equation: string;
  secondary?: string;
  why: string;
  note?: string;
}

export const DERIVATION_STEPS: DerivationStep[] = [
  {
    title: "Divide everything by a",
    operation: "Divide both sides of $ax^2 + bx + c = 0$ by $a$.",
    equation: "x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a} = 0",
    why: "A quadratic equation always has $a \\ne 0$, so $a$ is a nonzero number. Dividing both sides of an equation by the same nonzero number keeps it balanced: if two quantities are equal, their quotients by $a$ are also equal. This makes the coefficient of $x^2$ equal to $1$, which is exactly what completing the square needs.",
    note: "We may divide by $a$ only because $a \\ne 0$.",
  },
  {
    title: "Move the constant term",
    operation: "Subtract $\\dfrac{c}{a}$ from both sides.",
    equation: "x^2 + \\dfrac{b}{a}x = -\\dfrac{c}{a}",
    why: "We want the left side to contain only the $x$ terms, so we can rebuild it as a perfect square. Subtracting the same quantity from both sides keeps the equation balanced. The constant moves to the right, where it will combine with the number we add in the next step.",
    note: "Now the left side holds only the $x^2$ and $x$ terms.",
  },
  {
    title: "Complete the square",
    operation: "Add $\\left(\\dfrac{b}{2a}\\right)^2$ to both sides.",
    equation: "x^2 + \\dfrac{b}{a}x + \\left(\\dfrac{b}{2a}\\right)^2 = -\\dfrac{c}{a} + \\left(\\dfrac{b}{2a}\\right)^2",
    why: "A perfect square expands as $(x + p)^2 = x^2 + 2px + p^2$. Compare $2p$ with the coefficient of $x$, which is $\\dfrac{b}{a}$. We need $2p = \\dfrac{b}{a}$, so $p = \\dfrac{b}{2a}$, and $p^2 = \\left(\\dfrac{b}{2a}\\right)^2$. Adding this same number to both sides keeps the equation balanced and turns the left side into a perfect square.",
    note: "The number to add is always half of the $x$ coefficient, squared.",
  },
  {
    title: "Factor and simplify",
    operation: "Write the left side as a perfect square. Rewrite the right side as one fraction.",
    equation: "\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}",
    secondary: "-\\dfrac{c}{a} + \\dfrac{b^2}{4a^2} = -\\dfrac{4ac}{4a^2} + \\dfrac{b^2}{4a^2} = \\dfrac{b^2 - 4ac}{4a^2}",
    why: "The left side now has the exact pattern $x^2 + 2px + p^2$ with $p = \\dfrac{b}{2a}$, so it factors as $\\left(x + \\dfrac{b}{2a}\\right)^2$. On the right, multiply the top and bottom of $-\\dfrac{c}{a}$ by $4a$ to get the common denominator $4a^2$: $-\\dfrac{c}{a} = -\\dfrac{4ac}{4a^2}$. The numerators can now be combined into $b^2 - 4ac$.",
    note: "The expression $b^2 - 4ac$ is called the discriminant. We will meet it again in the lab.",
  },
  {
    title: "Take the square root",
    operation: "Take the square root of both sides.",
    equation: "x + \\dfrac{b}{2a} = \\pm \\dfrac{\\sqrt{b^2 - 4ac}}{2a}",
    secondary: "\\sqrt{\\dfrac{b^2 - 4ac}{4a^2}} = \\dfrac{\\sqrt{b^2 - 4ac}}{2|a|}, \\qquad \\sqrt{4a^2} = 2|a|",
    why: "If a number squared equals $k$, the number can be $+\\sqrt{k}$ or $-\\sqrt{k}$, because both give $k$ when squared. That is why the right side gets a $\\pm$. For the denominator, $\\sqrt{4a^2} = 2|a|$. The $\\pm$ sign already allows both signs, so it absorbs the sign of $a$ and we can write the denominator as $2a$.",
    note: "For real solutions we need $b^2 - 4ac \\ge 0$, because a negative number has no real square root.",
  },
  {
    title: "Isolate x",
    operation: "Subtract $\\dfrac{b}{2a}$ from both sides, then combine the two fractions.",
    equation: "x = -\\dfrac{b}{2a} \\pm \\dfrac{\\sqrt{b^2 - 4ac}}{2a} = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
    why: "Subtracting $\\dfrac{b}{2a}$ from both sides removes it from the left, leaving $x$ alone. Both terms on the right now share the denominator $2a$, so they combine into a single fraction. The result is the quadratic formula.",
    note: "The $\\pm$ symbol means there are two calculations: one with $+$ and one with $-$.",
  },
];

export const QUADRATIC_FORMULA_TEX = "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}";
export const QUADRATIC_FORMULA_EXAMPLE = "\\begin{aligned} x &= \\dfrac{-(-2) \\pm \\sqrt{(-2)^2 - 4(1)(-3)}}{2(1)} \\\\[4pt] &= \\dfrac{2 \\pm \\sqrt{16}}{2} = \\dfrac{2 \\pm 4}{2} \\end{aligned}";
