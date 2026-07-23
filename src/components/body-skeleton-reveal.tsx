"use client";

import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES, CategoryData } from "@/data/conditions-data";

interface BodySkeletonRevealProps {
  activeCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
  onOpenCategory: (category: CategoryData) => void;
}

export default function BodySkeletonReveal({
  activeCategory,
  onSelectCategory,
  onOpenCategory,
}: BodySkeletonRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: -999, y: -999 });
  const smoothPointerRef = useRef({ x: -999, y: -999 });
  const radiusRef = useRef({ current: 0, target: 220 });
  const frameIdRef = useRef<number | null>(null);
  const isPointerInsideRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updateFrame = () => {
      const container = containerRef.current;
      if (!container) {
        frameIdRef.current = requestAnimationFrame(updateFrame);
        return;
      }

      const rect = container.getBoundingClientRect();

      let targetX = pointerRef.current.x;
      let targetY = pointerRef.current.y;

      // If user isn't hovering directly over canvas but selected/hovered a category card on the content side,
      // smoothly spotlight that category's anatomical hotspot on the standing body canvas!
      if (!isPointerInsideRef.current && activeCategory) {
        const catObj = CATEGORIES.find((c) => c.id === activeCategory);
        if (catObj) {
          targetX = (catObj.hotspot.x / 100) * rect.width;
          targetY = (catObj.hotspot.y / 100) * rect.height;
          radiusRef.current.target = 240;
        }
      } else if (!isPointerInsideRef.current) {
        // Resting center-chest spotlight
        targetX = rect.width * 0.48;
        targetY = rect.height * 0.35;
        radiusRef.current.target = 200;
      } else {
        radiusRef.current.target = 220;
      }

      if (smoothPointerRef.current.x === -999) {
        smoothPointerRef.current.x = targetX;
        smoothPointerRef.current.y = targetY;
      } else {
        smoothPointerRef.current.x += (targetX - smoothPointerRef.current.x) * 0.14;
        smoothPointerRef.current.y += (targetY - smoothPointerRef.current.y) * 0.14;
      }

      radiusRef.current.current += (radiusRef.current.target - radiusRef.current.current) * 0.12;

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
  }, [activeCategory]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    isPointerInsideRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    isPointerInsideRef.current = true;
  };

  const handlePointerLeave = () => {
    isPointerInsideRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full h-[580px] sm:h-[660px] lg:h-[calc(100vh-6.5rem)] max-h-[840px] rounded-3xl overflow-hidden bg-[#0A1628] text-white select-none shadow-2xl border border-white/15 touch-none ${
        mounted ? "opacity-100" : "opacity-0"
      } transition-opacity duration-700`}
      style={{
        ["--reveal-x" as any]: "-999px",
        ["--reveal-y" as any]: "-999px",
        ["--reveal-radius" as any]: "0px",
      }}
    >
      {/* 1. Base Layer (Full-Bleed bg-cover bg-center strictly inside right viewport) */}
      <div className="absolute inset-0 z-10 pointer-events-none select-none" aria-hidden="true">
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-95 animate-fade-scale"
          style={{ backgroundImage: `url('/images/Full_body_base.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-[#0A1628]/20" />
      </div>

      {/* 2. Reveal Layer (Full-Bleed bg-cover bg-center with reveal-mask strictly inside right viewport) */}
      <div className="absolute inset-0 z-20 pointer-events-none select-none reveal-mask" aria-hidden="true">
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-cover"
          style={{ backgroundImage: `url('/images/Full_body_reveal.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent" />
      </div>

      {/* 3. Tech Grid Overlay */}
      <div className="absolute inset-0 z-30 pointer-events-none tech-grid opacity-30" />

      {/* 4. Spotlight Glowing Circle Boundary */}
      <div
        className="absolute z-30 pointer-events-none rounded-full border border-cyan-400/50 shadow-[0_0_25px_rgba(34,211,238,0.3)] mix-blend-screen transition-opacity duration-300"
        style={{
          left: "var(--reveal-x)",
          top: "var(--reveal-y)",
          width: "calc(var(--reveal-radius) * 2)",
          height: "calc(var(--reveal-radius) * 2)",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* 5. Interactive Body Hotspots */}
      <div className="absolute inset-0 z-40">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onOpenCategory(cat)}
              onMouseEnter={() => onSelectCategory(cat.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-hidden"
              style={{ left: `${cat.hotspot.x}%`, top: `${cat.hotspot.y}%` }}
              aria-label={`Target ${cat.name}`}
            >
              {/* Pulse Ring */}
              <span
                className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
                  isSelected ? "bg-hekma-pink" : "bg-cyan-400"
                }`}
                style={{ width: "24px", height: "24px", margin: "-4px" }}
              />
              {/* Hotspot Dot */}
              <span
                className={`relative flex items-center justify-center w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                  isSelected
                    ? "bg-hekma-pink border-white shadow-[0_0_15px_#ED248F] scale-125"
                    : "bg-cyan-500/80 border-white/80 group-hover:scale-125 group-hover:bg-hekma-pink"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
              </span>

              {/* Tooltip Tag */}
              <span className="absolute left-1/2 -translate-x-1/2 top-7 whitespace-nowrap bg-black/85 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none shadow-lg">
                {cat.name} &rarr;
              </span>
            </button>
          );
        })}
      </div>

      {/* 6. Active Target Indicator Badge */}
      <div className="absolute bottom-5 left-5 right-5 z-40 bg-black/80 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-2xl flex items-center justify-between text-white pointer-events-none shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-hekma-pink animate-pulse" />
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
              Anatomical Target
            </div>
            <div className="text-xs font-bold truncate max-w-[200px]">
              {activeCategory
                ? CATEGORIES.find((c) => c.id === activeCategory)?.name
                : "Hover category cards to inspect skeleton"}
            </div>
          </div>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest bg-cyan-950/60 px-2 py-0.5 rounded-md border border-cyan-500/30 hidden sm:inline-block">
          Interactive Skeleton
        </span>
      </div>
    </div>
  );
}
