"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import HekmaLogo from "./hekma-logo";
import CategoryDetailView from "./category-detail-view";
import ConditionDetailView from "./condition-detail-view";
import { gsap } from "gsap";
import CanvasBodySequence from "./canvas-body-sequence";
import { CATEGORIES, CONDITIONS_DETAIL, CategoryData, ConditionDetail } from "@/data/conditions-data";

// Medical Specialty Vector Icons Component
const renderCategoryIcon = (id: string, color: string) => {
  switch (id) {
    case "neurology":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 13.5M14.25 3.104v5.714c0 .597.237 1.17.659 1.591L19 13.5M12 14.25a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5zM12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z" />
        </svg>
      );
    case "cardiovascular":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      );
    case "oncology":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "immunology":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751A11.959 11.959 0 0112 2.714z" />
        </svg>
      );
    case "respiratory":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0-15C9.75 4.5 6 6.75 6 10.5S9.75 19.5 12 19.5m0-15c2.25 0 6 2.25 6 6.75S14.25 19.5 12 19.5" />
        </svg>
      );
    case "rare":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M9.75 7.756a4.5 4.5 0 100 8.488M12 3v18" />
        </svg>
      );
    case "mental":
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 2.625a7.5 7.5 0 10-7.5 0m7.5 0a7.5 7.5 0 01-7.5 0" />
        </svg>
      );
    default:
      return (
        <svg className="w-6 h-6 cat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      );
  }
};

