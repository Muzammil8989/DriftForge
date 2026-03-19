"use client";

import { createContext, useContext, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const PanelContext = createContext(false);

export const usePanelVisible = () => useContext(PanelContext);

export default function ScrollStackSection({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(index === 0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v >= 0.85) setIsVisible(true);
  });

  const y = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <div
      ref={ref}
      style={{ position: "sticky", top: 0, zIndex: index + 1 }}
    >
      <PanelContext.Provider value={isVisible}>
        {index === 0 ? (
          <>{children}</>
        ) : (
          <motion.div style={{ y }}>{children}</motion.div>
        )}
      </PanelContext.Provider>
    </div>
  );
}
