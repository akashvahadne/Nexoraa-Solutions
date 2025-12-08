import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { 
  Building2, 
  GraduationCap, 
  ArrowRight, 
  Menu, 
  X, 
  MessageCircle, 
  Layers, 
  Rocket, 
  Code2, 
  CheckCircle2, 
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Users,
  Trophy,
  PieChart,
  Smartphone,
  Globe,
  Instagram,
  Linkedin,
  Lightbulb,
  Handshake,
  Sparkles,
  BarChart3,
  Terminal,      // New Import
  FileText,      // New Import
  Calendar,      // New Import
  Briefcase,     // New Import
  BrainCircuit,  // New Import
  Laptop         // New Import
} from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * --- UTILITIES ---
 */
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// "Apple-style" smooth easing for entry animations
const smoothTransition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] };

/**
 * --- BACKGROUND EFFECTS (OPTIMIZED) ---
 */
const StarField = () => {
  const [mounted, setMounted] = useState(false);
  
  // Static generation to avoid re-renders
  const [stars] = useState(() => 
    Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1, // Smaller stars render faster
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5
    }))
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white will-change-[opacity,transform]"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.1, 0.8, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const ShootingStars = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute h-[1px] w-[80px] bg-gradient-to-r from-transparent via-slate-300 to-transparent will-change-transform"
                    style={{ rotate: '20deg' }}
                    initial={{ x: -100, y: -100, opacity: 0 }}
                    animate={{ 
                        x: ['0vw', '120vw'], 
                        y: [0, 400], // Adjust based on your preference
                        opacity: [0, 1, 0] 
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: i * 4 + Math.random() * 5,
                        ease: "linear"
                    }}
                />
            ))}
        </div>
    )
}

/**
 * --- UI COMPONENT: ANIMATED CARD (PERFORMANCE FIXED) ---
 */
function AnimatedCard({ children, className = "", glowColor = "#fbbf24" }) { 
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl isolate",
        className
      )}
      onMouseMove={handleMouseMove}
      style={{
          // OPTIMIZATION: Removed backdrop-filter. 
          // Increased opacity to 0.85 to maintain contrast without the blur cost.
          backgroundColor: "rgba(15, 23, 42, 0.85)", 
      }}
    >
        {/* Mobile Border Glow */}
        <motion.div 
            className="absolute inset-0 z-0 lg:hidden"
            style={{ borderRadius: "16px", border: "2px solid transparent" }}
            animate={{ 
                borderColor: [`${glowColor}20`, `${glowColor}50`, `${glowColor}20`], 
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Internal Moving Blob - Optimized */}
        <motion.div
            className="absolute inset-0 z-0 opacity-20 will-change-transform"
            style={{
                background: `radial-gradient(circle at 50% 50%, ${glowColor}, transparent 60%)`,
                filter: "blur(20px)", // Reduced blur radius for performance
            }}
            animate={{
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.3, 0.2]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

      {/* Desktop Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100 hidden lg:block z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              ${glowColor}25, 
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative h-full z-20 border border-white/10 rounded-2xl">{children}</div>
    </div>
  );
}

/**
 * --- SECTIONS ---
 */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'For Business', href: '#business' },
    { name: 'For Students', href: '#students' },
    { name: 'Internships', href: '#internship' }, // Added this link
    { name: 'Why Choose Us', href: '#why-choose-us' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={smoothTransition}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled || isOpen
        ? 'bg-[#020617]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-xl' 
        : 'bg-transparent py-4 lg:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer relative z-50" onClick={() => window.scrollTo(0,0)}>
          <div className="w-9 h-9 lg:w-10 lg:h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center text-black font-bold text-lg lg:text-xl shadow-lg shadow-amber-500/20 relative overflow-hidden">
             <motion.div 
                className="absolute inset-0 bg-white/30"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
             />
            N
          </div>
          <div>
            <h1 className="text-lg lg:text-xl font-bold text-white tracking-tight leading-none">NEXORAA</h1>
            <p className="text-[10px] text-amber-400 font-medium tracking-widest uppercase">Premium Solutions</p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
             <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
             >
                {link.name}
             </a>
          ))}
          <a 
            href="https://api.whatsapp.com/send?phone=919834133668&text=Hello%20Nexoraa,%20I%20want%20to%20inquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-amber-50 transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-white/10"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white p-2 relative z-50 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} className="text-amber-400" /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#020617] z-40 flex flex-col justify-center items-center px-6 overflow-hidden"
          >
             <div className="absolute inset-0 overflow-hidden pointer-events-none">
                 <div className="absolute top-1/4 left-0 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full animate-pulse" />
                 <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full animate-pulse delay-700" />
             </div>

            <div className="flex flex-col gap-6 text-center w-full max-w-sm relative z-10">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)} 
                  className="text-2xl font-bold text-white py-3 border-b border-white/10 hover:text-amber-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="flex flex-col gap-4 mt-8 border-t border-white/10 pt-8">
                <a href="tel:+919834133668" className="flex items-center justify-center gap-3 text-lg font-bold text-white bg-white/5 p-4 rounded-xl border border-white/10 active:bg-white/10">
                  <Phone size={20} className="text-amber-400" /> +91 98341 33668
                </a>
                <a href="https://api.whatsapp.com/send?phone=919834133668" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 text-lg font-bold text-black bg-white p-4 rounded-xl shadow-lg">
                    <MessageCircle size={20} /> WhatsApp Now
                </a>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

