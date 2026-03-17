import CarModelWrapper from "./components/CarModelWrapper";
import LineupSection from "./components/LineupSection";
import GSAPScrollInit from "./components/GSAPScrollInit";

export default function Home() {
  return (
    <main>
      <GSAPScrollInit />

      {/* Hero */}
      <section id="hero" className="gsap-panel relative h-screen flex flex-col justify-center overflow-hidden bg-black/70">
        {/* bg glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/6 blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl w-full px-8 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-0 items-center h-full pt-20 pb-20">

          {/* Text */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-orange-500" />
              <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">Performance Redefined</p>
            </div>

            <h1 className="font-display text-white uppercase leading-[0.88]">
              <span className="block text-5xl md:text-6xl lg:text-7xl">Built</span>
              <span className="block text-5xl md:text-6xl lg:text-7xl">for the</span>
              <span className="block text-5xl md:text-6xl lg:text-7xl text-orange-500">Drift.</span>
            </h1>

            <p className="text-white/40 leading-relaxed max-w-[360px]">
              Precision engineering meets raw power. Machines built to dominate every corner.
            </p>

            <div className="flex flex-col gap-3 mt-2">
              <a href="#lineup" className="inline-flex items-center justify-center px-6 py-3 bg-orange-500 text-black font-bold text-sm tracking-wide rounded-lg hover:bg-orange-400 transition-colors duration-200 w-fit">
                View Gallery →
              </a>
              
            </div>
          </div>

          {/* Car */}
          <div className="h-full min-h-[320px] w-full">
            <CarModelWrapper />
          </div>
        </div>

        {/* bottom stats bar */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 px-12 py-4 flex gap-12">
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
      <section id="performance" className="gsap-panel relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="text-center px-6">
          <p className="text-orange-500 text-xs tracking-[0.4em] uppercase mb-4">02 — Performance</p>
          <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-none mb-6">Raw Power</h2>
          <p className="text-white/50 text-xl">0 to 60 in under 3 seconds.</p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="gsap-panel relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="text-center px-6">
          <p className="text-orange-500 text-xs tracking-[0.4em] uppercase mb-4">03 — Gallery</p>
          <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-none mb-6">Built Different</h2>
          <p className="text-white/50 text-xl">Every angle tells a story.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="gsap-panel relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="text-center px-6">
          <p className="text-orange-500 text-xs tracking-[0.4em] uppercase mb-4">04 — Contact</p>
          <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-none mb-6">Let&apos;s Talk</h2>
          <p className="text-white/50 text-xl">Your dream build starts here.</p>
        </div>
      </section>
    </main>
  );
}
