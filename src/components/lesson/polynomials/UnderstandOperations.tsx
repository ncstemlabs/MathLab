"use client";

import { Math as Tex, RichText } from "@/components/ui/Math";
import { DataTable, FormulaBlock, QuickCheck, SectionHeader, ShortAnswerCheck, StepList } from "@/components/lesson/stats/ui";

/* --------------------------------------------------------------------------
   03 — Adding and Subtracting Polynomials
   -------------------------------------------------------------------------- */

export function AddSubtractSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-add-title">
      <SectionHeader
        id="pl-add-title"
        eyebrow="03 — Understand"
        title="Adding and Subtracting Polynomials"
        lead="Addition and subtraction of polynomials work by combining like terms. The variable parts stay the same; only the coefficients are added or subtracted."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Like terms</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`**Like terms** have exactly the same variable part: the same variable raised to the same exponent. $5x^2$ and $-3x^2$ are like terms because both contain $x^2$. $5x^2$ and $5x^3$ are not like terms because their exponents differ. Constants such as $7$ and $-2$ are like terms because both are $x^0$ terms.`} />
          </p>
          <p>
            <RichText text={String.raw`Why can we combine them? The distributive property: $5x^2 - 3x^2 = (5 - 3)x^2 = 2x^2$. By contrast, $5x^2 + 5x^3 = 5x^2(1 + x)$ cannot be written as one $ax^k$ term, so the two terms must stay separate. Only coefficients are combined; exponents never change during addition or subtraction.`} />
          </p>
        </div>

        <DataTable
          caption="Like terms and unlike terms"
          headers={["Terms", "Like terms?", "Reason", "Combined result"]}
          rows={[
            ["4x² and −9x²", "Yes", "Same variable x with the same exponent 2.", "−5x²"],
            ["3x and 3x²", "No", "Exponents 1 and 2 are different.", "3x + 3x² (cannot combine)"],
            ["−7 and 12", "Yes", "Both are constants (x⁰ terms).", "5"],
            ["2xy and −5xy", "Yes", "Same variable part xy (if a polynomial has more than one variable).", "−3xy"],
            ["4x² and 4y²", "No", "Different variables, so the variable parts differ.", "4x² + 4y² (cannot combine)"],
          ]}
        />
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Adding polynomials</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="To add polynomials, remove parentheses, group like terms, and add the coefficients. Writing each polynomial in standard form, with columns lined up by power, makes the grouping visible." />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 1 · Addition</span>
          <h3 className="panel-title">(3x² + 5x − 2) + (4x² − 7x + 6)</h3>
          <StepList
            steps={[
              { title: "Remove parentheses", body: String.raw`$3x^2 + 5x - 2 + 4x^2 - 7x + 6$` },
              { title: "Group like terms", body: String.raw`$(3x^2 + 4x^2) + (5x - 7x) + (-2 + 6)$` },
              { title: "Add the coefficients", body: String.raw`$7x^2 - 2x + 4$` },
              { title: "Write in standard form", body: String.raw`$(3x^2 + 5x - 2) + (4x^2 - 7x + 6) = 7x^2 - 2x + 4$` },
            ]}
          />
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 2 · Missing powers</span>
          <h3 className="panel-title">(x³ + 2x − 5) + (−2x³ + 4x² − 2x + 9)</h3>
          <StepList
            steps={[
              { title: "Write every power in order, using 0 for missing powers", body: String.raw`$(x^3 + 0x^2 + 2x - 5) + (-2x^3 + 4x^2 - 2x + 9)$` },
              { title: "Group like terms", body: String.raw`$(x^3 - 2x^3) + (0x^2 + 4x^2) + (2x - 2x) + (-5 + 9)$` },
              { title: "Combine and simplify", body: String.raw`$-x^3 + 4x^2 + 0x + 4 = -x^3 + 4x^2 + 4$` },
            ]}
          />
          <p className="sd-small-note">
            The x terms cancel, so the standard form skips that power. The missing x² term in the first polynomial
            is treated as 0x².
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Subtracting polynomials</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Subtraction means adding the **opposite** of the second polynomial. The minus sign in front of the parentheses applies to every term inside, so distribute $-1$ to each term and change every sign in the second polynomial. A common mistake is to change only the first term.`} />
          </p>
        </div>

        <div className="callout sd-callout pl-callout pl-callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">Distribute the negative sign to every term</p>
            <div className="callout-text">
              <Tex display>{String.raw`-(2x^2 - 7x - 1) = -2x^2 + 7x + 1`}</Tex>
              <p className="pl-callout-caption">
                Every sign inside the parentheses flips: −(2x²) = −2x², −(−7x) = +7x, and −(−1) = +1.
              </p>
            </div>
          </div>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 3 · Subtraction</span>
          <h3 className="panel-title">(5x³ − 2x² + 4x − 7) − (2x³ + 3x² − 6x + 1)</h3>
          <StepList
            steps={[
              { title: "Rewrite subtraction as adding the opposite", body: String.raw`$(5x^3 - 2x^2 + 4x - 7) + (-2x^3 - 3x^2 + 6x - 1)$` },
              { title: "Group like terms", body: String.raw`$(5x^3 - 2x^3) + (-2x^2 - 3x^2) + (4x + 6x) + (-7 - 1)$` },
              { title: "Combine coefficients", body: String.raw`$3x^3 - 5x^2 + 10x - 8$` },
              { title: "Check the result in standard form", body: String.raw`The result is already ordered from degree 3 to the constant term.` },
            ]}
          />
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 4 · Signs with negative terms</span>
          <h3 className="panel-title">(4x² − 3x + 5) − (2x² − 7x − 1)</h3>
          <StepList
            steps={[
              { title: "Change every sign in the second polynomial", body: String.raw`$4x^2 - 3x + 5 - 2x^2 + 7x + 1$` },
              { title: "Group like terms", body: String.raw`$(4x^2 - 2x^2) + (-3x + 7x) + (5 + 1)$` },
              { title: "Combine", body: String.raw`$2x^2 + 4x + 6$` },
            ]}
          />
          <p className="sd-small-note">
            Notice that −3x − (−7x) becomes −3x + 7x = +4x, and 5 − (−1) becomes 5 + 1 = 6.
          </p>
        </div>
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · Subtraction with signs"
          prompt="Simplify $(4x^2 - 3x + 5) - (2x^2 - 7x - 1)$."
          options={[
            { text: "$2x^2 - 10x + 4$", feedback: "This subtracts the coefficients as written instead of changing their signs. −(−7x) = +7x and −(−1) = +1." },
            { text: "$2x^2 + 4x + 6$", correct: true, feedback: "Correct. Distributing the minus sign gives 4x² − 3x + 5 − 2x² + 7x + 1 = 2x² + 4x + 6." },
            { text: "$2x^2 + 4x + 4$", feedback: "Check the constant: 5 − (−1) = 5 + 1 = 6, not 4." },
            { text: "$6x^2 - 10x + 4$", feedback: "This adds the x² coefficients. Subtraction gives 4x² − 2x² = 2x²." },
          ]}
          explanation="Subtracting a polynomial changes every sign in it: (4x² − 3x + 5) − (2x² − 7x − 1) = 4x² − 3x + 5 − 2x² + 7x + 1. Grouping like terms gives 2x² + 4x + 6."
        />

        <ShortAnswerCheck
          label="Short check · Add like terms"
          prompt="Simplify $(9x^2 + 2x - 4) + (-5x^2 - 6x + 11)$ and enter the coefficient of $x^2$ in the result."
          answer={4}
          placeholder="Enter the coefficient of x²"
          explanation="9x² + (−5x²) = 4x², so the coefficient of x² is 4. The full sum is 4x² − 4x + 7."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   04 — Multiplying Polynomials
   -------------------------------------------------------------------------- */

export function MultiplySection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-mult-title">
      <SectionHeader
        id="pl-mult-title"
        eyebrow="04 — Understand"
        title="Multiplying Polynomials"
        lead="Every polynomial multiplication is repeated use of the distributive property. Multiply each term of one polynomial by each term of the other, then combine like terms."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">The distributive property</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`The distributive property says $a(b + c) = ab + ac$: a factor outside parentheses multiplies **every** term inside. For two polynomials, apply it once for each term of the first polynomial. If the first polynomial has three terms, every term is distributed across the entire second polynomial.`} />
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 1 · Monomial × polynomial</span>
          <h3 className="panel-title">3x²(2x² − 4x + 5)</h3>
          <StepList
            steps={[
              { title: "Distribute 3x² to each term", body: String.raw`$3x^2(2x^2) + 3x^2(-4x) + 3x^2(5)$` },
              { title: "Multiply coefficients and add exponents", body: String.raw`$(3 \cdot 2)x^{2+2} + (3 \cdot (-4))x^{2+1} + (3 \cdot 5)x^2 = 6x^4 - 12x^3 + 15x^2$` },
            ]}
          />
          <p className="sd-small-note">
            When multiplying powers of the same variable, add the exponents: x² · x² = x⁴. The result is already in
            standard form.
          </p>
        </div>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked example 2 · Polynomial × polynomial</span>
          <h3 className="panel-title">(x² + 2x − 1)(x² − x + 3)</h3>
          <StepList
            steps={[
              { title: "Distribute each term of the first polynomial to the whole second polynomial", body: String.raw`$x^2(x^2 - x + 3) + 2x(x^2 - x + 3) - 1(x^2 - x + 3)$` },
              { title: "Multiply each part", body: String.raw`$(x^4 - x^3 + 3x^2) + (2x^3 - 2x^2 + 6x) + (-x^2 + x - 3)$` },
              { title: "Group like terms", body: String.raw`$x^4 + (-x^3 + 2x^3) + (3x^2 - 2x^2 - x^2) + (6x + x) - 3$` },
              { title: "Combine", body: String.raw`$x^4 + x^3 + 0x^2 + 7x - 3 = x^4 + x^3 + 7x - 3$` },
            ]}
          />
          <p className="sd-small-note">
            Three terms times three terms gives 3 × 3 = 9 partial products before like terms are combined.
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">FOIL: a shortcut for two binomials</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`For two binomials, the distributive property produces four partial products. **FOIL** names those four products: **F**irst, **O**uter, **I**nner, **L**ast. FOIL is not a separate rule. It is simply a memory aid for distributing every term of the first binomial to every term of the second.`} />
          </p>
        </div>

        <DataTable
          caption="FOIL as an application of the distributive property"
          headers={["Step", "What multiplies", "In (x + 3)(x + 5)", "Product"]}
          rows={[
            ["F · First", "First term of each binomial", "x · x", "x²"],
            ["O · Outer", "Outer terms", "x · 5", "5x"],
            ["I · Inner", "Inner terms", "3 · x", "3x"],
            ["L · Last", "Last term of each binomial", "3 · 5", "15"],
          ]}
        />

        <div className="pl-example-grid pl-example-grid-3">
          <article className="info-card pl-example-card">
            <h3 className="panel-title">(x + 3)(x + 5)</h3>
            <p className="pl-work-math"><Tex>{String.raw`= x^2 + 5x + 3x + 15`}</Tex></p>
            <p className="pl-work-math"><Tex>{String.raw`= x^2 + 8x + 15`}</Tex></p>
            <p className="sd-small-note">Combine 5x and 3x after distributing.</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">(x − 4)(x + 2)</h3>
            <p className="pl-work-math"><Tex>{String.raw`= x^2 + 2x - 4x - 8`}</Tex></p>
            <p className="pl-work-math"><Tex>{String.raw`= x^2 - 2x - 8`}</Tex></p>
            <p className="sd-small-note">Keep the minus sign with 4: outer = 2x, inner = −4x.</p>
          </article>
          <article className="info-card pl-example-card">
            <h3 className="panel-title">(2x + 3)(x − 6)</h3>
            <p className="pl-work-math"><Tex>{String.raw`= 2x^2 - 12x + 3x - 18`}</Tex></p>
            <p className="pl-work-math"><Tex>{String.raw`= 2x^2 - 9x - 18`}</Tex></p>
            <p className="sd-small-note">First: 2x · x = 2x². Last: 3 · (−6) = −18.</p>
          </article>
        </div>

        <figure className="pl-area-figure">
          <figcaption className="pl-eyebrow">Area model for (x + 3)(x + 5)</figcaption>
          <div className="table-scroll">
            <table className="pl-area-table" aria-label="Area model: a rectangle with sides x + 3 and x + 5 divided into x squared, 5x, 3x, and 15">
              <thead>
                <tr>
                  <th scope="col" aria-label="Multiplication symbol">×</th>
                  <th scope="col"><Tex>x</Tex></th>
                  <th scope="col"><Tex>5</Tex></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><Tex>x</Tex></th>
                  <td><Tex>x^2</Tex></td>
                  <td><Tex>5x</Tex></td>
                </tr>
                <tr>
                  <th scope="row"><Tex>3</Tex></th>
                  <td><Tex>3x</Tex></td>
                  <td><Tex>15</Tex></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="sd-small-note">
            The four areas are x², 5x, 3x, and 15. Their sum is x² + 8x + 15. The area model shows why all four
            products must be included.
          </p>
        </figure>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Degree of a product</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Suppose $A(x)$ is nonzero of degree $m$, with leading term $a_mx^m$, and $B(x)$ is nonzero of degree $n$, with leading term $b_nx^n$. The highest product comes from multiplying those two leading terms: $(a_mx^m)(b_nx^n) = a_mb_nx^{m+n}$. Because $a_m \ne 0$ and $b_n \ne 0$, the coefficient $a_mb_n$ is nonzero.`} />
          </p>
        </div>

        <FormulaBlock label="Degree of a product of nonzero polynomials">
          {String.raw`\deg(A \cdot B) = \deg(A) + \deg(B)`}
        </FormulaBlock>

        <div className="pl-compare-grid">
          <article className="info-card pl-compare-card">
            <span className="pill pill-accent">Nonzero factors</span>
            <p className="sd-example-line">
              Degree of (2x³ + 1)(x⁴ − 3x + 5) is 3 + 4 = 7. The leading term is 2x³ · x⁴ = 2x⁷.
            </p>
            <p className="sd-example-line">
              Degree of a nonzero constant c times a degree-n polynomial is 0 + n = n.
            </p>
          </article>
          <article className="info-card pl-compare-card">
            <span className="pill pill-warn">Zero factor</span>
            <p className="sd-example-line">
              If A(x) = 0 or B(x) = 0, the product is the zero polynomial. Its degree is undefined, so the degree
              addition rule does not apply.
            </p>
            <p className="sd-example-line">
              That is why the rule requires both polynomials to be nonzero.
            </p>
          </article>
        </div>
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · FOIL with a negative term"
          prompt="Expand $(x - 7)(x + 2)$."
          options={[
            { text: "$x^2 - 5x - 14$", correct: true, feedback: "Correct. x·x = x²; outer x·2 = 2x; inner (−7)·x = −7x; last (−7)·2 = −14. Then 2x − 7x = −5x." },
            { text: "$x^2 - 9x - 14$", feedback: "The inner and outer terms are −7x and +2x. They combine to −5x, not −9x. (−9x would come from (x − 7)(x − 2).)" },
            { text: "$x^2 - 5x + 14$", feedback: "The last product is (−7)(+2) = −14. A negative times a positive is negative." },
            { text: "$x^2 - 14$", feedback: "This includes only the first and last products. The outer and inner products add −5x, which cannot be dropped." },
          ]}
          explanation="Use distribution (FOIL): (x − 7)(x + 2) = x² + 2x − 7x − 14 = x² − 5x − 14."
        />

        <QuickCheck
          label="Quick check 2 · Degree of a product"
          prompt="Both factors are nonzero. What are the degree and leading coefficient of $(2x^3 - x)(x^4 + 3x - 1)$?"
          options={[
            { text: "Degree 7; leading coefficient 2", correct: true, feedback: "Correct. 3 + 4 = 7, and the leading terms multiply to 2x³ · x⁴ = 2x⁷." },
            { text: "Degree 7; leading coefficient 3", feedback: "3 is an exponent, not a coefficient. The leading coefficient is 2 · 1 = 2." },
            { text: "Degree 4; leading coefficient 1", feedback: "The degrees multiply? No: when multiplying powers with the same base, add the exponents: 3 + 4 = 7." },
            { text: "Degree 12; leading coefficient 2", feedback: "This multiplies the degrees (3 × 4). Degrees add under multiplication: 3 + 4 = 7." },
          ]}
          explanation="Multiply the leading terms: (2x³)(x⁴) = 2x⁷. The product has degree 3 + 4 = 7 and leading coefficient 2."
        />

        <ShortAnswerCheck
          label="Short check · Coefficient after expanding"
          prompt="Expand $(3x - 2)(x + 7)$. Enter the coefficient of $x$ in the simplified result."
          answer={19}
          placeholder="Enter the x coefficient"
          explanation="(3x − 2)(x + 7) = 3x² + 21x − 2x − 14 = 3x² + 19x − 14. The coefficient of x is 19."
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   05 — Special Products and Identities
   -------------------------------------------------------------------------- */

