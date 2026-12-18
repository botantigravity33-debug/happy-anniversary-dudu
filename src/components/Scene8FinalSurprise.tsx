import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, ArrowRight, Star } from 'lucide-react';
import { triggerGrandFinaleConfetti, triggerHeartConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';

interface Scene8Props {
  finalData: {
    heading: string;
    subheading: string;
    tagline: string;
    photoUrl: string;
  };
  husbandName: string;
  onNext: () => void;
}

export const Scene8FinalSurprise: React.FC<Scene8Props> = ({ finalData, husbandName, onNext }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGift = () => {
    soundFx.playSparkle();
    triggerGrandFinaleConfetti();
    triggerHeartConfetti();
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10">
      
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto text-center mb-6 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium">
          <Gift className="w-4 h-4 text-amber-400" />
          <span>The Grand Anniversary Gift</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          The Final Surprise 🎁
        </h2>
      </div>

      <div className="max-w-3xl w-full mx-auto text-center">
        <AnimatePresence mode="wait">
          
          {/* UNOPENED GIFT BOX */}
          {!isOpen ? (
            <motion.div
              key="gift-box"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="glass-card p-8 sm:p-12 rounded-3xl border border-amber-500/30 shadow-2xl space-y-8"
            >
              <p className="text-amber-200 font-serif italic text-lg sm:text-xl">
                I saved something very special for you...
              </p>

              {/* Shaking Gift Box Illustration */}
              <motion.div
                animate={{ rotate: [-2, 2, -2], y: [0, -6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-36 h-36 sm:w-44 sm:h-44 mx-auto relative cursor-pointer group"
                onClick={handleOpenGift}
              >
                <div className="w-full h-full bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 rounded-2xl shadow-2xl p-4 relative flex items-center justify-center border-2 border-amber-300/60 box-glow-gold">
                  {/* Ribbon Horizontal & Vertical */}
                  <div className="absolute inset-y-0 w-8 bg-amber-300/80 my-auto shadow-inner" />
                  <div className="absolute inset-x-0 h-8 bg-amber-300/80 mx-auto shadow-inner" />
                  
                  {/* Top Bow */}
                  <div className="absolute -top-6 inset-x-0 mx-auto w-16 h-10 bg-amber-300 rounded-full shadow-lg border border-amber-400 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-rose-600 fill-rose-600" />
                  </div>
                </div>
              </motion.div>

              <div>
                <button
                  onClick={handleOpenGift}
                  className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-slate-950 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 rounded-full shadow-2xl box-glow-gold hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-rose-700" />
                  <span>OPEN GIFT 🎁</span>
                </button>
              </div>
            </motion.div>
          ) : (
            
            /* REVEALED GRAND SURPRISE */
            <motion.div
              key="gift-revealed"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring', damping: 18 }}
              className="glass-card-rose p-6 sm:p-10 rounded-3xl border-2 border-rose-400/50 shadow-2xl space-y-6 text-center"
            >
              <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-semibold uppercase tracking-widest bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/30">
                <Star className="w-4 h-4 fill-amber-300" />
                <span>My Endless Love For You</span>
                <Star className="w-4 h-4 fill-amber-300" />
              </div>

              {/* Main Banner Heading */}
              <h3 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight tracking-tight">
                {finalData.heading}
              </h3>

              {/* Large Portrait Frame */}
              <div className="max-w-lg mx-auto relative rounded-2xl overflow-hidden border-4 border-amber-300/40 shadow-2xl bg-slate-950/60">
                <img
                  src={finalData.photoUrl}
                  alt="Our Favorite Picture"
                  className="w-full h-auto max-h-[70vh] object-contain mx-auto block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-left">
                  <p className="text-white font-serif text-lg font-bold">
                    {husbandName} & Me ❤️
                  </p>
                </div>
              </div>

              {/* Subheading & Tagline */}
              <div className="space-y-1">
                <h4 className="text-2xl sm:text-3xl font-serif font-bold text-rose-300">
                  {finalData.subheading}
                </h4>
                <p className="text-amber-200 font-serif italic text-lg sm:text-xl">
                  "{finalData.tagline}"
                </p>
              </div>

              {/* Final Summary Button */}
              <div className="pt-4">
                <button
                  onClick={() => { soundFx.playPop(); onNext(); }}
                  className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <span>Enter the Final Screen ❤️</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};
