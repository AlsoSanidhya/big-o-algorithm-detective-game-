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

  const handleAwardXp = (amount: number) => {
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
  };

  const handlePassExamCertification = (score: number) => {
    handleAwardXp(150);

    // Unlock Case Files module on dashboard
    setModules((prevModules) =>
      prevModules.map((m) => {
        if (m.id === 'case-files') {
          return { ...m, status: 'unlocked' };
        }
        return m;
      })
    );

    setStats((prev) => ({
      ...prev,
      conceptsMastered: 6,
      badges: prev.badges + 1,
      overallMastery: Math.max(prev.overallMastery, score),
    }));
  };

  const handleResetProgress = () => {
    setStats(INITIAL_PLAYER_STATS);
    setModules(MISSION_MODULES);
    setAcademyProgress(INITIAL_ACADEMY_PROGRESS);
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
              onBackToDashboard={() => navigateTo('dashboard')}
              onAwardXp={handleAwardXp}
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
