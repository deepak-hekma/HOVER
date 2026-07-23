"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import HekmaLogo from "./hekma-logo";
import CategoryDetailView from "./category-detail-view";
import ConditionDetailView from "./condition-detail-view";
import { CATEGORIES, CONDITIONS_DETAIL, CategoryData, ConditionDetail } from "@/data/conditions-data";

export default function ConditionsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: -999, y: -999 });
  const smoothPointerRef = useRef({ x: -999, y: -999 });
  const radiusRef = useRef({ current: 0, target: 0 });
  const frameIdRef = useRef<number | null>(null);

  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<"All" | "US" | "UAE">("All");

  // Navigation Drill-Down State
  const [viewCategory, setViewCategory] = useState<CategoryData | null>(null);
  const [viewCondition, setViewCondition] = useState<ConditionDetail | null>(null);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Sync state from URL parameters if available
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("cat");
      const condParam = params.get("cond");

      if (condParam && CONDITIONS_DETAIL[condParam]) {
        setViewCondition(CONDITIONS_DETAIL[condParam]);
      } else if (catParam) {
        const foundCat = CATEGORIES.find((c) => c.id === catParam);
        if (foundCat) setViewCategory(foundCat);
      }
    }
  }, []);

  // Global Page-Wide Pointer Tracking & Lerp Spotlight on Card/Hotspot Hover
  useEffect(() => {
    const updateFrame = () => {
      const pageEl = pageRef.current;
      if (!pageEl) {
        frameIdRef.current = requestAnimationFrame(updateFrame);
        return;
      }

      const rect = pageEl.getBoundingClientRect();
      const viewportWidth = typeof window !== "undefined" ? window.innerWidth : (rect.width || 1440);
      const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;

      let targetX = pointerRef.current.x;
      let targetY = pointerRef.current.y;
      let targetRadius = 0;

      if (activeCategoryId) {
        const catObj = CATEGORIES.find((c) => c.id === activeCategoryId);
        if (catObj) {
          targetX = viewportWidth * 0.5 + (catObj.hotspot.x / 100) * (viewportWidth * 0.5);
          targetY = (catObj.hotspot.y / 100) * viewportHeight;
          targetRadius = 240; // Spotlight radius exposing target skeleton organ
        }
      } else if (pointerRef.current.x > viewportWidth * 0.5) {
        // If mouse is on right side of viewport directly over the figure
        targetRadius = 220;
      } else {
        targetRadius = 0; // Hide reveal spotlight when no card/hotspot is hovered
      }

      radiusRef.current.target = targetRadius;

      if (smoothPointerRef.current.x === -999) {
        smoothPointerRef.current.x = targetX;
        smoothPointerRef.current.y = targetY;
      } else {
        smoothPointerRef.current.x += (targetX - smoothPointerRef.current.x) * 0.14;
        smoothPointerRef.current.y += (targetY - smoothPointerRef.current.y) * 0.14;
      }

      radiusRef.current.current += (radiusRef.current.target - radiusRef.current.current) * 0.12;

      pageEl.style.setProperty("--reveal-x", `${smoothPointerRef.current.x}px`);
      pageEl.style.setProperty("--reveal-y", `${smoothPointerRef.current.y}px`);
      pageEl.style.setProperty("--reveal-radius", `${radiusRef.current.current}px`);

      frameIdRef.current = requestAnimationFrame(updateFrame);
    };

    frameIdRef.current = requestAnimationFrame(updateFrame);

    return () => {
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
    };
  }, [activeCategoryId]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleOpenCategory = (category: CategoryData) => {
    setViewCategory(category);
    setViewCondition(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCondition = (conditionId: string) => {
    if (CONDITIONS_DETAIL[conditionId]) {
      setViewCondition(CONDITIONS_DETAIL[conditionId]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBackToMain = () => {
    setViewCategory(null);
    setViewCondition(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToCategory = () => {
    setViewCondition(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredCategories = CATEGORIES.filter((cat) => {
    if (selectedRegion === "All") return true;
    return cat.regions.includes(selectedRegion);
  });

  const totalConditionsCount = filteredCategories.reduce((acc, c) => acc + c.count, 0);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId);

  return (
    <div
      ref={pageRef}
      onPointerMove={handlePointerMove}
      className="min-h-screen bg-[#0A1628] text-hekma-navy flex flex-col font-sans relative overflow-x-hidden"
      style={{
        ["--reveal-x" as any]: "-999px",
        ["--reveal-y" as any]: "-999px",
        ["--reveal-radius" as any]: "0px",
      }}
    >
      {/* ------------------------------------------------------------- */}
      {/* GLOBAL FIXED INSET-0 BACKGROUND: Base & Targeted Skeleton Reveal */}
      {/* ------------------------------------------------------------- */}

      {/* Layer 1: Base Suit Layer (Fixed Right Viewport with Synchronized Zoom) */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-full lg:w-1/2 h-screen bg-center bg-no-repeat bg-[length:auto_92vh] opacity-95 animate-fade-scale transition-transform duration-500 ease-out"
          style={{
            backgroundImage: `url('/images/Full_body_base.png')`,
            transform: activeCategory ? "scale(1.10)" : "scale(1.0)",
            transformOrigin: activeCategory
              ? `${activeCategory.hotspot.x}% ${activeCategory.hotspot.y}%`
              : "75% 50%",
            WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 35%, black 100%)`,
            maskImage: `linear-gradient(to right, transparent 0%, black 35%, black 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Layer 2: Skeleton Reveal Layer (Targeted Radial Mask Reveal & Synchronized Magnification Zoom on Card Hover) */}
      <div className="fixed inset-0 z-10 pointer-events-none select-none reveal-mask" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-full lg:w-1/2 h-screen bg-center bg-no-repeat bg-[length:auto_92vh] transition-transform duration-500 ease-out"
          style={{
            backgroundImage: `url('/images/Full_body_reveal.png')`,
            transform: activeCategory ? "scale(1.10)" : "scale(1.0)",
            transformOrigin: activeCategory
              ? `${activeCategory.hotspot.x}% ${activeCategory.hotspot.y}%`
              : "75% 50%",
            WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 35%, black 100%)`,
            maskImage: `linear-gradient(to right, transparent 0%, black 35%, black 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/40 via-transparent to-transparent" />
      </div>

      {/* Layer 3: Tech Grid Overlay */}
      <div className="fixed inset-0 z-15 pointer-events-none select-none tech-grid opacity-15" aria-hidden="true" />

      {/* ------------------------------------------------------------- */}
      {/* FOREGROUND SCROLLABLE CONTENT LAYER */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-20 flex-1 flex flex-col justify-between">
        {/* 1. Top Announcement Bar */}
        <div className="bg-gradient-to-r from-hekma-pink via-hekma-purple to-hekma-navy text-white text-xs py-2 px-4 flex justify-between items-center z-50 shadow-xs">
          <div className="flex-1 text-center font-medium tracking-wide">
            Find clinical trials matched to your condition, free
          </div>
          <div className="flex items-center space-x-2 font-mono text-[11px] opacity-90">
            <span className="font-bold border-b border-white cursor-pointer">English</span>
            <span>|</span>
            <span className="hover:opacity-100 cursor-pointer">العربية</span>
            <span>|</span>
            <span className="hover:opacity-100 cursor-pointer">Español</span>
          </div>
        </div>

        {/* 2. Main Navigation Bar */}
        <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-white/20 shadow-xs">
          <nav className="w-full px-6 sm:px-10 lg:px-16 py-3.5 flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <HekmaLogo className="text-hekma-navy hover:text-hekma-pink transition-colors h-10 w-auto" />
            </Link>

            <div className="hidden md:flex items-center space-x-1.5 bg-hekma-bg/80 px-4 py-1.5 rounded-full border border-hekma-navy/10 shadow-xs">
              <Link
                href="/"
                className="px-3 py-1 text-sm font-semibold rounded-lg hover:text-hekma-pink transition-colors"
              >
                Home
              </Link>
              <a
                href="#about"
                className="px-3 py-1 text-sm font-semibold rounded-lg hover:text-hekma-pink transition-colors"
              >
                About
              </a>
              <button
                onClick={handleBackToMain}
                className="px-3 py-1 text-sm font-semibold rounded-lg bg-white shadow-xs text-hekma-pink border border-hekma-pink/20 cursor-pointer"
              >
                Conditions
              </button>
              <a
                href="#pags"
                className="px-3 py-1 text-sm font-semibold rounded-lg hover:text-hekma-pink transition-colors"
              >
                PAGs
              </a>
              <a
                href="#blog"
                className="px-3 py-1 text-sm font-semibold rounded-lg hover:text-hekma-pink transition-colors"
              >
                Blog
              </a>
            </div>

            <a
              href="#sponsors"
              className="bg-gradient-to-r from-hekma-pink to-hekma-purple text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-95 shadow-sm transition-all"
            >
              Sponsors &amp; Hospitals
            </a>
          </nav>
        </header>

        {/* View Router */}
        <div className="flex-1 w-full">
          {viewCondition ? (
            /* Condition Detail View */
            <ConditionDetailView
              condition={viewCondition}
              onBackToCategory={handleBackToCategory}
              onBackToMain={handleBackToMain}
            />
          ) : viewCategory ? (
            /* Category Breakdown View */
            <CategoryDetailView
              category={viewCategory}
              onBackToMain={handleBackToMain}
              onSelectCondition={handleOpenCondition}
            />
          ) : (
            /* Main Conditions Portal View: Left Category Cards Stream & Right Interactive Body Part Markers */
            <div className="w-full px-6 sm:px-10 lg:px-16 py-8 sm:py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LEFT COLUMN: Scrollable Glassmorphism Content Stream */}
                <div className="lg:col-span-7 flex flex-col space-y-10">
                  {/* Hero Glassmorphism Card */}
                  <section className="bg-black/45 backdrop-blur-md text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/20 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/15 text-xs font-medium text-pink-300 mb-6">
                        <span className="w-2 h-2 rounded-full bg-hekma-pink animate-pulse" />
                        <span>Medically Reviewed</span>
                      </div>

                      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                        Conditions &amp; Education
                      </h1>

                      <p className="text-sm sm:text-base text-slate-200 max-w-xl font-normal leading-relaxed mb-8">
                        Medically reviewed guides for 17 conditions, from plain-language overviews to active clinical trials and PAG resources.
                      </p>

                      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
                        <div>
                          <div className="text-2xl sm:text-3xl font-extrabold text-white">17</div>
                          <div className="text-[11px] text-slate-300 font-medium">Conditions covered</div>
                        </div>
                        <div>
                          <div className="text-2xl sm:text-3xl font-extrabold text-white">1,100+</div>
                          <div className="text-[11px] text-slate-300 font-medium">Active trials listed</div>
                        </div>
                        <div>
                          <div className="text-2xl sm:text-3xl font-extrabold text-white">US &amp; UAE</div>
                          <div className="text-[11px] text-slate-300 font-medium">Regions supported</div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Filter Bar Panel */}
                  <div className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3 border border-white/40 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-hekma-navy/60">
                        Filter by region:
                      </span>
                      <div className="flex items-center space-x-2">
                        {(["All", "US", "UAE"] as const).map((region) => (
                          <button
                            key={region}
                            onClick={() => setSelectedRegion(region)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                              selectedRegion === region
                                ? "bg-hekma-pink text-white shadow-xs"
                                : "bg-white text-hekma-navy/70 border border-hekma-navy/15 hover:border-hekma-pink hover:text-hekma-pink"
                            }`}
                          >
                            {region === "US" ? "USA" : region}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-hekma-navy/50 font-mono">
                      {totalConditionsCount} conditions
                    </div>
                  </div>

                  {/* Section Heading */}
                  <div className="text-white drop-shadow-md">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      Browse by category
                    </h2>
                    <p className="text-xs text-slate-200 mt-1 font-normal">
                      Explore conditions grouped by disease area. Click or hover over body part markers to reveal target anatomical skeleton structures.
                    </p>
                  </div>

                  {/* Glassmorphism Category Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {filteredCategories.map((cat) => (
                      <div
                        key={cat.id}
                        onMouseEnter={() => setActiveCategoryId(cat.id)}
                        onMouseLeave={() => setActiveCategoryId(null)}
                        onClick={() => handleOpenCategory(cat)}
                        className={`group bg-white/92 backdrop-blur-md rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-xl ${
                          activeCategoryId === cat.id
                            ? "border-hekma-pink ring-2 ring-hekma-pink/40 scale-102"
                            : "border-white/60 hover:border-hekma-pink/50 hover:-translate-y-1"
                        }`}
                      >
                        <div>
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                            style={{ backgroundColor: cat.bgLight, color: cat.color }}
                          >
                            <span className="font-bold text-base font-mono">
                              {cat.name.charAt(0)}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-hekma-navy group-hover:text-hekma-pink transition-colors">
                            {cat.name}
                          </h3>
                          <p className="text-xs text-hekma-navy/65 mt-1.5 leading-relaxed line-clamp-2">
                            {cat.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-hekma-navy/10 flex items-center justify-between text-xs font-medium text-hekma-navy/60">
                          <span>{cat.count} {cat.count === 1 ? "condition" : "conditions"}</span>
                          <span className="text-hekma-pink font-bold group-hover:translate-x-1 transition-transform">
                            Explore &rarr;
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

      {/* Layer 2.5: Interactive Body Part Hotspot Target Buttons (Fixed Over Right Figure Viewport) */}
      <div className="fixed top-0 right-0 w-full lg:w-1/2 h-screen pointer-events-none z-30 hidden lg:block select-none" aria-hidden="true">
        <div className="relative w-full h-full pointer-events-auto">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleOpenCategory(cat)}
                onMouseEnter={() => setActiveCategoryId(cat.id)}
                onMouseLeave={() => setActiveCategoryId(null)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-hidden z-30"
                style={{ left: `${cat.hotspot.x}%`, top: `${cat.hotspot.y}%` }}
                aria-label={`Target ${cat.name}`}
              >
                {/* Pulse Ring */}
                <span
                  className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
                    isSelected ? "bg-hekma-pink" : "bg-cyan-400"
                  }`}
                  style={{ width: "26px", height: "26px", margin: "-5px" }}
                />
                {/* Hotspot Dot */}
                <span
                  className={`relative flex items-center justify-center w-5.5 h-5.5 rounded-full border-2 transition-all duration-300 ${
                    isSelected
                      ? "bg-hekma-pink border-white shadow-[0_0_20px_#ED248F] scale-125"
                      : "bg-cyan-500/80 border-white/80 group-hover:scale-125 group-hover:bg-hekma-pink"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>

                {/* Hover Category Name Badge */}
                <span className={`absolute left-1/2 -translate-x-1/2 top-7 whitespace-nowrap bg-black/90 backdrop-blur-md border text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all duration-200 shadow-2xl ${
                  isSelected
                    ? "border-hekma-pink text-hekma-pink opacity-100 scale-105 shadow-[0_0_15px_rgba(237,36,143,0.4)]"
                    : "border-white/20 opacity-0 group-hover:opacity-100 group-hover:border-cyan-400"
                }`}>
                  {cat.name} &rarr;
                </span>
              </button>
            );
          })}
        </div>
      </div>

              </div>
            </div>
          )}
        </div>

        {/* 5. Glassmorphism Footer Section */}
        <footer className="bg-white/90 backdrop-blur-md border-t border-white/30 pt-14 pb-8 px-6 sm:px-10 lg:px-16 shadow-xl mt-16">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-hekma-navy/10">
              <div className="lg:col-span-5">
                <Link href="/">
                  <HekmaLogo className="text-hekma-navy h-10 w-auto mb-4" />
                </Link>
                <p className="text-sm text-hekma-navy/70 max-w-md leading-relaxed">
                  Patient-first clinical intelligence. Connecting patients with life-changing research.
                </p>
              </div>

              <div className="lg:col-span-4">
                <h4 className="text-sm font-bold text-hekma-navy mb-2">
                  Stay informed. Stay empowered.
                </h4>
                {subscribed ? (
                  <div className="text-xs font-semibold text-emerald-600 bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                    ✓ Thank you for subscribing to HEKMA updates!
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex gap-2 mt-3">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-3.5 py-2 text-xs rounded-lg border border-hekma-navy/20 focus:outline-hidden focus:border-hekma-pink bg-hekma-bg"
                    />
                    <button
                      type="submit"
                      className="bg-hekma-navy text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-hekma-pink transition-colors cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>

              <div className="lg:col-span-3 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <h5 className="font-bold text-hekma-navy mb-3 uppercase tracking-wider text-[10px] text-hekma-navy/50 font-mono">
                    For Patients
                  </h5>
                  <ul className="space-y-2">
                    <li>
                      <button onClick={handleBackToMain} className="text-hekma-navy/70 hover:text-hekma-pink text-left cursor-pointer">
                        Browse Conditions
                      </button>
                    </li>
                    <li>
                      <a href="#blog" className="text-hekma-navy/70 hover:text-hekma-pink">
                        Blog
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-hekma-navy mb-3 uppercase tracking-wider text-[10px] text-hekma-navy/50 font-mono">
                    HEKMA
                  </h5>
                  <ul className="space-y-2">
                    <li>
                      <a href="#about" className="text-hekma-navy/70 hover:text-hekma-pink">
                        About Us
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="text-hekma-navy/70 hover:text-hekma-pink">
                        FAQ
                      </a>
                    </li>
                    <li>
                      <a href="#contact" className="text-hekma-navy/70 hover:text-hekma-pink">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="py-6 border-b border-hekma-navy/10 flex flex-wrap gap-3 items-center justify-center sm:justify-start">
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-semibold text-hekma-navy/70 bg-hekma-bg">
                ✓ HIPAA Compliant
              </span>
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-semibold text-hekma-navy/70 bg-hekma-bg">
                ✓ GDPR Ready
              </span>
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-semibold text-hekma-navy/70 bg-hekma-bg">
                ✓ SOC 2 Type II
              </span>
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-semibold text-hekma-navy/70 bg-hekma-bg">
                ✓ WCAG 2.1 AA
              </span>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-hekma-navy/50 gap-2">
              <div>&copy; 2026 HEKMA. All rights reserved.</div>
              <div className="text-center sm:text-right">
                HEKMA is a patient education and referral platform &mdash; not a medical provider.{" "}
                <a href="#disclaimer" className="underline hover:text-hekma-pink">
                  Full disclaimer
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
