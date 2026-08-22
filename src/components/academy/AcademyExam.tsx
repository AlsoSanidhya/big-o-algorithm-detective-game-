import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  RotateCcw, 
  Terminal,
  Trophy,
  FolderSearch
} from 'lucide-react';
import { ACADEMY_EXAM_QUESTIONS } from '../../data/academyData';
import { fadeIn, staggerContainer } from '../../animations/transitions';

interface AcademyExamProps {
  onPassExam: (score: number) => void;
  onExitExam: () => void;
}

export const AcademyExam: React.FC<AcademyExamProps> = ({ onPassExam, onExitExam }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = ACADEMY_EXAM_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === ACADEMY_EXAM_QUESTIONS.length - 1;

  const handleSelectOption = (optionId: string) => {
    if (isAnswerSubmitted) return;

    setSelectedOptionId(optionId);
    setIsAnswerSubmitted(true);

    const isCorrect = optionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      const newScore = score + 1;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
    } else {
      setStreak(0);
      const remainingLives = lives - 1;
      setLives(remainingLives);
      if (remainingLives <= 0) {
        // Exam failed due to lost lives
        setTimeout(() => {
          setIsFinished(true);
        }, 1000);
      }
    }
  };

  const handleNext = () => {
    if (isLastQuestion || lives <= 0) {
      setIsFinished(true);
      const finalScorePercent = Math.round((score / ACADEMY_EXAM_QUESTIONS.length) * 100);
      if (finalScorePercent >= 80) {
        onPassExam(finalScorePercent);
      }
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setIsFinished(false);
  };

  const finalScorePercent = Math.round((score / ACADEMY_EXAM_QUESTIONS.length) * 100);
  const hasPassed = finalScorePercent >= 80 && lives > 0;

  // Results Screen
  if (isFinished) {
    return (
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-2xl mx-auto space-y-6"
      >
        <motion.div
          variants={fadeIn}
          className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden text-center ${
            hasPassed
              ? 'bg-cyber-card/90 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.25)]'
              : 'bg-cyber-card/90 border-rose-500/40 shadow-[0_0_30px_rgba(244,63,94,0.2)]'
          }`}
        >
          {/* Header Laser Scan */}
          <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent ${
            hasPassed ? 'via-emerald-400' : 'via-rose-500'
          } to-transparent`} />

          {/* Trophy / Result Badge */}
          <div className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4 ${
            hasPassed
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
              : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
          }`}>
            {hasPassed ? <Trophy className="w-10 h-10" /> : <AlertTriangle className="w-10 h-10" />}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-wide mb-2">
            {hasPassed ? 'ACADEMY CERTIFICATION PASSED' : 'RETRAINING REQUIRED'}
          </h2>

          <p className="font-sans text-sm text-slate-300 max-w-md mx-auto mb-6">
            {hasPassed
              ? 'Outstanding investigation! You have proven mastery of asymptotic complexity fundamentals.'
              : 'You scored below the 80% passing threshold. Review the lessons and attempt the certification exam again.'}
          </p>

          {/* Score Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-mono">
            <div className="p-3 rounded-xl bg-cyber-navy/80 border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">FINAL SCORE</span>
              <span className={`text-xl font-bold ${hasPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                {finalScorePercent}%
              </span>
            </div>
            <div className="p-3 rounded-xl bg-cyber-navy/80 border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">CORRECT</span>
              <span className="text-xl font-bold text-white">
                {score} / {ACADEMY_EXAM_QUESTIONS.length}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-cyber-navy/80 border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">BEST STREAK</span>
              <span className="text-xl font-bold text-amber-400">
                {bestStreak}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-cyber-navy/80 border border-white/5">
              <span className="text-[10px] text-slate-400 block mb-1">MASTERY</span>
              <span className="text-xl font-bold text-cyber-cyan">
                {hasPassed ? '6 / 6' : `${score} / 8`}
              </span>
            </div>
          </div>

          {/* Unlocked Reward Banner */}
          {hasPassed && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between text-left">
              <div className="flex items-center space-x-3">
                <FolderSearch className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <div>
                  <div className="font-display font-bold text-xs sm:text-sm text-emerald-300">
                    UNLOCKED: CASE FILES TRAINING MODULE
                  </div>
                  <div className="font-sans text-xs text-slate-300">
                    You can now access real code analysis in Case Files on the dashboard!
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500 text-cyber-black font-mono text-xs font-bold">
                +150 XP
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {!hasPassed && (
              <button
                onClick={handleRestart}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-display text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>RETRY EXAM</span>
              </button>
            )}

            <button
              onClick={onExitExam}
              className={`w-full sm:w-auto px-6 py-3 rounded-xl font-display text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                hasPassed
                  ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-cyber-black shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                  : 'bg-cyber-navy border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              RETURN TO ACADEMY MAP
            </button>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  // Active Exam Question View
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full max-w-3xl mx-auto space-y-5"
    >
      {/* Exam HUD Bar */}
      <motion.div variants={fadeIn} className="flex flex-wrap items-center justify-between p-4 rounded-xl bg-cyber-card/80 border border-cyber-border font-mono text-xs gap-3">
        {/* Question Counter */}
        <div className="flex items-center space-x-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span className="text-slate-300 font-bold">QUESTION {currentIndex + 1} / {ACADEMY_EXAM_QUESTIONS.length}</span>
        </div>

        {/* Lives Indicator */}
        <div className="flex items-center space-x-1.5">
          <span className="text-slate-400 text-[11px] mr-1">LIVES:</span>
          {[1, 2, 3].map((life) => (
            <Heart
              key={life}
              className={`w-4 h-4 transition-colors ${
                life <= lives ? 'text-rose-500 fill-rose-500 animate-pulse' : 'text-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Score & Streak */}
        <div className="flex items-center space-x-3">
          <span className="text-cyber-cyan font-bold">SCORE: {score}</span>
          <span className="text-amber-400">🔥 STREAK: {streak}</span>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-400 via-cyber-cyan to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex + 1) / ACADEMY_EXAM_QUESTIONS.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Question Card */}
      <motion.div variants={fadeIn} className="rounded-2xl bg-cyber-card/80 border border-cyber-border p-6 sm:p-7 backdrop-blur-xl relative overflow-hidden">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5 font-mono text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Terminal className="w-4 h-4" />
            EVALUATION PROMPT
          </span>
          <span>PASSING THRESHOLD: 80%</span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-4 leading-snug">
          {currentQuestion.prompt}
        </h3>

        {/* Optional Code Snippet */}
        {currentQuestion.codeSnippet && (
          <div className="mb-5 p-3.5 rounded-xl bg-cyber-black border border-white/10 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
            <pre>{currentQuestion.codeSnippet}</pre>
          </div>
        )}

        {/* Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isOptionCorrect = option.id === currentQuestion.correctOptionId;

            let optionStyle = 'bg-cyber-navy/60 border-white/10 hover:border-amber-400/40 hover:bg-cyber-navy text-slate-200';
            if (isAnswerSubmitted) {
              if (isOptionCorrect) {
                optionStyle = 'bg-emerald-950/70 border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
              } else if (isSelected && !isOptionCorrect) {
                optionStyle = 'bg-rose-950/70 border-rose-500 text-rose-200 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
              } else {
                optionStyle = 'bg-cyber-navy/30 border-white/5 text-slate-400 opacity-50';
              }
            }

            return (
              <button
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                disabled={isAnswerSubmitted}
                className={`p-4 rounded-xl border font-sans text-left transition-all flex items-center space-x-3 cursor-pointer ${optionStyle}`}
              >
                <div className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                  isAnswerSubmitted && isOptionCorrect
                    ? 'bg-emerald-500 text-cyber-black'
                    : isAnswerSubmitted && isSelected && !isOptionCorrect
                    ? 'bg-rose-500 text-white'
                    : 'bg-cyber-card border border-white/10 text-slate-300'
                }`}>
                  {option.label}
                </div>
                <span className="font-medium text-xs sm:text-sm">{option.text}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback and Next Question Action */}
        <AnimatePresence>
          {isAnswerSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <div className="text-xs font-mono">
                {selectedOptionId === currentQuestion.correctOptionId ? (
                  <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Correct: {currentQuestion.explanation}
                  </span>
                ) : (
                  <span className="text-rose-400 flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="w-4 h-4" /> Incorrect. {currentQuestion.explanation}
                  </span>
                )}
              </div>

              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-amber-400 text-cyber-black font-display font-bold text-xs tracking-wider uppercase hover:bg-amber-300 transition-colors flex items-center gap-1.5 self-end cursor-pointer"
              >
                <span>{isLastQuestion ? 'SUBMIT EXAM' : 'NEXT QUESTION'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
