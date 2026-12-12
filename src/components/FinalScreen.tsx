import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { triggerGrandFinaleConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';

interface FinalScreenProps {
  husbandName: string;
  senderName: string;
  onRestart: () => void;
  onJumpToScene: (idx: number) => void;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({ husbandName, senderName, onRestart, onJumpToScene }) => {
  const handleCelebrateAgain = () => {
    soundFx.playSparkle();
    triggerGrandFinaleConfetti();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10 text-center">
      
      {/* Glow Aura */}
      <div className="absolute w-[600px] h-[600px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl w-full mx-auto space-y-10 relative z-20">
        
        {/* Animated Heart Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center p-5 rounded-full glass-card-rose shadow-2xl"
        >
          <Heart className="w-16 h-16 text-rose-500 fill-rose-500 animate-pulse" />
        </motion.div>

        {/* Cinematic Concluding Typography */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-bold font-serif text-white tracking-tight leading-tight"
          >
            Happy Anniversary, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-300 to-amber-200">{husbandName}</span> ❤️
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-rose-200 font-serif italic text-xl sm:text-2xl font-medium max-w-xl mx-auto"
          >
            "I loved you yesterday, I love you today, and I will love you forever and ever."
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.5 }}
            className="text-slate-300 text-sm sm:text-base font-light"
          >
            With all my heart, <span className="text-white font-semibold">{senderName}</span>
          </motion.p>
        </div>

        {/* Action Buttons Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={handleCelebrateAgain}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 text-white font-semibold text-base shadow-xl box-glow-rose hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>Celebrate Again! 🎉</span>
          </button>

          <button
            onClick={onRestart}
            className="px-6 py-4 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-base font-semibold transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Restart Surprise Journey</span>
          </button>
        </div>

        {/* Quick Scene Re-visit Grid */}
        <div className="glass-card p-6 rounded-3xl border border-rose-500/20 shadow-xl space-y-3 max-w-xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-rose-300 font-semibold">
            Re-visit any scene anytime:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { num: 2, label: '📸 Photos' },
              { num: 3, label: '💌 Love Cards' },
              { num: 4, label: '🕰️ Timeline' },
              { num: 5, label: '✉️ Love Letter' },
              { num: 6, label: '🎮 Couple Quiz' },
              { num: 7, label: '🎂 Cake Wish' },
              { num: 8, label: '🎁 Gift Box' },
              { num: 1, label: '✨ Reveal' },
            ].map(item => (
              <button
                key={item.num}
                onClick={() => onJumpToScene(item.num)}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-medium text-slate-200 hover:border-rose-500/50 hover:text-rose-300 transition-all cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
