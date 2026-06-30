"use client";

import { useState, useEffect } from "react";

const stats = [
  { number: "8+", label: "Years Curating Stays" },
  { number: "120+", label: "Cabins Worldwide" },
  { number: "180+", label: "Journeys Made Better" },
];

const navLinks = [
  { label: "Explore Stays", href: "#" },
  { label: "How It Works", href: "#" },
  { label: "Experiences", href: "#" },
  { label: "Journal", href: "#" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAV */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-forest-950/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto flex items-center justify-between px-6 sm:px-10 h-[68px]">
          <a href="#" className="font-serif text-xl tracking-tight text-white">
            sylva
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
            <a
              href="#"
              className="text-sm tracking-wide text-stone-300/70 hover:text-white transition-colors duration-300 ml-4"
            >
              Login
            </a>
          </div>
          <button
            type="button"
            className="md:hidden text-stone-300 hover:text-white transition-colors"
            aria-label="Open menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative min-h-[100dvh] flex flex-col">
        {/* Background image */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2000)",
            }}
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 sm:px-10 text-center">
          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-glow-300/80 mb-5">
            curated forest stays
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight leading-[1.05] max-w-[900px] text-white">
            Thoughtfully designed escapes.
            <br />
            <span className="text-stone-200">Where the forest meets you.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-stone-300/80 max-w-[540px] leading-relaxed font-sans font-light">
            Handpicked cabins and hideaways in the world&apos;s most beautiful forests.
            Each stay is a quiet argument for slowing down.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <a href="#" className="btn-primary">
              Explore stays
            </a>
            <a href="#" className="btn-ghost">
              Learn more
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 w-full border-t border-stone-400/10 bg-forest-950/60 backdrop-blur-sm">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-6 sm:py-8">
            <div className="flex items-center justify-between gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SECTION */}
      <section className="bg-forest-950 px-6 sm:px-10 py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[600px]">
            <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-stone-500 mb-4 block">
              how it works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-none text-white">
              Choose your forest.
              <br />
              <span className="text-stone-400">We handle the rest.</span>
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((step, i) => (
              <div key={step.title}>
                <span className="font-serif text-6xl text-glow-500/20 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-xl text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-stone-400 leading-relaxed font-sans font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="bg-forest-900 px-6 sm:px-10 py-24 sm:py-32">
        <div className="max-w-[700px] mx-auto text-center">
          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-snug text-stone-200 tracking-tight">
            &ldquo;The most beautiful nights are the ones where you can&apos;t
            tell where the forest ends and the sky begins.&rdquo;
          </blockquote>
          <div className="mt-6 text-sm text-stone-500 font-sans">
            <span className="text-stone-400">— Mara Chen</span>
            <span className="mx-2 text-stone-600">·</span>
            <span>Sylva guest since 2021</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-forest-950 border-t border-stone-400/10 px-6 sm:px-10 py-12">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#" className="font-serif text-lg tracking-tight text-stone-400">
            sylva
          </a>
          <p className="text-xs text-stone-600 font-sans">
            &copy; 2026 Sylva. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

const steps = [
  {
    title: "Pick your landscape",
    description:
      "Mountain, coast, or canopy. Every hideaway is handpicked for its setting and silence.",
  },
  {
    title: "Arrive and settle",
    description:
      "No check-in desks. No key drop. Just a door that opens to the view you booked it for.",
  },
  {
    title: "Stay as long as you need",
    description:
      "Three days or three weeks. The forest doesn&apos;t keep time, and neither will you.",
  },
];
