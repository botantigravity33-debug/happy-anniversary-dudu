import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Cake, Sparkles, Heart, ArrowRight } from 'lucide-react';
import { triggerGrandFinaleConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';

interface Scene7Props {
  wishMessage: string;
  husbandName: string;
  onNext: () => void;
}

export const Scene7BirthdayCake: React.FC<Scene7Props> = ({ wishMessage, husbandName, onNext }) => {
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true]);
  const [blownOut, setBlownOut] = useState(false);

  const handleBlowCandle = (index: number) => {
    soundFx.playBlowOut();

    const updated = [...litCandles];
    updated[index] = false;
    setLitCandles(updated);

    // If all candles blown out
    if (updated.every(isLit => !isLit)) {
      setBlownOut(true);
      triggerGrandFinaleConfetti();
    }
  };

  const blowAllCandles = () => {
    soundFx.playBlowOut();
    setLitCandles([false, false, false]);
    setBlownOut(true);
    triggerGrandFinaleConfetti();
  };

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10 transition-colors duration-1000 ${
      blownOut ? 'bg-slate-950/90' : ''
    }`}>
      
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Cake className="w-4 h-4 text-rose-400" />
          <span>Interactive Anniversary Wish Moment</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          Make a Wish, {husbandName}... ✨
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto">
          {!blownOut ? "Close your eyes, make your deepest wish, and tap the candles to blow them out!" : "Your wish has been sent to the stars! ✨"}
        </p>
      </div>

      {/* Main Cake Container */}
      <div className="max-w-xl w-full mx-auto text-center">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-rose-500/30 shadow-2xl space-y-10 relative overflow-hidden">
          
          {/* Animated Interactive Cake Artwork */}
          <div className="relative py-8 flex flex-col items-center justify-center">
            
            {/* Candles Row */}
            <div className="flex justify-center gap-8 sm:gap-12 mb-3 relative z-20">
              {litCandles.map((isLit, idx) => (
                <div key={idx} className="flex flex-col items-center cursor-pointer group" onClick={() => isLit && handleBlowCandle(idx)}>
                  
                  {/* Candle Flame */}
                  <div className="h-10 flex items-end justify-center">
                    {isLit ? (
                      <motion.div
                        className="relative"
                        animate={{ scale: [1, 1.15, 0.95, 1], rotate: [-2, 2, -1, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                      >
                        {/* Glow halo */}
                        <div className="absolute -inset-2 bg-amber-400/40 rounded-full blur-md" />
                        <Flame className="w-7 h-7 text-amber-400 fill-amber-300 animate-flame" />
                      </motion.div>
                    ) : (
                      /* Smoke Puff Animation */
                      <motion.div
                        initial={{ opacity: 1, y: 0, scale: 0.5 }}
                        animate={{ opacity: 0, y: -25, scale: 1.8 }}
                        transition={{ duration: 1.5 }}
                        className="text-slate-400 text-xs font-bold"
                      >
                        💨
                      </motion.div>
                    )}
                  </div>

                  {/* Candle Body */}
                  <div className={`w-4 h-14 sm:w-5 sm:h-16 rounded-t-md shadow-md transition-colors ${
                    idx === 0 ? 'bg-gradient-to-b from-rose-400 to-rose-600' : idx === 1 ? 'bg-gradient-to-b from-amber-300 to-amber-500' : 'bg-gradient-to-b from-pink-400 to-pink-600'
                  }`}>
                    {/* Stripes */}
                    <div className="w-full h-2 bg-white/30 my-2" />
                    <div className="w-full h-2 bg-white/30" />
                  </div>
                </div>
              ))}
            </div>

            {/* Cake Tiers */}
            <div className="w-full max-w-xs sm:max-w-sm space-y-1 relative z-10">
              {/* Top Tier */}
              <div className="h-14 sm:h-16 rounded-t-2xl bg-gradient-to-r from-rose-500 via-pink-400 to-rose-500 shadow-md relative overflow-hidden flex items-center justify-center border-b-2 border-white/20">
                <div className="absolute top-0 inset-x-0 h-4 bg-white/30 rounded-t-2xl" />
                <span className="text-white text-xs tracking-widest uppercase font-bold">✨ Happy Anniversary ✨</span>
              </div>
              
              {/* Bottom Tier */}
              <div className="h-16 sm:h-20 rounded-b-2xl bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 shadow-xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-0 inset-x-0 h-4 bg-amber-300/30" />
                <div className="flex gap-4">
                  <Heart className="w-5 h-5 text-pink-200 fill-pink-200" />
                  <Heart className="w-5 h-5 text-amber-200 fill-amber-200" />
                  <Heart className="w-5 h-5 text-pink-200 fill-pink-200" />
                </div>
              </div>
            </div>

            {/* Cake Plate */}
            <div className="w-64 sm:w-80 h-4 bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700 rounded-full shadow-2xl -mt-1" />

          </div>

          {/* Blow Out All Helper Button */}
          {!blownOut && (
            <div className="pt-2">
              <button
                onClick={blowAllCandles}
                className="px-6 py-2.5 rounded-full bg-slate-900/80 border border-slate-700 text-xs font-semibold text-rose-300 hover:text-white hover:bg-rose-950/40 transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Tap to Blow All Candles 💨
              </button>
            </div>
          )}

          {/* Wish Result Message */}
          <AnimatePresence>
            {blownOut && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 pt-4 border-t border-rose-500/30"
              >
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-200 to-amber-200">
                  "{wishMessage}"
                </h3>
                
                <p className="text-slate-300 text-sm font-light">
                  May our years together be blessed with endless health, happiness, laughter, and love.
                </p>

                <div className="pt-4">
                  <button
                    onClick={() => { soundFx.playPop(); onNext(); }}
                    className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <span>One Last Surprise ❤️</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

    </div>
  );
};
