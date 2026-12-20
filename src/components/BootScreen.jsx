import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLines = [
  "$ Initializing Kathan OS v2.4.1...",
  "$ Checking system integrity...",
  "[OK] Memory allocation: 16GB",
  "$ Loading Cloud Modules...",
  "[OK] AWS Services: Connected",
  "[OK] Kubernetes Cluster: Online",
  "$ Initializing Neural Core...",
  "[OK] Gemini AI Agent: Calibrated",
  "$ Configuring Development Stack...",
  "[OK] React | Node | MongoDB: Ready",
  "$ Authenticating User Identity..."
];

export default function BootScreen({ onComplete }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLineText, setCurrentLineText] = useState("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    setTimeStr(new Date().toLocaleTimeString('en-US', { hour12: false }));
    const interval = setInterval(() => {
      setTimeStr(new Date().toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Character by character typing logic
  useEffect(() => {
    if (currentLineIndex < bootLines.length) {
      const targetLine = bootLines[currentLineIndex];
      if (currentCharIndex < targetLine.length) {
        // Use a consistent, very fast timeout for buttery smooth typing
        const timer = setTimeout(() => {
          setCurrentLineText(targetLine.substring(0, currentCharIndex + 2));
          setCurrentCharIndex(prev => prev + 2);
        }, 15); 
        return () => clearTimeout(timer);
      } else {
        // Line finished
        const timer = setTimeout(() => {
          setDisplayedLines(prev => [...prev, targetLine]);
          setCurrentLineText("");
          setCurrentCharIndex(0);
          setCurrentLineIndex(prev => prev + 1);
        }, 50); // Faster line break
        return () => clearTimeout(timer);
      }
    } else if (progress < 100) {
      const timer = setTimeout(() => {
        setProgress((prev) => Math.min(prev + Math.floor(Math.random() * 20) + 10, 100)); // faster, smoother progress
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, currentCharIndex, progress]);

  useEffect(() => {
    if (progress >= 100) {
      const t1 = setTimeout(() => setShowWelcome(true), 200);
      const t2 = setTimeout(() => onComplete(), 3000); 
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000] text-[#00D9FF] font-mono p-4 overflow-hidden"
    >
      {/* Cinematic Glitch & CRT layer */}
      <div className="absolute inset-0 scanlines opacity-40 z-10"></div>
      <div className="absolute top-0 bottom-0 left-0 right-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#000000_150%)] z-10 pointer-events-none"></div>

      <AnimatePresence>
        {!showWelcome ? (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20, filter: 'blur(5px)' }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-3xl bg-[#000508]/80 backdrop-blur-xl rounded-xl border border-[#00D9FF]/30 shadow-[0_0_50px_rgba(0,217,255,0.1),inset_0_0_20px_rgba(0,217,255,0.05)] overflow-hidden flex flex-col min-h-[450px] relative z-20"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-[#00D9FF]/20 bg-[#00D9FF]/5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00D9FF] animate-pulse shadow-[0_0_10px_#00D9FF]"></div>
                <span className="text-sm uppercase tracking-widest font-bold opacity-90 text-[#00D9FF] drop-shadow-[0_0_5px_#00D9FF]">KATHAN OS KERNEL</span>
              </div>
              <span className="text-xs opacity-50 tracking-wider text-[#00D9FF]">{timeStr}</span>
            </div>

            {/* Terminal Body */}
            <div className="p-8 flex flex-col gap-3 text-sm md:text-base flex-grow">
              {displayedLines.map((line, idx) => (
                <div 
                  key={idx}
                  className={`${line.includes('[OK]') ? 'text-[#00D9FF]' : 'text-gray-300'} opacity-90`}
                >
                  {line}
                </div>
              ))}
              
              {/* Active Typing Line */}
              {currentLineIndex < bootLines.length && (
                <div className="flex items-center">
                  <span className={`${bootLines[currentLineIndex].includes('[OK]') ? 'text-[#00D9FF]' : 'text-gray-300'} opacity-90`}>
                    {currentLineText}
                  </span>
                  <div className="w-2.5 h-5 bg-[#00D9FF] ml-1 shadow-[0_0_8px_#00D9FF] animate-pulse"></div>
                </div>
              )}
            </div>

            {/* Terminal Footer - Progress */}
            {currentLineIndex >= bootLines.length && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 border-t border-[#00D9FF]/10 bg-[#00D9FF]/[0.02]"
              >
                <div className="w-full h-2 bg-[#00D9FF]/10 rounded-full overflow-hidden relative shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]">
                  <motion.div
                    className="absolute top-0 left-0 h-full bg-[#00D9FF] shadow-[0_0_15px_#00D9FF]"
                    style={{ width: `${progress}%` }}
                    layout
                  />
                  <div className="absolute top-0 bottom-0 left-0 right-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.4)_50%,transparent_100%)] w-[100px] animate-[shimmer_1.5s_infinite] mix-blend-overlay"></div>
                </div>
                <div className="flex justify-between mt-3 text-xs tracking-widest uppercase">
                  <span className={progress === 100 ? "text-[#00D9FF] font-bold drop-shadow-[0_0_5px_#00D9FF]" : "text-gray-500"}>
                    {progress === 100 ? "IDENTITY VERIFIED" : "VERIFYING IDENTITY..."}
                  </span>
                  <span className="text-[#00D9FF] font-bold">{Math.min(progress, 100)}%</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center absolute inset-0 z-50 pointer-events-none"
          >
            <div className="flex flex-col items-center gap-4 md:gap-8 px-4">
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.2, duration: 1 }}
                data-text="WELCOME TO"
                className="glitch-text text-xl md:text-3xl font-bold tracking-[0.4em] text-cyan-400 uppercase"
              >
                Welcome to
              </motion.h2>
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                data-text="KATHAN'S WORLD"
                className="glitch-text text-3xl sm:text-5xl md:text-8xl font-black tracking-[0.1em] text-white drop-shadow-[0_0_40px_rgba(0,217,255,1)] uppercase"
              >
                KATHAN'S WORLD
              </motion.h1>
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0, 1, 0.5, 1] }}
              transition={{ delay: 0.8, duration: 1, times: [0, 0.4, 0.6, 1] }}
              className="flex items-center gap-4 border border-[#B300FF]/30 px-6 py-2 bg-[#B300FF]/10 backdrop-blur-sm rounded shadow-[0_0_20px_rgba(179,0,255,0.2)]"
            >
              <div className="w-2 h-2 rounded-full bg-[#B300FF] shadow-[0_0_10px_#B300FF] animate-pulse"></div>
              <p className="text-[#B300FF] tracking-widest text-sm md:text-base font-bold uppercase drop-shadow-[0_0_5px_#B300FF]">
                Identity Confirmed &bull; Access Granted
              </p>
              <div className="w-2 h-2 rounded-full bg-[#B300FF] shadow-[0_0_10px_#B300FF] animate-pulse"></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
