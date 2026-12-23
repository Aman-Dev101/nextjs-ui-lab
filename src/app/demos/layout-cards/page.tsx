"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";

const CARDS = [
  { id: "1", title: "Motion Design", color: "from-violet-600 to-indigo-600", text: "Shared-element transitions using layoutId morph seamlessly between list and modal views." },
  { id: "2", title: "Micro-Interactions", color: "from-emerald-600 to-teal-600", text: "Click outside or hit Close to watch the card animate back into its original grid slot." },
];

export default function LayoutCardsDemo() {
  const [selected, setSelected] = useState<(typeof CARDS)[0] | null>(null);

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8 flex flex-col items-center justify-center gap-8">
      <Link href="/" className="text-sm text-neutral-400 hover:text-white">
        ← Back to Lab
      </Link>

      <div className="grid sm:grid-cols-2 gap-4 w-full max-w-xl">
        {CARDS.map((card) => (
          <motion.div
            key={card.id}
            layoutId={card.id}
            onClick={() => setSelected(card)}
            className={`cursor-pointer rounded-2xl p-6 h-40 bg-gradient-to-br ${card.color} flex items-end`}
          >
            <h2 className="text-xl font-bold">{card.title}</h2>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-50"
          >
            <motion.div
              layoutId={selected.id}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md rounded-2xl p-8 bg-gradient-to-br ${selected.color}`}
            >
              <h2 className="text-2xl font-bold mb-3">{selected.title}</h2>
              <p className="text-white/90 mb-6">{selected.text}</p>
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg bg-black/30 hover:bg-black/50 text-sm cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
