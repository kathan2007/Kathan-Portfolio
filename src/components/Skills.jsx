import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaAws, FaDocker, FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaDatabase, 
  FaShieldAlt, FaClock, FaGithub, FaCubes, FaChartBar 
} from 'react-icons/fa';
import { 
  SiKubernetes, SiMongodb, SiExpress, SiJavascript, SiBootstrap, 
  SiTypescript, SiFramer, SiChartdotjs, SiSocketdotio, 
  SiJsonwebtokens, SiRazorpay, SiNginx, SiGithubactions, 
  SiPostman, SiVercel, SiVite, SiTailwindcss, SiReactquery,
  SiPostgresql, SiYoutube, SiVitest, SiPwa, SiDjango, SiGooglegemini, SiPytest
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

const skillCategories = [
  {
    title: "1. Frontend Development",
    accent: "#61DAFB",
    skills: [
      { name: "React.js (React 19)", icon: <FaReact className="text-4xl" />, color: "#61DAFB" },
      { name: "TypeScript", icon: <SiTypescript className="text-4xl" />, color: "#3178C6" },
      { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-4xl" />, color: "#F7DF1E" },
      { name: "Vite", icon: <SiVite className="text-4xl" />, color: "#646CFF" },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-4xl" />, color: "#06B6D4" },
      { name: "TanStack Query", icon: <SiReactquery className="text-4xl" />, color: "#FF4154" },
      { name: "Zustand", icon: <FaCubes className="text-4xl" />, color: "#F59E0B" },
      { name: "PWA", icon: <SiPwa className="text-4xl" />, color: "#5A0FC8" },
      { name: "HTML5 / CSS3", icon: <FaHtml5 className="text-4xl" />, color: "#E34F26" },
      { name: "Bootstrap 5", icon: <SiBootstrap className="text-4xl" />, color: "#7952B3" },
      { name: "Responsive UI", icon: <FaCss3Alt className="text-4xl" />, color: "#1572B6" },
      { name: "Framer Motion", icon: <SiFramer className="text-4xl" />, color: "#0055FF" },
      { name: "Recharts", icon: <FaChartBar className="text-4xl" />, color: "#22B5BF" },
      { name: "Chart.js", icon: <SiChartdotjs className="text-4xl" />, color: "#FF6384" },
      { name: "REST API Integration", icon: <TbApi className="text-4xl" />, color: "#00f3ff" },
    ]
  },
  {
    title: "2. Backend & API Development",
    accent: "#339933",
    skills: [
      { name: "Node.js (ES Modules)", icon: <FaNodeJs className="text-4xl" />, color: "#339933" },
      { name: "Express.js", icon: <SiExpress className="text-4xl" />, color: "#FFFFFF" },
      { name: "WebSockets (Socket.io)", icon: <SiSocketdotio className="text-4xl" />, color: "#00f3ff" },
      { name: "RESTful APIs", icon: <TbApi className="text-4xl" />, color: "#00f3ff" },
      { name: "JWT Authentication", icon: <SiJsonwebtokens className="text-4xl" />, color: "#d63aff" },
      { name: "Bcrypt Security", icon: <FaShieldAlt className="text-4xl" />, color: "#00ff9d" },
      { name: "Scheduled Cron Jobs", icon: <FaClock className="text-4xl" />, color: "#FFB800" },
      { name: "Razorpay Gateway", icon: <SiRazorpay className="text-4xl" />, color: "#00baec" },
      { name: "YouTube API v3", icon: <SiYoutube className="text-4xl" />, color: "#FF0000" },
      { name: "Python", icon: <FaPython className="text-4xl" />, color: "#3776AB" },
      { name: "Django 5 & DRF", icon: <SiDjango className="text-4xl" />, color: "#092E20" },
      { name: "Gemini 2.5 Flash", icon: <SiGooglegemini className="text-4xl" />, color: "#8E75B2" },
    ]
  },
  {
    title: "3. Databases & ORM",
    accent: "#47A248",
    skills: [
      { name: "MongoDB 7.0", icon: <SiMongodb className="text-4xl" />, color: "#47A248" },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-4xl" />, color: "#4169E1" },
      { name: "Mongoose ODM", icon: <SiMongodb className="text-4xl" />, color: "#13aa52" },
      { name: "MongoDB Atlas (Cloud)", icon: <FaDatabase className="text-4xl" />, color: "#00ed64" },
      { name: "Schema Design", icon: <FaDatabase className="text-4xl" />, color: "#00f3ff" },
      { name: "SQL & Query Optimization", icon: <FaDatabase className="text-4xl" />, color: "#336791" },
    ]
  },
  {
    title: "4. DevOps, Cloud & Tools",
    accent: "#2496ED",
    skills: [
      { name: "Docker", icon: <FaDocker className="text-4xl" />, color: "#2496ED" },
      { name: "Docker Compose", icon: <FaDocker className="text-4xl" />, color: "#0db7ed" },
      { name: "Nginx Reverse Proxy", icon: <SiNginx className="text-4xl" />, color: "#009639" },
      { name: "GitHub Actions CI/CD", icon: <SiGithubactions className="text-4xl" />, color: "#2088FF" },
      { name: "Git & GitHub", icon: <FaGithub className="text-4xl" />, color: "#F05032" },
      { name: "AWS EC2/S3", icon: <FaAws className="text-4xl" />, color: "#FF9900" },
      { name: "Vercel / Render Cloud", icon: <SiVercel className="text-4xl" />, color: "#ffffff" },
      { name: "Postman", icon: <SiPostman className="text-4xl" />, color: "#FF6C37" },
      { name: "Vitest", icon: <SiVitest className="text-4xl" />, color: "#6E9F18" },
      { name: "Pytest", icon: <SiPytest className="text-4xl" />, color: "#0A9EDC" },
      { name: "Kubernetes", icon: <SiKubernetes className="text-4xl" />, color: "#326CE5" },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 15 },
  visible: { opacity: 1, scale: 1, y: 0 }
};

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-20 flex flex-col items-center z-10">
      <div className="w-full flex items-center gap-4 mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-wider text-white glow-text uppercase">
          02. Neural Matrix & Skills
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-[#bc13fe] to-transparent shadow-[0_0_10px_#bc13fe]"></div>
      </div>

      <div className="w-full space-y-16">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="w-full">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: category.accent }} />
              <h3 
                className="text-xl md:text-2xl font-semibold tracking-widest uppercase border-b pb-2 inline-block"
                style={{ color: category.accent, borderColor: `${category.accent}40` }}
              >
                {category.title}
              </h3>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
            >
              {category.skills.map((skill, sIdx) => (
                <motion.div
                  key={sIdx}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: `0 0 20px ${skill.color}50, inset 0 0 10px ${skill.color}20`,
                    borderColor: `${skill.color}80` 
                  }}
                  className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col items-center justify-center gap-3 transition-all duration-300 group cursor-default relative overflow-hidden"
                >
                  <div 
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--hover-color)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" 
                    style={{ '--hover-color': skill.color }}
                  />
                  
                  <div className="text-white/70 group-hover:text-white group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">
                    {React.cloneElement(skill.icon, { style: { filter: `drop-shadow(0 0 8px ${skill.color}80)` } })}
                  </div>
                  <span className="text-xs md:text-sm font-medium tracking-wide text-gray-300 group-hover:text-white text-center">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
