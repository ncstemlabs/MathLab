"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";

/* --------------------------------------------------------------------------
   01 — What Is Probability?
   -------------------------------------------------------------------------- */

const VOCAB = [
  {
    term: "Experiment",
    definition: "A process or action with an uncertain result, such as rolling a die, flipping a coin, or drawing a card.",
    example: "Roll a fair six-sided die once.",
  },
  {
    term: "Outcome",
    definition: "One possible result of an experiment. Outcomes are listed separately when they are distinct.",
    example: "Rolling a 4 is one outcome.",
  },
  {
    term: "Sample space",
    definition: "The set of all possible outcomes of an experiment. It is often written with set braces, S or Ω.",
    example: "For one die: S = {1, 2, 3, 4, 5, 6}.",
  },
  {
    term: "Event",
    definition: "A collection of outcomes: a subset of the sample space. We often name events with capital letters.",
    example: "Event A: roll an even number → {2, 4, 6}.",
  },
  {
    term: "Favorable outcomes",
    definition: "The outcomes in the sample space that belong to the event we are interested in.",
    example: "For an even roll, the favorable outcomes are 2, 4, and 6.",
  },
  {
    term: "Equally likely outcomes",
    definition: "Outcomes that have the same chance of occurring. The basic probability formula counts only in this setting.",
    example: "A fair coin's heads and tails, or a fair die's six faces.",
  },
];

function LikelihoodScale() {
  const marks = [
    { value: "0", label: "Impossible", detail: "0%" },
    { value: "1/4", label: "Unlikely", detail: "25%" },
    { value: "1/2", label: "Even chance", detail: "50%" },
    { value: "3/4", label: "Likely", detail: "75%" },
    { value: "1", label: "Certain", detail: "100%" },
  ];
  const steps = ["0", "1/4", "1/2", "3/4", "1"];
  return (
    <figure className="cp-scale" aria-label="Probability scale from 0 (impossible) to 1 (certain), with quarter marks at 25%, 50%, and 75%.">
      <div className="cp-scale-bar" aria-hidden="true">
        {steps.map((step) => (
          <span key={step} className="cp-scale-segment" />
        ))}
      </div>
      <div className="cp-scale-marks">
        {marks.map((mark) => (
          <div key={mark.value} className="cp-scale-mark">
            <span className="cp-scale-value">{mark.value}</span>
            <span className="cp-scale-label">{mark.label}</span>
            <span className="cp-scale-detail">{mark.detail}</span>
          </div>
        ))}
      </div>
      <figcaption className="sd-small-note">
        Every probability lies between 0 and 1 inclusive. The midpoint, 0.5, is an even chance: the event
        and its complement are equally likely.
      </figcaption>
    </figure>
  );
}

