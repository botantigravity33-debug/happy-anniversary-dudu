import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, CheckCircle2, Trophy, ArrowRight, RefreshCw } from 'lucide-react';
import type { QuizQuestion } from '../data/birthdayData';
import { triggerHeartConfetti, triggerGrandFinaleConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';

interface Scene6Props {
  questions: QuizQuestion[];
  husbandName: string;
  onNext: () => void;
}

export const Scene6RomanticQuiz: React.FC<Scene6Props> = ({ questions, onNext }) => {

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showFunFact, setShowFunFact] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = questions[currentIdx];

  const handleSelectOption = (optIdx: number) => {
    soundFx.playPop();
    triggerHeartConfetti();
    
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: optIdx }));
    setShowFunFact(true);
  };

  const handleNextQuestion = () => {
    soundFx.playPop();
    setShowFunFact(false);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setIsCompleted(true);
      triggerGrandFinaleConfetti();
      soundFx.playSparkle();
    }
  };

  const restartQuiz = () => {
    soundFx.playPop();
    setCurrentIdx(0);
    setSelectedAnswers({});
    setShowFunFact(false);
    setIsCompleted(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10">
      
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Gamepad2 className="w-4 h-4 text-rose-400" />
          <span>Interactive Couple Quiz</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          How Well Do You Know Us? 🎮
        </h2>
      </div>

      <div className="max-w-2xl w-full mx-auto">
        {!isCompleted ? (
          <motion.div
            key={`question-${currentQ.id}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-6 sm:p-10 rounded-3xl border border-rose-500/30 shadow-2xl space-y-6"
          >
            {/* Progress indicator */}
            <div className="flex items-center justify-between text-xs font-semibold text-rose-300">
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <div className="flex gap-1">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                      i === currentIdx ? 'bg-rose-500 scale-125' : i < currentIdx ? 'bg-pink-400' : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question Text */}
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
              {currentQ.question}
            </h3>

            {/* Options List */}
            <div className="grid grid-cols-1 gap-3">
              {currentQ.options.map((optionText, optIdx) => {
                const isSelected = selectedAnswers[currentQ.id] === optIdx;

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-4 rounded-2xl text-left text-sm sm:text-base font-medium transition-all duration-300 flex items-center justify-between cursor-pointer border ${
                      isSelected
                        ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white border-rose-400 shadow-lg shadow-rose-500/30 scale-[1.02]'
                        : 'bg-slate-900/80 text-slate-200 border-slate-800 hover:bg-rose-950/30 hover:border-rose-500/40'
                    }`}
                  >
                    <span>{optionText}</span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Fun Fact / Reaction Modal Box */}
            <AnimatePresence>
              {showFunFact && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 space-y-3"
                >
                  <p className="text-xs sm:text-sm text-rose-200 italic font-serif">
                    💡 {currentQ.funFact}
                  </p>
                  
                  <div className="text-right">
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer inline-flex items-center gap-2"
                    >
                      <span>{currentIdx < questions.length - 1 ? 'Next Question →' : 'See Results ✨'}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        ) : (
          
          /* QUIZ COMPLETION SCREEN */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 sm:p-12 rounded-3xl border border-rose-500/40 shadow-2xl text-center space-y-6"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 p-1 shadow-xl flex items-center justify-center animate-bounce">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <Trophy className="w-10 h-10 text-amber-300" />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                Whatever your answers were...
              </h3>
              <p className="text-xl sm:text-2xl font-serif italic text-rose-300 font-semibold">
                You're still my favorite person in the whole universe. ❤️
              </p>
            </div>

            <p className="text-slate-300 text-sm sm:text-base max-w-sm mx-auto font-light">
              Score: 100/100 Perfect Match! You win my heart forever.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={restartQuiz}
                className="px-5 py-3 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Play Again
              </button>

              <button
                onClick={() => { soundFx.playPop(); onNext(); }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold text-base hover:scale-105 active:scale-95 transition-all shadow-xl shadow-rose-500/30 cursor-pointer inline-flex items-center gap-2"
              >
                <span>"The Anniversary Cake" 🎂</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>

    </div>
  );
};
