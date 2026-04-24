
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSnake } from '../hooks/useSnake';
import { GRID_SIZE } from '../constants';
import { Trophy, RefreshCcw, Play as PlayIcon } from 'lucide-react';

interface SnakeGameProps {
  accentColor: string;
  controller: any;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ accentColor, controller }) => {
  const { 
    snake, 
    food, 
    score, 
    isGameOver, 
    isPaused, 
    setIsPaused, 
    resetGame 
  } = controller;

  return (
    <div id="snake-game-container" className="relative flex flex-col items-center gap-6">
      {/* Game Header */}
      <div className="flex justify-between w-full max-w-[400px] items-center px-2">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 border border-white/10"
            style={{ borderColor: accentColor + '40' }}
          >
            <Trophy size={20} style={{ color: accentColor }} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Score</p>
            <p className="text-xl font-mono font-bold text-white leading-none">
              {score.toString().padStart(4, '0')}
            </p>
          </div>
        </div>
        
        <button
          onClick={resetGame}
          className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all active:scale-95"
        >
          <RefreshCcw size={20} />
        </button>
      </div>

      {/* Game Board */}
      <div 
        id="game-board"
        className="relative bg-black/60 border-2 rounded-2xl overflow-hidden shadow-2xl"
        style={{ 
          borderColor: accentColor + '40',
          width: 'min(90vw, 400px)',
          aspectRatio: '1/1',
          boxShadow: `0 0 40px ${accentColor}10`
        }}
      >
        {/* Background Grid */}
        <div className="absolute inset-0 grid overflow-hidden opacity-10 pointer-events-none" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` 
          }}
        >
          {[...Array(GRID_SIZE * GRID_SIZE)].map((_, i) => (
            <div key={i} className="border-[0.5px] border-white/20" />
          ))}
        </div>

        {/* Snake & Food */}
        <div 
          className="absolute inset-0 grid" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` 
          }}
        >
          {/* Food */}
          <motion.div
            initial={false}
            animate={{ 
              scale: [0.7, 0.9, 0.7],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ 
              gridColumn: food.x + 1, 
              gridRow: food.y + 1,
              backgroundColor: '#ff00ea',
              boxShadow: '0 0 15px #ff00ea'
            }}
            className="w-full h-full rounded-full"
          />

          {/* Snake */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              initial={i === 0 ? { scale: 0.5 } : false}
              animate={{ scale: 1 }}
              style={{ 
                gridColumn: segment.x + 1, 
                gridRow: segment.y + 1,
                backgroundColor: i === 0 ? '#fff' : accentColor,
                boxShadow: i === 0 ? '0 0 15px #fff' : `0 0 10px ${accentColor}`,
                opacity: i === 0 ? 1 : Math.max(0.4, 0.8 - i / (snake.length + 5)),
                borderRadius: i === 0 ? '4px' : '2px',
                zIndex: snake.length - i
              }}
              className="w-full h-full p-[1px]"
            >
              <div className="w-full h-full rounded-[inherit] border border-white/10" />
            </motion.div>
          ))}
        </div>

        {/* Overlay Screens */}
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-8 text-center"
            >
              {isGameOver ? (
                <>
                  <motion.h2 
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    className="text-4xl font-black text-white mb-2 uppercase tracking-tighter"
                  >
                    System Critical
                  </motion.h2>
                  <p className="text-white/60 mb-8 text-sm">Connection lost. Feed sequence terminated.</p>
                  <button
                    onClick={resetGame}
                    style={{ backgroundColor: accentColor }}
                    className="flex items-center gap-3 px-8 py-4 rounded-full text-black font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                  >
                    <RefreshCcw size={20} />
                    Try Again
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-white mb-2 uppercase italic tracking-widest">Paused</h2>
                  <p className="text-white/40 mb-8 text-xs font-mono uppercase">Ready to resume</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    style={{ borderColor: accentColor }}
                    className="flex items-center gap-3 px-10 py-5 rounded-full border-2 text-white font-bold text-xl hover:bg-white/5 transition-all"
                  >
                    <PlayIcon size={24} fill="currentColor" />
                    RESUME
                  </button>
                  <p className="mt-8 text-white/20 text-xs font-mono">ARROWS TO NAVIGATE</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Visualizer Side Bars (optional decoration) */}
      <div className="flex gap-2 text-white/20 font-mono text-[10px] tracking-widest uppercase">
          <span>&lt; x-{snake[0].x} &gt;</span>
          <span>&lt; y-{snake[0].y} &gt;</span>
      </div>
    </div>
  );
};
