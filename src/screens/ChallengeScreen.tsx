import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Crosshair, 
  Shield, 
  Clock, 
  Zap, 
  Code2, 
  CheckCircle2, 
  AlertTriangle, 
  Skull,
  RotateCcw
} from 'lucide-react';
import { PlayerStats, ScreenId } from '../types';
import { CHALLENGE_QUESTIONS } from '../data/gameData';
import { fadeIn, staggerContainer } from '../animations/transitions';

interface ChallengeScreenProps {
  stats: PlayerStats;
  onAwardXp: (amount: number) => void;
  onUnlockBoss: () => void;
  onNavigate: (screen: ScreenId) => void;
  onBackToDashboard: () => void;
}

export const ChallengeScreen: React.FC<ChallengeScreenProps> = ({
  stats: _stats,
  onAwardXp,
  onUnlockBoss,
  onNavigate,
  onBackToDashboard,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [correctAnswers, setCorrectAnswers] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isGameCompleted, setIsGameCompleted] = useState<boolean>(false);

  const currentQ = CHALLENGE_QUESTIONS[currentIdx];

  const handleTimeOut = useCallback(() => {
    setLives((prevLives) => {
      const next = prevLives - 1;
      if (next <= 0) {
        setIsGameOver(true);
      }
      return next;
    });
    setStreak(0);
    setFeedback({
      isCorrect: false,
      message: '⏱ TIME EXPIRED: Algorithm inspection window closed.',
    });
  }, []);

  // Timer countdown
  useEffect(() => {
    if (isGameOver || isGameCompleted || feedback) return;

    if (timeLeft <= 0) {
      handleTimeOut();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isGameOver, isGameCompleted, feedback, handleTimeOut]);

  const handleSelectOption = (optionId: string) => {
    if (feedback || isGameOver || isGameCompleted) return;

    setSelectedOptionId(optionId);
    const isCorrect = optionId === currentQ.correctOptionId;

    if (isCorrect) {
      const streakMultiplier = streak >= 2 ? 1.5 : 1;
      const pointsEarned = Math.round(currentQ.points * streakMultiplier);
      setScore((prev) => prev + pointsEarned);
      setStreak((prev) => prev + 1);
      setCorrectAnswers((prev) => prev + 1);
      onAwardXp(pointsEarned);

      setFeedback({
        isCorrect: true,
        message: currentQ.explanation,
      });
    } else {
      const nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);

      setFeedback({
        isCorrect: false,
        message: currentQ.wrongExplanation,
      });

      if (nextLives <= 0) {
        setIsGameOver(true);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < CHALLENGE_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setFeedback(null);
      setTimeLeft(CHALLENGE_QUESTIONS[currentIdx + 1].timeLimitSec);
    } else {
      setIsGameCompleted(true);
      onUnlockBoss();
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setCorrectAnswers(0);
    setTimeLeft(CHALLENGE_QUESTIONS[0].timeLimitSec);
    setSelectedOptionId(null);
    setFeedback(null);
    setIsGameOver(false);
    setIsGameCompleted(false);
  };

  const accuracy = Math.round((correctAnswers / CHALLENGE_QUESTIONS.length) * 100);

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
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Crosshair className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  ALGORITHM DETECTIVE
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  CHALLENGE MODE // FIELD INVESTIGATION
                </div>
              </div>
            </div>
          </div>

          {/* Telemetry Bar */}
          <div className="flex items-center space-x-3 font-mono text-xs">
            {/* Lives */}
            <div className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-cyber-navy border border-cyber-border">
              <span className="text-slate-400 mr-1">SHIELDS:</span>
              {[...Array(3)].map((_, i) => (
                <Shield
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < lives ? 'text-emerald-400 fill-emerald-400' : 'text-slate-600'
                  }`}
                />
              ))}
            </div>

            {/* Streak */}
            {streak > 1 && (
              <div className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-bold animate-pulse">
                <Zap className="w-3.5 h-3.5" />
                <span>{streak}× COMBO</span>
              </div>
            )}

            {/* XP */}
            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy border border-cyber-border text-amber-300 font-bold">
              {score} PTS
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-12 flex flex-col gap-6">
        {!isGameOver && !isGameCompleted ? (
          <>
            {/* Round Tracker & Timer */}
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-cyber-cyan font-bold">
                QUESTION {currentIdx + 1} OF {CHALLENGE_QUESTIONS.length}
              </span>

              <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full border font-bold ${
                timeLeft <= 10
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-400 animate-pulse'
                  : 'bg-cyber-navy border-cyber-cyan/30 text-cyber-cyan'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{timeLeft}s REMAINING</span>
              </div>
            </div>

            {/* Question Card */}
            <motion.div
              key={currentQ.id}
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="p-6 rounded-2xl bg-cyber-card/80 border border-cyber-border backdrop-blur-xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5 font-mono text-xs">
                <span className="text-amber-400 font-bold">{currentQ.caseCode}</span>
                <span className="text-slate-400">+{currentQ.points} PTS</span>
              </div>

              <h2 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                {currentQ.title}
              </h2>

              <p className="font-sans text-sm text-slate-300 mb-4 leading-relaxed">
                {currentQ.scenario}
              </p>

              {/* Code Snippet if present */}
              {currentQ.snippet && (
                <div className="rounded-xl bg-cyber-black border border-white/10 p-4 font-mono text-xs text-slate-200 overflow-x-auto mb-6">
                  <div className="flex items-center space-x-2 text-amber-400 text-[11px] mb-2 font-bold">
                    <Code2 className="w-4 h-4" />
                    <span>INSPECT CODE ROUTINE</span>
                  </div>
                  <pre className="text-slate-100 font-mono leading-relaxed">{currentQ.snippet}</pre>
                </div>
              )}

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const isCorrect = option.id === currentQ.correctOptionId;

                  let style = 'bg-cyber-navy/80 border-white/10 text-slate-200 hover:border-amber-400 hover:bg-cyber-navy';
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
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2 font-display text-sm font-bold">
                        {feedback.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            <span className="text-emerald-400">CORRECT IDENTIFICATION</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-5 h-5 text-rose-400" />
                            <span className="text-rose-400">SHIELD DAMAGE TAKEN (-1)</span>
                          </>
                        )}
                      </div>
                    </div>

                    <p className="font-sans text-xs sm:text-sm leading-relaxed mb-4">
                      {feedback.message}
                    </p>

                    <div className="flex justify-end">
                      <button
                        onClick={handleNextQuestion}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-cyber-black font-display text-xs font-bold uppercase tracking-wider shadow-glow-cyan hover:opacity-90 transition-all cursor-pointer"
                      >
                        {currentIdx + 1 < CHALLENGE_QUESTIONS.length ? 'NEXT MYSTERY' : 'FINALIZE CHALLENGE'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        ) : isGameOver ? (
          /* Game Over Screen */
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
                SHIELDS DEPLETED // INVESTIGATION FAILED
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                You ran out of shield charges. Review your time complexity fundamentals and attempt the field challenge again.
              </p>
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={handleRestart}
                className="px-6 py-3 rounded-xl bg-amber-400 text-cyber-black font-display text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>RETRY CHALLENGE</span>
              </button>
              <button
                onClick={() => onNavigate('academy')}
                className="px-6 py-3 rounded-xl bg-cyber-navy border border-white/10 text-slate-200 font-display text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                RETURN TO ACADEMY
              </button>
            </div>
          </motion.div>
        ) : (
          /* Challenge Completed Victory Screen */
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="p-8 rounded-2xl bg-gradient-to-b from-cyber-card via-amber-950/20 to-cyber-card border border-amber-400/40 backdrop-blur-xl text-center space-y-6"
          >
            <div className="w-20 h-20 mx-auto rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.4)]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-widest block mb-1">
                CLEARANCE VERIFIED
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white mb-2">
                ALGORITHM DETECTIVE CERTIFIED!
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                You successfully solved all algorithmic field scenarios. The Final Boss assessment is now unlocked!
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 font-mono text-xs max-w-md mx-auto text-left">
              <div className="p-3 rounded-lg bg-cyber-navy border border-white/10">
                <span className="text-slate-400 block text-[10px]">FINAL SCORE:</span>
                <span className="text-amber-300 font-bold">{score} PTS</span>
              </div>
              <div className="p-3 rounded-lg bg-cyber-navy border border-white/10">
                <span className="text-slate-400 block text-[10px]">ACCURACY:</span>
                <span className="text-emerald-400 font-bold">{accuracy}%</span>
              </div>
              <div className="p-3 rounded-lg bg-cyber-navy border border-white/10">
                <span className="text-slate-400 block text-[10px]">REWARD:</span>
                <span className="text-cyber-cyan font-bold">+150 XP</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('boss')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 text-white font-display font-bold text-xs uppercase tracking-wider shadow-glow-danger flex items-center justify-center gap-2 hover:opacity-90 transition-all cursor-pointer"
              >
                <Skull className="w-4 h-4" />
                <span>CHALLENGE COMPLEXITY BOSS</span>
              </button>
              <button
                onClick={onBackToDashboard}
                className="px-6 py-3 rounded-xl bg-cyber-navy border border-white/10 text-slate-200 font-display text-xs font-bold uppercase tracking-wider hover:bg-cyber-navy/80 transition-all cursor-pointer"
              >
                COMMAND CENTER
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};
