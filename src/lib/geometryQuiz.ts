import type { QuizQuestion } from "./quiz";

export const GEOMETRY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    type: "mc",
    category: "Angle types",
    prompt: "Which type of angle measures $145^\\circ$?",
    choices: [
      { id: "a", text: "Acute", feedback: "An acute angle is between $0^\\circ$ and $90^\\circ$. The angle $145^\\circ$ is larger than $90^\\circ$." },
      { id: "b", text: "Right", feedback: "A right angle measures exactly $90^\\circ$." },
      { id: "c", text: "Obtuse", correct: true, feedback: "Correct. An obtuse angle is greater than $90^\\circ$ and less than $180^\\circ$." },
      { id: "d", text: "Reflex", feedback: "A reflex angle is greater than $180^\\circ$ and less than $360^\\circ$." },
    ],
    explanation:
      "Since $90^\\circ < 145^\\circ < 180^\\circ$, the angle is obtuse. It is more than a quarter turn but less than a half turn.",
  },
  {
    id: "q2",
    type: "numeric",
    category: "Complementary angles",
    prompt: "Angles $A$ and $B$ are complementary. If $A = 37^\\circ$, what is the measure of angle $B$, in degrees?",
    answer: 53,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "Complementary angles add to $90^\\circ$: $A + B = 90^\\circ$, so $B = 90^\\circ - 37^\\circ = 53^\\circ$. Check: $37^\\circ + 53^\\circ = 90^\\circ$.",
  },
  {
    id: "q3",
    type: "numeric",
    category: "Vertical angles",
    prompt: "The diagram shows two intersecting straight lines. One angle measures $118^\\circ$. Find the value of $x$, in degrees.",
    figure: {
      kind: "vertical-angles",
      angle: 118,
      unknown: "vertical",
      ariaLabel: "Two intersecting lines with one angle of 118 degrees and an unknown angle marked x.",
    },
    answer: 118,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "The angle marked $x$ is vertically opposite the $118^\\circ$ angle: the two angles are opposite each other where the lines cross. Vertical angles are always equal. Each is also supplementary to the adjacent angle ($180^\\circ - 118^\\circ = 62^\\circ$), so $x = 118$.",
  },
  {
    id: "q4",
    type: "numeric",
    category: "Parallel lines",
    prompt: "In the diagram, the two horizontal lines are parallel and are cut by a transversal. One angle measures $112^\\circ$. Find the value of $x$, in degrees.",
    figure: {
      kind: "parallel-angles",
      angle: 112,
      relation: "same-side-interior",
      ariaLabel: "Two parallel lines cut by a transversal with one angle of 112 degrees and an unknown angle x between the lines on the same side of the transversal.",
    },
    answer: 68,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "The $112^\\circ$ angle and the angle $x$ are same-side interior angles: both lie between the parallel lines, on the same side of the transversal. Same-side interior angles are supplementary, so $x + 112^\\circ = 180^\\circ$ and $x = 68$.",
  },
  {
    id: "q5",
    type: "mc",
    category: "Transversals",
    prompt: "Two parallel lines are cut by a transversal. Which pair of angles is always supplementary?",
    choices: [
      { id: "a", text: "Alternate interior angles", feedback: "Alternate interior angles are equal when the lines are parallel, so they are supplementary only in the special case where both are $90^\\circ$." },
      { id: "b", text: "Corresponding angles", feedback: "Corresponding angles are equal when the lines are parallel." },
      { id: "c", text: "Same-side interior angles", correct: true, feedback: "Correct. Same-side interior angles add to $180^\\circ$ when the lines are parallel." },
      { id: "d", text: "Alternate exterior angles", feedback: "Alternate exterior angles are equal when the lines are parallel." },
    ],
    explanation:
      "Alternate interior angles are equal, and each same-side interior angle is supplementary to its alternate interior partner (a linear pair with the corresponding angle). So same-side interior angles add to $180^\\circ$. For example, if one is $112^\\circ$, the other is $68^\\circ$.",
  },
  {
    id: "q6",
    type: "mc",
    category: "Triangle classification",
    prompt: "A triangle has side lengths $5$, $5$, and $8$. Classify it by its sides and by its angles.",
    choices: [
      { id: "a", text: "Equilateral and acute", feedback: "Two sides are 5 and the third is 8, so the sides are not all equal. Also, the angle opposite the side of length 8 is obtuse." },
      { id: "b", text: "Isosceles and acute", feedback: "It is isosceles, but the angle opposite the side of length 8 is obtuse. Use the cosine rule: $\\cos C = \\frac{5^2+5^2-8^2}{2 \\cdot 5 \\cdot 5} = -0.28$, so $C \\approx 106.3^\\circ$." },
      { id: "c", text: "Isosceles and obtuse", correct: true, feedback: "Correct. Two equal sides make it isosceles, and the angle opposite the 8-unit side is about $106.3^\\circ$, which is obtuse." },
      { id: "d", text: "Scalene and obtuse", feedback: "Two sides are equal (5 and 5), so the triangle is isosceles, not scalene." },
    ],
    explanation:
      "Two sides have the same length, so the triangle is isosceles. The angle opposite the longest side (8) is the largest angle. Using the cosine rule, $\\cos C = \\frac{5^2 + 5^2 - 8^2}{2(5)(5)} = \\frac{-14}{50} = -0.28$, so $C \\approx 106.3^\\circ$. Because one angle is greater than $90^\\circ$, the triangle is obtuse. The answer is isosceles and obtuse.",
  },
  {
    id: "q7",
    type: "numeric",
    category: "Triangle angle sum",
    prompt: "In the triangle shown, two interior angles measure $54^\\circ$ and $71^\\circ$. Find the value of $x$, in degrees.",
    figure: {
      kind: "triangle-angles",
      angles: [54, 71, null],
      ariaLabel: "A triangle with interior angles 54 degrees, 71 degrees, and an unknown angle marked x.",
    },
    answer: 55,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "The interior angles of a triangle add to $180^\\circ$: $54^\\circ + 71^\\circ + x = 180^\\circ$. First $54 + 71 = 125$, so $x = 180^\\circ - 125^\\circ = 55^\\circ$.",
  },
  {
    id: "q8",
    type: "numeric",
    category: "Exterior angle theorem",
    prompt: "In the diagram, an exterior angle of the triangle measures $128^\\circ$. One remote interior angle measures $61^\\circ$. Find $x$, the measure of the other remote interior angle, in degrees.",
    figure: {
      kind: "exterior-angle",
      a: 61,
      b: null,
      exterior: 128,
      ariaLabel: "A triangle with one side extended to form an exterior angle of 128 degrees. One interior angle is 61 degrees and another interior angle is marked x.",
    },
    answer: 67,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "An exterior angle of a triangle equals the sum of the two remote (non-adjacent) interior angles: $128^\\circ = 61^\\circ + x$, so $x = 67^\\circ$. Check with the triangle angle sum: the interior angle at C is $180^\\circ - 128^\\circ = 52^\\circ$, and $61^\\circ + 67^\\circ + 52^\\circ = 180^\\circ$.",
  },
  {
    id: "q9",
    type: "mc",
    category: "Triangle inequality",
    prompt: "Which set of side lengths can form a triangle?",
    choices: [
      { id: "a", text: "$2,\\ 6,\\ 9$", feedback: "The two shorter sides add to $2 + 6 = 8$, which is less than $9$. They cannot reach the longest side." },
      { id: "b", text: "$4,\\ 5,\\ 9$", feedback: "$4 + 5 = 9$. The two shorter sides just meet the longest side, which makes a flat, degenerate figure, not a triangle. The inequality must be strict." },
      { id: "c", text: "$7,\\ 9,\\ 15$", correct: true, feedback: "Correct. $7 + 9 = 16 > 15$, and the other two sums are larger still." },
      { id: "d", text: "$3,\\ 4,\\ 8$", feedback: "$3 + 4 = 7$, which is less than $8$. The two shorter sides cannot meet." },
    ],
    explanation:
      "A triangle exists only when the sum of any two sides is greater than the third side: $a + b > c$, $b + c > a$, and $c + a > b$. For $7, 9, 15$, the tightest check is $7 + 9 = 16 > 15$, and the other two sums are clearly larger. Every other choice fails the strict inequality.",
  },
  {
    id: "q10",
    type: "mc",
    category: "Triangle centers",
    prompt: "The three perpendicular bisectors of a triangle meet at a single point. What is this point called?",
    choices: [
      { id: "a", text: "Centroid", feedback: "The centroid is the point where the three medians meet. Each median joins a vertex to the midpoint of the opposite side." },
      { id: "b", text: "Circumcenter", correct: true, feedback: "Correct. The circumcenter is equidistant from all three vertices, so it is the center of the circumcircle." },
      { id: "c", text: "Orthocenter", feedback: "The orthocenter is where the three altitudes meet. Each altitude is perpendicular to the opposite side." },
      { id: "d", text: "Incenter", feedback: "The incenter is where the three angle bisectors meet. It is equidistant from the three sides." },
    ],
    explanation:
      "Every point on the perpendicular bisector of a side is equidistant from the two endpoints of that side. The point where all three perpendicular bisectors meet is therefore equidistant from A, B, and C. That point is the circumcenter, the center of the circle that passes through all three vertices (the circumcircle).",
  },
  {
    id: "q11",
    type: "mc",
    category: "Geometric reasoning",
    prompt: "Which statement is always true for every triangle?",
    choices: [
      { id: "a", text: "A triangle can have at most one obtuse angle.", correct: true, feedback: "Correct. Two obtuse angles would already add to more than $180^\\circ$, but the three interior angles add to exactly $180^\\circ$." },
      { id: "b", text: "Vertical angles are supplementary.", feedback: "Vertical angles are equal, not necessarily supplementary. They are supplementary only in the special case where both are $90^\\circ$." },
      { id: "c", text: "An exterior angle of a triangle is always acute.", feedback: "An exterior angle equals the sum of the two remote interior angles, so it can be acute, right, or obtuse." },
      { id: "d", text: "A triangle can have two right angles.", feedback: "Two right angles add to $180^\\circ$, leaving $0^\\circ$ for the third angle. That cannot form a triangle." },
    ],
    explanation:
      "The triangle angle sum theorem gives $A + B + C = 180^\\circ$, and each angle is greater than $0^\\circ$. Two right angles would add to $180^\\circ$ and leave no room for the third angle. Two obtuse angles would add to more than $180^\\circ$. So a triangle has at most one right angle and at most one obtuse angle.",
  },
  {
    id: "q12",
    type: "numeric",
    category: "Multi-step angle calculation",
    prompt: "The interior angles of a triangle are in the ratio $2 : 3 : 4$. What is the measure of the largest angle, in degrees?",
    answer: 80,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "Let the angles be $2x$, $3x$, and $4x$. Their sum is $180^\\circ$: $2x + 3x + 4x = 9x = 180^\\circ$, so $x = 20^\\circ$. The largest angle is $4x = 4(20^\\circ) = 80^\\circ$. Check: $40^\\circ + 60^\\circ + 80^\\circ = 180^\\circ$.",
  },
  {
    id: "q13",
    type: "numeric",
    category: "Challenge",
    prompt: "In $\\triangle ABC$, the exterior angle at vertex $C$ measures $132^\\circ$. The interior angle at $A$ is twice the interior angle at $B$. Find the measure of angle $A$, in degrees.",
    answer: 88,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "The exterior angle at C equals the sum of the two remote interior angles: $A + B = 132^\\circ$. We also know that $A = 2B$. Substitute: $2B + B = 132^\\circ$, so $3B = 132^\\circ$ and $B = 44^\\circ$. Therefore $A = 2(44^\\circ) = 88^\\circ$. Check: the interior angle at C is $180^\\circ - 132^\\circ = 48^\\circ$, and $88^\\circ + 44^\\circ + 48^\\circ = 180^\\circ$.",
  },
];


