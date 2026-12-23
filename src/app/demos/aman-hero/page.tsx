"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import {
  Sparkles,
  Code2,
  Cpu,
  Rocket,
  ArrowRight,
  Terminal,
  Menu,
  X,
} from "lucide-react";

// Fixed positions so Next.js SSR and client hydration stay perfectly in sync
const GLITTERS = [
  { id: 1, top: "8%", left: "12%", size: 6, color: "#22d3ee", delay: 0.0, duration: 2.6 },
  { id: 2, top: "16%", left: "82%", size: 8, color: "#f472b6", delay: 0.4, duration: 3.1 },
  { id: 3, top: "24%", left: "28%", size: 5, color: "#fbbf24", delay: 0.9, duration: 2.4 },
  { id: 4, top: "12%", left: "58%", size: 7, color: "#a78bfa", delay: 1.2, duration: 2.9 },
  { id: 5, top: "38%", left: "7%", size: 9, color: "#34d399", delay: 0.3, duration: 3.3 },
  { id: 6, top: "34%", left: "91%", size: 6, color: "#fbbf24", delay: 1.5, duration: 2.5 },
  { id: 7, top: "52%", left: "18%", size: 7, color: "#f472b6", delay: 0.7, duration: 3.0 },
  { id: 8, top: "48%", left: "76%", size: 8, color: "#22d3ee", delay: 1.1, duration: 2.7 },
  { id: 9, top: "64%", left: "34%", size: 5, color: "#a78bfa", delay: 0.2, duration: 2.8 },
  { id: 10, top: "72%", left: "86%", size: 9, color: "#34d399", delay: 0.8, duration: 3.2 },
  { id: 11, top: "78%", left: "14%", size: 6, color: "#fbbf24", delay: 1.4, duration: 2.6 },
  { id: 12, top: "62%", left: "62%", size: 7, color: "#f472b6", delay: 0.5, duration: 2.9 },
  { id: 13, top: "86%", left: "48%", size: 8, color: "#22d3ee", delay: 1.0, duration: 3.1 },
  { id: 14, top: "28%", left: "68%", size: 5, color: "#34d399", delay: 1.7, duration: 2.3 },
  { id: 15, top: "42%", left: "44%", size: 6, color: "#fbbf24", delay: 0.6, duration: 2.7 },
  { id: 16, top: "19%", left: "42%", size: 7, color: "#f472b6", delay: 1.3, duration: 3.4 },
];

const PILLARS = [
  {
    icon: Code2,
    title: "Frontend Craft",
    desc: "Building vibrant, responsive web interfaces with Next.js, React, Tailwind, and fluid motion physics.",
    gradient: "from-cyan-500/25 via-blue-500/10 to-transparent",
    border: "hover:border-cyan-400/60",
    iconColor: "text-cyan-300",
  },
  {
    icon: Terminal,
    title: "Problem Solver",
    desc: "Sharpening algorithmic thinking and data structures in C++—turning tough logic into clean, fast code.",
    gradient: "from-fuchsia-500/25 via-pink-500/10 to-transparent",
    border: "hover:border-fuchsia-400/60",
    iconColor: "text-fuchsia-300",
  },
  {
    icon: Cpu,
    title: "Curious Builder",
    desc: "Experimenting across Python, Java, full-stack systems, and interactive 3D/UI labs just to push the limit.",
    gradient: "from-amber-500/25 via-orange-500/10 to-transparent",
    border: "hover:border-amber-400/60",
    iconColor: "text-amber-300",
  },
];

const STACK = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Motion",
  "C++ / DSA",
  "Python",
  "Java",
  "JavaScript",
];

