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
            MathLab teaches each topic through the same four-part method. You first build the idea,
            then prove the rule, then use it as a tool, and finally check that you can explain it.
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
          <h2 id="start-heading" className="section-title">The first complete lesson</h2>
          <p className="section-lead">
            Quadratics &amp; Parabolas uses all four stages. Work through it in order, or jump to any
            part from the lesson navigation.
          </p>
        </div>
        <FeaturedLessonCard compact />
        <div className="inline-cta">
          <span>Want to see what else is planned?</span>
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
