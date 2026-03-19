"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePanelVisible } from "./ScrollStackSection";

const stats = [
  { label: "Peak Power", value: 900, unit: "HP",    bar: 100 },
  { label: "Torque",     value: 820, unit: "lb-ft", bar: 91  },
  { label: "Top Speed",  value: 211, unit: "MPH",   bar: 94  },
  { label: "0–60 mph",   value: 2.8, unit: "sec",   bar: 72  },
];

const specs = [
  { label: "Engine",      value: "6.2L Supercharged V8" },
  { label: "Gearbox",     value: "8-Speed Paddle Shift"  },
  { label: "Drivetrain",  value: "Rear-Wheel Drive"      },
  { label: "Brakes",      value: "Carbon Ceramic"        },
  { label: "Curb Weight", value: "1,420 kg"              },
  { label: "Downforce",   value: "320 kg @ 200 mph"      },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const startTime = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      setCount(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, active]);

  return count;
}

function StatBar({
  stat,
  index,
  inView,
}: {
  stat: (typeof stats)[0];
  index: number;
  inView: boolean;
}) {
  const count = useCountUp(stat.value, 1400, inView);
  const isDecimal = !Number.isInteger(stat.value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
    >
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-white/35 text-[10px] uppercase tracking-[0.25em]">
          {stat.label}
        </span>
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-2xl md:text-3xl text-white tabular-nums">
            {isDecimal ? count.toFixed(1) : Math.round(count)}
          </span>
          <span className="text-orange-500 text-xs font-bold tracking-wider">
            {stat.unit}
          </span>
        </div>
      </div>
      <div className="relative h-[2px] bg-white/10 w-full rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
          initial={{ width: "0%" }}
          animate={inView ? { width: `${stat.bar}%` } : {}}
          transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.12 }}
          style={{ boxShadow: "0 0 10px rgba(252,163,17,0.5)" }}
        />
      </div>
    </motion.div>
  );
}

export default function PerformanceSection() {
  const inView = usePanelVisible();

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, ease: "easeOut" as const, delay },
  });

  return (
    <section
      id="performance"
      className="relative h-screen flex flex-col justify-center overflow-hidden bg-black"
    >
      <div className="absolute left-0 top-1/3 w-[500px] h-[500px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-[300px] h-[300px] rounded-full bg-red-600/5 blur-[80px] pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12 pt-20 md:pt-0 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20 items-start md:items-center">

        {/* Left */}
        <div className="flex flex-col gap-3 md:gap-6">
          <motion.div className="flex items-center gap-3" {...fade(0)}>
            <span className="h-px w-8 bg-orange-500" />
            <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">02 — Performance</p>
          </motion.div>

          <motion.h2
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.9]"
            {...fade(0.07)}
          >
            Raw<br />Power
          </motion.h2>

          <motion.p
            className="hidden sm:block text-white/40 leading-relaxed max-w-sm text-sm"
            {...fade(0.14)}
          >
            Every component engineered for one purpose — absolute dominance.
            Zero compromise, maximum velocity.
          </motion.p>

          <motion.div
            className="hidden md:grid grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-white/5"
            {...fade(0.21)}
          >
            {specs.map((s) => (
              <div key={s.label}>
                <p className="text-white/25 text-[10px] uppercase tracking-[0.2em] mb-0.5">
                  {s.label}
                </p>
                <p className="text-white/75 text-xs font-medium">{s.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — stat bars */}
        <div className="flex flex-col gap-4 md:gap-7">
          {stats.map((stat, i) => (
            <StatBar key={stat.label} stat={stat} index={i} inView={inView} />
          ))}

          <motion.div className="hidden sm:block pt-1" {...fade(0.32)}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-orange-500 transition-colors duration-200 group"
            >
              <span>Configure your build</span>
              <span className="text-orange-500 group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  );
}
