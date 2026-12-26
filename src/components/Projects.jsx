import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCheck, FaCopy, FaLayerGroup, FaUsers } from 'react-icons/fa';

// Import Images
import fitnessTrackerImg from '../assets/fitnesstracker.jpg';
import beatboxImg from '../assets/beatbox.png';
import societyImg from '../assets/society_maintenance.png';
import pulsesupplyImg from '../assets/pulsesupply.jpg';
import novaImg from '../assets/nova.png';
import EcommerceImg from '../assets/Ecommerce.png';
import weatherImg from '../assets/weather.png';
import MarketpredictionImg from '../assets/Marketprediction.png';

const projects = [
  {
    id: "fitness-tracker",
    title: "Fitness Tracker",
    fullTitle: "Fitness Tracker — AI-Powered Fitness & Nutrition PWA",
    subtitle: "AI-Powered Fitness & Nutrition PWA",
    teamBadge: "Team Project (2 Members)",
    caseStudyLabel: "View Case Study",
    tagline: "Collaborative 2-member full-stack PWA combining Gemini 2.5 Flash meal scanning, Mifflin-St Jeor nutrition targets, adaptive workouts, and accelerometer step tracking.",
    description: "Collaborative 2-member AI fitness & nutrition PWA featuring Gemini 2.5 Flash meal scanning, adaptive workout splits, and real-time browser pedometer & hydration tracking.",
    stack: [
      "React", "Vite", "Tailwind CSS", "Framer Motion", "Recharts", "Vite PWA",
      "Python", "Django 5", "DRF", "SimpleJWT", "Pytest",
      "PostgreSQL (Neon)", "Gemini 2.5 Flash", "ExerciseDB API", "Docker", "Render", "Vercel"
    ],
    color: "#bc13fe",
    src: fitnessTrackerImg,
    github: "https://github.com/kathan2007/Fitness-Tracker",
    live: "https://fitness-tracker-wheat-alpha.vercel.app",

    techBreakdown: [
      {
        category: "Frontend",
        tools: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Recharts", "Vite PWA", "Web Notifications API", "DeviceMotion API"]
      },
      {
        category: "Backend & Testing",
        tools: ["Python", "Django 5", "Django REST Framework (DRF)", "SimpleJWT", "Pytest"]
      },
      {
        category: "Database & AI",
        tools: ["PostgreSQL (Neon)", "Google Gemini 2.5 Flash", "ExerciseDB / WorkoutX API"]
      },
      {
        category: "DevOps & Hosting",
        tools: ["Docker", "Render", "Vercel"]
      }
    ],

    keyFeatures: [
      {
        title: "AI Food Scanner (Gemini 2.5 Flash)",
        icon: "📸",
        description: "Upload or snap a meal photo -> Google Gemini 2.5 Flash returns structured calories, protein, carbs, fats, fiber, and a confidence score, saved atomically to the daily food diary."
      },
      {
        title: "Smart Onboarding & Nutrition Engine",
        icon: "🧬",
        description: "8-step personalized setup computing Mifflin-St Jeor BMR, TDEE, safe calorie floors, and macro targets, paired with selectable Hero Themes (Goku, Thor, Toji, Hulk)."
      },
      {
        title: "Adaptive Workout Generator",
        icon: "🏋️",
        description: "Generates weekly splits (PPL, Bro Split, Upper/Lower, Full Body) with Home (bodyweight/dumbbell) and Gym modes, per-set completion tracking, exercise swap modal, and animated form GIFs."
      },
      {
        title: "PWA Step Counter & Hydration Tracker",
        icon: "💧",
        description: "Real-time browser accelerometer pedometer (DeviceMotion low-pass gravity filter + peak detection) and customizable water reminder alarms via the Web Notifications API."
      },
      {
        title: "Weekly Analytics Dashboard",
        icon: "📊",
        description: "Interactive Recharts visualizations tracking 7-day calorie adherence, weight trends, daily steps, and workout streaks."
      }
    ],

    architecture: [
      "Collaborative 2-Member Team Project owning end-to-end architecture, UI/UX design, full-stack integration, and cloud deployment.",
      "React + Vite PWA frontend hosted on Vercel communicating with a Dockerized Django 5 / DRF REST API on Render secured by SimpleJWT.",
      "Serverless PostgreSQL (Neon) storing user nutrition profiles, atomic food diary logs, workout splits, and 7-day telemetry."
    ],

    challenges: [
      {
        title: "Noisy Browser Accelerometer Readings",
        solution: "Implemented a DeviceMotion low-pass gravity filter combined with dynamic peak detection to accurately count steps in-browser without native mobile SDKs."
      },
      {
        title: "Consistent Structured Nutrition Output from Meal Photos",
        solution: "Designed strict structured prompting with Google Gemini 2.5 Flash returning validated macros, fiber, and confidence scores before atomic diary persistence."
      }
    ],

    resumeSnippet: `Fitness Tracker – AI-Powered Fitness & Nutrition PWA (2-Member Team Project)
Tech: React, Vite, Tailwind CSS, Framer Motion, Recharts, Vite PWA, Python, Django 5, DRF, SimpleJWT, PostgreSQL (Neon), Gemini 2.5 Flash, Docker

• Collaborated in a 2-member team from architecture & UI/UX design to full-stack integration and cloud deployment (Vercel, Render, Neon).
• Built an AI Food Scanner using Google Gemini 2.5 Flash for structured macro extraction and atomic daily food diary logging.
• Engineered an 8-step Mifflin-St Jeor nutrition engine, adaptive workout split generator (PPL/Upper-Lower/Full Body), and Recharts 7-day analytics.
• Implemented a browser DeviceMotion pedometer (low-pass filter + peak detection) and Web Notifications hydration reminders.`
  },
  {
    id: "beatbox",
    title: "BeatBox",
    fullTitle: "BeatBox — Session-Aware Music Discovery & Streaming PWA",
    subtitle: "Session-Aware Music Discovery & Streaming PWA",
    tagline: "A full-stack, Spotify-style music web app focused on Hindi/Bollywood and global music, powered by the YouTube Data API v3 and official YouTube IFrame Player.",
    description: "Spotify-style music discovery & streaming PWA featuring a Session-Aware Recommendation Engine (mood hysteresis, Co-Play graph, time-decayed taste profiles), PostgreSQL Quota Manager with 7-day caching, JWT httpOnly auth, and drag-and-drop playlists.",
    stack: [
      "React 18", "TypeScript", "Vite", "Tailwind CSS",
      "TanStack Query", "Zustand", "Node.js", "Express",
      "PostgreSQL", "YouTube API v3", "Vitest", "PWA"
    ],
    color: "#00ff9d",
    src: beatboxImg,
    github: "https://github.com/kathan2007/BeatBox",
    live: "https://beat-box-three.vercel.app",

    techBreakdown: [
      {
        category: "Frontend & State",
        tools: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Zustand", "Installable PWA"]
      },
      {
        category: "Backend & Auth",
        tools: ["Node.js", "Express.js", "JWT + Rotating httpOnly Cookie Auth", "RESTful APIs"]
      },
      {
        category: "Database & Caching",
        tools: ["PostgreSQL", "7-Day Search Caching", "Quota Manager Ledger", "Co-Play Graph Storage"]
      },
      {
        category: "Media & Testing",
        tools: ["YouTube Data API v3", "Official YouTube IFrame Player", "Vitest"]
      }
    ],

    keyFeatures: [
      {
        title: "Session-Aware Recommendation Engine",
        icon: "🎧",
        description: "Engineered a custom recommendation engine combining mood hysteresis, a Co-Play graph, artist/channel diversity constraints, and time-decayed user taste profiles for seamless Hindi/Bollywood and global music discovery."
      },
      {
        title: "PostgreSQL-Backed Quota Optimization Architecture",
        icon: "⚡",
        description: "Built a PostgreSQL-backed YouTube API v3 Quota Manager with 7-day search caching to drastically minimize API unit consumption while keeping search and mood-feed responses fast."
      },
      {
        title: "Secure Auth & Optimistic Playlists",
        icon: "🔒",
        description: "Implemented JWT authentication with rotating httpOnly cookies, drag-and-drop playlist reordering, and optimistic UI updates for instant track likes via TanStack Query and Zustand."
      },
      {
        title: "Installable PWA & Automated Testing",
        icon: "📱",
        description: "Configured installable Progressive Web App (PWA) support with the official YouTube IFrame Player and unit/integration test coverage using Vitest."
      }
    ],

    resumeSnippet: `BeatBox – Session-Aware Music Discovery & Streaming PWA
Tech: React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, Node.js, Express, PostgreSQL, YouTube API v3, Vitest, PWA

• Built a full-stack Spotify-style music web app for Hindi/Bollywood and global music using YouTube Data API v3 and official IFrame Player.
• Engineered a Session-Aware Recommendation Engine with mood hysteresis, Co-Play graph, artist/channel diversity, and time-decayed taste profiles.
• Implemented a PostgreSQL-backed Quota Manager with 7-day search caching to optimize YouTube API v3 quota usage.
• Added JWT + rotating httpOnly cookie auth, drag-and-drop playlists, optimistic likes, Vitest tests, and installable PWA support.`
  },
  {
    id: "smartsociety",
    title: "SmartSociety",
    fullTitle: "SmartSociety — Residential Society Management & Digital Payment Portal",
    subtitle: "Residential Management & Digital Payments",
    tagline: "A full-stack, enterprise-grade residential management platform featuring automated maintenance billing, real-time WebSocket payments, and multi-service Docker containerization with CI/CD.",
    description: "Enterprise residential platform featuring automated monthly maintenance billing (node-cron), dynamic UPI QR & Razorpay with real-time Socket.io WebSockets, RBAC, and multi-stage Docker deployment.",
    stack: [
      "React 19", "TypeScript", "Node.js", "Express", 
      "MongoDB", "Socket.io", "Docker", "Razorpay"
    ],
    color: "#00f3ff",
    src: societyImg,
    github: "https://github.com/kathan2007/society_maintenance",
    live: "https://society-maintenance-phi.vercel.app",
    
    // Detailed Breakdown for Modal
    techBreakdown: [
      {
        category: "Frontend",
        tools: ["React 19", "TypeScript", "Bootstrap 5", "Framer Motion", "Chart.js", "Lucide Icons", "Axios"]
      },
      {
        category: "Backend",
        tools: ["Node.js (ES Modules)", "Express.js", "Socket.io (WebSockets)", "Node-Cron", "JWT", "Bcrypt"]
      },
      {
        category: "Database",
        tools: ["MongoDB 7.0", "Mongoose ODM", "MongoDB Atlas (Cloud)"]
      },
      {
        category: "DevOps & Cloud",
        tools: ["Docker", "Docker Compose", "Nginx (Alpine)", "GitHub Actions (CI/CD)", "GHCR", "Render", "Vercel"]
      },
      {
        category: "Integrations",
        tools: ["Razorpay Payment Gateway", "Dynamic UPI QR Code Engine", "jsPDF Document Engine"]
      }
    ],

    keyFeatures: [
      {
        title: "Automated Maintenance & Billing Engine",
        icon: "💳",
        description: "Engineered a scheduled monthly billing system using node-cron with dynamic penalty calculations and separate fee tiers for flat owners vs. tenants."
      },
      {
        title: "Real-Time Digital Payment Gateway",
        icon: "⚡",
        description: "Integrated the Razorpay SDK and custom UPI dynamic QR code generator, utilizing Socket.io WebSocket rooms for instant order fulfillment and live payment confirmation without manual page reloads. Implemented PDF receipt generation using jsPDF for downloadable payment records."
      },
      {
        title: "Role-Based Access Control (RBAC)",
        icon: "🔒",
        description: "Designed secure JWT-based authentication with encrypted passwords (Bcrypt) separating Residents (view bills, pay, file complaints, view notices) and Admins (create notices, resolve complaints, approve transactions, manage users)."
      },
      {
        title: "Financial Analytics & Society Operations",
        icon: "📊",
        description: "Built interactive financial dashboards with Chart.js for expense tracking and society balance sheets. Implemented digital gate visitor logs and categorized complaint ticketing with live status badges."
      },
      {
        title: "DevOps & Containerization",
        icon: "🐳",
        description: "Containerized the full-stack architecture into multi-stage production Docker containers orchestrated with Docker Compose and Nginx reverse proxying. Automated testing and container image publishing to GitHub Container Registry (GHCR) using GitHub Actions CI/CD pipelines."
      }
    ],

    resumeSnippet: `SmartSociety – Full-Stack Housing Management & Payment Portal
Tech: React 19, TypeScript, Node.js, Express, MongoDB, Socket.io, Docker, GitHub Actions, Razorpay

• Built a full-stack society management system with automated monthly maintenance billing and tenant/owner classifications.
• Integrated Razorpay and dynamic UPI QR generation with Socket.io WebSockets for real-time payment reconciliation.
• Designed role-based dashboards (Resident/Admin) managing financial expenses, categorized complaints, and visitor logs.
• Containerized services using Docker Compose & Nginx; implemented automated CI/CD workflows using GitHub Actions.`
  },
  {
    id: "pulsesupply",
    title: "PulseSupply",
    fullTitle: "PulseSupply — Enterprise Inventory & Order Management SaaS",
    subtitle: "Enterprise Inventory & Order Management SaaS",
    tagline: "Multi-service healthcare supply-chain platform with atomic order & stock reservation, async BullMQ/Redis event queues, FastAPI analytics, and 3-tier Docker isolation.",
    description: "Multi-service healthcare supply-chain platform featuring atomic order & stock reservation (Prisma transactions), async BullMQ/Redis event queues powering a Python FastAPI analytics engine, real-time INR revenue dashboards, JWT RBAC, 3-tier Docker network isolation with Nginx SSL gateway, and automated GitHub Actions CI/CD.",
    stack: [
      "Next.js 14", "TypeScript", "Node.js", "Express",
      "Prisma", "PostgreSQL", "FastAPI", "Redis",
      "Docker", "Nginx"
    ],
    color: "#00f3ff",
    src: pulsesupplyImg,
    github: "https://github.com/kathan2007/PulseSupply",
    live: "https://pulsesupply-frontend.onrender.com/",

    techBreakdown: [
      {
        category: "Frontend",
        tools: ["Next.js 14", "TypeScript", "Real-time INR Revenue Dashboards"]
      },
      {
        category: "Backend & Queues",
        tools: ["Node.js", "Express.js", "BullMQ", "Python FastAPI Analytics Engine", "JWT RBAC"]
      },
      {
        category: "Database & Cache",
        tools: ["PostgreSQL", "Prisma ORM (Atomic Transactions)", "Redis"]
      },
      {
        category: "DevOps & Infrastructure",
        tools: ["Docker", "3-Tier Docker Network Isolation", "Nginx SSL Gateway", "GitHub Actions (CI/CD)"]
      }
    ],

    keyFeatures: [
      {
        title: "Atomic Order & Stock Reservation",
        icon: "📦",
        description: "Implemented ACID-compliant Prisma database transactions to guarantee atomic inventory locking and stock reservation during concurrent healthcare supply orders."
      },
      {
        title: "Async BullMQ/Redis Event Queues & FastAPI Analytics",
        icon: "⚡",
        description: "Built asynchronous BullMQ/Redis event pipelines feeding a Python FastAPI analytics engine to process order telemetry and power real-time INR revenue dashboards."
      },
      {
        title: "JWT Role-Based Access Control (RBAC)",
        icon: "🔒",
        description: "Secured multi-tenant SaaS endpoints with JWT-based RBAC separating procurement admins, warehouse operators, and healthcare buyers."
      },
      {
        title: "3-Tier Docker Isolation & CI/CD",
        icon: "🐳",
        description: "Architected 3-tier Docker network isolation behind an Nginx SSL gateway with automated testing and deployment via GitHub Actions CI/CD."
      }
    ],

    resumeSnippet: `PulseSupply – Enterprise Inventory & Order Management SaaS
Tech: Next.js 14, TypeScript, Node.js, Express, Prisma, PostgreSQL, FastAPI, Redis, Docker, Nginx

• Built a multi-service healthcare supply-chain SaaS with atomic order & stock reservation using Prisma transactions.
• Engineered async BullMQ/Redis event queues powering a Python FastAPI analytics engine and real-time INR revenue dashboards.
• Implemented JWT Role-Based Access Control (RBAC) across Next.js 14 frontend and Express/FastAPI services.
• Deployed with 3-tier Docker network isolation behind an Nginx SSL gateway and automated GitHub Actions CI/CD.`
  },
  {
    id: "nova-ai",
    title: "Nova AI Assistant",
    fullTitle: "Nova AI Assistant — Virtual Companion Interface",
    description: "An advanced, human-like virtual companion interface with emotion recognition, real-time memory snippets, and interactive holographic UI.",
    stack: ["React", "Live2D", "Python Backend", "WebSockets"],
    color: "#bc13fe",
    src: novaImg,
    github: "https://github.com/kathan2007/Nova-Ai",
    live: "https://nova-arc.netlify.app/"
  },
  {
    id: "ecommerce",
    title: "E-Commerce Website",
    fullTitle: "E-Commerce Website — Full-Featured Online Storefront",
    description: "A full-featured online storefront with product catalog, cart logic, payment integration, and dark-mode premium UI.",
    stack: ["React", "HTML5", "CSS3", "Tailwind CSS"],
    color: "#00ff9d",
    src: EcommerceImg,
    github: "",
    live: ""
  },
  {
    id: "weather-app",
    title: "Weather App",
    fullTitle: "Weather App — Real-Time Atmospheric Visualizer",
    description: "A real-time atmospheric data visualizer with dynamic futuristic UI that reacts to current weather conditions.",
    stack: ["JavaScript", "OpenWeather API", "CSS Grid"],
    color: "#ff00e4",
    src: weatherImg,
    github: "https://github.com/kathan2007/Weather",
    live: "https://sky-worm.netlify.app/"
  },
  {
    id: "market-prediction",
    title: "Market Prediction AI",
    fullTitle: "Market Prediction AI — Financial Trend Forecaster",
    description: "A machine learning based price prediction system for financial markets. Featuring a responsive dashboard with real-time analysis and trend visualization.",
    stack: ["Python", "HTML", "CSS", "Bootstrap"],
    color: "#ff8c00",
    src: MarketpredictionImg,
    github: "https://github.com/kathan2007/Market-prediction",
    live: "https://market-prediction-hvhmmbiantg2ixwlkh6m6l.streamlit.app/"
  }
];

