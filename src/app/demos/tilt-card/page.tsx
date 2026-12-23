"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function TiltCardDemo() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 22, rotateY: x * 22 });
  };

  return (
    <div className="min-h-screen bg-[#070514] text-white flex flex-col items-center justify-center gap-8 p-6 perspective-[1000px]">
      <Link href="/" className="text-sm text-neutral-400 hover:text-white">
        ← Back to Lab
      </Link>

      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-sm h-72 rounded-3xl border border-white/20 bg-gradient-to-br from-fuchsia-600/30 via-indigo-900/60 to-cyan-500/30 backdrop-blur-xl p-8 flex flex-col justify-between shadow-2xl cursor-pointer"
      >
        <div
          style={{ transform: "translateZ(40px)" }}
          className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center"
        >
          <Sparkles className="w-6 h-6 text-amber-300" />
        </div>

        <div style={{ transform: "translateZ(30px)" }}>
          <h2 className="text-2xl font-bold mb-1">3D Tilt Glass</h2>
          <p className="text-sm text-neutral-300">
            Move your cursor across the corners to feel the depth.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
