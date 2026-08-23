import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  TrendingUp, 
  Play, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  Sparkles, 
  Crosshair, 
  RotateCcw,
  Layers
} from 'lucide-react';
import { PlayerStats, ScreenId } from '../types';
import { ARENA_CHALLENGES } from '../data/gameData';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface GrowthArenaScreenProps {
  stats: PlayerStats;
  onAwardXp: (amount: number) => void;
  onUnlockChallenge: () => void;
  onNavigate: (screen: ScreenId) => void;
  onBackToDashboard: () => void;
}

export const GrowthArenaScreen: React.FC<GrowthArenaScreenProps> = ({
  stats,
  onAwardXp,
  onUnlockChallenge,
  onNavigate,
  onBackToDashboard,
}) => {
  const [n, setN] = useState<number>(10);
  const [isRacing, setIsRacing] = useState<boolean>(false);
  const [raceProgress, setRaceProgress] = useState<number>(0);
  const [activeChallengeIdx, setActiveChallengeIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [challengeFeedback, setChallengeFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [completedChallengeIds, setCompletedChallengeIds] = useState<number[]>([]);

  const calculateOps = (notation: string, val: number) => {
    switch (notation) {
      case 'O(1)':
        return 1;
      case 'O(log n)':
        return Math.max(1, Math.round(Math.log2(val || 1)));
      case 'O(n)':
        return val;
      case 'O(n log n)':
        return Math.max(1, Math.round(val * Math.log2(val || 1)));
      case 'O(n²)':
        return val * val;
      case 'O(2ⁿ)':
        return Math.pow(2, Math.min(18, val));
      default:
        return val;
    }
  };

  const curves = [
    { notation: 'O(1)', name: 'Constant', color: 'bg-emerald-400', textColor: 'text-emerald-400', border: 'border-emerald-500/40', speed: 'INSTANT' },
    { notation: 'O(log n)', name: 'Logarithmic', color: 'bg-cyan-400', textColor: 'text-cyan-300', border: 'border-cyan-500/40', speed: 'FAST' },
    { notation: 'O(n)', name: 'Linear', color: 'bg-sky-400', textColor: 'text-sky-300', border: 'border-sky-500/40', speed: 'FAIR' },
    { notation: 'O(n log n)', name: 'Linearithmic', color: 'bg-violet-400', textColor: 'text-violet-300', border: 'border-violet-500/40', speed: 'MODERATE' },
    { notation: 'O(n²)', name: 'Quadratic', color: 'bg-amber-400', textColor: 'text-amber-300', border: 'border-amber-500/40', speed: 'SLOW' },
    { notation: 'O(2ⁿ)', name: 'Exponential', color: 'bg-rose-500', textColor: 'text-rose-400', border: 'border-rose-500/40', speed: 'CRITICAL' },
  ];

  const handleStartRace = () => {
    setIsRacing(true);
    setRaceProgress(0);
    let step = 0;
    const interval = setInterval(() => {
      step += 10;
      setRaceProgress(step);
      if (step >= 100) {
        clearInterval(interval);
        setIsRacing(false);
      }
    }, 40);
  };

  const currentChallenge = ARENA_CHALLENGES[activeChallengeIdx];

  const handleAnswerChallenge = (optionId: string) => {
    setSelectedOptionId(optionId);
    const isCorrect = optionId === currentChallenge.correctOptionId;

    if (isCorrect) {
      setChallengeFeedback({
        isCorrect: true,
        message: `✓ ASYMPTOTIC PREDICTION CONFIRMED: ${currentChallenge.explanation}`,
      });
      if (!completedChallengeIds.includes(currentChallenge.id)) {
        onAwardXp(currentChallenge.xpReward);
        const newCompleted = [...completedChallengeIds, currentChallenge.id];
        setCompletedChallengeIds(newCompleted);
        if (newCompleted.length >= ARENA_CHALLENGES.length) {
          onUnlockChallenge();
        }
      }
    } else {
      setChallengeFeedback({
        isCorrect: false,
        message: '⚠ CALCULATION DISCREPANCY: Re-evaluate how the mathematical function scales as n approaches large values.',
      });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* Top Header */}
      <header className="w-full bg-cyber-black/80 border-b border-cyber-border backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={onBackToDashboard}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-cyber-navy border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-glow-cyan-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>COMMAND CENTER</span>
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-sky-400/30 flex items-center justify-center text-sky-400">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  GROWTH ARENA
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  VISUAL LAB // ASYMPTOTIC RUNTIME SIMULATOR
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-mono text-xs">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-slate-200">
              <span className="text-slate-400">BENCHMARKS:</span>
              <span className="text-sky-300 font-bold">
                {completedChallengeIds.length} / {ARENA_CHALLENGES.length} SOLVED
              </span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col gap-8">
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-2">
            GROWTH ARENA // VISUAL LAB
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Watch complexity curves compete as input size scales from small to astronomical magnitudes."
          </p>
        </motion.div>

        {/* 2-Column Lab Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left 2 Cols: Interactive Complexity Race Bar Simulator */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-white/5 font-mono text-xs">
                <div className="flex items-center space-x-2">
                  <Sliders className="w-4 h-4 text-sky-400" />
                  <span className="text-white font-bold">SELECT INPUT SIZE (n):</span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  {[5, 10, 20, 50, 100].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setN(sz)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                        n === sz
                          ? 'bg-sky-400 text-cyber-black shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                          : 'bg-cyber-navy border border-white/10 text-slate-300 hover:border-sky-400/40'
                      }`}
                    >
                      n = {sz}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleStartRace}
                  disabled={isRacing}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyber-cyan text-cyber-black font-display font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-glow-cyan hover:opacity-90 transition-all"
                >
                  <Play className={`w-3.5 h-3.5 fill-cyber-black ${isRacing ? 'animate-spin' : ''}`} />
                  <span>{isRacing ? 'RACING...' : 'RACE COMPLEXITIES'}</span>
                </button>
              </div>

              {/* Complexity Curve Race Bars */}
              <div className="space-y-4">
                {curves.map((curve) => {
                  const ops = calculateOps(curve.notation, n);
                  // Normalized visual fill calculation
                  const maxDisplay = n >= 50 ? 5000 : n >= 20 ? 500 : 100;
                  const rawPercentage = Math.min(100, (ops / maxDisplay) * 100);
                  const displayWidth = isRacing ? (rawPercentage * raceProgress) / 100 : rawPercentage;

                  return (
                    <div key={curve.notation} className="p-3 rounded-xl bg-cyber-black/60 border border-white/5 space-y-2">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <div className="flex items-center space-x-2">
                          <span className={`font-bold ${curve.textColor}`}>{curve.notation}</span>
                          <span className="text-slate-400">({curve.name})</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-white/10">
                            {curve.speed}
                          </span>
                          <span className="text-white font-bold font-mono min-w-[80px] text-right">
                            {ops >= 1000000 ? `${(ops/1000000).toFixed(1)}M` : ops.toLocaleString()} ops
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-white/10 relative">
                        <motion.div
                          className={`h-full ${curve.color} rounded-full`}
                          initial={false}
                          animate={{ width: `${Math.max(3, displayWidth)}%` }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between font-mono text-xs text-slate-400 gap-2">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-sky-400" />
                  <span>Hierarchy of Asymptotic Dominance:</span>
                </span>
                <span className="text-cyber-cyan font-bold text-[11px]">
                  O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Col: Arena Prediction Challenges */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-4">
            <div className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5 font-mono text-xs">
                <span className="text-sky-300 font-bold flex items-center gap-1.5">
                  <Layers className="w-4 h-4" /> ARENA BENCHMARK CHALLENGE
                </span>
                <span className="text-amber-400 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> +100 XP
                </span>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs text-slate-400">
                  CHALLENGE {activeChallengeIdx + 1} OF {ARENA_CHALLENGES.length}
                </span>
                <h3 className="font-display text-base font-bold text-white leading-snug">
                  {currentChallenge.title}
                </h3>
                <p className="font-sans text-xs text-slate-300 leading-relaxed">
                  {currentChallenge.prompt}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2 pt-2">
                {currentChallenge.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const isCorrect = option.id === currentChallenge.correctOptionId;

                  let style = 'bg-cyber-navy/80 border-white/10 text-slate-200 hover:border-sky-400 hover:bg-cyber-navy';
                  if (challengeFeedback) {
                    if (isCorrect) {
                      style = 'bg-emerald-500 text-cyber-black font-black border-emerald-400';
                    } else if (isSelected && !challengeFeedback.isCorrect) {
                      style = 'bg-rose-500 text-white font-black border-rose-400';
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleAnswerChallenge(option.id)}
                      disabled={completedChallengeIds.includes(currentChallenge.id) && challengeFeedback?.isCorrect}
                      className={`w-full p-3 rounded-xl border font-sans text-xs font-semibold text-left transition-all flex items-center space-x-2.5 cursor-pointer ${style}`}
                    >
                      <span className="w-5 h-5 rounded-md bg-cyber-black/40 font-mono text-[10px] flex items-center justify-center font-bold">
                        {option.label}
                      </span>
                      <span className="flex-1">{option.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Actions */}
              <AnimatePresence>
                {challengeFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`p-3.5 rounded-xl border text-xs font-sans leading-relaxed ${
                      challengeFeedback.isCorrect
                        ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-950/50 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    <p className="mb-2">{challengeFeedback.message}</p>
                    <div className="flex justify-end gap-2">
                      {!challengeFeedback.isCorrect ? (
                        <button
                          onClick={() => {
                            setSelectedOptionId(null);
                            setChallengeFeedback(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-cyber-card border border-rose-400/40 text-rose-300 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>RETRY</span>
                        </button>
                      ) : activeChallengeIdx < ARENA_CHALLENGES.length - 1 ? (
                        <button
                          onClick={() => {
                            setActiveChallengeIdx((prev) => prev + 1);
                            setSelectedOptionId(null);
                            setChallengeFeedback(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-sky-400 text-cyber-black text-xs font-display font-bold uppercase tracking-wider cursor-pointer"
                        >
                          NEXT CHALLENGE
                        </button>
                      ) : (
                        <button
                          onClick={() => onNavigate('challenge')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-400 text-cyber-black text-xs font-display font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                        >
                          <span>PROCEED TO ALGORITHM DETECTIVE</span>
                          <Crosshair className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Challenge Unlock Banner */}
              {completedChallengeIds.length >= ARENA_CHALLENGES.length && (
                <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 space-y-2 text-xs font-mono">
                  <div className="flex items-center space-x-2 text-emerald-300 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>ALGORITHM DETECTIVE UNLOCKED</span>
                  </div>
                  <button
                    onClick={() => onNavigate('challenge')}
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-cyber-black font-display font-bold text-xs uppercase tracking-wider cursor-pointer hover:opacity-90"
                  >
                    ENTER ALGORITHM DETECTIVE
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
