import type { Metadata } from "next";
import Link from "next/link";
import { FeaturedLessonCard } from "@/components/home/FeaturedLessonCard";

export const metadata: Metadata = {
  title: "Explore",
  description: "See how MathLab lessons work: understand, derive, experiment, and test.",
};

const METHOD = [
  {
    number: "01",
    title: "Understand",
    text: "Start with plain language. Meet the idea, the vocabulary, and the graphs that give the symbols meaning.",
  },
  {
    number: "02",
    title: "Derive",
    text: "Do not memorize formulas. Build them step by step and see why every operation is allowed.",
  },
  {
    number: "03",
    title: "Experiment",
    text: "Take the controls. Change coefficients, test predictions, and watch the mathematics respond.",
  },
  {
    number: "04",
    title: "Test",
    text: "Check your understanding with questions that give feedback right away and explain every answer.",
  },
];

export default function ExplorePage() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Explore</p>
          <h1 className="page-title">Mathematics is a way of thinking, not a list of facts.</h1>
          <p className="page-lead">
            MathLab teaches each topic through a consistent method: you build the idea, see why the
            rule works, use it as a tool, and check that you can explain it. Longer lessons add more
            guided sections around the same approach.
          </p>
        </div>
      </section>

      <section className="container page-section" aria-labelledby="method-heading">
        <div className="section-heading">
          <p className="eyebrow">The MathLab method</p>
          <h2 id="method-heading" className="section-title">Four stages, one connected lesson</h2>
        </div>
        <ol className="method-grid">
          {METHOD.map((step) => (
            <li key={step.number} className="method-card">
              <span className="method-number">{step.number}</span>
              <h3 className="method-title">{step.title}</h3>
              <p className="method-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container page-section" aria-labelledby="start-heading">
        <div className="section-heading">
          <p className="eyebrow">Start here</p>
          <h2 id="start-heading" className="section-title">Start with a complete lesson</h2>
          <p className="section-lead">
            Quadratics &amp; Parabolas uses all four stages. Exponents &amp; Logarithms extends the
            method into eight sections, including an interactive logarithm lab. Angles &amp;
            Triangles brings the same approach to geometry in nine sections, with animated proofs,
            draggable diagrams, and a full Triangle Lab.             Right Triangles &amp; Trigonometric Ratios
            adds ten sections that build trigonometry from similar triangles, with a draggable
            right-triangle explorer and a special-angle lab. The Unit Circle continues the
            trigonometry sequence with ten interactive sections, a draggable unit-circle
            laboratory, radians, exact special-angle values, and reference and coterminal angles.
            Describing Data opens Probability &amp; Statistics with eleven sections, interactive
            derivations, four data visualizations, the Data Explorer, and dataset comparison.
            Counting &amp; Probability continues the subject with thirteen sections, nine concept
            topics, eight interactive derivations, the five-experiment Probability Lab, and a
            twenty-one-question knowledge check. Circles extends Geometry with thirteen sections:
            nine concept topics on circumference, area, central and inscribed angles, chords,
            sectors, tangents, and the circle equation; six interactive derivations; the six-lab
            Circle Explorer; and a fourteen-question knowledge check. Polynomials continues Algebra
            with thirteen sections: nine concept topics on classification, operations, special
            products, division, factoring, zeros, and graphs; eight interactive derivations; the
            five-lab Polynomial Explorer; and a twenty-five-question knowledge check.
          </p>
        </div>
        <FeaturedLessonCard compact />
        <div className="inline-cta">
          <span>Ready for logarithms?</span>
          <Link href="/lessons/exponents-logarithms" className="text-link">
            Open Exponents &amp; Logarithms
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/angles-triangles" className="text-link">
            Open Angles &amp; Triangles
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/right-triangles" className="text-link">
            Open Right Triangles &amp; Trigonometric Ratios
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/unit-circle" className="text-link">
            Open The Unit Circle
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/describing-data" className="text-link">
            Open Describing Data
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/counting-probability" className="text-link">
            Open Counting &amp; Probability
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/circles" className="text-link">
            Open Circles
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/lessons/polynomials" className="text-link">
            Open Polynomials
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/subjects" className="text-link">
            Browse all subjects
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
