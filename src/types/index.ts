export type ComplexityClass = 
  | 'O(1)' 
  | 'O(log n)' 
  | 'O(n)' 
  | 'O(n log n)' 
  | 'O(n^2)' 
  | 'O(2^n)';

export type ScreenId = 'dashboard' | 'academy' | 'cases' | 'growth-arena' | 'challenge' | 'boss';

export interface PlayerStats {
  rank: string;
  level: number;
  currentXp: number;
  nextLevelXp: number;
  streak: number;
  badges: number;
  conceptsMastered: number;
  totalConcepts: number;
  casesSolved: number;
  totalCases: number;
  bestStreak: number;
  overallMastery: number; // 0 - 100
}

export type ModuleStatus = 'unlocked' | 'locked' | 'completed';

export interface MissionModule {
  id: string;
  title: string;
  category: string;
  description: string;
  status: ModuleStatus;
  progress?: {
    current: number;
    total: number;
  };
  iconName: 'academy' | 'cases' | 'arena' | 'detective' | 'boss';
  actionScreen?: ScreenId;
}
