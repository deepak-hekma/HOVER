"use client";

import React, { useState } from "react";

interface EligibilityModalProps {
  conditionName: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function EligibilityModal({
  conditionName,
  isOpen,
  onClose,
}: EligibilityModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const totalSteps = 6;
  const progressPct = Math.round((currentStep / totalSteps) * 100);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsSubmitted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedOption(null);
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-scale">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-hekma-navy/10 relative overflow-hidden">
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 text-hekma-navy/40 hover:text-hekma-navy p-2 rounded-full hover:bg-hekma-bg transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header / Subtitle */}
            <div className="mb-6">
              <span className="inline-block text-[11px] font-bold text-hekma-pink uppercase tracking-wider mb-1">
                {conditionName} Eligibility
              </span>
              <h3 className="text-xl font-bold text-hekma-navy">
                See if you may be a fit
              </h3>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center text-xs font-semibold text-hekma-navy/60 mb-2 font-mono">
                <span>Step {currentStep} of {totalSteps}</span>
                <span className="text-hekma-pink font-bold">{progressPct}%</span>
              </div>
              <div className="w-full bg-hekma-bg rounded-full h-2 overflow-hidden border border-hekma-navy/10">
                <div
                  className="bg-gradient-to-r from-hekma-pink to-hekma-purple h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Question Body based on step */}
            <div className="min-h-[160px] flex flex-col justify-center mb-8">
              {currentStep === 1 && (
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-hekma-navy mb-4">
                    Please select what type of symptoms or condition stage you have:
                  </h4>
                  <div className="space-y-2.5">
                    {[
                      "I have primary diagnosed symptoms / focal onset",
                      "I have secondary or generalized symptoms",
                      "I am not sure of the exact clinical subtype",
                    ].map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedOption(option)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                          selectedOption === option
                            ? "border-hekma-pink bg-hekma-pink/10 text-hekma-pink shadow-xs"
                            : "border-hekma-navy/15 hover:border-hekma-pink/50 text-hekma-navy"
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            selectedOption === option
                              ? "border-hekma-pink bg-hekma-pink text-white"
                              : "border-hekma-navy/30"
                          }`}
                        >
                          {selectedOption === option && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep > 1 && (
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-hekma-navy mb-4">
                    Step {currentStep}: Have you previously taken prescription treatments for {conditionName}?
                  </h4>
                  <div className="space-y-2.5">
                    {[
                      "Yes, currently taking 1 or more medications",
                      "Previously took medications, now seeking alternative trials",
                      "No, never taken prescription medications",
                    ].map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedOption(option)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                          selectedOption === option
                            ? "border-hekma-pink bg-hekma-pink/10 text-hekma-pink shadow-xs"
                            : "border-hekma-navy/15 hover:border-hekma-pink/50 text-hekma-navy"
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            selectedOption === option
                              ? "border-hekma-pink bg-hekma-pink text-white"
                              : "border-hekma-navy/30"
                          }`}
                        >
                          {selectedOption === option && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-hekma-navy/10">
              <button
                onClick={handleBack}
                disabled={currentStep === 1}
                className="px-4 py-2 text-xs font-semibold text-hekma-navy/60 hover:text-hekma-navy disabled:opacity-30 cursor-pointer"
              >
                Back
              </button>

              <button
                onClick={handleNext}
                disabled={!selectedOption}
                className="bg-gradient-to-r from-hekma-pink to-hekma-purple text-white text-xs font-semibold px-6 py-2.5 rounded-xl hover:opacity-95 disabled:opacity-40 transition-all cursor-pointer shadow-sm"
              >
                {currentStep === totalSteps ? "Check Trial Matches" : "Continue"}
              </button>
            </div>

            {/* Confidentiality Footer */}
            <div className="mt-4 flex items-center justify-center space-x-4 text-[11px] text-hekma-navy/50 font-mono">
              <span>✓ Secure &amp; confidential</span>
              <span>•</span>
              <span>✓ Free forever</span>
            </div>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-hekma-navy mb-2">
              Matches Found!
            </h3>
            <p className="text-xs text-hekma-navy/70 max-w-xs mx-auto mb-6">
              Based on your responses, you qualify for 2 Phase III active trials for {conditionName} with study-related care provided at no cost.
            </p>
            <button
              onClick={handleReset}
              className="bg-hekma-navy text-white text-xs font-semibold px-6 py-2.5 rounded-xl hover:bg-hekma-pink transition-colors cursor-pointer"
            >
              View Matched Trials
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
