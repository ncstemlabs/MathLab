import type { QuizQuestion } from "./quiz";
import { cosDeg, sinDeg } from "./trig";

/**
 * Lesson 04 knowledge check: 13 questions covering right-triangle structure,
 * the Pythagorean theorem, similar triangles, sine/cosine/tangent, choosing a
 * ratio, missing sides, missing angles, special angles, and applications.
 */
export const TRIG_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "trig-q1",
    type: "mc",
    category: "The hypotenuse",
    prompt: "Which side of the right triangle shown is the hypotenuse?",
    figure: {
      kind: "trig-right",
      a: 6,
      b: 8,
      sideText: { a: "6", b: "8", c: "10" },
      angleText: { A: null, B: null },
      ariaLabel: "A right triangle with the right angle marked and side lengths 6, 8, and 10.",
    },
    choices: [
      {
        id: "a",
        text: "The side of length 6",
        feedback: "The side of length 6 is a leg. It meets the right angle, so it cannot be the hypotenuse.",
      },
      {
        id: "b",
        text: "The side of length 8",
        feedback: "The side of length 8 is the other leg. It also meets the right angle.",
      },
      {
        id: "c",
        text: "The side of length 10",
        correct: true,
        feedback: "Correct. The hypotenuse is the side opposite the right angle, and it is the longest side.",
      },
      {
        id: "d",
        text: "The side between the two acute angles",
        feedback: "There is no single side between the two acute angles. Each acute angle is at a different vertex; the side opposite the 90° angle is the hypotenuse.",
      },
    ],
    explanation:
      "The hypotenuse is always the side opposite the right angle and the longest side. In the diagram the right angle is marked at C, so the side across from it — the side of length 10 — is the hypotenuse. The sides of lengths 6 and 8 meet at the right angle, so they are the legs. Check with the Pythagorean theorem: 6² + 8² = 36 + 64 = 100 = 10².",
  },
  {
    id: "trig-q2",
    type: "mc",
    category: "Opposite and adjacent sides",
    prompt: "In the triangle shown, θ is the reference angle at vertex A. Which side is opposite θ?",
    figure: {
      kind: "trig-right",
      a: 6,
      b: 8,
      reference: "A",
      sideText: { a: "a", b: "b", c: "c" },
      angleText: { A: "θ", B: null },
      ariaLabel:
        "A right triangle ABC with the right angle at C. The reference angle theta is at vertex A. Side a is BC, side b is AC, and side c is AB.",
    },
    choices: [
      {
        id: "a",
        text: "Side a (BC)",
        correct: true,
        feedback: "Correct. Side a joins B and C, and it does not touch vertex A, so it is opposite θ.",
      },
      {
        id: "b",
        text: "Side b (AC)",
        feedback: "Side b touches vertex A and forms one side of θ, so it is adjacent to θ, not opposite.",
      },
      {
        id: "c",
        text: "Side c (AB)",
        feedback: "Side c is across from the right angle at C, so it is the hypotenuse.",
      },
      {
        id: "d",
        text: "Both a and b",
        feedback: "Only one side can be opposite θ. Side a is opposite θ; side b is adjacent to θ.",
      },
    ],
    explanation:
      "The side opposite an angle is the side that does not touch the angle's vertex. θ is at vertex A, so the opposite side is BC, named a. Side b = AC touches A and is adjacent to θ. Side c = AB is across from the right angle, so it is the hypotenuse. If the reference angle moved to B, then b would become opposite and a adjacent.",
  },
  {
    id: "trig-q3",
    type: "numeric",
    category: "Pythagorean theorem",
    prompt:
      "A right triangle has legs of length 6 cm and 8 cm. What is the length of the hypotenuse, in centimeters?",
    answer: 10,
    tolerance: 0.01,
    placeholder: "Enter the hypotenuse in cm",
    explanation:
      "Use a² + b² = c² with a = 6 and b = 8: 6² + 8² = 36 + 64 = 100, so c² = 100. A length is positive, so c = √100 = 10 cm. Check that the hypotenuse is the longest side: 10 > 8 > 6.",
  },
  {
    id: "trig-q4",
    type: "numeric",
    category: "Similar triangles",
    prompt:
      "The two right triangles shown share the same 35° acute angle, so they are similar. Find the value of x. Round to one decimal place.",
    figure: {
      kind: "trig-similar",
      angle: 35,
      firstHyp: 5,
      secondHyp: 10,
      firstLabels: { opposite: "2.9", hypotenuse: "5" },
      secondLabels: { opposite: "x", hypotenuse: "10" },
      ariaLabel:
        "Two similar right triangles sharing a 35 degree angle. The smaller triangle has hypotenuse 5 and opposite side 2.9. The larger triangle has hypotenuse 10 and an unknown opposite side x.",
    },
    answer: 5.8,
    tolerance: 0.05,
    placeholder: "Enter x",
    explanation:
      "Similar triangles have proportional corresponding sides. Match the opposite side to the hypotenuse in each triangle: x / 10 = 2.9 / 5. Multiply both sides by 10: x = 10 × (2.9 / 5) = 10 × 0.58 = 5.8. The second triangle is twice as large, so every side doubles. Check with sine: sin 35° ≈ 0.574, and 2.9 / 5 = 0.58 is the same ratio within rounding.",
  },
  {
    id: "trig-q5",
    type: "mc",
    category: "Understanding sine",
    prompt: "For an acute angle θ in a right triangle, sin θ = 0.6. What does this tell you?",
    choices: [
      {
        id: "a",
        text: "The side opposite θ is 0.6 times the hypotenuse.",
        correct: true,
        feedback: "Correct. Sine is the ratio opposite / hypotenuse, so opposite = 0.6 × hypotenuse.",
      },
      {
        id: "b",
        text: "The side adjacent to θ is 0.6 times the hypotenuse.",
        feedback: "That is the definition of cosine, not sine: cos θ = adjacent / hypotenuse.",
      },
      {
        id: "c",
        text: "The angle θ measures 0.6°.",
        feedback: "Sine takes an angle and returns a ratio between 0 and 1. The value 0.6 is a side ratio, not an angle in degrees.",
      },
      {
        id: "d",
        text: "The side opposite θ is 0.6 times the adjacent side.",
        feedback: "Opposite divided by adjacent is tangent. Sine compares the opposite side with the hypotenuse.",
      },
    ],
    explanation:
      "sin θ = opposite / hypotenuse = 0.6 means the opposite side is 6/10 of the hypotenuse. For example, in a right triangle with hypotenuse 10 and opposite side 6, sin θ = 6/10 = 0.6 and θ ≈ 36.9°. The ratio depends only on the angle, not on the size of the triangle.",
  },
  {
    id: "trig-q6",
    type: "numeric",
    category: "Understanding cosine",
    prompt:
      "For an acute angle θ in a right triangle, the side adjacent to θ is 9 and the hypotenuse is 15. What is cos θ?",
    answer: 0.6,
    tolerance: 0.001,
    placeholder: "Enter a decimal",
    explanation:
      "Cosine is adjacent divided by hypotenuse: cos θ = 9 / 15 = 3 / 5 = 0.6. The answer is between 0 and 1, as cosine of an acute angle must be. (The opposite side would be √(15² − 9²) = √144 = 12, but it is not needed for cosine.)",
  },
  {
    id: "trig-q7",
    type: "numeric",
    category: "Understanding tangent",
    prompt:
      "In a right triangle, the side opposite θ is 5 and the side adjacent to θ is 12. What is tan θ? Round to three decimal places.",
    answer: 0.417,
    tolerance: 0.001,
    placeholder: "Enter tan θ",
    explanation:
      "Tangent is opposite divided by adjacent: tan θ = 5 / 12 ≈ 0.4167, which rounds to 0.417. Tangent compares the two legs, so the hypotenuse is not needed. If you used 5/13 you would have found sin θ, not tan θ.",
  },
  {
    id: "trig-q8",
    type: "mc",
    category: "Choosing the right ratio",
    prompt:
      "You know an acute angle θ and the hypotenuse of a right triangle. You want to find the side adjacent to θ. Which ratio should you use?",
    choices: [
      {
        id: "a",
        text: "Sine, because sin θ = opposite / hypotenuse",
        feedback: "Sine uses the opposite side, not the adjacent side. It would find the side across from θ.",
      },
      {
        id: "b",
        text: "Cosine, because cos θ = adjacent / hypotenuse",
        correct: true,
        feedback: "Correct. Cosine is the ratio that links the adjacent side and the hypotenuse.",
      },
      {
        id: "c",
        text: "Tangent, because tan θ = opposite / adjacent",
        feedback: "Tangent links the two legs, so it needs the opposite side, which you do not know.",
      },
      {
        id: "d",
        text: "The Pythagorean theorem alone, without trigonometry",
        feedback: "The Pythagorean theorem needs two known sides. You only know one side and an angle, so use a trigonometric ratio to find a second side first.",
      },
    ],
    explanation:
      "List the sides relative to θ: adjacent is unknown, hypotenuse is known, opposite is not involved. Cosine contains exactly the adjacent side and the hypotenuse, so use cos θ = adjacent / hypotenuse, then rearrange: adjacent = hypotenuse × cos θ. Choosing the ratio is always a matter of finding the formula that contains the one known side and the one unknown side.",
  },
  {
    id: "trig-q9",
    type: "numeric",
    category: "Finding a missing side",
    prompt:
      "A right triangle has a hypotenuse of 20 and an acute angle of 32°. Find the side opposite the 32° angle. Round to one decimal place.",
    figure: {
      kind: "trig-right",
      a: 20 * sinDeg(32),
      b: 20 * cosDeg(32),
      reference: "A",
      sideText: { a: "x", b: null, c: "20" },
      angleText: { A: "32°", B: null },
      ariaLabel:
        "A right triangle with reference angle 32 degrees at A, hypotenuse 20, and the opposite side marked x.",
    },
    answer: 10.6,
    tolerance: 0.1,
    placeholder: "Enter the opposite side",
    explanation:
      "The unknown side is opposite the 32° angle and the known side is the hypotenuse, so use sine: sin 32° = x / 20. Multiply both sides by 20: x = 20 sin 32° ≈ 20 × 0.529919 ≈ 10.598, which rounds to 10.6. The opposite side must be shorter than the hypotenuse, and 10.6 < 20.",
  },
  {
    id: "trig-q10",
    type: "numeric",
    category: "Finding a missing angle",
    prompt:
      "In a right triangle, the side opposite θ is 7 and the side adjacent to θ is 11. Find θ in degrees. Round to one decimal place.",
    answer: 32.5,
    tolerance: 0.15,
    placeholder: "Enter θ in degrees",
    explanation:
      "Opposite and adjacent give tangent: tan θ = 7 / 11 ≈ 0.636364. Apply inverse tangent in degree mode: θ = tan⁻¹(7/11) ≈ 32.4712°, which rounds to 32.5°. Check: tan 32.5° ≈ 0.637, close to 7/11. The calculator must be in degree mode.",
  },
  {
    id: "trig-q11",
    type: "mc",
    category: "Special angles",
    prompt: "What is the exact value of tan 60°?",
    choices: [
      {
        id: "a",
        text: "$\\sqrt{3}$",
        correct: true,
        feedback: "Correct. In a 30–60–90 triangle, the side opposite 60° is √3 times the adjacent side of length 1.",
      },
      {
        id: "b",
        text: "$1$",
        feedback: "tan 60° is greater than 1 because the opposite side is longer than the adjacent side at 60°. tan 45° = 1.",
      },
      {
        id: "c",
        text: "$\\frac{\\sqrt{3}}{3}$",
        feedback: "√3/3 is tan 30°, the reciprocal of tan 60°. At 60° the opposite side is the long leg √3, not the short leg 1.",
      },
      {
        id: "d",
        text: "$\\frac{1}{2}$",
        feedback: "1/2 is sin 30° (and cos 60°). Tangent is a ratio of the two legs, not a leg over the hypotenuse.",
      },
    ],
    explanation:
      "In a 30–60–90 triangle the sides are in the ratio 1 : √3 : 2. For the 60° angle, the opposite side is √3 and the adjacent side is 1, so tan 60° = opposite / adjacent = √3 / 1 = √3 ≈ 1.732. This matches the trend on the ratio graph: tangent grows quickly as the angle approaches 90°.",
  },
  {
    id: "trig-q12",
    type: "numeric",
    category: "Real-world application",
    prompt:
      "A ladder leans against a vertical wall. Its base is 2.5 m from the wall, and the ladder makes an angle of 68° with the ground. How long is the ladder, in meters? Round to two decimal places.",
    figure: {
      kind: "trig-right",
      a: (2.5 / cosDeg(68)) * sinDeg(68),
      b: 2.5,
      reference: "A",
      sideText: { a: null, b: "2.5 m", c: "L" },
      angleText: { A: "68°", B: null },
      ariaLabel:
        "A right triangle modeling a ladder against a wall. The base is 2.5 meters from the wall, the angle with the ground is 68 degrees, and the ladder length is marked L.",
    },
    answer: 6.67,
    tolerance: 0.02,
    placeholder: "Enter the ladder length in meters",
    explanation:
      "The wall is vertical, so the ground, wall, and ladder form a right triangle. Relative to the 68° angle at the ground, the 2.5 m distance is the adjacent side and the ladder length L is the hypotenuse. Use cosine: cos 68° = 2.5 / L. Multiply by L and divide by cos 68°: L = 2.5 / cos 68° ≈ 2.5 / 0.374607 ≈ 6.6737, which rounds to 6.67 m. Check: the ladder must be longer than its 2.5 m horizontal reach, and it is.",
  },
  {
    id: "trig-q13",
    type: "numeric",
    category: "Similar triangles in context",
    prompt:
      "A 1.6 m tall person casts a 2.4 m shadow. At the same time, a tree casts an 18 m shadow. How tall is the tree, in meters?",
    answer: 12,
    tolerance: 0.05,
    placeholder: "Enter the tree height in meters",
    explanation:
      "The sun's rays make the same angle with the ground at both places, and both the person and the tree are vertical, so the two right triangles are similar. The ratio height / shadow is constant: 1.6 / 2.4 = h / 18. The person's ratio is 1.6 / 2.4 = 2/3, so h = 18 × (2/3) = 12 m. Check: 12 / 18 = 2/3, the same ratio.",
  },
];

