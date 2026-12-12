import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Cake, ArrowRight, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface Scene1Props {
  onNext: () => void;
  husbandName: string;
  subheading: string;
  message: string;
}

export const Scene1BirthdayReveal: React.FC<Scene1Props> = ({ onNext, husbandName, subheading, message }) => {
  const handleNext = () => {
    soundFx.playPop();
    onNext();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 pt-20 relative z-10">
      
      <div className="max-w-2xl w-full mx-auto text-center space-y-8 glass-card p-8 sm:p-12 rounded-3xl border border-rose-500/30 shadow-2xl relative overflow-hidden">
        
        {/* Top ambient glow inside card */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-32 bg-rose-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Central Animated Cake Icon illustration */}
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 15 }}
          className="relative inline-block my-2"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 p-1 shadow-xl shadow-rose-500/30 animate-pulse-glow">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
              <Cake className="w-12 h-12 sm:w-14 sm:h-14 text-rose-400" />
            </div>
          </div>
          
          {/* Floating heart badge */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-2 -right-2 bg-rose-600 text-white p-2 rounded-full shadow-lg"
          >
            <Heart className="w-5 h-5 fill-white" />
          </motion.div>
        </motion.div>

        {/* Main Heading */}
        <div className="space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl font-bold font-serif text-white tracking-tight"
          >
            Happy Anniversary, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-300 to-amber-200">{husbandName}</span> ❤️
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-rose-300/90 font-serif italic text-lg sm:text-xl font-medium"
          >
            "{subheading}"
          </motion.p>
        </div>

        {/* Romantic Message Body */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm max-w-lg mx-auto"
        >
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
            "{message}"
          </p>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="pt-4"
        >
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-xl hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>There's More... 💕</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

      </div>
    </div>
  );
};
