export type ComplexityClass = 
  | 'O(1)' 
  | 'O(log n)' 
  | 'O(n)' 
  | 'O(n log n)' 
  | 'O(n^2)' 
  | 'O(2^n)';

export type ScreenId = 'dashboard' | 'academy' | 'cases' | 'investigation' | 'growth-arena' | 'challenge' | 'boss';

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

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface AcademyLesson {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  conceptTag: string;
  explanation: string;
  detailedNotes?: string[];
  snippet?: string;
  question: {
    prompt: string;
    options: QuestionOption[];
    correctOptionId: string;
    explanation: string;
    wrongExplanation: string;
  };
  xpReward: number;
}

export interface ExamQuestion {
  id: number;
  prompt: string;
  codeSnippet?: string;
  visualType?: 'growth' | 'code' | 'concept';
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
}

export interface AcademyProgress {
  unlockedLessons: number[];
  completedLessons: number[];
  activeLessonId: number;
  examUnlocked: boolean;
  examPassed: boolean;
  examScore: number;
  examAttempts: number;
}