export default function AmanHeroDemo() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-[#070514] text-white overflow-x-hidden selection:bg-fuchsia-500/40">
      {/* Rainbow Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-400 z-[60]"
      />

      {/* Ambient Multi-Color Glitter Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-fuchsia-600/25 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -35, 25, 0], y: [0, 35, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 -right-24 w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 25, -25, 0], y: [0, -25, 25, 0], scale: [0.95, 1.12, 0.95] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/3 w-[460px] h-[460px] rounded-full bg-amber-500/15 blur-[120px]"
        />

        {/* Floating Twinkling Glitters */}
        {GLITTERS.map((g) => (
          <motion.span
            key={g.id}
            style={{
              top: g.top,
              left: g.left,
              width: g.size,
              height: g.size,
              backgroundColor: g.color,
              boxShadow: `0 0 ${g.size * 2.5}px ${g.color}`,
            }}
            animate={{
              opacity: [0.15, 1, 0.15],
              scale: [0.6, 1.4, 0.6],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: g.duration,
              delay: g.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full"
          />
        ))}
      </div>

      {/* Glass Navbar */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55 }}
        className="sticky top-0 z-50 border-b border-white/10 bg-[#070514]/70 backdrop-blur-xl"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-extrabold tracking-wide">
            <span className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-400 via-fuchsia-500 to-amber-400 shadow-lg shadow-fuchsia-500/30">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
              AMAN MISHRA
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-300">
            <a href="#intro" className="hover:text-cyan-300 transition">
              Intro
            </a>
            <a href="#craft" className="hover:text-fuchsia-300 transition">
              What I Build
            </a>
            <a href="#stack" className="hover:text-amber-300 transition">
              Stack
            </a>
            <Link href="/" className="hover:text-white transition">
              ← Lab Index
            </Link>
          </nav>

          <a
            href="#connect"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 text-xs font-bold text-white shadow-lg shadow-fuchsia-500/25 hover:opacity-90 transition"
          >
            Say Hello <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-neutral-200"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden border-t border-white/10 bg-[#070514]/95 px-6 py-4 flex flex-col gap-3 text-sm text-neutral-200"
          >
            <a href="#intro" onClick={() => setMenuOpen(false)}>
              Intro
            </a>
            <a href="#craft" onClick={() => setMenuOpen(false)}>
              What I Build
            </a>
            <a href="#stack" onClick={() => setMenuOpen(false)}>
              Stack
            </a>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              ← Lab Index
            </Link>
          </motion.div>
        )}
      </motion.header>

      {/* Heroic Intro Section */}
      <section
        id="intro"
        className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-28 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-xs font-medium text-cyan-200 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Developer • Problem Solver • Motion Builder
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-sm md:text-base uppercase tracking-[0.35em] text-neutral-300 mb-4"
        >
          Hello, I am
        </motion.p>

        {/* Heroic Name with Animated Shimmer Gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 36, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, type: "spring", stiffness: 120 }}
          className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none mb-6"
        >
          <span
            className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(232,121,249,0.45)]"
            style={{ backgroundSize: "200% auto" }}
          >
            AMAN MISHRA
          </span>
        </motion.h1>

        {/* Glowing Divider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto h-1 w-40 rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-400 mb-8 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Crafting bold, animated web experiences with{" "}
          <span className="text-cyan-300 font-semibold">Next.js</span> &{" "}
          <span className="text-fuchsia-300 font-semibold">React</span>, while
          solving tough algorithmic challenges in{" "}
          <span className="text-amber-300 font-semibold">C++</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(232,121,249,0.6)" }}
            whileTap={{ scale: 0.95 }}
            href="#craft"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-500 text-white font-bold shadow-xl shadow-fuchsia-500/25"
          >
            <Rocket className="w-4 h-4" /> Explore My Universe
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/Aman-Dev101"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-semibold hover:border-cyan-400/60 transition"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            GitHub Profile
          </motion.a>
        </motion.div>
      </section>

      {/* What I Build - Colorful Glass Cards */}
      <section id="craft" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            Built with{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
              Code & Spark
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Three pillars that drive every project, animation, and late-night build.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.14 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`rounded-3xl border border-white/10 bg-gradient-to-b ${item.gradient} backdrop-blur-xl p-8 transition-colors ${item.border}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                  <Icon className={`w-6 h-6 ${item.iconColor}`} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Animated Tech Stack Pills */}
      <section id="stack" className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-6"
        >
          Favorite Weapons of Choice
        </motion.h3>
        <div className="flex flex-wrap justify-center gap-3">
          {STACK.map((tech, idx) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-5 py-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-sm font-semibold text-neutral-100 hover:border-amber-300/60 hover:text-amber-200 transition cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer id="connect" className="relative z-10 max-w-5xl mx-auto px-6 pt-12 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-14 mb-10"
        >
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            Always building something{" "}
            <span className="bg-gradient-to-r from-amber-300 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              new & unforgettable
            </span>
          </h2>
          <p className="text-neutral-300 mb-8 max-w-lg mx-auto">
            Check out the rest of my animated UI experiments right inside this Next.js lab.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-neutral-950 font-bold text-sm hover:bg-neutral-200 transition"
          >
            Back to UI Lab <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

             <p className="text-xs text-neutral-500">
  Crafted with sparkles by{" "}
  <span className="text-neutral-300 font-semibold">Aman Mishra</span> • 2026
</p>

      </footer>
    </div>
  );
}
