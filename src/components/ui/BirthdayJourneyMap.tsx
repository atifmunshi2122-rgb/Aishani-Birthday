"use client";

import React from "react";
import { Compass, Check } from "lucide-react";

export interface JourneyStop {
  id: string;
  label: string;
  targetId?: string;
  onSelect?: () => void;
}

interface BirthdayJourneyMapProps {
  stops: JourneyStop[];
  activeSection: string;
  visitedIds: string[];
  onNavigate: (stop: JourneyStop) => void;
}

export default function BirthdayJourneyMap({
  stops,
  activeSection,
  visitedIds,
  onNavigate,
}: BirthdayJourneyMapProps) {
  const visitedCount = stops.filter((s) => visitedIds.includes(s.id)).length;
  const progressPct = stops.length > 0 ? Math.round((visitedCount / stops.length) * 100) : 0;

  return (
    <nav
      aria-label="Birthday Journey Map"
      className="fixed bottom-4 left-4 z-40 hidden md:flex flex-col gap-2 rounded-2xl border border-[#C6A56A]/35 bg-[#12070C]/90 p-3 shadow-[0_15px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl max-w-[230px]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#C6A56A]/20 pb-1.5">
        <span className="flex items-center gap-1.5 text-[9px] font-serif uppercase tracking-[0.22em] text-[#E5C78A]">
          <Compass className="h-3 w-3 text-[#C6A56A]" />
          <span>Journey Map</span>
        </span>
        <span className="text-[9px] font-sans tracking-wider text-[#D5A1A9]">
          {visitedCount}/{stops.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-[#210912]">
        <div
          className="h-full bg-gradient-to-r from-[#C6A56A] to-[#E5C78A] transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ol className="relative space-y-1 pl-2">
        {/* Golden Thread World Connection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[7px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#E5C78A]/65 via-[#C6A56A]/45 to-[#E5C78A]/20"
        />
        {stops.map((stop, idx) => {
          const isCurrent = stop.targetId === activeSection;
          const isVisited = visitedIds.includes(stop.id);
          return (
            <li key={stop.id} className="relative flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  isCurrent
                    ? "bg-[#E5C78A] shadow-[0_0_8px_rgba(229,199,138,0.9)]"
                    : isVisited
                    ? "bg-[#C6A56A]"
                    : "bg-[#C6A56A]/35"
                }`}
              />
              <button
                type="button"
                onClick={() => onNavigate(stop)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-[10px] font-serif tracking-wide transition-colors cursor-pointer ${
                  isCurrent
                    ? "bg-[#461426] text-[#E5C78A] font-semibold"
                    : isVisited
                    ? "text-[#F4EDE1]/85 hover:bg-[#210912]"
                    : "text-[#D5A1A9]/65 hover:bg-[#210912] hover:text-[#F4EDE1]"
                }`}
              >
                <span className="truncate">
                  {idx + 1}. {stop.label}
                </span>
                {isVisited && <Check className="h-2.5 w-2.5 shrink-0 text-[#C6A56A]" />}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
