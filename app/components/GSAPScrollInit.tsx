"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GSAPScrollInit() {
  useEffect(() => {
    const panels = gsap.utils.toArray<HTMLElement>(".gsap-panel");
    if (panels.length === 0) return;

    // Sticky stack — each panel covers the one before it
    gsap.set(panels, {
      position: "sticky",
      top: 0,
      zIndex: (i: number) => i + 1,
    });

    // Slide each panel up from below as it enters the viewport
    panels.forEach((panel, i) => {
      if (i === 0) return;
      gsap.from(panel, {
        yPercent: 100,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
    });

    // Small delay so sticky heights are settled before refresh
    const id = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      clearTimeout(id);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.set(panels, { clearProps: "all" });
    };
  }, []);

  return null;
}
