"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

export default function PerformanceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate bar fills
      gsap.utils.toArray<HTMLElement>(".perf-bar").forEach((bar, i) => {
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${stats[i]?.bar ?? 0}%`,
            duration: 1.2,
            ease: "power2.out",
            delay: i * 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );
      });

      // Animate numbers counting up
      gsap.utils.toArray<HTMLElement>(".perf-num").forEach((el, i) => {
        const stat = stats[i];
        if (!stat) return;
        const isDecimal = !Number.isInteger(stat.value);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 1.4,
          ease: "power2.out",
          delay: i * 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = isDecimal
              ? obj.val.toFixed(1)
              : Math.round(obj.val).toString();
          },
        });
      });

      // Staggered fade-in for all marked elements
      gsap.fromTo(
        ".perf-fade",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="gsap-panel relative h-screen flex flex-col justify-center overflow-hidden bg-black"
    >
      {/* Ambient glows */}
      <div className="absolute left-0 top-1/3 w-[500px] h-[500px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-[300px] h-[300px] rounded-full bg-red-600/5 blur-[80px] pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-8 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* Left — heading + spec table */}
        <div className="flex flex-col gap-6">
          <div className="perf-fade flex items-center gap-3">
            <span className="h-px w-8 bg-orange-500" />
            <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">02 — Performance</p>
          </div>

          <h2 className="perf-fade font-display text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.9]">
            Raw<br />Power
          </h2>

          <p className="perf-fade text-white/40 leading-relaxed max-w-sm text-sm">
            Every component engineered for one purpose — absolute dominance.
            Zero compromise, maximum velocity.
          </p>

          {/* Spec grid */}
          <div className="perf-fade grid grid-cols-2 gap-x-8 gap-y-4 pt-5 border-t border-white/5">
            {specs.map((s) => (
              <div key={s.label}>
                <p className="text-white/25 text-[10px] uppercase tracking-[0.2em] mb-0.5">{s.label}</p>
                <p className="text-white/75 text-xs font-medium">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — animated stat bars */}
        <div className="flex flex-col gap-7">
          {stats.map((stat) => (
            <div key={stat.label} className="perf-fade">
              {/* Label + value row */}
              <div className="flex items-baseline justify-between mb-2.5">
                <span className="text-white/35 text-[10px] uppercase tracking-[0.25em]">{stat.label}</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="perf-num font-display text-3xl text-white tabular-nums">0</span>
                  <span className="text-orange-500 text-xs font-bold tracking-wider">{stat.unit}</span>
                </div>
              </div>

              {/* Bar track */}
              <div className="relative h-[2px] bg-white/10 w-full rounded-full overflow-hidden">
                <div
                  className="perf-bar absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
                  style={{ width: "0%", boxShadow: "0 0 10px rgba(252,163,17,0.5)" }}
                />
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="perf-fade pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-orange-500 transition-colors duration-200 group"
            >
              <span>Configure your build</span>
              <span className="text-orange-500 group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  );
}
