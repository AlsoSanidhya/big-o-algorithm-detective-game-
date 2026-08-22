import { AcademyLesson, ExamQuestion } from '../types';

export const ACADEMY_LESSONS: AcademyLesson[] = [
  {
    id: 1,
    code: '01',
    title: 'ALGORITHM ANALYSIS',
    subtitle: 'Understanding Computational Scaling',
    conceptTag: 'FOUNDATIONS',
    explanation: 'Algorithm analysis is the process of studying how much time and resources an algorithm needs as its input grows.',
    detailedNotes: [
      'Small inputs execute almost instantaneously on modern hardware.',
      'As data scales from tens to millions of items, poor algorithms experience massive slowdowns.',
      'Analysis allows us to predict bottlenecks before writing production code.'
    ],
    question: {
      prompt: 'Why do we analyze algorithms?',
      options: [
        { id: 'A', label: 'A', text: 'To make code look longer' },
        { id: 'B', label: 'B', text: 'To understand how efficiently it scales' },
        { id: 'C', label: 'C', text: 'To increase file size' },
        { id: 'D', label: 'D', text: 'To make programs use more memory' }
      ],
      correctOptionId: 'B',
      explanation: 'Analyzing algorithms reveals how time and memory requirements grow as the dataset scales, ensuring software stays fast and reliable.',
      wrongExplanation: 'Algorithm analysis is not about code length or memory bloating; it focuses purely on predicting how efficiently code scales under larger inputs.'
    },
    xpReward: 50,
  },
  {
    id: 2,
    code: '02',
    title: 'WHAT IS BIG-O?',
    subtitle: 'Asymptotic Growth vs Exact Seconds',
    conceptTag: 'NOTATION',
    explanation: 'Big-O describes how the work of an algorithm grows as input size increases.',
    detailedNotes: [
      'Exact execution time depends on CPU clock speed, compiler optimizations, and background tasks.',
      'Big-O filters out hardware noise to classify the pure mathematical growth curve.',
      'We focus on high-order terms as input size (n) approaches infinity.'
    ],
    question: {
      prompt: 'If the input doubles and the work also roughly doubles, which growth pattern is this?',
      options: [
        { id: 'A', label: 'A', text: 'O(1) - Constant' },
        { id: 'B', label: 'B', text: 'O(n) - Linear' },
        { id: 'C', label: 'C', text: 'O(log n) - Logarithmic' },
        { id: 'D', label: 'D', text: 'O(n²) - Quadratic' }
      ],
      correctOptionId: 'B',
      explanation: 'When work increases in direct 1-to-1 proportion with input size (doubling input doubles work), the growth rate is Linear, denoted as O(n).',
      wrongExplanation: 'In O(1) work never changes, in O(log n) work grows very slowly, and in O(n²) doubling input quadruples work. Doubling input and work is strictly Linear O(n).'
    },
    xpReward: 50,
  },
  {
    id: 3,
    code: '03',
    title: 'O(1) CONSTANT TIME',
    subtitle: 'Instant Direct Access',
    conceptTag: 'O(1)',
    explanation: 'O(1) describes operations that execute in the exact same fixed number of steps regardless of how large the input grows.',
    snippet: 'const value = array[0]; // Instant lookup',
    detailedNotes: [
      'Array indexing by memory offset is always O(1).',
      'Pushing/popping from the tail of an array takes O(1) time.',
      'Whether the array has 10 items or 10,000,000 items, runtime remains fixed.'
    ],
    question: {
      prompt: 'An algorithm takes the exact same number of operations regardless of array size. What is its time complexity?',
      options: [
        { id: 'A', label: 'A', text: 'O(n)' },
        { id: 'B', label: 'B', text: 'O(1)' },
        { id: 'C', label: 'C', text: 'O(log n)' },
        { id: 'D', label: 'D', text: 'O(n²)' }
      ],
      correctOptionId: 'B',
      explanation: 'O(1) Constant Time means the execution steps remain invariant regardless of the input size n.',
      wrongExplanation: 'Any complexity depending on n changes with input size. Only O(1) executes in constant fixed time.'
    },
    xpReward: 50,
  },
  {
    id: 4,
    code: '04',
    title: 'O(log n) LOGARITHMIC TIME',
    subtitle: 'Repeated Problem Halving',
    conceptTag: 'O(log n)',
    explanation: 'The problem gets smaller by a factor each step. By dividing the remaining workload in half at each iteration, operations grow extremely slowly.',
    detailedNotes: [
      'Repeatedly dividing a search space of 1,000,000 items takes only ~20 checks!',
      'Logarithms are the inverse of exponentiation (log₂ 1024 = 10).',
      'Doubling input size adds only ONE extra operation step.'
    ],
    question: {
      prompt: 'Which growth pattern repeatedly reduces the problem size by a constant factor (such as halving)?',
      options: [
        { id: 'A', label: 'A', text: 'O(n)' },
        { id: 'B', label: 'B', text: 'O(2ⁿ)' },
        { id: 'C', label: 'C', text: 'O(log n)' },
        { id: 'D', label: 'D', text: 'O(1)' }
      ],
      correctOptionId: 'C',
      explanation: 'Repeatedly cutting the search space or problem in half at each step produces Logarithmic growth O(log n).',
      wrongExplanation: 'O(n) processes items one-by-one, while O(2ⁿ) explodes outward. Halving the problem at each stage is the hallmark of O(log n).'
    },
    xpReward: 50,
  },
  {
    id: 5,
    code: '05',
    title: 'O(n) LINEAR TIME',
    subtitle: 'Direct Proportional Work',
    conceptTag: 'O(n)',
    explanation: 'Work grows proportionally with input. A single loop iterating through all n elements performs n fundamental steps.',
    snippet: `for (int i = 0; i < n; i++) {\n    process(array[i]);\n}`,
    detailedNotes: [
      'Scanning an unsorted array to find an element takes O(n) worst-case time.',
      'Summing all numbers in a list of size n takes O(n).',
      'If n=1,000, operations=1,000. If n=10,000, operations=10,000.'
    ],
    question: {
      prompt: 'If an algorithm iterates through every element of a list of size n once, what is its complexity?',
      options: [
        { id: 'A', label: 'A', text: 'O(1)' },
        { id: 'B', label: 'B', text: 'O(n)' },
        { id: 'C', label: 'C', text: 'O(n²)' },
        { id: 'D', label: 'D', text: 'O(2ⁿ)' }
      ],
      correctOptionId: 'B',
      explanation: 'Touching every item in an n-element collection once performs exactly n iterations, which is O(n) Linear Time.',
      wrongExplanation: 'Touching each item once scales 1-to-1 with list size n, making it linear O(n), not constant O(1) or quadratic O(n²).'
    },
    xpReward: 50,
  },
  {
    id: 6,
    code: '06',
    title: 'O(n log n) LINEARITHMIC TIME',
    subtitle: 'Divide & Conquer Multi-Level Work',
    conceptTag: 'O(n log n)',
    explanation: 'Work combines dividing the problem into logarithmic levels (log n) and doing linear work (n) across each level.',
    detailedNotes: [
      'Optimal comparison-based sorting algorithms (like Merge Sort & Quick Sort) operate in O(n log n).',
      'Much faster than O(n²); slightly slower than pure linear O(n).',
      'For n = 1,000,000, n log₂ n is ~20,000,000 operations, whereas n² is 1,000,000,000,000!'
    ],
    question: {
      prompt: 'Which complexity represents doing linear work across logarithmic levels (characteristic of efficient sorting)?',
      options: [
        { id: 'A', label: 'A', text: 'O(log n)' },
        { id: 'B', label: 'B', text: 'O(n)' },
        { id: 'C', label: 'C', text: 'O(n log n)' },
        { id: 'D', label: 'D', text: 'O(n²)' }
      ],
      correctOptionId: 'C',
      explanation: 'Multiplying n items by log n hierarchical levels yields O(n log n) Linearithmic complexity.',
      wrongExplanation: 'Doing n work across log n stages combines into n × log n = O(n log n).'
    },
    xpReward: 50,
  },
  {
    id: 7,
    code: '07',
    title: 'O(n²) QUADRATIC TIME',
    subtitle: 'Nested Pairwise Iterations',
    conceptTag: 'O(n²)',
    explanation: 'Every item interacts with many other items, causing work to grow roughly with n × n = n².',
    snippet: `for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        process(i, j);\n    }\n}`,
    detailedNotes: [
      'Two nested loops each running from 0 to n result in n² total iterations.',
      'Comparing all pairs in a collection (e.g. Bubble Sort, naive duplicate checks) is O(n²).',
      'For n = 10,000, operations reach 100,000,000!'
    ],
    question: {
      prompt: 'What is the time complexity of two nested loops where both loop n times?',
      options: [
        { id: 'A', label: 'A', text: 'O(2n)' },
        { id: 'B', label: 'B', text: 'O(n log n)' },
        { id: 'C', label: 'C', text: 'O(n²)' },
        { id: 'D', label: 'D', text: 'O(2ⁿ)' }
      ],
      correctOptionId: 'C',
      explanation: 'Multiplying outer loop (n iterations) by inner loop (n iterations) yields n × n = O(n²) Quadratic complexity.',
      wrongExplanation: 'Nested loops multiply iterations (n × n = n²). Sequential loops add (n + n = 2n = O(n)). Therefore nested loops are O(n²).'
    },
    xpReward: 50,
  },
  {
    id: 8,
    code: '08',
    title: 'O(2ⁿ) EXPONENTIAL TIME',
    subtitle: 'Combinatorial Branching Explosion',
    conceptTag: 'O(2ⁿ)',
    explanation: 'Each additional input causes the total operations to multiply. Exponential growth becomes computationally infeasible extremely quickly.',
    detailedNotes: [
      'Classic examples include naive recursive Fibonacci or generating all subsets of a set.',
      'At n = 30, operations exceed 1,000,000,000.',
      'At n = 100, 2¹⁰⁰ exceeds the estimated number of atoms in the observable universe!'
    ],
    question: {
      prompt: 'Adding just 1 to the input size doubles the total operations required. What complexity is this?',
      options: [
        { id: 'A', label: 'A', text: 'O(n)' },
        { id: 'B', label: 'B', text: 'O(n²)' },
        { id: 'C', label: 'C', text: 'O(2ⁿ)' },
        { id: 'D', label: 'D', text: 'O(1)' }
      ],
      correctOptionId: 'C',
      explanation: 'When incrementing input size from n to n+1 doubles operations (2ⁿ⁺¹ = 2 × 2ⁿ), the growth is Exponential O(2ⁿ).',
      wrongExplanation: 'In O(n) adding 1 adds 1 operation. In O(2ⁿ) each additional item doubles all prior possibilities.'
    },
    xpReward: 50,
  },
];

