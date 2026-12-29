"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sparkles, Calendar } from "lucide-react";
import { SITE_CONFIG } from "@/config/content";

export default function StoryTimeline() {
  const isDev = process.env.NODE_ENV === "development";
  const events = SITE_CONFIG.timeline.filter((item) => isDev || !item.isPlaceholder);
  const chapterNumerals = ["I", "II", "III", "IV", "V", "VI"];
  const [visibleIds, setVisibleIds] = useState<string[]>([]);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-timeline-id");
          if (entry.isIntersecting && id) {
            setVisibleIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(itemRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [events.length]);

  return (
    <section
      id="story"
      className="relative min-h-screen w-full bg-[#10090C] px-4 py-24 sm:py-32 text-[#F4EDE1] overflow-hidden"
    >
      {/* Background Ambient Vignettes */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(70,20,38,0.3)_0%,_transparent_65%)]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-5xl bg-[radial-gradient(ellipse_at_bottom,_rgba(198,165,106,0.08)_0%,_transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-4xl space-y-16 sm:space-y-20">
        {/* Curatorial Chapter Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-1 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em] text-[#C6A56A] uppercase font-sans">
            <span>MEMOIR</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>CHAPTER 05 (PART II)</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>MILESTONES</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F4EDE1]">
            Chapters &amp; Milestones
          </h2>

          <p className="mx-auto max-w-xl text-xs sm:text-sm md:text-base font-serif italic text-[#D5A1A9]/80 leading-relaxed px-4">
            &ldquo;Every friendship has a beginning. Ours started with one unexpected message.&rdquo;
          </p>

          <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C6A56A]/50 to-transparent" />
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative">
          {/* Continuous Fine Antique Gold Thread */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-8 w-[1px] -translate-x-1/2 bg-gradient-to-b from-[#C6A56A]/10 via-[#C6A56A]/60 to-[#C6A56A]/10" />

          {/* Chapters */}
          <div className="space-y-12 sm:space-y-16">
            {events.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isMilestone = item.id === "birthday-celebration";
              const chapterNum = chapterNumerals[idx] || `${idx + 1}`;
              const displayDate = item.date || item.dateStr;
              const isVisible = visibleIds.length === 0 || visibleIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  data-timeline-id={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  className={`relative flex flex-col sm:flex-row items-start transition-all duration-700 ${
                    isEven ? "sm:flex-row-reverse" : ""
                  } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} gap-6 sm:gap-12`}
                >
                  {/* Antique Roman Chapter Stop Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#C6A56A]/60 bg-[#10090C] text-[#C6A56A] shadow-[0_0_15px_rgba(198,165,106,0.25)] z-20">
                    <span className="font-serif text-xs sm:text-sm tracking-wider font-semibold">
                      {chapterNum}
                    </span>
                  </div>

                  {/* Chapter Plaque Content */}
                  <div className="ml-12 sm:ml-0 w-[calc(100%-3rem)] sm:w-[calc(50%-2.5rem)]">
                    <div
                      className={`relative overflow-hidden p-6 sm:p-8 transition-all duration-500 ${
                        isMilestone
                          ? "border border-[#C6A56A] bg-[#210912]/95 shadow-[0_20px_60px_rgba(198,165,106,0.18)]"
                          : "border border-[#C6A56A]/20 bg-[#15060E]/90 shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:border-[#C6A56A]/45"
                      }`}
                    >
                      {/* Milestone Gold Leaf Corner Accent */}
                      {isMilestone && (
                        <>
                          <div className="absolute top-0 right-0 border-t-2 border-r-2 border-[#C6A56A] h-5 w-5" />
                          <div className="absolute bottom-0 left-0 border-b-2 border-l-2 border-[#C6A56A] h-5 w-5" />

                          {/* Stamped Golden Chapter Header */}
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 border-b border-[#C6A56A]/30 pb-2">
                            <span className="flex items-center gap-1.5 text-[9px] sm:text-[10px] tracking-[0.25em] text-[#C6A56A] uppercase font-sans font-semibold">
                              <Sparkles className="h-3 w-3 text-[#C6A56A]" />
                              BIRTHDAY MILESTONE
                            </span>
                            <span className="font-sans text-[10px] tracking-widest text-[#D5A1A9] uppercase">
                              {displayDate || SITE_CONFIG.dates.birthdayDisplay}
                            </span>
                          </div>
                        </>
                      )}

                      {/* Ordinary Chapter Meta */}
                      {!isMilestone && (
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 border-b border-[#C6A56A]/15 pb-2 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-sans">
                          <span className="text-[#C6A56A]">
                            CHAPTER {chapterNum} · {item.year}
                          </span>
                          <span className="text-[#D5A1A9]/60">
                            {item.isPlaceholder ? "DEV PLACEHOLDER" : item.tag}
                          </span>
                        </div>
                      )}

                      {/* Optional Timeline Photo */}
                      {item.image && (
                        <div className="mb-4 overflow-hidden border border-[#C6A56A]/25 bg-black p-1.5">
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.caption || item.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, 400px"
                              loading="lazy"
                            />
                          </div>
                          {item.caption && (
                            <p className="pt-2 text-center font-serif text-xs italic text-[#D5A1A9]/80">
                              {item.caption}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Chapter Title */}
                      <h3
                        className={`font-serif text-xl sm:text-2xl font-normal mb-3 ${
                          isMilestone ? "text-[#F4EDE1]" : "text-[#F4EDE1]/95"
                        }`}
                      >
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm font-sans leading-relaxed text-[#F4EDE1]/80 mb-4 font-light">
                        {item.description}
                      </p>

                      {/* Pull-Quote Plaque */}
                      {item.quote && (
                        <div
                          className={`border-l-2 p-3 sm:p-4 italic font-serif text-xs sm:text-[13px] leading-relaxed ${
                            isMilestone
                              ? "border-[#C6A56A] bg-[#10090C]/60 text-[#F4EDE1]"
                              : "border-[#C6A56A]/40 bg-[#10090C]/40 text-[#D5A1A9]"
                          }`}
                        >
                          &ldquo;{item.quote}&rdquo;
                        </div>
                      )}

                      {/* Subtle Date Stamping */}
                      {displayDate && (
                        <div className="mt-4 flex items-center justify-end gap-1.5 text-[10px] sm:text-[11px] text-[#C6A56A]/75 font-sans tracking-widest uppercase">
                          <Calendar className="h-3 w-3 text-[#C6A56A]" />
                          <span>{displayDate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Curator's Epilogue Inscription Plaque */}
        <div className="border border-[#C6A56A]/30 bg-[#15060E] p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.3em] uppercase text-[#C6A56A]/60 font-sans">
            BIRTHDAY CHRONICLE
          </div>
          <p className="pt-3 font-serif text-base sm:text-xl md:text-2xl text-[#F4EDE1] font-normal leading-relaxed">
            &ldquo;{SITE_CONFIG.dates.relationshipMilestoneText}&rdquo;
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D5A1A9]/80 font-serif">
            <span>{SITE_CONFIG.meta.title}</span>
            <span className="text-[#C6A56A]">·</span>
            <span>{SITE_CONFIG.dates.birthdayDisplay}</span>
            <span className="text-[#C6A56A]">·</span>
            <span className="font-handwriting text-lg sm:text-xl text-[#C6A56A]">
              With Best Wishes, {SITE_CONFIG.names.sender}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
