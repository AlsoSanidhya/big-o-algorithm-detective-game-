import { MissionModule, PlayerStats } from '../types';

export const INITIAL_PLAYER_STATS: PlayerStats = {
  rank: 'ROOKIE DETECTIVE',
  level: 1,
  currentXp: 175,
  nextLevelXp: 500,
  streak: 0,
  badges: 0,
  conceptsMastered: 0,
  totalConcepts: 6,
  casesSolved: 0,
  totalCases: 8,
  bestStreak: 0,
  overallMastery: 0,
};

export const MISSION_MODULES: MissionModule[] = [
  {
    id: 'academy',
    title: 'DETECTIVE ACADEMY',
    category: 'LEARN',
    description: 'Learn Big-O from the ground up.',
    status: 'unlocked',
    iconName: 'academy',
    actionScreen: 'academy',
  },
  {
    id: 'case-files',
    title: 'CASE FILES',
    category: 'TRAINING',
    description: 'Analyze code snippets and identify their complexity.',
    status: 'unlocked',
    progress: {
      current: 0,
      total: 8,
    },
    iconName: 'cases',
    actionScreen: 'cases',
  },
  {
    id: 'growth-arena',
    title: 'GROWTH ARENA',
    category: 'VISUAL LAB',
    description: 'Watch complexity curves compete as input grows.',
    status: 'locked',
    iconName: 'arena',
    actionScreen: 'growth-arena',
  },
  {
    id: 'algorithm-detective',
    title: 'ALGORITHM DETECTIVE',
    category: 'CHALLENGE MODE',
    description: 'Put your knowledge to the test.',
    status: 'locked',
    iconName: 'detective',
    actionScreen: 'challenge',
  },
  {
    id: 'complexity-boss',
    title: 'COMPLEXITY BOSS',
    category: 'FINAL MISSION',
    description: 'Survive the rapid-fire complexity challenge.',
    status: 'locked',
    iconName: 'boss',
    actionScreen: 'boss',
  },
];

export interface ComplexityStripItem {
  notation: string;
  name: string;
  category: string;
  accentColor: string;
  glowColor: string;
  bgGlow: string;
}

export const BIG_O_CONCEPTS: ComplexityStripItem[] = [
  {
    notation: 'O(1)',
    name: 'Constant',
    category: 'Instant',
    accentColor: 'text-emerald-400',
    glowColor: 'border-emerald-500/30',
    bgGlow: 'bg-emerald-500/10',
  },
  {
    notation: 'O(log n)',
    name: 'Logarithmic',
    category: 'Sub-linear',
    accentColor: 'text-cyan-300',
    glowColor: 'border-cyan-400/30',
    bgGlow: 'bg-cyan-500/10',
  },
  {
    notation: 'O(n)',
    name: 'Linear',
    category: 'Proportional',
    accentColor: 'text-sky-400',
    glowColor: 'border-sky-500/30',
    bgGlow: 'bg-sky-500/10',
  },
  {
    notation: 'O(n log n)',
    name: 'Linearithmic',
    category: 'Divide & Conquer',
    accentColor: 'text-violet-400',
    glowColor: 'border-violet-500/30',
    bgGlow: 'bg-violet-500/10',
  },
  {
    notation: 'O(n²)',
    name: 'Quadratic',
    category: 'Nested Loops',
    accentColor: 'text-amber-400',
    glowColor: 'border-amber-500/30',
    bgGlow: 'bg-amber-500/10',
  },
  {
    notation: 'O(2ⁿ)',
    name: 'Exponential',
    category: 'Combinatorial',
    accentColor: 'text-rose-400',
    glowColor: 'border-rose-500/30',
    bgGlow: 'bg-rose-500/10',
  },
];
