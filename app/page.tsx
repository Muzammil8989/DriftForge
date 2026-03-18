import CarModelWrapper from "./components/CarModelWrapper";
import LineupSection from "./components/LineupSection";
import PerformanceSection from "./components/PerformanceSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import GSAPScrollInit from "./components/GSAPScrollInit";

export default function Home() {
  return (
    <main>
      <GSAPScrollInit />

      {/* Hero */}
      <section id="hero" className="gsap-panel relative h-screen flex flex-col justify-center overflow-hidden bg-black">
        {/* bg glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/6 blur-[120px] pointer-events-none" />

        {/* Mobile: flex col-reverse so car appears on top, text below.
            Desktop: 2-column grid, text left / car right. */}
        <div className="mx-auto max-w-7xl w-full px-6 md:px-12 pt-20 pb-16 md:pb-20
                        flex flex-col-reverse gap-4
                        md:grid md:grid-cols-2 md:gap-0 md:items-center md:h-full">

          {/* Text — bottom on mobile, left on desktop */}
          <div className="flex flex-col gap-3 md:gap-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-orange-500" />
              <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">Performance Redefined</p>
            </div>

            <h1 className="font-display text-white uppercase leading-[0.88]">
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">Built</span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">for the</span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-orange-500">Drift.</span>
            </h1>

            <p className="text-white/40 text-sm leading-relaxed max-w-[360px] hidden sm:block">
              Precision engineering meets raw power. Machines built to dominate every corner.
            </p>

            <div className="mt-1 md:mt-2">
              <a href="#lineup" className="inline-flex items-center justify-center px-5 py-2.5 md:px-6 md:py-3 bg-orange-500 text-black font-bold text-sm tracking-wide rounded-lg hover:bg-orange-400 transition-colors duration-200 w-fit">
                View Gallery →
              </a>
            </div>
          </div>

          {/* Car — top on mobile, right on desktop */}
          <div className="h-[38vh] md:h-full w-full">
            <CarModelWrapper />
          </div>
        </div>

        {/* bottom stats bar */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 px-6 sm:px-12 py-3 sm:py-4 flex flex-wrap gap-6 sm:gap-12">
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
        </div>
      </section>

      {/* Lineup */}
      <LineupSection />

      {/* Performance */}
      <PerformanceSection />

      {/* Gallery */}
      <GallerySection />

      {/* Contact */}
      <ContactSection />
    </main>
  );
}
