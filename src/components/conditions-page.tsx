"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import HekmaLogo from "./hekma-logo";
import BodySkeletonReveal from "./body-skeleton-reveal";
import CategoryDetailView from "./category-detail-view";
import ConditionDetailView from "./condition-detail-view";
import { CATEGORIES, CONDITIONS_DETAIL, CategoryData, ConditionDetail } from "@/data/conditions-data";

export default function ConditionsPage() {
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

  const handleSelectCategory = (catId: string) => {
    setActiveCategoryId(catId);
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

  return (
    <div className="min-h-screen bg-hekma-bg text-hekma-navy flex flex-col font-sans">
      {/* 1. Top Announcement Bar */}
      <div className="bg-gradient-to-r from-hekma-pink via-hekma-purple to-hekma-navy text-white text-xs py-2 px-4 flex justify-between items-center z-50">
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

      {/* 2. Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-hekma-navy/10 shadow-xs">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <HekmaLogo className="text-hekma-navy hover:text-hekma-pink transition-colors h-10 w-auto" />
          </Link>

          <div className="hidden md:flex items-center space-x-1.5 bg-hekma-bg/70 px-4 py-1.5 rounded-full border border-hekma-navy/10">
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

      {/* Main View Router */}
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
          /* Main Conditions Portal View */
          <div>
            {/* 3. Hero Section with Anatomical Body Skeleton Reveal */}
            <section className="bg-[#0A1628] text-white relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left Text & Key Stats */}
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/15 text-xs font-medium text-pink-300 mb-6">
                    <span className="w-2 h-2 rounded-full bg-hekma-pink animate-pulse" />
                    <span>Medically Reviewed</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                    Conditions &amp; Education
                  </h1>

                  <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed mb-8">
                    Medically reviewed guides for 17 conditions, from plain-language overviews to active clinical trials and PAG resources.
                  </p>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-md">
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-white">17</div>
                      <div className="text-[11px] text-slate-400 font-medium">Conditions covered</div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-white">1,100+</div>
                      <div className="text-[11px] text-slate-400 font-medium">Active trials listed</div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-white">US &amp; UAE</div>
                      <div className="text-[11px] text-slate-400 font-medium">Regions supported</div>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Liquid-Glass Anatomical Skeleton Reveal */}
                <div className="lg:col-span-6">
                  <BodySkeletonReveal
                    activeCategory={activeCategoryId}
                    onSelectCategory={(catId) => {
                      const found = CATEGORIES.find((c) => c.id === catId);
                      if (found) handleOpenCategory(found);
                    }}
                  />
                </div>
              </div>
            </section>

            {/* 4. Filter & Categories Grid Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              {/* Region Filter Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-hekma-navy/10">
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
              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-hekma-navy">
                  Browse by category
                </h2>
                <p className="text-sm text-hekma-navy/65 mt-1 font-normal">
                  Explore conditions grouped by disease area. Hover over cards to target anatomical skeleton structures.
                </p>
              </div>

              {/* Category Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCategories.map((cat) => (
                  <div
                    key={cat.id}
                    onMouseEnter={() => handleSelectCategory(cat.id)}
                    onClick={() => handleOpenCategory(cat)}
                    className={`group bg-white rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      activeCategoryId === cat.id
                        ? "border-hekma-pink shadow-md scale-102"
                        : "border-hekma-navy/10 hover:border-hekma-pink/40 shadow-xs"
                    }`}
                  >
                    <div>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                        style={{ backgroundColor: cat.bgLight, color: cat.color }}
                      >
                        <span className="font-bold text-lg font-mono">
                          {cat.name.charAt(0)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-hekma-navy group-hover:text-hekma-pink transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-hekma-navy/60 mt-2 leading-relaxed line-clamp-2">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-hekma-navy/5 flex items-center justify-between text-xs font-medium text-hekma-navy/60">
                      <span>{cat.count} {cat.count === 1 ? "condition" : "conditions"}</span>
                      <span className="text-hekma-pink font-semibold group-hover:translate-x-1 transition-transform">
                        Explore &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* 5. Footer & Newsletter Section */}
      <footer className="bg-white border-t border-hekma-navy/10 pt-14 pb-8 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto">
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
  );
}