/**
 * --- HERO GRID (Multi-Color Glow Packets) ---
 */

const PACKETS = [
  { left: "20%", size: 40, speed: "medium", color: "cyan" },
  { left: "50%", size: 40, speed: "slow", color: "amber" },
  { left: "80%", size: 40, speed: "medium", color: "indigo" },
  { left: "10%", size: 25, speed: "fast", color: "amber" },
  { left: "65%", size: 55, speed: "slower", color: "violet" },
  { left: "35%", size: 35, speed: "medium", color: "cyan" },
  { left: "55%", size: 30, speed: "fast", color: "indigo" },
];

const COLOR_MAP = {
  cyan: {
    bg: "rgba(34,211,238,0.25)",
    border: "1px solid rgba(34,211,238,0.6)",
    glow: "0 0 18px rgba(34,211,238,0.9)",
  },
  amber: {
    bg: "rgba(245,158,11,0.25)",
    border: "1px solid rgba(245,158,11,0.6)",
    glow: "0 0 18px rgba(245,158,11,0.9)",
  },
  indigo: {
    bg: "rgba(99,102,241,0.25)",
    border: "1px solid rgba(99,102,241,0.6)",
    glow: "0 0 20px rgba(99,102,241,1)",
  },
  violet: {
    bg: "rgba(139,92,246,0.25)",
    border: "1px solid rgba(139,92,246,0.6)",
    glow: "0 0 22px rgba(139,92,246,1)",
  },
};

