import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const DEMOS = [
  {
    title: "01. Magnetic Button",
    href: "/demos/magnetic-button",
    tag: "Springs • Hover",
    desc: "Button that smoothly pulls toward your cursor.",
  },
  {
    title: "02. Spotlight Card",
    href: "/demos/spotlight-card",
    tag: "Pointer • CSS Glow",
    desc: "Dark card with a radial glow tracking the mouse.",
  },
  {
    title: "03. Shared Layout Cards",
    href: "/demos/layout-cards",
    tag: "layoutId • Modal",
    desc: "Card that morphs smoothly into an expanded view.",
  },
  {
    title: "04. Scroll Progress & Reveal",
    href: "/demos/scroll-progress",
    tag: "useScroll • Parallax",
    desc: "Scroll-linked top bar and staggered card reveals.",
  },
  {
  title: "05. Full Animated Landing Page",
  href: "/demos/full-landing",
  tag: "Navbar • Hero • Scroll",
  desc: "Complete landing page with glass navbar, floating cards, and scroll-linked bar.",
},
 {
  title: "06. Aman Mishra — Heroic Intro",
  href: "/demos/aman-hero",
  tag: "Glitter • Multi-Color • Hero",
  desc: "Colorful sparkling portfolio hero with animated aura lights and twinkling particles.",
},
{
  title: "07. 3D Tilt Glass Card",
  href: "/demos/tilt-card",
  tag: "3D • Perspective",
  desc: "Interactive glass card that tilts smoothly toward your cursor.",
},
{
  title: "08. Kinetic Marquee",
  href: "/demos/marquee",
  tag: "Infinite • Loop",
  desc: "Seamless horizontal scrolling gradient ticker.",
},



];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-8 md:p-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          Next.js UI Lab
        </h1>
        <p className="text-neutral-400 mb-10">
          Animated frontend experiments and UI recreation archive.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {DEMOS.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="group rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 hover:border-neutral-500 transition"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-300">
                  {demo.tag}
                </span>
                <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
              <h2 className="text-lg font-semibold mb-1">{demo.title}</h2>
              <p className="text-sm text-neutral-400">{demo.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
