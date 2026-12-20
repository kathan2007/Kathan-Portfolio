import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaInstagram } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy submit
    alert("System message transmitted.");
  };

  const socials = [
    { icon: <FaGithub />, link: "https://github.com/kathan2007", color: "#ffffff" },
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/kathan-darji-249157307/", color: "#0077B5" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/darji_kathan/", color: "#1DA1F2" },
    { icon: <FaEnvelope />, link: "https://mail.google.com/kathandarji004@gmail.com", color: "#ea4335" }
  ];

  return (
    <section className="relative w-full py-20 flex flex-col items-center z-10">
      <div className="w-full flex items-center gap-4 mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-wider text-white glow-text uppercase">
          05. Comm Link
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-[#ff00e4] to-transparent shadow-[0_0_10px_#ff00e4]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl relative"
      >
        <div className="absolute -inset-1 bg-gradient-to-br from-[#00f3ff] via-transparent to-[#bc13fe] rounded-2xl blur opacity-30"></div>
        <div className="glass-panel p-8 md:p-12 rounded-2xl border-[#00f3ff]/30 relative z-10 w-full glow-border flex flex-col">
          
          <div className="text-center mb-10">
            <h3 className="text-2xl text-white font-light uppercase tracking-widest mb-2">Establish Connection</h3>
            <p className="text-sm text-gray-400">Transmit a signal to my neural network.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="relative group">
              <input 
                type="text" 
                required 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00f3ff] focus:ring-1 focus:ring-[#00f3ff] transition-all peer"
                placeholder=" "
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <label className="absolute left-4 top-3 text-gray-500 transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#00f3ff] peer-focus:bg-[#050b14] peer-focus:px-1 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-[#050b14] peer-valid:px-1 pointer-events-none">
                Identifier (Name)
              </label>
            </div>

            <div className="relative group">
              <input 
                type="email" 
                required 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00f3ff] focus:ring-1 focus:ring-[#00f3ff] transition-all peer"
                placeholder=" "
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <label className="absolute left-4 top-3 text-gray-500 transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#00f3ff] peer-focus:bg-[#050b14] peer-focus:px-1 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-[#050b14] peer-valid:px-1 pointer-events-none">
                Return Vector (Email)
              </label>
            </div>

            <div className="relative group">
              <textarea 
                required 
                rows="4"
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#bc13fe] focus:ring-1 focus:ring-[#bc13fe] transition-all peer resize-none"
                placeholder=" "
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
              <label className="absolute left-4 top-3 text-gray-500 transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#bc13fe] peer-focus:bg-[#050b14] peer-focus:px-1 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-[#050b14] peer-valid:px-1 pointer-events-none">
                Data Stream (Message)
              </label>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 py-4 rounded-lg bg-transparent border border-[#00f3ff] text-[#00f3ff] font-bold uppercase tracking-widest relative overflow-hidden group/btn"
              type="submit"
            >
              <div className="absolute inset-0 bg-[#00f3ff] translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
              <span className="relative z-10 group-hover/btn:text-black transition-colors duration-300">Transmit Data</span>
              <div className="absolute inset-0 shadow-[0_0_20px_#00f3ff] opacity-0 group-hover/btn:opacity-100 transition-opacity z-0"></div>
            </motion.button>
          </form>

          <div className="mt-10 flex items-center justify-center gap-6">
            {socials.map((social, idx) => (
              <motion.a 
                key={idx}
                href={social.link}
                whileHover={{ scale: 1.2, y: -5 }}
                className="text-2xl text-gray-400 transition-colors duration-300 relative group"
              >
                {/* Custom glowing hover effect */}
                <div className="absolute inset-0 rounded-full blur-[10px] opacity-0 group-hover:opacity-60 transition-opacity" style={{ backgroundColor: social.color }}></div>
                <div className="relative z-10 group-hover:text-white" style={{ filter: `drop-shadow(0 0 5px ${social.color})` }}>
                  {social.icon}
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
}
