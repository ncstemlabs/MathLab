import type { SectionId } from "./progress";

export interface LessonPart {
  id: SectionId;
  number: string;
  title: string;
  label: string;
  summary: string;
}

export interface LessonDefinition {
  id: string;
  slug: string;
  number: string;
  subjectId: string;
  subject: string;
  title: string;
  shortTitle: string;
  description: string;
  duration: string;
  difficulty: string;
  level: string;
  methodLabel: string;
  objectives: string[];
  parts: LessonPart[];
}

export const QUADRATICS_LESSON: LessonDefinition = {
  id: "quadratics",
  slug: "quadratics",
  number: "01",
  subjectId: "algebra",
  subject: "Algebra",
  title: "Quadratics & Parabolas",
  shortTitle: "Quadratics",
  description:
    "Discover quadratic equations, explore parabolas, and derive the quadratic formula from first principles.",
  duration: "35 min",
  difficulty: "Beginner",
  level: "Foundations",
  methodLabel: "The MathLab four-part method",
  objectives: [
    "Recognise a quadratic equation and identify a, b, and c",
    "Describe how the coefficients shape a parabola",
    "Explain what roots mean on a graph, including when none are real",
    "Derive the quadratic formula step by step by completing the square",
    "Experiment with coefficients in an interactive graphing laboratory",
    "Use the discriminant to predict how many real roots an equation has",
    "Apply quadratic models to real situations and check your understanding",
  ],
  parts: [
    {
      id: "understand",
      number: "01",
      title: "Understand",
      label: "Concepts",
      summary:
        "What quadratic equations are, how quadratic functions make parabolas, and what roots mean.",
    },
    {
      id: "derive",
      number: "02",
      title: "Derive",
      label: "Proof",
      summary:
        "Build the quadratic formula from ax² + bx + c = 0 using completing the square.",
    },
    {
      id: "experiment",
      number: "03",
      title: "Experiment",
      label: "Laboratory",
      summary:
        "Play with the quadratic lab, inspect the discriminant, and explore real-world models.",
    },
    {
      id: "test",
      number: "04",
      title: "Test",
      label: "Knowledge check",
      summary:
        "Ten questions with immediate feedback, clear explanations, and a final score.",
    },
  ],
};

export const EXPONENTS_LESSON: LessonDefinition = {
  id: "exponents-logarithms",
  slug: "exponents-logarithms",
  number: "02",
  subjectId: "algebra",
  subject: "Algebra",
  title: "Exponents & Logarithms",
  shortTitle: "Exponents & Logarithms",
  description:
    "Understanding powers, discovering logarithms, and exploring the relationship between exponential and logarithmic functions.",
  duration: "45 min",
  difficulty: "Beginner → Intermediate",
  level: "Core",
  methodLabel: "Your eight-section roadmap",
  objectives: [
    "Understand exponentiation and what a power represents",
    "Explain what a logarithm represents",
    "Convert between exponential and logarithmic forms",
    "Evaluate logarithmic expressions",
    "Understand and apply the properties of logarithms",
    "Solve basic exponential and logarithmic equations",
    "Interpret exponential and logarithmic graphs",
    "Apply logarithms to real-world problems",
  ],
  parts: [
    {
      id: "exponents",
      number: "01",
      title: "Understanding Exponents",
      label: "Powers & rules",
      summary:
        "What powers mean, seven exponent rules with reasons, and exponential growth and decay.",
    },
    {
      id: "discover",
      number: "02",
      title: "Discovering Logarithms",
      label: "The key idea",
      summary:
        "A logarithm asks for an exponent. Meet log notation and convert between exponential and logarithmic forms.",
    },
    {
      id: "properties",
      number: "03",
      title: "Logarithm Properties",
      label: "Rules explained",
      summary:
        "Product, quotient, and power rules, why each one works, and the change-of-base formula.",
    },
    {
      id: "equations",
      number: "04",
      title: "Solving Logarithmic Equations",
      label: "Step by step",
      summary:
        "Convert logarithms to exponential form, check every answer, and reject extraneous solutions.",
    },
    {
      id: "lab",
      number: "05",
      title: "Interactive Logarithm Lab",
      label: "Laboratory",
      summary:
        "Explore exponential and logarithmic graphs, their inverse relationship, base presets, and a live log calculator.",
    },
    {
      id: "applications",
      number: "06",
      title: "Real-World Applications",
      label: "In context",
      summary:
        "Population and compound growth, radioactive decay, pH, decibels, and finding time with logarithms.",
    },
    {
      id: "test",
      number: "07",
      title: "Knowledge Check",
      label: "12 questions",
      summary:
        "Twelve questions with immediate feedback and explanations, covering the whole lesson.",
    },
    {
      id: "summary",
      number: "08",
      title: "Lesson Summary",
      label: "Recap & formulas",
      summary:
        "A concise recap, a formula reference sheet you can revisit, and your completion button.",
    },
  ],
};

