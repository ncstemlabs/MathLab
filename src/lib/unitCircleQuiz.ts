import type { QuizQuestion } from "./quiz";

/**
 * Lesson 05 knowledge check: 15 questions covering the whole unit circle.
 * Answers never appear before submission; every choice carries targeted feedback.
 */
export const UNIT_CIRCLE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "uc-q1",
    type: "mc",
    category: "Understanding the unit circle",
    prompt: "Which point lies on the unit circle $x^2 + y^2 = 1$?",
    choices: [
      {
        id: "a",
        text: "$\\left(\\dfrac{\\sqrt{3}}{2}, \\dfrac{1}{2}\\right)$",
        correct: true,
        feedback: "Correct. The coordinates satisfy $x^2 + y^2 = 1$ and the point is one unit from the origin.",
      },
      {
        id: "b",
        text: "$(1, 1)$",
        feedback: "Check the equation: $1^2 + 1^2 = 2$, not $1$. This point is farther than one unit from the origin.",
      },
      {
        id: "c",
        text: "$\\left(\\dfrac{1}{2}, \\dfrac{1}{2}\\right)$",
        feedback: "Check the equation: $\\left(\\dfrac{1}{2}\\right)^2 + \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{1}{2}$, not $1$.",
      },
      {
        id: "d",
        text: "$(0, 2)$",
        feedback: "This point is two units above the origin, so $0^2 + 2^2 = 4 \\ne 1$. A unit circle has radius exactly $1$.",
      },
    ],
    explanation:
      "A point lies on the unit circle when its coordinates satisfy $x^2 + y^2 = 1$. For $\\left(\\dfrac{\\sqrt{3}}{2}, \\dfrac{1}{2}\\right)$, the squares add to $\\dfrac{3}{4} + \\dfrac{1}{4} = 1$. This is the point at $30^\\circ$.",
  },
  {
    id: "uc-q2",
    type: "mc",
    category: "Circle equation",
    prompt: "The diagram shows a point on the unit circle centered at the origin. What is the equation of this circle?",
    figure: {
      kind: "unit-circle",
      angle: 150,
      ariaLabel: "A unit circle centered at the origin with a radius drawn to a point P in Quadrant II at 150 degrees.",
    },
    choices: [
      {
        id: "a",
        text: "$x^2 + y^2 = 1$",
        correct: true,
        feedback: "Correct. Every point on the circle is one unit from the origin, so $x^2 + y^2 = 1^2 = 1$.",
      },
      {
        id: "b",
        text: "$x^2 + y^2 = 2$",
        feedback: "This circle would have radius $\\sqrt{2}$, not $1$. The unit circle has radius $1$, so the right side is $1^2 = 1$.",
      },
      {
        id: "c",
        text: "$x^2 - y^2 = 1$",
        feedback: "The circle equation comes from the Pythagorean theorem, which adds the squares: $x^2 + y^2 = r^2$. A minus sign would describe a hyperbola.",
      },
      {
        id: "d",
        text: "$(x - 1)^2 + (y - 1)^2 = 1$",
        feedback: "This circle is centered at $(1, 1)$. The unit circle is centered at the origin, so its equation uses $x^2 + y^2$.",
      },
    ],
    explanation:
      "For a point $(x, y)$ on a circle of radius $r$ centered at the origin, the Pythagorean theorem gives $x^2 + y^2 = r^2$. For the unit circle $r = 1$, so $x^2 + y^2 = 1$.",
  },
  {
    id: "uc-q3",
    type: "mc",
    category: "Degrees and radians",
    prompt: "How many radians are in one full counterclockwise revolution around the unit circle?",
    choices: [
      {
        id: "a",
        text: "$\\dfrac{\\pi}{2}$ radians",
        feedback: "That is a quarter turn ($90^\\circ$). A full turn is four quarters, so it is $4 \\times \\dfrac{\\pi}{2}$.",
      },
      {
        id: "b",
        text: "$\\pi$ radians",
        feedback: "That is a half turn ($180^\\circ$). A full turn is twice that.",
      },
      {
        id: "c",
        text: "$2\\pi$ radians",
        correct: true,
        feedback: "Correct. The full circumference is $2\\pi r = 2\\pi$ for $r = 1$, so one full turn is $2\\pi$ radians.",
      },
      {
        id: "d",
        text: "$360\\pi$ radians",
        feedback: "This confuses degrees with radians. One full turn is $360^\\circ$, which equals $2\\pi$ radians, not $360\\pi$.",
      },
    ],
    explanation:
      "In radians, an angle equals the arc length it cuts off on a unit circle. A full circle has arc length $2\\pi r = 2\\pi(1) = 2\\pi$, so $360^\\circ = 2\\pi$ radians.",
  },
  {
    id: "uc-q4",
    type: "expression",
    category: "Converting angle measures",
    prompt: "Convert $150^\\circ$ to radians. Type an exact answer in terms of $\\pi$.",
    accepted: ["5pi/6", "5*pi/6", "5π/6", "5 pi/6"],
    answerText: "$\\dfrac{5\\pi}{6}$",
    inputHelp: "Type an exact answer in terms of pi, for example 5pi/6.",
    placeholder: "e.g. 5pi/6",
    explanation:
      "Multiply by $\\dfrac{\\pi}{180^\\circ}$: $150^\\circ \\times \\dfrac{\\pi}{180^\\circ} = \\dfrac{150\\pi}{180} = \\dfrac{5\\pi}{6}$. Divide the numerator and denominator by $30$ to simplify.",
  },
  {
    id: "uc-q5",
    type: "numeric",
    category: "Converting angle measures",
    prompt: "Convert $\\dfrac{7\\pi}{6}$ radians to degrees.",
    answer: 210,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "Multiply by $\\dfrac{180^\\circ}{\\pi}$: $\\dfrac{7\\pi}{6} \\times \\dfrac{180^\\circ}{\\pi} = \\dfrac{7 \\times 180^\\circ}{6} = 7 \\times 30^\\circ = 210^\\circ$. The angle lies in Quadrant III.",
  },
  {
    id: "uc-q6",
    type: "mc",
    category: "Coordinates on the unit circle",
    prompt: "The diagram shows $\\theta = 60^\\circ$ on the unit circle. What are the coordinates $(x, y)$ of point $P$?",
    figure: {
      kind: "unit-circle",
      angle: 60,
      showTriangle: true,
      arcLabel: "60°",
      ariaLabel: "A unit circle centered at the origin. A radius runs to point P in Quadrant I at 60 degrees, with a right triangle drawn to the x-axis.",
    },
    choices: [
      {
        id: "a",
        text: "$\\left(\\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}\\right)$",
        correct: true,
        feedback: "Correct. $x = \\cos 60^\\circ = \\dfrac{1}{2}$ and $y = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.",
      },
      {
        id: "b",
        text: "$\\left(\\dfrac{\\sqrt{3}}{2}, \\dfrac{1}{2}\\right)$",
        feedback: "This swaps sine and cosine. On the unit circle the x-coordinate is cosine and the y-coordinate is sine: $x = \\cos 60^\\circ = \\dfrac{1}{2}$ and $y = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.",
      },
      {
        id: "c",
        text: "$\\left(-\\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}\\right)$",
        feedback: "The point is in Quadrant I, so both coordinates are positive. A negative x-coordinate would place it in Quadrant II.",
      },
      {
        id: "d",
        text: "$\\left(\\dfrac{1}{2}, -\\dfrac{\\sqrt{3}}{2}\\right)$",
        feedback: "A negative y-coordinate would place the point below the x-axis, in Quadrant IV. At $60^\\circ$ the point is above the x-axis.",
      },
    ],
    explanation:
      "Draw a right triangle from $P$ to the x-axis. Its hypotenuse is the radius $1$, and the $60^\\circ$ angle is at the origin. In a $30$-$60$-$90$ triangle the side opposite $60^\\circ$ is $\\dfrac{\\sqrt{3}}{2}$ when the hypotenuse is $1$, and the side adjacent is $\\dfrac{1}{2}$. So $x = \\cos 60^\\circ = \\dfrac{1}{2}$ and $y = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.",
  },
  {
    id: "uc-q7",
    type: "mc",
    category: "Sine and cosine relationships",
    prompt: "A point on the unit circle has $\\cos\\theta = -0.6$ and lies in Quadrant II. What is $\\sin\\theta$?",
    choices: [
      {
        id: "a",
        text: "$0.8$",
        correct: true,
        feedback: "Correct. From $x^2 + y^2 = 1$, $y^2 = 1 - (-0.6)^2 = 0.64$, so $y = 0.8$ in Quadrant II.",
      },
      {
        id: "b",
        text: "$-0.8$",
        feedback: "In Quadrant II the y-coordinate is positive, and sine is the y-coordinate. So $\\sin\\theta$ must be positive.",
      },
      {
        id: "c",
        text: "$0.4$",
        feedback: "Use the unit circle equation: $(-0.6)^2 + y^2 = 1$ gives $y^2 = 0.64$, so $y = 0.8$. Subtracting $0.6$ from $1$ instead of squaring is the slip here.",
      },
      {
        id: "d",
        text: "$0.6$",
        feedback: "Check: $(-0.6)^2 + 0.6^2 = 0.36 + 0.36 = 0.72$, not $1$. You need $y^2 = 0.64$.",
      },
    ],
    explanation:
      "On the unit circle, $x = \\cos\\theta$ and $y = \\sin\\theta$, so $(-0.6)^2 + y^2 = 1$. This gives $0.36 + y^2 = 1$, so $y^2 = 0.64$ and $y = \\pm 0.8$. Because the point is in Quadrant II, $y > 0$, so $\\sin\\theta = 0.8$.",
  },
  {
    id: "uc-q8",
    type: "mc",
    category: "Quadrant signs",
    prompt: "The diagram shows $\\theta = 225^\\circ$ on the unit circle. In which quadrant does the terminal point lie, and what are the signs of $\\sin\\theta$ and $\\cos\\theta$?",
    figure: {
      kind: "unit-circle",
      angle: 225,
      arcLabel: "225°",
      ariaLabel: "A unit circle centered at the origin with point P in Quadrant III at 225 degrees.",
    },
    choices: [
      {
        id: "a",
        text: "Quadrant III, with $\\sin\\theta < 0$ and $\\cos\\theta < 0$",
        correct: true,
        feedback: "Correct. $225^\\circ$ is between $180^\\circ$ and $270^\\circ$, so both $x$ and $y$ are negative.",
      },
      {
        id: "b",
        text: "Quadrant II, with $\\sin\\theta > 0$ and $\\cos\\theta < 0$",
        feedback: "Quadrant II covers $90^\\circ$ to $180^\\circ$. The angle $225^\\circ$ is past $180^\\circ$, so the point is in Quadrant III.",
      },
      {
        id: "c",
        text: "Quadrant III, with $\\sin\\theta > 0$ and $\\cos\\theta < 0$",
        feedback: "Quadrant III is right, but there both $y = \\sin\\theta$ and $x = \\cos\\theta$ are negative. Only tangent is positive there.",
      },
      {
        id: "d",
        text: "Quadrant IV, with $\\sin\\theta < 0$ and $\\cos\\theta > 0$",
        feedback: "Quadrant IV is between $270^\\circ$ and $360^\\circ$. At $225^\\circ$ the point is still left of the y-axis, in Quadrant III.",
      },
    ],
    explanation:
      "The angle $225^\\circ$ lies between $180^\\circ$ and $270^\\circ$, which is Quadrant III. There $x = \\cos\\theta < 0$ and $y = \\sin\\theta < 0$. Tangent is positive because $\\tan\\theta = \\dfrac{y}{x} = \\dfrac{\\text{negative}}{\\text{negative}}$ is positive.",
  },
  {
    id: "uc-q9",
    type: "mc",
    category: "Special-angle values",
    prompt: "What is the exact value of $\\sin 120^\\circ$?",
    choices: [
      {
        id: "a",
        text: "$\\dfrac{\\sqrt{3}}{2}$",
        correct: true,
        feedback: "Correct. The reference angle is $60^\\circ$, and sine is positive in Quadrant II, so $\\sin 120^\\circ = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.",
      },
      {
        id: "b",
        text: "$\\dfrac{1}{2}$",
        feedback: "That is $\\sin 30^\\circ$ (or $\\sin 150^\\circ$). The reference angle of $120^\\circ$ is $60^\\circ$, whose sine is $\\dfrac{\\sqrt{3}}{2}$.",
      },
      {
        id: "c",
        text: "$-\\dfrac{\\sqrt{3}}{2}$",
        feedback: "The sign is wrong. At $120^\\circ$ the point is in Quadrant II, where $y = \\sin\\theta$ is positive.",
      },
      {
        id: "d",
        text: "$-\\dfrac{1}{2}$",
        feedback: "That is $\\sin 210^\\circ$ or $\\sin 330^\\circ$. At $120^\\circ$, sine is positive and the reference angle is $60^\\circ$.",
      },
    ],
    explanation:
      "$120^\\circ$ is in Quadrant II, where sine is positive. Its reference angle is $180^\\circ - 120^\\circ = 60^\\circ$. Using symmetry, $\\sin 120^\\circ = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.",
  },
  {
    id: "uc-q10",
    type: "expression",
    category: "Exact values",
    prompt: "What is the exact value of $\\cos 225^\\circ$?",
    accepted: ["-sqrt(2)/2", "-sqrt2/2", "-√2/2", "-sqrt(2)/2"],
    answerText: "$-\\dfrac{\\sqrt{2}}{2}$",
    inputHelp: "Type an exact answer using sqrt(2), for example -sqrt(2)/2.",
    placeholder: "e.g. -sqrt(2)/2",
    explanation:
      "$225^\\circ$ lies in Quadrant III, where cosine is negative. Its reference angle is $225^\\circ - 180^\\circ = 45^\\circ$. Since $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, symmetry gives $\\cos 225^\\circ = -\\dfrac{\\sqrt{2}}{2}$.",
  },
  {
    id: "uc-q11",
    type: "numeric",
    category: "Reference angles",
    prompt: "The diagram shows $\\theta = 300^\\circ$. What is the reference angle for $\\theta$, in degrees?",
    figure: {
      kind: "unit-circle",
      angle: 300,
      arcLabel: "300°",
      ariaLabel: "A unit circle centered at the origin with point P in Quadrant IV at 300 degrees.",
    },
    answer: 60,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "The angle $300^\\circ$ lies in Quadrant IV, between $270^\\circ$ and $360^\\circ$. The reference angle is the smallest positive angle between the terminal side and the x-axis: $360^\\circ - 300^\\circ = 60^\\circ$.",
  },
  {
    id: "uc-q12",
    type: "numeric",
    category: "Coterminal angles",
    prompt: "Which negative angle between $-360^\\circ$ and $0^\\circ$ is coterminal with $150^\\circ$?",
    answer: -210,
    tolerance: 0.01,
    placeholder: "Enter a negative angle in degrees",
    explanation:
      "Coterminal angles differ by whole turns of $360^\\circ$: $\\theta + 360^\\circ k$. Subtracting one full turn gives $150^\\circ - 360^\\circ = -210^\\circ$. It lands on the same terminal side in Quadrant II.",
  },
  {
    id: "uc-q13",
    type: "mc",
    category: "Negative angles",
    prompt: "The diagram shows the negative angle $\\theta = -60^\\circ$, measured clockwise from the positive x-axis. What are the coordinates of its terminal point?",
    figure: {
      kind: "unit-circle",
      angle: -60,
      arcLabel: "-60°",
      ariaLabel: "A unit circle centered at the origin showing a clockwise rotation of 60 degrees from the positive x-axis to point P in Quadrant IV.",
    },
    choices: [
      {
        id: "a",
        text: "$\\left(\\dfrac{1}{2}, -\\dfrac{\\sqrt{3}}{2}\\right)$",
        correct: true,
        feedback: "Correct. $-60^\\circ$ is coterminal with $300^\\circ$: $x = \\cos(-60^\\circ) = \\dfrac{1}{2}$ and $y = \\sin(-60^\\circ) = -\\dfrac{\\sqrt{3}}{2}$.",
      },
      {
        id: "b",
        text: "$\\left(\\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}\\right)$",
        feedback: "This is the point for $+60^\\circ$ in Quadrant I. A negative angle rotates clockwise, below the x-axis, so the y-coordinate is negative.",
      },
      {
        id: "c",
        text: "$\\left(-\\dfrac{1}{2}, -\\dfrac{\\sqrt{3}}{2}\\right)$",
        feedback: "The x-coordinate is wrong: $\\cos(-60^\\circ) = \\cos 60^\\circ = \\dfrac{1}{2}$ is positive in Quadrant IV.",
      },
      {
        id: "d",
        text: "$\\left(\\dfrac{\\sqrt{3}}{2}, \\dfrac{1}{2}\\right)$",
        feedback: "This swaps the coordinates and uses a positive y-value. At $-60^\\circ$, the reference angle is $60^\\circ$, so $x = \\dfrac{1}{2}$ and $y = -\\dfrac{\\sqrt{3}}{2}$.",
      },
    ],
    explanation:
      "Rotating $60^\\circ$ clockwise from the positive x-axis lands in Quadrant IV at the same point as $300^\\circ$. The reference angle is $60^\\circ$, with $\\cos 60^\\circ = \\dfrac{1}{2}$ and $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$. In Quadrant IV, cosine is positive and sine is negative, so the coordinates are $\\left(\\dfrac{1}{2}, -\\dfrac{\\sqrt{3}}{2}\\right)$.",
  },
  {
    id: "uc-q14",
    type: "mc",
    category: "Undefined tangent",
    prompt: "At $\\theta = 90^\\circ$, the terminal point is $(0, 1)$. Why is $\\tan 90^\\circ$ undefined?",
    figure: {
      kind: "unit-circle",
      angle: 90,
      arcLabel: "90°",
      ariaLabel: "A unit circle centered at the origin with point P at the top of the circle at 90 degrees.",
    },
    choices: [
      {
        id: "a",
        text: "Because $\\tan\\theta = \\dfrac{y}{x}$, and $x = \\cos 90^\\circ = 0$, so the ratio divides by zero.",
        correct: true,
        feedback: "Correct. Tangent is the ratio of the coordinates $\\dfrac{y}{x}$, and dividing by zero is undefined.",
      },
      {
        id: "b",
        text: "Because $\\sin 90^\\circ = 0$, which makes the numerator of the tangent ratio zero.",
        feedback: "At $90^\\circ$, $\\sin 90^\\circ = y = 1$, not $0$. The problem is the denominator $x = 0$.",
      },
      {
        id: "c",
        text: "Because tangent is never defined for any angle on an axis.",
        feedback: "Tangent is defined on most axis points: for example, at $0^\\circ$ and $180^\\circ$, $\\tan\\theta = 0$. It fails only when $x = 0$.",
      },
      {
        id: "d",
        text: "Because $\\tan\\theta = \\dfrac{x}{y}$, and $y = 0$ at $90^\\circ$.",
        feedback: "The tangent ratio is $\\dfrac{y}{x}$, not $\\dfrac{x}{y}$. Also, at $90^\\circ$ the y-coordinate is $1$, while the x-coordinate is $0$.",
      },
    ],
    explanation:
      "Tangent is the ratio of sine to cosine, which on the unit circle is $\\tan\\theta = \\dfrac{y}{x}$. At $90^\\circ$ the point is $(0, 1)$, so $\\tan 90^\\circ = \\dfrac{1}{0}$, which is undefined. The same happens at $270^\\circ$, where the point is $(0, -1)$.",
  },
  {
    id: "uc-q15",
    type: "mc",
    category: "Conceptual reasoning",
    prompt: "Why is $\\sin^2\\theta + \\cos^2\\theta = 1$ true for every angle $\\theta$?",
    choices: [
      {
        id: "a",
        text: "Because $(\\cos\\theta, \\sin\\theta)$ is a point on the unit circle $x^2 + y^2 = 1$.",
        correct: true,
        feedback: "Correct. Substitute $x = \\cos\\theta$ and $y = \\sin\\theta$ into the circle equation to get $\\cos^2\\theta + \\sin^2\\theta = 1$.",
      },
      {
        id: "b",
        text: "Because sine and cosine are reciprocals of each other.",
        feedback: "Sine and cosine are not reciprocals: for example, at $30^\\circ$, $\\sin 30^\\circ = \\dfrac{1}{2}$ and $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, and their product is not $1$.",
      },
      {
        id: "c",
        text: "Because sine and cosine always add to $1$.",
        feedback: "The values themselves do not add to $1$: at $60^\\circ$, $\\sin 60^\\circ + \\cos 60^\\circ = \\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{2} \\approx 1.366$. It is their squares that add to $1$.",
      },
      {
        id: "d",
        text: "Because tangent equals $1$ on the unit circle.",
        feedback: "Tangent is not always $1$; it equals $1$ only at $45^\\circ$ and $225^\\circ$ (plus full turns), and it is undefined at $90^\\circ$ and $270^\\circ$.",
      },
    ],
    explanation:
      "Every angle $\\theta$ selects a point $(x, y) = (\\cos\\theta, \\sin\\theta)$ on the unit circle. That point satisfies the circle equation $x^2 + y^2 = 1$. Substituting $x = \\cos\\theta$ and $y = \\sin\\theta$ gives $\\cos^2\\theta + \\sin^2\\theta = 1$. Squaring makes the result positive in every quadrant, so the identity holds for all angles, including negative angles and angles greater than $360^\\circ$.",
  },
];

export const UNIT_CIRCLE_QUIZ_TOTAL = UNIT_CIRCLE_QUIZ_QUESTIONS.length;
