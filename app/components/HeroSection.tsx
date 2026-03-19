"use client";

import { motion } from "framer-motion";
import CarModelWrapper from "./CarModelWrapper";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease, delay },
  }),
};

const headingLines = ["Built", "for the", "Drift."];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-screen grid grid-rows-[1fr_auto] overflow-hidden bg-black"
    >
      {/* bg glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/6 blur-[120px] pointer-events-none" />

      {/* Row 1 — content */}
      <div
        className="mx-auto max-w-7xl w-full px-6 md:px-12 pb-4 overflow-hidden
                    flex flex-col-reverse gap-3 justify-center
                    md:grid md:grid-cols-2 md:gap-0 md:items-center"
      >
        {/* Text */}
        <div className="flex flex-col gap-3 md:gap-5">
          <motion.div
            className="flex items-center gap-3"
            initial="hidden"
            animate="visible"
            custom={0.1}
            variants={fadeUp}
          >
            <span className="h-px w-8 bg-orange-500" />
            <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">
              Performance Redefined
            </p>
          </motion.div>

          <h1 className="font-display text-white uppercase leading-[0.88]">
            {headingLines.map((line, i) => (
              <motion.span
                key={line}
                className={`block text-3xl sm:text-5xl md:text-6xl lg:text-7xl${
                  line === "Drift." ? " text-orange-500" : ""
                }`}
                initial="hidden"
                animate="visible"
                custom={0.2 + i * 0.1}
                variants={fadeUp}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="text-white/40 text-sm leading-relaxed max-w-[360px] hidden sm:block"
            initial="hidden"
            animate="visible"
            custom={0.55}
            variants={fadeUp}
          >
            Precision engineering meets raw power. Machines built to dominate
            every corner.
          </motion.p>

          <motion.div
            className="mt-1 md:mt-2"
            initial="hidden"
            animate="visible"
            custom={0.65}
            variants={fadeUp}
          >
            <a
              href="#gallery"
              className="inline-flex items-center justify-center px-5 py-2.5 md:px-6 md:py-3 bg-orange-500 text-black font-bold text-sm tracking-wide rounded-lg hover:bg-orange-400 transition-colors duration-200 w-fit"
            >
              View Gallery →
            </a>
          </motion.div>
        </div>

        {/* Car */}
        <motion.div
          className="h-[24vh] md:h-full w-full"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.25 }}
        >
          <CarModelWrapper />
        </motion.div>
      </div>

      {/* Row 2 — stats bar */}
      <motion.div
        className="border-t border-white/5 px-6 sm:px-12 py-3 sm:py-4 flex flex-wrap gap-6 sm:gap-12"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.85 }}
      >
        <div>
          <p className="text-white font-bold text-lg">900 HP</p>
          <p className="text-white/30 text-xs uppercase tracking-widest mt-0.5">Peak Power</p>
        </div>
        <div>
          <p className="text-white font-bold text-lg">2.8s</p>
          <p className="text-white/30 text-xs uppercase tracking-widest mt-0.5">0 – 60 mph</p>
        </div>
        <div>
          <p className="text-white font-bold text-lg">3</p>
          <p className="text-white/30 text-xs uppercase tracking-widest mt-0.5">Models</p>
        </div>
      </motion.div>
    </section>
  );
}
