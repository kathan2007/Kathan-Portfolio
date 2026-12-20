import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaServer, FaShieldAlt, FaDocker, FaBolt } from 'react-icons/fa';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  const engineeringPillars = [
    {
      icon: <FaBolt className="text-xl text-[#00f3ff]" />,
      title: "Real-Time Systems",
      desc: "Low-latency WebSockets (Socket.io), event-driven architectures, and live payment fulfillment without page reloads."
    },
    {
      icon: <FaShieldAlt className="text-xl text-emerald-400" />,
      title: "Security & RBAC",
      desc: "Granular Role-Based Access Control, JWT token authentication, and Bcrypt cryptographic hashing for multi-user platforms."
    },
    {
      icon: <FaDocker className="text-xl text-[#2496ED]" />,
      title: "DevOps & CI/CD",
      desc: "Multi-stage Docker containers orchestrated with Compose, Nginx reverse proxying, and automated GitHub Actions pipelines."
    },
    {
      icon: <FaServer className="text-xl text-[#bc13fe]" />,
      title: "Scalable Backends",
      desc: "Enterprise Express.js APIs, scheduled node-cron billing engines, and optimized MongoDB Atlas cloud schemas."
    }
  ];

  return (
    <section ref={ref} className="relative w-full py-20 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="w-full relative"
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-wider text-white glow-text uppercase">
            01. Origin
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-[#00f3ff] to-transparent shadow-[0_0_10px_#00f3ff]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left card: Bio */}
          <motion.div
            style={{ y: y1 }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel p-8 md:p-10 rounded-2xl border-[#00f3ff]/20 hover:border-[#00f3ff]/50 transition-colors duration-500 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f3ff] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"></div>
            <div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-mono text-[#00f3ff] bg-[#00f3ff]/10 border border-[#00f3ff]/30 mb-4 uppercase tracking-widest">
                Developer Profile
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 tracking-wide">
                System Architect & Full-Stack Engineer
              </h3>
              <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-6">
                I am a Cloud & Application Developer dedicated to forging robust, scalable, and intelligent systems. By merging modern web frameworks with AI capabilities, I engineer digital experiences that transcend the ordinary.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base font-light">
                My philosophy aligns with the sleek efficiency of clean architecture—stripping away the unnecessary to deliver pure, high-performance interfaces and production-grade backends. I construct dependable digital ecosystems built to scale.
              </p>
            </div>
          </motion.div>

          {/* Right card: Core Engineering Pillars */}
          <motion.div
            style={{ y: y2 }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {engineeringPillars.map((pillar, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#00f3ff]/40 transition-all duration-300 flex flex-col justify-between group hover:shadow-[0_0_20px_rgba(0,243,255,0.15)]"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <h4 className="text-white font-bold text-base mb-2 group-hover:text-[#00f3ff] transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}