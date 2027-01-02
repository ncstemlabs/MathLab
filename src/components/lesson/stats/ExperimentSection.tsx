"use client";

import { DatasetComparison } from "./DatasetComparison";
import { DataExplorer } from "./DataExplorer";
import { OutlierExperiment } from "./OutlierExperiment";
import { SectionHeader } from "./ui";

export function ExperimentSection() {
  return (
    <section className="lesson-section sd-section sd-experiment-section" aria-labelledby="sd-experiment-title">
      <SectionHeader
        id="sd-experiment-title"
        eyebrow="09 — Experiment"
        title="The Data Explorer"
        lead="This is the centerpiece of the lesson: a complete interactive data analysis environment. Enter or edit data, read live statistics, switch between four visualizations, test the effect of an extreme value, and compare two datasets."
      />
      <p className="prose sd-experiment-intro">
        Every result below is calculated from the active data. The statistics engine and charts use the
        same documented conventions, so what you see in the summary matches what you see in the
        visualizations. Work through the three laboratories in any order: explore your own dataset,
        add an extreme value, then compare two datasets.
      </p>
      <DataExplorer />
      <OutlierExperiment />
      <DatasetComparison />
    </section>
  );
}
