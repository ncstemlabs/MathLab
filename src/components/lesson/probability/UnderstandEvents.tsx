"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { VennDiagram } from "@/components/graph/ProbabilityCharts";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";
import { VENN_PRESETS, type VennEvent } from "@/lib/probability";

const SURVEY = VENN_PRESETS[0].counts;

/* --------------------------------------------------------------------------
   06 — Complementary Events
   -------------------------------------------------------------------------- */

export function ComplementsSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-complements-title">
      <SectionHeader
        id="cp-complements-title"
        eyebrow="06 — Understand"
        title="Complementary Events"
        lead="The complement of an event is everything in the sample space that is not in the event. Because an event either happens or it does not, their probabilities add to 1."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">The event that does not happen</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Write $A^{\complement}$ (read “A complement” or “not A”) for the event that $A$ does **not** occur. It contains every outcome in the sample space that is outside $A$. Together, $A$ and $A^{\complement}$ cover the whole sample space, and they share no outcomes.`} />
          </p>
          <p>
            <RichText text={String.raw`Since the total probability of the sample space is 1, the two parts must add to 1: $P(A) + P(A^{\complement}) = 1$. Rearranging gives the **complement rule**. Some books write $A'$, $\bar{A}$, or $A^c$ instead of $A^{\complement}$; they mean the same thing.`} />
          </p>
        </div>

        <FormulaBlock label="Complement rule">
          {String.raw`P(A^{\complement}) = 1 - P(A)`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>A</strong> is any event. <strong>Aᶜ</strong> is its complement: the event that A does not
          occur. The rule is valid for every probability model, whether or not the outcomes are equally
          likely.
        </p>

        <div className="cp-complement-visual" role="img" aria-label="A horizontal bar divided into event A and its complement. Together they fill the whole bar, representing probability 1.">
          <div className="cp-complement-bar">
            <div className="cp-complement-a" style={{ width: "35%" }}>A · 0.35</div>
            <div className="cp-complement-not" style={{ width: "65%" }}>Aᶜ · 0.65</div>
          </div>
          <p className="sd-small-note">P(A) + P(Aᶜ) = 0.35 + 0.65 = 1. The bar always has total length 1.</p>
        </div>

        <div className="cp-example-grid">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Die: not a 4</h3>
            <p className="cp-example-line"><RichText text={String.raw`Roll a fair die. $P(4) = \dfrac{1}{6}$.`} /></p>
            <p className="cp-work"><Tex>{"P(\\text{not } 4) = 1 - \\dfrac{1}{6} = \\dfrac{5}{6} \\approx 0.8333"}</Tex></p>
            <p className="sd-small-note">Direct count agrees: 5 faces out of 6 are not 4.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Rain forecast</h3>
            <p className="cp-example-line"><RichText text={String.raw`$P(\text{rain}) = 0.35$.`} /></p>
            <p className="cp-work"><Tex>{"P(\\text{no rain}) = 1 - 0.35 = 0.65"}</Tex></p>
            <p className="sd-small-note">As a percent, 65%. The two outcomes rain and no rain are complements.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Card: not a heart</h3>
            <p className="cp-example-line"><RichText text={String.raw`A standard 52-card deck. $P(\text{heart}) = \dfrac{13}{52} = \dfrac{1}{4}$.`} /></p>
            <p className="cp-work"><Tex>{"P(\\text{not heart}) = 1 - \\dfrac{1}{4} = \\dfrac{3}{4} = 0.75"}</Tex></p>
            <p className="sd-small-note">Direct count: 39 cards are not hearts, and 39/52 = 3/4.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">At least one head in 3 flips</h3>
            <p className="cp-example-line"><RichText text="The complement of “at least one head” is “no heads at all”: TTT." /></p>
            <p className="cp-work"><Tex>{"P(\\text{at least one H}) = 1 - \\dfrac{1}{8} = \\dfrac{7}{8}"}</Tex></p>
            <p className="sd-small-note"><RichText text={String.raw`$P(TTT) = \dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{8}$. Counting directly gives 7 of the 8 outcomes: HHH, HHT, HTH, HTT, THH, THT, TTH.`} /></p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">When complements save work</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="The complement rule is especially useful for phrases such as **“at least one”** and **“not all.”** Counting “at least one” directly often means adding several cases. Counting its complement is usually one case. Read the wording carefully:" />
          </p>
        </div>
        <DataTable
          caption="Events and their complements"
          headers={["Event A", "Complement Aᶜ", "Why"]}
          rows={[
            ["At least one success in 4 trials", "No successes in any trial", "“At least one” fails only when there are zero."],
            ["Roll a number greater than 2", "Roll 1 or 2", "Everything not greater than 2 is at most 2."],
            ["Neither event occurs", "At least one event occurs", "The opposite of neither is at least one."],
            ["Both events occur", "At least one event does not occur", "The opposite of both is not both."],
          ]}
        />
        <p className="sd-small-note">
          Do not confuse “not A” with “the other specific event.” For a die, the complement of “roll a 4”
          is “roll 1, 2, 3, 5, or 6,” which has probability 5/6. “Roll a 5” is one outcome inside the
          complement, with probability 1/6.
        </p>
      </div>

      <div className="part-block cp-check-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Quick check · Complement of an even roll"
          prompt="A fair six-sided die is rolled once. What is the probability of **not** rolling an even number?"
          options={[
            { text: "$\\dfrac{1}{6}$", feedback: "Only one face is odd? Faces 1, 3, and 5 are odd, so there are 3 odd faces." },
            { text: "$\\dfrac{1}{3}$", feedback: "This would be 2 faces out of 6. The even outcomes are 2, 4, 6, so their complement is 1, 3, 5." },
            { text: "$\\dfrac{1}{2}$", correct: true, feedback: "Correct. $P(\\text{even}) = \\dfrac{3}{6} = \\dfrac{1}{2}$, so $P(\\text{not even}) = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$. The odd faces are 1, 3, 5." },
            { text: "$\\dfrac{2}{3}$", feedback: "This is 4 faces out of 6. There are 3 odd faces: 1, 3, and 5." },
          ]}
          explanation="Three of the six faces are even (2, 4, 6), so $P(\\text{even}) = \\dfrac{3}{6} = \\dfrac{1}{2}$. By the complement rule, $P(\\text{not even}) = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$. Directly, the odd faces are 1, 3, and 5, also 3 out of 6."
        />
        <ShortAnswerCheck
          label="Short check · Complement rule"
          prompt="The probability of winning a game is $0.28$. What is the probability of not winning? Write your answer as a decimal."
          answer={0.72}
          placeholder="Enter a decimal"
          explanation="$P(\\text{not win}) = 1 - 0.28 = 0.72$. Winning and not winning are complementary events, so their probabilities add to 1."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   07 — Unions and Intersections
   -------------------------------------------------------------------------- */

export function UnionsIntersectionsSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-unions-title">
      <SectionHeader
        id="cp-unions-title"
        eyebrow="07 — Understand"
        title="Unions and Intersections"
        lead="Two events can overlap. The intersection describes both happening together; the union describes at least one happening. The addition rule combines their probabilities without counting the overlap twice."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Intersection and union</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Let $A$ and $B$ be two events. The **intersection** $A \cap B$ (read “A and B” or “A intersect B”) is the event that **both** $A$ and $B$ occur. The **union** $A \cup B$ (read “A or B” or “A union B”) is the event that **at least one** of $A$ or $B$ occurs.`} />
          </p>
          <p>
            <RichText text={String.raw`In probability, “or” is usually **inclusive**: $A \cup B$ includes the outcomes where only $A$ occurs, only $B$ occurs, and both occur. If you mean one or the other but not both, say **exclusive or** explicitly.`} />
          </p>
        </div>

        <div className="cp-two-col cp-venn-layout">
          <VennDiagram counts={SURVEY} />
          <div className="info-card cp-venn-side">
            <h3 className="panel-title">Class survey · 60 students</h3>
            <p className="cp-example-line"><RichText text="$M$: studies music. $S$: plays a sport." /></p>
            <ul className="cp-list">
              <li><strong>Both:</strong> <RichText text={String.raw`$M \cap S$ has 12 students.`} /></li>
              <li><strong>Music total:</strong> <RichText text={String.raw`12 + 18 = 30 students, so $P(M) = \dfrac{30}{60} = 0.5$.`} /></li>
              <li><strong>Sport total:</strong> <RichText text={String.raw`12 + 8 = 20 students, so $P(S) = \dfrac{20}{60} = \dfrac{1}{3}$.`} /></li>
              <li><strong>Music or sport:</strong> <RichText text={String.raw`$M \cup S$ has 18 + 12 + 8 = 38 students.`} /></li>
            </ul>
            <p className="sd-small-note">
              <RichText text="Adding the circle totals gives 30 + 20 = 50, which is 12 too many: the 12 students in the overlap were counted once in the Music circle and once in the Sport circle. So $30 + 20 - 12 = 38$ students are in the union." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The addition rule</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`More generally, $P(A) + P(B)$ counts every outcome in the overlap twice: once as part of $A$ and once as part of $B$. Those outcomes occur together, so they are the same event. Subtract $P(A \cap B)$ once to fix the double count.`} />
          </p>
        </div>

        <FormulaBlock label="Addition rule (general)">
          {String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>A ∪ B</strong> is the event that at least one of A or B occurs. <strong>A ∩ B</strong> is
          the event that both occur. The rule holds for all events, including overlapping ones.
        </p>

        <div className="info-card cp-formula-notes">
          <h3 className="panel-title">Applying the rule to the survey</h3>
          <div className="cp-math-lines">
            <p><Tex>{"P(M \\cup S) = P(M) + P(S) - P(M \\cap S)"}</Tex></p>
            <p><Tex>{"= \\dfrac{30}{60} + \\dfrac{20}{60} - \\dfrac{12}{60} = \\dfrac{38}{60} = \\dfrac{19}{30} \\approx 0.6333"}</Tex></p>
          </div>
          <p className="sd-small-note">
            <RichText text={String.raw`The overlap fraction is $P(M \cap S) = \dfrac{12}{60} = \dfrac{1}{5} = 0.2$. Without subtracting it, the sum would be $\dfrac{50}{60} = \dfrac{5}{6} \approx 0.8333$, which counts the 12 students in both circles twice and is too large.`} />
          </p>
        </div>

        <div className="cp-example-grid">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Card: heart or king</h3>
            <p className="cp-example-line"><RichText text={String.raw`One heart is also a king: the king of hearts. $P(\text{heart}) = \dfrac{13}{52}$, $P(\text{king}) = \dfrac{4}{52}$, $P(\text{both}) = \dfrac{1}{52}$.`} /></p>
            <p className="cp-work"><Tex>{"P(\\text{heart} \\cup \\text{king}) = \\dfrac{13+4-1}{52} = \\dfrac{16}{52} = \\dfrac{4}{13}"}</Tex></p>
            <p className="sd-small-note">Direct count: 13 hearts plus the 3 kings that are not hearts = 16 cards.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Die: odd or greater than 4</h3>
            <p className="cp-example-line"><RichText text={String.raw`Odd: $\{1,3,5\}$ (3 outcomes). Greater than 4: $\{5,6\}$ (2 outcomes). Both: $\{5\}$ (1 outcome).`} /></p>
            <p className="cp-work"><Tex>{"P = \\dfrac{3}{6} + \\dfrac{2}{6} - \\dfrac{1}{6} = \\dfrac{4}{6} = \\dfrac{2}{3}"}</Tex></p>
            <p className="sd-small-note"><RichText text={String.raw`The union is $\{1,3,5,6\}$: 4 outcomes. The number 5 is in both events.`} /></p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Mutually exclusive events</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Two events are **mutually exclusive** (or **disjoint**) when they cannot occur at the same time. Their intersection is empty, so $P(A \cap B) = 0$. On a Venn diagram, the circles do not overlap.`} />
          </p>
          <p>
            <RichText text={String.raw`When $A$ and $B$ are mutually exclusive, the addition rule simplifies to $P(A \cup B) = P(A) + P(B)$. For example, rolling a 2 and rolling a 5 on one die are mutually exclusive: the die shows only one face.`} />
          </p>
        </div>

        <FormulaBlock label="Addition rule for mutually exclusive events">
          {String.raw`P(A \cup B) = P(A) + P(B) \qquad \text{when } A \cap B = \varnothing`}
        </FormulaBlock>

        <div className="cp-compare-grid">
          <article className="info-card cp-compare-card">
            <span className="pill pill-soft">Overlapping events</span>
            <h3 className="panel-title">Heart or king</h3>
            <p className="cp-example-line"><RichText text={String.raw`The king of hearts is in both events, so $P(A \cap B) = \dfrac{1}{52} \ne 0$.`} /></p>
            <p className="cp-work"><Tex>{"P(A \\cup B) = P(A) + P(B) - \\dfrac{1}{52} = \\dfrac{4}{13}"}</Tex></p>
            <p className="sd-small-note">Subtract the overlap.</p>
          </article>
          <article className="info-card cp-compare-card">
            <span className="pill pill-accent">Mutually exclusive events</span>
            <h3 className="panel-title">Roll a 2 or roll a 5</h3>
            <p className="cp-example-line"><RichText text={String.raw`One roll cannot show both 2 and 5, so $P(A \cap B) = 0$.`} /></p>
            <p className="cp-work"><Tex>{"P(A \\cup B) = \\dfrac{1}{6} + \\dfrac{1}{6} = \\dfrac{1}{3}"}</Tex></p>
            <p className="sd-small-note">No overlap, so no subtraction is needed.</p>
          </article>
        </div>

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Mutually exclusive is not the same as independent</p>
            <p className="callout-text">
              <RichText text="Mutually exclusive means the events **cannot happen together**. Independent means one event **does not change the probability** of the other. If two events with nonzero probability are mutually exclusive, knowing one occurred makes the other impossible, so they are strongly dependent. This lesson compares the two ideas again in Section 09." />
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
          label="Quick check · Mutually exclusive union"
          prompt="Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.35$ and $P(B) = 0.45$. What is $P(A \\cup B)$?"
          options={[
            { text: "$0.1575$", feedback: "This multiplies the probabilities, which is the independent-events rule for an intersection, not the union of mutually exclusive events." },
            { text: "$0.45$", feedback: "This is just $P(B)$. Since the events cannot overlap, the union contains all of $A$ and all of $B$." },
            { text: "$0.80$", correct: true, feedback: "Correct. Mutually exclusive means $P(A \\cap B) = 0$, so $P(A \\cup B) = 0.35 + 0.45 = 0.80$." },
            { text: "$0.90$", feedback: "This would require some extra overlap or wrong subtraction. Just add: $0.35 + 0.45 = 0.80$." },
          ]}
          explanation="Because the events are mutually exclusive, they share no outcomes and $P(A \\cap B) = 0$. The addition rule becomes $P(A \\cup B) = P(A) + P(B) - 0 = 0.35 + 0.45 = 0.80$."
        />
        <ShortAnswerCheck
          label="Short check · Addition rule"
          prompt="One card is drawn from a standard 52-card deck. What is the probability that it is a heart or a king? Write your answer as a decimal rounded to at least three decimal places."
          answer={0.3077}
          tolerance={0.001}
          placeholder="Enter a decimal, e.g. 0.308"
          explanation="There are 13 hearts and 4 kings, but the king of hearts belongs to both events, so subtract 1: $13 + 4 - 1 = 16$ favorable cards. $P(\\text{heart} \\cup \\text{king}) = \\dfrac{16}{52} = \\dfrac{4}{13} \\approx 0.3077$. Forgetting to subtract the overlap gives $\\dfrac{17}{52} \\approx 0.327$, which is too large."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   08 — Conditional Probability
   -------------------------------------------------------------------------- */

