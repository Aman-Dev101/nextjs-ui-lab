"use client";
import { motion, useScroll } from "motion/react";
import Link from "next/link";

export default function ScrollProgressDemo() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 z-50"
      />
      <div className="max-w-2xl mx-auto px-6 py-20 space-y-24">
        <div>
          <Link href="/" className="text-sm text-neutral-400 hover:text-white">
            ← Back to Lab
          </Link>
          <h1 className="text-4xl font-bold mt-6">Scroll Down ↓</h1>
          <p className="text-neutral-400 mt-2">
            Watch the progress bar at the top and each block revealing as it enters the viewport.
          </p>
        </div>

        {[1, 2, 3, 4, 5].map((num) => (
          <motion.div
            key={num}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="h-56 rounded-2xl border border-neutral-800 bg-neutral-900 p-8 flex items-center justify-center text-2xl font-semibold"
          >
            Section 0{num}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
