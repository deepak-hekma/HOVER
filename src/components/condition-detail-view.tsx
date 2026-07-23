"use client";

import React, { useState } from "react";
import { ConditionDetail } from "@/data/conditions-data";
import EligibilityModal from "./eligibility-modal";

interface ConditionDetailViewProps {
  condition: ConditionDetail;
  onBackToCategory: () => void;
  onBackToMain: () => void;
}

export default function ConditionDetailView({
  condition,
  onBackToCategory,
  onBackToMain,
}: ConditionDetailViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full animate-fade-up bg-hekma-bg min-h-screen text-hekma-navy font-sans pb-16">
      {/* Eligibility Screening Modal Wizard */}
      <EligibilityModal
        conditionName={condition.name}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Top Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex items-center space-x-2 text-xs font-semibold text-hekma-navy/60">
          <button onClick={onBackToMain} className="hover:text-hekma-pink transition-colors cursor-pointer">
            Conditions
          </button>
          <span>/</span>
          <button onClick={onBackToCategory} className="hover:text-hekma-pink transition-colors cursor-pointer">
            {condition.category}
          </button>
          <span>/</span>
          <span className="text-hekma-pink font-bold">{condition.name}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A1628] via-[#11233F] to-[#0D1C33] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-2">
        <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-pink-300 mb-4 border border-white/15">
            Trusted Clinical Trial Matching
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            Take control of {condition.name} with the right support
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            Discover personalized clinical trial options designed to support your journey, safely, confidentially, and at no cost.
          </p>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-hekma-pink to-hekma-purple text-white font-bold text-sm px-8 py-3.5 rounded-full hover:shadow-lg hover:scale-105 transition-all shadow-md cursor-pointer mb-6"
          >
            See if I'm Eligible
          </button>

          <div className="text-xs text-slate-400 font-mono flex items-center justify-center space-x-2">
            <span>Takes less than 2 minutes</span>
            <span>•</span>
            <span>100% confidential</span>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center space-x-6 text-xs text-slate-300 font-medium">
            <span className="flex items-center gap-1.5">✓ Secure</span>
            <span className="flex items-center gap-1.5">✓ Private</span>
            <span className="flex items-center gap-1.5">✓ No cost participation</span>
          </div>
        </div>
      </section>

      {/* Quick Overview Summary Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <div className="text-[11px] font-bold text-hekma-pink uppercase tracking-wider mb-1 font-mono">
              What is {condition.name}?
            </div>
            <p className="text-xs text-hekma-navy/70 line-clamp-3">
              {condition.whatIsText}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <div className="text-[11px] font-bold text-hekma-purple uppercase tracking-wider mb-1 font-mono">
              Key Symptoms
            </div>
            <p className="text-xs text-hekma-navy/70 line-clamp-3">
              {condition.keySymptomsOverview}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <div className="text-[11px] font-bold text-amber-600 uppercase tracking-wider mb-1 font-mono">
              Causes &amp; Risk Factors
            </div>
            <p className="text-xs text-hekma-navy/70 line-clamp-3">
              {condition.causesOverview}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <div className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-1 font-mono">
              Treatment Options
            </div>
            <p className="text-xs text-hekma-navy/70 line-clamp-3">
              {condition.treatmentsOverview}
            </p>
          </div>
        </div>
      </section>

      {/* Symptoms & Impact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Symptoms */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-hekma-navy/10 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-pink font-mono">
              Symptoms
            </span>
            <h2 className="text-2xl font-bold text-hekma-navy mt-1 mb-4">
              How It Affects You
            </h2>
            <h3 className="text-xs font-bold uppercase tracking-wider text-hekma-navy/50 mb-3">
              Common Symptoms
            </h3>
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              {condition.symptomsList.map((sym, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs font-semibold text-hekma-navy/80 bg-hekma-bg px-3 py-2 rounded-xl border border-hekma-navy/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-hekma-pink" />
                  <span>{sym}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-hekma-navy/10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-hekma-navy/50 mb-2">
                Quality of Life Impact
              </h3>
              <p className="text-xs text-hekma-navy/70 leading-relaxed mb-4">
                {condition.qualityOfLifeImpact}
              </p>
              <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3.5 py-2.5 rounded-xl border border-emerald-200">
                <span>✓</span>
                <span>With the right care and support, most people live full, active lives.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Causes & Risk Factors */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-hekma-navy/10 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-purple font-mono">
              Risk Factors
            </span>
            <h2 className="text-2xl font-bold text-hekma-navy mt-1 mb-6">
              Causes &amp; Risk Factors
            </h2>
            <div className="space-y-4">
              {condition.causesList.map((cause, idx) => (
                <div key={idx} className="flex items-start space-x-4 p-4 rounded-2xl bg-hekma-bg border border-hekma-navy/5">
                  <span className="w-7 h-7 rounded-full bg-hekma-navy text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-xs font-semibold text-hekma-navy/80 leading-relaxed pt-1">
                    {cause}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Health Insights & Data Dashboard */}
      <section className="bg-[#0A1628] text-white py-14 px-4 sm:px-6 lg:px-8 my-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center sm:text-left">
            <span className="text-[11px] font-bold uppercase tracking-wider text-pink-300 font-mono">
              Health Insights
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Understanding the Data
            </h2>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="text-xs text-slate-400 font-medium mb-1">Active Global Trials</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{condition.activeGlobalTrials}</div>
              <div className="text-[11px] text-slate-400">Across all phases</div>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="text-xs text-slate-400 font-medium mb-1">Symptom Frequency</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-hekma-pink mb-1">{condition.symptomFrequencyPct}%</div>
              <div className="text-[11px] text-slate-400">Patients report primary symptom</div>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="text-xs text-slate-400 font-medium mb-1">Trial Improvement Rate</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 mb-1">{condition.trialImprovementRatePct}%</div>
              <div className="text-[11px] text-slate-400">Report improvement within 3 months</div>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="text-xs text-slate-400 font-medium mb-1">Avg. Trial Duration</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{condition.avgTrialDuration}</div>
              <div className="text-[11px] text-slate-400">Median length of participation</div>
            </div>
          </div>

          {/* Symptom Frequency Progress Bars */}
          <div className="bg-white/5 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/10 max-w-3xl">
            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider font-mono">
              Symptom Frequency Among Patients
            </h3>
            <div className="space-y-5">
              {condition.symptomBars.map((bar, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                    <span>{bar.label}</span>
                    <span className="font-bold text-white font-mono">{bar.pct}%</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-hekma-pink to-hekma-purple h-full rounded-full transition-all duration-500"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Options Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10">
          <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-pink font-mono">
            Treatment
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-hekma-navy mt-1">
            Current Treatment Options
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {condition.treatmentOptions.map((opt) => (
            <div key={opt.number} className="bg-white rounded-2xl p-6 border border-hekma-navy/10 shadow-xs flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-full bg-hekma-pink/10 text-hekma-pink font-bold text-xs flex items-center justify-center mb-4">
                  {opt.number}
                </span>
                <h3 className="text-base font-bold text-hekma-navy mb-2">
                  {opt.title}
                </h3>
                <p className="text-xs text-hekma-navy/70 leading-relaxed">
                  {opt.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Active Clinical Trials Cards */}
      {condition.trials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 bg-white rounded-3xl border border-hekma-navy/10 shadow-sm my-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-purple font-mono">
                Clinical Trials
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-hekma-navy mt-1">
                Active Trials for {condition.name}
              </h2>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-hekma-navy text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-hekma-pink transition-colors cursor-pointer self-start"
            >
              Filter Matches
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {condition.trials.map((trial) => (
              <div key={trial.id} className="bg-hekma-bg rounded-2xl p-6 border border-hekma-navy/10 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-hekma-pink text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {trial.phase}
                    </span>
                    <span className="text-emerald-700 bg-emerald-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {trial.matchScore}% match
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-hekma-navy mb-1 leading-snug">
                    {trial.title}
                  </h3>
                  <div className="text-[11px] font-semibold text-hekma-navy/60 mb-3">
                    Sponsor: {trial.sponsor}
                  </div>
                  <p className="text-xs text-hekma-navy/70 leading-relaxed mb-4">
                    {trial.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-hekma-navy/10 flex items-center justify-between text-xs">
                  <div className="text-hekma-navy/60 font-mono text-[11px]">
                    📍 {trial.location} • ⏱ {trial.duration}
                  </div>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-hekma-pink text-white text-xs font-bold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                  >
                    See if I'm Eligible
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Daily Life & Digital Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-pink font-mono">
            Daily Life
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-hekma-navy mt-1">
            Living with {condition.name}
          </h2>
          <p className="text-xs text-hekma-navy/70 mt-1 max-w-2xl">
            You are not alone. Millions of people navigate this condition every day, and with the right support system and treatments, a meaningful life is within reach.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <h3 className="text-sm font-bold text-hekma-navy mb-2">Community Support</h3>
            <p className="text-xs text-hekma-navy/70">Connect with thousands of patients and caregivers</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <h3 className="text-sm font-bold text-hekma-navy mb-2">Digital Tools</h3>
            <p className="text-xs text-hekma-navy/70">Track symptoms and share insights with your care team</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <h3 className="text-sm font-bold text-hekma-navy mb-2">Specialist Network</h3>
            <p className="text-xs text-hekma-navy/70">Access to leading specialists and researchers</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-hekma-navy/10 shadow-xs">
            <h3 className="text-sm font-bold text-hekma-navy mb-2">Education Hub</h3>
            <p className="text-xs text-hekma-navy/70">Evidence-based resources tailored to your journey</p>
          </div>
        </div>
      </section>

      {/* Research Landscape / Pipeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white rounded-3xl border border-hekma-navy/10 shadow-xs my-6">
        <div className="mb-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-purple font-mono">
            Research Pipeline
          </span>
          <h2 className="text-2xl font-bold text-hekma-navy mt-1">
            Research Landscape for {condition.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-4">
          <div className="bg-hekma-bg p-6 rounded-2xl border border-hekma-navy/10">
            <div className="text-3xl font-extrabold text-hekma-navy mb-1">{condition.pipeline.phase1}</div>
            <div className="text-xs font-bold text-hekma-pink">Phase I</div>
            <div className="text-[11px] text-hekma-navy/60">Safety &amp; dosing</div>
          </div>
          <div className="bg-hekma-bg p-6 rounded-2xl border border-hekma-navy/10">
            <div className="text-3xl font-extrabold text-hekma-navy mb-1">{condition.pipeline.phase2}</div>
            <div className="text-xs font-bold text-hekma-purple">Phase II</div>
            <div className="text-[11px] text-hekma-navy/60">Efficacy testing</div>
          </div>
          <div className="bg-hekma-bg p-6 rounded-2xl border border-hekma-navy/10">
            <div className="text-3xl font-extrabold text-hekma-navy mb-1">{condition.pipeline.phase3}</div>
            <div className="text-xs font-bold text-emerald-600">Phase III</div>
            <div className="text-[11px] text-hekma-navy/60">Large-scale trials</div>
          </div>
        </div>
        <div className="text-[10px] text-hekma-navy/40 font-mono">
          Pipeline data is indicative. Source: ClinicalTrials.gov &amp; WHO ICTRP.
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <span className="text-[11px] font-bold uppercase tracking-wider text-hekma-pink font-mono">
            FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-hekma-navy mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {condition.faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-hekma-navy/10 overflow-hidden shadow-xs">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left px-6 py-4 flex items-center justify-between font-bold text-sm text-hekma-navy hover:text-hekma-pink transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <span className="text-lg font-mono">{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 pt-1 text-xs text-hekma-navy/70 leading-relaxed border-t border-hekma-navy/5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Helpful Resources */}
      {condition.resources.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h3 className="text-sm font-bold text-hekma-navy uppercase tracking-wider mb-4 font-mono">
            Helpful Resources
          </h3>
          <div className="space-y-3">
            {condition.resources.map((res, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-hekma-navy/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-hekma-navy">{res.title}</h4>
                  <p className="text-xs text-hekma-navy/60">{res.description}</p>
                </div>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-hekma-pink hover:underline shrink-0 ml-4"
                >
                  {res.linkText}
                </a>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
