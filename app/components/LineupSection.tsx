"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { usePanelVisible } from "./ScrollStackSection";

const cars = [
  {
    name: "Dodge Charger R/T",
    year: "1970",
    hp: "900 HP",
    torque: "820 lb-ft",
    speed: "2.8s",
    image: "https://images.unsplash.com/photo-1619572945516-7598cb601a11?w=1400&q=90",
  },
  {
    name: "Ford Mustang Shelby",
    year: "1969",
    hp: "820 HP",
    torque: "740 lb-ft",
    speed: "3.0s",
    image: "https://images.unsplash.com/photo-1506610654-064fbba4780c?w=1400&q=90",
  },
  {
    name: "Chevrolet Camaro SS",
    year: "1969",
    hp: "780 HP",
    torque: "700 lb-ft",
    speed: "3.2s",
    image: "https://images.unsplash.com/photo-1667159590280-095fe9314f4e?w=1400&q=90",
  },
];

export default function LineupSection() {
  const [active, setActive] = useState(0);
  const inView = usePanelVisible();

  const prev = () => setActive((a) => (a - 1 + cars.length) % cars.length);
  const next = () => setActive((a) => (a + 1) % cars.length);

  const car = cars[active];

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  });

  return (
    <section id="lineup" className="relative bg-black h-screen flex flex-col justify-center overflow-hidden">

      {/* Heading */}
      <motion.div className="text-center mb-6 px-6" {...fade(0)}>
        <p className="text-orange-500 text-xs tracking-[0.3em] uppercase mb-1.5">01 — Our Fleet</p>
        <h2 className="font-display text-3xl md:text-5xl text-white uppercase">The Lineup</h2>
      </motion.div>

      {/* Slider */}
      <motion.div className="relative mx-auto w-full max-w-7xl px-16" {...fade(0.1)}>

        {/* Prev */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-white/20 rounded-full text-white hover:border-orange-500 hover:text-orange-500 transition-colors duration-200"
        >
          ←
        </button>

        {/* Image — crossfade */}
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(252,163,17,0.12)]">
          {cars.map((c, i) => (
            <div
              key={c.name}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                className="object-contain object-center"
                sizes="(max-width: 768px) 100vw, 1280px"
              />
            </div>
          ))}

          {/* Orange bottom line */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500/60" />

          {/* Year badge */}
          <span className="absolute top-4 right-4 text-xs text-orange-500 border border-orange-500/50 rounded-full px-3 py-1 backdrop-blur-sm bg-black/40">
            {car.year}
          </span>
        </div>

        {/* Details — fade on change */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3
            key={car.name}
            className="font-display text-xl sm:text-2xl md:text-3xl text-white uppercase animate-fade-in"
          >
            {car.name}
          </h3>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <div className="text-center">
              <p className="text-orange-500 font-bold text-sm">{car.hp}</p>
              <p className="text-white/40 text-xs uppercase tracking-wider mt-0.5">Power</p>
            </div>
            <div className="text-center">
              <p className="text-orange-500 font-bold text-sm">{car.torque}</p>
              <p className="text-white/40 text-xs uppercase tracking-wider mt-0.5">Torque</p>
            </div>
            <div className="text-center">
              <p className="text-orange-500 font-bold text-sm">{car.speed}</p>
              <p className="text-white/40 text-xs uppercase tracking-wider mt-0.5">0–60</p>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 4 * window.innerHeight, behavior: "smooth" })}
              className="text-xs px-3 sm:px-5 py-2 border border-white/20 text-white hover:bg-orange-500 hover:border-orange-500 hover:text-black transition-all duration-300 font-semibold rounded-lg whitespace-nowrap"
            >
              Configure →
            </button>
          </div>
        </div>

        {/* Next */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-white/20 rounded-full text-white hover:border-orange-500 hover:text-orange-500 transition-colors duration-200"
        >
          →
        </button>
      </motion.div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {cars.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === active ? "w-8 bg-orange-500" : "w-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
