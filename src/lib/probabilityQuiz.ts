import type { QuizQuestion } from "./quiz";

/** Lesson 08 knowledge check: 21 varied questions on counting and probability. */
export const COUNTING_PROBABILITY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "cp-q1",
    type: "mc",
    category: "Basic probability",
    prompt: "A fair standard six-sided die is rolled once. What is the probability of rolling a number **greater than 4**?",
    choices: [
      { id: "a", text: "$\\dfrac{1}{6}$", feedback: "Only one face is greater than 4? No: both 5 and 6 are greater than 4, so there are 2 favorable outcomes out of 6." },
      { id: "b", text: "$\\dfrac{1}{3}$", correct: true, feedback: "Correct. The favorable outcomes are 5 and 6, so $P = \\dfrac{2}{6} = \\dfrac{1}{3}$." },
      { id: "c", text: "$\\dfrac{1}{2}$", feedback: "Half of the faces would be 3 faces. Only 2 of the 6 faces (5 and 6) are greater than 4." },
      { id: "d", text: "$\\dfrac{2}{3}$", feedback: "This counts 4 faces. The phrase **greater than 4** does not include 4, so only 5 and 6 qualify." },
    ],
    explanation:
      "The sample space is $\\{1,2,3,4,5,6\\}$, so there are 6 equally likely outcomes. The event \"greater than 4\" is $\\{5,6\\}$, which has 2 favorable outcomes. Therefore $P = \\dfrac{2}{6} = \\dfrac{1}{3}$. A common mistake is to include 4; \"greater than\" is strict.",
  },
  {
    id: "cp-q2",
    type: "mc",
    category: "Probability scale",
    prompt: "A bag contains only red marbles. One marble is chosen at random. Which statement correctly describes the probability of choosing a blue marble?",
    choices: [
      { id: "a", text: "The probability is 0 because the event is impossible.", correct: true, feedback: "Correct. There are no blue marbles, so there are 0 favorable outcomes out of the total number of marbles." },
      { id: "b", text: "The probability is 1 because a marble is certain to be chosen.", feedback: "A marble is certain to be chosen, but not a **blue** one. There are no blue marbles, so the event is impossible." },
      { id: "c", text: "The probability is 0.5 because there are two colors mentioned.", feedback: "Only red marbles are in the bag. Mentioning blue does not put blue marbles in the bag." },
      { id: "d", text: "The probability cannot be found without knowing the total number of marbles.", feedback: "You do not need the total. With 0 favorable outcomes out of any positive total, $P = 0$." },
    ],
    explanation:
      "Probability 0 means impossible. Because there are no blue marbles, the number of favorable outcomes is 0. For any positive total number of marbles, $P(\\text{blue}) = \\dfrac{0}{\\text{total}} = 0$.",
  },
  {
    id: "cp-q3",
    type: "numeric",
    category: "Complementary events",
    prompt: "The probability that it rains tomorrow is $0.35$. What is the probability that it does **not** rain tomorrow?",
    answer: 0.65,
    tolerance: 1e-6,
    placeholder: "Enter a decimal",
    explanation:
      "Rain and no rain are complementary events, so $P(\\text{no rain}) = 1 - P(\\text{rain}) = 1 - 0.35 = 0.65$. A common mistake is to subtract from 100 directly and forget the decimal: $1 - 0.35$, not $1 - 35$.",
  },
  {
    id: "cp-q4",
    type: "numeric",
    category: "Fundamental Counting Principle",
    prompt: "A café offers 3 main dishes, 4 side dishes, and 2 drinks. A meal chooses one main, one side, and one drink. How many different meals are possible?",
    answer: 24,
    tolerance: 1e-6,
    placeholder: "Enter the number of meals",
    explanation:
      "Each choice is independent, so multiply the numbers of options: $3 \\times 4 \\times 2 = 24$. A common mistake is to add ($3+4+2=9$); adding only works when you choose exactly one item from one category, not one from every category.",
  },
  {
    id: "cp-q5",
    type: "numeric",
    category: "Dependent choices",
    prompt: "A club has 6 members. It elects a president first, then a vice president from the remaining members. How many different president–vice president pairs are possible?",
    answer: 30,
    tolerance: 1e-6,
    placeholder: "Enter the number of ordered pairs",
    explanation:
      "There are 6 choices for president. After that choice, 5 members remain for vice president, so there are $6 \\times 5 = 30$ ordered pairs. The second choice is **dependent** on the first because the same person cannot hold both offices. Using $6 \\times 6 = 36$ wrongly allows the same person to be chosen twice.",
  },
  {
    id: "cp-q6",
    type: "numeric",
    category: "Factorials",
    prompt: "What is the value of $6!$?",
    answer: 720,
    tolerance: 1e-6,
    placeholder: "Enter the value",
    explanation:
      "$6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$. A common mistake is to compute $6 \\times 5 = 30$ only, or to start at 0. The factorial includes every whole number down to 1.",
  },
  {
    id: "cp-q7",
    type: "mc",
    category: "Factorials",
    prompt: "Why is $0! = 1$?",
    choices: [
      { id: "a", text: "Because $0!$ is defined as the number of ways to arrange 0 objects: there is exactly one arrangement, the empty arrangement.", correct: true, feedback: "Correct. There is one way to arrange nothing. The same convention keeps the factorial rule $n! = n \\times (n-1)!$ consistent when $n = 1$." },
      { id: "b", text: "Because multiplying no numbers always gives 0.", feedback: "An empty product is 1, not 0. With 0 objects there is one arrangement: do nothing." },
      { id: "c", text: "Because $0!$ is undefined, and we replace it with 1 for convenience only.", feedback: "The value is defined to be 1, and it matches the empty-arrangement count and the recurrence $n! = n \\times (n-1)!$." },
      { id: "d", text: "Because $0! = 1!$, and both equal 1.", feedback: "It is true that $0! = 1! = 1$, but that does not explain why. The reason is the empty arrangement and the need for $1! = 1 \\times 0!$ to equal 1." },
    ],
    explanation:
      "There is exactly one way to arrange zero objects: make no choices and leave the empty arrangement. This gives $0! = 1$. It also makes the recurrence work: $1! = 1 \\times 0! = 1$. By contrast, $0$ would make $1! = 0$ and break the counting formulas.",
  },
  {
    id: "cp-q8",
    type: "numeric",
    category: "Permutations",
    prompt: "How many ways can 3 different runners finish first, second, and third from a group of 7 runners? (This is $P(7,3)$.)",
    answer: 210,
    tolerance: 1e-6,
    placeholder: "Enter the number of ordered finishes",
    explanation:
      "$P(7,3) = 7 \\times 6 \\times 5 = 210$. There are 7 choices for first place, then 6 for second, then 5 for third. A common mistake is to compute $\\dfrac{7!}{3!} = 840$, which divides by the wrong factorial. The formula is $P(n,r) = \\dfrac{n!}{(n-r)!} = \\dfrac{7!}{4!} = 210$.",
  },
  {
    id: "cp-q9",
    type: "mc",
    category: "Combinations",
    prompt: "A club has 10 members. In how many ways can it choose a committee of 3 members? The three members have equal roles.",
    choices: [
      { id: "a", text: "$P(10,3) = 720$", feedback: "This counts ordered lineups (president, vice president, secretary). The committee has no order, so each group is counted $3! = 6$ times." },
      { id: "b", text: "$C(10,3) = 120$", correct: true, feedback: "Correct. Order does not matter, so divide the 720 ordered selections by $3! = 6$: $720 \\div 6 = 120$." },
      { id: "c", text: "$C(10,3) = 240$", feedback: "This divides by 3 instead of $3! = 6$. Each group of 3 can be ordered in $3 \\times 2 \\times 1 = 6$ ways." },
      { id: "d", text: "$10 \\times 3 = 30$", feedback: "Multiplying the total by the group size does not count selections. Use $C(10,3) = \\dfrac{10!}{3!\\,7!} = 120$." },
    ],
    explanation:
      "Because the committee members have equal roles, the order of selection does not matter. Start with $P(10,3) = 10 \\times 9 \\times 8 = 720$ ordered selections, then divide by $3! = 6$ orderings of each group: $C(10,3) = \\dfrac{720}{6} = 120$. A common mistake is to divide by 3 instead of $3! = 6$, which gives 240 instead of 120.",
  },
  {
    id: "cp-q10",
    type: "numeric",
    category: "Combinations",
    prompt: "What is the value of $C(8,2)$?",
    answer: 28,
    tolerance: 1e-6,
    placeholder: "Enter the value",
    explanation:
      "$C(8,2) = \\dfrac{8!}{2!\\,6!} = \\dfrac{8 \\times 7}{2 \\times 1} = \\dfrac{56}{2} = 28$. A common mistake is to stop at $8 \\times 7 = 56$; that is $P(8,2)$ and counts each unordered pair twice.",
  },
  {
    id: "cp-q11",
    type: "mc",
    category: "Permutation or combination?",
    prompt: "Which situation requires a **combination** rather than a permutation?",
    choices: [
      { id: "a", text: "Assigning gold, silver, and bronze medals to 8 runners.", feedback: "Medals are different, so order matters (gold differs from silver). This is a permutation, $P(8,3)$." },
      { id: "b", text: "Choosing 2 students from a group of 9 to carry two identical flags.", correct: true, feedback: "The flags are identical and the students have no distinct roles, so swapping the two chosen students gives the same selection. This is a combination, $C(9,2)$." },
      { id: "c", text: "Creating a 3-digit code using distinct digits, where order is read left to right.", feedback: "A code such as 123 differs from 321, so order matters. This is a permutation." },
      { id: "d", text: "Seating 4 people in 4 labeled chairs in a row.", feedback: "The chairs are labeled and positions differ, so order matters. This is a permutation, $4!$." },
    ],
    explanation:
      "Ask one question: if I swap two selected objects, does the situation change? For identical flags carried by two students, swapping them changes nothing, so order does not matter: a combination. Medals, codes, and labeled chairs all change when the order changes, so they use permutations.",
  },
  {
    id: "cp-q12",
    type: "numeric",
    category: "Addition rule",
    prompt: "Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cap B) = 0.15$. What is $P(A \\cup B)$?",
    answer: 0.75,
    tolerance: 1e-6,
    placeholder: "Enter a decimal",
    explanation:
      "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.5 + 0.4 - 0.15 = 0.75$. A common mistake is to add and get $0.9$, which counts the overlap $P(A \\cap B) = 0.15$ twice.",
  },
  {
    id: "cp-q13",
    type: "mc",
    category: "Independent vs mutually exclusive",
    prompt: "Events $A$ and $B$ both have nonzero probability. Which statement is **always true**?",
    choices: [
      { id: "a", text: "If $A$ and $B$ are mutually exclusive, they cannot be independent.", correct: true, feedback: "Correct. Mutually exclusive means $P(A \\cap B) = 0$. Independent with nonzero probabilities means $P(A \\cap B) = P(A)P(B) > 0$. Both cannot hold." },
      { id: "b", text: "If $A$ and $B$ are mutually exclusive, they must be independent.", feedback: "Mutually exclusive events are strongly dependent: knowing one occurred means the other did not, so its probability drops to 0." },
      { id: "c", text: "If $A$ and $B$ are independent, they must be mutually exclusive.", feedback: "Independent events can happen together: $P(A \\cap B) = P(A)P(B) > 0$. Mutually exclusive events cannot happen together." },
      { id: "d", text: "Mutually exclusive and independent mean the same thing.", feedback: "They describe different ideas. Mutually exclusive is about whether both can happen at once; independent is about whether one changes the probability of the other." },
    ],
    explanation:
      "Mutually exclusive means the events cannot both occur: $P(A \\cap B) = 0$. Independent means $P(A \\cap B) = P(A)P(B)$. If both events have nonzero probability, $P(A)P(B) > 0$, so the two conditions contradict each other. Knowing one mutually exclusive event occurred makes the other impossible, so they are dependent.",
  },
  {
    id: "cp-q14",
    type: "mc",
    category: "Conditional probability",
    prompt: "One card is drawn from a standard 52-card deck and you are told it is a **face card** (jack, queen, or king). What is the probability that it is a king?",
    choices: [
      { id: "a", text: "$\\dfrac{1}{13}$", feedback: "That is the probability of a king from the full deck: $\\dfrac{4}{52}$. Knowing the card is a face card restricts the sample space to 12 cards." },
      { id: "b", text: "$\\dfrac{1}{4}$", feedback: "$\\dfrac{4}{12}$ simplifies to $\\dfrac{1}{3}$, not $\\dfrac{1}{4}$. Check the simplification: divide top and bottom by 4." },
      { id: "c", text: "$\\dfrac{1}{3}$", correct: true, feedback: "Correct. There are 12 face cards, and 4 are kings, so $P(\\text{king} \\mid \\text{face}) = \\dfrac{4}{12} = \\dfrac{1}{3}$." },
      { id: "d", text: "$\\dfrac{4}{13}$", feedback: "This compares kings to the 13 cards of one suit, not to the 12 face cards in the restricted sample space." },
    ],
    explanation:
      "The condition \"it is a face card\" restricts the sample space from 52 cards to the 12 face cards: 4 jacks, 4 queens, and 4 kings. Of those 12 equally likely cards, 4 are kings. So $P(\\text{king} \\mid \\text{face}) = \\dfrac{4}{12} = \\dfrac{1}{3}$. Keeping the denominator at 52 is the most common mistake.",
  },
  {
    id: "cp-q15",
    type: "numeric",
    category: "Conditional probability",
    prompt: "In a survey of 100 students, 40 like mathematics, 25 like science, and 10 like both. Given that a student likes science, what is the probability that the student likes mathematics?",
    answer: 0.4,
    tolerance: 1e-6,
    placeholder: "Enter a decimal",
    explanation:
      "Condition on liking science: the restricted sample space has 25 students. Of those 25, the 10 students in the intersection like mathematics too. So $P(\\text{math} \\mid \\text{science}) = \\dfrac{10}{25} = 0.4$. A common mistake is to use all 100 students in the denominator and answer $0.1$.",
  },
  {
    id: "cp-q16",
    type: "mc",
    category: "Zero-probability condition",
    prompt: "Event $B$ has probability $P(B) = 0$. What is $P(A \\mid B)$?",
    choices: [
      { id: "a", text: "$0$", feedback: "Setting the result to 0 suggests the conditional event is impossible. But the condition itself has probability 0, so the conditional probability is not defined." },
      { id: "b", text: "$P(A)$", feedback: "The formula would require dividing by 0. Knowing an impossible event occurred cannot be given a probability in the usual model." },
      { id: "c", text: "Undefined, because the formula divides by $P(B) = 0$.", correct: true, feedback: "Correct. $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$ requires $P(B) > 0$. When $P(B) = 0$, the conditional probability is undefined." },
      { id: "d", text: "$1$", feedback: "Wrong. A zero-probability condition does not make $A$ certain; it makes the conditional probability undefined." },
    ],
    explanation:
      "The formula is $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$, and division by zero is undefined. Restricting the sample space to an event with probability 0 leaves no outcomes to condition on. Conditional probability therefore requires $P(B) > 0$.",
  },
  {
    id: "cp-q17",
    type: "numeric",
    category: "Independent events",
    prompt: "Events $A$ and $B$ are independent with $P(A) = 0.3$ and $P(B) = 0.6$. What is $P(A \\cap B)$?",
    answer: 0.18,
    tolerance: 1e-6,
    placeholder: "Enter a decimal",
    explanation:
      "For independent events, $P(A \\cap B) = P(A) \\times P(B) = 0.3 \\times 0.6 = 0.18$. Do not add: addition is for the union with the overlap handled separately.",
  },
  {
    id: "cp-q18",
    type: "numeric",
    category: "Dependent events",
    prompt: "A bag contains 5 red and 3 blue marbles. Two marbles are drawn one after the other **without replacement**. What is the probability that both are red? Round your answer to three decimal places.",
    answer: 0.357,
    tolerance: 0.001,
    placeholder: "Enter a decimal, e.g. 0.357",
    explanation:
      "For the first draw, $P(\\text{red}) = \\dfrac{5}{8}$. Because that marble is not replaced, 7 marbles remain and only 4 are red, so $P(\\text{red on second} \\mid \\text{red first}) = \\dfrac{4}{7}$. Multiply: $\\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{20}{56} = \\dfrac{5}{14} \\approx 0.357$. Using $\\dfrac{5}{8} \\times \\dfrac{5}{8}$ wrongly treats the draws as independent, which would require replacement.",
  },
  {
    id: "cp-q19",
    type: "numeric",
    category: "Probability trees",
    prompt: "A probability tree has $P(A) = 0.6$. On the second stage, $P(B \\mid A) = 0.5$ and $P(B \\mid A^{\\complement}) = 0.2$. What is the probability of the path $A$ then $B$, namely $P(A \\cap B)$?",
    answer: 0.3,
    tolerance: 1e-6,
    placeholder: "Enter a decimal",
    explanation:
      "Multiply the probabilities along the path: $P(A \\cap B) = P(A) \\times P(B \\mid A) = 0.6 \\times 0.5 = 0.3$. Do not add branch probabilities, and do not use $P(B \\mid A^{\\complement})$ because that branch belongs to the path $A^{\\complement}$ then $B$.",
  },
  {
    id: "cp-q20",
    type: "mc",
    category: "Challenge · Addition rule with dice",
    prompt: "Two fair six-sided dice are rolled. What is the probability that the sum is 8 **or** the dice show the same number (a double)?",
    choices: [
      { id: "a", text: "$\\dfrac{5}{36}$", feedback: "This counts only the sum-8 outcomes, such as (2, 6) and (4, 4). It misses doubles that are not sum 8, like (1, 1) and (2, 2)." },
      { id: "b", text: "$\\dfrac{11}{36}$", feedback: "This is the sum of the two probabilities, $\\dfrac{5}{36} + \\dfrac{6}{36}$, without subtracting the overlap (4, 4)." },
      { id: "c", text: "$\\dfrac{5}{18}$", correct: true, feedback: "Correct. $P(\\text{sum } 8) = \\dfrac{5}{36}$ and $P(\\text{double}) = \\dfrac{6}{36}$. The overlap is the double (4, 4), so subtract $\\dfrac{1}{36}$: $\\dfrac{10}{36} = \\dfrac{5}{18}$." },
      { id: "d", text: "$\\dfrac{1}{3}$", feedback: "$\\dfrac{1}{3} = \\dfrac{12}{36}$ is too large. Use inclusion–exclusion: $5 + 6 - 1 = 10$ favorable outcomes, out of 36." },
    ],
    explanation:
      "There are 36 equally likely ordered pairs. Sum 8 occurs for $(2,6),(3,5),(4,4),(5,3),(6,2)$: 5 outcomes. Doubles are $(1,1)$ through $(6,6)$: 6 outcomes. The overlap is the single outcome $(4,4)$. By the addition rule, the union has $5 + 6 - 1 = 10$ outcomes, so $P = \\dfrac{10}{36} = \\dfrac{5}{18}$. A common mistake is to add $5 + 6$ and forget to subtract the double-counted outcome.",
  },
  {
    id: "cp-q21",
    type: "mc",
    category: "Challenge · Conditional probability",
    prompt: "In a school, 60% of students play an instrument, 30% play a sport, and 20% do both. Given that a student plays a sport, what is the probability that the student plays an instrument?",
    choices: [
      { id: "a", text: "$\\dfrac{1}{3}$", feedback: "This is $\\dfrac{0.20}{0.60}$, which conditions on playing an instrument instead. The condition \"plays a sport\" puts the 30% in the denominator." },
      { id: "b", text: "$\\dfrac{2}{3}$", correct: true, feedback: "Correct. Condition on sport: $P(\\text{instrument} \\mid \\text{sport}) = \\dfrac{P(\\text{both})}{P(\\text{sport})} = \\dfrac{0.20}{0.30} = \\dfrac{2}{3}$." },
      { id: "c", text: "$\\dfrac{1}{5}$", feedback: "This is $P(\\text{both}) = 0.20$. Conditional probability does not stop at the intersection; divide by $P(\\text{sport}) = 0.30$." },
      { id: "d", text: "$\\dfrac{1}{2}$", feedback: "This divides $P(\\text{sport}) = 0.30$ by $P(\\text{instrument}) = 0.60$, but that ratio is not the required conditional probability. Given sport, the denominator is $P(\\text{sport}) = 0.30$ and the numerator is $P(\\text{both}) = 0.20$." },
    ],
    explanation:
      "The phrase \"given that a student plays a sport\" restricts the sample space to sport players, whose total probability is $0.30$. The students who play both are the favorable part, with probability $0.20$. Therefore $P(\\text{instrument} \\mid \\text{sport}) = \\dfrac{0.20}{0.30} = \\dfrac{2}{3}$. A common mistake is to divide by $P(\\text{instrument}) = 0.60$ or to answer with the intersection alone.",
  },
];