export const GEOMETRY_LESSON: LessonDefinition = {
  id: "angles-triangles",
  slug: "angles-triangles",
  number: "03",
  subjectId: "geometry",
  subject: "Geometry",
  title: "Angles & Triangles",
  shortTitle: "Angles & Triangles",
  description:
    "Explore geometric relationships, discover triangle properties, and understand the mathematics behind shapes.",
  duration: "45 min",
  difficulty: "Beginner → Intermediate",
  level: "Core",
  methodLabel: "Your nine-section roadmap",
  objectives: [
    "Identify and classify angles",
    "Calculate unknown angles using geometric relationships",
    "Understand parallel lines and transversals",
    "Classify triangles by sides and angles",
    "Apply the triangle angle sum theorem",
    "Understand exterior angles",
    "Apply the triangle inequality theorem",
    "Understand medians, altitudes, perpendicular bisectors, and angle bisectors",
    "Solve geometry problems using mathematical reasoning",
  ],
  parts: [
    {
      id: "angles",
      number: "01",
      title: "Understanding Angles",
      label: "Types & pairs",
      summary:
        "What an angle is, how angles are classified, complementary and supplementary pairs, and vertical angles.",
    },
    {
      id: "transversals",
      number: "02",
      title: "Parallel Lines and Transversals",
      label: "Angle relationships",
      summary:
        "Corresponding, alternate, and same-side angles formed when a transversal crosses parallel lines.",
    },
    {
      id: "triangles",
      number: "03",
      title: "Understanding Triangles",
      label: "Sides & angles",
      summary:
        "The parts of a triangle and how to classify triangles by sides and by angles.",
    },
    {
      id: "theorems",
      number: "04",
      title: "The Triangle Theorems",
      label: "Proofs & practice",
      summary:
        "Animated proofs of the angle sum and exterior angle theorems, plus the triangle inequality experiment.",
    },
    {
      id: "centers",
      number: "05",
      title: "Special Lines in Triangles",
      label: "Centers & circles",
      summary:
        "Medians, altitudes, perpendicular bisectors, and angle bisectors, with the centroid, orthocenter, circumcenter, and incenter.",
    },
    {
      id: "lab",
      number: "06",
      title: "Interactive Triangle Lab",
      label: "Laboratory",
      summary:
        "Drag vertices, change angles, test side lengths, explore centers, and solve geometry challenges.",
    },
    {
      id: "applications",
      number: "07",
      title: "Real-World Applications",
      label: "In context",
      summary:
        "Gable roofs, Warren trusses, river surveying, computer graphics, and a 60-80-100 machined bracket.",
    },
    {
      id: "test",
      number: "08",
      title: "Knowledge Check",
      label: "13 questions",
      summary:
        "Thirteen questions with diagrams, immediate feedback, and explanations, covering the whole lesson.",
    },
    {
      id: "reference",
      number: "09",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "A concise recap, a formula reference sheet you can revisit, and your completion button.",
    },
  ],
};

