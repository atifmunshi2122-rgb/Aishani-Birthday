"use client";

import React, { useEffect } from "react";
import { X, Check, Compass, RotateCcw, RefreshCcw } from "lucide-react";
import { BIRTHDAY_WORLDS } from "@/lib/worlds";

interface WorldsOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentWorldIndex: number;
  visitedWorlds: number[];
  onSelectWorld: (index: number) => void;
  onRestartJourney: () => void;
  onResetProgress: () => void;
}

export default function WorldsOverviewModal({
  isOpen,
  onClose,
  currentWorldIndex,
  visitedWorlds,
  onSelectWorld,
  onRestartJourney,
  onResetProgress,
}: WorldsOverviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All Birthday Worlds Overview"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto border border-[#C6A56A]/50 bg-[#14070E] p-6 sm:p-8 text-[#F4EDE1] shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#C6A56A]/25 pb-4">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.28em] text-[#C6A56A]">
              <Compass className="h-3.5 w-3.5" />
              <span>AISHANI&apos;S BIRTHDAY UNIVERSE</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F4EDE1]">All 6 Birthday Worlds</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close worlds overview"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A56A]/40 text-[#D5A1A9] hover:border-[#E5C78A] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BIRTHDAY_WORLDS.map((world) => {
            const isCurrent = world.index === currentWorldIndex;
            const isVisited = visitedWorlds.includes(world.index);
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => {
                  onSelectWorld(world.index);
                  onClose();
                }}
                className={`group flex flex-col justify-between border p-5 text-left transition-all cursor-pointer ${
                  isCurrent
                    ? "border-[#E5C78A] bg-[#2d0c1c] shadow-[0_0_24px_rgba(229,199,138,0.22)]"
                    : "border-[#C6A56A]/30 bg-[#180710] hover:border-[#E5C78A]/70 hover:bg-[#220a16]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.22em]">
                    <span className="text-[#C6A56A]">{world.code}</span>
                    {isCurrent ? (
                      <span className="text-[#E5C78A] font-semibold">ACTIVE</span>
                    ) : isVisited ? (
                      <span className="inline-flex items-center gap-1 text-[#D5A1A9]">
                        <Check className="h-3 w-3 text-[#C6A56A]" /> VISITED
                      </span>
                    ) : (
                      <span className="text-[#D5A1A9]/50">READY</span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl text-[#F4EDE1] group-hover:text-[#E5C78A]">
                    {world.title}
                  </h3>
                  <p className="text-xs font-serif italic text-[#D5A1A9]/80">{world.intro}</p>
                </div>

                <span className="mt-4 inline-block text-[10px] font-sans uppercase tracking-[0.2em] text-[#E5C78A]">
                  Enter World →
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C6A56A]/25 pt-4">
          <p className="text-xs font-sans text-[#D5A1A9]/80">
            {visitedWorlds.length} of {BIRTHDAY_WORLDS.length} worlds explored
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onRestartJourney();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/45 bg-[#210912] px-4 py-2 text-xs font-serif uppercase tracking-wider text-[#E5C78A] hover:bg-[#461426] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart Journey</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/30 bg-[#15060E] px-4 py-2 text-xs font-serif uppercase tracking-wider text-[#D5A1A9] hover:border-[#E5C78A] hover:text-white cursor-pointer"
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
