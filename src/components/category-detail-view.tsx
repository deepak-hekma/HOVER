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
      <div className="pt-2 pb-4">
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

      {/* Category Hero Header (Matching Light Glass Style) */}
      <section className="bg-white/92 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-xl border border-white/80 text-hekma-navy relative overflow-hidden mb-8">
        <div className="relative z-10">
          <div
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ backgroundColor: category.bgLight, color: category.color }}
          >
            <span>{category.name}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight text-hekma-navy">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-hekma-navy/70 max-w-2xl font-normal leading-relaxed mb-8">
            {category.description}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-hekma-navy/10 max-w-md">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-hekma-navy">
                {category.count}
              </div>
              <div className="text-xs text-hekma-navy/60 font-medium">Conditions covered</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-hekma-navy">
                {category.totalActiveTrials}
              </div>
              <div className="text-xs text-hekma-navy/60 font-medium">Active trials listed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-hekma-navy">
            Conditions in {category.name}
          </h2>
          <p className="text-xs text-hekma-navy/65 mt-1 font-normal">
            Click any condition to view medically reviewed guides, symptoms, and active clinical trials.
          </p>
        </div>

        {/* Conditions Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {categoryConditions.map((cond) => (
            <div
              key={cond.id}
              onClick={() => onSelectCondition(cond.id)}
              className="group bg-white/92 backdrop-blur-md rounded-3xl p-6 border border-white/80 hover:border-hekma-pink/40 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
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
                        className="px-2 py-0.5 rounded-full border border-hekma-navy/15 bg-white text-[10px]"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-hekma-navy group-hover:text-hekma-pink transition-colors mb-2">
                  {cond.name}
                </h3>
                <p className="text-xs text-hekma-navy/70 leading-relaxed mb-4 font-normal">
                  {cond.description}
                </p>
              </div>

              <div className="pt-4 border-t border-hekma-navy/10 flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center space-x-2 text-hekma-navy/60">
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
          <section className="bg-white/92 backdrop-blur-md text-hekma-navy rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl border border-white/80">
            <div className="max-w-2xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-hekma-pink font-bold bg-hekma-pink/10 px-3 py-1 rounded-full">
                Patient Story
              </span>
              <p className="text-lg sm:text-xl font-serif italic mt-4 mb-6 text-hekma-navy leading-relaxed">
                {category.patientStories[0].quote}
              </p>
              <div className="flex items-center space-x-3 text-xs font-medium text-hekma-navy/70">
                <span className="font-bold text-hekma-navy text-sm">
                  {category.patientStories[0].name}
                </span>
                <span>•</span>
                <span>{category.patientStories[0].condition}</span>
                <span>•</span>
                <span>
                  {category.patientStories[0].flag} {category.patientStories[0].region}
                </span>
                <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold text-[10px]">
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
            <p className="text-xs text-hekma-navy/65 mb-6 font-normal">
              Communities that support patients and families living with these conditions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {category.pags.map((pag, idx) => (
                <div
                  key={idx}
                  className="bg-white/92 backdrop-blur-md rounded-3xl p-6 border border-white/80 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-base font-bold text-hekma-navy mb-2">
                      {pag.name}
                    </h4>
                    <p className="text-xs text-hekma-navy/70 leading-relaxed mb-4 font-normal">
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
