"use client";

import React, { useRef } from "react";
import { CATEGORIES, CategoryData } from "@/data/conditions-data";

interface CanvasBodySequenceProps {
  activeCategory?: string | null;
  onSelectCategory?: (categoryId: string) => void;
  onOpenCategory?: (category: CategoryData) => void;
}

export default function CanvasBodySequence({
  activeCategory = null,
  onSelectCategory,
  onOpenCategory,
}: CanvasBodySequenceProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeCategoryData = CATEGORIES.find((c) => c.id === activeCategory);
  const activeVideoSrc = activeCategoryData?.videoSrc || "/videos/full_body_idle.mp4";

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (!video || !video.duration) return;
    const loopStart = Math.max(0, video.duration - 1.0);
    if (video.currentTime >= video.duration - 0.08) {
      video.currentTime = loopStart;
      video.play().catch(() => {});
    }
  };

  return (
    <div className="relative w-full h-full min-h-screen bg-transparent overflow-hidden select-none">
      {/* AI Video — Transparent Container with Direct Video Feathered Edge Mask */}
      <div
        onClick={() => activeCategoryData && onOpenCategory?.(activeCategoryData)}
        className={`absolute inset-0 z-10 ${activeCategoryData ? "cursor-pointer" : ""}`}
      >
        <video
          key={activeVideoSrc}
          ref={videoRef}
          src={activeVideoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          style={{
            imageRendering: "-webkit-optimize-contrast" as any,
            filter: "contrast(1.18) brightness(0.92)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 100%)",
            maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 100%)",
          }}
          className="w-full h-full object-cover object-center transform-gpu will-change-transform transition-all duration-700"
        />
      </div>

      {/* Interactive Category Hotspots */}
      <div className="absolute inset-0 z-30">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onOpenCategory?.(cat)}
            onMouseEnter={() => onSelectCategory?.(cat.id)}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full cursor-pointer focus:outline-hidden"
            style={{ left: `${cat.hotspot.x}%`, top: `${cat.hotspot.y}%` }}
            aria-label={`Inspect ${cat.name}`}
          />
        ))}
      </div>
    </div>
  );
}
