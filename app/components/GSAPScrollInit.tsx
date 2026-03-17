"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GSAPScrollInit() {
  useEffect(() => {
    const panels = gsap.utils.toArray<HTMLElement>(".gsap-panel");
    if (panels.length === 0) return;

    // Sticky positioning — each panel sticks to the top when reached,
    // later panels get higher z-index so they slide over earlier ones
    gsap.set(panels, {
      position: "sticky",
      top: 0,
      zIndex: (i: number) => i + 1,
    });

    // Each panel (except first) slides up from below as you scroll into it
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

    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.set(panels, { clearProps: "all" });
    };
  }, []);

  return null;
}