export function ProbabilityBasicsSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-basics-title">
      <SectionHeader
        id="cp-basics-title"
        eyebrow="01 — Understand"
        title="What Is Probability?"
        lead="Probability is a mathematical way to measure how likely an event is. Instead of guessing whether something will happen, we count the possible outcomes and compare how many of them match the event."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">The language of chance</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Every probability question starts with an **experiment**: a process whose result is not known in advance. The list of everything that could happen is the **sample space**. A single result is an **outcome**, and an **event** is any collection of outcomes we want to study." />
          </p>
          <p>
            <RichText text={String.raw`Imagine rolling a fair six-sided die once. The experiment is the roll. The sample space is $S = \{1,2,3,4,5,6\}$. “Roll an even number” is the event $A = \{2,4,6\}$. Its **favorable outcomes** are 2, 4, and 6: three outcomes out of six.`} />
          </p>
        </div>

        <div className="sd-vocab-grid cp-vocab-grid">
          {VOCAB.map((item) => (
            <article key={item.term} className="info-card sd-vocab-card">
              <h3 className="panel-title">{item.term}</h3>
              <p className="prose">{item.definition}</p>
              <p className="sd-example-line"><strong>Example:</strong> {item.example}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The basic probability formula</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="When every outcome in the sample space is **equally likely**, all outcomes share the same chance. Then the probability of an event $A$ is simply the fraction of outcomes that belong to $A$:" />
          </p>
        </div>

        <FormulaBlock label="Probability of an event with equally likely outcomes">
          {String.raw`P(A) = \dfrac{\text{number of favorable outcomes}}{\text{total number of equally likely outcomes}}`}
        </FormulaBlock>

        <div className="cp-example-grid">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Coin: one flip</h3>
            <p className="cp-example-line"><RichText text={String.raw`Sample space: $S = \{H, T\}$. Event $A$: heads.`} /></p>
            <p className="cp-work"><Tex>{"P(A) = \\dfrac{1}{2} = 0.5 = 50\\%"}</Tex></p>
            <p className="sd-small-note">One favorable outcome (H) out of two equally likely outcomes.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Die: even number</h3>
            <p className="cp-example-line"><RichText text={String.raw`Sample space: $S = \{1,2,3,4,5,6\}$. Event $A = \{2,4,6\}$.`} /></p>
            <p className="cp-work"><Tex>{"P(A) = \\dfrac{3}{6} = \\dfrac{1}{2} = 50\\%"}</Tex></p>
            <p className="sd-small-note">Three favorable outcomes out of six equally likely faces.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Cards: a heart</h3>
            <p className="cp-example-line"><RichText text="A standard deck has 52 cards, with 13 hearts. Event $A$: heart." /></p>
            <p className="cp-work"><Tex>{"P(A) = \\dfrac{13}{52} = \\dfrac{1}{4} = 0.25 = 25\\%"}</Tex></p>
            <p className="sd-small-note">Always state the deck convention: 52 cards, 4 suits, 13 cards per suit.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Everyday: weather</h3>
            <p className="cp-example-line"><RichText text="A forecast says the probability of rain tomorrow is $0.3$." /></p>
            <p className="cp-work"><Tex>{"P(\\text{rain}) = 0.3 = \\dfrac{3}{10} = 30\\%"}</Tex></p>
            <p className="sd-small-note">Weather probabilities come from models and data, not from counting equally likely outcomes. The meaning is still the same: a 0.3 chance is 30%.</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">From 0 to 1, and three ways to write the answer</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="A probability can never be negative and can never be greater than 1. **0 means impossible** and **1 means certain**. A value such as 0.75 means the event happens about three times out of four in the long run: likely, but not guaranteed." />
          </p>
        </div>
        <LikelihoodScale />

        <DataTable
          caption="The same probabilities written as fractions, decimals, and percentages"
          headers={["Situation", "Fraction", "Decimal", "Percent"]}
          rows={[
            ["Impossible", "0", "0", "0%"],
            ["One chance in four", "1/4", "0.25", "25%"],
            ["Even chance", "1/2", "0.5", "50%"],
            ["Three chances in four", "3/4", "0.75", "75%"],
            ["Certain", "1", "1", "100%"],
          ]}
        />
        <p className="sd-small-note">
          To convert a fraction to a decimal, divide the numerator by the denominator. To convert a decimal
          to a percent, multiply by 100 and add the % sign. Simplify fractions when you can: 3/6 = 1/2.
        </p>

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">The equally likely condition matters</p>
            <p className="callout-text">
              <RichText text="Counting favorable outcomes and dividing by the total works only when all outcomes are **equally likely**. A fair coin, a fair die, and a well-shuffled deck meet this condition. A loaded die, a spinner with unequal sectors, or tomorrow's weather do not. For those, probabilities come from data, models, or measured relative frequencies instead." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block cp-check-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Quick check 1 · Basic probability"
          prompt="A bag contains 3 red, 5 blue, and 2 green marbles. One marble is chosen at random. What is the probability that it is green?"
          options={[
            { text: "$\\dfrac{1}{10}$", feedback: "This compares 1 green marble to 10 total, but there are 2 green marbles, not 1." },
            { text: "$\\dfrac{1}{5}$", correct: true, feedback: "Correct. There are 2 green marbles out of 10 total, and $\\dfrac{2}{10} = \\dfrac{1}{5}$." },
            { text: "$\\dfrac{2}{5}$", feedback: "This compares green to the 5 blue marbles. Probability compares favorable outcomes to the total: 3 + 5 + 2 = 10." },
            { text: "$\\dfrac{1}{2}$", feedback: "Half would be 5 green marbles. There are only 2 green marbles out of 10." },
          ]}
          explanation="The total number of equally likely marbles is $3 + 5 + 2 = 10$. Two are green, so $P(\\text{green}) = \\dfrac{2}{10} = \\dfrac{1}{5} = 0.2 = 20\\%$."
        />

        <QuickCheck
          label="Quick check 2 · Valid probabilities"
          prompt="Which value **cannot** be the probability of an event?"
          options={[
            { text: "$0$", feedback: "0 is valid: it describes an impossible event." },
            { text: "$0.45$", feedback: "0.45 lies between 0 and 1, so it is valid." },
            { text: "$\\dfrac{7}{8}$", feedback: "7/8 = 0.875, which lies between 0 and 1, so it is valid." },
            { text: "$1.2$", correct: true, feedback: "Correct. 1.2 is greater than 1. Probability can never exceed 1, because favorable outcomes cannot exceed the total." },
          ]}
          explanation="Probability must satisfy $0 \\le P(A) \\le 1$. Values such as 1.2 or −0.3 are impossible for an event. A value of 0 means impossible and 1 means certain."
        />

        <ShortAnswerCheck
          label="Short check · Decimal probability"
          prompt="A bag contains 4 red and 6 blue marbles. One marble is chosen at random. Write the probability that it is red as a decimal."
          answer={0.4}
          placeholder="Enter a decimal"
          explanation="Total marbles: $4 + 6 = 10$. Favorable outcomes: 4 red. $P(\\text{red}) = \\dfrac{4}{10} = \\dfrac{2}{5} = 0.4$."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   02 — Counting Outcomes
   -------------------------------------------------------------------------- */

function CoinTreeMini() {
  return (
    <figure className="cp-mini-figure">
      <svg viewBox="0 0 480 220" role="img" aria-label="Tree diagram for two coin flips. The first flip branches to H and T. Each of those branches splits into H and T for the second flip, giving four paths: HH, HT, TH, TT.">
        <text x="30" y="112" className="cp-mini-root">Start</text>
        <line x1="76" y1="108" x2="150" y2="58" className="cp-mini-edge" />
        <line x1="76" y1="112" x2="150" y2="162" className="cp-mini-edge" />
        <text x="98" y="72" className="cp-mini-branch">First flip</text>
        <text x="98" y="152" className="cp-mini-branch">First flip</text>

        <circle cx="158" cy="56" r="4" className="cp-mini-node" />
        <circle cx="158" cy="164" r="4" className="cp-mini-node" />
        <text x="172" y="46" className="cp-mini-label">H</text>
        <text x="172" y="188" className="cp-mini-label">T</text>

        {/* Four paths from the first flip to the four final outcomes */}
        <line x1="166" y1="56" x2="304" y2="36" className="cp-mini-edge" />
        <line x1="166" y1="56" x2="304" y2="84" className="cp-mini-edge" />
        <line x1="166" y1="164" x2="304" y2="140" className="cp-mini-edge" />
        <line x1="166" y1="164" x2="304" y2="188" className="cp-mini-edge" />
        <text x="222" y="34" className="cp-mini-branch">Second flip</text>
        <circle cx="312" cy="36" r="4" className="cp-mini-node" />
        <circle cx="312" cy="84" r="4" className="cp-mini-node" />
        <circle cx="312" cy="140" r="4" className="cp-mini-node" />
        <circle cx="312" cy="188" r="4" className="cp-mini-node" />
        <text x="326" y="41" className="cp-mini-outcome">HH</text>
        <text x="326" y="89" className="cp-mini-outcome">HT</text>
        <text x="326" y="145" className="cp-mini-outcome">TH</text>
        <text x="326" y="193" className="cp-mini-outcome">TT</text>
      </svg>
      <figcaption className="sd-small-note">
        Each path from Start to an endpoint is one outcome. The order matters: HT means heads first, then
        tails, while TH means tails first, then heads.
      </figcaption>
    </figure>
  );
}

export function CountingOutcomesSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-counting-title">
      <SectionHeader
        id="cp-counting-title"
        eyebrow="02 — Understand"
        title="Counting Outcomes"
        lead="The denominator of the basic probability formula is the total number of equally likely outcomes. Counting that total correctly, without listing every single case by hand, is the first skill of probability."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Why systematic counting matters</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="If you miss an outcome or count one twice, the probability will be wrong. Random listing often misses cases. **Systematic listing**, **organized tables**, and **tree diagrams** organize the sample space so every outcome appears exactly once." />
          </p>
          <p>
            <RichText text={String.raw`For example, flip two coins. List the first coin's result, then attach each result of the second coin. The sample space is $\{HH, HT, TH, TT\}$: four outcomes. Notice that $HT$ and $TH$ are different outcomes even though both contain one head and one tail.`} />
          </p>
        </div>

        <div className="cp-two-col">
          <CoinTreeMini />
          <div className="info-card cp-method-card">
            <h3 className="panel-title">Three ways to organize the count</h3>
            <ul className="cp-list">
              <li><strong>Systematic listing:</strong> follow a fixed pattern, such as HH, HT, TH, TT. Change the last position fastest so nothing repeats or drops out.</li>
              <li><strong>Organized table:</strong> put one choice in the rows and another in the columns. Each cell is one combined outcome, so the number of cells is the total count.</li>
              <li><strong>Tree diagram:</strong> draw branches for each stage. Every complete path from the root to an endpoint is one outcome. The number of endpoints is the total.</li>
            </ul>
            <p className="sd-small-note">
              An organized table for two dice has 6 rows and 6 columns: 36 ordered outcomes, from (1, 1) to (6, 6).
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The Fundamental Counting Principle</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Instead of drawing every branch, multiply. If one choice can be made in $m$ ways and another **independent** choice can be made in $n$ ways, then the two choices together can be made in $m \times n$ ways. This is the **Fundamental Counting Principle** (FCP).`} />
          </p>
        </div>
        <FormulaBlock label="Fundamental Counting Principle">
          {String.raw`\text{Total combined outcomes} = m \times n`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>m</strong> is the number of options for the first choice; <strong>n</strong> is the number
          of options for the second choice. With more independent stages, multiply every stage:
          m × n × p × ⋯.
        </p>

        <DataTable
          caption="Examples of the Fundamental Counting Principle"
          headers={["Situation", "Number of choices at each stage", "Total outcomes", "Why"]}
          rows={[
            ["Outfit: 3 shirts, 2 pairs of pants", "3 × 2", "6", "Each shirt can pair with either pair of pants."],
            ["Meal: 3 mains, 4 sides, 2 drinks", "3 × 4 × 2", "24", "Each main combines with every side and every drink."],
            ["Three true/false questions", "2 × 2 × 2", "8", "Every question has two possible answers."],
            ["Three coin flips", "2 × 2 × 2", "8", "Each flip has two outcomes: H or T."],
            ["4-digit PIN, digits may repeat", "10 × 10 × 10 × 10", "10,000", "Each position has 10 choices, 0 through 9."],
          ]}
        />

        <div className="info-card cp-table-card">
          <h3 className="panel-title">Organized table for the outfit example</h3>
          <p className="sd-small-note">
            3 shirts × 2 pairs of pants = 6 cells. Each row is a shirt; each column is a pair of pants.
          </p>
          <div className="table-scroll">
            <table className="sd-table cp-compact-table">
              <caption className="sr-only">Six outfits formed from three shirts and two pairs of pants</caption>
              <thead>
                <tr>
                  <th scope="col">Shirt ↓ / Pants →</th>
                  <th scope="col">Jeans</th>
                  <th scope="col">Chinos</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="sd-table-key">White</td><td>White + Jeans</td><td>White + Chinos</td></tr>
                <tr><td className="sd-table-key">Blue</td><td>Blue + Jeans</td><td>Blue + Chinos</td></tr>
                <tr><td className="sd-table-key">Green</td><td>Green + Jeans</td><td>Green + Chinos</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Independent choices vs dependent choices</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The Fundamental Counting Principle still works stage by stage when choices are dependent. What changes is the **number of options at the later stage**: you must count the options that are actually available after the earlier choice." />
          </p>
        </div>

        <div className="cp-compare-grid">
          <article className="info-card cp-compare-card">
            <span className="pill pill-soft">Independent choices</span>
            <h3 className="panel-title">One choice does not change the next</h3>
            <p className="cp-example-line">
              <RichText text="The second stage has the **same number of options** no matter what happened first. Multiply the fixed numbers of options." />
            </p>
            <ul className="cp-list">
              <li>Choose a shirt (3 ways), then pants (2 ways): 3 × 2 = 6.</li>
              <li>Roll a die, then flip a coin: 6 × 2 = 12 ordered pairs.</li>
              <li>Draw a card, replace it, draw again: 52 × 52 = 2,704 ordered pairs.</li>
            </ul>
          </article>
          <article className="info-card cp-compare-card">
            <span className="pill pill-accent">Dependent choices</span>
            <h3 className="panel-title">The first choice changes the next</h3>
            <p className="cp-example-line">
              <RichText text="The second stage has **fewer or different options** because of the first choice. Multiply the actual options available at each stage." />
            </p>
            <ul className="cp-list">
              <li>Choose a president from 6 members, then a vice president from the remaining 5: 6 × 5 = 30.</li>
              <li>Draw two cards without replacement from 5 cards: 5 × 4 = 20 ordered pairs.</li>
              <li>Arrange 3 different books on a shelf: 3 × 2 × 1 = 6 orders.</li>
            </ul>
          </article>
        </div>

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Do not confuse dependent choices with dependent events</p>
            <p className="callout-text">
              <RichText text="In counting, **dependent choices** means the number of options for a later stage changes. In probability, **dependent events** means the probability of the second event changes. Without replacement, both usually happen together: the count drops from 5 to 4, and the probability changes too. Later lessons make the probability idea precise." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block cp-check-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <ShortAnswerCheck
          label="Short check · Counting a meal"
          prompt="A sandwich shop has 4 breads, 3 fillings, and 2 sauces. A sandwich uses one bread, one filling, and one sauce. How many different sandwiches are possible?"
          answer={24}
          placeholder="Enter the number of sandwiches"
          explanation="The choices are independent stages, so multiply: $4 \\times 3 \\times 2 = 24$. A common mistake is to add: $4 + 3 + 2 = 9$."
        />
        <QuickCheck
          label="Quick check · Dependent choices"
          prompt="Five students run for a club office. One is elected president, and a different student is elected vice president. How many president–vice president pairs are possible?"
          options={[
            { text: "$5$", feedback: "This counts only the president. After choosing the president, 4 students remain for vice president." },
            { text: "$10$", feedback: "$10$ is the number of unordered pairs, $C(5,2) = \\dfrac{5 \\times 4}{2} = 10$, with no president or vice president. The offices are different, so order matters: use $5 \\times 4 = 20$." },
            { text: "$20$", correct: true, feedback: "Correct. 5 choices for president, then 4 remaining choices for vice president: $5 \\times 4 = 20$." },
            { text: "$25$", feedback: "This uses 5 choices for each office, but the same student cannot hold both offices. After the first choice, only 4 remain." },
          ]}
          explanation="This is a dependent choice: after the president is chosen, only 4 students remain for vice president. So there are $5 \\times 4 = 20$ ordered pairs. Using $5 \\times 5 = 25$ would allow the same student to be elected twice."
        />
      </div>
    </section>
  );
}
