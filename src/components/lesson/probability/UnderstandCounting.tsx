"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck } from "@/components/lesson/stats/ui";

/* --------------------------------------------------------------------------
   03 — Factorials
   -------------------------------------------------------------------------- */

const FACTORIAL_ROWS: (string | number)[][] = [
  ["0", "1"],
  ["1", "1"],
  ["2", "2 × 1 = 2"],
  ["3", "3 × 2 × 1 = 6"],
  ["4", "4 × 3 × 2 × 1 = 24"],
  ["5", "5 × 4 × 3 × 2 × 1 = 120"],
  ["6", "6 × 5 × 4 × 3 × 2 × 1 = 720"],
  ["7", "7 × 6 × 5 × 4 × 3 × 2 × 1 = 5,040"],
  ["10", "3,628,800"],
];

export function FactorialsSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-factorials-title">
      <SectionHeader
        id="cp-factorials-title"
        eyebrow="03 — Understand"
        title="Factorials"
        lead="A factorial is a compact way to write the product of counting down whole numbers. Factorials appear whenever we count the different orders of a group of objects."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Factorial notation</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="For a non-negative whole number $n$, **n factorial**, written $n!$, is the product of every whole number from $n$ down to 1. The exclamation mark is the factorial symbol, not punctuation." />
          </p>
        </div>
        <FormulaBlock label="Factorial">
          {String.raw`n! = n \times (n-1) \times (n-2) \times \cdots \times 2 \times 1`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>n</strong> is a non-negative whole number: 0, 1, 2, 3, and so on. Factorials are not
          defined for negative numbers or fractions.
        </p>

        <div className="prose">
          <p>
            <RichText text={String.raw`For example, $5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$. And $4! = 4 \times 3 \times 2 \times 1 = 24$. A common mistake is to multiply only $5 \times 4$, or to think $5!$ means $5 \times 1$. The product includes every whole number down to 1.`} />
          </p>
        </div>

        <DataTable
          caption="Factorial values from 0! to 7!, plus 10!"
          headers={["n", "n! expanded and evaluated"]}
          rows={FACTORIAL_ROWS}
        />
        <p className="sd-small-note">
          Factorials grow very quickly: 10! is already 3,628,800, and 20! is about 2.43 × 10¹⁸. The small
          values come up often, so recognizing 4! = 24, 5! = 120, and 6! = 720 is useful.
        </p>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Factorials count arrangements</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Suppose 4 different runners finish a race. How many different orders of finish are possible for the 4 runners? The first-place runner can be any of 4 people. Once first place is taken, second place has 3 choices, third place has 2, and fourth place has 1. By the Fundamental Counting Principle, the number of orders is $4 \times 3 \times 2 \times 1 = 4! = 24$.`} />
          </p>
          <p>
            <RichText text="The same reasoning works for any $n$ distinct objects placed in a row: $n$ choices for the first position, $n-1$ for the second, and so on down to 1 for the last. So $n!$ is exactly the number of ways to arrange $n$ distinct objects in order." />
          </p>
        </div>

        <div className="cp-example-grid cp-example-grid-3">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Books on a shelf</h3>
            <p className="cp-example-line"><RichText text="Arrange 5 different books in a row." /></p>
            <p className="cp-work"><Tex>{"5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120"}</Tex></p>
            <p className="sd-small-note">Five choices for the first position, then four, and so on.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Passwords with 4 letters</h3>
            <p className="cp-example-line"><RichText text="Arrange 4 different letters such as A, B, C, D." /></p>
            <p className="cp-work"><Tex>{"4! = 4 \\times 3 \\times 2 \\times 1 = 24"}</Tex></p>
            <p className="sd-small-note">Each different order is a different string: ABCD and DCBA are distinct.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Simplifying a ratio</h3>
            <p className="cp-example-line"><RichText text={String.raw`Simplify $\dfrac{6!}{4!}$ without computing large numbers.`} /></p>
            <p className="cp-work"><Tex>{"\\dfrac{6!}{4!} = \\dfrac{6 \\times 5 \\times 4!}{4!} = 6 \\times 5 = 30"}</Tex></p>
            <p className="sd-small-note">Cancel the shared factor 4!. This cancellation is the key step in the permutation formula.</p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Why is 0! = 1?</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="There is exactly one way to arrange zero objects: make no choices and leave the empty arrangement. That is one arrangement, so $0! = 1$. It is not 0, because 0 would mean there are no ways to arrange nothing, which is false." />
          </p>
          <p>
            <RichText text={String.raw`The value also keeps the pattern $n! = n \times (n-1)!$ consistent. With $n = 1$, the pattern gives $1! = 1 \times 0!$. Since $1! = 1$, we need $0! = 1$. The same convention makes the permutation and combination formulas work in their edge cases, such as $P(n,0) = 1$ and $C(n,0) = 1$.`} />
          </p>
        </div>

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Two consistency checks for 0! = 1</p>
            <p className="callout-text">
              <RichText text={String.raw`First, the empty arrangement: there is one way to arrange nothing. Second, the recurrence: $1! = 1 \times 0!$ must equal 1, so $0! = 1$. If we set $0! = 0$, then $P(n,n) = \dfrac{n!}{0!}$ would be undefined and $C(n,0)$ would not equal 1.`} />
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
          label="Quick check · Meaning of 0!"
          prompt="Which statement best explains why $0! = 1$?"
          options={[
            { text: "Because 0 squared is 0.", feedback: "A factorial is a product, not a power. $0! = 1$, while $0^2 = 0$." },
            { text: "Because there is exactly one way to arrange zero objects: the empty arrangement.", correct: true, feedback: "Correct. The empty arrangement is one arrangement. This also makes $n! = n \\times (n-1)!$ work for $n = 1$." },
            { text: "Because every factorial starts at 0, and 0 is the first factor.", feedback: "Factorials multiply down to 1, not down to 0. Including 0 as a factor would make every factorial 0." },
            { text: "Because $0!$ is undefined, so we choose 1 by convention only.", feedback: "$0!$ is defined to be 1. The definition matches both the empty arrangement and the recurrence $n! = n \\times (n-1)!$." },
          ]}
          explanation="With zero objects there is one arrangement: do nothing. So $0! = 1$. Also, the rule $n! = n \\times (n-1)!$ with $n = 1$ requires $1! = 1 \\times 0!$, so $0!$ must equal 1."
        />
        <ShortAnswerCheck
          label="Short check · Factorial value"
          prompt="What is the value of $7!$?"
          answer={5040}
          placeholder="Enter the value"
          explanation="$7! = 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 5{,}040$. If you got 42, you multiplied only 7 × 6; if you got 720, you computed 6! instead."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   04 — Permutations
   -------------------------------------------------------------------------- */

export function PermutationsSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-permutations-title">
      <SectionHeader
        id="cp-permutations-title"
        eyebrow="04 — Understand"
        title="Permutations"
        lead="A permutation is an arrangement where order matters. The same objects in a different order count as a different result."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Order matters</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="If 8 runners race, the ordered podium (gold, silver, bronze) is not the same as (silver, gold, bronze). The set of medalists is the same, but the **roles** are different. A permutation counts each distinct order separately." />
          </p>
        </div>

        <div className="cp-example-grid cp-example-grid-3">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Medals from 8 runners</h3>
            <p className="cp-example-line"><RichText text="Choose gold, silver, and bronze from 8 runners." /></p>
            <p className="cp-work"><Tex>{"8 \\times 7 \\times 6 = 336"}</Tex></p>
            <p className="sd-small-note"><RichText text="8 choices for gold, then 7 for silver, then 6 for bronze. This is $P(8,3)$." /></p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Ranking 5 finalists</h3>
            <p className="cp-example-line"><RichText text="Put all 5 finalists in order from first to fifth." /></p>
            <p className="cp-work"><Tex>{"5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120"}</Tex></p>
            <p className="sd-small-note"><RichText text="There are 5 positions, so this is $P(5,5) = 5! = 120$." /></p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Club officers</h3>
            <p className="cp-example-line"><RichText text="From 6 students, elect a president, then a secretary." /></p>
            <p className="cp-work"><Tex>{"6 \\times 5 = 30"}</Tex></p>
            <p className="sd-small-note"><RichText text="The two offices are different, so order matters. This is $P(6,2)$." /></p>
          </article>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The permutation formula</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Suppose we have $n$ different objects and want to arrange $r$ of them in order. Use the Fundamental Counting Principle: $n$ choices for the first position, $n-1$ for the second, and continue until $r$ positions are filled. The last position has $n-r+1$ choices." />
          </p>
        </div>
        <FormulaBlock label="Permutation of n objects chosen r at a time">
          {String.raw`P(n,r) = \dfrac{n!}{(n-r)!} = n \times (n-1) \times \cdots \times (n-r+1)`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>n</strong> is the total number of available objects. <strong>r</strong> is the number of
          objects being arranged, also called the number selected or placed. The product has exactly
          <strong> r factors</strong>. <RichText text="Other books write this as $_nP_r$ or $nPr$; this lesson uses $P(n,r)$." />
        </p>

        <div className="info-card cp-formula-notes">
          <h3 className="panel-title">Why the factorial fraction works</h3>
          <div className="cp-math-lines">
            <p>
              <Tex>{"P(n,r) = n \\times (n-1) \\times \\cdots \\times (n-r+1)"}</Tex>
            </p>
            <p>
              <Tex>{"= \\dfrac{n \\times (n-1) \\times \\cdots \\times 1}{(n-r) \\times \\cdots \\times 1} = \\dfrac{n!}{(n-r)!}"}</Tex>
            </p>
          </div>
          <p className="sd-small-note">
            <RichText text="Multiplying the top and bottom by $(n-r)!$ turns the ordered product into a ratio of factorials. The factors from $(n-r)$ down to 1 cancel, leaving exactly the $r$ factors we wanted." />
          </p>
        </div>

        <div className="prose">
          <p>
            <RichText text={String.raw`For the 8-runner medal example, $n = 8$ and $r = 3$. So $P(8,3) = \dfrac{8!}{5!} = \dfrac{8 \times 7 \times 6 \times 5!}{5!} = 8 \times 7 \times 6 = 336$. A common mistake is to divide by $r!$, which would give 56: that is the number of medal **sets** where order does not matter, not the number of ordered podiums.`} />
          </p>
        </div>

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Edge cases and conditions</p>
            <p className="callout-text">
              <RichText text={String.raw`Both $n$ and $r$ must be whole numbers with $0 \le r \le n$. If $r = 0$, there is one empty arrangement: $P(n,0) = \dfrac{n!}{n!} = 1$. If $r = n$, every object is used: $P(n,n) = \dfrac{n!}{0!} = n!$. If $r > n$, the expression $(n-r)!$ is not a factorial of a non-negative whole number, so the permutation is undefined. You cannot arrange more objects than you have.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block cp-check-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Quick check · Ordered selection"
          prompt="From 6 different books, how many ways can you choose 2 and place them in order on a shelf, first then second?"
          options={[
            { text: "$6$", feedback: "This counts choosing just the first book. The second position still has 5 choices." },
            { text: "$12$", feedback: "This uses $6 \\times 2$. After choosing the first book, 5 books remain, so the product is $6 \\times 5$." },
            { text: "$30$", correct: true, feedback: "Correct. 6 choices for the first position and 5 remaining choices for the second: $6 \\times 5 = 30 = P(6,2)$." },
            { text: "$15$", feedback: "15 is $C(6,2)$, which ignores order. The shelf positions are distinct (first vs second), so order matters." },
          ]}
          explanation="This is an ordered arrangement of 2 objects from 6, so $P(6,2) = \\dfrac{6!}{(6-2)!} = \\dfrac{6!}{4!} = 6 \\times 5 = 30$. Dividing by $2!$ would wrongly treat the two shelf positions as interchangeable."
        />
        <ShortAnswerCheck
          label="Short check · Evaluate P(n,r)"
          prompt="What is the value of $P(7,2)$?"
          answer={42}
          placeholder="Enter the value"
          explanation="$P(7,2) = 7 \\times 6 = 42$. The product has $r = 2$ factors starting at $n = 7$. Alternatively, $\\dfrac{7!}{5!} = 7 \\times 6 = 42$."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   05 — Combinations
   -------------------------------------------------------------------------- */

export function CombinationsSection() {
  return (
    <section className="lesson-section sd-section cp-section" aria-labelledby="cp-combinations-title">
      <SectionHeader
        id="cp-combinations-title"
        eyebrow="05 — Understand"
        title="Combinations"
        lead="A combination is a selection where order does not matter. Choosing the same group in a different order is not a new result."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Why combinations differ from permutations</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Imagine selecting 2 students from 5 to join a committee. The group $\{A, B\}$ is the same committee as $\{B, A\}$: swapping the order does not change who is on the committee. A permutation counts both orders separately; a combination counts the group once.`} />
          </p>
          <p>
            <RichText text="For the same 5 students, choose a president and a vice president instead. Now $A$ as president with $B$ as vice president is different from $B$ as president with $A$ as vice president. The roles make the order matter, so that is a permutation." />
          </p>
        </div>

        <div className="cp-compare-grid">
          <article className="info-card cp-compare-card">
            <span className="pill pill-soft">Permutation · order matters</span>
            <h3 className="panel-title">President and vice president from 5 students</h3>
            <p className="cp-example-line"><RichText text={String.raw`Count ordered pairs $(\text{president}, \text{vice president})$.`} /></p>
            <p className="cp-work"><Tex>{"P(5,2) = 5 \\times 4 = 20"}</Tex></p>
            <p className="sd-small-note"><RichText text="AB and BA are different because the roles differ. There are 20 ordered pairs." /></p>
          </article>
          <article className="info-card cp-compare-card">
            <span className="pill pill-accent">Combination · order does not matter</span>
            <h3 className="panel-title">Two equal committee members from 5 students</h3>
            <p className="cp-example-line"><RichText text="Count unordered groups of 2." /></p>
            <p className="cp-work"><Tex>{"C(5,2) = \\dfrac{20}{2!} = 10"}</Tex></p>
            <p className="sd-small-note"><RichText text="Each group of 2 was counted twice in P(5,2), once as AB and once as BA. Dividing by 2 gives 10." /></p>
          </article>
        </div>

        <div className="info-card cp-pairs-card">
          <h3 className="panel-title">The 10 pairs from 5 students</h3>
          <p className="sd-small-note">
            <RichText text="Students $A, B, C, D, E$. Each pair appears once. Swapping the letters does not create a new pair." />
          </p>
          <div className="cp-pair-grid" aria-label="Ten unordered pairs from five students">
            {["AB", "AC", "AD", "AE", "BC", "BD", "BE", "CD", "CE", "DE"].map((pair) => (
              <span key={pair} className="cp-pair-chip">{pair}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">The combination formula</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Every unordered group of $r$ objects can be arranged in $r!$ different orders. So the permutation count $P(n,r)$ counts each group $r!$ times. Divide by $r!$ to remove those repeated arrangements:" />
          </p>
        </div>
        <FormulaBlock label="Combination of n objects chosen r at a time">
          {String.raw`C(n,r) = \dfrac{P(n,r)}{r!} = \dfrac{n!}{r!\,(n-r)!}`}
        </FormulaBlock>
        <p className="sd-small-note">
          <strong>n</strong> is the total number of objects. <strong>r</strong> is the number selected. <RichText text={String.raw`The order of the $r$ selected objects is ignored. Some books write this as $\binom{n}{r}$ or $nCr$; this lesson uses $C(n,r)$. Both $n$ and $r$ must be whole numbers with $0 \le r \le n$.`} />
        </p>

        <div className="cp-example-grid">
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Committee of 3 from 10</h3>
            <p className="cp-example-line"><RichText text="All three members have equal roles." /></p>
            <p className="cp-work"><Tex>{"C(10,3) = \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120"}</Tex></p>
            <p className="sd-small-note"><RichText text="Start with $P(10,3) = 720$ and divide by $3! = 6$ orderings per group." /></p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Pizza toppings</h3>
            <p className="cp-example-line"><RichText text="Choose 3 different toppings from 8." /></p>
            <p className="cp-work"><Tex>{"C(8,3) = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56"}</Tex></p>
            <p className="sd-small-note">Pepperoni, mushroom, olive is the same pizza topping set as olive, pepperoni, mushroom.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">A hand of 5 cards</h3>
            <p className="cp-example-line"><RichText text="Choose 5 cards from a standard 52-card deck, ignoring the order dealt." /></p>
            <p className="cp-work"><Tex>{"C(52,5) = 2{,}598{,}960"}</Tex></p>
            <p className="sd-small-note">A hand is a set of cards; receiving the same five cards in a different order is the same hand.</p>
          </article>
          <article className="info-card cp-example-card">
            <h3 className="panel-title">Using symmetry</h3>
            <p className="cp-example-line"><RichText text="Choose 3 from 10, or leave out 7 from 10." /></p>
            <p className="cp-work"><Tex>{"C(10,3) = C(10,7) = 120"}</Tex></p>
            <p className="sd-small-note"><RichText text="Selecting $r$ objects is the same as choosing which $n-r$ objects to leave out, so $C(n,r) = C(n,n-r)$. This can shorten the arithmetic." /></p>
          </article>
        </div>

        <div className="callout sd-callout cp-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">Edge cases and conditions</p>
            <p className="callout-text">
              <RichText text={String.raw`Choose none: $C(n,0) = \dfrac{n!}{0!\,n!} = 1$, the empty selection. Choose all: $C(n,n) = \dfrac{n!}{n!\,0!} = 1$, the whole set. If $r > n$, the combination is undefined: you cannot select more objects than exist. These formulas rely on $0! = 1$.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">How to recognize permutations and combinations</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Ask one test question: **If I swap two selected objects, does the situation change?** If yes, order matters and you need a permutation. If no, order does not matter and you need a combination. Do not rely only on words such as “choose”: a problem can say “choose a president and a vice president,” but the two roles make order matter." />
          </p>
        </div>

        <DataTable
          caption="Side-by-side examples for deciding between permutations and combinations"
          headers={["Situation", "Swap two selected items…", "Type", "Count"]}
          rows={[
            ["Gold, silver, bronze from 8 runners", "Gold and silver swap changes the podium", "Permutation P(8,3)", "336"],
            ["3-person committee from 8 people", "No change: the committee is the same group", "Combination C(8,3)", "56"],
            ["4-digit code from 10 distinct digits", "1234 and 2143 are different codes", "Permutation P(10,4)", "5,040"],
            ["4 toppings from 9 available", "No change: same set of toppings", "Combination C(9,4)", "126"],
            ["5-card hand from 52 cards", "No change: same set of cards", "Combination C(52,5)", "2,598,960"],
            ["5 labeled starting positions from 12 players", "Swapping two players changes their positions", "Permutation P(12,5)", "95,040"],
          ]}
        />
        <p className="sd-small-note">
          For the 4-digit code, digits must be distinct; if digits may repeat, the FCP gives
          10 × 10 × 10 × 10 = 10,000 instead. Always check whether repetition is allowed.
        </p>
      </div>

      <div className="part-block cp-check-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>
        <QuickCheck
          label="Quick check 1 · Recognizing a combination"
          prompt="A teacher selects 3 students from a class of 10 to attend a conference. The three students have the same role. Which calculation gives the number of possible groups?"
          options={[
            { text: "$P(10,3) = 720$", feedback: "This counts ordered lineups. The conference group has no order: choosing A, B, C is the same group as C, B, A." },
            { text: "$C(10,3) = 120$", correct: true, feedback: "Correct. Order does not matter, so divide $P(10,3) = 720$ by $3! = 6$: $C(10,3) = 120$." },
            { text: "$10 \\times 3 = 30$", feedback: "Multiplying the class size by the group size does not count groups. Use the combination formula $\\dfrac{10!}{3!\\,7!} = 120$." },
            { text: "$10^3 = 1{,}000$", feedback: "This allows the same student to be selected more than once. The 3 students must be distinct." },
          ]}
          explanation="Order does not matter because the three students have equal roles. There are $P(10,3) = 720$ ordered selections, and each group of 3 is counted $3! = 6$ times. So the number of groups is $720 \\div 6 = 120$."
        />
        <ShortAnswerCheck
          label="Short check · Evaluate C(n,r)"
          prompt="What is the value of $C(7,3)$?"
          answer={35}
          placeholder="Enter the value"
          explanation="$C(7,3) = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = \\dfrac{210}{6} = 35$. A common mistake is to answer 210, which is $P(7,3)$ and counts each group 6 times."
        />
      </div>
    </section>
  );
}