export const TRIG_LESSON: LessonDefinition = {
  id: "right-triangles",
  slug: "right-triangles",
  number: "04",
  subjectId: "trigonometry",
  subject: "Geometry / Trigonometry",
  title: "Right Triangles & Trigonometric Ratios",
  shortTitle: "Right Triangles",
  description:
    "Discover how the sides and angles of right triangles reveal the foundations of trigonometry.",
  duration: "50 min",
  difficulty: "Beginner → Intermediate",
  level: "Core",
  methodLabel: "Your ten-section roadmap",
  objectives: [
    "Identify the legs, hypotenuse, and right angle of a right triangle",
    "Use the Pythagorean theorem to find missing sides",
    "Explain why similar triangles have proportional sides",
    "Understand what sine, cosine, and tangent represent",
    "Use the SOH-CAH-TOA mnemonic to choose a ratio",
    "Calculate missing side lengths in right triangles",
    "Calculate missing angles with inverse trigonometric functions",
    "Explain how angles affect trigonometric ratios, including 30°, 45°, and 60°",
    "Apply right-triangle trigonometry to real-world problems",
  ],
  parts: [
    {
      id: "right-triangles",
      number: "01",
      title: "Understanding Right Triangles",
      label: "Parts & angles",
      summary:
        "The right angle, legs, and hypotenuse, plus how opposite and adjacent depend on the reference angle and why the acute angles add to 90°.",
    },
    {
      id: "pythagorean",
      number: "02",
      title: "The Pythagorean Theorem",
      label: "Proof & lab",
      summary:
        "Why a² + b² = c² works, shown with squares on the sides, plus an interactive laboratory that solves for any missing side.",
    },
    {
      id: "similarity",
      number: "03",
      title: "Similar Triangles and Ratios",
      label: "Why ratios work",
      summary:
        "An experiment with similar right triangles showing why each side ratio depends on the angle, not the triangle size.",
    },
    {
      id: "ratios",
      number: "04",
      title: "The Three Trigonometric Ratios",
      label: "Sine, cosine, tangent",
      summary:
        "Sine, cosine, and tangent with a live explorer, geometric meaning, SOH-CAH-TOA, and a 3–4–5 reference-angle example.",
    },
    {
      id: "missing-sides",
      number: "05",
      title: "Finding Missing Sides",
      label: "Step by step",
      summary:
        "How to choose the right ratio and four eight-step worked examples for missing legs and hypotenuses.",
    },
    {
      id: "missing-angles",
      number: "06",
      title: "Finding Missing Angles",
      label: "Inverse ratios",
      summary:
        "Inverse sine, cosine, and tangent in degree mode, why −1 is not a reciprocal, and an inverse-ratio explorer.",
    },
    {
      id: "lab",
      number: "07",
      title: "Interactive Trigonometry Lab",
      label: "Explorer · 5 parts",
      summary:
        "Drag a right triangle, identify sides, read live ratios, vary an angle with a fixed hypotenuse, and derive the special-angle ratios.",
    },
    {
      id: "applications",
      number: "08",
      title: "Real-World Applications",
      label: "In context",
      summary:
        "Angles of elevation and depression, navigation and surveying, and ramp design, each with a diagram and full solution.",
    },
    {
      id: "test",
      number: "09",
      title: "Knowledge Check",
      label: "13 questions",
      summary:
        "Thirteen multiple-choice, numerical, and diagram-based questions with immediate feedback and explanations.",
    },
    {
      id: "reference",
      number: "10",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "A recap, an accessible formula sheet with special angles, a Unit Circle preview, and your completion button.",
    },
  ],
};

export const UNIT_CIRCLE_LESSON: LessonDefinition = {
  id: "unit-circle",
  slug: "unit-circle",
  number: "05",
  subjectId: "trigonometry",
  subject: "Trigonometry",
  title: "The Unit Circle",
  shortTitle: "Unit Circle",
  description:
    "Discover how angles, coordinates, sine, and cosine connect through one simple circle.",
  duration: "50 min",
  difficulty: "Beginner → Intermediate",
  level: "Core",
  methodLabel: "Your ten-section roadmap",
  objectives: [
    "Explain what the unit circle is.",
    "Understand why its radius equals 1.",
    "Understand the relationship between coordinates and trigonometric functions.",
    "Convert between degrees and radians.",
    "Identify all four quadrants.",
    "Understand positive and negative angles.",
    "Calculate exact values for common angles.",
    "Identify reference angles.",
    "Understand coterminal angles.",
    "Evaluate sine and cosine for angles beyond 90°.",
  ],
  parts: [
    {
      id: "foundations",
      number: "01",
      title: "The Foundations",
      label: "Coordinates & circles",
      summary:
        "The coordinate plane, ordered pairs, distance from the origin, radius, circumference, and a draggable coordinate-plane demonstration.",
    },
    {
      id: "unit-circle",
      number: "02",
      title: "What Is the Unit Circle?",
      label: "Definition & equation",
      summary:
        "The definition, why it is called the unit circle, x² + y² = 1 from the Pythagorean theorem, and a rotating radius that forms right triangles.",
    },
    {
      id: "degrees-radians",
      number: "03",
      title: "Degrees and Radians",
      label: "Units & conversion",
      summary:
        "Degrees, radians through arc length, θ = s/r, why a full turn is 2π, and an interactive degree–radian converter with exact answers.",
    },
    {
      id: "coordinates-trig",
      number: "04",
      title: "Coordinates and Trigonometry",
      label: "Cosine, sine, tangent",
      summary:
        "Why cos θ = x and sin θ = y on the unit circle, how this extends Lesson 04, tangent as y/x, and when tangent is undefined.",
    },
    {
      id: "quadrants",
      number: "05",
      title: "The Four Quadrants",
      label: "Signs & explorer",
      summary:
        "Coordinate and trigonometric signs in all four quadrants, the optional ASTC aid, and a live quadrant explorer with reference angles.",
    },
    {
      id: "special-angles",
      number: "06",
      title: "Special Angles and Exact Values",
      label: "Derivation & table",
      summary:
        "Derive 30°, 60°, and 45° from two triangles, then use symmetry and an interactive exact-value table for all special angles from 0° to 360°.",
    },
    {
      id: "reference-coterminal",
      number: "07",
      title: "Reference and Coterminal Angles",
      label: "Angles in motion",
      summary:
        "Reference angles in every quadrant with worked examples, coterminal angles with θ + 360°k and θ + 2πk, and animated negative and multi-turn rotations.",
    },
    {
      id: "lab",
      number: "08",
      title: "Interactive Unit Circle Lab",
      label: "Centerpiece · 6 parts",
      summary:
        "Drag the terminal point, adjust the angle, read live coordinates and trigonometric values, explore quadrants and exact values, use degree and radian presets, and try guided challenges.",
    },
    {
      id: "test",
      number: "09",
      title: "Knowledge Check",
      label: "15 questions",
      summary:
        "Fifteen multiple-choice, numerical, exact-value, and diagram-based questions with immediate feedback and detailed explanations.",
    },
    {
      id: "reference",
      number: "10",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "A polished formula sheet, quadrant sign summary, and a preview of Graphs of Sine & Cosine with your completion button.",
    },
  ],
};

