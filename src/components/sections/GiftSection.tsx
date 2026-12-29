"use client";

import React, { useState } from "react";
import { Heart, Sparkles, RefreshCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "@/config/content";
import { romanticAudio } from "@/lib/audio";
import CinematicVideo from "@/components/ui/CinematicVideo";

export default function GiftSection() {
  const [isOpened, setIsOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [showHugAnimation, setShowHugAnimation] = useState(false);
  const gift = SITE_CONFIG.finalGift;

  const handleOpenGift = () => {
    if (!isOpened && !isOpening) {
      setIsOpening(true);

      // Play triumphant romantic gift fanfare
      if (romanticAudio) {
        romanticAudio.playGiftFanfare();
      }

      // Grand fireworks confetti explosion with gold, cream & wine
      const count = 240;
      const defaults = {
        origin: { y: 0.62 },
        colors: ["#E5C78A", "#C6A56A", "#D5A1A9", "#F4EDE1", "#461426"],
      };

      function fire(particleRatio: number, opts: confetti.Options) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, { spread: 35, startVelocity: 60 });
      fire(0.2, { spread: 70 });
      fire(0.35, { spread: 110, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 130, startVelocity: 30, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 130, startVelocity: 50 });

      // Reveal opened state after lid-lift animation
      setTimeout(() => {
        setIsOpening(false);
        setIsOpened(true);
      }, 650);
    }
  };

  const handleResetGift = () => {
    setIsOpened(false);
  };

  const triggerVirtualHug = () => {
    setShowHugAnimation(true);
    if (romanticAudio) {
      romanticAudio.playCinematicSweep();
      setTimeout(() => {
        romanticAudio?.playWhisperChime();
      }, 350);
    }
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.7 },
      colors: ["#fb7185", "#C6A56A", "#fff", "#461426"],
    });

    setTimeout(() => {
      setShowHugAnimation(false);
    }, 5500);
  };

  return (
    <section
      id="gift"
      className="relative min-h-screen w-full bg-[#10090C] px-4 py-24 sm:py-32 text-[#F4EDE1] overflow-hidden"
    >
      {/* Overhead Dramatic Antique Spotlight & Finale Aurora */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          isOpened || isOpening ? "aurora-backdrop opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[700px] w-full max-w-4xl bg-[radial-gradient(ellipse_at_top,_rgba(198,165,106,0.14)_0%,_transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(70,20,38,0.35)_0%,_transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-5xl space-y-12 sm:space-y-16 text-center">
        {/* Curatorial Header */}
        <div className="space-y-4">
          <div className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-1 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em] text-[#C6A56A] uppercase font-sans">
            <span>EPILOGUE</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>CHAPTER 07</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>THE FINAL SURPRISE</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F4EDE1]">
            {gift.sectionHeading}
          </h2>

          <p className="mx-auto max-w-xl text-xs sm:text-sm md:text-base font-serif italic text-[#D5A1A9]/80 leading-relaxed px-4">
            {!isOpened
              ? `“${gift.sectionSubtitle}”`
              : "“Wishing you joy, strength, and bright days ahead, today and always.”"}
          </p>

          <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C6A56A]/50 to-transparent" />
        </div>

        {/* 3D VELVET PEDESTAL & GIFT CONTAINER */}
        <div className="relative mx-auto max-w-4xl py-4 space-y-10">
          {!isOpened ? (
            /* CLOSED GIFT: Video 05 (Penguins Opening Box Wide) + Velvet Pedestal */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left: 05-gift-opening-couple-wide.mp4 */}
              <div className="md:col-span-6 flex flex-col items-center">
                <div className="w-full max-w-md border border-[#C6A56A]/30 p-2 bg-[#15060E] rounded-xl shadow-2xl">
                  <CinematicVideo
                    src="/videos/05-gift-opening-couple-wide.mp4"
                    poster="/videos/05-gift-opening-couple-wide.jpg"
                    aspectRatio="16/9"
                    caption="Penguins Opening Gift Box · Wide Shot"
                    borderTreatment="none"
                    rounded="lg"
                    loop={true}
                    autoPlay={true}
                    muted={true}
                  />
                  <div className="pt-2 flex items-center justify-between text-[9px] font-serif uppercase tracking-[0.2em] text-[#C6A56A]/75 px-1">
                    <span>FIGURE 05 · STOP-MOTION FILM</span>
                    <span>BIRTHDAY GIFT KEEPSAKE</span>
                  </div>
                </div>
              </div>

              {/* Right: 3D Velvet Pedestal Box & Unwrap Button */}
              <div className="md:col-span-6 flex flex-col items-center space-y-6">
                <div
                  onClick={handleOpenGift}
                  className="group relative flex h-56 w-56 sm:h-64 sm:w-64 cursor-pointer flex-col items-center justify-center transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A56A]"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") handleOpenGift();
                  }}
                  aria-label="Unwrap your birthday surprise"
                >
                  {/* Velvet Pedestal Underneath with Contact Ambient Occlusion */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-8 w-56 rounded-full bg-black/90 blur-md" />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-52 rounded-sm border border-[#E5C78A]/45 bg-gradient-to-r from-[#12050a] via-[#2b0b18] to-[#12050a] shadow-[inset_0_1px_1px_rgba(255,245,220,0.25)]" />

                  {/* Shimmering Specular Rim Aura */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#E5C78A]/14 via-[#D5A1A9]/10 to-[#461426]/25 blur-xl group-hover:scale-110 transition-transform duration-500" />

                  {/* PBR Gift Box Lid with Anisotropic Gold Bow & Lid-Lift */}
                  <div
                    className={`relative z-20 flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-2 ${
                      isOpening ? "animate-gift-lid-lift" : ""
                    }`}
                  >
                    {/* Sculpted Anisotropic Metallic Bow */}
                    <div className="flex items-center -mb-2 z-30 drop-shadow-[0_4px_8px_rgba(0,0,0,0.75)]">
                      <div className="h-6 w-7 rounded-full border border-[#FFF3CC]/70 bg-[radial-gradient(circle_at_30%_30%,#fff6d6_0%,#e5c78a_40%,#8f6b2e_100%)] shadow-inner -rotate-12" />
                      <div className="h-4.5 w-4.5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#e5c78a_45%,#6e501c_100%)] border border-[#FFF3CC] z-10 -mx-1.5 shadow-md" />
                      <div className="h-6 w-7 rounded-full border border-[#FFF3CC]/70 bg-[radial-gradient(circle_at_30%_30%,#fff6d6_0%,#e5c78a_40%,#8f6b2e_100%)] shadow-inner rotate-12" />
                    </div>

                    {/* PBR Velvet Box Lid with Top Specular Edge */}
                    <div className="relative h-12 w-48 rounded-t-sm border border-[#E5C78A]/65 bg-gradient-to-br from-[#5a1a31] via-[#3b0e1e] to-[#16050c] shadow-[0_10px_24px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,245,220,0.3)] flex items-center justify-center overflow-hidden">
                      <div className="h-full w-7 bg-[linear-gradient(90deg,#7a5a21_0%,#e5c78a_30%,#fff6d6_50%,#c6a56a_72%,#6e501c_100%)] border-x border-[#FFF3CC]/55 shadow-inner" />
                    </div>
                  </div>

                  {/* Glowing Interior Light During Lid Lift */}
                  {isOpening && (
                    <div className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 z-15 h-20 w-40 rounded-full bg-[#E5C78A]/65 blur-xl animate-pulse" />
                  )}

                  {/* PBR Velvet Box Body with Directional Key Light & AO */}
                  <div className="relative z-10 -mt-0.5 h-32 w-44 rounded-b-sm border border-t-0 border-[#C6A56A]/70 bg-[linear-gradient(135deg,#54182d_0%,#340c1a_48%,#13040a_100%)] shadow-[0_24px_45px_rgba(0,0,0,0.9),inset_0_4px_10px_rgba(0,0,0,0.65)] flex items-center justify-center overflow-hidden">
                    <div className="h-full w-7 bg-[linear-gradient(90deg,#7a5a21_0%,#e5c78a_30%,#fff6d6_50%,#c6a56a_72%,#6e501c_100%)] border-x border-[#FFF3CC]/55 shadow-inner" />
                    <div className="absolute top-1/2 left-0 right-0 h-6 -translate-y-1/2 bg-[linear-gradient(180deg,#7a5a21_0%,#e5c78a_30%,#fff6d6_50%,#c6a56a_72%,#6e501c_100%)] border-y border-[#FFF3CC]/55 shadow-inner" />
                    <div className="relative z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF3CC]/85 bg-[radial-gradient(circle_at_30%_30%,#461426_0%,#1c060e_70%,#0b0205_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,246,214,0.4)]">
                      <span className="font-serif text-[11px] font-semibold text-[#FFF3CC]">A</span>
                    </div>
                  </div>
                </div>

                {/* Unwrap Button */}
                <button
                  onClick={handleOpenGift}
                  className="group relative inline-flex min-h-[48px] items-center gap-3 border border-[#C6A56A] bg-[#210912] px-8 py-3 text-xs sm:text-sm font-sans tracking-[0.25em] text-[#F4EDE1] uppercase shadow-[0_10px_35px_rgba(0,0,0,0.6)] transition-all duration-300 hover:bg-[#461426] hover:border-[#F4EDE1] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A56A]"
                >
                  <Sparkles className="h-4 w-4 text-[#C6A56A] transition-transform group-hover:rotate-45" />
                  <span>UNWRAP YOUR SURPRISE</span>
                  <Sparkles className="h-4 w-4 text-[#C6A56A] transition-transform group-hover:-rotate-45" />
                </button>
              </div>
            </div>
          ) : (
            /* OPENED SURPRISE: Video 08 (Heart Emerging Close-Up) + Dedicated Letter */
            <div className="space-y-8 animate-fade-in">
              {/* Grand Stop-Motion Finale: 08-gift-opening-heart-closeup.mp4 */}
              <div className="mx-auto max-w-xl border border-[#C6A56A]/40 p-2 sm:p-3 bg-[#15060E] rounded-xl shadow-[0_30px_90px_rgba(0,0,0,0.95)]">
                <CinematicVideo
                  src="/videos/08-gift-opening-heart-closeup.mp4"
                  poster="/videos/08-gift-opening-heart-closeup.jpg"
                  aspectRatio="16/9"
                  caption="Glowing Heart Emerges From The Box · Grand Finale"
                  borderTreatment="none"
                  rounded="lg"
                  loop={true}
                  autoPlay={true}
                  muted={true}
                  priority={true}
                />
                <div className="pt-2 flex items-center justify-between text-[9px] font-serif uppercase tracking-[0.25em] text-[#C6A56A]/80 px-2">
                  <span>FIGURE 08 · GRAND FINALE SURPRISE</span>
                  <span>GLOWING HEART CLOSE-UP</span>
                </div>
              </div>

              {/* Curatorial Inscribed Plaque */}
              <div className="mx-auto max-w-2xl border border-[#C6A56A]/40 bg-[#15060E] p-5 sm:p-14 text-center shadow-[0_30px_90px_rgba(0,0,0,0.95)] space-y-6">
                <div className="inline-block border-b border-[#C6A56A]/20 pb-2 text-[10px] sm:text-[11px] tracking-[0.3em] text-[#C6A56A] uppercase font-sans">
                  BIRTHDAY DEDICATION
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl text-[#F4EDE1] font-normal">
                  {gift.openedHeading}
                </h3>

                <div className="space-y-4 font-serif text-sm sm:text-lg text-[#F4EDE1]/85 leading-relaxed italic">
                  {gift.messageBody.map((paragraph, idx) => (
                    <p key={idx}>&ldquo;{paragraph}&rdquo;</p>
                  ))}
                </div>

                <div className="pt-6 border-t border-[#C6A56A]/20 space-y-2">
                  <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C6A56A]">
                    {gift.signoff}
                  </p>
                  <p className="font-handwriting text-3xl sm:text-4xl text-[#F4EDE1] font-bold">
                    {gift.senderName}
                  </p>
                  <p className="text-[10px] text-[#D5A1A9]/60 font-sans tracking-widest pt-1">
                    29 DECEMBER 2026 · HAPPY BIRTHDAY, AISHANI
                  </p>
                </div>

                {/* Re-wrap Button */}
                <div className="pt-3">
                  <button
                    onClick={handleResetGift}
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#C6A56A]/30 bg-[#10090C] px-4 py-1.5 text-xs font-serif text-[#D5A1A9] hover:text-[#C6A56A] hover:border-[#C6A56A] transition-colors"
                  >
                    <RefreshCcw className="h-3 w-3" />
                    <span>Re-wrap the surprise</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: CSS-BASED PENGUIN VIRTUAL HUG CARD */}
          <div className="mx-auto max-w-lg border border-[#C6A56A]/25 bg-[#15060E]/90 p-4 sm:p-6 rounded-xl shadow-xl text-center space-y-4">
            <div className="flex items-center justify-between border-b border-[#C6A56A]/15 pb-2 text-[10px] font-serif uppercase tracking-[0.25em] text-[#C6A56A]">
              <span>PENGUIN LOVE ATELIER</span>
              <span>VIRTUAL HUG</span>
            </div>

            <p className="font-serif italic text-sm text-[#F4EDE1]/90">
              Whenever you need warmth or a reminder of how fiercely you are adored:
            </p>

            <button
              onClick={triggerVirtualHug}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A56A] bg-gradient-to-r from-[#461426] via-[#2b0818] to-[#210912] px-6 py-2.5 text-xs font-serif uppercase tracking-[0.2em] text-[#F4EDE1] shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <Heart className="h-4 w-4 fill-[#C6A56A] text-[#C6A56A] animate-pulse" />
              <span>Receive A Warm Penguin Hug</span>
            </button>

            {/* Hug Animation Modal / Float */}
            {showHugAnimation && (
              <div className="mt-4 p-5 border border-[#C6A56A]/50 bg-gradient-to-b from-[#210912] to-[#15060E] rounded-xl animate-fade-in space-y-3 shadow-2xl border-l-4 border-l-[#C6A56A]">
                <div className="flex items-center justify-center gap-4 py-2">
                  {/* Sender Penguin Avatar */}
                  <div className="flex flex-col items-center">
                    <span className="text-4xl animate-penguin-float inline-block">🐧</span>
                    <span className="text-[9px] font-sans uppercase text-[#C6A56A] font-semibold mt-1">
                      {SITE_CONFIG.names.sender} (Bow Tie &amp; Pin)
                    </span>
                  </div>

                  <span className="text-3xl text-[#C6A56A] animate-pulse">❤️</span>

                  {/* Aishani Penguin Avatar */}
                  <div className="flex flex-col items-center">
                    <span className="text-4xl animate-penguin-tilt inline-block">🐧</span>
                    <span className="text-[9px] font-sans uppercase text-[#D5A1A9] font-semibold mt-1">
                      Aishani (Ribbon &amp; Flower)
                    </span>
                  </div>
                </div>

                <p className="font-handwriting text-2xl sm:text-3xl text-[#F4EDE1] font-bold">
                  Sending you a warm birthday hug from Dada!
                </p>
                <p className="text-xs font-serif italic text-[#D5A1A9] leading-relaxed max-w-md mx-auto">
                  &ldquo;Wishing you endless happiness, confidence, and bright moments on your special day, Aishani.&rdquo;
                </p>
              </div>
            )}
          </div>
        </div>

        {/* CLOSING COLOPHON & ATELIER EMBLEM */}
        <div className="pt-16 sm:pt-20 border-t border-[#C6A56A]/20 space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A56A]/50 bg-[#15060E] text-[#C6A56A]">
            <span className="font-serif text-sm font-semibold">A</span>
          </div>

          <h4 className="font-serif text-2xl sm:text-3xl font-normal text-[#F4EDE1]">
            {gift.closingCard}
          </h4>

          <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#C6A56A] font-sans">
            {gift.closingSubtitle}
          </p>

          <p className="text-[10px] text-[#D5A1A9]/60 font-serif italic pt-1 max-w-md mx-auto">
            &ldquo;{gift.footerSignature}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}