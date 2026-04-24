
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';

interface MusicPlayerProps {
  onTrackChange?: (color: string) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ onTrackChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (onTrackChange) {
      onTrackChange(currentTrack.color);
    }
  }, [currentTrackIndex, onTrackChange]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    const prevIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentTrackIndex(prevIndex);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div id="music-player" className="w-full h-full flex items-center justify-between gap-8 md:gap-16">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
      />
      
      {/* Track Info */}
      <div className="flex items-center gap-5 w-48 md:w-64">
        <motion.div 
          animate={{ 
            rotate: isPlaying ? 360 : 0,
            scale: isPlaying ? [1, 1.05, 1] : 1
          }}
          transition={{ 
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-14 h-14 md:w-16 md:h-16 rounded-xl flex-shrink-0 border-2 shadow-2xl relative overflow-hidden"
          style={{ borderColor: currentTrack.color, backgroundColor: currentTrack.color + '20' }}
        >
           <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
           <div className="w-full h-full flex items-center justify-center">
             <Music size={24} style={{ color: currentTrack.color }} className="drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
           </div>
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="font-black text-sm md:text-base text-white tracking-tight truncate uppercase italic">{currentTrack.title}</h3>
              <p className="text-white/40 text-[10px] md:text-xs font-bold tracking-widest uppercase truncate">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Main Controls & Progress */}
      <div className="flex-1 max-w-2xl flex flex-col items-center gap-3">
        <div className="flex items-center gap-6 md:gap-10">
          <button 
            onClick={prevTrack}
            className="text-white/30 hover:text-white transition-all hover:scale-110 active:scale-95"
          >
            <SkipBack size={20} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-110 active:scale-90 transition-all group"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="text-white/30 hover:text-white transition-all hover:scale-110 active:scale-95"
          >
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>

        <div className="w-full flex items-center gap-4">
           <span className="text-[10px] font-mono text-white/30 w-10 text-right">
              {audioRef.current ? Math.floor(audioRef.current.currentTime / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00:00'}
           </span>
           <div className="flex-1 h-1.5 bg-white/5 rounded-full relative group cursor-pointer overflow-hidden backdrop-blur-md border border-white/5">
              <motion.div 
                className="absolute top-0 left-0 h-full shadow-[0_0_15px_white]"
                style={{ width: `${progress}%`, backgroundColor: 'white' }}
                initial={false}
              />
           </div>
           <span className="text-[10px] font-mono text-white/30 w-10">
              {audioRef.current && isFinite(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '00:00'}
           </span>
        </div>
      </div>

      {/* Volume Mock */}
      <div className="hidden lg:flex items-center justify-end gap-5 w-48 md:w-64">
        <Volume2 size={18} className="text-white/20" />
        <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden border border-white/5">
           <div className="h-full w-2/3" style={{ backgroundColor: currentTrack.color }} />
        </div>
      </div>
    </div>
  );
};
