"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Layers,
  Shield,
  Menu,
  X,
} from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Motion",
    desc: "Hardware-accelerated spring physics tuned for crisp, 60fps interactions.",
    color: "from-amber-500/20 to-orange-500/5 text-amber-400",
  },
  {
    icon: Layers,
    title: "Modular Routes",
    desc: "Every animation lives in its own clean Next.js route with zero repo clutter.",
    color: "from-cyan-500/20 to-blue-500/5 text-cyan-400",
  },
  {
    icon: Shield,
    title: "Zero Bloat",
    desc: "Lightweight Tailwind styling and minimal dependencies that deploy anywhere.",
    color: "from-emerald-500/20 to-teal-500/5 text-emerald-400",
  },
];

const STATS = [
  { value: "60fps", label: "Smooth Transitions" },
  { value: "10+", label: "UI Experiments" },
  { value: "1 Repo", label: "Unified Showcase" },
];

export default function FullLandingDemo() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Smooth scroll progress bar at the top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-cyan-500/30">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 z-[60]"
      />

      {/* Sticky Glass Navbar */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/75 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <span>MotionLab</span>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-400">
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
            <a href="#showcase" className="hover:text-white transition">
              Showcase
            </a>
            <a href="#stats" className="hover:text-white transition">
              Stats
            </a>
            <Link href="/" className="hover:text-cyan-400 transition">
              ← Lab Index
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#cta"
              className="px-4 py-2 rounded-full bg-white text-neutral-950 text-sm font-semibold hover:bg-neutral-200 transition"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-neutral-300 hover:text-white"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-neutral-950 px-6 py-4 flex flex-col gap-3 text-sm text-neutral-300"
          >
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#showcase" onClick={() => setMenuOpen(false)}>
              Showcase
            </a>
            <a href="#stats" onClick={() => setMenuOpen(false)}>
              Stats
            </a>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              ← Lab Index
            </Link>
          </motion.div>
        )}
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 px-6">
        {/* Ambient Floating Glows */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gradient-to-tr from-cyan-500/30 via-violet-500/20 to-fuchsia-500/20 blur-3xl"
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-neutral-300 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Built with Next.js • Tailwind • Motion
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
          >
            Build interfaces that{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              feel alive
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10"
          >
            A playground of modern web animations, smooth scroll choreography,
            and crisp micro-interactions—organized into one clean showcase.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#features"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-neutral-950 font-semibold shadow-lg shadow-white/10"
            >
              Explore Features <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#showcase"
              className="px-7 py-3.5 rounded-full border border-neutral-800 bg-neutral-900/70 text-neutral-200 font-medium hover:border-neutral-600 transition"
            >
              View Showcase
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Features Grid with Staggered Reveal */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Designed for smooth motion
          </h2>
          <p className="text-neutral-400">
            Subtle physics and clean structure that keep the focus on your UI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-7 hover:border-neutral-600 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Interactive Showcase Card */}
      <section id="showcase" className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-neutral-900 to-neutral-950 p-10 md:p-16 overflow-hidden"
        >
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Floating UI Components
              </h2>
              <p className="text-neutral-400 mb-6">
                Combine continuous ambient motion with user-triggered hover and
                tap states to create depth without cluttering the screen.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium text-sm"
              >
                Browse all lab demos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Animated Floating Stack */}
            <div className="relative h-64 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [-4, -2, -4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-48 h-32 rounded-2xl bg-gradient-to-br from-violet-600/80 to-indigo-700/80 border border-white/20 p-5 shadow-2xl"
              >
                <div className="w-8 h-2 rounded-full bg-white/40 mb-3" />
                <div className="w-28 h-2 rounded-full bg-white/20 mb-2" />
                <div className="w-20 h-2 rounded-full bg-white/20" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], rotate: [5, 7, 5] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute translate-x-12 translate-y-10 w-48 h-32 rounded-2xl bg-gradient-to-br from-cyan-500/80 to-blue-600/80 border border-white/20 p-5 shadow-2xl backdrop-blur"
              >
                <div className="text-xs font-semibold text-white/80 mb-2">
                  Live Preview
                </div>
                <div className="w-full h-10 rounded-lg bg-white/20" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Row */}
      <section id="stats" className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-3 gap-6 text-center border-y border-neutral-800 py-12">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-neutral-400 mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer id="cta" className="max-w-6xl mx-auto px-6 pt-12 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to ship your next UI experiment?
          </h2>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 font-semibold text-sm text-white shadow-lg shadow-violet-500/20"
          >
            View on GitHub <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      <p className="text-xs text-neutral-500">
  Crafted with sparkles by{" "}
  <span className="text-neutral-300 font-semibold">Aman Mishra</span> • 2026
</p>

      </footer>
    </div>
  );
}
