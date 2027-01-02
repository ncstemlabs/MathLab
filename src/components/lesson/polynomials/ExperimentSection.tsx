"use client";

import { useRef } from "react";
import { SectionHeader } from "@/components/lesson/stats/ui";
import { PolynomialBuilderLab } from "./PolynomialBuilderLab";
import { PolynomialOperationsLab } from "./PolynomialOperationsLab";
import { PolynomialFactoringLab } from "./PolynomialFactoringLab";
import { PolynomialGraphLab } from "./PolynomialGraphLab";
import { PolynomialDivisionLab } from "./PolynomialDivisionLab";

const LABS = [
  {
    id: "pl-lab-builder",
    number: "Experiment 1",
    title: "Polynomial Builder",
    description: "Construct a polynomial term by term and read its standard form, degree, leading coefficient, and number of terms.",
  },
  {
    id: "pl-lab-operations",
    number: "Experiment 2",
    title: "Polynomial Operations",
    description: "Add, subtract, and multiply two polynomials with every algebraic step shown.",
  },
  {
    id: "pl-lab-factoring",
    number: "Experiment 3",
    title: "Factoring Laboratory",
    description: "Factor GCF, quadratics, special products, and grouped polynomials, then expand to verify.",
  },
  {
    id: "pl-lab-graph",
    number: "Experiment 4",
    title: "Polynomial Graph Explorer",
    description: "Edit coefficients and exponents to explore intercepts, turning points, multiplicity, and end behavior.",
  },
  {
    id: "pl-lab-division",
    number: "Experiment 5",
    title: "Division Workspace",
    description: "Run long division for any nonzero divisor, or synthetic division for divisors of the form x − c.",
  },
];

export function PolynomialExperimentSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const jumpTo = (id: string) => {
    const target = containerRef.current?.querySelector<HTMLElement>(`#${id}`);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 92;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const renderLab = (id: string) => {
    switch (id) {
      case "pl-lab-builder":
        return <PolynomialBuilderLab />;
      case "pl-lab-operations":
        return <PolynomialOperationsLab />;
      case "pl-lab-factoring":
        return <PolynomialFactoringLab />;
      case "pl-lab-graph":
        return <PolynomialGraphLab />;
      default:
        return <PolynomialDivisionLab />;
    }
  };

  return (
    <div id="experiment" ref={containerRef} className="pl-experiment-section">
      <SectionHeader
        eyebrow="11 · Experiment"
        title="The Polynomial Explorer"
        id="experiment-title"
        lead="Five connected laboratories let you build, combine, factor, divide, and graph polynomials. Every result is calculated live from your input. Change a coefficient and watch the algebra and the graph respond."
      />

      <nav className="pl-lab-nav" aria-label="Polynomial labs">
        {LABS.map((lab) => (
          <button
            key={lab.id}
            type="button"
            className="sd-chip pl-lab-nav-button"
            onClick={() => jumpTo(lab.id)}
            data-testid={`jump-${lab.id}`}
          >
            {lab.number.replace("Experiment ", "")}. {lab.title}
          </button>
        ))}
      </nav>

      <div className="pl-labs">
        {LABS.map((lab, index) => (
          <section key={lab.id} id={lab.id} className="pl-experiment-block">
            <div className="pl-experiment-title">
              <span className="pl-eyebrow">{lab.number}</span>
              <h3>{lab.title}</h3>
              <p className="prose">{lab.description}</p>
            </div>
            {renderLab(lab.id)}
            {index < LABS.length - 1 && <hr className="pl-lab-divider" />}
          </section>
        ))}
      </div>
    </div>
  );
}
