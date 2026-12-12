import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  symbol: string;
}

export const FloatingParticles: React.FC<{ activeScene?: number }> = ({ activeScene = 0 }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate background glowing stars
    const newStars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 3,
    }));
    setStars(newStars);

    // Generate floating symbols (hearts, sparkles, stars)
    const symbols = ['❤️', '✨', '💖', '🌸', '💕', '⭐', '💗'];
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 14 + 12,
      duration: Math.random() * 10 + 12,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.3,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dark romantic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-rose-950/30 to-slate-950 opacity-90" />

      {/* Subtle ambient glowing spots */}
      <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/6 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      {/* Twinkling background stars */}
      {stars.map((star) => (
        <motion.div
          key={`star-${star.id}`}
          className="absolute bg-white rounded-full opacity-80"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: '0 0 6px rgba(255, 255, 255, 0.9)',
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: 2.5 + (star.id % 3),
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Floating hearts & sparkles */}
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          className="absolute select-none"
          style={{
            left: `${p.x}%`,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
          }}
          initial={{ y: '105vh', rotate: 0 }}
          animate={{
            y: '-10vh',
            x: [`${p.x}%`, `${p.x + (p.id % 2 === 0 ? 5 : -5)}%`, `${p.x}%`],
            rotate: [0, p.id % 2 === 0 ? 25 : -25, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        >
          {p.symbol}
        </motion.div>
      ))}

      {/* Animated balloons in specific scenes */}
      {activeScene >= 1 && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { color: 'from-rose-500 to-red-600', left: '8%', delay: 0 },
            { color: 'from-amber-400 to-orange-500', left: '88%', delay: 1.2 },
            { color: 'from-pink-500 to-rose-600', left: '18%', delay: 2.5 },
            { color: 'from-purple-500 to-indigo-600', left: '78%', delay: 3.8 },
          ].map((b, idx) => (
            <motion.div
              key={`balloon-${idx}`}
              className="absolute bottom-0 flex flex-col items-center"
              style={{ left: b.left }}
              initial={{ y: '120vh' }}
              animate={{ y: '-120vh', x: [0, 15, -15, 0] }}
              transition={{
                duration: 18,
                repeat: Infinity,
                delay: b.delay,
                ease: 'easeInOut',
              }}
            >
              <div className={`w-12 h-16 sm:w-16 sm:h-20 rounded-full bg-gradient-to-t ${b.color} shadow-lg relative flex items-center justify-center`}>
                <div className="w-3 h-3 bg-white/40 rounded-full absolute top-2 left-3 blur-xs" />
                <span className="text-xs">❤️</span>
              </div>
              <div className="w-0.5 h-16 bg-white/30" />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
