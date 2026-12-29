"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircle, HelpCircle, ArrowRight, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "@/config/content";
import { romanticAudio } from "@/lib/audio";
import CinematicVideo from "@/components/ui/CinematicVideo";

interface PasswordScreenProps {
  onUnlockSuccess: () => void;
}

export default function PasswordScreen({ onUnlockSuccess }: PasswordScreenProps) {
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const triggerCelebration = () => {
    setIsUnlocked(true);

    if (romanticAudio) {
      romanticAudio.playUnlockChime();
    }

    const count = 180;
    const defaults = {
      origin: { y: 0.6 },
      colors: ["#C6A56A", "#D5A1A9", "#F4EDE1", "#461426", "#39DDE0", "#FF65A6"],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.3, { spread: 60, startVelocity: 45 });
    fire(0.2, { spread: 100 });
    fire(0.35, { spread: 120, decay: 0.91, scalar: 0.8 });
    fire(0.15, { spread: 140, startVelocity: 35 });

    setTimeout(() => {
      onUnlockSuccess();
    }, 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || isLoading || isUnlocked) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        triggerCelebration();
      } else {
        setError(data.error || "That secret key didn't work. Please try again.");
      }
    } catch {
      setError("Network or server connection issue. Please try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-x-hidden bg-[#0A0310] text-[#F4EDE1] px-4 sm:px-6 pt-10 pb-8 lg:py-0 select-none">
      {/* Background Film Grain */}
      <div className="pointer-events-none absolute inset-0 bg-film-grain opacity-40 z-0" />

      {/* Ambient Rose Petals Background Video */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-30">
        <CinematicVideo
          src="/videos/02-rose-petals-background.mp4"
          poster="/videos/02-rose-petals-background.jpg"
          aspectRatio="auto"
          className="h-full w-full object-cover"
          videoClassName="h-full w-full object-cover scale-105"
          loop={true}
          autoPlay={true}
          muted={true}
          borderTreatment="none"
          rounded="none"
          vignette={true}
          overlayGradient={true}
          showControls={false}
        />
      </div>

      {/* Dramatic Atmosphere Vignette */}
      <div
        className="pointer-events-none absolute -top-40 left-1/3 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#875BFF]/20 via-[#461426]/20 to-transparent blur-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-[600px] w-[600px] rounded-full bg-[#E8C77D]/10 blur-[180px]"
        aria-hidden="true"
      />

      {/* Golden Expanding Shockwave upon Unlock */}
      {isUnlocked && (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
          <div className="h-44 w-44 rounded-full bg-gradient-to-tr from-[#E8C77D] via-[#F4EDE1] to-[#FF65A6] opacity-80 blur-2xl animate-[ping_1.8s_ease-out_forwards]" />
        </div>
      )}

      {/* Main Asymmetrical Editorial Container */}
      <div className="relative z-10 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Editorial Art Column (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-7 text-left">
          {/* Chapter Metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[10px] sm:text-xs font-sans uppercase tracking-[0.3em] text-[#E8C77D] font-bold">
              CHAPTER 01 · THE SECRET
            </span>
            <span className="h-[1px] w-12 bg-[#E8C77D]/30" />
            <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#D5A1A9]">
              AISHANI&apos;S BIRTHDAY WORLD
            </span>
          </div>

          {/* Grand Headline */}
          <div className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[0.03em] leading-[1.08] text-[#F4EDE1]">
              A Little Surprise Awaits You,{" "}
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#F4EDE1] via-[#E8C77D] to-[#FF65A6]">
                Aishani.
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base font-sans font-normal leading-relaxed text-[#F4EDE1]/80">
              Someone special has prepared a personalized birthday world just for you.
              Enter the secret password shared with you to unlock your surprise.
            </p>
          </div>

          {/* Framed Fine Art Vignette (1:1 Original Proportions) */}
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0310] shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <Image
              src="/photos/aishani-04.jpg"
              alt="Aishani's Birthday World"
              fill
              unoptimized
              className="object-contain"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0310]/65 via-transparent to-transparent" />

            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.2em] text-[#E8C77D] font-bold">
              <span>PLATE 01 · CELEBRATION</span>
              <span>29 · 12 · 2026</span>
            </div>
          </div>
        </div>

        {/* Right Haute Couture Unlock Column (5 cols on desktop) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#1C0E28]/95 via-[#140A1E]/95 to-[#0A0310]/98 border border-white/[0.08] p-5 sm:p-9 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] backdrop-blur-2xl space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#E8C77D] font-bold">
                PRIVATE ACCESS
              </p>
              <h2 className="font-serif text-2xl font-bold tracking-wide text-[#F4EDE1] mt-0.5">
                The Secret Key
              </h2>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#E8C77D]/40 bg-[#E8C77D]/10 shadow-inner">
              <span className="text-sm font-serif text-[#E8C77D]">✦</span>
            </div>
          </div>

          {/* SECRET PHRASE UNLOCK FORM */}
          <div className="pt-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter your secret password"
                    disabled={isLoading || isUnlocked}
                    className="w-full rounded-2xl border border-white/15 bg-[#0B0410] px-4 py-3 text-xs sm:text-sm font-sans tracking-wider text-[#F4EDE1] placeholder:text-white/30 focus:border-[#E8C77D] focus:outline-none focus:ring-1 focus:ring-[#E8C77D]/40 transition-all"
                    aria-label="Secret password"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-2xl bg-rose-950/70 p-3 text-xs text-[#F4EDE1] border border-rose-500/40 animate-shake"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span className="font-sans leading-relaxed">{error}</span>
                </div>
              )}

              {/* Unlock Button */}
              <button
                type="submit"
                disabled={isLoading || isUnlocked || !password.trim()}
                className="group relative flex w-full min-h-[44px] items-center justify-center overflow-hidden rounded-2xl border border-[#E8C77D]/60 bg-gradient-to-r from-[#875BFF] via-[#FF65A6] to-[#E8C77D] px-6 py-2.5 text-xs font-sans uppercase tracking-[0.2em] text-[#130B20] font-bold shadow-lg transition-all duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#130B20]" />
                      <span>Unlocking Sanctuary...</span>
                    </>
                  ) : isUnlocked ? (
                    <>
                      <span className="text-[#130B20]">✦</span>
                      <span>Welcome, Aishani</span>
                    </>
                  ) : (
                    <>
                      <span>Unlock Your Surprise</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 text-[#130B20]" />
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>

          {/* Hint Citation */}
          <div className="pt-2 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="inline-flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-[0.2em] text-[#D5A1A9] hover:text-[#E8C77D] transition-colors focus-visible:outline-none cursor-pointer"
            >
              <HelpCircle className="h-3 w-3" />
              <span>{showHint ? "Hide Footnote" : "Footnote · Need A Hint?"}</span>
            </button>

            {showHint && (
              <p className="mt-3 text-xs italic text-[#E8C77D] bg-black/60 p-3 rounded-xl border border-white/10 font-sans animate-fade-in leading-relaxed text-left">
                {SITE_CONFIG.passwordProtection.hint}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Atelier Fine Print */}
      <div className="relative z-10 mt-8 lg:mt-0 lg:absolute lg:bottom-6 lg:left-0 lg:right-0 text-center px-2">
        <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#D5A1A9]/40">
          Crafted with best wishes by Atif for Aishani · 29 December 2026
        </p>
      </div>
    </div>
  );
}