export default function ConditionsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<"All" | "US" | "UAE">("All");

  const filteredCategories = CATEGORIES.filter((cat) => {
    if (selectedRegion === "All") return true;
    return cat.regions.includes(selectedRegion);
  });

  const totalConditionsCount = filteredCategories.reduce((acc, c) => acc + c.count, 0);

  // View Router State
  const [viewCategory, setViewCategory] = useState<CategoryData | null>(null);
  const [viewCondition, setViewCondition] = useState<ConditionDetail | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  // 1. GSAP Hero Entrance Timeline & Number Counter Tweens
  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-badge", { y: -24, opacity: 0, duration: 0.75 })
        .from(".hero-heading", { y: 35, opacity: 0, duration: 0.85 }, "-=0.4")
        .from(".hero-subtext", { y: 20, opacity: 0, duration: 0.75 }, "-=0.5")
        .from(".hero-stats-bar", { y: 20, opacity: 0, duration: 0.75 }, "-=0.4");

      // Number Counter Tweens
      const stat1Obj = { val: 0 };
      gsap.to(stat1Obj, {
        val: totalConditionsCount,
        duration: 1.6,
        ease: "power2.out",
        delay: 0.5,
        onUpdate: () => {
          if (stat1Ref.current) {
            stat1Ref.current.textContent = Math.round(stat1Obj.val).toString();
          }
        },
      });

      const stat2Obj = { val: 0 };
      gsap.to(stat2Obj, {
        val: 1100,
        duration: 2.0,
        ease: "power2.out",
        delay: 0.6,
        onUpdate: () => {
          if (stat2Ref.current) {
            const formatted = Math.round(stat2Obj.val).toLocaleString("en-US");
            stat2Ref.current.textContent = `${formatted}+`;
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [totalConditionsCount]);

  // 2. GSAP Category Cards Grid Stagger Entrance on mount / filter change
  useEffect(() => {
    if (!cardsGridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".category-card",
        { y: 32, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
        }
      );
    }, cardsGridRef);

    return () => ctx.revert();
  }, [selectedRegion]);

  // 3. GSAP Card Mouse Event Handlers
  const handleCardMouseEnter = (e: React.MouseEvent<HTMLDivElement>, catId: string) => {
    setActiveCategoryId(catId);
    const target = e.currentTarget;
    const icon = target.querySelector(".cat-icon");
    const arrow = target.querySelector(".cat-arrow");

    gsap.to(target, { y: -6, scale: 1.015, duration: 0.35, ease: "power2.out" });
    if (icon) gsap.to(icon, { scale: 1.15, rotate: 6, duration: 0.35, ease: "back.out(1.7)" });
    if (arrow) gsap.to(arrow, { x: 6, duration: 0.3, ease: "power2.out" });
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setActiveCategoryId(null);
    const target = e.currentTarget;
    const icon = target.querySelector(".cat-icon");
    const arrow = target.querySelector(".cat-arrow");

    gsap.to(target, { y: 0, scale: 1.0, duration: 0.35, ease: "power2.inOut" });
    if (icon) gsap.to(icon, { scale: 1.0, rotate: 0, duration: 0.35, ease: "power2.inOut" });
    if (arrow) gsap.to(arrow, { x: 0, duration: 0.3, ease: "power2.inOut" });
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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId);

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-hekma-bg text-hekma-navy flex flex-col font-sans relative overflow-x-hidden"
    >
      {/* GLOBAL FIXED INSET-0 BACKGROUND: Dedicated 45vw Right 3D Canvas Sequence & Organ Reveal */}
      <div className="fixed top-0 right-0 w-full lg:w-[45vw] h-screen z-0 overflow-hidden bg-transparent" aria-hidden="true">
        <CanvasBodySequence
          activeCategory={viewCategory ? viewCategory.id : activeCategoryId}
          onSelectCategory={setActiveCategoryId}
          onOpenCategory={handleOpenCategory}
        />
      </div>

      {/* Layer 2.5: Glassmorphic Video HUD Indicators & Target Node Ring (Hidden when inspecting subviews) */}
      <div className="fixed top-0 right-0 w-full lg:w-[45vw] h-screen pointer-events-none z-30 hidden lg:block select-none">
        <div className="relative w-full h-full pointer-events-auto">
          {!viewCategory && !viewCondition && CATEGORIES.map((cat) => {
            const isSelected = activeCategoryId === cat.id;
            if (!isSelected) return null;

            // Smart edge clamping: keep HUD pill inside viewport
            const isTopEdge = cat.hotspot.y < 20;

            return (
              <div
                key={cat.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
                style={{ left: `${cat.hotspot.x}%`, top: `${cat.hotspot.y}%` }}
              >
                {/* Glowing Target Node Marker Ring */}
                <div
                  onClick={() => handleOpenCategory(cat)}
                  className="relative flex items-center justify-center cursor-pointer group/node"
                  aria-label={`Target region ${cat.name}`}
                >
                  <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-hekma-pink/50 opacity-80" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-hekma-pink border-2 border-white shadow-xl group-hover/node:scale-125 transition-transform" />
                </div>

                {/* Seamless Translucent Glassmorphic Video HUD Badge */}
                <div
                  onClick={() => handleOpenCategory(cat)}
                  className={`absolute right-full mr-3 w-64 bg-slate-950/80 backdrop-blur-xl rounded-2xl p-4 border border-white/25 text-white shadow-2xl z-50 cursor-pointer animate-fade-up hover:border-hekma-pink/60 transition-all duration-300 group ${
                    isTopEdge ? "top-0 translate-y-2" : "top-1/2 -translate-y-1/2"
                  }`}
                >
                  <div className="flex items-center space-x-2.5 mb-2">
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold font-mono shadow-inner border border-white/20"
                      style={{ backgroundColor: cat.bgLight, color: "#FFF" }}
                    >
                      {cat.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white line-clamp-1 group-hover:text-hekma-pink transition-colors">
                        {cat.name}
                      </div>
                      <div className="text-[10px] text-cyan-300 font-mono font-medium">
                        {cat.totalActiveTrials} active trials
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed mb-3 font-normal">
                    {cat.description}
                  </p>
                  <div className="text-[11px] font-bold text-hekma-pink flex items-center justify-between group-hover:translate-x-1 transition-transform">
                    <span>Inspect Organ Target</span>
                    <span className="font-mono text-xs">Explore →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Layer 3: Tech Grid Overlay */}
      <div className="fixed inset-0 z-15 pointer-events-none select-none tech-grid opacity-30" aria-hidden="true" />

      {/* FOREGROUND SCROLLABLE CONTENT LAYER */}
      <div className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Announcement Bar */}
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

        {/* Main Navigation Bar (Matching Home Page) */}
        <header className="sticky top-0 z-40 w-full pt-4 sm:pt-6">
          <nav className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <HekmaLogo className="text-hekma-navy hover:text-hekma-pink transition-colors h-10 w-auto" />
            </Link>

            {/* Desktop Center Glass Nav Pill */}
            <div className="hidden md:flex items-center space-x-1.5 bg-white/80 backdrop-blur-md rounded-full px-8 py-3 shadow-xl border border-white/60">
              <Link
                href="/"
                className="px-3 py-1 text-sm font-semibold text-hekma-navy/70 hover:text-hekma-navy transition-colors"
              >
                Home
              </Link>
              <a
                href="#about"
                className="px-3 py-1 text-sm font-semibold text-hekma-navy/70 hover:text-hekma-navy transition-colors"
              >
                About
              </a>
              <button
                onClick={handleBackToMain}
                className="px-3.5 py-1 text-sm font-semibold rounded-full bg-hekma-navy text-white shadow-xs cursor-pointer"
              >
                Conditions
              </button>
              <a
                href="#pags"
                className="px-3 py-1 text-sm font-semibold text-hekma-navy/70 hover:text-hekma-navy transition-colors"
              >
                PAGs
              </a>
              <a
                href="#blog"
                className="px-3 py-1 text-sm font-semibold text-hekma-navy/70 hover:text-hekma-navy transition-colors"
              >
                Blog
              </a>
            </div>

            {/* Desktop Right Button / Mobile Toggle */}
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center justify-center h-10 w-10 rounded-full bg-white/80 border border-white/60 text-hekma-navy cursor-pointer hover:bg-white transition-colors shadow-sm">
                <svg className="h-5 w-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex items-center justify-center h-10 w-10 rounded-full bg-white/80 border border-white/60 text-hekma-navy z-50 cursor-pointer shadow-sm"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>

              <a
                href="#sponsors"
                className="hidden sm:inline-flex bg-gradient-to-r from-hekma-pink to-hekma-purple text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-95 shadow-md transition-all"
              >
                Sponsors &amp; Hospitals
              </a>
            </div>
          </nav>
        </header>

        {/* View Router */}
        <div className="flex-1 w-full px-6 sm:px-10 lg:px-16 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col space-y-8">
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
                /* Home Page Theme Matched Stream */
                <>
                  {/* Hero Light Glass Card */}
                  <section ref={heroRef} className="bg-white/92 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-xl border border-white/80 relative overflow-hidden">
                    <div className="relative z-10">
                      {/* Avatar Badge Pill */}
                      <div className="hero-badge inline-flex items-center gap-3 bg-white/80 rounded-full px-4 py-2 border border-white/60 text-xs font-medium text-hekma-navy mb-6 shadow-xs">
                        <div className="flex -space-x-2">
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
                            src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
                            alt="Patient 1"
                          />
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
                            src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
                            alt="Patient 2"
                          />
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
                            src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
                            alt="Patient 3"
                          />
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
                            src="https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100"
                            alt="Patient 4"
                          />
                        </div>
                        <span>our path to natural wellness</span>
                      </div>

                      <h1 className="hero-heading text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight mb-4 leading-[1.05] text-hekma-navy">
                        Conditions &amp; Education
                      </h1>

                      <p className="hero-subtext text-sm sm:text-base text-hekma-navy/70 max-w-xl font-normal leading-relaxed mb-8">
                        Medically reviewed guides for 17 conditions, from plain-language overviews to active clinical trials and PAG resources.
                      </p>

                      {/* Stat Counters Section */}
                      <div className="hero-stats-bar grid grid-cols-3 gap-4 pt-6 border-t border-hekma-navy/10">
                        <div>
                          <div ref={stat1Ref} className="text-2xl sm:text-3xl font-bold text-hekma-navy">17</div>
                          <div className="text-xs text-hekma-navy/60 font-medium">Conditions covered</div>
                        </div>
                        <div>
                          <div ref={stat2Ref} className="text-2xl sm:text-3xl font-bold text-hekma-navy">1,100+</div>
                          <div className="text-xs text-hekma-navy/60 font-medium">Active trials listed</div>
                        </div>
                        <div>
                          <div className="text-2xl sm:text-3xl font-bold text-hekma-navy">US &amp; UAE</div>
                          <div className="text-xs text-hekma-navy/60 font-medium">Regions supported</div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Filter Bar Panel */}
                  <div className="bg-white/92 backdrop-blur-md rounded-full px-6 py-3.5 border border-white/80 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                                : "bg-white text-hekma-navy/80 border border-hekma-navy/15 hover:border-hekma-pink hover:text-hekma-pink"
                            }`}
                          >
                            {region === "US" ? "USA" : region}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-hekma-navy/60 font-mono">
                      {totalConditionsCount} conditions
                    </div>
                  </div>

                  {/* Section Heading */}
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-hekma-navy">
                      Browse by category
                    </h2>
                    <p className="text-xs text-hekma-navy/65 mt-1 font-normal">
                      Explore conditions grouped by disease area. Hover over body markers to reveal target anatomical skeleton structures.
                    </p>
                  </div>

                  {/* Light Theme 2-Column Category Grid */}
                  <div ref={cardsGridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {filteredCategories.map((cat) => {
                      const isHovered = activeCategoryId === cat.id;
                      return (
                        <div
                          key={cat.id}
                          onMouseEnter={(e) => handleCardMouseEnter(e, cat.id)}
                          onMouseLeave={handleCardMouseLeave}
                          onClick={() => handleOpenCategory(cat)}
                          className={`category-card group relative bg-white/92 backdrop-blur-md rounded-3xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-xl hover:shadow-2xl overflow-hidden ${
                            isHovered
                              ? "border-hekma-pink ring-2 ring-hekma-pink/40 bg-white"
                              : "border-white/80 hover:border-hekma-pink/40"
                          }`}
                        >
                          {/* Ambient Gradient Corner Glow on Hover */}
                          <div
                            className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                            style={{ backgroundColor: cat.color }}
                          />

                          <div>
                            {/* Card Top Row: Icon & Badges */}
                            <div className="flex items-center justify-between mb-4">
                              <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md transition-all duration-300"
                                style={{ backgroundColor: cat.bgLight, color: cat.color }}
                              >
                                {renderCategoryIcon(cat.id, cat.color)}
                              </div>

                              <div className="flex items-center space-x-2">
                                {isHovered ? (
                                  <span className="flex items-center space-x-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shadow-xs animate-fade-down">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                                    <span>Spotlight Active</span>
                                  </span>
                                ) : (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-hekma-navy/5 text-hekma-navy/70 border border-hekma-navy/10 group-hover:border-hekma-pink/30 group-hover:text-hekma-pink transition-colors">
                                    {cat.totalActiveTrials} Trials
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Card Title & Description */}
                            <h3 className="text-lg font-bold text-hekma-navy group-hover:text-hekma-pink transition-colors leading-snug">
                              {cat.name}
                            </h3>
                            <p className="text-xs text-hekma-navy/70 mt-2 leading-relaxed line-clamp-2 font-normal">
                              {cat.description}
                            </p>
                          </div>

                          {/* Card Footer */}
                          <div className="mt-6 pt-4 border-t border-hekma-navy/10 flex items-center justify-between text-xs font-semibold text-hekma-navy/60">
                            <span className="font-mono">{cat.count} {cat.count === 1 ? "condition" : "conditions"}</span>
                            <span className="cat-arrow text-hekma-pink font-bold inline-flex items-center gap-1">
                              <span>Explore</span>
                              <span>&rarr;</span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <footer className="bg-white/80 backdrop-blur-xl border-t border-hekma-navy/10 pt-14 pb-8 px-6 sm:px-10 lg:px-16 shadow-xl mt-16">
          <div className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-hekma-navy/10">
              <div className="lg:col-span-5">
                <Link href="/">
                  <HekmaLogo className="text-hekma-navy h-10 w-auto mb-4" />
                </Link>
                <p className="text-sm text-hekma-navy/70 max-w-md leading-relaxed font-normal">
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
                      className="flex-1 px-3.5 py-2 text-xs rounded-lg border border-hekma-navy/20 focus:outline-hidden focus:border-hekma-pink bg-white text-hekma-navy placeholder-hekma-navy/40 shadow-xs"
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
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-medium text-hekma-navy/80 bg-white/60">
                ✓ HIPAA Compliant
              </span>
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-medium text-hekma-navy/80 bg-white/60">
                ✓ GDPR Ready
              </span>
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-medium text-hekma-navy/80 bg-white/60">
                ✓ SOC 2 Type II
              </span>
              <span className="px-3 py-1 rounded-full border border-hekma-navy/15 text-[11px] font-medium text-hekma-navy/80 bg-white/60">
                ✓ WCAG 2.1 AA
              </span>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-hekma-navy/50 gap-2">
              <div>&copy; 2026 HEKMA. All rights reserved.</div>
              <div className="text-center sm:text-right font-normal">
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
