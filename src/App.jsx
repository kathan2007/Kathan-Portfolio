import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import BootScreen from './components/BootScreen';
import Background from './components/Background';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  const [isBooting, setIsBooting] = useState(true);

  const handleBootComplete = () => {
    setIsBooting(false);
  };

  return (
    <div className="relative min-h-screen bg-[#050b14] text-white selection:bg-neon-blue/30 selection:text-neon-cyan">
      <AnimatePresence mode="wait">
        {isBooting ? (
          <BootScreen key="boot" onComplete={handleBootComplete} />
        ) : (
          <div key="main" className="relative z-10 w-full flex flex-col items-center">
            <Background />
            <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-32 pb-32">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