export const DESCRIBING_DATA_LESSON: LessonDefinition = {
  id: "describing-data",
  slug: "describing-data",
  number: "07",
  subjectId: "probability-statistics",
  subject: "Probability & Statistics",
  title: "Describing Data",
  shortTitle: "Describing Data",
  description:
    "Learn to summarize, visualize, and interpret data: from types of data and measures of center and spread to outliers, distribution shape, and an interactive Data Explorer.",
  duration: "55 min",
  difficulty: "Beginner → Intermediate",
  level: "Core",
  methodLabel: "Your eleven-section roadmap",
  objectives: [
    "Explain what statistics is and distinguish datasets, observations, variables, populations, and samples",
    "Classify data as nominal, ordinal, discrete, or continuous",
    "Calculate and interpret the mean, median, and mode",
    "Compute range, quartiles, IQR, and the five-number summary",
    "Distinguish population and sample variance and standard deviation",
    "Identify potential outliers with the 1.5 × IQR fences",
    "Recognize symmetric, skewed, uniform, clustered, and gapped distributions",
    "Derive the mean, median, range, IQR, and standard deviation from first ideas",
    "Explore datasets with live statistics and four linked visualizations",
    "Compare datasets and explain why equal means can hide different distributions",
  ],
  parts: [
    {
      id: "basics",
      number: "01",
      title: "What Is Statistics?",
      label: "Data & populations",
      summary:
        "What statistics is, why we collect data, datasets, observations, variables, and the difference between a population and a sample.",
    },
    {
      id: "data-types",
      number: "02",
      title: "Types of Data",
      label: "Categorical & numerical",
      summary:
        "Nominal and ordinal categorical data, discrete and continuous numerical data, and an interactive classification exercise.",
    },
    {
      id: "center",
      number: "03",
      title: "Center of a Dataset",
      label: "Mean, median, mode",
      summary:
        "Mean, median, and mode with formulas, worked examples, odd and even medians, multiple modes, no mode, and short checks.",
    },
    {
      id: "spread",
      number: "04",
      title: "Spread of a Dataset",
      label: "Range, quartiles, IQR",
      summary:
        "Minimum, maximum, range, quartiles with a documented convention, IQR, the five-number summary, and an interactive quartile explorer.",
    },
    {
      id: "variance",
      number: "05",
      title: "Variance and Standard Deviation",
      label: "Spread from the mean",
      summary:
        "Deviations from the mean, why deviations are squared, why standard deviation is a square root, and population versus sample formulas with a live deviation table.",
    },
    {
      id: "outliers",
      number: "06",
      title: "Outliers",
      label: "IQR fences",
      summary:
        "What outliers are, why they matter, the 1.5 × IQR lower and upper fences, a worked example, and why a potential outlier is not automatically an error.",
    },
    {
      id: "shape",
      number: "07",
      title: "Distribution Shape",
      label: "Skew, symmetry, gaps",
      summary:
        "Symmetric, right-skewed, left-skewed, uniform, and clustered distributions with dot plots, plus the typical mean–median pattern and its caveats.",
    },
    {
      id: "derive",
      number: "08",
      title: "Derive",
      label: "Where formulas come from",
      summary:
        "Four interactive derivations: mean as equal share, median by position, range and IQR from ordered positions, and standard deviation from individual deviations.",
    },
    {
      id: "experiment",
      number: "09",
      title: "The Data Explorer",
      label: "Centerpiece · 3 labs",
      summary:
        "Edit live data, read 15 statistics, switch between dot plot, histogram, box plot, and stem-and-leaf, test extreme values, and compare two datasets.",
    },
    {
      id: "test",
      number: "10",
      title: "Knowledge Check",
      label: "16 questions",
      summary:
        "Sixteen varied questions with visual data reading, numerical calculations, interpretation, conceptual reasoning, immediate feedback, and explanations.",
    },
    {
      id: "reference",
      number: "11",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "A complete formula sheet with variable explanations, documented conventions, lesson navigation, and your completion button.",
    },
  ],
};

