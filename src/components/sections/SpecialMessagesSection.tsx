"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/content";

export default function SpecialMessagesSection() {
  const messages = SITE_CONFIG.specialMessages;

  return (
    <section
      id="messages"
      className="relative w-full bg-gradient-to-b from-[#14060c] via-[#170710] to-[#10090C] px-4 py-24 sm:py-32 text-[#F4EDE1] overflow-hidden"
    >
      {/* Subtle Ambient Radiance */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-full max-w-4xl bg-[radial-gradient(ellipse_at_top,_rgba(198,165,106,0.1)_0%,_transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-5xl space-y-12 sm:space-y-16 text-center">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.3em] text-[#C6A56A] uppercase font-sans">
            <span>{messages.sectionTag}</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>FOR {SITE_CONFIG.names.recipient.toUpperCase()}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F4EDE1]">
            {messages.heading}
          </h2>

          <p className="font-cormorant text-xl sm:text-2xl italic text-[#E5C78A]">
            {messages.openingGreeting}
          </p>

          <p className="mx-auto max-w-2xl text-sm sm:text-base font-sans font-light text-[#F4EDE1]/80 leading-relaxed pt-2">
            {messages.specialMessage}
          </p>

          <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C6A56A]/50 to-transparent" />
        </div>

        {/* Birthday Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
          {messages.wishes.map((wish) => (
            <div
              key={wish.id}
              className="group relative flex flex-col justify-between border border-[#C6A56A]/25 bg-[#15060E]/90 p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-all duration-500 hover:-translate-y-1 hover:border-[#C6A56A]/65"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#C6A56A]/15 pb-2">
                  <span className="text-[10px] font-sans tracking-[0.25em] text-[#C6A56A] uppercase">
                    {wish.label}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#C6A56A]/70 group-hover:text-[#C6A56A] transition-colors" />
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#F4EDE1] font-normal group-hover:text-[#E5C78A] transition-colors">
                  {wish.title}
                </h3>

                <p className="text-xs sm:text-sm font-sans font-light text-[#F4EDE1]/80 leading-relaxed">
                  {wish.message}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Optional Quote + Final Appreciation */}
        <div className="mx-auto max-w-3xl space-y-6 pt-2">
          {messages.quote?.text && (
            <blockquote className="border border-[#C6A56A]/30 bg-[#15060E]/80 px-6 py-6 sm:px-10 sm:py-8 shadow-xl">
              <p className="font-cormorant text-xl sm:text-2xl italic text-[#F4EDE1]/90 leading-relaxed">
                &ldquo;{messages.quote.text}&rdquo;
              </p>
              {messages.quote.attribution && (
                <footer className="mt-3 text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
                  {messages.quote.attribution}
                </footer>
              )}
            </blockquote>
          )}

          <p className="font-serif italic text-sm sm:text-base text-[#D5A1A9]/85">
            {messages.finalAppreciation}
          </p>
        </div>
      </div>
    </section>
  );
}
