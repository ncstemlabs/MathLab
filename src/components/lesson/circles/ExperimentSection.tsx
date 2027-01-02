"use client";

import { useRef } from "react";
import { SectionHeader } from "@/components/lesson/stats/ui";
import { CircleWorkspaceLab } from "./CircleWorkspaceLab";
import { CircumferenceAreaLab } from "./CircumferenceAreaLab";
import { ArcSectorLab } from "./ArcSectorLab";
import { InscribedAngleLab } from "./InscribedAngleLab";
import { ChordTangentLab } from "./ChordTangentLab";
import { EquationLab } from "./EquationLab";

const LABS = [
  {
    id: "ci-lab-workspace",
    number: "Experiment 1",
    title: "Circle Workspace",
    description:
      "The main construction board: change the radius, centre, sector angle, and display options. Radius and diameter can be shown or hidden.",
  },
  {
    id: "ci-lab-measure",
    number: "Experiment 2",
    title: "Circumference and Area",
    description:
      "Watch circumference and area respond as the radius changes. Compare their growth and read the exact and decimal values of each formula.",
  },
  {
    id: "ci-lab-arc",
    number: "Experiment 3",
    title: "Arc and Sector Explorer",
    description:
      "Set any central angle from 0° to 360°, highlight its arc and sector, and switch between degrees and radians with exact input support.",
  },
  {
    id: "ci-lab-inscribed",
    number: "Experiment 4",
    title: "Inscribed Angle Explorer",
    description:
      "Drag point C around the major arc and observe that the inscribed angle stays exactly half of its fixed intercepted arc.",
  },
  {
    id: "ci-lab-chord",
    number: "Experiment 5",
    title: "Chord and Tangent Explorer",
    description:
      "Construct chords with their perpendicular bisectors, then drag an external point to explore two equal tangents and right angles at the points of tangency.",
  },
  {
    id: "ci-lab-equation",
    number: "Experiment 6",
    title: "Equation of a Circle Explorer",
    description:
      "Move a circle across the coordinate plane and watch its standard equation update as h, k, and r change.",
  },
];

const LAB_COMPONENTS: Record<string, React.ReactNode> = {
  "ci-lab-workspace": <CircleWorkspaceLab />,
  "ci-lab-measure": <CircumferenceAreaLab />,
  "ci-lab-arc": <ArcSectorLab />,
  "ci-lab-inscribed": <InscribedAngleLab />,
  "ci-lab-chord": <ChordTangentLab />,
  "ci-lab-equation": <EquationLab />,
};

export function CirclesExperimentSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const jumpTo = (id: string) => {
    const target = containerRef.current?.querySelector<HTMLElement>(`#${id}`);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="lesson-section sd-section ci-section" aria-labelledby="ci-experiment-title">
      <SectionHeader
        id="ci-experiment-title"
        eyebrow="11 — Experiment"
        title="The Circle Explorer"
        lead="Six connected laboratories form the centerpiece of the lesson. Build circles, test circumference and area, sweep arcs and sectors, drag an inscribed angle, construct chords and tangents, and move a circle through the coordinate plane. Every readout is calculated live from the controls."
      />

      <nav className="ci-lab-nav" aria-label="Circle Explorer experiments">
        {LABS.map((lab, index) => (
          <button
            key={lab.id}
            type="button"
            className="sd-chip"
            onClick={() => jumpTo(lab.id)}
            data-testid={`jump-${lab.id}`}
          >
            {index + 1}. {lab.title}
          </button>
        ))}
      </nav>

      <div ref={containerRef} className="ci-labs">
        {LABS.map((lab, index) => (
          <section key={lab.id} id={lab.id} className="ci-lab-block" aria-labelledby={`${lab.id}-title`}>
            <div className="ci-experiment-head">
              <span className="part-letter">{index + 1}</span>
              <div>
                <p className="ci-eyebrow">{lab.number}</p>
                <h2 id={`${lab.id}-title`} className="block-title">{lab.title}</h2>
                <p className="prose ci-lab-block-lead">{lab.description}</p>
              </div>
            </div>
            {LAB_COMPONENTS[lab.id]}
            {index < LABS.length - 1 && <hr className="ci-lab-divider" />}
          </section>
        ))}
      </div>
    </section>
  );
}
