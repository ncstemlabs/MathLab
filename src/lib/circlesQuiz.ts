import type { QuizQuestion } from "./quiz";

/** Lesson 10 knowledge check: 14 varied questions on circles. */
export const CIRCLES_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    type: "mc",
    category: "Parts of a circle",
    prompt: "A line segment joins two points on a circle but does not pass through the centre. What is this segment called?",
    choices: [
      {
        id: "a",
        text: "A radius",
        feedback: "A radius joins the centre to a point on the circle. This segment joins two points on the circle.",
      },
      {
        id: "b",
        text: "A chord",
        correct: true,
        feedback: "Correct. A chord connects any two points on a circle. A diameter is a special chord that passes through the centre.",
      },
      {
        id: "c",
        text: "A tangent",
        feedback: "A tangent is a line that touches the circle at exactly one point. It does not connect two points of the circle.",
      },
      {
        id: "d",
        text: "An arc",
        feedback: "An arc is a curved part of the circle itself, not a straight segment joining two points.",
      },
    ],
    explanation:
      "A chord is a segment whose endpoints both lie on the circle. The longest possible chord is a diameter, because it passes through the centre. A radius has one endpoint at the centre, so it is not a chord.",
  },
  {
    id: "q2",
    type: "numeric",
    category: "Area from a diameter",
    prompt:
      "A circular garden has diameter $16$ m. What is its area, in square metres? Use $\\pi \\approx 3.14159$ and round to two decimal places.",
    answer: 201.06,
    tolerance: 0.06,
    placeholder: "Enter the area in m²",
    explanation:
      "First find the radius: $r = d \\div 2 = 16 \\div 2 = 8$ m. Then $A = \\pi r^2 = \\pi(8)^2 = 64\\pi \\approx 201.06\\text{ m}^2$. Using the diameter directly would give $16^2 = 256$, which is four times too large; the formula needs the radius.",
  },
  {
    id: "q3",
    type: "mc",
    category: "Scaling",
    prompt: "If the radius of a circle is tripled, what happens to its circumference and its area?",
    choices: [
      {
        id: "a",
        text: "Circumference × 3, area × 3",
        feedback: "Circumference does triple, but area depends on $r^2$, so area grows by a factor of $3^2 = 9$, not 3.",
      },
      {
        id: "b",
        text: "Circumference × 6, area × 9",
        feedback: "Circumference is $2\\pi r$, which is proportional to $r$, so tripling $r$ triples the circumference. It does not multiply it by 6. The area factor of 9 is correct.",
      },
      {
        id: "c",
        text: "Circumference × 3, area × 9",
        correct: true,
        feedback: "Correct. $C = 2\\pi r$ scales by 3, while $A = \\pi r^2$ scales by $3^2 = 9$.",
      },
      {
        id: "d",
        text: "Circumference × 9, area × 3",
        feedback: "The factors are swapped. Circumference is linear in $r$, so it scales by 3; area is quadratic, so it scales by 9.",
      },
    ],
    explanation:
      "If $r$ becomes $3r$, then $C = 2\\pi(3r) = 3(2\\pi r)$, so circumference triples. Area becomes $A = \\pi(3r)^2 = 9\\pi r^2 = 9(\\pi r^2)$, so area is multiplied by 9. Lengths scale by the factor $k$, while areas scale by $k^2$.",
  },
  {
    id: "q4",
    type: "numeric",
    category: "Sector area",
    prompt:
      "A sector of a circle has radius $9$ cm and central angle $80^\\circ$. What is the area of the sector, in square centimetres? Use $\\pi \\approx 3.14159$ and round to two decimal places.",
    answer: 56.55,
    tolerance: 0.06,
    placeholder: "Enter the sector area in cm²",
    explanation:
      "A sector is the fraction $\\frac{80^\\circ}{360^\\circ} = \\frac{2}{9}$ of the whole circle. The whole circle has area $\\pi r^2 = 81\\pi$. So the sector area is $\\frac{2}{9}(81\\pi) = 18\\pi \\approx 56.55\\text{ cm}^2$. Check: $18\\pi \\approx 18(3.14159) = 56.5486\\ldots$",
  },
  {
    id: "q5",
    type: "mc",
    category: "Arc length in radians",
    prompt: "A circle has radius $6$. A central angle measures $\\dfrac{2\\pi}{3}$ radians. What is the length of the intercepted arc?",
    choices: [
      {
        id: "a",
        text: "$2\\pi$",
        feedback: "This would come from multiplying $6$ by $\\frac{\\pi}{3}$. Use $s = r\\theta$ with $\\theta = \\frac{2\\pi}{3}$.",
      },
      {
        id: "b",
        text: "$4\\pi$",
        correct: true,
        feedback: "Correct. $s = r\\theta = 6 \\cdot \\frac{2\\pi}{3} = 4\\pi \\approx 12.57$.",
      },
      {
        id: "c",
        text: "$12\\pi$",
        feedback: "You multiplied $6$ by $2\\pi$ instead of by $\\frac{2\\pi}{3}$. The formula is $s = r\\theta$.",
      },
      {
        id: "d",
        text: "$36\\pi$",
        feedback: "That is closer to the area of the whole circle, $\\pi r^2 = 36\\pi$, not an arc length.",
      },
    ],
    explanation:
      "The radians formula is $s = r\\theta$, and it requires $\\theta$ in radians. Here $s = 6 \\cdot \\frac{2\\pi}{3} = \\frac{12\\pi}{3} = 4\\pi \\approx 12.57$. The same angle is $120^\\circ$, and the degree formula gives $\\frac{120}{360}(2\\pi \\cdot 6) = \\frac{1}{3}(12\\pi) = 4\\pi$, which agrees.",
  },
  {
    id: "q6",
    type: "numeric",
    category: "Inscribed angle from an arc",
    prompt: "In the diagram, arc $AB$ measures $124^\\circ$ and does not contain point $C$. Find $x$, the measure of inscribed angle $ACB$, in degrees.",
    figure: {
      kind: "circle-inscribed",
      arcDegrees: 124,
      angleDegrees: null,
      unknown: "angle",
      ariaLabel:
        "A circle with points A and B on the lower part of the circle and point C at the top. Arc AB is highlighted and labelled 124 degrees. The inscribed angle at C is marked x.",
    },
    answer: 62,
    tolerance: 0.01,
    placeholder: "Enter the angle in degrees",
    explanation:
      "An inscribed angle is half the measure of its intercepted arc: $x = \\frac{1}{2}(124^\\circ) = 62^\\circ$. The vertex $C$ lies on the circle, and the two sides of the angle are chords $CA$ and $CB$, so the inscribed angle theorem applies.",
  },
  {
    id: "q7",
    type: "numeric",
    category: "Arc from an inscribed angle",
    prompt: "In the diagram, inscribed angle $ACB$ measures $31^\\circ$. Find $x$, the measure of the intercepted arc $AB$, in degrees.",
    figure: {
      kind: "circle-inscribed",
      arcDegrees: null,
      angleDegrees: 31,
      unknown: "arc",
      ariaLabel:
        "A circle with points A and B on the lower part of the circle and point C at the top. The inscribed angle at C is labelled 31 degrees. Arc AB is highlighted and marked x.",
    },
    answer: 62,
    tolerance: 0.01,
    placeholder: "Enter the arc measure in degrees",
    explanation:
      "The inscribed angle is half its intercepted arc, so the arc is twice the inscribed angle: $x = 2(31^\\circ) = 62^\\circ$. Check: $\\frac{62^\\circ}{2} = 31^\\circ$.",
  },
  {
    id: "q8",
    type: "mc",
    category: "Inscribed angles on the same arc",
    prompt: "Points $A$, $B$, $C$, and $D$ lie on the same circle. Inscribed angle $ACB$ measures $37^\\circ$. What is the measure of inscribed angle $ADB$?",
    choices: [
      {
        id: "a",
        text: "$18.5^\\circ$",
        feedback: "Halving again is not the rule. Both angles are inscribed angles on the same arc $AB$, so they are equal.",
      },
      {
        id: "b",
        text: "$37^\\circ$",
        correct: true,
        feedback: "Correct. Inscribed angles that intercept the same arc are equal, so $\\angle ADB = \\angle ACB = 37^\\circ$.",
      },
      {
        id: "c",
        text: "$74^\\circ$",
        feedback: "$74^\\circ$ is twice $37^\\circ$, which would be the intercepted arc $AB$, not the other inscribed angle on that arc.",
      },
      {
        id: "d",
        text: "$143^\\circ$",
        feedback: "These two inscribed angles are on the same side of chord $AB$ and intercept the same arc, so they are equal. They are not supplementary.",
      },
    ],
    explanation:
      "Both $\\angle ACB$ and $\\angle ADB$ have their vertices on the circle and intercept the same arc $AB$ that does not contain $C$ or $D$. Each angle is half that arc, so the two angles are equal: $37^\\circ$. (The intercepted arc is $74^\\circ$.)",
  },
  {
    id: "q9",
    type: "numeric",
    category: "Chord and perpendicular from the centre",
    prompt: "In the diagram, circle centre $O$ has radius $13$ and chord $AB$ has length $24$. $OM$ is perpendicular to $AB$ at its midpoint $M$. Find $x = OM$, in units.",
    figure: {
      kind: "circle-chord",
      radius: 13,
      chord: 24,
      ariaLabel:
        "A circle with centre O and radius 13. Chord AB has length 24. Segment OM is perpendicular to chord AB at midpoint M. OM is labelled x.",
    },
    answer: 5,
    tolerance: 0.01,
    placeholder: "Enter the distance",
    explanation:
      "A perpendicular from the centre to a chord bisects the chord, so $AM = MB = 24 \\div 2 = 12$. Radius $OB = 13$ is the hypotenuse of right triangle $OMB$. By the Pythagorean theorem, $x^2 + 12^2 = 13^2$, so $x^2 = 169 - 144 = 25$ and $x = 5$. The distance is positive.",
  },
  {
    id: "q10",
    type: "numeric",
    category: "Tangent length",
    prompt: "In the diagram, $PA$ is tangent to the circle at $A$. The radius $OA = 8$ and $OP = 17$. Find the tangent length $PA = x$, in units.",
    figure: {
      kind: "circle-tangent",
      radius: 8,
      externalDistance: 17,
      ariaLabel:
        "A circle with centre O and radius 8. External point P is 17 units from O. PA and PB are tangent segments. Tangent length PA is marked x.",
    },
    answer: 15,
    tolerance: 0.01,
    placeholder: "Enter the tangent length",
    explanation:
      "A tangent is perpendicular to the radius at the point of tangency, so $\\triangle OAP$ is right-angled at $A$. The radius $OA = 8$ and hypotenuse $OP = 17$. Thus $PA^2 = 17^2 - 8^2 = 289 - 64 = 225$, so $PA = 15$. This is the 8–15–17 Pythagorean triple.",
  },
  {
    id: "q11",
    type: "mc",
    category: "Tangent properties",
    prompt: "Which statement about a tangent to a circle is always true?",
    choices: [
      {
        id: "a",
        text: "It is perpendicular to the radius drawn to the point of tangency.",
        correct: true,
        feedback: "Correct. The radius to the point of tangency is always perpendicular to the tangent line.",
      },
      {
        id: "b",
        text: "It passes through the centre of the circle.",
        feedback: "A tangent never enters the circle's interior, so it cannot pass through the centre. A line through the centre meets the circle at two points.",
      },
      {
        id: "c",
        text: "The radius to the point of tangency bisects the tangent.",
        feedback: "A tangent is a line, not a finite segment with a midpoint. The radius is perpendicular to it, but it does not bisect a line.",
      },
      {
        id: "d",
        text: "Two tangents from the same external point are perpendicular to each other.",
        feedback: "Two tangents from the same external point have equal lengths. Their angle depends on how far the point is from the circle; it is not always $90^\\circ$.",
      },
    ],
    explanation:
      "At the point of tangency, the radius and the tangent line are perpendicular. This right angle is what lets you use the Pythagorean theorem in tangent problems. Also, two tangent segments drawn from the same external point have equal lengths, because they are matching sides of two congruent right triangles.",
  },
  {
    id: "q12",
    type: "mc",
    category: "Equation of a circle",
    prompt: "The diagram shows a circle with centre $(2, -3)$ and radius $5$. Which equation represents this circle?",
    figure: {
      kind: "circle-equation",
      center: [2, -3],
      radius: 5,
      ariaLabel:
        "A coordinate plane showing a circle with centre at (2, negative 3) and a radius marked 5.",
    },
    choices: [
      {
        id: "a",
        text: "$(x - 2)^2 + (y + 3)^2 = 25$",
        correct: true,
        feedback: "Correct. The centre $(h, k) = (2, -3)$ gives $(x - 2)^2 + (y - (-3))^2 = 5^2$, so $(x - 2)^2 + (y + 3)^2 = 25$.",
      },
      {
        id: "b",
        text: "$(x + 2)^2 + (y - 3)^2 = 25$",
        feedback: "This has centre $(-2, 3)$, because the signs inside the brackets are opposite to the coordinates of the centre.",
      },
      {
        id: "c",
        text: "$(x - 2)^2 + (y - 3)^2 = 25$",
        feedback: "This has centre $(2, 3)$. The y-coordinate of the centre is $-3$, so the second bracket must be $(y - (-3))^2 = (y + 3)^2$.",
      },
      {
        id: "d",
        text: "$(x - 2)^2 + (y + 3)^2 = 5$",
        feedback: "The left side has the right centre, but the right side must be $r^2 = 5^2 = 25$, not $r = 5$.",
      },
    ],
    explanation:
      "The standard form is $(x - h)^2 + (y - k)^2 = r^2$. Substitute $h = 2$, $k = -3$, and $r = 5$: $(x - 2)^2 + (y - (-3))^2 = 5^2$, which simplifies to $(x - 2)^2 + (y + 3)^2 = 25$. A point such as $(7, -3)$ should satisfy it: $(7 - 2)^2 + (-3 + 3)^2 = 25$. Yes.",
  },
  {
    id: "q13",
    type: "numeric",
    category: "Point on a circle",
    prompt:
      "A circle has equation $(x - 1)^2 + (y + 2)^2 = 25$. A point on the circle has x-coordinate $4$. What is its positive y-coordinate?",
    answer: 2,
    tolerance: 0.01,
    placeholder: "Enter the y-coordinate",
    explanation:
      "Substitute $x = 4$: $(4 - 1)^2 + (y + 2)^2 = 25$, so $9 + (y + 2)^2 = 25$ and $(y + 2)^2 = 16$. Taking square roots gives $y + 2 = 4$ or $y + 2 = -4$, so $y = 2$ or $y = -6$. The positive y-coordinate is $2$. Check: $(4 - 1)^2 + (2 + 2)^2 = 9 + 16 = 25$.",
  },
  {
    id: "q14",
    type: "numeric",
    category: "Multi-step sector problem",
    prompt:
      "A sector of a circle has radius $6$ cm and area $15\\pi$ cm². What is the central angle of the sector, in degrees?",
    answer: 150,
    tolerance: 0.01,
    placeholder: "Enter the central angle in degrees",
    explanation:
      "The whole circle has area $\\pi r^2 = \\pi(6)^2 = 36\\pi\\text{ cm}^2$. The sector's fraction of the circle is $\\frac{15\\pi}{36\\pi} = \\frac{15}{36} = \\frac{5}{12}$. Multiply by the full turn: $\\frac{5}{12} \\cdot 360^\\circ = 5 \\cdot 30^\\circ = 150^\\circ$. Check with the radians formula: $150^\\circ = \\frac{5\\pi}{6}$ radians, so $\\frac{1}{2} r^2 \\theta = \\frac{1}{2}(36)\\left(\\frac{5\\pi}{6}\\right) = 15\\pi$. Correct.",
  },
];

export const CIRCLES_QUIZ_TOTAL = CIRCLES_QUIZ_QUESTIONS.length;
