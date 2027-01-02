import type { QuizQuestion } from "./quiz";

export const POLYNOMIALS_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "pl-q1",
    type: "mc",
    category: "Polynomial classification",
    prompt: "Which expression is a polynomial in $x$?",
    choices: [
      {
        id: "a",
        text: "$3x^{-2} + 1$",
        feedback: "The exponent is −2, which is negative. $3x^{-2} = 3/x^2$ is not a polynomial term.",
      },
      {
        id: "b",
        text: "$\\sqrt{x} + 5$",
        feedback: "√x = x^(1/2) has a fractional exponent. Polynomial exponents must be non-negative whole numbers.",
      },
      {
        id: "c",
        text: "$\\dfrac{2}{x^2} + x$",
        feedback: "The variable is in the denominator: 2/x² = 2x⁻². That is a negative exponent, so this is not a polynomial.",
      },
      {
        id: "d",
        text: "$-0.5x^4 + 7$",
        correct: true,
        feedback: "Correct. The coefficient −0.5 is a real number and the exponents are 4 and 0, both non-negative whole numbers. It is a quartic binomial.",
      },
    ],
    explanation:
      "A polynomial in x is a sum of terms of the form $ax^k$, where a is a real number and k is a non-negative whole number. Negative coefficients and decimal coefficients are allowed; negative or fractional exponents and division by a variable are not. Only $-0.5x^4 + 7$ meets the definition.",
  },
  {
    id: "pl-q2",
    type: "mc",
    category: "Degree and leading coefficient",
    prompt: "Consider $P(x) = -2x^2 + 5x^6 - x + 9$. What are the degree and the leading coefficient?",
    choices: [
      {
        id: "a",
        text: "Degree 6; leading coefficient 5",
        correct: true,
        feedback: "Correct. In standard form, P(x) = 5x⁶ − 2x² − x + 9. The highest nonzero power is 6, and its coefficient is 5.",
      },
      {
        id: "b",
        text: "Degree 2; leading coefficient −2",
        feedback: "−2x² is only the first term as written. The polynomial is not in standard form, and x⁶ is a higher power than x².",
      },
      {
        id: "c",
        text: "Degree 6; leading coefficient −2",
        feedback: "The degree 6 is right, but −2 is the coefficient of x². The leading coefficient belongs to the highest power, x⁶.",
      },
      {
        id: "d",
        text: "Degree 5; leading coefficient 6",
        feedback: "This swaps the exponent 6 and the coefficient 5. The degree is the exponent, 6; the leading coefficient is 5.",
      },
    ],
    explanation:
      "Write the polynomial in standard form by descending power: $5x^6 - 2x^2 - x + 9$. The highest power with a nonzero coefficient is 6, so the degree is 6. The coefficient of x⁶ is 5, so the leading coefficient is 5.",
  },
  {
    id: "pl-q3",
    type: "mc",
    category: "Zero polynomial",
    prompt: "Which statement about the zero polynomial is true?",
    choices: [
      {
        id: "a",
        text: "It has degree 0 because all of its coefficients are 0.",
        feedback: "Degree 0 belongs to a nonzero constant polynomial, such as 7. The zero polynomial has no nonzero leading coefficient, so its degree is undefined.",
      },
      {
        id: "b",
        text: "It is not a polynomial because every term is 0.",
        feedback: "0 is still a polynomial: it is the sum with every coefficient equal to 0. The issue is its degree, not whether it is a polynomial.",
      },
      {
        id: "c",
        text: "It is a polynomial, and its degree is undefined.",
        correct: true,
        feedback: "Correct. Every coefficient is 0, so there is no highest power with a nonzero coefficient. The degree is undefined.",
      },
      {
        id: "d",
        text: "It has degree 1 and leading coefficient 0.",
        feedback: "The coefficient of x would be 0, not nonzero. A leading coefficient must be nonzero, so no degree can be assigned.",
      },
    ],
    explanation:
      "The zero polynomial has all coefficients equal to 0. The degree of a nonzero polynomial is the greatest exponent with a nonzero coefficient; no such exponent exists for the zero polynomial, so its degree is undefined. It is still a polynomial, and its graph is the line y = 0.",
  },
  {
    id: "pl-q4",
    type: "mc",
    category: "Types and degrees",
    prompt: "Simplify $7x^4 - 3x^4 + 2x^2$, then classify the result by degree and number of nonzero terms.",
    choices: [
      {
        id: "a",
        text: "Quartic binomial with leading coefficient 4",
        correct: true,
        feedback: "Correct. 7x⁴ − 3x⁴ = 4x⁴, giving 4x⁴ + 2x²: degree 4, two terms, leading coefficient 4.",
      },
      {
        id: "b",
        text: "Quartic trinomial with leading coefficient 7",
        feedback: "The two x⁴ terms are like terms and must be combined: 7x⁴ − 3x⁴ = 4x⁴. After combining, there are only two terms.",
      },
      {
        id: "c",
        text: "Quadratic binomial with leading coefficient 4",
        feedback: "The x⁴ terms do not cancel: 7 − 3 = 4, so 4x⁴ remains. The degree is 4, not 2.",
      },
      {
        id: "d",
        text: "Quartic binomial with leading coefficient 2",
        feedback: "The degree 4 and binomial label are right, but 2 is the coefficient of x². The leading coefficient is 4, the coefficient of x⁴.",
      },
    ],
    explanation:
      "Combine like terms first: $7x^4 - 3x^4 + 2x^2 = 4x^4 + 2x^2$. The highest power with a nonzero coefficient is 4, so the degree is 4 (quartic). There are two nonzero terms, so it is a binomial, and the leading coefficient is 4.",
  },
  {
    id: "pl-q5",
    type: "numeric",
    category: "Adding and subtracting",
    prompt: "Simplify $(5x^3 - 2x^2 + 4x - 7) - (2x^3 + 3x^2 - 6x + 1)$. Enter the coefficient of $x^2$ in the result.",
    answer: -5,
    tolerance: 1e-6,
    placeholder: "Enter the x² coefficient",
    explanation:
      "Distribute the minus sign to every term of the second polynomial: 5x³ − 2x² + 4x − 7 − 2x³ − 3x² + 6x − 1. For the x² terms, −2x² − 3x² = −5x². The full result is 3x³ − 5x² + 10x − 8, so the coefficient of x² is −5. A common mistake is to subtract only the first term's sign or to write −2 + 3 = 1 instead of −2 − 3.",
  },
  {
    id: "pl-q6",
    type: "mc",
    category: "Subtracting polynomials",
    prompt: "A student simplifies $(4x^2 - 3x + 5) - (2x^2 - 7x - 1)$ and gets $2x^2 - 10x + 4$. Which mistake explains this result?",
    choices: [
      {
        id: "a",
        text: "The student forgot to combine the x² terms.",
        feedback: "The x² term is 2x² in the student's result, which comes from 4 − 2. The x² part is right; the error is in the signs of the other terms.",
      },
      {
        id: "b",
        text: "The student subtracted the second polynomial's coefficients without distributing the minus sign, computing −3 − 7 = −10 and 5 − 1 = 4.",
        correct: true,
        feedback: "Correct. Subtracting as written gives −3 − 7 = −10 and 5 − 1 = 4. Distributing the minus sign first changes the second polynomial to −2x² + 7x + 1, giving 2x² + 4x + 6.",
      },
      {
        id: "c",
        text: "The student added the two polynomials instead of subtracting.",
        feedback: "The sum would be 6x² − 10x + 4. The student's x² coefficient is 2, not 6, so this is not simple addition.",
      },
      {
        id: "d",
        text: "The student changed every sign in the first polynomial.",
        feedback: "If the first polynomial's signs were changed, the x² term would not be 4 − 2 = 2. The error happens inside the second polynomial's signs.",
      },
    ],
    explanation:
      "Subtraction means adding the opposite of the entire second polynomial: (4x² − 3x + 5) − (2x² − 7x − 1) = 4x² − 3x + 5 − 2x² + 7x + 1 = 2x² + 4x + 6. The student's result 2x² − 10x + 4 comes from keeping the second polynomial's signs unchanged and subtracting coefficients directly: 4 − 2 = 2, −3 − 7 = −10, 5 − 1 = 4.",
  },
  {
    id: "pl-q7",
    type: "numeric",
    category: "Multiplying polynomials",
    prompt: "Expand $(3x - 2)(x + 7)$. Enter the coefficient of $x$ in the simplified result.",
    answer: 19,
    tolerance: 1e-6,
    placeholder: "Enter the x coefficient",
    explanation:
      "Use distribution (FOIL): (3x − 2)(x + 7) = 3x² + 21x − 2x − 14 = 3x² + 19x − 14. The coefficient of x is 19. A common mistake is to forget the inner product −2x, which gives 21, or to add 21 + 2 instead of subtracting, which gives 23.",
  },
  {
    id: "pl-q8",
    type: "mc",
    category: "FOIL and distribution",
    prompt: "Why does the FOIL method work when multiplying two binomials?",
    choices: [
      {
        id: "a",
        text: "FOIL is a separate rule that only applies when both binomials have positive coefficients.",
        feedback: "FOIL works with negative terms too; keep each minus sign with its term. It is not a separate rule.",
      },
      {
        id: "b",
        text: "FOIL multiplies only matching terms: first with first and last with last.",
        feedback: "That would give only x² and 15 for (x + 3)(x + 5), missing 5x and 3x. Outer and inner products are also required.",
      },
      {
        id: "c",
        text: "FOIL is a memory aid for the distributive property: each term of the first binomial multiplies each term of the second, giving four partial products.",
        correct: true,
        feedback: "Correct. Distributing the first binomial across the second produces First, Outer, Inner, and Last products.",
      },
      {
        id: "d",
        text: "FOIL works for any two polynomials, including a trinomial times a trinomial.",
        feedback: "FOIL names four products, so it fits two binomials (2 × 2 = 4). A trinomial times a trinomial has 3 × 3 = 9 partial products; distribution still applies, but FOIL does not list all nine.",
      },
    ],
    explanation:
      "FOIL is not a new operation. For $(a + b)(c + d)$, the distributive property gives $a(c + d) + b(c + d) = ac + ad + bc + bd$. The four letters First, Outer, Inner, Last simply name those four products for two binomials.",
  },
  {
    id: "pl-q9",
    type: "mc",
    category: "Special products",
    prompt: "Expand $(x - 9)^2$.",
    choices: [
      {
        id: "a",
        text: "$x^2 + 81$",
        feedback: "This is the common mistake of squaring each term separately. The middle term −2(x)(9) = −18x is missing.",
      },
      {
        id: "b",
        text: "$x^2 - 18x + 81$",
        correct: true,
        feedback: "Correct. (a − b)² = a² − 2ab + b² with a = x and b = 9, so x² − 18x + 81.",
      },
      {
        id: "c",
        text: "$x^2 - 81$",
        feedback: "x² − 81 is a difference of squares, equal to (x − 9)(x + 9). Squaring (x − 9) also produces the middle term −18x and +81.",
      },
      {
        id: "d",
        text: "$x^2 - 9x + 81$",
        feedback: "The middle term should be 2ab = 2(x)(9) = 18x, not 9x. The factor 2 is missing.",
      },
    ],
    explanation:
      "Use the square of a difference: $(a - b)^2 = a^2 - 2ab + b^2$. With a = x and b = 9, this gives x² − 2(x)(9) + 81 = x² − 18x + 81.",
  },
  {
    id: "pl-q10",
    type: "mc",
    category: "Recognising special products",
    prompt: "Which factorization is equal to $16x^2 - 9$?",
    choices: [
      {
        id: "a",
        text: "$(4x - 3)^2$",
        feedback: "Expanding (4x − 3)² gives 16x² − 24x + 9, not 16x² − 9. The middle term does not disappear in a square.",
      },
      {
        id: "b",
        text: "$(4x + 3)^2$",
        feedback: "Expanding (4x + 3)² gives 16x² + 24x + 9. This has both a middle term and a positive constant.",
      },
      {
        id: "c",
        text: "$(16x - 3)(x + 3)$",
        feedback: "Expanding gives 16x² + 48x − 3x − 9 = 16x² + 45x − 9. The coefficients must be 4x and 4x to get 16x² and 0 middle term.",
      },
      {
        id: "d",
        text: "$(4x - 3)(4x + 3)$",
        correct: true,
        feedback: "Correct. This is a difference of squares: (4x)² − 3² = 16x² − 9.",
      },
    ],
    explanation:
      "$16x^2 - 9 = (4x)^2 - 3^2$ is a difference of squares. Using $a^2 - b^2 = (a - b)(a + b)$ with a = 4x and b = 3 gives $(4x - 3)(4x + 3)$. The outer and inner products +12x and −12x cancel.",
  },
  {
    id: "pl-q11",
    type: "numeric",
    category: "Multi-step special products",
    prompt: "Expand $(2x + 3)^2 - (2x - 3)^2$. Enter the coefficient of $x$ in the simplified result.",
    answer: 24,
    tolerance: 1e-6,
    placeholder: "Enter the x coefficient",
    explanation:
      "Expand each square: (2x + 3)² = 4x² + 12x + 9 and (2x − 3)² = 4x² − 12x + 9. Subtracting gives (4x² + 12x + 9) − (4x² − 12x + 9) = 24x, so the coefficient of x is 24. You can also use a difference of squares: (2x+3)² − (2x−3)² = [(2x+3) − (2x−3)][(2x+3) + (2x−3)] = 6 · 4x = 24x.",
  },
  {
    id: "pl-q12",
    type: "mc",
    category: "Factoring GCF",
    prompt: "Factor $18x^4 - 12x^3 + 6x^2$ completely over the integers.",
    choices: [
      {
        id: "a",
        text: "$6x^2(3x^2 - 2x + 1)$",
        correct: true,
        feedback: "Correct. 6x² is the greatest common factor. The remaining quadratic 3x² − 2x + 1 has discriminant (−2)² − 4(3)(1) = −8, so it has no real roots and does not factor further over the integers or reals.",
      },
      {
        id: "b",
        text: "$6x^2(3x^2 - 2x)$",
        feedback: "This expands to 18x⁴ − 12x³, missing the +6x² term. Dividing 6x² by 6x² gives 1, which must remain inside the parentheses.",
      },
      {
        id: "c",
        text: "$3x^2(6x^2 - 4x + 2)$",
        feedback: "This expands to the original polynomial, but it is not fully factored: the coefficients 6, −4, and 2 inside still share a common factor 2. The GCF is 6x², not 3x².",
      },
      {
        id: "d",
        text: "$6x(3x^3 - 2x^2 + x)$",
        feedback: "This expands to the original polynomial, but the factor 3x³ − 2x² + x still has a common factor x. The full GCF is 6x².",
      },
    ],
    explanation:
      "The GCF of 18, 12, and 6 is 6; the lowest power of x is x². So 18x⁴ − 12x³ + 6x² = 6x²(3x² − 2x + 1). The quadratic 3x² − 2x + 1 cannot factor over the integers (or reals) because its discriminant is 4 − 12 = −8 < 0. Check by multiplying: 6x²(3x² − 2x + 1) = 18x⁴ − 12x³ + 6x².",
  },
  {
    id: "pl-q13",
    type: "mc",
    category: "Factoring quadratic trinomials",
    prompt: "Factor $6x^2 + 7x - 3$.",
    choices: [
      {
        id: "a",
        text: "$(3x + 1)(2x - 3)$",
        feedback: "Expanding gives 6x² − 9x + 2x − 3 = 6x² − 7x − 3. The middle coefficient has the wrong sign.",
      },
      {
        id: "b",
        text: "$(6x - 1)(x + 3)$",
        feedback: "Expanding gives 6x² + 18x − x − 3 = 6x² + 17x − 3. The middle coefficient is 17, not 7.",
      },
      {
        id: "c",
        text: "$(3x - 1)(2x + 3)$",
        correct: true,
        feedback: "Correct. Expanding gives 6x² + 9x − 2x − 3 = 6x² + 7x − 3.",
      },
      {
        id: "d",
        text: "$(2x + 1)(3x - 3)$",
        feedback: "Expanding gives 6x² − 6x + 3x − 3 = 6x² − 3x − 3, which does not match the constant or middle coefficient. Also 3x − 3 has a common factor 3.",
      },
    ],
    explanation:
      "Use the AC method: a·c = 6 · (−3) = −18. Find two numbers with product −18 and sum 7: 9 and −2. Split the middle term: 6x² + 9x − 2x − 3. Group: 3x(2x + 3) − 1(2x + 3) = (3x − 1)(2x + 3). Check: 6x² + 9x − 2x − 3 = 6x² + 7x − 3.",
  },
  {
    id: "pl-q14",
    type: "mc",
    category: "Complete factorization",
    prompt: "Which is the complete factorization of $x^4 - 16$ over the real numbers?",
    choices: [
      {
        id: "a",
        text: "$(x^2 - 4)(x^2 + 4)$",
        feedback: "This is a correct first step, but it is not complete: x² − 4 is a difference of squares and factors as (x − 2)(x + 2).",
      },
      {
        id: "b",
        text: "$(x - 2)(x + 2)(x^2 + 4)$",
        correct: true,
        feedback: "Correct. x⁴ − 16 = (x² − 4)(x² + 4) = (x − 2)(x + 2)(x² + 4). The factor x² + 4 has no real zeros, so it cannot factor further over the reals.",
      },
      {
        id: "c",
        text: "$(x - 4)(x + 4)(x^2 + 4)$",
        feedback: "Expanding gives (x² − 16)(x² + 4) = x⁴ − 12x² − 64, which is not x⁴ − 16. The square root of 16 is 4, so x⁴ − 16 = (x²)² − 4² = (x² − 4)(x² + 4).",
      },
      {
        id: "d",
        text: "$(x - 2)^2(x + 2)^2$",
        feedback: "This equals ((x − 2)(x + 2))² = (x² − 4)² = x⁴ − 8x² + 16, which has an extra −8x² term. The original expression has no x² term.",
      },
    ],
    explanation:
      "Treat x⁴ − 16 as a difference of squares: (x²)² − 4² = (x² − 4)(x² + 4). Factor x² − 4 again: (x − 2)(x + 2). The factor x² + 4 is always positive for real x (x² + 4 ≥ 4), so it has no real linear factors. Over the real numbers the complete factorization is (x − 2)(x + 2)(x² + 4).",
  },
  {
    id: "pl-q15",
    type: "mc",
    category: "Factoring by grouping",
    prompt: "Factor $x^3 - 2x^2 - 9x + 18$ completely over the integers.",
    choices: [
      {
        id: "a",
        text: "$(x - 2)(x^2 - 9)$",
        feedback: "This is a correct intermediate factorization, but x² − 9 is a difference of squares and factors further as (x − 3)(x + 3).",
      },
      {
        id: "b",
        text: "$(x + 2)(x - 3)(x + 3)$",
        feedback: "Expanding (x + 2)(x² − 9) gives x³ + 2x² − 9x − 18, which has the wrong signs on 2x² and 18. The grouped factor is (x − 2).",
      },
      {
        id: "c",
        text: "$(x - 2)(x + 3)^2$",
        feedback: "This expands to (x − 2)(x² + 6x + 9) = x³ + 4x² − 3x − 18, not x³ − 2x² − 9x + 18. Both factors must be differences (x − 3) and (x + 3).",
      },
      {
        id: "d",
        text: "$(x - 2)(x - 3)(x + 3)$",
        correct: true,
        feedback: "Correct. Grouping gives x²(x − 2) − 9(x − 2) = (x − 2)(x² − 9) = (x − 2)(x − 3)(x + 3).",
      },
    ],
    explanation:
      "Group in pairs: (x³ − 2x²) − (9x − 18) = x²(x − 2) − 9(x − 2) = (x − 2)(x² − 9). The factor x² − 9 is a difference of squares: (x − 3)(x + 3). So the complete factorization is (x − 2)(x − 3)(x + 3). Check: (x − 3)(x + 3) = x² − 9, and (x − 2)(x² − 9) = x³ − 2x² − 9x + 18.",
  },
  {
    id: "pl-q16",
    type: "numeric",
    category: "Polynomial division",
    prompt: "Find the remainder when $2x^3 - 3x^2 + 4x - 1$ is divided by $x - 2$.",
    answer: 11,
    tolerance: 1e-6,
    placeholder: "Enter the remainder",
    explanation:
      "Synthetic division with c = 2 uses coefficients 2, −3, 4, −1: bring down 2; 2 · 2 = 4 and −3 + 4 = 1; 1 · 2 = 2 and 4 + 2 = 6; 6 · 2 = 12 and −1 + 12 = 11. The last entry is the remainder 11. By the Remainder Theorem, this is P(2) = 2(8) − 3(4) + 4(2) − 1 = 16 − 12 + 8 − 1 = 11. The quotient is 2x² + x + 6.",
  },
  {
    id: "pl-q17",
    type: "mc",
    category: "Synthetic division",
    prompt: "For which division is synthetic division appropriate in this lesson?",
    choices: [
      {
        id: "a",
        text: "$(x^3 - 4x + 1) \\div (x + 2)$",
        correct: true,
        feedback: "Correct. x + 2 = x − (−2) has degree 1 and leading coefficient 1, so it has the form x − c with c = −2.",
      },
      {
        id: "b",
        text: "$(x^3 - 4x + 1) \\div (2x + 2)$",
        feedback: "The divisor 2x + 2 has leading coefficient 2, not 1. Synthetic division as taught here applies only to x − c; use long division.",
      },
      {
        id: "c",
        text: "$(x^3 - 4x + 1) \\div (x^2 + 2)$",
        feedback: "The divisor x² + 2 has degree 2. Synthetic division applies only to linear divisors of the form x − c.",
      },
      {
        id: "d",
        text: "$(x^3 - 4x + 1) \\div 0$",
        feedback: "The zero polynomial is never a valid divisor. Division by the zero polynomial is undefined, regardless of the method.",
      },
    ],
    explanation:
      "Synthetic division is a shortcut for a linear monic divisor x − c, where the coefficient of x is 1. The divisor x + 2 equals x − (−2), so c = −2 and synthetic division applies. The other divisors are non-monic (2x + 2), quadratic (x² + 2), or zero (0).",
  },
  {
    id: "pl-q18",
    type: "numeric",
    category: "Zeros and roots",
    prompt: "Factor $P(x) = x^3 - 2x^2 - 5x + 6$ completely, then enter the sum of its real zeros.",
    answer: 2,
    tolerance: 1e-6,
    placeholder: "Enter the sum of the zeros",
    explanation:
      "Test small integers: P(1) = 1 − 2 − 5 + 6 = 0, so x − 1 is a factor. Dividing x³ − 2x² − 5x + 6 by x − 1 gives quotient x² − x − 6, which factors as (x − 3)(x + 2). So P(x) = (x − 1)(x − 3)(x + 2), with zeros 1, 3, and −2. Their sum is 1 + 3 + (−2) = 2.",
  },
  {
    id: "pl-q19",
    type: "mc",
    category: "Factor Theorem",
    prompt: "Which of these is a factor of $P(x) = x^3 - 4x^2 + x + 6$?",
    choices: [
      {
        id: "a",
        text: "$x - 1$",
        feedback: "P(1) = 1 − 4 + 1 + 6 = 4, not 0. By the Factor Theorem, x − 1 is not a factor.",
      },
      {
        id: "b",
        text: "$x + 2$",
        feedback: "x + 2 = x − (−2), so test c = −2: P(−2) = −8 − 16 − 2 + 6 = −20, not 0. So x + 2 is not a factor.",
      },
      {
        id: "c",
        text: "$x - 2$",
        correct: true,
        feedback: "Correct. P(2) = 8 − 16 + 2 + 6 = 0, so by the Factor Theorem x − 2 is a factor.",
      },
      {
        id: "d",
        text: "$x - 4$",
        feedback: "P(4) = 64 − 64 + 4 + 6 = 10, not 0. By the Factor Theorem, x − 4 is not a factor.",
      },
    ],
    explanation:
      "The Factor Theorem says x − c is a factor exactly when P(c) = 0. Test c = 2: P(2) = 2³ − 4(2²) + 2 + 6 = 8 − 16 + 2 + 6 = 0. So x − 2 is a factor. (In fact P(x) = (x + 1)(x − 2)(x − 3).)",
  },
  {
    id: "pl-q20",
    type: "numeric",
    category: "Remainder Theorem",
    prompt: "Use the Remainder Theorem to find the remainder when $P(x) = x^3 + 2x^2 - 5x + 1$ is divided by $x + 2$.",
    answer: 11,
    tolerance: 1e-6,
    placeholder: "Enter the remainder",
    explanation:
      "Write x + 2 as x − (−2), so c = −2. The Remainder Theorem says the remainder is P(−2) = (−2)³ + 2(−2)² − 5(−2) + 1 = −8 + 8 + 10 + 1 = 11. A common sign mistake is to evaluate P(2) = 8 + 8 − 10 + 1 = 7; x + 2 corresponds to c = −2.",
  },
  {
    id: "pl-q21",
    type: "numeric",
    category: "Factor Theorem application",
    prompt: "The polynomial $P(x) = x^3 + kx - 6$ has $x = 3$ as a zero. Use the Factor Theorem to find $k$.",
    answer: -7,
    tolerance: 1e-6,
    placeholder: "Enter k",
    explanation:
      "By the Factor Theorem, P(3) = 0. Substitute x = 3: P(3) = 3³ + k(3) − 6 = 27 + 3k − 6 = 21 + 3k. Set 21 + 3k = 0, so 3k = −21 and k = −7. Check: P(x) = x³ − 7x − 6 and P(3) = 27 − 21 − 6 = 0.",
  },
  {
    id: "pl-q22",
    type: "mc",
    category: "Polynomial graphs",
    prompt: "The graph of $f(x) = x^3 - 3x + 2$ is shown. Which statement about its zeros is true?",
    graph: {
      kind: "polynomial",
      coeffs: [2, -3, 0, 1],
      ariaLabel:
        "Graph of f of x equals x cubed minus 3 x plus 2. The curve crosses the x-axis at x equals minus 2 and touches the x-axis at x equals 1, where it turns around.",
    },
    choices: [
      {
        id: "a",
        text: "$x = 1$ has multiplicity 2 and the graph touches the x-axis there; $x = -2$ has multiplicity 1 and the graph crosses the x-axis there.",
        correct: true,
        feedback: "Correct. f(x) = x³ − 3x + 2 = (x − 1)²(x + 2). The squared factor gives a touch at x = 1; the single factor gives a crossing at x = −2.",
      },
      {
        id: "b",
        text: "$x = 1$ has multiplicity 1 and the graph crosses the x-axis there; $x = -2$ has multiplicity 2 and the graph touches the x-axis there.",
        feedback: "The multiplicities are reversed. Factoring gives (x − 1)²(x + 2): x = 1 appears twice (touches), while x = −2 appears once (crosses). The graph also shows the touch at x = 1.",
      },
      {
        id: "c",
        text: "The zeros are $x = -2$, $x = 1$, and $x = 2$, each with multiplicity 1.",
        feedback: "Check x = 2: f(2) = 8 − 6 + 2 = 4, not 0, so 2 is not a zero. The factor (x − 1)² is repeated, so x = 1 has multiplicity 2, not 1.",
      },
      {
        id: "d",
        text: "The graph has no real zeros because it stays above the x-axis.",
        feedback: "The graph meets the x-axis. Evaluate f(−2) = −8 + 6 + 2 = 0 and f(1) = 1 − 3 + 2 = 0, so both −2 and 1 are real zeros.",
      },
    ],
    explanation:
      "Factor the polynomial: x³ − 3x + 2 = (x − 1)²(x + 2). Setting each factor equal to zero gives x = 1 with multiplicity 2 and x = −2 with multiplicity 1. On the graph, the even-multiplicity zero x = 1 touches the x-axis and turns around, while the odd-multiplicity zero x = −2 crosses the x-axis. The multiplicities add to the degree 3.",
  },
  {
    id: "pl-q23",
    type: "mc",
    category: "End behavior",
    prompt: "Which function has both ends falling, so $f(x) \\to -\\infty$ as $x \\to -\\infty$ and as $x \\to +\\infty$?",
    choices: [
      {
        id: "a",
        text: "$f(x) = 2x^4 - x + 5$",
        feedback: "Degree 4 is even and the leading coefficient 2 is positive, so both ends rise.",
      },
      {
        id: "b",
        text: "$f(x) = -2x^4 + 3x^2 - 1$",
        correct: true,
        feedback: "Correct. Degree 4 is even and the leading coefficient −2 is negative, so both ends fall.",
      },
      {
        id: "c",
        text: "$f(x) = -3x^3 + 2x$",
        feedback: "Degree 3 is odd and the leading coefficient −3 is negative, so the left end rises and the right end falls. Only one end falls.",
      },
      {
        id: "d",
        text: "$f(x) = 4x^5 - x^3$",
        feedback: "Degree 5 is odd and the leading coefficient 4 is positive, so the left end falls and the right end rises. Only one end falls.",
      },
    ],
    explanation:
      "End behavior depends on the leading term. For both ends to fall, the degree must be even (so both ends point the same way) and the leading coefficient must be negative (so that direction is down). Only −2x⁴ + 3x² − 1 has even degree and negative leading coefficient. The lower-degree terms do not affect the end behavior.",
  },
  {
    id: "pl-q24",
    type: "mc",
    category: "Degree bounds",
    prompt: "A nonzero polynomial has degree 6. Which statement must be true?",
    choices: [
      {
        id: "a",
        text: "It has exactly 6 real zeros and exactly 5 turning points.",
        feedback: "These are upper bounds, not exact counts. For example, x⁶ + 1 has no real zeros and only one turning point.",
      },
      {
        id: "b",
        text: "It has at most 5 real zeros counted with multiplicity and at most 6 turning points.",
        feedback: "The bounds are swapped. The number of real zeros (counted with multiplicity) is at most n = 6; the number of turning points is at most n − 1 = 5.",
      },
      {
        id: "c",
        text: "It must have at least 5 turning points.",
        feedback: "Turning points are not guaranteed. x⁶ + 1 has only one turning point, and it still has degree 6.",
      },
      {
        id: "d",
        text: "It has at most 6 real zeros counted with multiplicity and at most 5 turning points.",
        correct: true,
        feedback: "Correct. A nonzero degree-n polynomial has at most n real zeros counted with multiplicity and at most n − 1 turning points. For n = 6: at most 6 zeros and at most 5 turning points.",
      },
    ],
    explanation:
      "For a nonzero polynomial of degree n: at most n real zeros counted with multiplicity, and at most n − 1 turning points. With n = 6, that is at most 6 real zeros and at most 5 turning points. These are upper bounds; a degree-6 polynomial can have fewer real zeros (even none, as with x⁶ + 1) and fewer turning points.",
  },
  {
    id: "pl-q25",
    type: "numeric",
    category: "Combined challenge",
    prompt: "The polynomial $P(x) = 2x^3 - x^2 - 13x - 6$ has $x = 3$ as a zero. Use division to find the other two zeros, then enter their sum.",
    answer: -2.5,
    tolerance: 1e-6,
    placeholder: "Enter the sum",
    inputHelp: "Enter an integer or decimal, such as -2.5.",
    explanation:
      "Synthetic division with c = 3 uses coefficients 2, −1, −13, −6: bring down 2; 3 · 2 = 6 and −1 + 6 = 5; 3 · 5 = 15 and −13 + 15 = 2; 3 · 2 = 6 and −6 + 6 = 0. The remainder is 0, as expected because x = 3 is a zero. The quotient is 2x² + 5x + 2. Factor it: 2x² + 5x + 2 = (2x + 1)(x + 2), giving zeros x = −1/2 and x = −2. Their sum is −0.5 + (−2) = −2.5. Check the full factorization: (x − 3)(2x + 1)(x + 2) = 2x³ − x² − 13x − 6.",
  },
];

export const POLYNOMIALS_QUIZ_TOTAL = POLYNOMIALS_QUIZ_QUESTIONS.length;
