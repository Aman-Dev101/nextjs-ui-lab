"use client";

import { motion } from "motion/react";
import Link from "next/link";

const ITEMS = [
  "NEXT.JS",
  "•",
  "REACT",
  "•",
  "MOTION",
  "•",
  "TAILWIND",
  "•",
  "AMAN MISHRA",
  "•",
];

export default function MarqueeDemo() {
  return (
    <div className="min-h-screen bg-[#070514] text-white flex flex-col items-center justify-center gap-12 overflow-hidden">
      <Link href="/" className="text-sm text-neutral-400 hover:text-white">
        ← Back to Lab
      </Link>

      <div className="w-full overflow-hidden border-y border-white/10 py-6 bg-white/5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-10 text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent"
        >
          {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
