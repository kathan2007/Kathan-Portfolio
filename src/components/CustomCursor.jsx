import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, input, textarea, [role="button"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Main Cursor Core */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-[#00f3ff] rounded-full pointer-events-none z-[100] mix-blend-screen shadow-[0_0_10px_#00f3ff]"
        style={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
        animate={{
          scale: isHovering ? 2 : 1,
          backgroundColor: isHovering ? '#bc13fe' : '#00f3ff',
          boxShadow: isHovering ? '0 0 20px #bc13fe' : '0 0 10px #00f3ff'
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      
      {/* Trailing Aura */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-[#00f3ff]/40 rounded-full pointer-events-none z-[99] mix-blend-screen"
        style={{ x: mousePosition.x - 24, y: mousePosition.y - 24 }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? 'rgba(188, 19, 254, 0.4)' : 'rgba(0, 243, 255, 0.4)'
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.8 }}
      />
    </>
  );
}
