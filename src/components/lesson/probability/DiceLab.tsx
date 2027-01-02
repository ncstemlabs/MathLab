"use client";

import { useRef, useState } from "react";
import { FrequencyBarChart } from "@/components/graph/ProbabilityCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  DICE_FACES,
  DICE_SUMS,
  TWO_DICE_WAYS,
  formatDecimal,
  formatPercent,
  fractionText,
  rollDie,
  twoDiceProbability,
} from "@/lib/probability";

type DiceMode = "one" | "two";

const DICE_BATCHES = [1, 10, 50, 100, 1000] as const;
const PIP_POSITIONS: Record<number, number[]> = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

function DieFace({ value, index = 0 }: { value: number; index?: number }) {
  const active = new Set(PIP_POSITIONS[value] ?? []);
  return (
    <div className="cp-die" role="img" aria-label={`Die showing ${value}`} data-testid={`die-face-${index}`} data-value={value}>
      {Array.from({ length: 9 }, (_, pipIndex) => (
        <span key={pipIndex} className={`cp-pip${active.has(pipIndex + 1) ? " is-on" : ""}`} />
      ))}
    </div>
  );
}

function DiePlaceholder({ index }: { index: number }) {
  return (
    <div
      className="cp-die cp-die-placeholder"
      role="img"
      aria-label="Die not rolled yet"
      data-testid={`die-placeholder-${index}`}
    >
      <span className="cp-die-question" aria-hidden="true">?</span>
    </div>
  );
}

function zeroes(length: number): number[] {
  return Array.from({ length }, () => 0);
}