export const COUNTING_PROBABILITY_LESSON: LessonDefinition = {
  id: "counting-probability",
  slug: "counting-probability",
  number: "08",
  subjectId: "probability-statistics",
  subject: "Probability & Statistics",
  title: "Counting & Probability",
  shortTitle: "Counting & Probability",
  description:
    "Count outcomes systematically and reason about uncertainty: basic probability, factorials, permutations, combinations, complements, unions, conditional probability, independence, and an interactive Probability Lab.",
  duration: "65 min",
  difficulty: "Beginner → Intermediate",
  level: "Core",
  methodLabel: "Your thirteen-section roadmap",
  objectives: [
    "Describe experiments, outcomes, sample spaces, events, and equally likely outcomes",
    "Apply the Fundamental Counting Principle to independent and dependent choices",
    "Evaluate factorials, permutations, and combinations, including edge cases",
    "Use the complement rule and the addition rule with unions and intersections",
    "Identify mutually exclusive events and compute probabilities with Venn diagrams",
    "Compute conditional probabilities and explain why P(B) must be greater than zero",
    "Distinguish independent and dependent events and use the multiplication rules",
    "Derive each probability formula from counting and restricted sample spaces",
    "Investigate randomness with a coin flipper, dice laboratory, counting explorer, tree builder, and conditional explorer",
    "Interpret and validate probability trees and combined outcomes",
  ],
  parts: [
    {
      id: "probability-basics",
      number: "01",
      title: "What Is Probability?",
      label: "Experiments & events",
      summary:
        "Experiments, outcomes, sample spaces, events, favorable and equally likely outcomes, the basic probability formula, the 0-to-1 scale, and fractions, decimals, and percentages.",
    },
    {
      id: "counting-outcomes",
      number: "02",
      title: "Counting Outcomes",
      label: "FCP & systematic counting",
      summary:
        "Systematic listing, organized tables, tree diagrams, the Fundamental Counting Principle, and the difference between independent and dependent choices.",
    },
    {
      id: "factorials",
      number: "03",
      title: "Factorials",
      label: "n! & 0! = 1",
      summary:
        "Factorial notation, why factorials count arrangements, why 0! = 1, and worked factorial examples.",
    },
    {
      id: "permutations",
      number: "04",
      title: "Permutations",
      label: "Order matters",
      summary:
        "Permutations as ordered arrangements, the formula P(n,r) = n!/(n − r)!, the meaning of n and r, worked examples, and edge cases.",
    },
    {
      id: "combinations",
      number: "05",
      title: "Combinations",
      label: "Order does not matter",
      summary:
        "Combinations as unordered selections, the formula C(n,r) = n!/[r!(n − r)!], why each group is counted r! times, and side-by-side recognition examples.",
    },
    {
      id: "complements",
      number: "06",
      title: "Complementary Events",
      label: "Not A & at least one",
      summary:
        "The complement rule P(Aᶜ) = 1 − P(A), why it works, practical examples, and using complements for “at least one” events.",
    },
    {
      id: "unions-intersections",
      number: "07",
      title: "Unions and Intersections",
      label: "Addition rule & Venn diagrams",
      summary:
        "Intersections, unions, the addition rule, why the overlap is subtracted, mutually exclusive events, and Venn diagram examples.",
    },
    {
      id: "conditional",
      number: "08",
      title: "Conditional Probability",
      label: "Given information & restricted space",
      summary:
        "Conditional probability as a restricted sample space, the formula P(A | B) = P(A ∩ B)/P(B), worked cards and survey examples, and the requirement P(B) > 0.",
    },
    {
      id: "independence",
      number: "09",
      title: "Independent and Dependent Events",
      label: "Multiplication rules",
      summary:
        "Independent and dependent events, the multiplication rules, repeated tosses, with and without replacement, and how independence differs from mutually exclusive events.",
    },
    {
      id: "derive",
      number: "10",
      title: "Derive",
      label: "Where formulas come from",
      summary:
        "Eight interactive derivations building the basic formula, FCP, factorials, permutation and combination formulas, complement rule, addition rule, and conditional probability from first ideas.",
    },
    {
      id: "experiment",
      number: "11",
      title: "The Probability Lab",
      label: "Centerpiece · 5 labs",
      summary:
        "The Coin Flipper, Dice Laboratory, Counting Explorer, Probability Tree Builder, and Conditional Probability Explorer, all using real calculations and actual simulated outcomes.",
    },
    {
      id: "test",
      number: "12",
      title: "Knowledge Check",
      label: "21 questions",
      summary:
        "Twenty-one varied questions covering basic probability, counting, permutations, combinations, conditional probability, independence, trees, conceptual reasoning, and combined-concept challenges.",
    },
    {
      id: "reference",
      number: "13",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "A complete accessible formula sheet with every variable and notation explained, edge cases, worked examples, lesson navigation, and your completion button.",
    },
  ],
};

