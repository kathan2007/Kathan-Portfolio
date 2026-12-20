import React from 'react';
import { motion } from 'framer-motion';

// Import Certificate Photo
import geminicert from '../assets/geminicert.png';

const experiences = [
  {
    title: "Gemini Agentic AI Agent Certificate",
    organization: "Advanced AI Academy",
    date: "2025",
    description: "Mastered the integration of agentic AI models. Built autonomous systems, customized AI personas, and implemented complex prompt engineering strategies for real-world applications.",
    color: "#bc13fe",
    src: geminicert
  }
];

export default function Experience() {
  return (
    <section className="relative w-full py-20 flex flex-col items-center z-10">
      <div className="w-full flex items-center gap-4 mb-20">
        <h2 className="text-3xl md:text-5xl font-bold tracking-wider text-white glow-text uppercase">
          04. System Log
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-[#00ff9d] to-transparent shadow-[0_0_10px_#00ff9d]"></div>
      </div>

      <div className="relative w-full max-w-4xl mx-auto px-4 md:px-0">
        {/* Vertical Line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#00f3ff] via-[#bc13fe] to-[#00f3ff] opacity-30 md:-translate-x-1/2"></div>
        {/* Glow behind line */}
        <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-[6px] bg-[#00f3ff] blur-[10px] opacity-20 md:-translate-x-1/2"></div>

        <div className="flex flex-col gap-16">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
            >
              
              {/* Timeline Node */}
              <div className="absolute pl-0 left-[14px] md:left-1/2 w-[14px] h-[14px] rounded-full z-10 md:-translate-x-1/2 flex items-center justify-center" style={{ backgroundColor: exp.color, boxShadow: `0 0 15px ${exp.color}` }}>
                <div className="absolute w-[30px] h-[30px] rounded-full border border-white/20 animate-[ping_3s_infinite]" style={{ borderColor: exp.color }}></div>
              </div>

              {/* Connecting Horizontal Line (Desktop only) */}
              <div className={`hidden md:block absolute top-[7px] w-8 h-[2px] opacity-30 ${idx % 2 === 0 ? 'right-[50%]' : 'left-[50%]'}`} style={{ backgroundColor: exp.color, transform: 'translateY(-50%)' }}></div>

              <div className={`w-full md:w-[45%] glass-panel p-8 rounded-xl border-white/10 hover:border-white/30 transition-all duration-300 relative group pl-12 md:pl-8 mt-6 md:mt-0`}>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40 rounded-xl pointer-events-none"></div>
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" 
                  style={{ boxShadow: `inset 0 0 20px ${exp.color}20` }}
                ></div>

                <div className="relative z-10 flex flex-col">
                  <span className="text-xs font-mono tracking-widest px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 inline-block self-start" style={{ color: exp.color }}>
                    {exp.date}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                  <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-6">{exp.organization}</h4>
                  
                  {exp.src && (
                    <div className="mb-6 rounded-lg overflow-hidden border border-white/10 bg-black/40 group-hover:border-white/20 transition-all duration-500 shadow-2xl">
                      <img 
                        src={exp.src} 
                        alt="Certificate" 
                        className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <p className="text-gray-300 leading-relaxed text-sm font-light">
                    {exp.description}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
