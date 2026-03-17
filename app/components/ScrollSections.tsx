"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: "lineup",
    label: "01 — Lineup",
    title: "The Lineup",
    sub: "Three beasts. One legacy.",
    bg: "bg-[#0a0a0a]",
    accent: "from-orange-500/20 to-transparent",
  },
  {
    id: "performance",
    label: "02 — Performance",
    title: "Raw Power",
    sub: "0 to 60 in under 3 seconds.",
    bg: "bg-[#0d0d0d]",
    accent: "from-red-600/20 to-transparent",
  },
  {
    id: "gallery",
    label: "03 — Gallery",
    title: "Built Different",
    sub: "Every angle tells a story.",
    bg: "bg-[#111111]",
    accent: "from-blue-600/20 to-transparent",
  },
  {
    id: "contact",
    label: "04 — Contact",
    title: "Let's Talk",
    sub: "Your dream build starts here.",
    bg: "bg-[#0a0a0a]",
    accent: "from-orange-500/20 to-transparent",
  },
];

export default function ScrollSections() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".scroll-panel");

      panels.forEach((panel, i) => {
        if (i === 0) return; // first panel is always visible

        gsap.fromTo(
          panel,
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          }
        );
      });

      // pin each panel while it's in view
      panels.forEach((panel) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top top",
          pin: true,
          pinSpacing: false,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {sections.map((s) => (
        <div
          key={s.id}
          id={s.id}
          className={`scroll-panel relative h-screen w-full flex items-center justify-center overflow-hidden ${s.bg}`}
        >
          {/* radial glow */}
          <div className={`absolute inset-0 bg-gradient-radial ${s.accent} pointer-events-none`} />

          {/* content */}
          <div className="relative z-10 text-center px-6">
            <p className="text-orange-500 text-xs tracking-[0.4em] uppercase mb-4">{s.label}</p>
            <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-none mb-6">
              {s.title}
            </h2>
            <p className="text-alabaster-grey-400 text-xl">{s.sub}</p>
          </div>

          {/* bottom border line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
        </div>
      ))}
    </div>
  );
}
