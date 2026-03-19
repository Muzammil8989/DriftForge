"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { usePanelVisible } from "./ScrollStackSection";

const columns = [
  [
    { src: "https://images.unsplash.com/photo-1609386464913-4cbfa39de540?w=900&auto=format&fit=crop&q=80", alt: "Muscle car front",   label: "Charger R/T",  flex: "flex-[3]" },
    { src: "https://images.unsplash.com/photo-1626190288283-5c66aa3ed9ea?w=900&auto=format&fit=crop&q=80", alt: "Muscle car detail",  label: "Detail Shot",  flex: "flex-[2]" },
  ],
  [
    { src: "https://images.unsplash.com/photo-1606942790567-5783bab8d944?w=900&auto=format&fit=crop&q=80", alt: "Classic muscle car", label: "Side Profile", flex: "flex-[2]" },
    { src: "https://images.unsplash.com/photo-1629649075111-a5a850107bad?w=900&auto=format&fit=crop&q=80", alt: "Muscle car engine",  label: "Raw Power",    flex: "flex-[3]" },
  ],
  [
    { src: "https://images.unsplash.com/photo-1584345604486-0b57b3b99fe9?w=900&auto=format&fit=crop&q=80", alt: "Muscle car profile", label: "Rear Quarter", flex: "flex-[2]" },
    { src: "https://images.unsplash.com/photo-1536096764090-1d6893b6ab0e?w=900&auto=format&fit=crop&q=80", alt: "Muscle car night",   label: "Dusk Run",     flex: "flex-[2]" },
  ],
];

function ImageCard({
  src,
  alt,
  label,
  flex,
  colIndex,
  rowIndex,
  inView,
}: {
  src: string;
  alt: string;
  label: string;
  flex: string;
  colIndex: number;
  rowIndex: number;
  inView: boolean;
}) {
  const delay = colIndex * 0.1 + rowIndex * 0.12;

  return (
    <motion.div
      className={`relative overflow-hidden rounded-xl ${flex} group cursor-pointer`}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, ease: "easeOut" as const, delay }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-transparent group-hover:ring-orange-500/50 transition-all duration-300" />
      <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
        <p className="text-white text-[10px] font-semibold uppercase tracking-[0.2em]">{label}</p>
      </div>
      <span className="absolute top-2.5 right-3 text-[10px] text-white/20 font-mono tabular-nums">
        {String(colIndex * 2 + rowIndex + 1).padStart(2, "0")}
      </span>
    </motion.div>
  );
}

export default function GallerySection() {
  const inView = usePanelVisible();

  return (
    <section
      id="gallery"
      className="relative h-screen overflow-hidden bg-black"
    >
      {/* Ambient glow */}
      <div className="absolute right-1/4 top-0 w-[400px] h-[300px] rounded-full bg-orange-500/4 blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="pt-20 pb-3 px-8 md:px-12 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0 }}
        >
          <span className="h-px w-8 bg-orange-500" />
          <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">03 — Gallery</p>
        </motion.div>

        <motion.div
          className="text-right"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.08 }}
        >
          <h2 className="font-display text-2xl md:text-3xl text-white uppercase leading-none">
            Built Different
          </h2>
          <p className="text-white/30 text-[11px] mt-1 tracking-wide">Every angle tells a story</p>
        </motion.div>
      </div>

      {/* Masonry grid */}
      <div className="px-4 sm:px-8 md:px-12 pb-4 md:pb-6 flex gap-2 md:gap-3 h-[calc(100vh-130px)] md:h-[calc(100vh-165px)]">
        {columns.map((col, ci) => (
          <div
            key={ci}
            className={`flex-1 h-full flex flex-col gap-2 md:gap-3 ${ci === 2 ? "hidden md:flex" : ""}`}
          >
            {col.map((img, ii) => (
              <ImageCard
                key={img.src}
                {...img}
                colIndex={ci}
                rowIndex={ii}
                inView={inView}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  );
}
