import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CyberGridBackground } from './components/CyberGridBackground';
import { DashboardScreen } from './screens/DashboardScreen';
import { AcademyPlaceholderScreen } from './screens/AcademyPlaceholderScreen';
import { SettingsModal } from './components/SettingsModal';
import { INITIAL_PLAYER_STATS } from './data/gameData';
import { PlayerStats, ScreenId } from './types';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('dashboard');
  const [stats, setStats] = useState<PlayerStats>(INITIAL_PLAYER_STATS);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const handleResetProgress = () => {
    setStats({ ...INITIAL_PLAYER_STATS, currentXp: 0 });
  };

  return (
    <div className="relative min-h-screen bg-cyber-black text-slate-100 flex flex-col font-sans overflow-x-hidden">
      {/* Dynamic Sci-Fi Background */}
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
              onNavigateToAcademy={() => setCurrentScreen('academy')}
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
            <AcademyPlaceholderScreen
              onBack={() => setCurrentScreen('dashboard')}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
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