export const CIRCLES_LESSON: LessonDefinition = {
  id: "circles",
  slug: "circles",
  number: "10",
  subjectId: "geometry",
  subject: "Geometry",
  title: "Circles",
  shortTitle: "Circles",
  description:
    "Explore circles from every angle: circumference and area, arcs and sectors, inscribed angles, chords, tangents, and the equation of a circle.",
  duration: "60 min",
  difficulty: "High-school geometry",
  level: "Core",
  methodLabel: "Your thirteen-part interactive roadmap",
  objectives: [
    "Identify the major parts of a circle and explain how radius, diameter, chord, arc, secant, and tangent differ",
    "Calculate circumference and area, and explain why C = 2πr = πd and A = πr²",
    "Use central angles, minor and major arcs, and semicircles to find arc measures",
    "Apply the Inscribed Angle Theorem, including angles on the same arc and angles in a semicircle",
    "Use chord properties, perpendicular bisectors, and the right triangle relating chord, distance, and radius",
    "Calculate arc lengths and sector areas in both degrees and radians with consistent units",
    "Apply tangent properties: a tangent is perpendicular to the radius, and two tangents from an external point are equal",
    "Write and interpret the equation of a circle, identify its centre and radius, and test whether a point lies on it",
    "Experiment with the Circle Explorer and solve multi-step problems with immediate feedback",
  ],
  parts: [
    {
      id: "circle-parts",
      number: "01",
      title: "What Is a Circle?",
      label: "Parts & vocabulary",
      summary:
        "The definition of a circle, then ten labelled parts: centre, radius, diameter, circumference, chord, arc, secant, tangent, sector, and semicircle.",
    },
    {
      id: "circumference",
      number: "02",
      title: "Circumference",
      label: "Distance around",
      summary:
        "Why C = 2πr = πd, what π means as the ratio C/d, worked examples, and common mistakes.",
    },
    {
      id: "area",
      number: "03",
      title: "Area of a Circle",
      label: "Sector rearrangement",
      summary:
        "Why A = πr², with an interactive sector-to-rectangle rearrangement, worked examples, and common mistakes.",
    },
    {
      id: "central-angles",
      number: "04",
      title: "Central Angles & Arcs",
      label: "Minor, major & semicircle",
      summary:
        "The vertex at the centre, how a minor arc matches its central angle, major arcs, semicircles, and an interactive angle explorer.",
    },
    {
      id: "inscribed-angles",
      number: "05",
      title: "Inscribed Angles",
      label: "Half the intercepted arc",
      summary:
        "The Inscribed Angle Theorem, angles on the same arc, angles in a semicircle, and visual reasoning for each relationship.",
    },
    {
      id: "chords",
      number: "06",
      title: "Chords",
      label: "Bisectors & distance",
      summary:
        "Equal chords, equal central angles, equal distance from the centre, the perpendicular bisector, and progressively harder examples.",
    },
    {
      id: "sectors",
      number: "07",
      title: "Sectors & Arc Length",
      label: "Degrees & radians",
      summary:
        "Arc length and sector area as fractions of the whole circle, in degrees and radians, with unit warnings and worked examples.",
    },
    {
      id: "tangents",
      number: "08",
      title: "Tangents",
      label: "Right angles & equal tangents",
      summary:
        "Points of tangency, the perpendicular radius, two equal tangent segments from an external point, and missing-angle and missing-length examples.",
    },
    {
      id: "equations",
      number: "09",
      title: "Equation of a Circle",
      label: "Coordinate plane",
      summary:
        "Standard equation (x − h)² + (y − k)² = r², identifying the centre and radius, writing equations, and testing points.",
    },
    {
      id: "derive",
      number: "10",
      title: "Derive",
      label: "Where the formulas come from",
      summary:
        "Six interactive derivations: circumference, area, arc length as a fraction, sector area as a fraction, the Inscribed Angle Theorem, and the circle equation from the Pythagorean theorem.",
    },
    {
      id: "experiment",
      number: "11",
      title: "The Circle Explorer",
      label: "Centerpiece · 6 labs",
      summary:
        "The Circle Workspace, Circumference and Area lab, Arc and Sector Explorer, Inscribed Angle Explorer, Chord and Tangent Explorer, and Equation Explorer, all using real calculations.",
    },
    {
      id: "test",
      number: "12",
      title: "Knowledge Check",
      label: "14 questions",
      summary:
        "Fourteen varied questions covering all nine Understand topics, diagrams, conceptual reasoning, and multi-step problems, with immediate feedback and retry.",
    },
    {
      id: "reference",
      number: "13",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "The complete circle formula sheet with conditions, chord and tangent properties, worked examples, lesson navigation, and your completion button.",
    },
  ],
};

