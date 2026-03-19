"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home",        href: "#hero",        index: 0 },
  { label: "Lineup",      href: "#lineup",      index: 1 },
  { label: "Performance", href: "#performance", index: 2 },
  { label: "Gallery",     href: "#gallery",     index: 3 },
  { label: "Contact",     href: "#contact",     index: 4 },
];

function scrollToSection(index: number) {
  window.scrollTo({ top: index * window.innerHeight, behavior: "smooth" });
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="mx-auto max-w-6xl flex items-center justify-between rounded-2xl px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">

        {/* Logo */}
        <button
          onClick={() => scrollToSection(0)}
          className="font-display text-xl tracking-widest text-orange-500 uppercase cursor-pointer"
        >
          DriftForge
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => scrollToSection(link.index)}
                className="text-sm tracking-wide text-alabaster-grey-500 hover:text-orange-500 transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-alabaster-grey-500 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-alabaster-grey-500 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-alabaster-grey-500 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="mt-2 mx-auto max-w-6xl rounded-2xl px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)] md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => {
                    scrollToSection(link.index);
                    setMenuOpen(false);
                  }}
                  className="text-sm tracking-wide text-alabaster-grey-500 hover:text-orange-500 transition-colors duration-200 w-full text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
