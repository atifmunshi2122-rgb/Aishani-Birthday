"use client";

import React from "react";

const BUTTERFLIES = [
  { left: "14%", top: "22%", delay: "0s", color: "#E5C78A" },
  { left: "78%", top: "28%", delay: "2.4s", color: "#B8A3C7" },
  { left: "48%", top: "16%", delay: "4.1s", color: "#D5A1A9" },
];

export default function ButterflyJourney() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {BUTTERFLIES.map((bf, idx) => (
        <div
          key={idx}
          className="absolute animate-butterfly opacity-75"
          style={{ left: bf.left, top: bf.top, animationDelay: bf.delay }}
        >
          <svg
            width="28"
            height="22"
            viewBox="0 0 28 22"
            fill="none"
            className="drop-shadow-[0_0_8px_rgba(229,199,138,0.6)]"
          >
            <path
              d="M14 11 C9 2, 1 3, 2 10 C3 15, 9 14, 14 12 C9 14, 4 19, 8 21 C11 22, 13 17, 14 13 Z"
              fill={bf.color}
              fillOpacity="0.82"
              stroke="#F4EDE1"
              strokeWidth="0.6"
            />
            <path
              d="M14 11 C19 2, 27 3, 26 10 C25 15, 19 14, 14 12 C19 14, 24 19, 20 21 C17 22, 15 17, 14 13 Z"
              fill={bf.color}
              fillOpacity="0.82"
              stroke="#F4EDE1"
              strokeWidth="0.6"
            />
            <line x1="14" y1="6" x2="14" y2="17" stroke="#F4EDE1" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}
