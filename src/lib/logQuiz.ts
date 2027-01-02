import type { QuizQuestion } from "./quiz";

export const LOG_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    type: "mc",
    category: "Exponent fundamentals",
    prompt: "Which expression is equal to $3^4$?",
    choices: [
      {
        id: "a",
        text: "$3 \\times 4$",
        feedback: "That is multiplication: $3 \\times 4 = 12$. An exponent means repeated multiplication, not multiplication by the exponent.",
      },
      {
        id: "b",
        text: "$3 \\times 3 \\times 3 \\times 3$",
        correct: true,
        feedback: "Correct. The base is 3 and the exponent 4 means four factors of 3.",
      },
      {
        id: "c",
        text: "$4 \\times 4 \\times 4$",
        feedback: "The base is 3, not 4. The exponent 4 tells you how many copies of 3 to multiply.",
      },
      {
        id: "d",
        text: "$3 + 3 + 3 + 3$",
        feedback: "Repeated addition gives $3 \\times 4 = 12$. An exponent means repeated multiplication.",
      },
    ],
    explanation:
      "$3^4$ has base 3 and exponent 4, so it means $3 \\times 3 \\times 3 \\times 3 = 81$.",
  },
  {
    id: "q2",
    type: "mc",
    category: "Exponent properties",
    prompt: "Simplify $(x^3)^2 \\cdot x^4$ for $x > 0$.",
    choices: [
      {
        id: "a",
        text: "$x^9$",
        feedback: "Check the first step: $(x^3)^2 = x^{3 \\cdot 2} = x^6$. Then multiply $x^6$ by $x^4$ by adding the exponents.",
      },
      {
        id: "b",
        text: "$x^{10}$",
        correct: true,
        feedback: "Correct. $(x^3)^2 = x^6$, and $x^6 \\cdot x^4 = x^{6+4} = x^{10}$.",
      },
      {
        id: "c",
        text: "$x^{24}$",
        feedback: "For a power of a power, multiply the exponents: $(x^3)^2 = x^6$, not $x^{24}$. Then add exponents when multiplying powers with the same base.",
      },
      {
        id: "d",
        text: "$x^{14}$",
        feedback: "Use the power-of-a-power rule first: $(x^3)^2 = x^6$. Then add the exponents: $6 + 4 = 10$.",
      },
    ],
    explanation:
      "Power of a power: $(x^3)^2 = x^{3 \\cdot 2} = x^6$. Product rule: $x^6 \\cdot x^4 = x^{6+4} = x^{10}$.",
  },
  {
    id: "q3",
    type: "mc",
    category: "Negative exponents",
    prompt: "What is the value of $4^{-2}$?",
    choices: [
      {
        id: "a",
        text: "$-16$",
        feedback: "A negative exponent does not make the result negative. It tells you to take the reciprocal: $4^{-2} = \\frac{1}{4^2}$.",
      },
      {
        id: "b",
        text: "$-8$",
        feedback: "The negative sign is in the exponent, not in front of the power. $4^{-2} = \\frac{1}{4^2} = \\frac{1}{16}$.",
      },
      {
        id: "c",
        text: "$\\frac{1}{16}$",
        correct: true,
        feedback: "Correct. $4^{-2} = \\frac{1}{4^2} = \\frac{1}{16}$.",
      },
      {
        id: "d",
        text: "$\\frac{1}{8}$",
        feedback: "Use the exponent 2 on the base 4: $4^2 = 16$, so $4^{-2} = \\frac{1}{16}$.",
      },
    ],
    explanation:
      "For $a \\ne 0$, $a^{-n} = \\frac{1}{a^n}$. So $4^{-2} = \\frac{1}{4^2} = \\frac{1}{16}$.",
  },
  {
    id: "q4",
    type: "numeric",
    category: "Fractional exponents",
    prompt: "Evaluate $27^{1/3}$. Enter a number.",
    answer: 3,
    tolerance: 1e-6,
    placeholder: "Enter a number",
    explanation:
      "A fractional exponent $a^{1/n}$ means the $n$th root: $a^{1/3} = \\sqrt[3]{a}$. Here $27 = 3^3$, so $27^{1/3} = \\sqrt[3]{27} = 3$.",
  },
  {
    id: "q5",
    type: "mc",
    category: "Meaning of logarithms",
    prompt: "What question does $\\log_2(16)$ answer?",
    choices: [
      {
        id: "a",
        text: "What is $2 \\times 16$?",
        feedback: "A logarithm is not multiplication. It asks for an exponent.",
      },
      {
        id: "b",
        text: "To what power must 2 be raised to get 16?",
        correct: true,
        feedback: "Correct. $\\log_2(16)$ is the exponent $y$ such that $2^y = 16$.",
      },
      {
        id: "c",
        text: "What is $16^2$?",
        feedback: "$16^2$ is a power of 16. A logarithm asks for the exponent on the base 2, not the value of $16^2$.",
      },
      {
        id: "d",
        text: "To what power must 16 be raised to get 2?",
        feedback: "The base stays as written: 2. The argument, 16, is the result you want to reach.",
      },
    ],
    explanation:
      "$\\log_b(x)$ asks: what exponent $y$ makes $b^y = x$? So $\\log_2(16)$ asks for the power of 2 that gives 16. Since $2^4 = 16$, $\\log_2(16) = 4$.",
  },
  {
    id: "q6",
    type: "expression",
    category: "Converting forms",
    prompt: "Write the equation $4^3 = 64$ in logarithmic form.",
    accepted: ["log_4(64)=3", "log_4 64=3", "log4(64)=3"],
    answerText: "$\\log_4(64) = 3$",
    placeholder: "log_4(64) = 3",
    inputHelp: "Type it like log_4(64) = 3.",
    explanation:
      "The base of the power is 4, the exponent is 3, and the result is 64. In logarithmic form, $\\log_b(x) = y$ means $b^y = x$, so $4^3 = 64$ becomes $\\log_4(64) = 3$.",
  },
  {
    id: "q7",
    type: "numeric",
    category: "Evaluating logarithms",
    prompt: "Evaluate $\\log_3(81)$.",
    answer: 4,
    tolerance: 1e-6,
    placeholder: "Enter a number",
    explanation:
      "Ask: 3 to what power equals 81? $3^1 = 3$, $3^2 = 9$, $3^3 = 27$, $3^4 = 81$. Therefore $\\log_3(81) = 4$.",
  },
  {
    id: "q8",
    type: "mc",
    category: "Logarithm properties",
    prompt: "For $M > 0$ and $N > 0$, which expression is equal to $\\log_b(M^3 N)$?",
    choices: [
      {
        id: "a",
        text: "$3\\log_b(M) + \\log_b(N)$",
        correct: true,
        feedback: "Correct. Use the product rule, then the power rule: $\\log_b(M^3 N) = \\log_b(M^3) + \\log_b(N) = 3\\log_b(M) + \\log_b(N)$.",
      },
      {
        id: "b",
        text: "$\\log_b(M) + 3\\log_b(N)$",
        feedback: "The exponent 3 belongs to $M$, not $N$. It moves in front of $\\log_b(M)$.",
      },
      {
        id: "c",
        text: "$3\\log_b(MN)$",
        feedback: "$3\\log_b(MN)$ equals $\\log_b((MN)^3) = \\log_b(M^3N^3)$, which has an extra $N^3$.",
      },
      {
        id: "d",
        text: "$3(\\log_b(M) + \\log_b(N))$",
        feedback: "Expanding this would give $3\\log_b(M) + 3\\log_b(N)$, but the original expression has $N$ with no exponent.",
      },
    ],
    explanation:
      "First apply the product rule: $\\log_b(M^3 N) = \\log_b(M^3) + \\log_b(N)$. Then apply the power rule to the first term: $\\log_b(M^3) = 3\\log_b(M)$. The result is $3\\log_b(M) + \\log_b(N)$.",
  },
  {
    id: "q9",
    type: "mc",
    category: "Solving log equations",
    prompt: "Solve $\\log_2(x) + \\log_2(x - 2) = 3$ for real $x$.",
    choices: [
      {
        id: "a",
        text: "$x = 4$ only",
        correct: true,
        feedback: "Correct. Combining the logarithms gives $x(x-2) = 8$, so $x = 4$ or $x = -2$. But $x = -2$ makes the original arguments negative, so it is rejected.",
      },
      {
        id: "b",
        text: "$x = 4$ and $x = -2$",
        feedback: "Both values solve the combined quadratic $x(x-2)=8$, but $x=-2$ is extraneous: $\\log_2(-2)$ is not a real number.",
      },
      {
        id: "c",
        text: "$x = -2$ only",
        feedback: "$x = -2$ makes both $x$ and $x - 2$ negative, so the original logarithms are undefined. Check $x = 4$: $\\log_2(4) + \\log_2(2) = 2 + 1 = 3$.",
      },
      {
        id: "d",
        text: "No real solution",
        feedback: "Try $x = 4$: $\\log_2(4) + \\log_2(2) = 2 + 1 = 3$, so there is a valid solution. Only the negative candidate is rejected.",
      },
    ],
    explanation:
      "The arguments must be positive, so $x > 2$. The product rule gives $\\log_2(x(x-2)) = 3$, which converts to $x(x-2) = 2^3 = 8$. Rearranging, $x^2 - 2x - 8 = 0$, so $(x-4)(x+2)=0$ and $x=4$ or $x=-2$. Because $x$ must be greater than 2, $x=-2$ is extraneous. The only solution is $x = 4$. Check: $\\log_2(4) + \\log_2(2) = 2 + 1 = 3$.",
  },
  {
    id: "q10",
    type: "mc",
    category: "Inverse functions",
    prompt: "The point $(3, 64)$ lies on the graph of $y = b^x$. Which point must lie on the graph of $y = \\log_b(x)$?",
    choices: [
      {
        id: "a",
        text: "$(3, 64)$",
        feedback: "The logarithmic graph swaps the coordinates of the exponential graph. The point $(3,64)$ stays on the exponential graph only.",
      },
      {
        id: "b",
        text: "$(64, 3)$",
        correct: true,
        feedback: "Correct. Exponential and logarithmic functions with the same base are inverses, so the point $(3, 64)$ reflects to $(64, 3)$.",
      },
      {
        id: "c",
        text: "$(1/64, 3)$",
        feedback: "Reflection across $y = x$ swaps the coordinates. It does not take a reciprocal of the x-coordinate.",
      },
      {
        id: "d",
        text: "$(-3, 64)$",
        feedback: "The inputs do not change sign under reflection across $y = x$. The x- and y-coordinates simply swap.",
      },
    ],
    explanation:
      "If $(3, 64)$ lies on $y = b^x$, then $b^3 = 64$ (so $b = 4$). On the inverse graph $y = \\log_b(x)$, the input and output swap: $\\log_b(64) = 3$. Therefore the point $(64, 3)$ lies on the logarithmic graph.",
  },
  {
    id: "q11",
    type: "mc",
    category: "Interpreting graphs",
    prompt: "The graph of $y = \\log_2(x)$ is shown. Which statement correctly describes the graph?",
    graph: {
      kind: "log",
      base: 2,
      ariaLabel:
        "Graph of y equals log base 2 of x on a dark coordinate grid. The curve rises from near the negative y axis, passes through (1, 0), and continues upward to the right. The y axis is a vertical asymptote at x = 0.",
    },
    choices: [
      {
        id: "a",
        text: "It has a vertical asymptote at $x = 0$, passes through $(1, 0)$, and increases as $x$ increases.",
        correct: true,
        feedback: "Correct. The argument must be positive, so the domain is $x > 0$. The graph approaches the y-axis as a vertical asymptote and passes through $(1, 0)$ because $\\log_2(1) = 0$.",
      },
      {
        id: "b",
        text: "It has a horizontal asymptote at $y = 0$, passes through $(0, 1)$, and increases as $x$ increases.",
        feedback: "Those features belong to the exponential graph $y = 2^x$. The logarithmic graph has a vertical asymptote at $x = 0$ and passes through $(1, 0)$.",
      },
      {
        id: "c",
        text: "It has a vertical asymptote at $x = 2$ and passes through $(0, 0)$.",
        feedback: "The asymptote is the y-axis, $x = 0$, because $\\log_2(x)$ is undefined at $x = 0$. The point $(1, 0)$ is on the graph, not $(0, 0)$.",
      },
      {
        id: "d",
        text: "It is defined for every real $x$, including negative values.",
        feedback: "Logarithms of negative numbers are not real numbers. The domain of $\\log_2(x)$ is $x > 0$.",
      },
    ],
    explanation:
      "For $y = \\log_2(x)$, the argument $x$ must be positive, so the domain is $(0, \\infty)$. As $x$ approaches 0 from the right, $\\log_2(x) \\to -\\infty$, giving a vertical asymptote at $x = 0$. Also $\\log_2(1) = 0$, and because the base 2 is greater than 1, the graph increases as $x$ increases.",
  },
  {
    id: "q12",
    type: "numeric",
    category: "Application",
    prompt:
      "An investment grows by 5% per year, compounded annually. How many years does it take to double? Round to one decimal place.",
    answer: 14.2,
    tolerance: 0.05,
    placeholder: "Enter years",
    explanation:
      "After $t$ years, the value is $P(1.05)^t$, where $P$ is the starting amount. Doubling means $P(1.05)^t = 2P$, so $(1.05)^t = 2$. Take the logarithm of both sides: $t\\log(1.05) = \\log(2)$, so $t = \\frac{\\log(2)}{\\log(1.05)} \\approx 14.2$ years. Check: $1.05^{14.2} \\approx 2.00$.",
  },
];