const HeroActiveGrid = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#020617] z-0">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-indigo-950/50 via-slate-950/80 to-[#020617] z-0"></div>

      {/* 3D GRID */}
      <div
        className="absolute inset-0 z-10"
        style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 origin-top"
          style={{
            transform: "rotateX(60deg) scale(1.5)",
            backgroundImage: `
              linear-gradient(to right, rgba(99,102,241,0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(99,102,241,0.2) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            animation: "moveGrid 10s linear infinite",
            maskImage: "linear-gradient(to bottom, black 20%, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 20%, transparent 90%)",
          }}
        >
          {/* COLORED GLOWING PACKETS */}
          {PACKETS.map((p, i) => {
            const c = COLOR_MAP[p.color];
            return (
              <div
                key={i}
                className={`absolute top-0 packet animate-travel-${p.speed}`}
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  "--delay": `${0.5 * (i + 1)}s`,
                  backgroundColor: c.bg,
                  border: c.border,
                  boxShadow: c.glow,
                }}
              ></div>
            );
          })}
        </div>
      </div>

      {/* GLOW ORBS */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-indigo-600/20 rounded-full blur-[120px] mix-blend-screen z-0"></div>
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[180px] h-[180px] bg-amber-500/15 rounded-full blur-[80px] animate-pulse z-0"></div>

      <style>{`
        /* GRID MOVEMENT */
        @keyframes moveGrid {
          0% { background-position: 0 0; }
          100% { background-position: 0 40px; }
        }

        /* CONTINUOUS PACKET MOTION */
        @keyframes travel {
          0% {
            transform: translateY(-200px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translateY(900px);
            opacity: 0;
          }
        }

        /* SPEED SETTINGS */
        .animate-travel-fast { animation: travel 5s linear infinite; }
        .animate-travel-medium { animation: travel 8s linear infinite; }
        .animate-travel-slow { animation: travel 12s linear infinite; }
        .animate-travel-slower { animation: travel 18s linear infinite; }

        /* DELAY ON FIRST LOAD */
        .packet {
          opacity: 0;
          animation-delay: var(--delay) !important;
          animation-fill-mode: backwards;
        }
      `}</style>
    </div>
  );
};

const Hero = () => {
  const words = ["Simple.", "Faster.", "Smarter."];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Typing effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setReverse(true); return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 75 : subIndex === words[index].length ? 1000 : 150, parseInt(Math.random() * 350)));
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  const chartData = [
    { day: "Mon", h: 40, v: "2.4k" },
    { day: "Tue", h: 60, v: "3.1k" },
    { day: "Wed", h: 45, v: "2.8k" },
    { day: "Thu", h: 70, v: "3.5k" },
    { day: "Fri", h: 50, v: "2.9k" },
    { day: "Sat", h: 80, v: "4.2k" },
    { day: "Sun", h: 65, v: "3.8k" },
  ];

  return (
    <section className="relative min-h-[100dvh] lg:min-h-screen flex items-start lg:items-center justify-start lg:justify-center overflow-hidden bg-[#020617] pt-24 lg:pt-32 pb-10">
      
      {/* --- NEW ACTIVE VISIBLE GRID --- */}
      <HeroActiveGrid />
      
      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full flex flex-col h-full lg:justify-center">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-16">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...smoothTransition, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-black/40 text-amber-300 text-[10px] lg:text-sm font-medium mb-4 lg:mb-8 backdrop-blur-md relative overflow-hidden group shadow-[0_0_15px_rgba(251,191,36,0.2)]"
            >
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine animate-shine" />
              <span className="relative flex h-2 w-2 lg:h-3 lg:w-3 mr-1">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 lg:h-3 lg:w-3 bg-amber-500"></span>
              </span>
              Accepting New Clients for 2026
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ ...smoothTransition, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-2 lg:mb-8 relative z-20 drop-shadow-xl"
            >
              Business Tech <br /> 
              Made <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 inline-block min-w-[120px] md:min-w-[200px] text-left">
                {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...smoothTransition, delay: 0.4 }}
              className="text-slate-300 text-sm sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 mb-6 lg:mb-10 leading-relaxed mt-2 font-medium"
            >
              We build <strong>Hotel Systems</strong>, <strong>Real Estate CRMs</strong>, and <strong>Websites</strong> that are easy to use.
              <br /><span className="text-slate-400 text-xs lg:text-sm mt-2 lg:mt-3 font-semibold flex items-center justify-center lg:justify-start gap-1">
                 <MapPin size={12}/> Based in Nashik, Serving India.
              </span>
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...smoothTransition, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3"
            >
              <a href="#business" className="w-full sm:w-auto px-6 py-3.5 lg:py-4 bg-white text-black font-bold rounded-xl hover:bg-amber-50 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-amber-500/20 text-sm lg:text-base relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-150%] group-hover:animate-shine"></div>
                Explore Services <ArrowRight size={18} />
              </a>
              <a href="https://api.whatsapp.com/send?phone=919834133668&text=Hello%20Nexoraa,%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-6 py-3.5 lg:py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm lg:text-base backdrop-blur-sm">
                <MessageCircle size={18} /> Quick Inquiry
              </a>
            </motion.div>
          </div>

          {/* Glass Dashboard */}
          <div className="flex-1 w-full relative mt-6 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: [0, -15, 0] }}
              transition={{ 
                opacity: { delay: 0.6, duration: 1, ease: "easeOut" },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut" }
              }}
              className="relative z-10 bg-[#0f172a]/80 border border-white/10 rounded-2xl p-4 lg:p-6 shadow-2xl lg:transform lg:rotate-y-12 lg:rotate-x-6 lg:hover:rotate-0 transition-transform duration-1000 ease-out backdrop-blur-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-[40px] -z-10 animate-pulse"></div>

              <div className="flex items-center justify-between mb-4 lg:mb-6 border-b border-white/10 pb-3 lg:pb-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <PieChart size={18} className="lg:w-5 lg:h-5" />
                    </div>
                    <div>
                        <div className="text-white font-bold text-sm lg:text-base">Project Analytics</div>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <div className="text-[10px] lg:text-xs text-green-400 font-mono">Live Traffic</div>
                        </div>
                    </div>
                </div>
                <div className="text-white font-mono text-xs lg:text-sm">Nexoraa</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 lg:gap-4 mb-4 lg:mb-6">
                <motion.div 
                    whileInView={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="bg-white/5 rounded-xl p-3 lg:p-4 border border-white/5"
                >
                    <div className="text-slate-400 text-[10px] lg:text-xs mb-1">Projects Delivered</div>
                    <div className="text-lg lg:text-2xl font-bold text-white">23+</div>
                    <div className="text-green-400 text-[10px] lg:text-xs mt-1">▲ On Schedule</div>
                </motion.div>
                <motion.div 
                    whileInView={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="bg-white/5 rounded-xl p-3 lg:p-4 border border-white/5"
                >
                    <div className="text-slate-400 text-[10px] lg:text-xs mb-1">Client Rating</div>
                    <div className="text-lg lg:text-2xl font-bold text-white">4.7/5</div>
                    <div className="text-amber-400 text-[10px] lg:text-xs mt-1">★★★★★</div>
                </motion.div>
              </div>

              {/* Chart */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/5 overflow-hidden relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Weekly Activity</span>
                    <BarChart3 className="text-indigo-400 w-4 h-4" />
                  </div>
                  
                  <div className="h-24 lg:h-32 flex items-end gap-2 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent"></div>
                    {chartData.map((data, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end items-center h-full group relative">
                        <div className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm z-20 pointer-events-none whitespace-nowrap">
                            {data.v}
                        </div>
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: [`${data.h}%`, `${data.h - 10}%`, `${data.h}%`] }}
                          transition={{ delay: 0.8 + (i * 0.1), duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400/50 rounded-t-sm relative" 
                        >
                            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </motion.div>
                        <div className="mt-1 text-[8px] lg:text-[10px] text-slate-500 font-mono text-center w-full border-t border-white/5 pt-1">
                            {data.day.charAt(0)}
                        </div>
                      </div>
                    ))}
                  </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Marquee */}
        <div className="mt-8 lg:mt-24 border-y border-white/5 bg-black/20 py-4 lg:py-8 overflow-hidden relative w-full z-20">
          <div className="absolute left-0 top-0 w-8 lg:w-24 h-full bg-gradient-to-r from-[#020617] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-8 lg:w-24 h-full bg-gradient-to-l from-[#020617] to-transparent z-10"></div>
          <div className="flex w-max gap-8 lg:gap-16 animate-marquee">
              {[...Array(2)].map((_, i) => (
                  <React.Fragment key={i}>
                    <div className="flex items-center gap-2 lg:gap-3 opacity-60">
                        <Building2 className="text-white w-4 h-4 lg:w-6 lg:h-6" /> <span className="text-white font-bold text-xs lg:text-lg">HOTELS</span>
                    </div>
                    <div className="flex items-center gap-2 lg:gap-3 opacity-60">
                        <Layers className="text-white w-4 h-4 lg:w-6 lg:h-6" /> <span className="text-white font-bold text-xs lg:text-lg">REAL ESTATE</span>
                    </div>
                    <div className="flex items-center gap-2 lg:gap-3 opacity-60">
                        <GraduationCap className="text-white w-4 h-4 lg:w-6 lg:h-6" /> <span className="text-white font-bold text-xs lg:text-lg">COLLEGES</span>
                    </div>
                    <div className="flex items-center gap-2 lg:gap-3 opacity-60">
                        <Smartphone className="text-white w-4 h-4 lg:w-6 lg:h-6" /> <span className="text-white font-bold text-xs lg:text-lg">STARTUPS</span>
                    </div>
                    <div className="flex items-center gap-2 lg:gap-3 opacity-60">
                        <Globe className="text-white w-4 h-4 lg:w-6 lg:h-6" /> <span className="text-white font-bold text-xs lg:text-lg">E-COMMERCE</span>
                    </div>
                  </React.Fragment>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const BusinessServices = () => {
  const services = [
    {
      title: "Hotels & Restaurants",
      desc: "Stop using pen and paper. We give you a digital system to manage bookings, kitchen orders (KOT), and billing.",
      icon: Building2,
      features: ["Easy Billing", "Room Management", "Kitchen Alerts"],
      color: "text-amber-400",
      glow: "#fbbf24"
    },
    {
      title: "Real Estate & Infra",
      desc: "Track your leads, manage construction timelines, and show properties to clients digitally.",
      icon: Layers,
      features: ["Lead Tracking", "Site Updates", "Payment Reminders"],
      color: "text-blue-400",
      glow: "#60a5fa"
    },
    {
      title: "Coaching & Schools",
      desc: "Automate attendance, fee collection, and exam results. Give parents an app to track their child's progress.",
      icon: GraduationCap,
      features: ["Attendance App", "Fee Management", "Online Tests"],
      color: "text-green-400",
      glow: "#4ade80"
    },
    {
      title: "Custom Business Website",
      desc: "Get a premium website that ranks on Google. Show your products and services to the world 24/7.",
      icon: GlobeIcon,
      features: ["Mobile Friendly", "Google SEO", "Fast Loading"],
      color: "text-purple-400",
      glow: "#c084fc"
    }
  ];

  return (
    <section id="business" className="py-10 lg:py-24 bg-[#020617] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#020617] via-slate-900/50 to-[#020617] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-8 lg:mb-16 text-center lg:text-left">
          <span className="text-amber-400 font-bold tracking-wider uppercase text-[10px] lg:text-sm">For Business Owners</span>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={smoothTransition}
            className="text-3xl lg:text-5xl font-bold text-white mt-2 mb-4 lg:mb-6"
          >
            Simplify Your Business. <br /> <span className="text-slate-500">Increase Your Profits.</span>
          </motion.h2>
          <p className="text-slate-300 max-w-2xl text-sm lg:text-lg mx-auto lg:mx-0">
            You don't need to understand code. You just need to tell us your problem, and we will build a solution that works.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ ...smoothTransition, delay: index * 0.1 }}
            >
                <AnimatedCard glowColor={service.glow}>
                    <div className="p-6 lg:p-8 h-full flex flex-col relative z-20">
                        <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center mb-5 lg:mb-6 ${service.color} shadow-lg shadow-black/50`}>
                            <service.icon size={24} className="lg:w-7 lg:h-7" />
                        </div>
                        <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 lg:mb-4 drop-shadow-md">{service.title}</h3>
                        <p className="text-slate-300 text-sm lg:text-base leading-relaxed mb-6 lg:mb-8 flex-grow font-medium">{service.desc}</p>
                        <div className="space-y-3">
                            {service.features.map((feature, fIndex) => (
                                <div key={fIndex} className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                <span className="text-white text-sm font-semibold tracking-wide">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: "Innovation", desc: "We craft modern, efficient, and creative solutions that help you stand out with real-world technical excellence.", icon: Lightbulb, color: "bg-indigo-500" },
    { title: "Reliability", desc: "From planning to delivery, we ensure quality, timely execution, and complete transparency in every project.", icon: Handshake, color: "bg-amber-500" },
    { title: "Expert Guidance", desc: "Our experienced developers guide you at every step — from concept to documentation and deployment", icon: Users, color: "bg-blue-500" },
    { title: "Growth-Focused", desc: "Every project we build aims to enhance your business value, confidence, and opportunities in the market.", icon: Rocket, color: "bg-green-500" },
  ];

  return (
    <section id="why-choose-us" className="py-10 lg:py-24 bg-[#030712] relative border-t border-white/5 overflow-hidden">
       <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] animate-pulse"></div>
       <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] animate-pulse"></div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={smoothTransition}
            className="text-3xl lg:text-5xl font-bold text-white mb-4 lg:mb-6"
          >
             Why Choose Nexoraa?
          </motion.h2>
          <p className="text-slate-400 max-w-3xl mx-auto mb-10 lg:mb-16 text-sm lg:text-lg">
              At <span className="text-white font-bold">Nexoraa Solutions</span>, we combine creativity, technical expertise, and a passion for 
              innovation to deliver reliable and professional solutions that meet your <span className="text-amber-400">business and professional goals.</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
             {reasons.map((item, i) => (
                <motion.div 
                   key={i} 
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ ...smoothTransition, delay: i * 0.1 }}
                   className="group flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all duration-300 relative overflow-hidden"
                >
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shine opacity-50"></div>
                   <div className={`w-14 h-14 lg:w-20 lg:h-20 rounded-full flex items-center justify-center text-white shadow-lg shadow-white/5 mb-4 lg:mb-6 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon size={28} className="lg:w-9 lg:h-9" />
                   </div>
                   <h3 className="text-lg lg:text-xl font-bold text-white mb-2 lg:mb-3">{item.title}</h3>
                   <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
             ))}
          </div>
       </div>
    </section>
  )
}

const Process = () => {
    const steps = [
    { num: "01", title: "We Meet", desc: "We sit down (or call) to understand your business problems." },
    { num: "02", title: "We Build", desc: "Our team builds your software. We give you regular updates." },
    { num: "03", title: "We Launch", desc: "We deploy the system and train your staff on how to use it." },
    ];
    return (
        <section id="process" className="py-10 lg:py-24 bg-[#020617] border-y border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-10 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white">How We Work</h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
                    {steps.map((step, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ ...smoothTransition, delay: i * 0.2 }}
                            className="relative p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/5 overflow-hidden"
                        >
                             <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                            <div className="text-4xl lg:text-6xl font-black text-white/5 absolute top-4 right-4">{step.num}</div>
                            <h3 className="text-lg lg:text-xl font-bold text-white mb-2 lg:mb-3 relative z-10">{step.title}</h3>
                            <p className="text-slate-400 text-sm lg:text-base relative z-10">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const StudentWing = () => {
  return (
    <section id="students" className="py-10 lg:py-24 bg-[#020617] relative overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-[200px] h-[200px] lg:w-[500px] lg:h-[500px] bg-indigo-500/10 blur-[80px] lg:blur-[120px] rounded-full pointer-events-none will-change-transform" 
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <div className="lg:w-1/2 w-full">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] lg:text-xs font-bold mb-4 lg:mb-6">
              NEXORAA ACADEMIC WING
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4 lg:mb-6">
              Final Year Project? <br />
              <span className="text-indigo-400">We've Got You Covered.</span>
            </h2>
            <p className="text-slate-300 text-sm lg:text-lg mb-6 lg:mb-8 leading-relaxed">
              Don't stress about your BE, B.Tech, or Diploma project. 
              We provide professional guidance, IEEE implementations, and complete documentation support.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 mb-8 lg:mb-10">
              {["IEEE Paper Implementation", "Machine Learning / AI", "Web & App Development", "Documentation Support", "Viva Preparation", "Paper Publication"].map((item, i) => (
                <motion.div 
                    key={i} 
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, ...smoothTransition }}
                    className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-indigo-400 flex-shrink-0 animate-pulse" />
                  <span className="text-slate-300 text-sm lg:text-base font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
            <a 
              href="https://api.whatsapp.com/send?phone=919834133668&text=Hello%20Nexoraa,%20I%20am%20a%20student%20looking%20for%20Final%20Year%20Project%20guidance."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/20 transition-all text-sm lg:text-base"
            >
              Start Your Project <ArrowRight size={18} />
            </a>
          </div>

          <div className="lg:w-1/2 w-full mt-6 lg:mt-0">
            <motion.div 
                whileInView={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-2xl border border-white/10 bg-[#0f172a] p-2"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-20 animate-pulse"></div>
              <div className="relative rounded-xl bg-[#0f172a] overflow-hidden aspect-video flex items-center justify-center">
                <div className="absolute inset-0 overflow-hidden opacity-20">
                      <div className="w-full h-[2px] bg-blue-500 absolute top-10 animate-scan"></div>
                      <div className="w-full h-[2px] bg-blue-500 absolute top-20 animate-scan delay-1000"></div>
                      <div className="w-full h-[2px] bg-blue-500 absolute top-30 animate-scan delay-2000"></div>
                </div>
                <Code2 className="text-slate-700 w-16 h-16 lg:w-24 lg:h-24 mb-4" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                    <div className="text-center">
                        <Trophy className="w-10 h-10 lg:w-12 lg:h-12 text-yellow-400 mx-auto mb-2 animate-bounce" />
                        <h4 className="text-white font-bold text-lg lg:text-xl">100% Approval Rate</h4>
                        <p className="text-slate-400 text-xs lg:text-sm">SPPU & MSBTE Standards</p>
                    </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InternshipProgram = () => {
  return (
    <section id="internship" className="py-16 lg:py-24 bg-[#020617] relative overflow-hidden border-t border-white/5">
      {/* Background Gradient Mesh specific to Internship */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
         <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-fuchsia-500/10 rounded-full blur-[80px] opacity-60"></div>
         <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-violet-600/10 rounded-full blur-[80px] opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-12">
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] lg:text-xs font-bold mb-4"
            >
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span>
               </span>
               REGISTRATION OPEN FOR DEC 2025 BATCH
            </motion.div>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                Industry-Ready <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-violet-400">Internships</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm lg:text-lg">
                Stop learning theory. Start writing production code. Work on real-time projects under the guidance of industry experts.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            
            {/* Column 1: The "No Nonsense" Value Prop */}
            <div className="lg:col-span-4 flex flex-col gap-4">
                <AnimatedCard glowColor="#d946ef" className="h-full">
                    <div className="p-6 lg:p-8 h-full flex flex-col">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-fuchsia-500/20">
                            <Terminal size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Not a "Training" Center</h3>
                        <p className="text-slate-300 text-sm mb-6 flex-grow">
                            We do not teach basics like "What is HTML?". You will be treated like a developer and given direct project tasks.
                        </p>
                        <div className="space-y-3 pt-4 border-t border-white/10">
                            <div className="flex items-center gap-3">
                                <Code2 size={18} className="text-fuchsia-400" />
                                <span className="text-white text-sm font-medium">Real-time Projects</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Users size={18} className="text-fuchsia-400" />
                                <span className="text-white text-sm font-medium">Mentor Support</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Briefcase size={18} className="text-fuchsia-400" />
                                <span className="text-white text-sm font-medium">Industry Environment</span>
                            </div>
                        </div>
                    </div>
                </AnimatedCard>
            </div>

            {/* Column 2: Domains */}
            <div className="lg:col-span-4 grid grid-cols-1 gap-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                        <Laptop size={20} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">Web Development</h4>
                        <p className="text-xs text-slate-400">React, Node, Full Stack</p>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center">
                        <Smartphone size={20} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">App Development</h4>
                        <p className="text-xs text-slate-400">Flutter, Android, iOS</p>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                        <BrainCircuit size={20} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">AI / ML</h4>
                        <p className="text-xs text-slate-400">Python, Models, Data Science</p>
                    </div>
                </div>
            </div>

            {/* Column 3: The Offer & CTA */}
            <div className="lg:col-span-4 flex flex-col gap-4">
                 <div className="rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/10 p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <FileText size={100} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4">You Will Receive:</h3>
                    <ul className="space-y-3 mb-6 relative z-10">
                        <li className="flex items-center gap-3 text-sm text-slate-300">
                            <CheckCircle2 size={16} className="text-green-400" /> Offer / Joining Letter
                        </li>
                        <li className="flex items-center gap-3 text-sm text-slate-300">
                            <CheckCircle2 size={16} className="text-green-400" /> Internship Certificate
                        </li>
                        <li className="flex items-center gap-3 text-sm text-slate-300">
                            <CheckCircle2 size={16} className="text-green-400" /> Completion Letter
                        </li>
                    </ul>
                    
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5 mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-slate-400 uppercase font-bold">Start Date</span>
                            <span className="text-xs text-slate-400 uppercase font-bold">Fee</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2 text-white font-bold">
                                <Calendar size={16} className="text-fuchsia-400" /> 22 Dec 2025
                            </div>
                            <div className="text-xl text-white font-bold">₹999/-</div>
                        </div>
                    </div>

                    <a 
                        href="https://forms.gle/2U2P9jD8UAdyVwxL6" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block w-full text-center py-3 rounded-xl bg-white text-black font-bold hover:bg-fuchsia-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    >
                        Register Now
                    </a>
                 </div>
            </div>

        </div>

        <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
                Registered under MSME – Government of India. Limited seats available for the upcoming batch.
            </p>
        </div>

      </div>
    </section>
  );
};

const Testimonials = () => {
    const reviews = [
    {
      name: "Aaryan Jagtap",
      role: "Manager, Sai Palace Hotel",
      content: "We were using registers for billing. Nexoraa built a custom hotel software for us in 2 weeks. Now billing takes 30 seconds. Highly recommended for Nashik businesses.",
      stars: 5
    },
    {
      name: "Anjali Deshmukh",
      role: "BE Computer Student",
      content: "I was stuck on my Deep Learning project. The team explained the IEEE paper perfectly and helped me with the Python code. I got an 'O' grade in my final viva!",
      stars: 5
    },
    {
      name: "Sham Patil",
      role: "BE Computer Student",
      content: "Completed my project of Cancer detection with model traning and proper documentations",
      stars: 4
    }
    ];
    
    return (
      <section className="py-20 bg-[#020617] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Trusted by Nashik</h2>
            <p className="text-slate-400">Don't just take our word for it.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ ...smoothTransition, delay: i * 0.1 }}
                  className="h-full"
              >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: i * 0.5 
                    }}
                    whileHover={{ y: -12, transition: { duration: 0.3, ease: "easeOut" } }}
                    className="h-full"
                  >
                    <AnimatedCard className="bg-slate-900/50 h-full" glowColor="#6366f1">
                        <div className="p-8 h-full flex flex-col relative z-20">
                        <div className="flex gap-1 mb-4">
                            {[...Array(review.stars)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 text-amber-500 fill-amber-500 animate-pulse" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            ))}
                        </div>
                        <p className="text-slate-300 text-lg mb-6 flex-grow">"{review.content}"</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                            {review.name[0]}
                            </div>
                            <div>
                            <div className="text-white font-bold">{review.name}</div>
                            <div className="text-slate-500 text-sm">{review.role}</div>
                            </div>
                        </div>
                        </div>
                    </AnimatedCard>
                  </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    return (
        <section className="py-20 bg-[#020617] relative border-t border-white/5">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Common Questions</h2>
                  <div className="space-y-4">
                      {[
    {
      q: "How long does it take to build a website?",
      a: "For a standard business website, we typically deliver within 10-12 days. Custom software projects usually take 4-6 weeks depending on complexity."
    },
    {
      q: "Do you provide support after delivery?",
      a: "Yes! We provide 6 months of free technical support for all our software and websites. We don't leave you alone after the payment."
    },
    {
      q: "For Students: Will my project be unique?",
      a: "Absolutely. We ensure every student project has a unique twist or feature to ensure you don't face plagiarism issues during your exam."
    },
    {
      q: "Internship: Is it remote or office-based?",
      a: "The Internship program is Online/Hybrid. You can work from home but will have regular Google Meet syncs with your mentor."
    },
    {
      q: "What are your payment terms?",
      a: "We usually take a 40% advance to start the work, and the remaining 60% is payable only after User Acceptance Testing."
    }
                      ].map((faq, i) => (
                          <div key={i} className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden">
                              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-4 md:p-6 text-left">
                                  <span className="text-slate-200 font-medium text-lg">{faq.q}</span>
                                  <span className={`text-amber-400 transform transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>▼</span>
                              </button>
                              <AnimatePresence>
                                  {openIndex === i && (
                                      <motion.div 
                                        initial={{ height: 0, opacity: 0 }} 
                                        animate={{ height: "auto", opacity: 1 }} 
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                      >
                                          <div className="p-4 md:p-6 pt-0 text-slate-400 leading-relaxed border-t border-white/5">{faq.a}</div>
                                      </motion.div>
                                  )}
                              </AnimatePresence>
                          </div>
                      ))}
                  </div>
            </div>
        </section>
    )
}

