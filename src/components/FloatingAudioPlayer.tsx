import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Disc } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface FloatingAudioPlayerProps {
  bgMusicUrl: string;
  autoPlayTriggered: boolean;
}

export const FloatingAudioPlayer: React.FC<FloatingAudioPlayerProps> = ({ bgMusicUrl, autoPlayTriggered }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);


  useEffect(() => {
    const audio = new Audio(bgMusicUrl);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [bgMusicUrl]);

  // Attempt autoplay when surprise opened
  useEffect(() => {
    if (autoPlayTriggered && audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Autoplay waiting for user interaction:", err);
      });
    }
  }, [autoPlayTriggered]);

  const togglePlay = () => {
    soundFx.playPop();
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(console.error);
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundFx.setMuted(nextMute);
    if (audioRef.current) {
      audioRef.current.muted = nextMute;
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2">
      <div className="glass-card rounded-full p-1.5 px-3 flex items-center gap-2 border border-rose-500/30 shadow-xl backdrop-blur-md">
        <button
          onClick={togglePlay}
          className="flex items-center gap-2 text-rose-300 hover:text-white transition-colors cursor-pointer group"
          title={isPlaying ? "Pause Music" : "Play Music"}
        >
          <div className={`p-2 rounded-full ${isPlaying ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
            <Disc className={`w-5 h-5 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
          </div>
          <span className="text-xs font-medium hidden sm:inline text-rose-200">
            {isPlaying ? "Romantic Soundtrack" : "Play Music"}
          </span>
        </button>

        <div className="h-4 w-px bg-slate-700/60 my-auto" />

        <button
          onClick={toggleMute}
          className="p-2 text-slate-300 hover:text-rose-400 transition-colors rounded-full cursor-pointer"
          title={isMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
        </button>
      </div>
    </div>
  );
};
