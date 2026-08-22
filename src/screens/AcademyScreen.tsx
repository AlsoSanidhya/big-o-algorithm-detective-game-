import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, GraduationCap } from 'lucide-react';
import { AcademyMap } from '../components/academy/AcademyMap';
import { LessonViewer } from '../components/academy/LessonViewer';
import { AcademyExam } from '../components/academy/AcademyExam';
import { ACADEMY_LESSONS } from '../data/academyData';
import { AcademyProgress, PlayerStats } from '../types';
import { fadeIn } from '../animations/transitions';

interface AcademyScreenProps {
  stats: PlayerStats;
  academyProgress: AcademyProgress;
  onUpdateAcademyProgress: (progress: AcademyProgress) => void;
  onAwardXp: (amount: number) => void;
  onPassExamCertification: (score: number) => void;
  onBackToDashboard: () => void;
}

export const AcademyScreen: React.FC<AcademyScreenProps> = ({
  stats,
  academyProgress,
  onUpdateAcademyProgress,
  onAwardXp,
  onPassExamCertification,
  onBackToDashboard,
}) => {
  const [isExamActive, setIsExamActive] = useState<boolean>(false);

  const activeLesson = ACADEMY_LESSONS.find((l) => l.id === academyProgress.activeLessonId) || ACADEMY_LESSONS[0];
  const isCurrentLessonCompleted = academyProgress.completedLessons.includes(activeLesson.id);

  const handleSelectLesson = (lessonId: number) => {
    setIsExamActive(false);
    onUpdateAcademyProgress({
      ...academyProgress,
      activeLessonId: lessonId,
    });
  };

  const handleCompleteLesson = (lessonId: number, xpReward: number) => {
    const newCompleted = Array.from(new Set([...academyProgress.completedLessons, lessonId]));
    const nextLessonId = lessonId + 1;
    const newUnlocked = Array.from(
      new Set([
        ...academyProgress.unlockedLessons,
        ...(nextLessonId <= ACADEMY_LESSONS.length ? [nextLessonId] : [])
      ])
    );

    const isAllLessonsCompleted = newCompleted.length >= ACADEMY_LESSONS.length;

    onAwardXp(xpReward);

    onUpdateAcademyProgress({
      ...academyProgress,
      completedLessons: newCompleted,
      unlockedLessons: newUnlocked,
      examUnlocked: isAllLessonsCompleted || academyProgress.examUnlocked,
    });
  };

  const handleNextLesson = () => {
    const nextId = activeLesson.id + 1;
    if (nextId <= ACADEMY_LESSONS.length) {
      handleSelectLesson(nextId);
    }
  };

  const handlePassExam = (score: number) => {
    onPassExamCertification(score);
    onUpdateAcademyProgress({
      ...academyProgress,
      examPassed: true,
      examScore: score,
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col z-10 select-none pb-16">
      {/* Academy Top Header */}
      <header className="w-full bg-cyber-black/80 border-b border-cyber-border backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Back Button & Title */}
          <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={onBackToDashboard}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-cyber-navy border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 font-mono text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-glow-cyan-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>COMMAND CENTER</span>
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-navy border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-xs sm:text-sm text-white tracking-wider uppercase">
                  DETECTIVE ACADEMY
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  TRAINING PROTOCOL // ASYMPTOTIC NOTATION
                </div>
              </div>
            </div>
          </div>

          {/* Academy Progress Badge */}
          <div className="flex items-center space-x-3 font-mono text-xs">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-slate-200">
              <span className="text-slate-400">ACADEMY PROGRESS:</span>
              <span className="text-cyber-cyan font-bold">
                {academyProgress.completedLessons.length} / 8 CONCEPTS MASTERED
              </span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-cyber-navy/80 border border-cyber-border text-amber-300 font-bold">
              {stats.currentXp} XP
            </div>
          </div>
        </div>
      </header>

      {/* Main Academy Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col gap-8">
        {/* Title Header */}
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-2">
            DETECTIVE ACADEMY
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            "Training protocol // understand how algorithms grow."
          </p>
        </motion.div>

        {/* 1. ACADEMY MISSION PROGRESSION MAP */}
        <AcademyMap
          unlockedLessons={academyProgress.unlockedLessons}
          completedLessons={academyProgress.completedLessons}
          activeLessonId={academyProgress.activeLessonId}
          onSelectLesson={handleSelectLesson}
          examUnlocked={academyProgress.examUnlocked}
          onSelectExam={() => setIsExamActive(true)}
          isExamActive={isExamActive}
        />

        {/* 2. ACTIVE VIEW: LESSON VIEWER OR FINAL EXAM */}
        <AnimatePresence mode="wait">
          {isExamActive ? (
            <motion.div
              key="exam"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <AcademyExam
                onPassExam={handlePassExam}
                onExitExam={() => setIsExamActive(false)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`lesson-${activeLesson.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <LessonViewer
                lesson={activeLesson}
                isCompleted={isCurrentLessonCompleted}
                onCompleteLesson={handleCompleteLesson}
                onNextLesson={handleNextLesson}
                hasNextLesson={activeLesson.id < ACADEMY_LESSONS.length}
                onLaunchExam={() => setIsExamActive(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
