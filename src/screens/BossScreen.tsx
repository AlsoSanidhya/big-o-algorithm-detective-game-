import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Skull, 
  AlertTriangle, 
  Shield, 
  Flame, 
  CheckCircle2, 
  Award, 
  Code2, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { PlayerStats } from '../types';
import { BOSS_QUESTIONS } from '../data/gameData';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface BossScreenProps {
  stats: PlayerStats;
  onAwardXp: (amount: number) => void;
  onDefeatBoss: () => void;
  onBackToDashboard: () => void;
}

export const BossScreen: React.FC<BossScreenProps> = ({
  stats,
  onAwardXp,
  onDefeatBoss,
  onBackToDashboard,
}) => {
  const [battleStarted, setBattleStarted] = useState<boolean>(false);
  const [currentQIdx, setCurrentQIdx] = useState<number>(0);
  const [bossHp, setBossHp] = useState<number>(100);
  const [playerShields, setPlayerShields] = useState<number>(3);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [isBossDefeated, setIsBossDefeated] = useState<boolean>(false);
  const [isPlayerDefeated, setIsPlayerDefeated] = useState<boolean>(false);

  const currentQ = BOSS_QUESTIONS[currentQIdx];

  const handleStartBattle = () => {
    setBattleStarted(true);
    setCurrentQIdx(0);
    setBossHp(100);
    setPlayerShields(3);
    setSelectedOptionId(null);
    setFeedback(null);
    setIsBossDefeated(false);
    setIsPlayerDefeated(false);
  };

  const handleSelectOption = (optionId: string) => {
    if (feedback || isBossDefeated || isPlayerDefeated) return;

    setSelectedOptionId(optionId);
    const isCorrect = optionId === currentQ.correctOptionId;

    if (isCorrect) {
      const nextHp = Math.max(0, bossHp - currentQ.damage);
      setBossHp(nextHp);
      onAwardXp(100);

      setFeedback({
        isCorrect: true,
        message: `CRITICAL HIT (-${currentQ.damage} HP): ${currentQ.explanation}`,
      });

      if (nextHp <= 0 || currentQIdx >= BOSS_QUESTIONS.length - 1) {
        setIsBossDefeated(true);
        onAwardXp(500);
        onDefeatBoss();
      }
    } else {
      const nextShields = playerShields - 1;
      setPlayerShields(nextShields);

      setFeedback({
        isCorrect: false,
        message: 'SHIELD BREACH TAKEN (-1): Incorrect complexity identification.',
      });

      if (nextShields <= 0) {
        setIsPlayerDefeated(true);
      }
    }
  };

  const handleNextPhase = () => {
    if (currentQIdx + 1 < BOSS_QUESTIONS.length) {
      setCurrentQIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setFeedback(null);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* Top Header */}
      <header className="w-full bg-cyber-black/80 border-b border-cyber-danger/30 backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={onBackToDashboard}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-cyber-navy border border-cyber-danger/40 hover:border-cyber-danger text-rose-400 hover:bg-rose-950/30 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>COMMAND CENTER</span>
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-cyber-danger/50 flex items-center justify-center text-cyber-danger">
                <Skull className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-rose-400 tracking-wider uppercase">
                  COMPLEXITY BOSS
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  FINAL MISSION // RAPID-FIRE GAUNTLET
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs">
            {battleStarted && (
              <div className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-cyber-navy border border-cyber-border">
                <span className="text-slate-400 mr-1">SHIELDS:</span>
                {[...Array(3)].map((_, i) => (
                  <Shield
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < playerShields ? 'text-emerald-400 fill-emerald-400' : 'text-slate-600'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-12 flex flex-col gap-6">
        {!battleStarted ? (
          /* Boss Intro Docket */
          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono text-xs shadow-glow-danger">
              <Flame className="w-3.5 h-3.5 text-cyber-danger animate-pulse" />
              <span>FINAL CLEARANCE ASSESSMENT</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-rose-100 to-rose-400 mb-2">
              THE COMPLEXITY BOSS
            </h1>
            <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
              "Face the Overlord Anomaly. Identify runtime scaling and master asymptotic laws to claim Master Detective status."
            </p>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-cyber-card via-rose-950/20 to-cyber-card border border-cyber-danger/40 backdrop-blur-xl shadow-glow-danger text-center space-y-6 max-w-2xl mx-auto">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-cyber-navy border-2 border-cyber-danger/50 flex items-center justify-center text-cyber-danger shadow-[0_0_30px_rgba(244,63,94,0.4)]">
                <Skull className="w-12 h-12 animate-pulse" />
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white mb-2">
                  OVERLORD // ASYMPTOTIC ANOMALY
                </h2>
                <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Evaluate randomized algorithm scenarios and asymptotic recurrences across 3 intense phases.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 font-mono text-xs text-left">
                <div className="p-3 rounded-lg bg-cyber-black/70 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">BOSS HP:</span>
                  <span className="text-rose-400 font-bold">100 HP</span>
                </div>
                <div className="p-3 rounded-lg bg-cyber-black/70 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">SHIELDS:</span>
                  <span className="text-emerald-400 font-bold">3 LIVES</span>
                </div>
                <div className="p-3 rounded-lg bg-cyber-black/70 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">REWARD:</span>
                  <span className="text-amber-300 font-bold">+500 XP & MASTER BADGE</span>
                </div>
              </div>

              <button
                onClick={handleStartBattle}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 text-white font-display font-black text-sm uppercase tracking-wider shadow-glow-danger hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center gap-2"
              >
                <Skull className="w-4 h-4" />
                <span>ENGAGE COMPLEXITY BOSS</span>
              </button>
            </div>
          </motion.div>
        ) : !isBossDefeated && !isPlayerDefeated ? (
          /* Active Boss Fight */
          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-6">
            {/* Boss HP Bar */}
            <div className="p-4 rounded-2xl bg-cyber-card/90 border border-cyber-danger/40 backdrop-blur-xl space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <div className="flex items-center space-x-2">
                  <Skull className="w-4 h-4 text-cyber-danger animate-pulse" />
                  <span className="text-white font-bold">OVERLORD HP:</span>
                </div>
                <span className="text-rose-400 font-bold">{bossHp} / 100 HP</span>
              </div>

              <div className="w-full h-4 rounded-full bg-slate-900 overflow-hidden border border-cyber-danger/30 relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 rounded-full"
                  initial={false}
                  animate={{ width: `${bossHp}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Boss Question Card */}
            <div className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5 font-mono text-xs">
                <span className="text-rose-400 font-bold">{currentQ.title}</span>
                <span className="text-slate-400">PHASE {currentQ.phase} OF 3</span>
              </div>

              <h2 className="font-display text-lg sm:text-xl font-bold text-white mb-3">
                {currentQ.prompt}
              </h2>

              {currentQ.snippet && (
                <div className="rounded-xl bg-cyber-black border border-white/10 p-4 font-mono text-xs text-slate-200 overflow-x-auto mb-6">
                  <div className="flex items-center space-x-2 text-rose-400 text-[11px] mb-2 font-bold">
                    <Code2 className="w-4 h-4" />
                    <span>ALGORITHM TARGET</span>
                  </div>
                  <pre className="text-slate-100 font-mono leading-relaxed">{currentQ.snippet}</pre>
                </div>
              )}

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const isCorrect = option.id === currentQ.correctOptionId;

                  let style = 'bg-cyber-navy/80 border-white/10 text-slate-200 hover:border-rose-400 hover:bg-cyber-navy';
                  if (feedback) {
                    if (isCorrect) {
                      style = 'bg-emerald-500 text-cyber-black font-black border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]';
                    } else if (isSelected && !feedback.isCorrect) {
                      style = 'bg-rose-500 text-white font-black border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]';
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(option.id)}
                      disabled={!!feedback}
                      className={`p-3.5 rounded-xl border font-sans text-xs font-semibold text-left transition-all flex items-center space-x-3 cursor-pointer ${style}`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-cyber-black/40 font-mono text-xs flex items-center justify-center font-bold">
                        {option.label}
                      </span>
                      <span className="flex-1">{option.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback Banner */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-5 p-4 rounded-xl border ${
                      feedback.isCorrect
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    <p className="font-sans text-xs sm:text-sm leading-relaxed mb-4">
                      {feedback.message}
                    </p>

                    <div className="flex justify-end">
                      <button
                        onClick={handleNextPhase}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 text-white font-display text-xs font-bold uppercase tracking-wider shadow-glow-danger hover:opacity-90 transition-all cursor-pointer"
                      >
                        NEXT STRIKE
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : isPlayerDefeated ? (
          /* Boss Defeat Failure Screen */
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="p-8 rounded-2xl bg-cyber-card/90 border border-cyber-danger/40 backdrop-blur-xl text-center space-y-6"
          >
            <div className="w-20 h-20 mx-auto rounded-2xl bg-rose-950/50 border border-cyber-danger/50 flex items-center justify-center text-cyber-danger shadow-glow-danger">
              <AlertTriangle className="w-10 h-10" />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                OVERWHELMED BY THE ASYMPTOTIC ANOMALY
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Your shields collapsed under exponential scaling pressure. Regroup, inspect case files, and strike back!
              </p>
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={handleStartBattle}
                className="px-6 py-3 rounded-xl bg-rose-500 text-white font-display text-xs font-bold uppercase tracking-wider shadow-glow-danger flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>RE-ENGAGE BOSS</span>
              </button>
              <button
                onClick={onBackToDashboard}
                className="px-6 py-3 rounded-xl bg-cyber-navy border border-white/10 text-slate-200 font-display text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                COMMAND CENTER
              </button>
            </div>
          </motion.div>
        ) : (
          /* MASTER DETECTIVE FINAL MASTERY VICTORY SCREEN */
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="p-8 rounded-2xl bg-gradient-to-b from-cyber-card via-amber-950/20 to-cyber-card border-2 border-amber-400 backdrop-blur-xl text-center space-y-6 shadow-[0_0_50px_rgba(251,191,36,0.3)]"
          >
            <div className="w-24 h-24 mx-auto rounded-2xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.5)]">
              <Award className="w-12 h-12 animate-pulse" />
            </div>

            <div>
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/40 text-amber-300 font-mono text-xs mb-3 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>FINAL CLEARANCE ACHIEVED // 100% MASTERY</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-200 to-amber-400 mb-2">
                MASTER DETECTIVE CERTIFIED!
              </h2>

              <p className="font-sans text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
                You have defeated the Complexity Boss, classified every asymptotic growth class, and achieved supreme algorithm mastery!
              </p>
            </div>

            {/* Master Credentials Docket */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs max-w-xl mx-auto text-left">
              <div className="p-3.5 rounded-xl bg-cyber-navy border border-amber-400/30">
                <span className="text-slate-400 block text-[10px]">FINAL RANK:</span>
                <span className="text-amber-300 font-bold">MASTER DETECTIVE</span>
              </div>
              <div className="p-3.5 rounded-xl bg-cyber-navy border border-amber-400/30">
                <span className="text-slate-400 block text-[10px]">TOTAL XP:</span>
                <span className="text-cyber-cyan font-bold">{stats.currentXp} XP</span>
              </div>
              <div className="p-3.5 rounded-xl bg-cyber-navy border border-amber-400/30">
                <span className="text-slate-400 block text-[10px]">CONCEPTS:</span>
                <span className="text-emerald-400 font-bold">8 / 8 MASTERED</span>
              </div>
              <div className="p-3.5 rounded-xl bg-cyber-navy border border-amber-400/30">
                <span className="text-slate-400 block text-[10px]">STATUS:</span>
                <span className="text-amber-400 font-bold">LEGENDARY</span>
              </div>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={onBackToDashboard}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-cyber-black font-display font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(251,191,36,0.5)] hover:opacity-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>RETURN TO COMMAND CENTER</span>
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};
