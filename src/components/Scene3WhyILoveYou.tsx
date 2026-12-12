import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Shield, Smile, Zap, Coffee, Feather, Crown, ArrowRight, RotateCw } from 'lucide-react';
import type { LoveCardItem } from '../data/birthdayData';
import { triggerHeartConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundEffects';


interface Scene3Props {
  cards: LoveCardItem[];
  onNext: () => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Heart,
  Smile,
  Shield,
  Zap,
  Coffee,
  Feather,
  Sparkles,
  Crown
};

export const Scene3WhyILoveYou: React.FC<Scene3Props> = ({ cards, onNext }) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const handleFlip = (id: number) => {
    soundFx.playFlip();
    const isNowFlipped = !flippedCards[id];
    setFlippedCards(prev => ({ ...prev, [id]: isNowFlipped }));

    if (isNowFlipped) {
      triggerHeartConfetti();
    }
  };

  const flippedCount = Object.values(flippedCards).filter(Boolean).length;

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10">
      
      {/* Section Header */}
      <div className="max-w-3xl w-full mx-auto text-center mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
          <span>Tap Each Card to Flip & Discover</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          8 Reasons Why I Love You 💌
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto">
          Out of thousands of reasons, here are eight special truths straight from my heart.
        </p>

        {/* Counter Progress */}
        <div className="inline-block px-4 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-semibold text-rose-300">
          Discovered: <span className="text-white font-bold">{flippedCount}</span> / {cards.length} Secret Cards
        </div>
      </div>

      {/* 3D Cards Grid */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-2">
        {cards.map((card, idx) => {
          const isFlipped = !!flippedCards[card.id];
          const IconComp = ICON_MAP[card.iconName] || Heart;

          return (
            <div
              key={card.id}
              className="h-64 sm:h-72 w-full perspective-1000 cursor-pointer group"
              onClick={() => handleFlip(card.id)}
            >
              <motion.div
                className="w-full h-full relative transform-style-3d transition-transform duration-700 ease-out"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
              >
                {/* FRONT FACE (Facedown Teaser) */}
                <div className="absolute inset-0 w-full h-full rounded-2xl glass-card border border-rose-500/30 p-6 flex flex-col items-center justify-between text-center backface-hidden shadow-xl group-hover:border-rose-400/60 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300">
                    <Heart className="w-6 h-6 fill-rose-500/40" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-rose-400 font-semibold">
                      Reason #{idx + 1}
                    </span>
                    <p className="font-serif italic text-lg sm:text-xl text-white font-medium">
                      "{card.teaser}"
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs text-rose-300 font-medium bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-500/20 group-hover:bg-rose-500/20">
                    <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
                    <span>Tap to flip open</span>
                  </div>
                </div>

                {/* BACK FACE (Revealed Message) */}
                <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-b from-slate-900 via-rose-950/80 to-slate-900 border border-rose-400/50 p-6 flex flex-col justify-between text-left rotate-y-180 backface-hidden shadow-2xl overflow-y-auto">
                  <div className="flex items-center justify-between pb-2 border-b border-rose-500/20">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg bg-gradient-to-r ${card.color} text-white shadow-md`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="font-serif font-bold text-base text-rose-200">
                        {card.title}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">#{idx + 1}</span>
                  </div>

                  <p className="text-slate-100 text-sm leading-relaxed my-auto font-light">
                    "{card.message}"
                  </p>

                  <div className="pt-2 text-right">
                    <span className="text-[11px] text-rose-300/80 font-serif italic">
                      Always & Forever ❤️
                    </span>
                  </div>
                </div>

              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Next Step Button */}
      <div className="mt-12 text-center">
        <button
          onClick={() => { soundFx.playPop(); onNext(); }}
          className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <span>"Our Story Timeline" 🕰️</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};