const TiltCard = ({ project, onOpenDetails }) => {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useMotionTemplate`${mouseYSpring}deg`;
  const rotateY = useMotionTemplate`${mouseXSpring}deg`;

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct * 15);
    y.set(yPct * -15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full h-[520px] rounded-xl glass-panel border border-white/10 group perspective-1000 overflow-hidden flex flex-col justify-between"
    >
      <div 
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20"
        style={{
          boxShadow: `0 0 20px ${project.color}30, inset 0 0 15px ${project.color}30`,
          border: `1px solid ${project.color}50`
        }}
      />
      
      <div 
        className="absolute inset-0.5 rounded-xl bg-[#050b14]/60 backdrop-blur-sm z-0"
        style={{ transform: "translateZ(10px)" }}
      />

      {/* Image Preview Block - Same height across all cards */}
      <div 
        className="relative w-full h-[180px] bg-black/40 border-b border-white/10 overflow-hidden z-10 shrink-0"
        style={{ transform: "translateZ(30px)" }}
      >
        {project.teamBadge && (
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 border border-[#bc13fe]/60 backdrop-blur-md">
            <FaUsers className="text-[#bc13fe] text-[10px]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white">
              {project.teamBadge}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] to-transparent z-10" />
        {project.src ? (
          <img 
            src={project.src} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full p-4 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100">
             <div className="w-12 h-12 rounded-full flex flex-col items-center justify-center" style={{ backgroundColor: `${project.color}20`, border: `1px solid ${project.color}` }}>
               <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: project.color, boxShadow: `0 0 10px ${project.color}` }} />
             </div>
          </div>
        )}
      </div>

      {/* Text & Content Block */}
      <div 
        className="relative flex-grow flex flex-col justify-between p-6 z-10"
        style={{ transform: "translateZ(50px)" }}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="text-xl font-bold text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all line-clamp-1">
              {project.title}
            </h3>
            {project.keyFeatures && (
              <button
                type="button"
                onClick={() => onOpenDetails(project)}
                className="text-[10px] px-2 py-0.5 rounded-full bg-[#00f3ff]/15 border border-[#00f3ff]/40 text-[#00f3ff] hover:bg-[#00f3ff]/30 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                title="View Full Architecture & Specs"
              >
                <FaLayerGroup className="text-[9px]" /> {project.caseStudyLabel || "Specs"}
              </button>
            )}
          </div>

          {project.subtitle && (
            <p className="text-[#00f3ff] text-[11px] font-medium tracking-wide mb-2 line-clamp-1">
              {project.subtitle}
            </p>
          )}

          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 group-hover:text-gray-200 transition-colors line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-3.5 mt-auto">
          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech, idx) => (
              <span 
                key={idx} 
                className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300 transition-colors group-hover:border-white/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons - Identical Across All Cards */}
          <div className="flex items-center gap-2 pt-1">
            <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:border-white/30 transition-all flex items-center justify-center gap-1.5"
            >
              <FaGithub /> GitHub
            </a>
            <a 
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider text-black hover:opacity-90 transition-all flex items-center justify-center gap-1.5"
              style={{ backgroundColor: project.color, boxShadow: `0 0 15px ${project.color}50` }}
            >
              <FaExternalLinkAlt /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Modal for Detailed Project Deep Dive