export const POLYNOMIALS_LESSON: LessonDefinition = {
  id: "polynomials",
  slug: "polynomials",
  number: "11",
  subjectId: "algebra",
  subject: "Algebra",
  title: "Polynomials",
  shortTitle: "Polynomials",
  description:
    "Build, combine, factor, divide, and graph polynomials. Discover why zeros, factors, and end behavior connect.",
  duration: "60 min",
  difficulty: "Intermediate",
  level: "Core",
  methodLabel: "Your thirteen-part interactive roadmap",
  objectives: [
    "Identify polynomials, classify them by degree and terms, and explain why exponents must be non-negative whole numbers",
    "Add, subtract, and multiply polynomials using like terms and the distributive property",
    "Recognise and apply the square of a sum, square of a difference, and difference of squares",
    "Divide polynomials with long division and synthetic division, then verify the division identity",
    "Factor polynomials using GCF, trinomial patterns, special products, and grouping, and check by multiplying",
    "Use the Factor Theorem and Remainder Theorem to connect zeros, factors, and division",
    "Interpret polynomial graphs: end behavior, multiplicity, turning points, and degree bounds",
    "Experiment with the Polynomial Explorer and test your understanding with immediate feedback",
  ],
  parts: [
    {
      id: "polynomials-basics",
      number: "01",
      title: "What Are Polynomials?",
      label: "Terms, degrees & standard form",
      summary:
        "Variables, coefficients, constants, terms, exponents, degree, leading coefficient, and standard form, with polynomial and non-polynomial examples and a classification exercise.",
    },
    {
      id: "types-degrees",
      number: "02",
      title: "Types and Degrees",
      label: "Classify & name",
      summary:
        "Constant, linear, quadratic, cubic, quartic, and higher-degree polynomials; monomials, binomials, and trinomials; degree with zero coefficients and the zero polynomial.",
    },
    {
      id: "add-subtract",
      number: "03",
      title: "Adding & Subtracting",
      label: "Like terms & signs",
      summary:
        "Like terms, combining coefficients, adding and subtracting polynomials, distributing negative signs, and writing results in standard form.",
    },
    {
      id: "multiply",
      number: "04",
      title: "Multiplying Polynomials",
      label: "Distribution & FOIL",
      summary:
        "The distributive property for monomial and polynomial products, FOIL as distribution, area models, and how the degree of a product relates to its factors.",
    },
    {
      id: "special-products",
      number: "05",
      title: "Special Products",
      label: "Identities & patterns",
      summary:
        "Square of a sum, square of a difference, and difference of squares, derived by expansion, with visual algebra and pattern recognition.",
    },
    {
      id: "division",
      number: "06",
      title: "Polynomial Division",
      label: "Long & synthetic division",
      summary:
        "Polynomial long division, the division identity, synthetic division for x − c, remainder and degree conditions, and edge cases such as zero divisors.",
    },
    {
      id: "factoring",
      number: "07",
      title: "Factoring Polynomials",
      label: "Reversing multiplication",
      summary:
        "GCF, simple and non-monic trinomials, difference of squares, perfect-square trinomials, grouping, completeness over a stated number system, and checking by multiplication.",
    },
    {
      id: "zeros-roots",
      number: "08",
      title: "Zeros, Roots & Theorems",
      label: "Factor & Remainder Theorems",
      summary:
        "Zeros, roots, x-intercepts, multiplicity, factoring to solve P(x) = 0, and worked examples of the Factor Theorem and Remainder Theorem.",
    },
    {
      id: "graphs",
      number: "09",
      title: "Graphs & End Behavior",
      label: "Zeros, multiplicity & bounds",
      summary:
        "End-behavior patterns, leading coefficient and degree, x- and y-intercepts, crossing and touching by multiplicity, turning points, and the at-most bounds for degree n.",
    },
    {
      id: "derive",
      number: "10",
      title: "Derive",
      label: "Where the rules come from",
      summary:
        "Eight interactive derivations: term structure, combining like terms, distribution, special products, the division identity, reversing multiplication, the Factor Theorem, and roots on a graph.",
    },
    {
      id: "experiment",
      number: "11",
      title: "The Polynomial Explorer",
      label: "Centerpiece · 5 labs",
      summary:
        "The Polynomial Builder, Operations Workspace, Factoring Laboratory, Graph Explorer, and Division Workspace, all using real symbolic and numeric calculations.",
    },
    {
      id: "test",
      number: "12",
      title: "Knowledge Check",
      label: "25 questions",
      summary:
        "Twenty-five varied questions covering classification, degrees, operations, special products, factoring, division, zeros, both theorems, graphs, end behavior, and combined challenges.",
    },
    {
      id: "reference",
      number: "13",
      title: "Formula Reference",
      label: "Recap & formulas",
      summary:
        "The polynomial formula sheet with every required identity explained, symbols, worked examples, edge cases, lesson navigation, and your completion button.",
    },
  ],
};

