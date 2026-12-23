"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";

export default function MagneticButtonDemo() {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
    setPos({ x, y });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center gap-8">
      <Link href="/" className="text-sm text-neutral-400 hover:text-white">
        ← Back to Lab
      </Link>
      <motion.button
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setPos({ x: 0, y: 0 })}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 250, damping: 15, mass: 0.2 }}
        className="px-8 py-4 rounded-full bg-white text-black font-semibold text-lg cursor-pointer shadow-lg"
      >
        Hover & Pull Me
      </motion.button>
    </div>
  );
}
