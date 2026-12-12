import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles, ArrowRight, Feather } from 'lucide-react';
import { triggerHeartConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';


interface LoveLetterData {
  salutation: string;
  p1: string;
  p2: string;
  p3: string;
  p4: string;
  closing: string;
  signature: string;
}

interface Scene5Props {
  letter: LoveLetterData;
  husbandName: string;
  onNext: () => void;
}

export const Scene5LoveLetter: React.FC<Scene5Props> = ({ letter, husbandName, onNext }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    soundFx.playFlip();
    triggerHeartConfetti();
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10">
      
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Feather className="w-4 h-4 text-rose-400" />
          <span>A Sealed Message For Your Eyes Only</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          Interactive Love Letter 💌
        </h2>
      </div>

      <div className="max-w-2xl w-full mx-auto relative flex items-center justify-center min-h-[480px]">
        <AnimatePresence mode="wait">
          
          {/* STATE 1: SEALED ENVELOPE */}
          {!isOpen ? (
            <motion.div
              key="sealed-envelope"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full glass-card p-8 sm:p-12 rounded-3xl border border-rose-500/40 shadow-2xl text-center space-y-8 relative overflow-hidden"
            >
              {/* Decorative Envelope Lines */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 p-1 shadow-2xl shadow-rose-500/40 flex items-center justify-center animate-pulse-glow">
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                  <Mail className="w-12 h-12 text-rose-400" />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-rose-300 font-serif italic text-lg sm:text-xl">
                  You have one final confidential letter...
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Sealed with Love for {husbandName}
                </h3>
              </div>

              <div>
                <button
                  onClick={handleOpenLetter}
                  className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 rounded-full shadow-2xl box-glow-rose hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>OPEN LETTER ❤️</span>
                </button>
              </div>
            </motion.div>
          ) : (
            
            /* STATE 2: OPENED LOVE LETTER STATIONERY */
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring', damping: 20 }}
              className="w-full bg-amber-50/95 text-slate-900 p-6 sm:p-10 rounded-3xl shadow-2xl border-4 border-amber-200/80 relative space-y-6 text-left transform rotate-1 backdrop-blur-md"
            >
              {/* Wax Seal Accent at Top Corner */}
              <div className="absolute -top-5 -right-3 w-14 h-14 rounded-full bg-rose-700 text-amber-200 flex items-center justify-center shadow-lg border-2 border-rose-400 font-serif font-bold text-xs rotate-12">
                <Heart className="w-6 h-6 fill-amber-200" />
              </div>

              {/* Letter Header */}
              <div className="border-b border-amber-200 pb-3">
                <h3 className="font-handwriting text-3xl sm:text-4xl text-rose-700 font-bold tracking-wide">
                  {letter.salutation}
                </h3>
              </div>

              {/* Letter Paragraphs in Beautiful Cursive / Serif */}
              <div className="space-y-4 font-serif text-slate-800 text-base sm:text-lg leading-relaxed italic">
                <p>{letter.p1}</p>
                <p>{letter.p2}</p>
                <p>{letter.p3}</p>
                <p>{letter.p4}</p>
              </div>

              {/* Sign Off */}
              <div className="pt-4 border-t border-amber-200 space-y-1 text-right">
                <p className="font-serif italic text-rose-800 text-base font-semibold">
                  {letter.closing}
                </p>
                <p className="font-handwriting text-3xl text-rose-600 font-bold">
                  {letter.signature}
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Next Step Button */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => { soundFx.playPop(); onNext(); }}
            className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <span>"How Well Do You Know Us?" 🎮</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}

    </div>
  );
};
