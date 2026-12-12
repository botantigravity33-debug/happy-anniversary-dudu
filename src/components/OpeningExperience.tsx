import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Gift } from 'lucide-react';
import { triggerHeartConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';

interface OpeningExperienceProps {
  onOpenSurprise: () => void;
  husbandName: string;
}

export const OpeningExperience: React.FC<OpeningExperienceProps> = ({ onOpenSurprise, husbandName }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    soundFx.playSparkle();
    triggerHeartConfetti();
    setIsOpening(true);

    setTimeout(() => {
      onOpenSurprise();
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 1.05 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-hidden z-10"
    >
      {/* Glow aura */}
      <div className="absolute w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute w-[350px] h-[350px] bg-amber-500/15 rounded-full blur-[90px] pointer-events-none" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-md w-full mx-auto text-center space-y-8 relative z-20">
        
        {/* Floating Heart Icon badge */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="inline-flex items-center justify-center p-4 glass-card-rose rounded-full shadow-2xl mb-2"
        >
          <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" />
        </motion.div>

        {/* Text Sequence */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-rose-300 font-serif italic text-lg sm:text-xl tracking-wide"
          >
            Today celebrates a love that's forever... ❤️
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight leading-tight"
          >
            Are you ready for your surprise, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-amber-200">{husbandName}</span>?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-slate-300 text-sm sm:text-base font-light max-w-xs mx-auto"
          >
            A magical anniversary journey crafted with all my love, just for you.
          </motion.p>
        </div>

        {/* Glowing Interactive CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 150, delay: 1.2 }}
          className="pt-4"
        >
          <button
            onClick={handleClick}
            disabled={isOpening}
            className="relative group inline-flex items-center justify-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 rounded-full shadow-2xl box-glow-rose hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Shimmer sweep */}
            <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <Sparkles className="w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            <span>OPEN YOUR SURPRISE ✨</span>
            <Gift className="w-5 h-5 text-rose-200" />
          </button>
        </motion.div>

        {/* Floating clue hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.8 }}
          className="text-xs text-rose-300/80 italic font-serif"
        >
          💡 Turn up your sound for the best experience 💕
        </motion.p>
      </div>
    </motion.div>
  );
};
