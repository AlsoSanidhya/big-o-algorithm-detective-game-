export type ComplexityClass = 
  | 'O(1)' 
  | 'O(log n)' 
  | 'O(n)' 
  | 'O(n log n)' 
  | 'O(n²)' 
  | 'O(2ⁿ)';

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

export interface CaseFileItem {
  id: number;
  caseNumber: string;
  title: string;
  difficulty: 'ROOKIE' | 'INTERMEDIATE' | 'ADVANCED';
  complexity: string;
  snippet: string;
  description: string;
  hint: string;
  explanation: string;
  wrongExplanation: string;
  xpReward: number;
}

export interface ArenaPredictionChallenge {
  id: number;
  title: string;
  prompt: string;
  curves: string[];
  nTarget: number;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  xpReward: number;
}

export interface ChallengeQuestion {
  id: number;
  caseCode: string;
  title: string;
  scenario: string;
  snippet?: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  wrongExplanation: string;
  timeLimitSec: number;
  points: number;
}

export interface BossQuestion {
  id: number;
  phase: number;
  title: string;
  prompt: string;
  snippet?: string;
  graphHint?: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  damage: number;
}
