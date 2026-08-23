import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CyberGridBackground } from './components/CyberGridBackground';
import { DashboardScreen } from './screens/DashboardScreen';
import { AcademyScreen } from './screens/AcademyScreen';
import { CaseFilesScreen } from './screens/CaseFilesScreen';
import { InvestigationScreen } from './screens/InvestigationScreen';
import { GrowthArenaScreen } from './screens/GrowthArenaScreen';
import { ChallengeScreen } from './screens/ChallengeScreen';
import { BossScreen } from './screens/BossScreen';
import { SettingsModal } from './components/SettingsModal';
import { INITIAL_PLAYER_STATS, MISSION_MODULES } from './data/gameData';
import { AcademyProgress, MissionModule, PlayerStats, ScreenId } from './types';

const INITIAL_ACADEMY_PROGRESS: AcademyProgress = {
  unlockedLessons: [1],
  completedLessons: [],
  activeLessonId: 1,
  examUnlocked: false,
  examPassed: false,
  examScore: 0,
  examAttempts: 0,
};

const VALID_SCREENS: ScreenId[] = [
  'dashboard',
  'academy',
  'cases',
  'investigation',
  'growth-arena',
  'challenge',
  'boss',
];

const getScreenFromHash = (): ScreenId => {
  const hash = window.location.hash.replace('#', '') as ScreenId;
  return VALID_SCREENS.includes(hash) ? hash : 'dashboard';
};

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(() => getScreenFromHash());

  const [stats, setStats] = useState<PlayerStats>(() => {
    const saved = sessionStorage.getItem('bigo_player_stats');
    return saved ? JSON.parse(saved) : INITIAL_PLAYER_STATS;
  });

  const [modules, setModules] = useState<MissionModule[]>(() => {
    const saved = sessionStorage.getItem('bigo_modules');
    return saved ? JSON.parse(saved) : MISSION_MODULES;
  });

  const [academyProgress, setAcademyProgress] = useState<AcademyProgress>(() => {
    const saved = sessionStorage.getItem('bigo_academy_progress');
    return saved ? JSON.parse(saved) : INITIAL_ACADEMY_PROGRESS;
  });

  const [solvedCaseIds, setSolvedCaseIds] = useState<number[]>(() => {
    const saved = sessionStorage.getItem('bigo_solved_case_ids');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Sync state with browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const screen = getScreenFromHash();
      setCurrentScreen(screen);
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const navigateTo = useCallback((screen: ScreenId) => {
    setCurrentScreen(screen);
    if (screen === 'dashboard') {
      if (window.location.hash) {
        history.pushState(null, '', window.location.pathname);
      }
    } else {
      if (window.location.hash !== `#${screen}`) {
        window.location.hash = screen;
      }
    }
  }, []);

  // Save session state
  useEffect(() => {
    sessionStorage.setItem('bigo_player_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    sessionStorage.setItem('bigo_modules', JSON.stringify(modules));
  }, [modules]);

  useEffect(() => {
    sessionStorage.setItem('bigo_academy_progress', JSON.stringify(academyProgress));
  }, [academyProgress]);

  useEffect(() => {
    sessionStorage.setItem('bigo_solved_case_ids', JSON.stringify(solvedCaseIds));
  }, [solvedCaseIds]);

  const handleAwardXp = useCallback((amount: number) => {
    setStats((prev) => {
      const newXp = prev.currentXp + amount;
      let newLevel = prev.level;
      let nextLevelXp = prev.nextLevelXp;
      let rank = prev.rank;

      if (newXp >= nextLevelXp) {
        newLevel += 1;
        nextLevelXp = Math.round(nextLevelXp * 1.8);
        if (newLevel >= 2) rank = 'JUNIOR DETECTIVE';
        if (newLevel >= 3) rank = 'FIELD INVESTIGATOR';
        if (newLevel >= 5) rank = 'MASTER DETECTIVE';
      }

      return {
        ...prev,
        currentXp: newXp,
        level: newLevel,
        nextLevelXp: nextLevelXp,
        rank: rank,
      };
    });
  }, []);

  const handlePassExamCertification = (score: number) => {
    handleAwardXp(150);

    // Unlock Case Files and Growth Arena on dashboard
    setModules((prevModules) =>
      prevModules.map((m) => {
        if (m.id === 'case-files' || m.id === 'growth-arena') {
          return { ...m, status: 'unlocked' };
        }
        return m;
      })
    );

    setStats((prev) => ({
      ...prev,
      conceptsMastered: 8,
      badges: prev.badges + 1,
      overallMastery: Math.max(prev.overallMastery, score),
    }));
  };

  const handleSolveCase = (caseId: number, xpReward: number) => {
    handleAwardXp(xpReward);
    const updatedSolved = Array.from(new Set([...solvedCaseIds, caseId]));
    setSolvedCaseIds(updatedSolved);

    // Unlock Growth Arena if 2 or more cases solved
    if (updatedSolved.length >= 2) {
      setModules((prev) =>
        prev.map((m) => (m.id === 'growth-arena' ? { ...m, status: 'unlocked' } : m))
      );
    }

    setModules((prev) =>
      prev.map((m) => {
        if (m.id === 'case-files') {
          return {
            ...m,
            progress: {
              current: updatedSolved.length,
              total: 8,
            },
          };
        }
        return m;
      })
    );

    setStats((prev) => ({
      ...prev,
      casesSolved: updatedSolved.length,
      overallMastery: Math.min(100, Math.round((updatedSolved.length / 8) * 60 + prev.overallMastery * 0.4)),
    }));
  };

  const handleUnlockChallenge = () => {
    handleAwardXp(100);
    setModules((prev) =>
      prev.map((m) => (m.id === 'algorithm-detective' ? { ...m, status: 'unlocked' } : m))
    );
  };

  const handleUnlockBoss = () => {
    handleAwardXp(150);
    setModules((prev) =>
      prev.map((m) => (m.id === 'complexity-boss' ? { ...m, status: 'unlocked' } : m))
    );
    setStats((prev) => ({
      ...prev,
      badges: prev.badges + 1,
    }));
  };

  const handleDefeatBoss = () => {
    handleAwardXp(500);
    setModules((prev) =>
      prev.map((m) => (m.id === 'complexity-boss' ? { ...m, status: 'completed' } : m))
    );
    setStats((prev) => ({
      ...prev,
      rank: 'MASTER DETECTIVE',
      badges: prev.badges + 2,
      overallMastery: 100,
    }));
  };

  const handleResetProgress = () => {
    setStats(INITIAL_PLAYER_STATS);
    setModules(MISSION_MODULES);
    setAcademyProgress(INITIAL_ACADEMY_PROGRESS);
    setSolvedCaseIds([]);
    sessionStorage.clear();
  };

  return (
    <div className="relative min-h-screen bg-cyber-black text-slate-100 flex flex-col font-sans overflow-x-hidden">
      {/* Dynamic Sci-Fi Ambient Background */}
      <CyberGridBackground />

      {/* Screen Router */}
      <AnimatePresence mode="wait">
        {currentScreen === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <DashboardScreen
              stats={stats}
              modules={modules}
              onNavigate={navigateTo}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />
          </motion.div>
        )}

        {currentScreen === 'academy' && (
          <motion.div
            key="academy"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <AcademyScreen
              stats={stats}
              academyProgress={academyProgress}
              onUpdateAcademyProgress={setAcademyProgress}
              onAwardXp={handleAwardXp}
              onPassExamCertification={handlePassExamCertification}
              onBackToDashboard={() => navigateTo('dashboard')}
            />
          </motion.div>
        )}

        {currentScreen === 'cases' && (
          <motion.div
            key="cases"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <CaseFilesScreen
              stats={stats}
              solvedCaseIds={solvedCaseIds}
              onSolveCase={handleSolveCase}
              onNavigate={navigateTo}
              onBackToDashboard={() => navigateTo('dashboard')}
            />
          </motion.div>
        )}

        {currentScreen === 'investigation' && (
          <motion.div
            key="investigation"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <InvestigationScreen
              stats={stats}
              onNavigate={navigateTo}
              onBackToDashboard={() => navigateTo('dashboard')}
              onAwardXp={handleAwardXp}
            />
          </motion.div>
        )}

        {currentScreen === 'growth-arena' && (
          <motion.div
            key="growth-arena"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <GrowthArenaScreen
              stats={stats}
              onAwardXp={handleAwardXp}
              onUnlockChallenge={handleUnlockChallenge}
              onNavigate={navigateTo}
              onBackToDashboard={() => navigateTo('dashboard')}
            />
          </motion.div>
        )}

        {currentScreen === 'challenge' && (
          <motion.div
            key="challenge"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <ChallengeScreen
              stats={stats}
              onAwardXp={handleAwardXp}
              onUnlockBoss={handleUnlockBoss}
              onNavigate={navigateTo}
              onBackToDashboard={() => navigateTo('dashboard')}
            />
          </motion.div>
        )}

        {currentScreen === 'boss' && (
          <motion.div
            key="boss"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <BossScreen
              stats={stats}
              onAwardXp={handleAwardXp}
              onDefeatBoss={handleDefeatBoss}
              onBackToDashboard={() => navigateTo('dashboard')}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion(!reducedMotion)}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
};

export default App;
