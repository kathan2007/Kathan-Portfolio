import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTerminal, FaTimes, FaPaperPlane } from 'react-icons/fa';

import novaImage from '../assets/nova.png';

export default function NovaAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [messages, setMessages] = useState([
    { text: "System online. I am NOVA, core intelligence interface.", sender: "nova" },
    { text: "Hello friends, welcome to Kathan's virtual world! I am here to guide you.", sender: "nova" },
    { text: "Type 'help' to see available commands.", sender: "nova"}
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if(!inputValue.trim()) return;
    const userMsg = inputValue.trim();
    setMessages([...messages, { text: userMsg, sender: "user" }]);
    setInputValue("");
    
    setTimeout(() => {
      let response = "";
      const lowerCmd = userMsg.toLowerCase();
      
      if (lowerCmd === "help") {
        response = "Available Commands:\n- whoami\n- projects\n- skills\n- clear";
      } else if (lowerCmd === "whoami") {
        response = "Kathan is a Cloud & Application Developer dedicated to forging robust, scalable, and intelligent systems. Welcome to his universe.";
      } else if (lowerCmd === "projects" || lowerCmd === "project") {
        response = "Loading Project Lab... Featured: SmartSociety (Residential Society Management & Digital Payment Portal), Nova AI Assistant, E-Commerce Website, Market Prediction AI, and Weather App. Scroll down to explore!";
      } else if (lowerCmd === "skills" || lowerCmd === "skill") {
        response = "Connecting to Neural Matrix. Core skills loaded across 4 domains: Frontend (React 19, TypeScript), Backend (Node.js, WebSockets, REST APIs), Databases (MongoDB Atlas), and DevOps (Docker, CI/CD, Nginx).";
      } else if (lowerCmd === "clear") {
        setMessages([{ text: "Terminal cleared.", sender: "nova" }]);
        return;
      } else {
        response = `Command not recognized: '${userMsg}'. Type 'help' for available commands.`;
      }

      setMessages(prev => [...prev, { text: response, sender: "nova" }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="mb-4 w-80 md:w-96 h-96 glass-panel border-[#00f3ff]/30 rounded-2xl flex flex-col overflow-hidden glow-border origin-bottom-right shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#050b14]/80 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-[#00f3ff] animate-pulse"></div>
                  <div className="absolute inset-0 bg-[#00f3ff] rounded-full blur-[4px]"></div>
                </div>
                <span className="font-mono text-xs text-[#00f3ff] tracking-widest uppercase">Nova Console</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3 custom-scrollbar text-sm font-mono">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`max-w-[85%] p-3 rounded-lg whitespace-pre-wrap ${
                    msg.sender === 'user' 
                      ? 'bg-[#00f3ff]/10 border border-[#00f3ff]/30 text-white self-end rounded-tr-none'
                      : 'bg-white/5 border border-white/10 text-gray-300 self-start rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-white/10 bg-[#050b14]/50">
              <div className="relative flex items-center">
                <FaTerminal className="absolute left-3 text-[#00f3ff]/50 text-xs" />
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Enter command..."
                  className="w-full bg-black/40 border border-white/10 rounded-md py-2 pl-8 pr-10 text-xs text-white focus:outline-none focus:border-[#00f3ff] font-mono transition-colors"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-3 text-[#00f3ff] hover:text-white transition-colors"
                >
                  <FaPaperPlane className="text-xs" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Tooltip */}
      <AnimatePresence>
        {!isOpen && isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute right-[110px] top-6 bg-white/10 backdrop-blur-md border border-[#00f3ff]/30 text-xs text-[#00f3ff] px-3 py-1.5 rounded-md font-mono whitespace-nowrap glow-border"
          >
            System Online - Awaiting Input
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Holographic Character */}
      <motion.button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-28 h-28 flex items-center justify-center outline-none group"
      >
        <div className="absolute inset-x-0 bottom-0 h-10 bg-[#00f3ff]/20 blur-[15px] rounded-full mix-blend-screen scale-x-150"></div>
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <img 
            src={novaImage} 
            alt="Nova AI Assistant" 
            className="w-full h-full object-cover object-center rounded-sm mix-blend-lighten pointer-events-none drop-shadow-[0_0_15px_rgba(0,243,255,0.4)] mask-image-[linear-gradient(to_bottom,black_80%,transparent_100%)]"
            style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}
          />
        </motion.div>
      </motion.button>
    </div>
  );
}
