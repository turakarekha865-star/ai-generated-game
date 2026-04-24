/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github } from 'lucide-react';
import { useSnake } from './hooks/useSnake';

export default function App() {
  const [accentColor, setAccentColor] = useState('#00f2ff');
  const snakeGame = useSnake();

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] flex flex-col font-sans overflow-hidden text-[#e2e8f0] selection:bg-white/20 p-6 md:p-8 gap-6">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, ${accentColor}20 0%, transparent 70%)`
          }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
      </div>

      {/* Header Section */}
      <header className="relative z-10 flex justify-between items-end border-b border-white/10 pb-6">
        <div className="flex flex-col">
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-bold mb-1">System Core v2.4</span>
          <h1 className="text-4xl font-black tracking-tighter italic neon-text-cyan uppercase leading-none" style={{ color: accentColor }}>
            SYNTRAX
          </h1>
        </div>
        
        <div className="flex gap-8 md:gap-12 items-end">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Legacy Record</span>
            <span className="text-2xl font-mono text-white/80">004,820</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-widest block mb-1" style={{ color: accentColor + '99' }}>Live Matrix</span>
            <span className="text-3xl font-mono font-bold" style={{ color: accentColor }}>
              {snakeGame.score.toString().padStart(6, '0')}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        
        {/* Sidebar Info */}
        <aside className="w-full lg:w-72 flex flex-col gap-4">
          <div className="glass p-5 rounded-2xl border border-white/5 flex-1 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -rotate-45 translate-x-16 -translate-y-16 pointer-events-none" />
            
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-white/60 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
              Up Next
            </h2>
            
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`p-4 rounded-xl border flex items-center gap-4 transition-all duration-300 ${i === 1 ? 'bg-white/5 border-white/10 shadow-lg' : 'border-transparent opacity-40 hover:opacity-100 hover:bg-white/5'}`}>
                   <div className="w-10 h-10 rounded-lg flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: i === 1 ? accentColor + '20' : 'rgba(255,255,255,0.05)' }}>
                      {i === 1 && <motion.div animate={{ height: [10, 20, 10] }} transition={{ repeat: Infinity }} className="w-0.5" style={{ backgroundColor: accentColor }} />}
                      {i === 1 && <motion.div animate={{ height: [15, 5, 15] }} transition={{ repeat: Infinity, delay: 0.2 }} className="w-0.5 mx-1" style={{ backgroundColor: accentColor }} />}
                      {i === 1 && <motion.div animate={{ height: [5, 15, 5] }} transition={{ repeat: Infinity, delay: 0.4 }} className="w-0.5" style={{ backgroundColor: accentColor }} />}
                   </div>
                   <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold truncate ${i === 1 ? 'neon-text-cyan' : 'text-white/80'}`} style={i === 1 ? { color: accentColor } : {}}>Track Alpha_{i}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-tighter">AI Subprocess • 03:42</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Difficulty Status */}
          <div className="glass p-5 rounded-2xl border border-white/5">
             <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase font-black tracking-widest text-white/40">Difficulty</span>
                <span className="text-[10px] font-bold tracking-tighter px-2 py-0.5 rounded" style={{ backgroundColor: accentColor + '20', color: accentColor }}>OVERDRIVE</span>
             </div>
             <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  className="h-full shadow-[0_0_10px]" 
                  style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} 
                />
             </div>
          </div>
        </aside>

        {/* Game Stage */}
        <section className="flex-1 glass rounded-3xl relative flex items-center justify-center p-8 border border-white/5 overflow-hidden group shadow-2xl">
           <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
             <div className="px-3 py-1.5 bg-black/60 rounded-lg border border-white/10 text-[9px] uppercase tracking-wider text-white/60 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                ARROWS TO NAVIGATE
             </div>
             <div className="px-3 py-1.5 bg-black/60 rounded-lg border border-transparent text-[9px] uppercase tracking-[0.2em] font-black neon-text-pink" style={{ borderColor: '#ff00ea20' }}>
                System Critical Area
             </div>
           </div>
           
           <SnakeGame controller={snakeGame} accentColor={accentColor} />
           
           {/* Decorative corner accents */}
           <div className="absolute top-0 left-0 w-8 h-8 lg:w-16 lg:h-16 border-t border-l border-white/10 rounded-tl-3xl pointer-events-none" />
           <div className="absolute top-0 right-0 w-8 h-8 lg:w-16 lg:h-16 border-t border-r border-white/10 rounded-tr-3xl pointer-events-none" />
           <div className="absolute bottom-0 left-0 w-8 h-8 lg:w-16 lg:h-16 border-b border-l border-white/10 rounded-bl-3xl pointer-events-none" />
           <div className="absolute bottom-0 right-0 w-8 h-8 lg:w-16 lg:h-16 border-b border-r border-white/10 rounded-br-3xl pointer-events-none" />
        </section>
      </main>

      {/* Footer Music Player */}
      <footer className="relative z-10 h-28 glass rounded-3xl flex items-center px-8 gap-10 border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
        <MusicPlayer onTrackChange={setAccentColor} />
      </footer>

      {/* Styled Grid Animation Keyframes */}
      <style>{`
        @keyframes grid-scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(100px); }
        }
      `}</style>
    </div>
  );
}
