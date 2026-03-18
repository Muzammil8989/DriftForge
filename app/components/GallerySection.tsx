"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  src, alt, label, flex, index,
}: {
  src: string; alt: string; label: string; flex: string; index: number;
}) {
  return (
    <div className={`gallery-item relative overflow-hidden rounded-xl ${flex} group cursor-pointer`}>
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
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gallery-col").forEach((col, ci) => {
        gsap.fromTo(
          col.querySelectorAll(".gallery-item"),
          { opacity: 0, y: 28, scale: 0.97 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.65, stagger: 0.12, ease: "power2.out",
            delay: ci * 0.1,
            scrollTrigger: { trigger: sectionRef.current, start: "top top", once: true },
          }
        );
      });

      gsap.fromTo(
        ".gallery-fade",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="gsap-panel relative h-screen overflow-hidden bg-black"
    >
      {/* Ambient glow */}
      <div className="absolute right-1/4 top-0 w-[400px] h-[300px] rounded-full bg-orange-500/4 blur-[100px] pointer-events-none" />

      {/* Header — pt-20 clears the fixed navbar */}
      <div className="pt-20 pb-3 px-8 md:px-12 flex items-center justify-between">
        <div className="gallery-fade flex items-center gap-3">
          <span className="h-px w-8 bg-orange-500" />
          <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">03 — Gallery</p>
        </div>
        <div className="gallery-fade text-right">
          <h2 className="font-display text-2xl md:text-3xl text-white uppercase leading-none">
            Built Different
          </h2>
          <p className="text-white/30 text-[11px] mt-1 tracking-wide">Every angle tells a story</p>
        </div>
      </div>

      {/* Masonry — explicit calc height so every image cell gets a real pixel height */}
      <div className="px-4 sm:px-8 md:px-12 pb-4 md:pb-6 flex gap-2 md:gap-3 h-[calc(100vh-130px)] md:h-[calc(100vh-165px)]">
        {columns.map((col, ci) => (
          <div
            key={ci}
            className={`gallery-col flex-1 h-full flex flex-col gap-2 md:gap-3 ${ci === 2 ? "hidden md:flex" : ""}`}
          >
            {col.map((img, ii) => (
              <ImageCard key={img.src} {...img} index={ci * 2 + ii} />
            ))}
          </div>
        ))}
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  );
}