export const LESSONS: LessonDefinition[] = [
  QUADRATICS_LESSON,
  EXPONENTS_LESSON,
  GEOMETRY_LESSON,
  TRIG_LESSON,
  UNIT_CIRCLE_LESSON,
  DESCRIBING_DATA_LESSON,
  COUNTING_PROBABILITY_LESSON,
  CIRCLES_LESSON,
  POLYNOMIALS_LESSON,
];

export function getLesson(id: string): LessonDefinition | undefined {
  return LESSONS.find((lesson) => lesson.id === id || lesson.slug === id);
}

export interface SubjectLesson {
  title: string;
  status: "available" | "upcoming";
  lessonId?: string;
  note?: string;
}

export interface Subject {
  id: string;
  name: string;
  blurb: string;
  mark: string;
  lessons: SubjectLesson[];
}

export const SUBJECTS: Subject[] = [
  {
    id: "algebra",
    name: "Algebra",
    blurb: "Equations, functions, and the structures that connect them.",
    mark: "Ax",
    lessons: [
      {
        title: "Quadratics & Parabolas",
        status: "available",
        lessonId: "quadratics",
        note: "Full lesson · 35 min",
      },
      {
        title: "Exponents & Logarithms",
        status: "available",
        lessonId: "exponents-logarithms",
        note: "Full lesson · 45 min",
      },
      { title: "Linear Equations & Inequalities", status: "upcoming" },
      {
        title: "Polynomials",
        status: "available",
        lessonId: "polynomials",
        note: "Full lesson · 60 min",
      },
      { title: "Functions & Transformations", status: "upcoming" },
    ],
  },
  {
    id: "geometry",
    name: "Geometry",
    blurb: "Shapes, sizes, and the logic of space.",
    mark: "△",
    lessons: [
      {
        title: "Angles & Triangles",
        status: "available",
        lessonId: "angles-triangles",
        note: "Full lesson · 45 min",
      },
      {
        title: "Circles",
        status: "available",
        lessonId: "circles",
        note: "Full lesson · 60 min",
      },
      { title: "Proof & Reasoning", status: "upcoming" },
    ],
  },
  {
    id: "trigonometry",
    name: "Trigonometry",
    blurb: "How angles connect to lengths, circles, and waves.",
    mark: "∿",
    lessons: [
      {
        title: "Right Triangles & Trigonometric Ratios",
        status: "available",
        lessonId: "right-triangles",
        note: "Full lesson · 50 min",
      },
      {
        title: "The Unit Circle",
        status: "available",
        lessonId: "unit-circle",
        note: "Full lesson · 50 min",
      },
      { title: "Graphs of Sine & Cosine", status: "upcoming" },
    ],
  },
  {
    id: "calculus",
    name: "Calculus",
    blurb: "Rates of change, accumulation, and the mathematics of motion.",
    mark: "∫",
    lessons: [
      { title: "Limits & Continuity", status: "upcoming" },
      { title: "Derivatives", status: "upcoming" },
      { title: "Integrals", status: "upcoming" },
    ],
  },
  {
    id: "probability-statistics",
    name: "Probability & Statistics",
    blurb: "Uncertainty, data, and reasoning with evidence.",
    mark: "σ",
    lessons: [
      {
        title: "Describing Data",
        status: "available",
        lessonId: "describing-data",
        note: "Full lesson · 55 min",
      },
      {
        title: "Counting & Probability",
        status: "available",
        lessonId: "counting-probability",
        note: "Full lesson · 65 min",
      },
      { title: "Distributions", status: "upcoming" },
    ],
  },
  {
    id: "linear-algebra",
    name: "Linear Algebra",
    blurb: "Vectors, matrices, and the geometry of transformations.",
    mark: "λ",
    lessons: [
      { title: "Vectors", status: "upcoming" },
      { title: "Matrices & Transformations", status: "upcoming" },
      { title: "Eigenvalues", status: "upcoming" },
    ],
  },
];

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((subject) => subject.id === id);
}

export const SUBJECT_IDS = ["algebra", "geometry", "trigonometry", "calculus", "probability-statistics", "linear-algebra"] as const;
export type SubjectId = (typeof SUBJECT_IDS)[number];
export const SUBJECT_LESSON_MAP: Record<SubjectId, string[]> = {
  algebra: ["quadratics", "exponents-logarithms", "polynomials"],
  geometry: ["angles-triangles", "circles"],
  trigonometry: ["right-triangles", "unit-circle"],
  calculus: [],
  "probability-statistics": ["describing-data", "counting-probability"],
  "linear-algebra": [],
};
