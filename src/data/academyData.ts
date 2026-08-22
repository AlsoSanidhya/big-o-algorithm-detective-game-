import { AcademyLesson, ExamQuestion } from '../types';

export const ACADEMY_LESSONS: AcademyLesson[] = [
  {
    id: 1,
    code: '01',
    title: 'ALGORITHM ANALYSIS',
    subtitle: 'Understanding Computational Scaling',
    conceptTag: 'FOUNDATIONS',
    explanation: 'Algorithm analysis studies how efficiently an algorithm performs as its input grows.',
    snippet: '// Measuring execution growth as dataset n scales',
    detailedNotes: [
      'Small inputs execute almost instantaneously on modern hardware.',
      'As data scales from tens to millions of items, poor algorithms experience massive slowdowns.',
      'Analysis allows us to predict bottlenecks before writing production code.'
    ],
    question: {
      prompt: 'Why do we analyze algorithms?',
      options: [
        { id: 'A', label: 'A', text: 'To make code longer' },
        { id: 'B', label: 'B', text: 'To understand how efficiently it scales' },
        { id: 'C', label: 'C', text: 'To increase file size' },
        { id: 'D', label: 'D', text: 'To make programs slower' }
      ],
      correctOptionId: 'B',
      explanation: 'Analyzing algorithms reveals how time and memory requirements scale as input size grows, ensuring programs remain performant.',
      wrongExplanation: 'Algorithm analysis is not about lengthening code or slowing programs down; it focuses on understanding how efficiently algorithms scale.'
    },
    xpReward: 50,
  },
  {
    id: 2,
    code: '02',
    title: 'WHAT IS BIG-O?',
    subtitle: 'Asymptotic Growth Notation',
    conceptTag: 'NOTATION',
    explanation: "Big-O describes how an algorithm's work grows as the input size increases.",
    snippet: 'f(n) -> Classifies the growth curve as n -> infinity',
    detailedNotes: [
      'Exact execution time depends on CPU clock speed and hardware variations.',
      'Big-O filters out hardware noise to focus on the underlying mathematical growth rate.',
      'We focus on dominant high-order terms as input size n grows large.'
    ],
    question: {
      prompt: 'If input grows and the amount of work grows proportionally, which notation represents this?',
      options: [
        { id: 'A', label: 'A', text: 'O(1) — Constant' },
        { id: 'B', label: 'B', text: 'O(n) — Linear' },
        { id: 'C', label: 'C', text: 'O(log n) — Logarithmic' },
        { id: 'D', label: 'D', text: 'O(n²) — Quadratic' }
      ],
      correctOptionId: 'B',
      explanation: 'When work increases in direct 1-to-1 proportion with input size (doubling input doubles work), it is Linear time, denoted as O(n).',
      wrongExplanation: 'In O(1) work remains unchanged, while in O(n²) work quadruples when input doubles. Proportional 1-to-1 growth is O(n) Linear.'
    },
    xpReward: 50,
  },
  {
    id: 3,
    code: '03',
    title: 'O(1) — CONSTANT',
    subtitle: 'Invariant Execution Time',
    conceptTag: 'O(1)',
    explanation: 'O(1) describes operations where work remains approximately constant as input grows.',
    snippet: 'const value = array[0]; // Constant lookup',
    detailedNotes: [
      'Array indexing by memory offset is always O(1).',
      'Pushing/popping from the tail of an array takes O(1) time.',
      'Whether the array has 10 items or 1,000,000 items, execution steps stay fixed.'
    ],
    question: {
      prompt: 'Which complexity remains approximately constant as input grows?',
      options: [
        { id: 'A', label: 'A', text: 'O(n) — Linear' },
        { id: 'B', label: 'B', text: 'O(1) — Constant' },
        { id: 'C', label: 'C', text: 'O(log n) — Logarithmic' },
        { id: 'D', label: 'D', text: 'O(n²) — Quadratic' }
      ],
      correctOptionId: 'B',
      explanation: 'O(1) Constant complexity means runtime remains invariant regardless of how large the input array becomes.',
      wrongExplanation: 'Only O(1) remains constant as input grows; O(n), O(log n), and O(n²) all increase operations as n increases.'
    },
    xpReward: 50,
  },
  {
    id: 4,
    code: '04',
    title: 'O(log n) — LOGARITHMIC',
    subtitle: 'Repeated Problem Reduction',
    conceptTag: 'O(log n)',
    explanation: 'The problem becomes smaller by a factor at each step, cutting remaining workload in half repeatedly.',
    snippet: 'Search space: 100% -> 50% -> 25% -> 12.5% ...',
    detailedNotes: [
      'Repeatedly dividing a search space of 1,000,000 items takes only ~20 checks!',
      'Logarithms are the inverse of exponentiation (log₂ 1024 = 10).',
      'Doubling input size adds only ONE single extra operation step.'
    ],
    question: {
      prompt: 'Which complexity represents repeated reduction/division of the problem?',
      options: [
        { id: 'A', label: 'A', text: 'O(n) — Linear' },
        { id: 'B', label: 'B', text: 'O(2ⁿ) — Exponential' },
        { id: 'C', label: 'C', text: 'O(log n) — Logarithmic' },
        { id: 'D', label: 'D', text: 'O(1) — Constant' }
      ],
      correctOptionId: 'C',
      explanation: 'Repeatedly cutting the search space or problem in half at each step produces Logarithmic growth: O(log n).',
      wrongExplanation: 'Repeated division of problem size is the fundamental hallmark of Logarithmic O(log n) growth.'
    },
    xpReward: 50,
  },
  {
    id: 5,
    code: '05',
    title: 'O(n) — LINEAR',
    subtitle: 'Proportional Single-Pass Work',
    conceptTag: 'O(n)',
    explanation: 'Work grows proportionally with input. A single loop iterating through all n elements performs n steps.',
    snippet: `for (int i = 0; i < n; i++) {\n    process();\n}`,
    detailedNotes: [
      'Scanning an unsorted array to find an element takes O(n) time.',
      'Summing all numbers in a list of size n takes O(n).',
      'n = 5 -> 5 ops | n = 10 -> 10 ops | n = 20 -> 20 ops.'
    ],
    question: {
      prompt: 'What is the complexity of a single loop running from 0 to n?',
      options: [
        { id: 'A', label: 'A', text: 'O(1) — Constant' },
        { id: 'B', label: 'B', text: 'O(n) — Linear' },
        { id: 'C', label: 'C', text: 'O(n²) — Quadratic' },
        { id: 'D', label: 'D', text: 'O(2ⁿ) — Exponential' }
      ],
      correctOptionId: 'B',
      explanation: 'Executing 1 operation for each of the n items produces exactly n operations: O(n) Linear Time.',
      wrongExplanation: 'A loop running n times executes proportional to n, making it O(n) Linear.'
    },
    xpReward: 50,
  },
  {
    id: 6,
    code: '06',
    title: 'O(n log n) — LINEARITHMIC',
    subtitle: 'Linear Work Across Logarithmic Levels',
    conceptTag: 'O(n log n)',
    explanation: 'Work combines linear growth (n) with logarithmic hierarchical levels (log n). This growth pattern appears in efficient comparison-based sorting algorithms.',
    snippet: 'n items processed across log n recursive levels = n * log n',
    detailedNotes: [
      'Efficient sorting algorithms (like Merge Sort & Quick Sort) operate in O(n log n).',
      'Much faster than O(n²); slightly slower than pure linear O(n).',
      'For n = 1,000,000: n log₂ n is ~20,000,000 ops, whereas n² is 1,000,000,000,000!'
    ],
    question: {
      prompt: 'Which notation represents linearithmic growth?',
      options: [
        { id: 'A', label: 'A', text: 'O(log n) — Logarithmic' },
        { id: 'B', label: 'B', text: 'O(n) — Linear' },
        { id: 'C', label: 'C', text: 'O(n log n) — Linearithmic' },
        { id: 'D', label: 'D', text: 'O(n²) — Quadratic' }
      ],
      correctOptionId: 'C',
      explanation: 'Combining linear work across log n levels is Linearithmic: O(n log n).',
      wrongExplanation: 'Linearithmic is the formal term for n × log n, denoted as O(n log n).'
    },
    xpReward: 50,
  },
  {
    id: 7,
    code: '07',
    title: 'O(n²) — QUADRATIC',
    subtitle: 'Nested Loop Pairwise Growth',
    conceptTag: 'O(n²)',
    explanation: 'Every item interacts with many other items, causing work to grow roughly with n × n = n².',
    snippet: `for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        process();\n    }\n}`,
    detailedNotes: [
      'n = 3 -> 3 × 3 = 9 ops | n = 5 -> 5 × 5 = 25 ops | n = 10 -> 10 × 10 = 100 ops.',
      'Comparing all pairs in a collection (e.g. Bubble Sort) is O(n²).',
      'For n = 10,000, operations explode to 100,000,000!'
    ],
    question: {
      prompt: 'What is the complexity of two nested loops where both loop n times?',
      options: [
        { id: 'A', label: 'A', text: 'O(2n)' },
        { id: 'B', label: 'B', text: 'O(n log n)' },
        { id: 'C', label: 'C', text: 'O(n²) — Quadratic' },
        { id: 'D', label: 'D', text: 'O(2ⁿ) — Exponential' }
      ],
      correctOptionId: 'C',
      explanation: 'Multiplying outer loop (n iterations) by inner loop (n iterations) yields n × n = O(n²) Quadratic complexity.',
      wrongExplanation: 'Nested loops multiply iterations (n × n = n²), making the complexity O(n²) Quadratic.'
    },
    xpReward: 50,
  },
  {
    id: 8,
    code: '08',
    title: 'O(2ⁿ) — EXPONENTIAL',
    subtitle: 'Combinatorial Branching Multiplication',
    conceptTag: 'O(2ⁿ)',
    explanation: 'Each additional input can multiply the number of possibilities, causing operations to double with every increment of n.',
    snippet: '1 -> 2 -> 4 -> 8 -> 16 -> 32 -> 64 ...',
    detailedNotes: [
      'Classic examples include naive recursive Fibonacci or generating power sets.',
      'At n = 30, operations exceed 1,000,000,000.',
      'Exponential growth quickly becomes computationally impossible for moderate n.'
    ],
    question: {
      prompt: 'Which notation represents exponential growth where work doubles with each +1 to n?',
      options: [
        { id: 'A', label: 'A', text: 'O(n) — Linear' },
        { id: 'B', label: 'B', text: 'O(n²) — Quadratic' },
        { id: 'C', label: 'C', text: 'O(2ⁿ) — Exponential' },
        { id: 'D', label: 'D', text: 'O(1) — Constant' }
      ],
      correctOptionId: 'C',
      explanation: 'When incrementing input size from n to n+1 doubles operations (2ⁿ⁺¹ = 2 × 2ⁿ), the growth is Exponential: O(2ⁿ).',
      wrongExplanation: 'Doubling operations for each additional input item is the defining characteristic of O(2ⁿ) Exponential growth.'
    },
    xpReward: 50,
  },
];

