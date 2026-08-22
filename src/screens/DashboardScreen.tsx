import React from 'react';
import { motion } from 'framer-motion';
import { TopHUD } from '../components/TopHUD';
import { HeroSection } from '../components/HeroSection';
import { MissionCard } from '../components/MissionCard';
import { BossAlert } from '../components/BossAlert';
import { ProgressPanel } from '../components/ProgressPanel';
import { KnowledgeStrip } from '../components/KnowledgeStrip';
import { MISSION_MODULES } from '../data/gameData';
import { MissionModule, PlayerStats } from '../types';
import { fadeIn, staggerContainer } from '../animations/transitions';
import { Compass, Cpu, Radio, Shield, Terminal } from 'lucide-react';

interface DashboardScreenProps {
  stats: PlayerStats;
  onNavigateToAcademy: () => void;
  onOpenSettings: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  stats,
  onNavigateToAcademy,
  onOpenSettings,
}) => {
  const handleSelectModule = (module: MissionModule) => {
    if (module.status === 'locked') {
      return;
    }
    if (module.actionScreen === 'academy' || module.id === 'academy') {
      onNavigateToAcademy();
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* 1. TOP HUD */}
      <TopHUD stats={stats} onOpenSettings={onOpenSettings} />

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 flex flex-col gap-10">
        
        {/* 2. MAIN HERO SECTION */}
        <HeroSection
          onBeginInvestigation={onNavigateToAcademy}
          onEnterAcademy={onNavigateToAcademy}
        />

        {/* 3. OPERATIONAL MODULES SECTION */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="w-full"
        >
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-cyber-cyan" />
              <h2 className="font-display font-bold text-sm sm:text-base tracking-wider text-slate-100 uppercase">
                OPERATIONAL MODULES
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">
              [ 2 UNLOCKED // 3 LOCKED ]
            </span>
          </div>

          {/* Grid of 5 Mission Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MISSION_MODULES.map((module) => (
              <MissionCard
                key={module.id}
                module={module}
                onSelect={handleSelectModule}
              />
            ))}
          </div>
        </motion.section>

        {/* 4. BOSS ALERT */}
        <BossAlert />

        {/* 5. PROGRESS PANEL & 6. KNOWLEDGE STRIP (2-COLUMN / STACKED LAYOUT) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Progress Panel */}
          <div className="lg:col-span-1">
            <ProgressPanel stats={stats} />
          </div>

          {/* Knowledge Strip */}
          <div className="lg:col-span-2">
            <KnowledgeStrip />
          </div>
        </div>

      </main>

      {/* COMMAND FOOTER */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-cyber-border/60 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 text-cyber-cyan">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>COMMAND CENTER // ACTIVE</span>
          </div>
          <span>•</span>
          <span>BUILD 0.1.0-PROD</span>
        </div>

        <div className="flex items-center space-x-2">
          <span>BIG-O ALGORITHM DETECTIVE © 2026</span>
        </div>
      </footer>
    </div>
  );
};
