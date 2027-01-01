"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ApplicationsSection } from "@/components/lesson/ApplicationsSection";
import { DiscriminantLab } from "@/components/lesson/DiscriminantLab";
import { QuadraticLab } from "@/components/lesson/QuadraticLab";
import { Math } from "@/components/ui/Math";

type TabId = "lab" | "discriminant" | "applications";

const TABS: { id: TabId; index: string; label: string }[] = [
  { id: "lab", index: "3.1", label: "Quadratic Lab" },
  { id: "discriminant", index: "3.2", label: "The Discriminant" },
  { id: "applications", index: "3.3", label: "Real-World Applications" },
];

export function ExperimentSection() {
  const [tab, setTab] = useState<TabId>("lab");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section className="lesson-section experiment-section" aria-labelledby="experiment-title">
      <header className="part-header">
        <p className="eyebrow">03 — Experiment</p>
        <h1 id="experiment-title" className="part-title">See the mathematics move.</h1>
        <p className="part-lead">
          You have the ideas and the formula. Now use them as tools. Explore the quadratic laboratory,
          investigate the discriminant with <Math>{"\\Delta = b^2 - 4ac"}</Math>, and see how quadratic
          models answer real questions.
        </p>
      </header>

      <div className="subtab-bar" role="tablist" aria-label="Experiment sections">
        {TABS.map((item, index) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              ref={(node) => { tabRefs.current[item.id] = node; }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={active}
              aria-controls={active ? `panel-${item.id}` : undefined}
              tabIndex={active ? 0 : -1}
              className={`subtab${active ? " is-active" : ""}`}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="subtab-index">{item.index}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        tabIndex={0}
        className="tab-panel"
      >
        {tab === "lab" && <QuadraticLab />}
        {tab === "discriminant" && <DiscriminantLab />}
        {tab === "applications" && <ApplicationsSection />}
      </div>
    </section>
  );
}
