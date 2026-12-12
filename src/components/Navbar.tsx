import React, { useState } from 'react';
import { Heart, Menu, X, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface NavbarProps {
  currentScene: number;
  totalScenes: number;
  onSelectScene: (sceneIndex: number) => void;
  husbandName: string;
}

const SCENE_NAMES = [
  "Opening",
  "The Reveal 🎂",
  "Memories 📸",
  "Why I Love You 💌",
  "Our Story 🕰️",
  "Love Letter ✉️",
  "Our Quiz 🎮",
  "Make a Wish 🕯️",
  "Final Surprise 🎁",
  "Forever ❤️"
];

export const Navbar: React.FC<NavbarProps> = ({ currentScene, onSelectScene, husbandName }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (currentScene === 0) return null; // Don't show top navbar on opening landing screen

  const handleNav = (idx: number) => {
    soundFx.playPop();
    onSelectScene(idx);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 bg-slate-950/80 backdrop-blur-md border-b border-rose-500/20 shadow-lg transition-all duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Left Branding */}
        <button 
          onClick={() => handleNav(1)}
          className="flex items-center gap-2 text-rose-400 font-serif font-semibold text-base sm:text-lg hover:opacity-90 transition-opacity cursor-pointer"
        >
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
          <span className="tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200">
            For {husbandName} ❤️
          </span>
        </button>

        {/* Desktop Progress Dots */}
        <div className="hidden md:flex items-center gap-1.5 bg-slate-900/60 p-1.5 px-3 rounded-full border border-slate-800">
          {SCENE_NAMES.slice(1).map((name, idx) => {
            const sceneNum = idx + 1;
            const isActive = currentScene === sceneNum;
            const isPassed = currentScene > sceneNum;
            return (
              <button
                key={sceneNum}
                onClick={() => handleNav(sceneNum)}
                className={`relative px-2.5 py-1 text-xs font-medium rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/30'
                    : isPassed
                    ? 'text-rose-300 hover:bg-rose-950/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
                title={name}
              >
                {sceneNum}
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-full glass-card text-rose-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isOpen && (
        <div className="md:hidden mt-3 p-4 glass-card rounded-2xl border border-rose-500/20 shadow-2xl flex flex-col gap-2 animate-in fade-in slide-in-from-top duration-200">
          <div className="text-xs uppercase tracking-wider text-rose-400 font-semibold mb-1 px-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Jump to Scene:
          </div>
          <div className="grid grid-cols-2 gap-2">
            {SCENE_NAMES.slice(1).map((name, idx) => {
              const sceneNum = idx + 1;
              const isActive = currentScene === sceneNum;
              return (
                <button
                  key={sceneNum}
                  onClick={() => handleNav(sceneNum)}
                  className={`p-2.5 rounded-xl text-xs font-medium text-left transition-all cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md'
                      : 'bg-slate-900/60 text-slate-300 hover:bg-rose-950/40 border border-slate-800'
                  }`}
                >
                  <span>{name}</span>
                  <span className="opacity-60 text-[10px]">#{sceneNum}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