export function ConditionalProbabilitySection() {
  const known: VennEvent = "S";
  const target: VennEvent = "M";

  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-conditional-title">
      <SectionHeader
        id="cp-conditional-title"
        eyebrow="08 — Understand"
        title="Conditional Probability"
        lead="Additional information can change how likely an event is. Conditional probability measures the chance of an event after we know that another event has occurred."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">A restricted sample space</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Suppose you roll a fair die and are told the result is greater than 3. The possible results are now only $\{4, 5, 6\}$, not all six faces. The original sample space has been **restricted** to the outcomes where the known event occurred.`} />
          </p>
          <p>
            <RichText text={String.raw`We write $P(A \mid B)$ for “the probability of $A$ **given** $B$.” The vertical bar is read “given.” It means: assume $B$ has occurred, and then find the probability of $A$ inside that smaller sample space. The condition goes on the **right** of the bar.`} />
          </p>
        </div>

        <div className="cp-two-col cp-venn-layout">
          <VennDiagram counts={SURVEY} known={known} target={target} />
          <div className="info-card cp-venn-side">
            <h3 className="panel-title">Survey example: music given sport</h3>
            <p className="cp-example-line">
              <RichText text="We know the student plays a sport ($S$). What is the probability the student studies music ($M$)?" />
            </p>
            <ul className="cp-list">
              <li>The condition restricts us to the 20 students in the Sport circle.</li>
              <li>Of those 20, the 12 students in the overlap study music.</li>
              <li><RichText text={String.raw`So the restricted probability is $\dfrac{12}{20} = \dfrac{3}{5} = 0.6$.`} /></li>
            </ul>
            <p className="cp-work"><Tex>{"P(M \\mid S) = \\dfrac{12}{20} = 0.6"}</Tex></p>
            <p className="sd-small-note">
              <RichText text={String.raw`Without the condition, $P(M) = \dfrac{30}{60} = 0.5$. Knowing the student plays a sport changes the probability from 0.5 to 0.6 in this dataset.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The conditional probability formula</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`To condition on $B$, divide both the overlap and the known event by the total, so the new sample space has total probability 1. In symbols, the favorable part is $P(A \cap B)$ and the new whole is $P(B)$:`} />
          </p>
        </div>

        <FormulaBlock label="Conditional probability">
          {String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}, \qquad P(B) > 0`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>P(A | B)</strong> is the probability that A occurs given that B has occurred.
          <strong> A ∩ B</strong> is the event that both occur. <strong>P(B)</strong> must be greater
          than zero because it is the denominator: we cannot condition on an event that never occurs.
        </p>

        <div className="info-card cp-formula-notes">
          <h3 className="panel-title">Same calculation, two equivalent forms</h3>
          <div className="cp-math-lines">
            <p><Tex>{"P(M \\mid S) = \\dfrac{P(M \\cap S)}{P(S)} = \\dfrac{12/60}{20/60} = \\dfrac{12}{20} = \\dfrac{3}{5}"}</Tex></p>
          </div>
          <p className="sd-small-note">
            <RichText text="Both the numerator and the denominator are probabilities from the original sample space of 60 students. The fractions $12/60$ and $20/60$ simplify to $12/20$ because the total 60 cancels. The denominator is " /><strong>not</strong><RichText text=" 60 and " /><strong>not</strong><RichText text=" 30; it is the 20 students in the known event." />
          </p>
        </div>

        <div className="cp-example-grid">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Die: even given greater than 3</h3>
            <p className="cp-example-line"><RichText text={String.raw`Let $A$: even, $B$: roll greater than 3. Given $B$, the sample space is $\{4,5,6\}$.`} /></p>
            <p className="cp-work"><Tex>{"P(A \\mid B) = \\dfrac{2}{3}"}</Tex></p>
            <p className="sd-small-note"><RichText text={String.raw`The even numbers inside $\{4,5,6\}$ are 4 and 6: 2 of 3. Without the condition, $P(A) = 1/2$; the probability changed.`} /></p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Cards: heart given red</h3>
            <p className="cp-example-line"><RichText text="A standard deck has 26 red cards, and 13 of them are hearts." /></p>
            <p className="cp-work"><Tex>{"P(\\text{heart} \\mid \\text{red}) = \\dfrac{13}{26} = \\dfrac{1}{2}"}</Tex></p>
            <p className="sd-small-note"><RichText text={String.raw`Using the formula: $P(\text{heart} \cap \text{red}) = \dfrac{13}{52}$ and $P(\text{red}) = \dfrac{26}{52}$, so the ratio is $\dfrac{13}{26} = \dfrac{1}{2}$. Without conditioning, $P(\text{heart}) = \dfrac{1}{4}$.`} /></p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">When the condition has probability zero</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`The formula requires $P(B) > 0$. If event $B$ has probability zero, then $P(A \mid B)$ is **undefined**, not 0 and not 1. The formula would divide by zero, and there are no outcomes to restrict to.`} />
          </p>
          <p>
            <RichText text={String.raw`For example, in a group where nobody plays a sport, the condition “the student plays a sport” describes 0 of the students. The probability $P(\text{studies music} \mid \text{plays a sport})$ has no meaning for that group. In the Probability Lab you can load a zero-sport dataset and see the explorer report this case explicitly.`} />
          </p>
        </div>
        <div className="callout callout-warn sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Check the denominator first</p>
            <p className="callout-text">
              <RichText text={String.raw`Before computing a conditional probability, check $P(B) > 0$. If $P(B) = 0$, write “undefined” and explain why. Also keep the event order straight: $P(A \mid B)$ and $P(B \mid A)$ are usually different numbers. In the survey, $P(M \mid S) = 0.6$, while $P(S \mid M) = \dfrac{12}{30} = 0.4$.`} />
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
          label="Quick check · Restricted sample space"
          prompt="A fair die is rolled and you are told the result is **greater than 3**. What is the probability that the result is even?"
          options={[
            { text: "$\\dfrac{1}{2}$", feedback: "This is the probability of even without any information. Knowing the roll is greater than 3 restricts the outcomes to 4, 5, and 6." },
            { text: "$\\dfrac{2}{3}$", correct: true, feedback: "Correct. The restricted outcomes are 4, 5, 6. Two of them (4 and 6) are even, so the probability is $\\dfrac{2}{3}$." },
            { text: "$\\dfrac{1}{3}$", feedback: "This counts 1 even outcome out of 3. Both 4 and 6 are even among the three outcomes 4, 5, 6." },
            { text: "$\\dfrac{3}{4}$", feedback: "This uses 4 outcomes instead of 3. The outcomes greater than 3 are 4, 5, and 6." },
          ]}
          explanation="Given that the roll is greater than 3, the sample space shrinks to $\\{4,5,6\\}$, which has 3 equally likely outcomes. The even outcomes in this restricted space are 4 and 6, so $P(\\text{even} \\mid >3) = \\dfrac{2}{3}$. Using the formula: $P(\\text{even} \\cap >3) = P(\\{4,6\\}) = \\dfrac{2}{6}$ and $P(>3) = \\dfrac{3}{6}$, so the ratio is $\\dfrac{2}{3}$."
        />
        <ShortAnswerCheck
          label="Short check · Survey conditional probability"
          prompt="In a survey of 50 students, 30 like tea, 20 like coffee, and 10 like both. Given that a student likes coffee, what is the probability that the student likes tea? Write your answer as a decimal."
          answer={0.5}
          placeholder="Enter a decimal"
          explanation="Condition on liking coffee: the restricted sample space is the 20 coffee likers. Of those, 10 also like tea. So $P(\\text{tea} \\mid \\text{coffee}) = \\dfrac{10}{20} = 0.5$. Using all 50 students would give $\\dfrac{10}{50} = 0.2$, which is $P(\\text{both})$, not the conditional probability."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   09 — Independent and Dependent Events
   -------------------------------------------------------------------------- */

export function IndependenceSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-independence-title">
      <SectionHeader
        id="cp-independence-title"
        eyebrow="09 — Understand"
        title="Independent and Dependent Events"
        lead="Two events are independent when one event does not change the probability of the other. They are dependent when the first event changes the probability of the second."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Independent events</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Two events $A$ and $B$ are **independent** when knowing that one occurred does not change the probability of the other. In symbols, $P(A \mid B) = P(A)$ and $P(B \mid A) = P(B)$ (when the conditioning events have positive probability). Rearranging the conditional formula gives the multiplication rule for independent events.`} />
          </p>
        </div>
        <FormulaBlock label="Multiplication rule for independent events">
          {String.raw`P(A \cap B) = P(A) \times P(B)`}
        </FormulaBlock>

        <div className="cp-example-grid">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Two fair coin flips</h3>
            <p className="cp-example-line"><RichText text={String.raw`Both heads: $P(H_1) = \dfrac{1}{2}$, $P(H_2) = \dfrac{1}{2}$.`} /></p>
            <p className="cp-work"><Tex>{"P(H_1 \\cap H_2) = \\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}"}</Tex></p>
            <p className="sd-small-note"><RichText text={String.raw`The coin has no memory. A head on the first flip does not change the next flip's 0.5 probability. The same applies to separate fair die rolls: $P(6 \text{ and } 6) = \dfrac{1}{6} \times \dfrac{1}{6} = \dfrac{1}{36}$.`} /></p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Drawing with replacement</h3>
            <p className="cp-example-line"><RichText text="A bag has 5 red and 3 blue marbles. Draw a marble, record its color, replace it, and draw again. Both red:" /></p>
            <p className="cp-work"><Tex>{"P(R_1 \\cap R_2) = \\dfrac{5}{8} \\times \\dfrac{5}{8} = \\dfrac{25}{64} \\approx 0.3906"}</Tex></p>
            <p className="sd-small-note">Replacing the first marble restores the bag to 8 marbles, including 5 red. The second draw is independent of the first.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Independent events can overlap</h3>
            <p className="cp-example-line"><RichText text="Suppose $P(A) = 0.6$ and $P(B) = 0.5$, independent." /></p>
            <p className="cp-work"><Tex>{"P(A \\cap B) = 0.6 \\times 0.5 = 0.30"}</Tex></p>
            <p className="sd-small-note">Both events can happen together: the intersection probability is 0.30, not 0. Independence is a statement about multiplication, not about being unable to occur together.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Testing independence from a formula</h3>
            <p className="cp-example-line"><RichText text={String.raw`If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \cap B) = 0.2$, are $A$ and $B$ independent?`} /></p>
            <p className="cp-work"><Tex>{"P(A) \\times P(B) = 0.4 \\times 0.5 = 0.20 = P(A \\cap B)"}</Tex></p>
            <p className="sd-small-note">Yes. Always compare the actual intersection probability with the product; do not assume independence just because events look unrelated.</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Dependent events</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Events are **dependent** when the occurrence of one changes the probability of the other. The general multiplication rule uses the conditional probability $P(B \mid A)$ for the second event, because after $A$ occurs the sample space may have changed.`} />
          </p>
        </div>
        <FormulaBlock label="General multiplication rule (dependent or independent events)">
          {String.raw`P(A \cap B) = P(A) \times P(B \mid A), \qquad P(A) > 0`}
        </FormulaBlock>
        <p className="sd-small-note">
          <RichText text={String.raw`This rule is always true when $P(A) > 0$; it is just the conditional probability formula rearranged. When $A$ and $B$ are independent, $P(B \mid A) = P(B)$, and it becomes the independent rule. By symmetry you can also write $P(A \cap B) = P(B) \times P(A \mid B)$.`} />
        </p>

        <div className="info-card cp-formula-notes">
          <h3 className="panel-title">Drawing without replacement</h3>
          <p className="cp-example-line">
            <RichText text="A bag has 5 red and 3 blue marbles. Draw two marbles **without replacement**. Find the probability that both are red." />
          </p>
          <ol className="cp-steps-inline">
            <li><strong>First draw:</strong> <RichText text={String.raw`5 red out of 8 marbles, so $P(R_1) = \dfrac{5}{8}$.`} /></li>
            <li><strong>Second draw:</strong> <RichText text={String.raw`the first red marble is gone. There are now 7 marbles left and 4 are red, so $P(R_2 \mid R_1) = \dfrac{4}{7}$.`} /></li>
            <li><strong>Multiply:</strong> <RichText text={String.raw`$P(R_1 \cap R_2) = \dfrac{5}{8} \times \dfrac{4}{7} = \dfrac{20}{56} = \dfrac{5}{14} \approx 0.3571$.`} /></li>
          </ol>
          <p className="sd-small-note">
            <RichText text={String.raw`The second probability changed from $\dfrac{5}{8} = 0.625$ to $\dfrac{4}{7} \approx 0.571$ because the first marble was not replaced. That change is what makes the draws dependent. Using $\dfrac{5}{8} \times \dfrac{5}{8}$ would wrongly assume independence and give $\dfrac{25}{64} \approx 0.3906$.`} />
          </p>
        </div>

        <DataTable
          caption="With replacement compared with without replacement for two red marbles from 5 red and 3 blue"
          headers={["Method", "First draw P(red)", "Second draw P(red | first red)", "P(both red)", "Dependence"]}
          rows={[
            ["With replacement", "5/8", "5/8", "25/64 ≈ 0.3906", "Independent"],
            ["Without replacement", "5/8", "4/7", "5/14 ≈ 0.3571", "Dependent"],
          ]}
        />

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Real-world caution</p>
            <p className="callout-text">
              <RichText text="Independence is often a reasonable **model assumption** for separate coin flips or dice rolls, but it is not automatic in the real world. Sampling without replacement from a finite group is dependent. When the population is very large compared with the sample, the change in probability is small and is sometimes treated as approximately independent, but the draws are not exactly independent. Always state whether replacement occurs." />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Independent is not the same as mutually exclusive</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="These two ideas answer different questions. **Mutually exclusive** asks: can the events happen together? **Independent** asks: does one event change the probability of the other? The table and callout below separate them." />
          </p>
        </div>

        <div className="cp-compare-grid">
          <article className="info-card cp-compare-card">
            <span className="pill pill-soft">Mutually exclusive</span>
            <h3 className="panel-title">Cannot happen together</h3>
            <p className="cp-example-line"><RichText text={String.raw`$A \cap B = \varnothing$, so $P(A \cap B) = 0$.`} /></p>
            <p className="cp-formula-small"><Tex>{"P(A \\mid B) = 0 \\quad (\\text{when } P(B) > 0)"}</Tex></p>
            <p className="sd-small-note"><RichText text="If $B$ occurs, $A$ is impossible. With nonzero probabilities, knowing $B$ occurred changes $P(A)$ to 0, so the events are dependent. Example: rolling a 2 and rolling a 5 on one die." /></p>
          </article>
          <article className="info-card cp-compare-card">
            <span className="pill pill-accent">Independent</span>
            <h3 className="panel-title">One does not change the other</h3>
            <p className="cp-example-line"><RichText text={String.raw`$P(A \cap B) = P(A) \times P(B)$, which is positive when both probabilities are positive.`} /></p>
            <p className="cp-formula-small"><Tex>{"P(A \\mid B) = P(A)"}</Tex></p>
            <p className="sd-small-note"><RichText text="The events can happen together, and knowing $B$ occurred leaves $P(A)$ unchanged. Example: heads on two separate coin flips." /></p>
          </article>
        </div>

        <div className="callout callout-warn sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Key fact</p>
            <p className="callout-text">
              <RichText text={String.raw`Suppose $A$ and $B$ both have **nonzero probability**. If $A$ and $B$ are mutually exclusive, then $P(A \cap B) = 0$, while independence would require $P(A \cap B) = P(A)P(B) > 0$. So two nonzero-probability events cannot be both mutually exclusive and independent. If one event has probability 0 (or 1), the edge case can look different; check the formulas rather than relying on a slogan.`} />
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
          label="Quick check · Depends or not?"
          prompt="A card is drawn from a standard 52-card deck and it is a heart. It is not replaced. A second card is drawn from the remaining 51 cards. What is the probability that the second card is also a heart?"
          options={[
            { text: "$\\dfrac{1}{4}$", feedback: "This would be correct if the first card were replaced. After removing a heart, only 12 hearts remain among 51 cards, so the probability changes." },
            { text: "$\\dfrac{12}{51}$", correct: true, feedback: "Correct. The first heart is gone and not replaced: 12 hearts remain out of 51 cards. This simplifies to $\\dfrac{4}{17}$." },
            { text: "$\\dfrac{13}{51}$", feedback: "This keeps all 13 hearts, but one heart was already removed as the first card. Only 12 hearts remain." },
            { text: "$\\dfrac{1}{2}$", feedback: "There are far fewer than 26 hearts after the first draw. Use 12 remaining hearts out of 51 remaining cards." },
          ]}
          explanation="Without replacement, the first draw changes the deck. After drawing a heart, 12 hearts remain among 51 cards, so $P(H_2 \\mid H_1) = \\dfrac{12}{51} = \\dfrac{4}{17} \\approx 0.2353$. With replacement it would stay $\\dfrac{13}{52} = \\dfrac{1}{4}$."
        />
        <ShortAnswerCheck
          label="Short check · Independent events"
          prompt="Events $A$ and $B$ are independent, with $P(A) = 0.4$ and $P(B) = 0.5$. What is $P(A \\cap B)$? Write your answer as a decimal."
          answer={0.2}
          placeholder="Enter a decimal"
          explanation="For independent events, multiply: $P(A \\cap B) = P(A) \\times P(B) = 0.4 \\times 0.5 = 0.2$. Adding ($0.4 + 0.5 = 0.9$) would be the wrong rule for an intersection."
        />
      </div>
    </section>
  );
}
