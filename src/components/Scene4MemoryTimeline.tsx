import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, Sparkles, ArrowRight } from 'lucide-react';
import type { TimelineEvent } from '../data/birthdayData';
import { soundFx } from '../utils/soundEffects';


interface Scene4Props {
  events: TimelineEvent[];
  onNext: () => void;
}

export const Scene4MemoryTimeline: React.FC<Scene4Props> = ({ events, onNext }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 pt-24 pb-20 relative z-10">
      
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto text-center mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Clock className="w-4 h-4 text-rose-400" />
          <span>Our Love Journey Through Time</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
          Our Little Story ❤️
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto">
          Every chapter with you is my favorite chapter.
        </p>
      </div>

      {/* Vertical Timeline Container */}
      <div className="max-w-4xl w-full mx-auto relative px-2">
        {/* Central Vertical Glowing Line */}
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-rose-500 via-pink-500 to-amber-400 -translate-x-1/2 shadow-sm shadow-rose-500" />

        <div className="space-y-12 sm:space-y-16">
          {events.map((ev, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-center ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Central Timeline Badge Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/40 text-rose-300 font-bold text-xs">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  </div>
                </div>

                {/* Content Card */}
                <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${
                  isEven ? 'sm:pr-0 sm:text-left' : 'sm:pl-0 sm:text-right'
                }`}>
                  <div className="glass-card p-6 rounded-2xl border border-rose-500/20 shadow-xl space-y-4 hover:border-rose-400/40 transition-colors">
                    
                    {/* Badge & Year */}
                    <div className={`flex items-center gap-2 ${
                      isEven ? 'sm:justify-start' : 'sm:justify-end'
                    }`}>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {ev.year}
                      </span>
                      <span className="text-xs text-amber-300 font-mono flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {ev.badge}
                      </span>
                    </div>

                    {/* Titles */}
                    <div className="space-y-1">
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
                        {ev.title}
                      </h3>
                      <p className="text-rose-300 font-serif italic text-sm">
                        "{ev.subtitle}"
                      </p>
                    </div>

                    {/* Image Snapshot */}
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                      <img
                        src={ev.photoUrl}
                        alt={ev.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 text-sm leading-relaxed font-light">
                      {ev.description}
                    </p>

                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Next Step Button */}
      <div className="mt-16 text-center">
        <button
          onClick={() => { soundFx.playPop(); onNext(); }}
          className="inline-flex items-center gap-3 px-8 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <span>"Interactive Love Letter" 💌</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};