const ProjectDetailModal = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('features');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopy = () => {
    if (!project.resumeSnippet) return;
    navigator.clipboard.writeText(project.resumeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#070e1b] border border-[#00f3ff]/40 rounded-2xl shadow-[0_0_50px_rgba(0,243,255,0.2)] overflow-hidden flex flex-col z-10"
      >
        {/* Top Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/10 bg-white/[0.02]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#00f3ff]/20 text-[#00f3ff] border border-[#00f3ff]/40">
                Full-Stack Architecture & DevOps
              </span>
              {project.teamBadge && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#bc13fe]/20 text-[#e099ff] border border-[#bc13fe]/40 flex items-center gap-1">
                  <FaUsers className="text-[10px]" /> {project.teamBadge}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                Production-Ready
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              {project.fullTitle || project.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-2xl leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors ml-4 cursor-pointer"
          >
            <FaTimes />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-white/10 bg-black/20 overflow-x-auto">
          <button
            onClick={() => setActiveTab('features')}
            className={`pb-3 px-3 text-xs sm:text-sm font-semibold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'features'
                ? 'border-[#00f3ff] text-[#00f3ff]'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            🌟 Key Features & Impact
          </button>
          {(project.architecture || project.challenges) && (
            <button
              onClick={() => setActiveTab('architecture')}
              className={`pb-3 px-3 text-xs sm:text-sm font-semibold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'border-[#00f3ff] text-[#00f3ff]'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              🏗️ Architecture & Challenges
            </button>
          )}
          <button
            onClick={() => setActiveTab('stack')}
            className={`pb-3 px-3 text-xs sm:text-sm font-semibold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'stack'
                ? 'border-[#00f3ff] text-[#00f3ff]'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            🛠 Tech Stack Breakdown
          </button>
          <button
            onClick={() => setActiveTab('resume')}
            className={`pb-3 px-3 text-xs sm:text-sm font-semibold transition-all border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'resume'
                ? 'border-[#00f3ff] text-[#00f3ff]'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            📝 Resume / LinkedIn Blurb
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar text-sm">
          {activeTab === 'features' && (
            <div className="space-y-4">
              {project.keyFeatures?.map((feat, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#00f3ff]/40 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl p-2 rounded-lg bg-white/5">{feat.icon}</span>
                    <h4 className="font-bold text-white text-base tracking-wide">
                      {feat.title}
                    </h4>
                  </div>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed pl-11">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'architecture' && (project.architecture || project.challenges) && (
            <div className="space-y-6">
              {project.architecture && (
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                  <h4 className="text-xs uppercase font-bold text-[#00f3ff] tracking-widest">
                    System Architecture & Collaboration
                  </h4>
                  <ul className="space-y-2 text-gray-300 text-xs sm:text-sm leading-relaxed list-disc pl-5">
                    {project.architecture.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && (
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-bold text-[#bc13fe] tracking-widest">
                    Engineering Challenges Solved
                  </h4>
                  {project.challenges.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                      <div className="font-bold text-white text-sm mb-1">{item.title}</div>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{item.solution}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'stack' && (
            <div className="space-y-4">
              {project.techBreakdown?.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <h4 className="text-xs uppercase font-bold text-[#00f3ff] tracking-widest mb-3">
                    {item.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.tools.map((tool, tIdx) => (
                      <span 
                        key={tIdx}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs text-gray-200 font-mono"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'resume' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  Ready-to-use bullet points for your Resume or LinkedIn Experience section:
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00f3ff]/20 border border-[#00f3ff]/50 text-xs font-semibold text-[#00f3ff] hover:bg-[#00f3ff]/30 transition-all cursor-pointer"
                >
                  {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                  {copied ? "Copied to Clipboard!" : "Copy Snippet"}
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-black/60 border border-white/10 text-xs text-gray-300 font-mono whitespace-pre-wrap leading-relaxed select-all">
                {project.resumeSnippet}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-t border-white/10 bg-white/[0.02]">
          <div className="text-xs text-gray-400">
            Kathan Darji • Portfolio Showcase
          </div>
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-4 rounded-lg bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-4 rounded-lg bg-[#00f3ff] text-black text-xs font-bold uppercase tracking-wider hover:opacity-90 shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all flex items-center gap-2"
            >
              <FaExternalLinkAlt /> Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative w-full py-20 flex flex-col items-center z-10">
      <div className="w-full flex items-center gap-4 mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-wider text-white glow-text uppercase">
          03. Project Lab
        </h2>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-[#00f3ff] to-transparent shadow-[0_0_10px_#00f3ff]"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
        {projects.map((project) => (
          <TiltCard 
            key={project.id} 
            project={project} 
            onOpenDetails={(p) => setSelectedProject(p)} 
          />
        ))}
      </div>

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}