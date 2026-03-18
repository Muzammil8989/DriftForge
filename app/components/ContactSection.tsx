"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
    label: "Location",
    value: "Detroit, Michigan, USA",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
      </svg>
    ),
    label: "Phone",
    value: "+1 (313) 555-0199",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "builds@driftforge.com",
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", model: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-fade",
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0,
          duration: 0.65, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="gsap-panel relative h-screen flex flex-col overflow-hidden bg-black"
    >
      {/* Glows */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[400px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] rounded-full bg-orange-500/4 blur-[80px] pointer-events-none" />

      <div className="flex-1 min-h-0 mx-auto w-full max-w-7xl px-8 md:px-12 pt-20 pb-8 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* ── Left ── */}
        <div className="flex flex-col gap-5">
          <div className="contact-fade flex items-center gap-3">
            <span className="h-px w-8 bg-orange-500" />
            <p className="text-orange-500 text-xs tracking-[0.35em] uppercase">04 — Contact</p>
          </div>

          <h2 className="contact-fade font-display text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.9]">
            Let&apos;s<br />Talk
          </h2>

          <p className="contact-fade text-white/40 text-sm leading-relaxed max-w-sm">
            Ready to configure your dream build? Our team of engineers is standing by. Fill out the form and we&apos;ll reach out within 24 hours.
          </p>

          {/* Contact info */}
          <div className="contact-fade flex flex-col gap-4 mt-1">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-orange-500 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-white/25 text-[10px] uppercase tracking-[0.2em] mb-0.5">{item.label}</p>
                  <p className="text-white/70 text-sm">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Divider + tagline */}
          <div className="contact-fade flex items-center gap-4 pt-2 border-t border-white/5 mt-1">
            <span className="text-white/15 text-xs uppercase tracking-widest">Response within 24h</span>
            <span className="h-px flex-1 bg-white/5" />
            <span className="text-orange-500/60 text-xs uppercase tracking-widest">Est. 1969</span>
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="contact-fade">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 py-16 text-center">
              <div className="w-14 h-14 rounded-full border border-orange-500/40 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6 text-orange-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="font-display text-2xl text-white uppercase">Message Sent</h3>
              <p className="text-white/40 text-sm max-w-xs">We&apos;ll be in touch within 24 hours to discuss your build.</p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", model: "", message: "" }); }}
                className="mt-2 text-xs text-orange-500 hover:text-orange-400 transition-colors uppercase tracking-widest"
              >
                Send another →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">

              {/* Name + Email row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Full Name</label>
                  <input
                    name="name" value={form.name} onChange={handleChange} required
                    placeholder="John Doe"
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/60 focus:bg-white/6 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Email</label>
                  <input
                    name="email" type="email" value={form.email} onChange={handleChange} required
                    placeholder="john@example.com"
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/60 focus:bg-white/6 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Phone + Model row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Phone <span className="normal-case text-white/15">(optional)</span></label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/60 focus:bg-white/6 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Interested Model</label>
                  <select
                    name="model" value={form.model} onChange={handleChange}
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500/60 focus:bg-white/6 transition-all duration-200 appearance-none"
                    style={{ colorScheme: "dark" }}
                  >
                    <option value="" className="bg-black">Select a model</option>
                    <option value="charger" className="bg-black">Dodge Charger R/T — 1970</option>
                    <option value="mustang" className="bg-black">Ford Mustang Shelby — 1969</option>
                    <option value="camaro" className="bg-black">Chevrolet Camaro SS — 1969</option>
                    <option value="custom" className="bg-black">Custom Build</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange} required
                  rows={4}
                  placeholder="Tell us about your dream build…"
                  className="w-full bg-white/4 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/60 focus:bg-white/6 transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 bg-orange-500 hover:bg-orange-400 active:scale-[0.98] text-black font-bold text-sm tracking-widest uppercase rounded-lg transition-all duration-200 mt-1"
              >
                Send Message →
              </button>

              <p className="text-center text-white/15 text-[10px] uppercase tracking-widest">
                No spam. We only reach out about your build.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  );
}
