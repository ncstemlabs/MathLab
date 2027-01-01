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

export const LESSONS: LessonDefinition[] = [QUADRATICS_LESSON, EXPONENTS_LESSON];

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
      { title: "Polynomials", status: "upcoming" },
      { title: "Functions & Transformations", status: "upcoming" },
    ],
  },
  {
    id: "geometry",
    name: "Geometry",
    blurb: "Shapes, sizes, and the logic of space.",
    mark: "△",
    lessons: [
      { title: "Angles & Triangles", status: "upcoming" },
      { title: "Circles", status: "upcoming" },
      { title: "Proof & Reasoning", status: "upcoming" },
    ],
  },
  {
    id: "trigonometry",
    name: "Trigonometry",
    blurb: "How angles connect to lengths, circles, and waves.",
    mark: "∿",
    lessons: [
      { title: "Right Triangles & Ratios", status: "upcoming" },
      { title: "The Unit Circle", status: "upcoming" },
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
      { title: "Counting & Probability", status: "upcoming" },
      { title: "Distributions", status: "upcoming" },
      { title: "Describing Data", status: "upcoming" },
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
  algebra: ["quadratics", "exponents-logarithms"],
  geometry: [],
  trigonometry: [],
  calculus: [],
  "probability-statistics": [],
  "linear-algebra": [],
};
