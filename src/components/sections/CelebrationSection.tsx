"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Flame, RefreshCw, ChevronDown, Sparkles, RotateCw } from "lucide-react";
import { SITE_CONFIG } from "@/config/content";
import { romanticAudio } from "@/lib/audio";
import CinematicVideo from "@/components/ui/CinematicVideo";

export default function CelebrationSection() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const [isBirthdayReached, setIsBirthdayReached] = useState(false);
  const [forceCelebration, setForceCelebration] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showLightBurst, setShowLightBurst] = useState(false);
  const [cakeAngle, setCakeAngle] = useState(0);

  // Target date computation for Asia/Kolkata (UTC+5:30)
  useEffect(() => {
    const targetTimestamp = new Date(SITE_CONFIG.dates.birthdayTarget).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const diff = targetTimestamp - now;

      if (diff <= 0) {
        setIsBirthdayReached(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setIsBirthdayReached(false);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeLeft({
          days: Math.max(0, days),
          hours: Math.max(0, hours),
          minutes: Math.max(0, minutes),
          seconds: Math.max(0, seconds),
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleBlowCandles = () => {
    if (!candlesBlown) {
      setCandlesBlown(true);
      setShowLightBurst(true);

      // Play soft whoosh and magical sparkle chimes
      if (romanticAudio) {
        romanticAudio.playCandleBlowPuff();
        setTimeout(() => {
          romanticAudio?.playWhisperChime();
        }, 300);
      }

      // Grand celebratory confetti choreography
      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.65 },
        colors: ["#E5C78A", "#C6A56A", "#D5A1A9", "#F4EDE1", "#461426"],
      });
      setTimeout(() => {
        confetti({
          particleCount: 70,
          angle: 60,
          spread: 55,
          origin: { x: 0.15, y: 0.7 },
          colors: ["#E5C78A", "#F4EDE1", "#D5A1A9"],
        });
        confetti({
          particleCount: 70,
          angle: 120,
          spread: 55,
          origin: { x: 0.85, y: 0.7 },
          colors: ["#E5C78A", "#F4EDE1", "#D5A1A9"],
        });
      }, 280);

      setTimeout(() => {
        setShowLightBurst(false);
      }, 1400);
    } else {
      setCandlesBlown(false);
      if (romanticAudio) {
        romanticAudio.playButtonFeedback();
      }
    }
  };

  const triggerExtraConfetti = () => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 60,
      origin: { x: 0 },
      colors: ["#C6A56A", "#D5A1A9", "#461426"],
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 60,
      origin: { x: 1 },
      colors: ["#C6A56A", "#D5A1A9", "#461426"],
    });
  };

  const showCelebrationMessage = isBirthdayReached || forceCelebration;

  const scrollToNext = () => {
    const nextEl = document.getElementById("surprises");
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="celebration"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#10090C] via-[#1d0710] to-[#14060c] text-[#F4EDE1] px-4 sm:px-6 py-20 sm:py-24"
    >
      {/* Radiant Golden Light Burst Overlay on Wish */}
      {showLightBurst && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-[#C6A56A] via-[#FFF9EB] to-[#D5A1A9] blur-3xl animate-light-burst" />
        </div>
      )}

      {/* Warm Ambient Candlelight Spotlight (Morphing Aurora Blob) */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-[#C6A56A]/15 via-[#461426]/20 to-transparent blur-[160px] morph-aurora-blob"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full text-center space-y-12 my-auto">
        {/* Section Header */}
        <div className="space-y-4">
          <p className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.35em] text-[#C6A56A]">
            CHAPTER 03 · THE BIRTHDAY CELEBRATION
          </p>

          <h2 className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-normal tracking-[0.05em] text-[#F4EDE1]">
            Happy Birthday, Aishani!
          </h2>

          <p className="mx-auto max-w-xl text-xs sm:text-sm font-sans font-light text-[#D5A1A9]/80 tracking-wide">
            December 29th — Celebrating your special day and the light you bring into the world.
          </p>
        </div>

        {/* MAIN CELEBRATION VISUAL: Birthday Cake Presentation Video (07-birthday-cake-presentation.mp4) */}
        <div className="mx-auto max-w-3xl">
          <div className="relative border border-[#C6A56A]/30 p-2 sm:p-3 bg-[#15060E] rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
            <CinematicVideo
              src="/videos/07-birthday-cake-presentation.mp4"
              poster="/videos/07-birthday-cake-presentation.jpg"
              aspectRatio="16/9"
              caption="The Birthday Cake Presentation · Stop-Motion Film"
              borderTreatment="none"
              rounded="lg"
              loop={true}
              autoPlay={true}
              muted={true}
            />
            <div className="pt-2 flex items-center justify-between text-[9px] font-serif uppercase tracking-[0.25em] text-[#C6A56A]/80 px-2">
              <span>CINEMATIC PRESENTATION · 07</span>
              <span>GOOGLE FLOW 3D STOP-MOTION</span>
            </div>
          </div>
        </div>

        {/* TIMEPIECE COUNTDOWN / CELEBRATION EXHIBIT */}
        <div className="mx-auto max-w-3xl border border-[#C6A56A]/30 bg-[#17060e]/90 p-5 sm:p-10 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md">
          {!showCelebrationMessage ? (
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-3 text-[10px] sm:text-xs font-serif uppercase tracking-[0.25em] text-[#C6A56A]">
                <span>✦</span>
                <span>COUNTDOWN TO YOUR SACRED DAY · ASIA/KOLKATA</span>
                <span>✦</span>
              </div>

              {/* Haute Horlogerie Timepiece Columns */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-2">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Minutes", value: timeLeft.minutes },
                  { label: "Seconds", value: timeLeft.seconds },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center border-r even:border-r-0 sm:even:border-r sm:last:border-r-0 border-[#C6A56A]/20 py-2 sm:py-4"
                  >
                    <span className="font-cormorant text-4xl sm:text-6xl font-light text-[#E5C78A] tracking-wider">
                      {String(item.value).padStart(2, "0")}
                    </span>
                    <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#D5A1A9]/70 font-sans">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] font-serif uppercase tracking-[0.2em] text-[#C6A56A]/60 pt-2">
                TARGET · 29 DECEMBER 2026 · 00:00:00 IST
              </p>
            </div>
          ) : (
            <div className="space-y-4 py-6 animate-fade-in text-center">
              <span className="text-3xl text-[#C6A56A]">✦</span>
              <h3 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#E5C78A] tracking-wide">
                Happy Birthday, Aishani!
              </h3>
              <p className="mx-auto max-w-xl text-sm font-sans font-light text-[#F4EDE1]/85 leading-relaxed">
                {SITE_CONFIG.celebrationSection.celebrationArrivalText}
              </p>
            </div>
          )}

          {/* Interactive Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pt-5 border-t border-[#C6A56A]/15">
            <button
              onClick={() => setForceCelebration(!forceCelebration)}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#C6A56A]/30 bg-[#210912]/80 px-4 py-1.5 text-xs font-serif uppercase tracking-[0.15em] text-[#F4EDE1] hover:border-[#C6A56A] hover:text-[#FFF9EB] transition-colors focus-visible:ring-1 focus-visible:ring-[#C6A56A]"
            >
              <RefreshCw className="h-3 w-3 text-[#C6A56A]" />
              <span>
                {forceCelebration ? "Back To Live Countdown" : "Preview Celebration Mode"}
              </span>
            </button>
            <button
              onClick={triggerExtraConfetti}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#C6A56A]/30 bg-[#210912]/80 px-4 py-1.5 text-xs font-serif uppercase tracking-[0.15em] text-[#E5C78A] hover:border-[#C6A56A] hover:text-white transition-colors focus-visible:ring-1 focus-visible:ring-[#C6A56A]"
            >
              <span>✦</span>
              <span>Burst Gold Confetti</span>
            </button>
          </div>
        </div>

        {/* MAKE A WISH & GOLDEN CANDLE CLOSE-UP INTERACTION (03-birthday-candle-closeup.mp4) */}
        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4">
          {/* Left: Golden Candle Close-Up Video */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-md border border-[#C6A56A]/30 p-2 bg-[#15060E] rounded-xl shadow-xl">
              <CinematicVideo
                src="/videos/03-birthday-candle-closeup.mp4"
                poster="/videos/03-birthday-candle-closeup.jpg"
                aspectRatio="16/9"
                caption="Golden Birthday Candles Close-up · Stop-Motion"
                borderTreatment="none"
                rounded="lg"
                loop={true}
                autoPlay={true}
                muted={true}
              />
              <div className="pt-2 flex items-center justify-between text-[9px] font-serif uppercase tracking-[0.2em] text-[#C6A56A]/70 px-1">
                <span>SCENE 03 · CANDLE CLOSE-UP</span>
                <span>FLICKERING CANDLELIGHT</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Cake & Make A Wish Button */}
          <div className="md:col-span-6 space-y-6 text-center md:text-left">
            <div>
              <span className="text-[10px] font-serif uppercase tracking-[0.25em] text-[#C6A56A]">
                INTERACTIVE CEREMONY
              </span>
              <h3 className="font-cormorant text-2xl sm:text-3xl text-[#F4EDE1] font-normal pt-1">
                Make A Sacred Birthday Wish
              </h3>
              <p className="font-serif italic text-sm text-[#D5A1A9] pt-1">
                {candlesBlown
                  ? SITE_CONFIG.celebrationSection.blownWishText
                  : SITE_CONFIG.celebrationSection.cakeSubtitle}
              </p>
            </div>

            {/* Clickable Cake Widget with Layered Candlelight & 3D Depth */}
            <div
              onClick={handleBlowCandles}
              className="group relative cursor-pointer overflow-hidden border border-[#C6A56A]/35 bg-gradient-to-b from-[#1a0812]/90 via-[#15060E]/95 to-[#10090C] p-6 transition-all duration-500 hover:border-[#E5C78A]/80 rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col items-center perspective-1000"
              style={{
                transform: `perspective(1000px) rotateY(${cakeAngle}deg)`,
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleBlowCandles();
              }}
              aria-label="Click to blow out or light candles"
            >
              {/* Warm Volumetric Candlelight Illumination */}
              {!candlesBlown && (
                <div
                  className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-48 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(229,199,138,0.28)_0%,rgba(213,161,169,0.1)_45%,transparent_75%)] blur-xl transition-opacity duration-700"
                  aria-hidden="true"
                />
              )}

              {/* Subtle Golden Sparkle Motes Above Candles */}
              {!candlesBlown && (
                <div className="pointer-events-none relative flex gap-8 mb-1 opacity-80" aria-hidden="true">
                  <span className="h-1 w-1 rounded-full bg-[#E5C78A] animate-ping" />
                  <span className="h-1 w-1 rounded-full bg-[#F4EDE1] animate-pulse" />
                  <span className="h-1 w-1 rounded-full bg-[#E5C78A] animate-ping" />
                </div>
              )}

              {/* Candle Flames */}
              <div className="relative z-10 flex gap-6 mb-1">
                {[0, 1, 2].map((idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    {!candlesBlown ? (
                      <div className="relative flex flex-col items-center animate-flicker">
                        <div className="absolute -inset-2 rounded-full bg-[#E5C78A]/35 blur-md" />
                        <div className="relative h-5 w-2.5 rounded-full bg-gradient-to-t from-[#C6A56A] via-[#E5C78A] to-[#FFFDF5] shadow-[0_0_16px_rgba(229,199,138,0.95)]" />
                        <Flame className="relative h-3 w-3 text-[#E5C78A] -mt-1" />
                      </div>
                    ) : (
                      <div className="h-6 w-3 flex flex-col items-center justify-end relative">
                        <span className="text-[11px] text-[#D5A1A9]/75 italic animate-smoke-rise font-serif">~</span>
                        <div className="h-1.5 w-1 bg-[#461426] rounded-full" />
                      </div>
                    )}
                    <div className="h-6 w-2 rounded-t-sm bg-gradient-to-b from-[#F4EDE1] via-[#D5A1A9] to-[#C6A56A] shadow-inner" />
                  </div>
                ))}
              </div>

              {/* Cake Top Tier with Scalloped Gold Icing Trim */}
              <div className="relative z-10 h-10 w-34 rounded-t-md bg-gradient-to-b from-[#FAF5EB] via-[#F4EDE1] to-[#E7D8C3] border-t-2 border-[#E5C78A] shadow-md flex items-center justify-around px-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#461426]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6A56A]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#461426]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6A56A]" />
              </div>
              {/* Cake Middle Tier */}
              <div className="relative z-10 h-10 w-46 bg-gradient-to-b from-[#54192e] via-[#461426] to-[#340d1b] border-t border-[#E5C78A]/60 shadow-lg flex items-center justify-center">
                <span className="font-serif text-[10px] font-bold tracking-[0.28em] text-[#E5C78A] uppercase drop-shadow-sm">
                  AISHANI
                </span>
              </div>
              {/* Cake Base */}
              <div className="relative z-10 h-12 w-56 bg-gradient-to-b from-[#2b0b18] via-[#210912] to-[#15050b] border-b-2 border-[#C6A56A] shadow-xl flex items-center justify-center">
                <span className="text-[10px] font-serif tracking-[0.22em] text-[#E5C78A]">
                  29 · 12 · 2026
                </span>
              </div>
              {/* Metallic Gold Cake Pedestal Plate */}
              <div className="relative z-10 h-2.5 w-64 rounded-b-full metallic-gold-ribbon shadow-[0_8px_20px_rgba(0,0,0,0.8)] -mt-0.5" />
            </div>

            {/* 3D Cake Rotation Control */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => setCakeAngle((prev) => (prev + 12) % 36 || -12)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/40 bg-[#15060E] px-4 py-1.5 text-[11px] font-serif uppercase tracking-wider text-[#E5C78A] hover:border-[#E5C78A] cursor-pointer btn-magnetic-hover"
              >
                <RotateCw className="h-3 w-3" />
                <span>Rotate 3D Cake</span>
              </button>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleBlowCandles}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C6A56A] bg-gradient-to-r from-[#461426] to-[#210912] px-6 py-2.5 text-xs font-serif uppercase tracking-[0.2em] text-[#F4EDE1] shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:ring-1 focus-visible:ring-[#C6A56A]"
              >
                <Flame className="h-3.5 w-3.5 text-[#C6A56A]" />
                <span>
                  {candlesBlown
                    ? "Click To Re-Light Candles"
                    : "Make A Wish & Blow Out Candles"}
                </span>
              </button>

              {/* REVEALED BIRTHDAY WISH BLESSING CARD */}
              {candlesBlown && (
                <div className="p-4 border border-[#C6A56A]/40 bg-[#16060F]/95 rounded-xl shadow-2xl backdrop-blur-md animate-fade-in space-y-2 border-l-4 border-l-[#C6A56A]">
                  <div className="flex items-center gap-2 text-[#C6A56A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="text-[10px] font-serif uppercase tracking-[0.25em]">
                      WISH INSCRIBED IN THE STARS
                    </span>
                  </div>
                  <p className="font-cormorant text-base sm:text-lg text-[#F4EDE1] italic leading-snug">
                    &ldquo;Your wish is whispered to the stars, Aishani. May the year ahead bring you endless joy, peace, and everything you hope for.&rdquo;
                  </p>
                  <p className="text-[10px] font-sans text-[#D5A1A9]/80 uppercase tracking-widest pt-1">
                    With warm birthday wishes · {SITE_CONFIG.names.sender}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 text-center pt-8">
        <button
          onClick={scrollToNext}
          className="inline-flex flex-col items-center gap-1 text-[10px] font-serif uppercase tracking-[0.25em] text-[#D5A1A9]/60 hover:text-[#C6A56A] transition-colors focus-visible:outline-none"
        >
          <span>Chapter 04 · Little Surprises</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}