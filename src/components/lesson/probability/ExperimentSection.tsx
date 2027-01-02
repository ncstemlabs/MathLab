"use client";

import { SectionHeader } from "@/components/lesson/stats/ui";
import { CoinFlipper } from "./CoinFlipper";
import { ConditionalExplorer } from "./ConditionalExplorer";
import { CountingExplorer } from "./CountingExplorer";
import { DiceLab } from "./DiceLab";
import { TreeBuilder } from "./TreeBuilder";

export function ProbabilityExperimentSection() {
  const jumpToLab = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="lesson-section sd-section cp-section cp-experiment-section" aria-labelledby="cp-experiment-title">
      <SectionHeader
        id="cp-experiment-title"
        eyebrow="11 — Experiment"
        title="The Probability Lab"
        lead="This is the centerpiece of the lesson: five interactive laboratories for flipping coins, rolling dice, counting arrangements, building probability trees, and exploring conditional probability. Every result is calculated from live values and actual simulated outcomes."
      />
      <p className="prose cp-section-intro">
        The simulations use random numbers in your browser, so repeated runs give different results. Nothing
        in the frequency charts is precomputed or decorative: coins and dice are actually simulated, counts
        update from those simulated trials, and invalid inputs are rejected before any calculation runs. Work
        through the five experiments in any order.
      </p>

      <nav className="cp-lab-nav" aria-label="Probability Lab experiments">
        <button type="button" className="sd-chip" onClick={() => jumpToLab("cp-lab-coin")}>1 · Coin Flipper</button>
        <button type="button" className="sd-chip" onClick={() => jumpToLab("cp-lab-dice")}>2 · Dice Laboratory</button>
        <button type="button" className="sd-chip" onClick={() => jumpToLab("cp-lab-counting")}>3 · Counting Explorer</button>
        <button type="button" className="sd-chip" onClick={() => jumpToLab("cp-lab-tree")}>4 · Probability Tree Builder</button>
        <button type="button" className="sd-chip" onClick={() => jumpToLab("cp-lab-conditional")}>5 · Conditional Probability Explorer</button>
      </nav>

      <div className="part-block cp-lab-block" id="cp-lab-coin">
        <div className="part-label-row">
          <span className="part-letter">1</span>
          <div>
            <p className="cp-lab-kicker">Experiment 1</p>
            <h2 className="block-title">Coin Flipper</h2>
          </div>
        </div>
        <p className="sd-small-note cp-block-intro">
          Flip a fair coin once or in batches of 5, 10, 50, 100, and 1,000. Track heads and tails, compare
          experimental and theoretical probabilities, and see how random variation shrinks slowly as the
          sample grows.
        </p>
        <CoinFlipper />
      </div>

      <div className="part-block cp-lab-block" id="cp-lab-dice">
        <div className="part-label-row">
          <span className="part-letter">2</span>
          <div>
            <p className="cp-lab-kicker">Experiment 2</p>
            <h2 className="block-title">Dice Laboratory</h2>
          </div>
        </div>
        <p className="sd-small-note cp-block-intro">
          Roll one die or two dice once or in batches of 10, 50, 100, and 1,000 trials. Inspect individual
          outcomes, compare observed frequencies with theoretical probabilities, and build the full sum
          distribution for two dice from actual simulated rolls.
        </p>
        <DiceLab />
      </div>

      <div className="part-block cp-lab-block" id="cp-lab-counting">
        <div className="part-label-row">
          <span className="part-letter">3</span>
          <div>
            <p className="cp-lab-kicker">Experiment 3</p>
            <h2 className="block-title">Counting Explorer</h2>
          </div>
        </div>
        <p className="sd-small-note cp-block-intro">
          Choose a total number of objects n and a number selected r, then switch between permutation and
          combination. Compare exact counts, check edge cases, and see visually why order does or does not
          change the answer.
        </p>
        <CountingExplorer />
      </div>

      <div className="part-block cp-lab-block" id="cp-lab-tree">
        <div className="part-label-row">
          <span className="part-letter">4</span>
          <div>
            <p className="cp-lab-kicker">Experiment 4</p>
            <h2 className="block-title">Probability Tree Builder</h2>
          </div>
        </div>
        <p className="sd-small-note cp-block-intro">
          Edit branch probabilities in a two-stage or three-stage tree, check each path probability, and
          select combined outcomes to add them. The builder validates every probability from 0 to 1 and
          requires the branches leaving each node to sum to 1 before any path or combined result is shown.
        </p>
        <TreeBuilder />
      </div>

      <div className="part-block cp-lab-block" id="cp-lab-conditional">
        <div className="part-label-row">
          <span className="part-letter">5</span>
          <div>
            <p className="cp-lab-kicker">Experiment 5</p>
            <h2 className="block-title">Conditional Probability Explorer</h2>
          </div>
        </div>
        <p className="sd-small-note cp-block-intro">
          Pick a target event and a known event in a survey dataset. Watch the Venn diagram and restricted
          sample space change, follow the conditional probability calculation, and test what happens when
          the known event has probability zero.
        </p>
        <ConditionalExplorer />
      </div>
    </section>
  );
}
