"use client";

import React, { useState } from "react";
import { Film, Printer, RotateCcw } from "lucide-react";
import { SITE_CONFIG } from "@/config/content";
import { LanguageCode, UI_TRANSLATIONS } from "@/lib/preferences";

export default function BirthdayCreditsSection({ language = "en" }: { language?: LanguageCode }) {
  const t = UI_TRANSLATIONS[language];
  const [creditKey, setCreditKey] = useState(0);

  const realPhotos = SITE_CONFIG.gallery.photos.filter((p) => !p.isPlaceholder);
  const printablePhotos =
    realPhotos.length > 0 ? realPhotos : SITE_CONFIG.gallery.photos.slice(0, 2);

  const handlePrintStorybook = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleReplayCredits = () => {
    setCreditKey((prev) => prev + 1);
  };

  return (
    <>
      {/* SCREEN: CINEMATIC BIRTHDAY END CREDITS */}
      <section
        id="credits"
        className="relative w-full border-t border-[#C6A56A]/25 bg-gradient-to-b from-[#10090C] via-[#15060E] to-[#0B0408] px-4 py-24 sm:py-28 text-[#F4EDE1] overflow-hidden print:hidden"
      >
        <div className="relative z-10 mx-auto max-w-3xl text-center space-y-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.3em] text-[#C6A56A] uppercase font-sans">
              <Film className="h-3.5 w-3.5 text-[#C6A56A]" />
              <span>END CREDITS · FINALE</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#F4EDE1]">
              {t.creditsHeading}
            </h2>
          </div>

          {/* Cinematic Credits Viewport */}
          <div className="relative overflow-hidden border border-[#C6A56A]/30 bg-[#0D0408]/90 px-6 py-10 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
            <div key={creditKey} className="space-y-7 animate-credits-roll">
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C6A56A]">
                  STARRING
                </p>
                <p className="mt-1 font-cormorant text-3xl sm:text-4xl text-[#F4EDE1]">
                  {SITE_CONFIG.names.recipient}
                </p>
                <p className="text-xs font-serif italic text-[#D5A1A9]/80">
                  {SITE_CONFIG.dates.birthdayDisplay} · {SITE_CONFIG.dates.timezone}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C6A56A]">
                  CREATED &amp; PRESENTED BY
                </p>
                <p className="mt-1 font-cormorant text-2xl sm:text-3xl text-[#E5C78A]">
                  {SITE_CONFIG.names.sender}
                </p>
                <p className="text-xs font-serif italic text-[#D5A1A9]/80">
                  Good Friend &amp; Older Brother (Dada)
                </p>
              </div>

              <div className="mx-auto max-w-md space-y-2 border-y border-[#C6A56A]/20 py-4">
                <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C6A56A]">
                  BIRTHDAY BLESSING
                </p>
                <p className="font-serif italic text-sm text-[#F4EDE1]/85 leading-relaxed">
                  &ldquo;{SITE_CONFIG.specialMessages.quote?.text}&rdquo;
                </p>
              </div>

              <div>
                <p className="font-serif text-sm italic text-[#D5A1A9]">
                  {language === "bn" ? "শুভেচ্ছান্তে," : SITE_CONFIG.loveLetter.closing}
                </p>
                <p className="font-handwriting text-3xl text-[#E5C78A] mt-1">
                  {language === "bn" ? "আতিফ (দাদা)" : SITE_CONFIG.names.sender}
                </p>
              </div>
            </div>
          </div>

          {/* Actions: Replay Credits & Printable A4 Storybook PDF */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReplayCredits}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A56A]/45 bg-[#15060E] px-5 py-2.5 text-xs font-serif uppercase tracking-[0.18em] text-[#E5C78A] hover:border-[#E5C78A] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Credits</span>
            </button>

            <button
              type="button"
              onClick={handlePrintStorybook}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5C78A] bg-[#461426] px-6 py-2.5 text-xs font-serif uppercase tracking-[0.18em] text-[#F4EDE1] hover:brightness-115 transition-all cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 text-[#E5C78A]" />
              <span>Print / Save Storybook (A4 PDF)</span>
            </button>
          </div>
        </div>
      </section>

      {/* PRINT-ONLY A4 STORYBOOK LAYOUT */}
      <article className="hidden print:block bg-white text-[#1a0b12] p-8 space-y-8 font-serif">
        <header className="border-b-2 border-[#C6A56A] pb-4 text-center space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7a5c28]">
            {SITE_CONFIG.dates.birthdayDisplay} · {SITE_CONFIG.dates.timezone}
          </p>
          <h1 className="text-3xl font-bold">{SITE_CONFIG.meta.title}</h1>
          <p className="text-sm italic text-[#461426]">
            Prepared for {SITE_CONFIG.names.recipient} by {SITE_CONFIG.names.sender} (Dada)
          </p>
        </header>

        {/* Approved Birthday Wishes */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold border-b border-[#C6A56A]/40 pb-1">
            Birthday Wishes
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {SITE_CONFIG.specialMessages.wishes.map((wish) => (
              <div key={wish.id} className="border border-[#C6A56A]/50 p-3">
                <h3 className="font-semibold text-sm">{wish.title}</h3>
                <p className="text-xs italic mt-1">{wish.message}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Personal Birthday Letter */}
        <section className="space-y-3 break-inside-avoid">
          <h2 className="text-xl font-semibold border-b border-[#C6A56A]/40 pb-1">
            {SITE_CONFIG.loveLetter.envelopeTitle}
          </h2>
          <p className="font-semibold text-sm">{SITE_CONFIG.loveLetter.salutation}</p>
          {SITE_CONFIG.loveLetter.paragraphs.map((p, i) => (
            <p key={i} className="text-xs leading-relaxed">
              {p}
            </p>
          ))}
          <p className="text-xs italic border-l-2 border-[#C6A56A] pl-3">
            {SITE_CONFIG.loveLetter.birthdayWish}
          </p>
          <div className="pt-2 text-right text-sm">
            <p>{SITE_CONFIG.loveLetter.closing}</p>
            <p className="font-bold text-base">{SITE_CONFIG.loveLetter.signature}</p>
          </div>
        </section>

        {/* Selected Photographs */}
        <section className="space-y-3 break-before-page">
          <h2 className="text-xl font-semibold border-b border-[#C6A56A]/40 pb-1">
            Birthday Storybook Plates
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {printablePhotos.map((photo) => (
              <div key={photo.id} className="border border-[#C6A56A]/50 p-2 break-inside-avoid">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-auto max-h-64 object-contain"
                />
                <p className="mt-2 font-semibold text-xs">{photo.title}</p>
                {photo.caption && <p className="text-[11px] italic">{photo.caption}</p>}
              </div>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
