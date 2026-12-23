"use client";
import { useState } from "react";
import Link from "next/link";

export default function SpotlightCardDemo() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center gap-8 p-6">
      <Link href="/" className="text-sm text-neutral-400 hover:text-white">
        ← Back to Lab
      </Link>

      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
        onMouseEnter={() => setOpacity(1)}
        onMouseLeave={() => setOpacity(0)}
        className="relative w-full max-w-md h-64 rounded-2xl border border-neutral-800 bg-neutral-900 overflow-hidden p-8 flex flex-col justify-end"
      >
        <div
          className="pointer-events-none absolute -inset-px transition duration-300"
          style={{
            opacity,
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(56, 189, 248, 0.22), transparent 70%)`,
          }}
        />
        <h2 className="relative text-2xl font-bold mb-2">Spotlight Card</h2>
        <p className="relative text-neutral-400 text-sm">
          Move your cursor across this surface to see the dynamic radial glow.
        </p>
      </div>
    </div>
  );
}
