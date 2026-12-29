"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import CinematicVideo from "@/components/ui/CinematicVideo";
import StarFieldCanvas from "@/components/ambient/StarFieldCanvas";
import RosePetalsCanvas from "@/components/ambient/RosePetalsCanvas";
import { SITE_CONFIG } from "@/config/content";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [curtainsOpen, setCurtainsOpen] = useState<boolean>(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return false;
  });
  const [stage, setStage] = useState<number>(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return 3;
    }
    return 1;
  });
  const [isFadingOut, setIsFadingOut] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        setIsFadingOut(true);
        const tDone = setTimeout(onComplete, 400);
        timersRef.current.push(tDone);
      }, 2200);
      timersRef.current = [t];
      return () => {
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
      };
    }

    // Choreographed cinematic timeline
    const tCurtain = setTimeout(() => setCurtainsOpen(true), 220);
    const t2 = setTimeout(() => setStage(2), 1100);
    const t3 = setTimeout(() => setStage(3), 2400);
    const t4 = setTimeout(() => {
      setIsFadingOut(true);
      const t5 = setTimeout(onComplete, 900);
      timersRef.current.push(t5);
    }, 5400);

    timersRef.current = [tCurtain, t2, t3, t4];

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [onComplete]);

  const handleSkip = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setIsFadingOut(true);
    const t = setTimeout(onComplete, 300);
    timersRef.current.push(t);
  };

  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#10090C] px-6 text-center transition-opacity duration-1000 ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Film Grain */}
      <div className="pointer-events-none absolute inset-0 bg-film-grain opacity-40 z-10" />

      {/* Grand Theatre Velvet Curtains */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-y-0 left-0 z-40 w-1/2 border-r-2 border-[#C6A56A]/60 bg-gradient-to-r from-[#16040a] via-[#380d1d] to-[#210912] shadow-[15px_0_45px_rgba(0,0,0,0.9)] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          curtainsOpen ? "-translate-x-full" : "translate-x-0"
        }`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 18px, rgba(198,165,106,0.06) 36px, rgba(0,0,0,0.18) 54px)",
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-y-0 right-0 z-40 w-1/2 border-l-2 border-[#C6A56A]/60 bg-gradient-to-l from-[#16040a] via-[#380d1d] to-[#210912] shadow-[-15px_0_45px_rgba(0,0,0,0.9)] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          curtainsOpen ? "translate-x-full" : "translate-x-0"
        }`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 18px, rgba(198,165,106,0.06) 36px, rgba(0,0,0,0.18) 54px)",
        }}
      />

      {/* Layered Gold Particles & Floating Rose Petals */}
      <StarFieldCanvas particleCount={28} />
      <RosePetalsCanvas count={12} density="low" />

      {/* Ambient Rose Petals Video Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-28 mix-blend-screen filter saturate-125">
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
          showControls={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10090C] via-[#10090C]/60 to-[#10090C]" />
      </div>

      {/* Dramatic Volumetric Overhead Spotlight & Light Rays */}
      <div className="pointer-events-none absolute inset-0 volumetric-light-rays opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[780px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#E5C78A]/14 via-[#461426]/25 to-transparent blur-[160px]"
        aria-hidden="true"
      />

      {/* Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-5 right-5 sm:top-8 sm:right-8 z-50 flex min-h-[40px] items-center gap-2 rounded-full border border-[#C6A56A]/35 bg-black/55 px-4 sm:px-5 py-2 text-xs font-serif tracking-[0.2em] uppercase text-[#F4EDE1]/90 backdrop-blur-md transition-all hover:border-[#E5C78A] hover:text-white hover:bg-black/75 focus-visible:ring-1 focus-visible:ring-[#C6A56A] cursor-pointer"
      >
        <span>Skip Intro</span>
        <span className="text-[10px] text-[#C6A56A]">✦</span>
      </button>

      {/* Central Composition */}
      <div className="relative z-20 mx-auto max-w-3xl space-y-5 sm:space-y-7 flex flex-col items-center">
        {/* Animated Glowing Rose + Botanical Art Plate */}
        <div className="relative flex items-center justify-center">
          {/* Volumetric Backlight Behind Plate */}
          <div
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#461426]/55 via-[#D5A1A9]/20 to-[#E5C78A]/20 blur-3xl"
            aria-hidden="true"
          />

          {/* Floating Animated Glowing Rose Accent */}
          <div
            className={`pointer-events-none absolute -left-12 sm:-left-16 -bottom-4 z-30 h-20 w-20 sm:h-28 sm:w-28 transition-all duration-1000 ${
              stage >= 1 ? "opacity-90 scale-100" : "opacity-0 scale-75"
            }`}
            aria-hidden="true"
          >
            <Image
              src="/editorial/cinematic-rose.svg"
              alt=""
              fill
              className="object-contain animate-rose-breathe"
            />
          </div>

          <div
            className={`relative h-48 w-48 sm:h-64 sm:w-64 overflow-hidden rounded-sm border border-[#C6A56A]/45 shadow-[0_25px_70px_rgba(0,0,0,0.92)] transition-all duration-1000 ${
              stage >= 1
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-6"
            }`}
          >
            <Image
              src="/photos/aishani-05.jpg"
              alt={SITE_CONFIG.names.recipient}
              fill
              unoptimized
              className="object-contain"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10090C]/45 via-transparent to-transparent" />
          </div>
        </div>

        {/* Studio / Atelier Stamp */}
        <div
          className={`transition-all duration-1000 ${
            stage >= 1 ? "opacity-85 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <p className="text-[10px] sm:text-[11px] font-serif uppercase tracking-[0.35em] text-[#C6A56A]">
            A BIRTHDAY ATELIER · FOR {SITE_CONFIG.names.recipient.toUpperCase()}
          </p>
        </div>

        {/* Title Sequence */}
        <div className="space-y-3">
          <p
            className={`font-serif text-lg sm:text-2xl font-light tracking-[0.2em] uppercase text-[#F4EDE1] transition-all duration-1000 ${
              stage >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            A Little World Made Just For You
          </p>

          <h1
            className={`font-cormorant text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.12em] text-transparent bg-clip-text bg-gradient-to-r from-[#F4EDE1] via-[#E5C78A] to-[#D5A1A9] transition-all duration-1000 delay-200 drop-shadow-[0_4px_26px_rgba(198,165,106,0.38)] ${
              stage >= 3 ? "opacity-100 scale-100 animate-text-reveal" : "opacity-0 scale-95"
            }`}
          >
            {SITE_CONFIG.names.recipient.toUpperCase()}
          </h1>
        </div>

        {/* Director Note */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            stage >= 3 ? "opacity-80 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#C6A56A]/45" />
            <p className="text-xs font-serif tracking-[0.25em] uppercase text-[#D5A1A9]">
              Crafted For You · {SITE_CONFIG.names.sender}
            </p>
            <span className="h-[1px] w-10 bg-[#C6A56A]/45" />
          </div>
        </div>
      </div>
    </div>
  );
}
