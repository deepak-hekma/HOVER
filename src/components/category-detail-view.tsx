"use client";

import React from "react";
import { CategoryData, CONDITIONS_DETAIL } from "@/data/conditions-data";

interface CategoryDetailViewProps {
  category: CategoryData;
  onBackToMain: () => void;
  onSelectCondition: (conditionId: string) => void;
}

export default function CategoryDetailView({
  category,
  onBackToMain,
  onSelectCondition,
}: CategoryDetailViewProps) {
  // Find condition keys that belong to this category
  const categoryConditions = Object.values(CONDITIONS_DETAIL).filter(
    (c) => c.categoryId === category.id
  );

  return (
    <div className="w-full animate-fade-up">
      {/* Top Breadcrumb & Back Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex items-center space-x-2 text-xs font-semibold text-hekma-navy/60">
          <button
            onClick={onBackToMain}
            className="hover:text-hekma-pink transition-colors cursor-pointer"
          >
            Conditions
          </button>
          <span>/</span>
          <span className="text-hekma-pink font-bold">{category.name}</span>
        </div>
      </div>

      {/* Category Hero Header */}
      <section className="bg-[#0A1628] text-white relative overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 mt-2">
        <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ backgroundColor: category.bgLight, color: "#FFF" }}
          >
            <span>{category.name}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            {category.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mb-8">
            {category.description}
          </p>

          <div className="flex items-center space-x-8 pt-4 border-t border-white/10">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {category.count}
              </div>
              <div className="text-xs text-slate-400 font-medium">Conditions covered</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {category.totalActiveTrials}
              </div>
              <div className="text-xs text-slate-400 font-medium">Active trials listed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-hekma-navy">
            Conditions in {category.name}
          </h2>
          <p className="text-xs text-hekma-navy/60 mt-1">
            Click any condition to view medically reviewed guides, symptoms, and active clinical trials.
          </p>
        </div>

        {/* Conditions Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-16">
          {categoryConditions.map((cond) => (
            <div
              key={cond.id}
              onClick={() => onSelectCondition(cond.id)}
              className="group bg-white rounded-2xl p-6 border border-hekma-navy/10 hover:border-hekma-pink/40 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-hekma-pink font-mono bg-hekma-pink/10 px-2.5 py-1 rounded-md">
                    {cond.category}
                  </span>
                  <div className="flex items-center space-x-1 text-xs font-semibold text-hekma-navy/60">
                    {cond.regions.map((r) => (
                      <span
                        key={r}
                        className="px-2 py-0.5 rounded-full border border-hekma-navy/15 bg-hekma-bg text-[10px]"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-hekma-navy group-hover:text-hekma-pink transition-colors mb-2">
                  {cond.name}
                </h3>
                <p className="text-xs text-hekma-navy/70 leading-relaxed mb-4">
                  {cond.description}
                </p>
              </div>

              <div className="pt-4 border-t border-hekma-navy/5 flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center space-x-4 text-hekma-navy/60">
                  <span className="font-mono text-[11px]">{cond.shortStat}</span>
                  <span>•</span>
                  <span className="text-hekma-pink font-bold">
                    {cond.activeTrialsCount} active trials
                  </span>
                </div>
                <span className="text-hekma-pink group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                  Explore Condition &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Patient Story Section */}
        {category.patientStories.length > 0 && (
          <section className="mb-16 bg-gradient-to-r from-hekma-navy to-[#0D1C33] text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl">
            <div className="max-w-2xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold bg-white/10 px-3 py-1 rounded-full">
                Patient Story
              </span>
              <p className="text-lg sm:text-xl font-serif italic mt-4 mb-6 text-slate-100 leading-relaxed">
                {category.patientStories[0].quote}
              </p>
              <div className="flex items-center space-x-3 text-xs font-medium text-slate-300">
                <span className="font-bold text-white text-sm">
                  {category.patientStories[0].name}
                </span>
                <span>•</span>
                <span>{category.patientStories[0].condition}</span>
                <span>•</span>
                <span>
                  {category.patientStories[0].flag} {category.patientStories[0].region}
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold text-[10px]">
                  ✓ {category.patientStories[0].status}
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Patient Advocacy Groups (PAGs) Section */}
        {category.pags.length > 0 && (
          <section className="mb-12">
            <h3 className="text-2xl font-bold text-hekma-navy mb-2">
              Patient advocacy groups in this area
            </h3>
            <p className="text-xs text-hekma-navy/60 mb-6">
              Communities that support patients and families living with these conditions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.pags.map((pag, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-hekma-navy/10 hover:border-hekma-pink/40 shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-base font-bold text-hekma-navy mb-2">
                      {pag.name}
                    </h4>
                    <p className="text-xs text-hekma-navy/70 leading-relaxed mb-4">
                      {pag.description}
                    </p>
                  </div>
                  <a
                    href="#pag"
                    className="text-xs font-bold text-hekma-pink hover:underline flex items-center gap-1"
                  >
                    {pag.linkText}
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
