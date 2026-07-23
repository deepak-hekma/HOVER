"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import HekmaLogo from "./hekma-logo";

export default function GlassHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: -999, y: -999 });
  const smoothPointerRef = useRef({ x: -999, y: -999 });
  const radiusRef = useRef({ current: 0, target: 0 });
  const frameIdRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updateFrame = () => {
      const container = containerRef.current;
      if (!container) {
        frameIdRef.current = requestAnimationFrame(updateFrame);
        return;
      }

      // Detect prefers-reduced-motion
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lerpFactorPos = prefersReduced ? 1 : 0.14;
      const lerpFactorRad = prefersReduced ? 1 : 0.12;

      // Interpolate position
      const rawX = pointerRef.current.x;
      const rawY = pointerRef.current.y;

      if (smoothPointerRef.current.x === -999) {
        smoothPointerRef.current.x = rawX;
      } else {
        smoothPointerRef.current.x += (rawX - smoothPointerRef.current.x) * lerpFactorPos;
      }

      if (smoothPointerRef.current.y === -999) {
        smoothPointerRef.current.y = rawY;
      } else {
        smoothPointerRef.current.y += (rawY - smoothPointerRef.current.y) * lerpFactorPos;
      }

      // Interpolate radius
      const isMobile = window.innerWidth < 768;
      const maxRadius = isMobile ? 150 : 235;
      radiusRef.current.target = isHoveredRef.current ? maxRadius : 0;

      radiusRef.current.current += (radiusRef.current.target - radiusRef.current.current) * lerpFactorRad;

      // Update CSS variables
      container.style.setProperty("--reveal-x", `${smoothPointerRef.current.x}px`);
      container.style.setProperty("--reveal-y", `${smoothPointerRef.current.y}px`);
      container.style.setProperty("--reveal-radius", `${radiusRef.current.current}px`);

      frameIdRef.current = requestAnimationFrame(updateFrame);
    };

    frameIdRef.current = requestAnimationFrame(updateFrame);

    return () => {
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    isHoveredRef.current = true;
    pointerRef.current = { x, y };
    smoothPointerRef.current = { x, y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    pointerRef.current = { x, y };
  };

  const handlePointerLeave = () => {
    isHoveredRef.current = false;
  };

  return (
    <main
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full min-h-screen overflow-hidden select-none bg-hekma-bg flex flex-col justify-between touch-none ${
        mounted ? "opacity-100" : "opacity-0"
      } transition-opacity duration-500`}
      style={{
        // Define fallback variables
        ["--reveal-x" as any]: "-999px",
        ["--reveal-y" as any]: "-999px",
        ["--reveal-radius" as any]: "0px",
      }}
    >
      {/* 1. Base Portrait Layer */}
      <div className="absolute inset-0 z-10 select-none pointer-events-none aria-hidden" aria-hidden="true">
        <div
          className="hidden md:block absolute inset-0 bg-cover bg-[position:right_center] animate-fade-scale"
          style={{
            backgroundImage: `url('/images/Base_image_desktop.png')`,
          }}
        />
        <div
          className="block md:hidden absolute inset-0 bg-center bg-no-repeat bg-cover animate-fade-scale"
          style={{
            backgroundImage: `url('/images/Base_image_mobile.png')`,
          }}
        />
      </div>

      {/* 2. Reveal Portrait Layer (masked) */}
      <div className="absolute inset-0 z-20 select-none pointer-events-none reveal-mask aria-hidden" aria-hidden="true">
        <div
          className="hidden md:block absolute inset-0 bg-cover bg-[position:right_center]"
          style={{
            backgroundImage: `url('/images/Reveal_image_desktop.png')`,
          }}
        />
        <div
          className="block md:hidden absolute inset-0 bg-center bg-no-repeat bg-cover"
          style={{
            backgroundImage: `url('/images/Reveal_image_mobile.png')`,
          }}
        />
      </div>

      {/* 2.5. Smooth Left Gradient Fade Overlay */}
      <div
        className="absolute inset-0 z-25 pointer-events-none select-none bg-gradient-to-r from-hekma-bg via-hekma-bg/80 to-transparent w-full md:w-[55%]"
        aria-hidden="true"
      />

      {/* 3. Technical Grid Overlay */}
      <div className="absolute inset-0 z-30 select-none pointer-events-none aria-hidden" aria-hidden="true">
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 tech-grid opacity-75" />
      </div>

      {/* 5. Navigation Bar */}
      <header className="relative z-50 w-full animate-fade-down">
        <nav className="w-full px-6 sm:px-10 lg:px-16 py-4 sm:py-6 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center select-none" tabIndex={0} aria-label="HEKMA Home">
            <HekmaLogo className="text-hekma-navy hover:text-hekma-pink transition-colors h-11 md:h-13 w-auto cursor-pointer" />
          </div>

          {/* Navigation Links - Desktop Only */}
          <ul className="hidden md:flex items-center gap-1.5 bg-white/70 backdrop-blur-md px-6 py-2 rounded-full border border-white/40 shadow-sm">
            <li>
              <a
                href="#home"
                className="relative px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors text-hekma-pink"
              >
                Home
                <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full gradient-bg-r" />
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors text-hekma-navy/80 hover:text-hekma-pink flex items-center gap-0.5"
              >
                About
                <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </li>
            <li>
              <Link
                href="/conditions"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors text-hekma-navy/80 hover:text-hekma-pink flex items-center gap-0.5"
              >
                Conditions
                <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </li>
            <li>
              <a
                href="#pags"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors text-hekma-navy/80 hover:text-hekma-pink"
              >
                PAGs
              </a>
            </li>
            <li>
              <a
                href="#blog"
                className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors text-hekma-navy/80 hover:text-hekma-pink"
              >
                Blog
              </a>
            </li>
          </ul>

          {/* CTA Link Button */}
          <a
            href="https://www.hekma.ai/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white gradient-bg-r shadow-md hover:opacity-90 hover:shadow-lg transition-all focus:ring-2 focus:ring-hekma-purple/50 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            Sponsors &amp; Hospitals
          </a>
        </nav>
      </header>

      {/* 4. Headline and Copy */}
      <section className="relative z-40 w-full px-6 sm:px-10 lg:px-16 flex-1 flex flex-col justify-center py-12 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-center w-full">
          
          {/* Left panel text/copy */}
          <div className="md:col-span-8 flex flex-col items-start text-left max-w-2xl">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-hekma-purple/10 px-4 py-1.5 rounded-full border border-hekma-purple/20 text-hekma-purple text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-up [animation-delay:150ms]">
              <span className="w-1.5 h-1.5 rounded-full bg-hekma-pink animate-pulse" />
              Built for patients. Owned by patients.
            </div>

            {/* Giant Stacked Title */}
            <h1 className="text-hekma-navy uppercase tracking-tight leading-[0.93] font-bold font-sans animate-fade-up [animation-delay:300ms] text-[clamp(1.8rem,3.8vw,4rem)]">
              Your health
              <br />
              journey,
              <br />
              <span className="gradient-text tracking-normal normal-case font-serif italic block pt-1">
                no longer a mystery.
              </span>
            </h1>

            {/* Subtext Description */}
            <p className="mt-6 text-hekma-navy/70 text-sm sm:text-base leading-relaxed font-sans max-w-lg animate-fade-up [animation-delay:450ms]">
              HEKMA brings clarity, connection, and calm to living with serious illness, from your medication schedule to what's actually happening inside the clinical study you enrolled in.
            </p>

            {/* Primary Action Button */}
            <div className="mt-8 animate-fade-up [animation-delay:600ms]">
              <a
                href="https://www.hekma.ai/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold bg-white text-hekma-navy border border-hekma-navy/20 hover:border-hekma-pink hover:text-hekma-pink transition-all shadow-sm hover:shadow-md focus:ring-2 focus:ring-hekma-pink/50 focus:outline-none min-h-[44px] min-w-[44px]"
              >
                I represent a patient group
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right panel manifesto */}
          <div className="hidden md:flex md:col-span-4 justify-end text-right select-none pointer-events-none">
            <div className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-hekma-navy/40 leading-loose uppercase animate-fade-up [animation-delay:750ms]">
              CLINICAL
              <br />
              INTELLIGENCE
              <br />
              IN PUBLIC
              <br />
              <span className="text-hekma-pink/55">VERSION 2.5</span>
            </div>
          </div>

        </div>
      </section>

      {/* Compliance / Certification Badges Footer */}
      <footer className="relative z-40 w-full px-6 sm:px-10 lg:px-16 pb-8 pt-4 animate-fade-up [animation-delay:900ms]">
        <div className="border-t border-hekma-navy/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <span className="text-[10px] font-mono tracking-wider text-hekma-navy/40 uppercase">
              COMPLIANT &amp; CERTIFIED:
            </span>
            <span className="px-2.5 py-1 rounded-full border border-hekma-navy/15 text-[10px] font-semibold text-hekma-navy/60 bg-white/40">
              ✓ HIPAA certified
            </span>
            <span className="px-2.5 py-1 rounded-full border border-hekma-navy/15 text-[10px] font-semibold text-hekma-navy/60 bg-white/40">
              ✓ GDPR compliant
            </span>
            <span className="px-2.5 py-1 rounded-full border border-hekma-navy/15 text-[10px] font-semibold text-hekma-navy/60 bg-white/40">
              ✓ 21 CFR Part 11
            </span>
            <span className="px-2.5 py-1 rounded-full border border-hekma-navy/15 text-[10px] font-semibold text-hekma-navy/60 bg-white/40">
              ✓ SOC 2 Type II
            </span>
            <span className="px-2.5 py-1 rounded-full border border-hekma-navy/15 text-[10px] font-semibold text-hekma-navy/60 bg-white/40">
              ✓ HL7 FHIR R4
            </span>
          </div>
          <div className="text-[10px] font-sans text-hekma-navy/40 text-center md:text-right">
            © 2026 HEKMA AI. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