export const ACADEMY_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    prompt: 'You lookup an element in an array using an index: array[42]. What is the time complexity?',
    options: [
      { id: 'A', label: 'A', text: 'O(n) — Linear' },
      { id: 'B', label: 'B', text: 'O(1) — Constant' },
      { id: 'C', label: 'C', text: 'O(log n) — Logarithmic' },
      { id: 'D', label: 'D', text: 'O(n²) — Quadratic' }
    ],
    correctOptionId: 'B',
    explanation: 'Direct array index lookup computes the target memory address in one arithmetic step: O(1) Constant.'
  },
  {
    id: 2,
    prompt: 'An algorithm repeatedly divides its remaining search area in half until finding the item. What is its growth rate?',
    options: [
      { id: 'A', label: 'A', text: 'O(log n) — Logarithmic' },
      { id: 'B', label: 'B', text: 'O(n) — Linear' },
      { id: 'C', label: 'C', text: 'O(n log n) — Linearithmic' },
      { id: 'D', label: 'D', text: 'O(2ⁿ) — Exponential' }
    ],
    correctOptionId: 'A',
    explanation: 'Repeated halving reduces problem size in logarithmic steps: O(log n) Logarithmic.'
  },
  {
    id: 3,
    prompt: 'Analyze this code snippet to determine its Big-O time complexity:',
    codeSnippet: `function printAll(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    console.log(arr[i]);\n  }\n}`,
    options: [
      { id: 'A', label: 'A', text: 'O(1) — Constant' },
      { id: 'B', label: 'B', text: 'O(n) — Linear' },
      { id: 'C', label: 'C', text: 'O(n²) — Quadratic' },
      { id: 'D', label: 'D', text: 'O(log n) — Logarithmic' }
    ],
    correctOptionId: 'B',
    explanation: 'The single loop touches each item in the array of length n once: O(n) Linear.'
  },
  {
    id: 4,
    prompt: 'Which of the following algorithm complexities is the MOST efficient for large values of n?',
    options: [
      { id: 'A', label: 'A', text: 'O(n²) — Quadratic' },
      { id: 'B', label: 'B', text: 'O(n log n) — Linearithmic' },
      { id: 'C', label: 'C', text: 'O(log n) — Logarithmic' },
      { id: 'D', label: 'D', text: 'O(n) — Linear' }
    ],
    correctOptionId: 'C',
    explanation: 'O(log n) grows far slower than O(n), O(n log n), and O(n²).'
  },
  {
    id: 5,
    prompt: 'Analyze this nested loop code snippet:',
    codeSnippet: `function findPairs(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = 0; j < arr.length; j++) {\n      process(arr[i], arr[j]);\n    }\n  }\n}`,
    options: [
      { id: 'A', label: 'A', text: 'O(n log n) — Linearithmic' },
      { id: 'B', label: 'B', text: 'O(2n)' },
      { id: 'C', label: 'C', text: 'O(n²) — Quadratic' },
      { id: 'D', label: 'D', text: 'O(2ⁿ) — Exponential' }
    ],
    correctOptionId: 'C',
    explanation: 'Outer loop runs n times and inner loop runs n times for each outer iteration: n × n = O(n²) Quadratic.'
  },
  {
    id: 6,
    prompt: 'Efficient comparison-based sorting algorithms divide data into log n levels and do n work per level. What is their complexity?',
    options: [
      { id: 'A', label: 'A', text: 'O(n log n) — Linearithmic' },
      { id: 'B', label: 'B', text: 'O(log n) — Logarithmic' },
      { id: 'C', label: 'C', text: 'O(n²) — Quadratic' },
      { id: 'D', label: 'D', text: 'O(2ⁿ) — Exponential' }
    ],
    correctOptionId: 'A',
    explanation: 'n work across log n levels produces O(n log n) Linearithmic complexity.'
  },
  {
    id: 7,
    prompt: 'A naive recursive function creates 2 branch calls for every step of n, causing operations to double with each +1 to n. What is its complexity?',
    options: [
      { id: 'A', label: 'A', text: 'O(n²) — Quadratic' },
      { id: 'B', label: 'B', text: 'O(2ⁿ) — Exponential' },
      { id: 'C', label: 'C', text: 'O(n log n) — Linearithmic' },
      { id: 'D', label: 'D', text: 'O(n) — Linear' }
    ],
    correctOptionId: 'B',
    explanation: 'Doubling operations for each increment in input size is Exponential: O(2ⁿ).'
  },
  {
    id: 8,
    prompt: 'Rank these 6 complexities in order from FASTEST (most efficient) to SLOWEST (least efficient):',
    options: [
      { id: 'A', label: 'A', text: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)' },
      { id: 'B', label: 'B', text: 'O(1) < O(n) < O(log n) < O(n log n) < O(n²) < O(2ⁿ)' },
      { id: 'C', label: 'C', text: 'O(log n) < O(1) < O(n) < O(n²) < O(n log n) < O(2ⁿ)' },
      { id: 'D', label: 'D', text: 'O(1) < O(log n) < O(n log n) < O(n) < O(n²) < O(2ⁿ)' }
    ],
    correctOptionId: 'A',
    explanation: 'The standard Big-O growth hierarchy is: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).'
  }
];