export const ACADEMY_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    prompt: 'You lookup an element in an array using an index: array[42]. What is the time complexity?',
    options: [
      { id: 'A', label: 'A', text: 'O(n)' },
      { id: 'B', label: 'B', text: 'O(1)' },
      { id: 'C', label: 'C', text: 'O(log n)' },
      { id: 'D', label: 'D', text: 'O(n²)' }
    ],
    correctOptionId: 'B',
    explanation: 'Direct array index lookup computes the target memory address in one arithmetic step: O(1).'
  },
  {
    id: 2,
    prompt: 'An algorithm repeatedly divides its remaining search area in half until finding the item. What is its growth rate?',
    options: [
      { id: 'A', label: 'A', text: 'O(log n)' },
      { id: 'B', label: 'B', text: 'O(n)' },
      { id: 'C', label: 'C', text: 'O(n log n)' },
      { id: 'D', label: 'D', text: 'O(2ⁿ)' }
    ],
    correctOptionId: 'A',
    explanation: 'Repeated halving reduces problem size in logarithmic steps: O(log n).'
  },
  {
    id: 3,
    prompt: 'Analyze this code snippet to determine its Big-O time complexity:',
    codeSnippet: `function printAll(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    console.log(arr[i]);\n  }\n}`,
    options: [
      { id: 'A', label: 'A', text: 'O(1)' },
      { id: 'B', label: 'B', text: 'O(n)' },
      { id: 'C', label: 'C', text: 'O(n²)' },
      { id: 'D', label: 'D', text: 'O(log n)' }
    ],
    correctOptionId: 'B',
    explanation: 'The single loop touches each item in the array of length n once: O(n).'
  },
  {
    id: 4,
    prompt: 'Which of the following algorithm complexities is the MOST efficient for large values of n?',
    options: [
      { id: 'A', label: 'A', text: 'O(n²)' },
      { id: 'B', label: 'B', text: 'O(n log n)' },
      { id: 'C', label: 'C', text: 'O(log n)' },
      { id: 'D', label: 'D', text: 'O(n)' }
    ],
    correctOptionId: 'C',
    explanation: 'O(log n) grows far slower than O(n), O(n log n), and O(n²).'
  },
  {
    id: 5,
    prompt: 'Analyze this nested loop code snippet:',
    codeSnippet: `function findPairs(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = 0; j < arr.length; j++) {\n      compare(arr[i], arr[j]);\n    }\n  }\n}`,
    options: [
      { id: 'A', label: 'A', text: 'O(n log n)' },
      { id: 'B', label: 'B', text: 'O(2n)' },
      { id: 'C', label: 'C', text: 'O(n²)' },
      { id: 'D', label: 'D', text: 'O(2ⁿ)' }
    ],
    correctOptionId: 'C',
    explanation: 'Outer loop runs n times and inner loop runs n times for each outer iteration: n × n = O(n²).'
  },
  {
    id: 6,
    prompt: 'Efficient comparison-based sorting algorithms (like Merge Sort) divide data into log n levels and do n work per level. What is their complexity?',
    options: [
      { id: 'A', label: 'A', text: 'O(n log n)' },
      { id: 'B', label: 'B', text: 'O(log n)' },
      { id: 'C', label: 'C', text: 'O(n²)' },
      { id: 'D', label: 'D', text: 'O(2ⁿ)' }
    ],
    correctOptionId: 'A',
    explanation: 'n work across log n levels produces O(n log n) Linearithmic complexity.'
  },
  {
    id: 7,
    prompt: 'A naive recursive function creates 2 branch calls for every step of n, causing operations to double with each +1 to n. What is its complexity?',
    options: [
      { id: 'A', label: 'A', text: 'O(n²)' },
      { id: 'B', label: 'B', text: 'O(2ⁿ)' },
      { id: 'C', label: 'C', text: 'O(n log n)' },
      { id: 'D', label: 'D', text: 'O(n)' }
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
