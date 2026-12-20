import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const titles = ["React Specialist", "Cloud Architect", "AI Integration Dev"];
  const [typedText, setTypedText] = useState("");
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    let currentText = titles[titleIdx];
    let i = 0;
    
    // Type the text
    const interval = setInterval(() => {
      setTypedText(currentText.substring(0, i));
      i++;
      if (i > currentText.length) {
        clearInterval(interval);
        // Wait and then clear/switch
        setTimeout(() => {
          setTitleIdx((prev) => (prev + 1) % titles.length);
        }, 2000);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [titleIdx]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 w-full z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center w-full flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="flex flex-col items-center relative w-full"
          style={{ willChange: "transform" }}
        >
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#00f3ff]/20 blur-[100px] rounded-full pointer-events-none"></div>
          
          {/* KATHAN - Large Outline Text */}
          <h1 
            className="text-[80px] md:text-[140px] leading-none font-black uppercase tracking-tighter"
            style={{
              WebkitTextStroke: "2px rgba(255, 255, 255, 0.8)",
              color: "transparent",
              textShadow: "0 0 20px rgba(255,255,255,0.1)"
            }}
          >
            KATHAN
          </h1>

          {/* DARJI - Large Solid Gradient Text */}
          <h1 className="text-[80px] md:text-[140px] leading-none font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#bc13fe] drop-shadow-[0_0_30px_rgba(0,243,255,0.4)] relative z-10 mb-4">
            DARJI
          </h1>
        </motion.div>
        
        {/* Dynamic Role Text */}
        <h2 className="text-2xl md:text-4xl font-mono text-white mb-6 h-10 flex items-center justify-center">
          <span className="text-[#00f3ff] font-semibold">{typedText}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-[3px] h-8 bg-[#bc13fe] ml-2 inline-block shadow-[0_0_10px_#bc13fe]"
          />
        </h2>

        {/* Subtitle / Tagline */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl px-4 leading-relaxed font-light mb-10">
          Building <span className="text-white font-medium">intelligent, scalable systems</span> at the intersection of <span className="text-[#00f3ff]">cloud architecture</span> and <span className="text-[#bc13fe]">artificial intelligence</span>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 243, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-2 rounded-full border border-[#00f3ff] bg-[#00f3ff]/10 text-[#00f3ff] text-sm tracking-widest font-bold uppercase transition-all duration-300"
          >
            Access Projects
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(188, 19, 254, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full border border-[#bc13fe] bg-[#bc13fe]/10 text-[#bc13fe] text-sm tracking-widest font-bold uppercase transition-all duration-300"
          >
            Open Comm Link
          </motion.button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16 border-t border-white/10 pt-10 mx-auto max-w-4xl px-4">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-[#00f3ff] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">4+</span>
            <span className="text-xs text-gray-500 tracking-widest uppercase mt-2">Real Projects</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-[#00f3ff] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">10+</span>
            <span className="text-xs text-gray-500 tracking-widest uppercase mt-2">Technologies</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-[#bc13fe] drop-shadow-[0_0_10px_rgba(188,19,254,0.5)]">2</span>
            <span className="text-xs text-gray-500 tracking-widest uppercase mt-2">Certifications</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-[#bc13fe] drop-shadow-[0_0_10px_rgba(188,19,254,0.5)]">100%</span>
            <span className="text-xs text-gray-500 tracking-widest uppercase mt-2">Cloud-Ready</span>
          </div>
        </div>

      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">Scroll to Initialize</span>
      </motion.div>
    </section>
  );
}