export function DiceLab() {
  const [mode, setMode] = useState<DiceMode>("two");
  const [oneCounts, setOneCounts] = useState<number[]>(() => zeroes(6));
  const [twoCounts, setTwoCounts] = useState<number[]>(() => zeroes(11));
  const [targetFace, setTargetFace] = useState(4);
  const [targetSum, setTargetSum] = useState(7);
  const [last, setLast] = useState<{ mode: DiceMode; trials: number; dice: number[]; id: number } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const nextId = useRef(1);

  const oneTotal = oneCounts.reduce((sum, count) => sum + count, 0);
  const twoTotal = twoCounts.reduce((sum, count) => sum + count, 0);
  const activeTotal = mode === "one" ? oneTotal : twoTotal;

  const switchMode = (next: DiceMode) => {
    setMode(next);
    setAnnouncement(next === "one" ? "Switched to one-die mode." : "Switched to two-dice mode.");
  };

  const reset = () => {
    if (mode === "one") setOneCounts(zeroes(6));
    else setTwoCounts(zeroes(11));
    setLast(null);
    setAnnouncement(mode === "one" ? "Reset the one-die results." : "Reset the two-dice results.");
  };

  const runTrials = (trials: number) => {
    if (mode === "one") {
      const increments = zeroes(6);
      let lastFace = 1;
      for (let i = 0; i < trials; i += 1) {
        lastFace = rollDie();
        increments[lastFace - 1] += 1;
      }
      setOneCounts((previous) => previous.map((count, index) => count + increments[index]));
      setLast({ mode: "one", trials, dice: [lastFace], id: nextId.current });
      nextId.current += 1;
      setAnnouncement(
        `Rolled one die ${trials.toLocaleString("en-US")} time${trials === 1 ? "" : "s"}. Last roll: ${lastFace}.`,
      );
    } else {
      const increments = zeroes(11);
      let lastPair: [number, number] = [1, 1];
      for (let i = 0; i < trials; i += 1) {
        const first = rollDie();
        const second = rollDie();
        lastPair = [first, second];
        increments[first + second - 2] += 1;
      }
      setTwoCounts((previous) => previous.map((count, index) => count + increments[index]));
      setLast({ mode: "two", trials, dice: [...lastPair], id: nextId.current });
      nextId.current += 1;
      setAnnouncement(
        `Rolled two dice ${trials.toLocaleString("en-US")} time${trials === 1 ? "" : "s"}. Last pair: ${lastPair[0]} and ${lastPair[1]}, sum ${lastPair[0] + lastPair[1]}.`,
      );
    }
  };

  const oneChartData = DICE_FACES.map((face) => ({
    label: String(face),
    count: oneCounts[face - 1],
    theoretical: 1 / 6,
  }));
  const twoChartData = DICE_SUMS.map((sum) => ({
    label: String(sum),
    count: twoCounts[sum - 2],
    theoretical: twoDiceProbability(sum),
  }));

  /* Selected-outcome inspector */
  const oneObserved = oneCounts[targetFace - 1];
  const oneExperimental = oneTotal > 0 ? oneObserved / oneTotal : null;
  const oneTheory = 1 / 6;
  const oneDeviation = oneExperimental !== null ? (oneExperimental - oneTheory) * 100 : null;

  const twoObserved = twoCounts[targetSum - 2];
  const twoExperimental = twoTotal > 0 ? twoObserved / twoTotal : null;
  const twoTheory = twoDiceProbability(targetSum);
  const twoWays = TWO_DICE_WAYS[targetSum - 2];
  const twoDeviation = twoExperimental !== null ? (twoExperimental - twoTheory) * 100 : null;
  const targetPairs = Array.from({ length: 6 }, (_, firstIndex) => firstIndex + 1)
    .flatMap((first) =>
      Array.from({ length: 6 }, (_, secondIndex) => secondIndex + 1)
        .filter((second) => first + second === targetSum)
        .map((second) => `(${first}, ${second})`),
    );

  const lastForMode = last && last.mode === mode ? last : null;
  const totalDiceRolled = mode === "two" ? twoTotal * 2 : oneTotal;

  const modeNoun = mode === "one" ? "roll" : "trial";

  return (
    <div className="cp-lab-card" data-testid="dice-lab">
      <p className="prose cp-lab-lead">
        <RichText text="Roll a fair six-sided die once, explore a single face, or switch to two dice and watch the distribution of sums grow. Every count and chart below updates from actual simulated rolls produced in your browser. Each roll is random; repeat a run and the results will differ." />
      </p>

      <div className="cp-mode-row">
        <div className="cp-segmented" role="group" aria-label="Number of dice">
          <button
            type="button"
            className={`cp-segment${mode === "one" ? " is-active" : ""}`}
            aria-pressed={mode === "one"}
            onClick={() => switchMode("one")}
            data-testid="dice-mode-one"
          >
            One die
          </button>
          <button
            type="button"
            className={`cp-segment${mode === "two" ? " is-active" : ""}`}
            aria-pressed={mode === "two"}
            onClick={() => switchMode("two")}
            data-testid="dice-mode-two"
          >
            Two dice
          </button>
        </div>
        <p className="sd-small-note cp-mode-note">
          {mode === "one"
            ? "In one-die mode, one trial is one roll of a single die."
            : "In two-dice mode, one trial is one roll of a pair of dice; its outcome is the sum."}
        </p>
      </div>

      <div className="cp-lab-controls" role="group" aria-label="Dice laboratory controls">
        <button
          type="button"
          className="button button-primary"
          onClick={() => runTrials(1)}
          data-testid="dice-roll-1"
        >
          Roll once
        </button>
        {DICE_BATCHES.filter((size) => size > 1).map((size) => (
          <button
            key={size}
            type="button"
            className="button button-soft"
            onClick={() => runTrials(size)}
            data-testid={`dice-roll-${size}`}
          >
            Roll {size.toLocaleString("en-US")} {mode === "one" ? "times" : "trials"}
          </button>
        ))}
        <button
          type="button"
          className="button button-ghost"
          onClick={reset}
          disabled={activeTotal === 0}
          data-testid="dice-reset"
        >
          Reset {mode === "one" ? "one-die" : "two-dice"} data
        </button>
      </div>

      <div className="cp-dice-layout">
        <div className="cp-dice-stage">
          <div className="cp-dice-tray" key={lastForMode ? lastForMode.id : "empty"} aria-live="polite">
            {lastForMode ? (
              lastForMode.dice.map((value, index) => <DieFace key={index} value={value} index={index} />)
            ) : mode === "one" ? (
              <DiePlaceholder index={0} />
            ) : (
              <>
                <DiePlaceholder index={0} />
                <DiePlaceholder index={1} />
              </>
            )}
          </div>
          <p className="cp-dice-caption" data-testid="dice-last-result">
            {lastForMode
              ? lastForMode.trials === 1
                ? mode === "one"
                  ? `Latest roll: ${lastForMode.dice[0]}`
                  : `Latest roll: ${lastForMode.dice[0]} + ${lastForMode.dice[1]} = sum ${lastForMode.dice[0] + lastForMode.dice[1]}`
                : `Last ${modeNoun} in the batch of ${lastForMode.trials.toLocaleString("en-US")}: ${
                    mode === "one"
                      ? `${lastForMode.dice[0]}`
                      : `${lastForMode.dice[0]} + ${lastForMode.dice[1]} = sum ${lastForMode.dice[0] + lastForMode.dice[1]}`
                  }`
              : "No rolls in this mode yet. Press “Roll once” or run a batch."}
          </p>
        </div>

        <div className="cp-stat-grid">
          <div className="cp-stat-card">
            <span className="cp-stat-label">{mode === "one" ? "Single rolls" : "Two-dice trials"}</span>
            <strong className="cp-stat-value" data-testid="dice-total">{activeTotal.toLocaleString("en-US")}</strong>
          </div>
          <div className="cp-stat-card">
            <span className="cp-stat-label">Individual dice rolled</span>
            <strong className="cp-stat-value" data-testid="dice-individual-rolls">{totalDiceRolled.toLocaleString("en-US")}</strong>
          </div>
          <div className="cp-stat-card is-theory">
            <span className="cp-stat-label">Equally likely outcomes per {modeNoun}</span>
            <strong className="cp-stat-value">{mode === "one" ? "6 faces" : "36 ordered pairs"}</strong>
            <span className="cp-stat-sub">{mode === "one" ? "Each face has probability 1/6." : "Each pair (die 1, die 2) has probability 1/36."}</span>
          </div>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>

      <div className="cp-outcome-picker">
        <span className="sd-field-label">
          {mode === "one" ? "Choose a face to inspect" : "Choose a sum to inspect"}
        </span>
        <div className="cp-chip-row" role="group" aria-label={mode === "one" ? "Choose a face" : "Choose a sum"}>
          {mode === "one"
            ? DICE_FACES.map((face) => (
                <button
                  key={face}
                  type="button"
                  className={`sd-chip${targetFace === face ? " is-active" : ""}`}
                  aria-pressed={targetFace === face}
                  onClick={() => setTargetFace(face)}
                  data-testid={`dice-target-${face}`}
                >
                  Face {face}
                </button>
              ))
            : DICE_SUMS.map((sum) => (
                <button
                  key={sum}
                  type="button"
                  className={`sd-chip${targetSum === sum ? " is-active" : ""}`}
                  aria-pressed={targetSum === sum}
                  onClick={() => setTargetSum(sum)}
                  data-testid={`dice-target-${sum}`}
                >
                  Sum {sum}
                </button>
              ))}
        </div>
      </div>

      <div className="info-card cp-inspector" aria-live="polite">
        <h3 className="panel-title">
          {mode === "one" ? `Outcome inspector · face ${targetFace}` : `Outcome inspector · sum ${targetSum}`}
        </h3>
        {mode === "one" ? (
          <>
            <div className="cp-inspector-grid">
              <div>
                <span className="cp-stat-label">Ways to get face {targetFace}</span>
                <strong className="cp-inspector-value" data-testid="dice-ways">1 of 6</strong>
              </div>
              <div>
                <span className="cp-stat-label">Theoretical probability</span>
                <strong className="cp-inspector-value" data-testid="dice-theoretical-p">
                  {fractionText(1, 6)} = {formatDecimal(oneTheory, 4)} = {formatPercent(oneTheory, 2)}
                </strong>
              </div>
              <div>
                <span className="cp-stat-label">Observed count</span>
                <strong className="cp-inspector-value" data-testid="dice-observed">{oneObserved}</strong>
              </div>
              <div>
                <span className="cp-stat-label">Experimental probability</span>
                <strong className="cp-inspector-value" data-testid="dice-experimental-p">
                  {oneExperimental !== null ? `${formatDecimal(oneExperimental, 4)} = ${formatPercent(oneExperimental, 2)}` : "—"}
                </strong>
              </div>
            </div>
            <p className="cp-example-line">
              <Tex>{`P(\\text{face } ${targetFace}) = \\dfrac{1}{6} \\approx 0.1667`}</Tex>
            </p>
            <p className="sd-small-note">
              On a fair die, each of the six faces is equally likely. Every face has theoretical probability
              1/6. With {oneTotal.toLocaleString("en-US")} roll{oneTotal === 1 ? "" : "s"}, the expected count for
              face {targetFace} is {formatDecimal(oneTotal / 6, 2)}; the observed count is {oneObserved}
              {oneDeviation !== null
                ? `, a difference of ${oneDeviation > 0 ? "+" : ""}${formatDecimal(oneDeviation, 2)} percentage points from theory.`
                : "."}
            </p>
          </>
        ) : (
          <>
            <div className="cp-inspector-grid">
              <div>
                <span className="cp-stat-label">Ways to make sum {targetSum}</span>
                <strong className="cp-inspector-value" data-testid="dice-ways">{twoWays} of 36</strong>
              </div>
              <div>
                <span className="cp-stat-label">Theoretical probability</span>
                <strong className="cp-inspector-value" data-testid="dice-theoretical-p">
                  {fractionText(twoWays, 36)} = {formatDecimal(twoTheory, 4)} = {formatPercent(twoTheory, 2)}
                </strong>
              </div>
              <div>
                <span className="cp-stat-label">Observed count</span>
                <strong className="cp-inspector-value" data-testid="dice-observed">{twoObserved}</strong>
              </div>
              <div>
                <span className="cp-stat-label">Experimental probability</span>
                <strong className="cp-inspector-value" data-testid="dice-experimental-p">
                  {twoExperimental !== null ? `${formatDecimal(twoExperimental, 4)} = ${formatPercent(twoExperimental, 2)}` : "—"}
                </strong>
              </div>
            </div>
            <p className="cp-example-line" data-testid="dice-ways-list">
              <RichText text={`Ordered pairs that make sum ${targetSum}: ${targetPairs.join(", ")}.`} />
            </p>
            <p className="sd-small-note">
              The two dice are distinguishable, so (1, 6) and (6, 1) are two different outcomes. There are 36
              equally likely ordered pairs. Sum {targetSum} has {twoWays} way{twoWays === 1 ? "" : "s"} out of
              36, so its theoretical probability is {fractionText(twoWays, 36)} = {formatPercent(twoTheory, 2)}. With{" "}
              {twoTotal.toLocaleString("en-US")} two-dice trial{twoTotal === 1 ? "" : "s"}, the expected count is{" "}
              {formatDecimal(twoTotal * twoTheory, 2)}; the observed count is {twoObserved}
              {twoDeviation !== null
                ? `, a difference of ${twoDeviation > 0 ? "+" : ""}${formatDecimal(twoDeviation, 2)} percentage points from theory.`
                : "."}
            </p>
          </>
        )}
      </div>

      {mode === "one" ? (
        <>
          <FrequencyBarChart
            data={oneChartData}
            total={oneTotal}
            title="Frequency chart · one die"
            xAxisLabel="Face showing"
            unitSingular="roll"
            unitPlural="rolls"
            testId="dice-one-chart"
            emptyMessage="Roll the die to see observed counts for faces 1 through 6 and compare them with the expected counts."
          />
          <p className="sd-small-note cp-marker-note">
            All six faces have the same theoretical probability, 1/6 ≈ 16.67%. The expected count for each face
            is {formatDecimal(oneTotal / 6, 2)} after {oneTotal.toLocaleString("en-US")} roll{oneTotal === 1 ? "" : "s"}. Small
            batches can look uneven by chance; larger batches usually become more balanced, but random
            variation is normal.
          </p>
        </>
      ) : (
        <>
          <FrequencyBarChart
            data={twoChartData}
            total={twoTotal}
            title="Sum frequency chart · two dice"
            xAxisLabel="Sum of the two dice"
            unitSingular="roll"
            unitPlural="rolls"
            testId="dice-two-chart"
            emptyMessage="Roll the two dice to see the observed distribution of sums from 2 through 12, with expected counts marked."
          />
          <div className="info-card cp-theory-card">
            <h3 className="panel-title">Why some sums are more likely than others</h3>
            <p className="sd-small-note">
              <RichText text={String.raw`Each die has 6 faces, so two distinguishable dice give $6 \times 6 = 36$ equally likely ordered
              pairs, from (1, 1) to (6, 6). Count the pairs for each sum: sum 7 has 6 ways—(1, 6), (2, 5),
              (3, 4), (4, 3), (5, 2), and (6, 1)—while sum 2 has only (1, 1) and sum 12 has only (6, 6). More
              pairs produce a sum, so that sum has a larger theoretical probability. This makes the
              distribution rise from 2 to 7 and fall symmetrically from 7 to 12. The frequency chart shows
              the actual simulated counts as bars and marks the expected count (theoretical probability ×
              total trials) on each bar. With few trials the bars can differ noticeably from the markers; with
              more trials they usually move closer, though random fluctuation never disappears completely.`} />
            </p>
            <div className="cp-ways-table" role="table" aria-label="Number of ways to make each sum with two dice">
              <div className="cp-ways-row cp-ways-head" role="row">
                <span role="columnheader">Sum</span>
                {DICE_SUMS.map((sum) => (
                  <span key={sum} role="columnheader">{sum}</span>
                ))}
              </div>
              <div className="cp-ways-row" role="row">
                <span role="rowheader">Ways</span>
                {TWO_DICE_WAYS.map((ways, index) => (
                  <span key={DICE_SUMS[index]} role="cell" className={DICE_SUMS[index] === targetSum ? "is-target" : undefined}>
                    {ways}
                  </span>
                ))}
              </div>
              <div className="cp-ways-row" role="row">
                <span role="rowheader">P(sum)</span>
                {DICE_SUMS.map((sum) => (
                  <span key={sum} role="cell" className={sum === targetSum ? "is-target" : undefined}>
                    {fractionText(TWO_DICE_WAYS[sum - 2], 36)}
                  </span>
                ))}
              </div>
            </div>
            <p className="sd-small-note cp-marker-note">
              P(sum) values are exact fractions out of 36. The selected sum is highlighted.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
