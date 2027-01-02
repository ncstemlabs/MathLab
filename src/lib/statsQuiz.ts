import type { QuizQuestion } from "./quiz";

/** Lesson 07 knowledge check: 16 varied questions on describing data. */
export const DESCRIBING_DATA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "sd-q1",
    type: "mc",
    category: "Resistance to outliers",
    prompt: "A dataset of house prices has one extremely large value added to it. Which measure of center is usually least affected by that single extreme value?",
    choices: [
      {
        id: "a",
        text: "Mean",
        feedback: "The mean adds every value and divides by the count, so one very large value pulls it upward.",
      },
      {
        id: "b",
        text: "Median",
        correct: true,
        feedback: "Correct. The median depends on position in the ordered list, so changing the size of the largest value does not move the middle.",
      },
      {
        id: "c",
        text: "Range",
        feedback: "The range is a measure of spread, not center. It uses the largest and smallest values, so an extreme value changes it directly.",
      },
      {
        id: "d",
        text: "Standard deviation",
        feedback: "The standard deviation is a measure of spread based on squared deviations from the mean, so it is very sensitive to extreme values.",
      },
    ],
    explanation:
      "The median is resistant to extreme values because it only uses the position of the middle observation(s) in the ordered data. The mean uses the magnitude of every observation, so one very large value pulls the mean toward it.",
  },
  {
    id: "sd-q2",
    type: "mc",
    category: "Types of data",
    prompt: "A clothing shop records T-shirt sizes as **Small**, **Medium**, or **Large**. What type of data is this?",
    choices: [
      { id: "a", text: "Nominal categorical", feedback: "The categories have a meaningful order: Small comes before Medium, and Medium before Large. Nominal categories have no natural order." },
      { id: "b", text: "Ordinal categorical", correct: true, feedback: "Correct. The values are categories with a meaningful order, but there is no measured numerical amount." },
      { id: "c", text: "Discrete numerical", feedback: "T-shirt sizes are labels, not counts. We cannot add or average Small and Medium." },
      { id: "d", text: "Continuous numerical", feedback: "Continuous data are measured amounts that can take any value in an interval. T-shirt sizes are ordered categories." },
    ],
    explanation:
      "Categorical data place observations into groups. When the groups have a meaningful order, the data are ordinal. T-shirt sizes are ordered categories, not numbers, so they are ordinal categorical data.",
  },
  {
    id: "sd-q3",
    type: "mc",
    category: "Types of data",
    prompt: "Which of these variables produces **continuous numerical** data?",
    choices: [
      { id: "a", text: "Number of siblings in a family", feedback: "You count siblings in whole numbers: 0, 1, 2, and so on. This is discrete numerical data." },
      { id: "b", text: "Jersey number worn by a player", feedback: "A jersey number is a label that identifies a player. It is not a measured quantity, so it is categorical (nominal) data." },
      { id: "c", text: "Daily high temperature in degrees Celsius", correct: true, feedback: "Correct. Temperature is measured on a continuous scale and can take any value in an interval, such as 21.4 °C." },
      { id: "d", text: "Postal code of a neighbourhood", feedback: "A postal code is a group label, even though it is written with digits. It is nominal categorical data." },
    ],
    explanation:
      "Numerical data are counts or measurements. Discrete numerical data come from counting and take separate values (number of siblings). Continuous numerical data come from measuring and can take any value in an interval (temperature). Jersey numbers and postal codes are labels, not quantities.",
  },
  {
    id: "sd-q4",
    type: "numeric",
    category: "Calculating the mean",
    prompt: "Find the mean of the dataset: $12,\\; 15,\\; 20,\\; 25,\\; 18$.",
    answer: 18,
    tolerance: 1e-6,
    placeholder: "Enter the mean",
    explanation:
      "Add all the values: $12 + 15 + 20 + 25 + 18 = 90$. There are 5 observations, so the mean is $\\dfrac{90}{5} = 18$.",
  },
  {
    id: "sd-q5",
    type: "numeric",
    category: "Calculating the median",
    prompt: "Find the median of the dataset: $7,\\; 2,\\; 9,\\; 4,\\; 11,\\; 6$.",
    answer: 6.5,
    tolerance: 1e-6,
    placeholder: "Enter the median",
    explanation:
      "Order the values first: $2,\\; 4,\\; 6,\\; 7,\\; 9,\\; 11$. There are 6 observations (an even number), so the median is the mean of the two middle values: $\\dfrac{6 + 7}{2} = 6.5$. Do not average the two middle values in the original, unordered list.",
  },
  {
    id: "sd-q6",
    type: "mc",
    category: "Mode",
    prompt: "What is the mode of the dataset $3,\\; 5,\\; 5,\\; 7,\\; 9,\\; 9,\\; 12$?",
    choices: [
      { id: "a", text: "$9$ only, because it is the largest repeated value", feedback: "Frequency matters, not size. Both 5 and 9 occur twice, which is the highest frequency." },
      { id: "b", text: "$5$ only, because it is the first repeated value", feedback: "The order of the list does not decide the mode. Both 5 and 9 tie for the highest frequency, so both are modes." },
      { id: "c", text: "$5$ and $9$ (two modes)", correct: true, feedback: "Correct. Both values occur twice, more often than any other value, so the dataset is bimodal." },
      { id: "d", text: "No mode, because not every value repeats", feedback: "A mode exists when at least one value repeats more often than the others. It does not need every value to repeat." },
    ],
    explanation:
      "Count the frequency of each value: 5 appears twice and 9 appears twice; 3, 7, and 12 appear once each. Two values tie for the highest frequency, so both 5 and 9 are modes. A dataset can have one mode, several modes, or no mode.",
  },
  {
    id: "sd-q7",
    type: "numeric",
    category: "Range",
    prompt: "Find the range of the dataset: $-4,\\; 7,\\; 2,\\; 10,\\; -1$.",
    answer: 14,
    tolerance: 1e-6,
    placeholder: "Enter the range",
    explanation:
      "The range is the maximum minus the minimum: $10 - (-4) = 10 + 4 = 14$. Subtracting a negative number adds its absolute value.",
  },
  {
    id: "sd-q8",
    type: "numeric",
    category: "Interquartile range",
    prompt: "Find the interquartile range of the ordered dataset $3,\\; 7,\\; 8,\\; 12,\\; 14,\\; 18,\\; 21,\\; 25$. Use the lesson's convention: Q1 is the median of the lower half and Q3 is the median of the upper half.",
    answer: 12,
    tolerance: 1e-6,
    placeholder: "Enter the IQR",
    explanation:
      "There are 8 observations, so split them into two halves of 4. Lower half: $3, 7, 8, 12$, so $Q1 = \\dfrac{7+8}{2} = 7.5$. Upper half: $14, 18, 21, 25$, so $Q3 = \\dfrac{18+21}{2} = 19.5$. Then $\\text{IQR} = Q3 - Q1 = 19.5 - 7.5 = 12$.",
  },
  {
    id: "sd-q9",
    type: "numeric",
    category: "Population variance",
    prompt: "Find the **population** variance of the dataset $2,\\; 4,\\; 6,\\; 8$. The mean is 5.",
    answer: 5,
    tolerance: 1e-6,
    placeholder: "Enter the population variance",
    explanation:
      "Deviations from the mean: $2-5=-3$, $4-5=-1$, $6-5=1$, $8-5=3$. Square them: $9, 1, 1, 9$. The sum is 20. For a population, divide by $N = 4$: $\\sigma^2 = \\dfrac{20}{4} = 5$. Dividing by $n-1=3$ would give the sample variance, not the population variance.",
  },
  {
    id: "sd-q10",
    type: "numeric",
    category: "Sample variance",
    prompt: "Find the **sample** variance of the dataset $1,\\; 3,\\; 5,\\; 7$. Round your answer to two decimal places.",
    answer: 6.67,
    tolerance: 0.006,
    placeholder: "Enter the sample variance",
    explanation:
      "The mean is $\\dfrac{1+3+5+7}{4} = 4$. Deviations: $-3, -1, 1, 3$. Squared deviations: $9, 1, 1, 9$, with sum 20. For a sample, divide by $n - 1 = 3$: $s^2 = \\dfrac{20}{3} \\approx 6.67$. Use $n-1$, not $n$, because these data are a sample.",
  },
  {
    id: "sd-q11",
    type: "mc",
    category: "IQR outlier fences",
    prompt: "For a dataset, $Q1 = 14$, $Q3 = 26$, and $\\text{IQR} = 12$. Which observation is a **potential outlier** according to the $1.5 \\times \\text{IQR}$ fences?",
    choices: [
      { id: "a", text: "$46$", correct: true, feedback: "Correct. The upper fence is $26 + 1.5(12) = 44$, and $46 > 44$, so 46 lies outside the fences." },
      { id: "b", text: "$44$", feedback: "44 is exactly on the upper fence. A potential outlier must lie outside the fences, not on a fence." },
      { id: "c", text: "$42$", feedback: "The fences are $-4$ and $44$. The value 42 lies between them, so it is not flagged." },
      { id: "d", text: "$-2$", feedback: "The lower fence is $14 - 1.5(12) = -4$. The value $-2$ is greater than $-4$, so it lies inside the fences." },
    ],
    explanation:
      "First find the fences: $\\text{lower fence} = Q1 - 1.5(\\text{IQR}) = 14 - 18 = -4$, and $\\text{upper fence} = Q3 + 1.5(\\text{IQR}) = 26 + 18 = 44$. Only 46 lies outside the fences. A value outside the fences is a potential outlier to investigate, not automatically an error.",
  },
  {
    id: "sd-q12",
    type: "numeric",
    category: "Reading a dot plot",
    prompt: "The dot plot shows a dataset. What is the median?",
    dataFigure: { kind: "dotplot", values: [2, 3, 3, 4, 4, 4, 5, 6, 6, 7] },
    answer: 4,
    tolerance: 1e-6,
    placeholder: "Enter the median",
    explanation:
      "Count the dots: there are 10 observations. The ordered values are $2, 3, 3, 4, 4, 4, 5, 6, 6, 7$. With 10 values, the median is the mean of the 5th and 6th values: $\\dfrac{4+4}{2} = 4$.",
  },
  {
    id: "sd-q13",
    type: "numeric",
    category: "Reading a box plot",
    prompt: "The box plot shows a dataset. One observation lies beyond the upper whisker. What is that potential outlier?",
    dataFigure: { kind: "boxplot", values: [12, 14, 15, 15, 16, 18, 20, 22, 24, 40] },
    answer: 40,
    tolerance: 1e-6,
    placeholder: "Enter the outlier value",
    explanation:
      "For these 10 values, $Q1 = 15$ and $Q3 = 22$, so $\\text{IQR} = 7$ and the upper fence is $22 + 1.5(7) = 32.5$. The value 40 is greater than 32.5, so it is plotted separately as a potential outlier. The upper whisker stops at 24, the largest value inside the fence.",
  },
  {
    id: "sd-q14",
    type: "mc",
    category: "Reading a histogram",
    prompt: "The histogram shows 16 observations in four equal-width bins. Which bin contains the most observations?",
    dataFigure: { kind: "histogram", values: [0, 0, 1, 1, 2, 2, 2, 2, 3, 3, 4, 4, 4, 6, 7, 8] },
    choices: [
      { id: "a", text: "0 to 2", feedback: "This bin contains 0, 0, 1, 1: four observations. Another bin has more." },
      { id: "b", text: "2 to 4", correct: true, feedback: "Correct. This bin contains 2, 2, 2, 2, 3, 3: six observations, the tallest bar." },
      { id: "c", text: "4 to 6", feedback: "This bin contains 4, 4, 4: three observations. The value 6 falls in the next bin, because each bin includes its left edge." },
      { id: "d", text: "6 to 8", feedback: "This last bin contains 6, 7, 8: three observations. It includes the maximum 8." },
    ],
    explanation:
      "With 16 observations, the histogram uses $\\lceil\\sqrt{16}\\rceil = 4$ equal-width bins from 0 to 8, so each bin has width 2. The bin from 2 to 4 contains 2, 2, 2, 2, 3, 3, which is 6 observations. The 4-to-6 bin contains 4, 4, 4 (3 observations), and the final 6-to-8 bin includes 8 and contains 6, 7, 8 (3 observations).",
  },
  {
    id: "sd-q15",
    type: "mc",
    category: "Comparing datasets",
    prompt: "Dataset A is $4, 5, 6, 7, 8$. Dataset B is $1, 1, 6, 11, 11$. Which statement is true?",
    choices: [
      { id: "a", text: "Both datasets have mean 6, but B has a larger standard deviation.", correct: true, feedback: "Correct. Both sums are 30 over 5 values, so both means are 6. B's values sit farther from 6, so its standard deviation is larger." },
      { id: "b", text: "B has a larger mean than A because it contains larger values.", feedback: "Check the sums: B has $1+1+6+11+11 = 30$, the same total as A, so both means are 6." },
      { id: "c", text: "A has a larger interquartile range than B.", feedback: "A has IQR 3 and B has IQR 10. B is more spread out in its middle half." },
      { id: "d", text: "Both datasets have the same range.", feedback: "A ranges from 4 to 8 (range 4). B ranges from 1 to 11 (range 10). Their ranges differ." },
    ],
    explanation:
      "A has sum 30 and mean 6; B also has sum 30 and mean 6. Both have median 6. However, B's observations are farther from the center on average: $1, 1, 6, 11, 11$ has range 10 and IQR 10, while A has range 4 and IQR 3. B therefore has the larger standard deviation. Equal means do not mean equal distributions.",
  },
  {
    id: "sd-q16",
    type: "mc",
    category: "Distribution shape",
    prompt: "A dataset of commute times has many short trips and a few very long trips, so its dot plot has a long tail to the right. Which statement is best?",
    choices: [
      { id: "a", text: "The distribution is right-skewed. The mean is typically greater than the median, but this is not guaranteed.", correct: true, feedback: "Correct. A long right tail usually pulls the mean above the median, but the relationship is a typical pattern, not an absolute rule." },
      { id: "b", text: "The distribution is left-skewed. The mean is typically less than the median.", feedback: "A left tail points toward smaller values. Here the long tail points to the right, toward the few very long trips." },
      { id: "c", text: "The distribution is symmetric. The mean and median are always equal.", feedback: "A symmetric distribution has roughly matching left and right sides. This dataset has a long right tail, so it is not symmetric." },
      { id: "d", text: "The distribution is uniform. Every value occurs equally often.", feedback: "A uniform distribution has no obvious peak or tail. This dataset has many short trips clustered at the low end and a long right tail." },
    ],
    explanation:
      "A long tail on the right describes a right-skewed (positively skewed) distribution. Extreme large values typically pull the mean upward, so the mean is often greater than the median. This is a common pattern, not an absolute rule: always inspect the distribution itself rather than assuming the ordering of mean and median.",
  },
];