const Contact = () => {
  return (
    <section className="py-10 lg:py-24 bg-[#020617] relative border-t border-white/10 overflow-hidden">
       <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4 lg:mb-6">Let's Discuss Your Idea</h2>
        <p className="text-slate-400 text-sm lg:text-lg mb-8 lg:mb-12">
          Whether you are a businessman needing software or a student needing a project, we are just one message away.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
          <a 
            href="https://api.whatsapp.com/send?phone=919834133668&text=Hello%20Nexoraa,%20I%20am%20interested%20in%20starting%20a%20project."
            target="_blank" rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center p-6 lg:p-8 rounded-2xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition-all cursor-pointer relative overflow-hidden"
          >
             <div className="absolute inset-0 bg-green-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-500 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform relative z-10">
              <MessageCircle size={24} />
            </div>
            <h3 className="text-lg lg:text-xl font-bold text-white mb-1 relative z-10">WhatsApp Us</h3>
            <p className="text-green-400 text-xs lg:text-sm relative z-10">Fastest Response (Active Now)</p>
          </a>

          <div className="group flex flex-col items-center justify-center p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center text-black mb-4 group-hover:scale-110 transition-transform">
              <Phone size={24} />
            </div>
            <h3 className="text-lg lg:text-xl font-bold text-white mb-3">Call Us</h3>
            <div className="flex flex-col gap-2 items-center">
                <a href="tel:+919834133668" className="text-slate-400 text-sm hover:text-white transition-colors">+91 98341 33668</a>
                <a href="tel:+918421858551" className="text-slate-400 text-sm hover:text-white transition-colors">+91 84218 58551</a>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-12 flex flex-col items-center gap-4 text-slate-500 text-xs lg:text-sm">
           <div className="flex items-center gap-2">
             <MapPin size={16} /> Nashik, Maharashtra, India
           </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
    return (
        <footer className="bg-[#010409] border-t border-white/10 pt-10 pb-20 lg:pt-16 lg:pb-10 overflow-hidden">
             <div className="max-w-7xl mx-auto px-4 sm:px-6">
                 <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                     <div className="flex items-center gap-2">
                         <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded flex items-center justify-center text-black font-bold">N</div>
                         <span className="text-xl font-bold text-white">NEXORAA</span>
                     </div>
                     <p className="text-slate-500 text-sm text-center">© {new Date().getFullYear()} Nexoraa Solutions. Nashik.</p>
                 </div>
             </div>
        </footer>
    )
}

const FloatingWhatsApp = () => {
    return (
        <a 
            href="https://api.whatsapp.com/send?phone=919834133668&text=Hello%20Nexoraa,%20I%20am%20interested%20in%20your%20services."
            target="_blank" rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 group"
        >
            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
            <div className="relative bg-green-500 text-white p-3 lg:p-4 rounded-full shadow-lg shadow-green-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                <MessageCircle size={24} className="lg:w-7 lg:h-7" />
            </div>
        </a>
    )
}

function GlobeIcon(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" x2="22" y1="12" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    )
}

function App() {
  return (
    <div className="font-sans antialiased bg-[#020617] text-slate-200 selection:bg-amber-500/30 selection:text-white w-full overflow-x-hidden relative">
      <StarField />
      <ShootingStars />
      <Navbar />
      <Hero />
      <BusinessServices />
      <WhyChooseUs />
      <Process />
      <StudentWing />
      {/* Added Internship Program Section Here */}
      <InternshipProgram />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes shine {
            100% { left: 125%; }
        }
        .animate-shine {
            animation: shine 2s linear infinite;
        }
        @keyframes scan {
            0% { top: 0%; opacity: 0; }
            50% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
            animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default App;