export function SpecialProductsSection() {
  return (
    <section className="lesson-section sd-section pl-section" aria-labelledby="pl-special-title">
      <SectionHeader
        id="pl-special-title"
        eyebrow="05 — Understand"
        title="Special Products and Identities"
        lead="Three products appear so often that they are worth recognising on sight. Each one comes directly from multiplying polynomials, and each one lets you expand or factor faster."
      />

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">A</span>
          <h2 className="block-title">Square of a sum and square of a difference</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`Squaring a binomial means multiplying the whole binomial by itself. Expand $(a + b)^2$ with the distributive property:`} />
          </p>
        </div>

        <FormulaBlock label="Square of a sum">
          {String.raw`(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2`}
        </FormulaBlock>

        <div className="prose">
          <p>
            <RichText text={String.raw`The two middle products are both $ab$, so they combine to $2ab$. Replacing $b$ by $-b$ changes the sign of each middle term and gives the square of a difference:`} />
          </p>
        </div>

        <FormulaBlock label="Square of a difference">
          {String.raw`(a - b)^2 = (a - b)(a - b) = a^2 - ab - ab + b^2 = a^2 - 2ab + b^2`}
        </FormulaBlock>

        <figure className="pl-square-figure">
          <figcaption className="pl-eyebrow">Visual algebra: the square with side length (a + b)</figcaption>
          <div className="pl-square-model" role="img" aria-label="A large square of side a plus b divided into four regions: a squared, a times b, a times b, and b squared.">
            <div className="pl-square-cell is-a2"><Tex>a^2</Tex></div>
            <div className="pl-square-cell is-ab"><Tex>ab</Tex></div>
            <div className="pl-square-cell is-ab"><Tex>ab</Tex></div>
            <div className="pl-square-cell is-b2"><Tex>b^2</Tex></div>
          </div>
          <p className="sd-small-note">
            The large square has area (a + b)². It is made of one a² square, two ab rectangles, and one b² square.
            Setting the two area descriptions equal gives (a + b)² = a² + 2ab + b².
          </p>
        </figure>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked examples · Squares</span>
          <div className="pl-example-grid">
            <div>
              <h3 className="panel-title">(x + 4)²</h3>
              <p className="pl-work-math"><Tex>{String.raw`= x^2 + 2(x)(4) + 4^2 = x^2 + 8x + 16`}</Tex></p>
            </div>
            <div>
              <h3 className="panel-title">(x − 7)²</h3>
              <p className="pl-work-math"><Tex>{String.raw`= x^2 - 2(x)(7) + 7^2 = x^2 - 14x + 49`}</Tex></p>
            </div>
            <div>
              <h3 className="panel-title">(3x − 2)²</h3>
              <p className="pl-work-math"><Tex>{String.raw`= (3x)^2 - 2(3x)(2) + 2^2 = 9x^2 - 12x + 4`}</Tex></p>
            </div>
          </div>
          <p className="sd-small-note">
            For (3x − 2)², both parts are squared as whole terms: (3x)² = 9x² and 2² = 4. The middle term uses the
            product of the two parts: 2 · 3x · 2 = 12x.
          </p>
        </div>

        <div className="callout sd-callout pl-callout pl-callout-warn">
          <span className="callout-mark" aria-hidden="true">!</span>
          <div>
            <p className="callout-title">(a + b)² is not a² + b²</p>
            <p className="callout-text">
              <RichText text={String.raw`An exponent applies to the entire expression inside the parentheses, not to each term separately. The expansion of $(a + b)^2$ includes the two middle $ab$ terms, so $(a + b)^2 = a^2 + 2ab + b^2$, not $a^2 + b^2$. For example, with $a = 3$ and $b = 4$: $(3 + 4)^2 = 49$, while $3^2 + 4^2 = 25$. The missing $24$ is $2ab = 2 \cdot 3 \cdot 4$.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">B</span>
          <h2 className="block-title">Difference of squares</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text={String.raw`When two binomials have the same two terms but opposite signs, the middle products cancel. Multiply $(a - b)(a + b)$ using FOIL:`} />
          </p>
        </div>

        <FormulaBlock label="Difference of squares">
          {String.raw`(a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2`}
        </FormulaBlock>

        <div className="pl-worked-card">
          <span className="pl-eyebrow">Worked examples · Difference of squares</span>
          <div className="pl-example-grid">
            <div>
              <h3 className="panel-title">(2x + 5)(2x − 5)</h3>
              <p className="pl-work-math"><Tex>{String.raw`= (2x)^2 - 5^2 = 4x^2 - 25`}</Tex></p>
            </div>
            <div>
              <h3 className="panel-title">(x² + 3)(x² − 3)</h3>
              <p className="pl-work-math"><Tex>{String.raw`= (x^2)^2 - 3^2 = x^4 - 9`}</Tex></p>
            </div>
            <div>
              <h3 className="panel-title">(7 − x)(7 + x)</h3>
              <p className="pl-work-math"><Tex>{String.raw`= 7^2 - x^2 = 49 - x^2`}</Tex></p>
            </div>
          </div>
          <p className="sd-small-note">
            The middle terms are opposites: (2x)(−5) = −10x and (5)(2x) = +10x. They always add to 0.
          </p>
        </div>
      </div>

      <div className="part-block">
        <div className="part-label-row">
          <span className="part-letter">C</span>
          <h2 className="block-title">Recognising patterns</h2>
        </div>
        <div className="prose">
          <p>
            <RichText text="Identities work in both directions. Expanding turns a product into a sum; factoring turns a special sum back into a product. Look for perfect-square first and last terms, a middle term that is twice their product, or two squared terms separated by a minus sign." />
          </p>
        </div>

        <DataTable
          caption="Recognising special products in both directions"
          headers={["Expression", "Pattern", "Rewritten form"]}
          rows={[
            ["x² − 10x + 25", "Square of a difference: a = x, b = 5", "(x − 5)²"],
            ["x² + 12x + 36", "Square of a sum: a = x, b = 6", "(x + 6)²"],
            ["16x² − 9", "Difference of squares: a = 4x, b = 3", "(4x − 3)(4x + 3)"],
            ["x² − 49", "Difference of squares: a = x, b = 7", "(x − 7)(x + 7)"],
            ["x² + 10x + 25", "Square of a sum: a = x, b = 5", "(x + 5)²"],
            ["9x² − 24x + 16", "Square of a difference: a = 3x, b = 4", "(3x − 4)²"],
          ]}
        />

        <div className="callout sd-callout pl-callout">
          <span className="callout-mark" aria-hidden="true">i</span>
          <div>
            <p className="callout-title">How to check a special product quickly</p>
            <p className="callout-text">
              <RichText text={String.raw`For a perfect-square trinomial $a^2 \pm 2ab + b^2$, check three things: the first term is a square, the last term is a square, and the middle term equals twice the product of the two square roots, with the correct sign. For example, in $9x^2 - 24x + 16$, the square roots are $3x$ and $4$, and $2(3x)(4) = 24x$, which matches the middle term.`} />
            </p>
          </div>
        </div>
      </div>

      <div className="part-block pl-check-block">
        <div className="part-label-row">
          <span className="part-letter">D</span>
          <h2 className="block-title">Check your understanding</h2>
        </div>

        <QuickCheck
          label="Quick check 1 · Square of a sum"
          prompt="Expand $(x + 9)^2$."
          options={[
            { text: "$x^2 + 18x + 81$", correct: true, feedback: "Correct. (x + 9)² = x² + 2(x)(9) + 9² = x² + 18x + 81." },
            { text: "$x^2 + 81$", feedback: "This is the common mistake of squaring each term separately. The middle term 2(x)(9) = 18x is missing." },
            { text: "$x^2 + 9x + 81$", feedback: "The middle term is 2ab, not ab. The coefficient of x should be 2 · x · 9 = 18." },
            { text: "$x^2 + 18x + 18$", feedback: "The last term is b² = 9² = 81, not 2 · 9 = 18. The 18 belongs to the middle term." },
          ]}
          explanation="Using (a + b)² = a² + 2ab + b² with a = x and b = 9 gives x² + 2(x)(9) + 9² = x² + 18x + 81."
        />

        <QuickCheck
          label="Quick check 2 · Difference of squares"
          prompt="Expand $(4x - 3)(4x + 3)$."
          options={[
            { text: "$16x^2 - 9$", correct: true, feedback: "Correct. (4x)² = 16x² and 3² = 9, so the product is (4x)² − 3² = 16x² − 9." },
            { text: "$16x^2 + 9$", feedback: "The middle terms +12x and −12x cancel, and the last term is (3)(−3) = −9. The result is a difference, not a sum." },
            { text: "$16x^2 - 24x - 9$", feedback: "The outer and inner products are +12x and −12x; they cancel. No x term remains." },
            { text: "$4x^2 - 9$", feedback: "Remember to square the coefficient too: (4x)² = 16x², not 4x²." },
          ]}
          explanation="This is a difference of squares with a = 4x and b = 3: (4x − 3)(4x + 3) = (4x)² − 3² = 16x² − 9."
        />

        <ShortAnswerCheck
          label="Short check · Coefficient of x in a square"
          prompt="Expand $(x - 6)^2$. Enter the coefficient of $x$ in the result."
          answer={-12}
          placeholder="Enter the x coefficient"
          explanation="(x − 6)² = x² − 2(x)(6) + 36 = x² − 12x + 36, so the coefficient of x is −12."
        />
      </div>
    </section>
  );
}
