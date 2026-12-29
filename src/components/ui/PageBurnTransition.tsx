"use client";

import React from "react";
import { WorldTransitionType } from "@/lib/animations";

interface WorldTransitionOverlayProps {
  active: boolean;
  transitionType: WorldTransitionType;
  worldCode?: string;
  worldTitle?: string;
}

const EMBER_SPARKS = [
  { left: "18%", top: "24%", delay: "0ms" },
  { left: "32%", top: "68%", delay: "60ms" },
  { left: "48%", top: "18%", delay: "110ms" },
  { left: "64%", top: "74%", delay: "40ms" },
  { left: "78%", top: "30%", delay: "90ms" },
  { left: "86%", top: "58%", delay: "140ms" },
];

export default function WorldTransitionOverlay({
  active,
  transitionType,
  worldCode,
  worldTitle,
}: WorldTransitionOverlayProps) {
  if (!active) return null;

  const animationClass =
    transitionType === "circular-iris"
      ? "transition-circular-iris"
      : transitionType === "page-burn"
      ? "animate-page-burn-mask"
      : transitionType === "liquid-gold"
      ? "transition-liquid-gold"
      : transitionType === "cinematic-freeze"
      ? "transition-cinematic-freeze"
      : transitionType === "camera-push"
      ? "transition-camera-push"
      : transitionType === "particle-rebuild"
      ? "transition-particle-rebuild"
      : transitionType === "golden-sweep"
      ? "transition-golden-sweep"
      : "animate-portal-sweep";

  return (
    <div
      key={`${transitionType}-${worldCode || "world"}`}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[65] flex flex-col items-center justify-center overflow-hidden bg-[#10090C]/95 backdrop-blur-xl ${animationClass}`}
    >
      {/* Golden Portal / Iris Ring */}
      {(transitionType === "golden-portal" ||
        transitionType === "circular-iris" ||
        transitionType === "particle-rebuild" ||
        transitionType === "golden-sweep") && (
        <div className="pointer-events-none absolute h-80 w-80 sm:h-[26rem] sm:w-[26rem] rounded-full border border-[#E5C78A]/45 shadow-[0_0_80px_rgba(229,199,138,0.25)] animate-ping" />
      )}
      {/* Glass Shatter Reveal Shards */}
      {transitionType === "glass-shatter" && (
        <>
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#E5C78A]/50 bg-gradient-to-br from-[#210912]/90 via-[#15060E]/95 to-transparent animate-shard-left"
            style={{ clipPath: "polygon(0 0, 100% 0, 82% 52%, 100% 100%, 0 100%)" }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#E5C78A]/50 bg-gradient-to-bl from-[#210912]/90 via-[#15060E]/95 to-transparent animate-shard-right"
            style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%, 14% 48%)" }}
          />
        </>
      )}

      {/* Cinematic Freeze Frame Letterbox Bars */}
      {transitionType === "cinematic-freeze" && (
        <>
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-12 sm:h-16 bg-black border-b border-[#C6A56A]/35" />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 sm:h-16 bg-black border-t border-[#C6A56A]/35" />
        </>
      )}

      {/* Warm Golden Edge Glow for Page Burn */}
      {transitionType === "page-burn" && (
        <>
          <div className="pointer-events-none absolute inset-0 border-[6px] border-[#E5C78A]/40 shadow-[inset_0_0_90px_rgba(229,199,138,0.35)]" />
          <div className="pointer-events-none hidden sm:block absolute inset-0">
            {EMBER_SPARKS.map((spark, i) => (
              <span
                key={i}
                className="absolute h-2 w-2 rounded-full bg-[#E5C78A] shadow-[0_0_14px_rgba(229,199,138,0.95)] animate-ping"
                style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }}
              />
            ))}
          </div>
        </>
      )}

      {/* Spotlight / Portal Core */}
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#E5C78A]/25 via-[#461426]/40 to-transparent blur-3xl" />

      {worldCode && (
        <p className="relative z-10 text-xs font-sans uppercase tracking-[0.35em] text-[#C6A56A]">
          {worldCode}
        </p>
      )}
      {worldTitle && (
        <h2 className="relative z-10 mt-2 font-cormorant text-4xl sm:text-6xl text-[#F4EDE1] foil-shimmer-gold">
          {worldTitle}
        </h2>
      )}
    </div>
  );
}
