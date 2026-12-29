"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import CinematicIntro from "@/components/cinematic/CinematicIntro";
import PasswordScreen from "@/components/sections/PasswordScreen";
import WelcomeSection from "@/components/sections/WelcomeSection";
import MusicPlayer from "@/components/music/MusicPlayer";
import CustomCursor from "@/components/ui/CustomCursor";
import PersonalizationControls from "@/components/ui/PersonalizationControls";
import WorldsOverviewModal from "@/components/ui/WorldsOverviewModal";
import WorldTransitionOverlay from "@/components/ui/PageBurnTransition";
import { getWorldTransition, WorldTransitionType } from "@/lib/animations";
import RosePetalsCanvas from "@/components/ambient/RosePetalsCanvas";
import StarFieldCanvas from "@/components/ambient/StarFieldCanvas";
import { romanticAudio } from "@/lib/audio";
import {
  DEFAULT_PREFERENCES,
  VisitorPreferences,
  UI_TRANSLATIONS,
  loadPreferences,
  savePreferences,
  clearPreferences,
} from "@/lib/preferences";
import {
  BIRTHDAY_WORLDS,
  DEFAULT_WORLD_PROGRESS,
  WorldProgressState,
  loadWorldProgress,
  saveWorldProgress,
  clearWorldProgress,
} from "@/lib/worlds";
import {
  Lock,
  Menu,
  X,
  Play,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Compass,
  RotateCcw,
} from "lucide-react";

const WorldLoader = () => (
  <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#10090C] text-[#C6A56A]">
    <div className="flex flex-col items-center gap-3">
      <div className="h-10 w-10 rounded-full border border-[#C6A56A]/50 border-t-[#E5C78A] animate-spin" />
      <span className="text-[10px] font-serif uppercase tracking-[0.3em]">
        Opening World...
      </span>
    </div>
  </div>
);

const CelebrationSection = dynamic(() => import("@/components/sections/CelebrationSection"), {
  loading: WorldLoader,
});
const SpecialMessagesSection = dynamic(
  () => import("@/components/sections/SpecialMessagesSection"),
  { loading: WorldLoader }
);
const GallerySection = dynamic(() => import("@/components/sections/GallerySection"), {
  loading: WorldLoader,
});
const StoryTimeline = dynamic(() => import("@/components/sections/StoryTimeline"), {
  loading: WorldLoader,
});
const LoveLetterSection = dynamic(() => import("@/components/sections/LoveLetterSection"), {
  loading: WorldLoader,
});
const VoiceCinemaSection = dynamic(() => import("@/components/sections/VoiceCinemaSection"), {
  loading: WorldLoader,
});
const WishGardenSection = dynamic(() => import("@/components/sections/WishGardenSection"), {
  loading: WorldLoader,
});
const BirthdaySurpriseCenter = dynamic(
  () => import("@/components/sections/BirthdaySurpriseCenter"),
  { loading: WorldLoader }
);
const LittleSurprisesSection = dynamic(
  () => import("@/components/sections/LittleSurprisesSection"),
  { loading: WorldLoader }
);
const GiftSection = dynamic(() => import("@/components/sections/GiftSection"), {
  loading: WorldLoader,
});
const BirthdayCreditsSection = dynamic(
  () => import("@/components/sections/BirthdayCreditsSection"),
  { loading: WorldLoader }
);

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prefs, setPrefs] = useState<VisitorPreferences>(DEFAULT_PREFERENCES);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [worldsModalOpen, setWorldsModalOpen] = useState(false);

  const [worldProgress, setWorldProgress] = useState<WorldProgressState>(DEFAULT_WORLD_PROGRESS);
  const [worldReplayKey, setWorldReplayKey] = useState(0);
  const [transitionTarget, setTransitionTarget] = useState<number | null>(null);
  const [transitionType, setTransitionType] = useState<WorldTransitionType>("golden-portal");
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionSwitchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load saved local preferences, world progress, session, and intro state on mount
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json();
        setIsAuthenticated(Boolean(data.authenticated));
      } catch {
        setIsAuthenticated(false);
      }
    }

    const viewed = sessionStorage.getItem("aishani_intro_seen");
    const loadedPrefs = loadPreferences();
    const loadedProgress = loadWorldProgress();

    queueMicrotask(() => {
      if (viewed === "true") {
        setShowIntro(false);
      }
      setPrefs(loadedPrefs);
      setWorldProgress(loadedProgress);
    });

    checkSession();
  }, []);

  // Cleanup transition timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      if (transitionSwitchTimerRef.current) clearTimeout(transitionSwitchTimerRef.current);
    };
  }, []);

  // Apply preference side effects (SFX, Music, Theme, Motion)
  useEffect(() => {
    if (romanticAudio) {
      romanticAudio.setSfxEnabled(prefs.sfxEnabled);
      if (!prefs.musicEnabled && romanticAudio.getIsPlaying()) {
        romanticAudio.pause();
      }
    }
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", prefs.theme);
      document.documentElement.setAttribute(
        "data-motion",
        prefs.mode === "calm" || prefs.animationIntensity === "off" ? "reduced" : "normal"
      );
    }
  }, [prefs]);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem("aishani_intro_seen", "true");
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
    setMobileMenuOpen(false);
  };

  const handleUpdatePrefs = (patch: Partial<VisitorPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      savePreferences(next);
      return next;
    });
  };

  const handleResetPrefs = () => {
    const reset = clearPreferences();
    setPrefs(reset);
  };

  const handleUnlockSuccess = () => {
    setWorldProgress((prev) => {
      const next: WorldProgressState = {
        currentWorldIndex: 0,
        visitedWorlds: prev.visitedWorlds.includes(0) ? prev.visitedWorlds : [0, ...prev.visitedWorlds],
      };
      saveWorldProgress(next);
      return next;
    });
    setIsAuthenticated(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const handleLockSurprise = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setWorldProgress((prev) => {
      const next: WorldProgressState = { ...prev, currentWorldIndex: 0 };
      saveWorldProgress(next);
      return next;
    });
    setIsAuthenticated(false);
  };

  const isCalmOrOff = prefs.mode === "calm" || prefs.animationIntensity === "off";
  const isSubtle = prefs.animationIntensity === "subtle";
  const t = UI_TRANSLATIONS[prefs.language];

  const currentWorld = BIRTHDAY_WORLDS[worldProgress.currentWorldIndex] || BIRTHDAY_WORLDS[0];
  const progressPercent = Math.round(
    ((worldProgress.currentWorldIndex + 1) / BIRTHDAY_WORLDS.length) * 100
  );

  const navigateToWorld = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= BIRTHDAY_WORLDS.length) return;
    setMobileMenuOpen(false);

    if (romanticAudio) {
      romanticAudio.playButtonFeedback();
    }

    const applyWorldOnly = () => {
      setWorldProgress((prev) => {
        const nextVisited = prev.visitedWorlds.includes(targetIndex)
          ? prev.visitedWorlds
          : [...prev.visitedWorlds, targetIndex];
        const nextState: WorldProgressState = {
          currentWorldIndex: targetIndex,
          visitedWorlds: nextVisited,
        };
        saveWorldProgress(nextState);
        return nextState;
      });
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };

    const { type, durationMs, switchAtMs } = getWorldTransition(
      worldProgress.currentWorldIndex,
      targetIndex,
      isCalmOrOff
    );

    if (isCalmOrOff || durationMs === 0) {
      applyWorldOnly();
      setTransitionTarget(null);
      return;
    }

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    if (transitionSwitchTimerRef.current) clearTimeout(transitionSwitchTimerRef.current);
    setTransitionType(type);
    setTransitionTarget(targetIndex);
    transitionSwitchTimerRef.current = setTimeout(applyWorldOnly, switchAtMs);
    transitionTimerRef.current = setTimeout(() => {
      setTransitionTarget(null);
    }, durationMs);
  };

  const handleReplayCurrentWorld = () => {
    if (romanticAudio) romanticAudio.playButtonFeedback();
    setWorldReplayKey((prev) => prev + 1);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: isCalmOrOff ? "auto" : "smooth" });
    }
  };

  const handleRestartJourney = () => {
    navigateToWorld(0);
  };

  const handleResetProgress = () => {
    const reset = clearWorldProgress();
    setWorldProgress(reset);
    setWorldReplayKey((prev) => prev + 1);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <>
      {/* Desktop Custom Cursor (disabled in Calm/Reduced mode) */}
      {!isCalmOrOff && <CustomCursor />}

      {/* Cinematic Intro Experience */}
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}

      {/* Checking Authentication State */}
      {isAuthenticated === null ? (
        <div className="flex min-h-screen w-full items-center justify-center bg-[#10090C] text-[#F4EDE1]">
          <div className="flex flex-col items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center border border-[#C6A56A]/40 bg-[#15060E]">
              <div className="absolute inset-0 border border-[#C6A56A] animate-ping opacity-30" />
              <span className="font-serif text-sm text-[#C6A56A] font-semibold">A</span>
            </div>
            <p className="font-sans text-[10px] tracking-[0.3em] text-[#C6A56A] uppercase">
              ENTERING AISHANI&apos;S ATELIER...
            </p>
          </div>
        </div>
      ) : !isAuthenticated ? (
        /* Unauthenticated: Secret Password Screen */
        <>
          <StarFieldCanvas particleCount={25} />
          <RosePetalsCanvas count={14} density="low" />
          <PasswordScreen onUnlockSuccess={handleUnlockSuccess} />
        </>
      ) : (
        /* Authenticated: Progressive 6-World Experience */
        <main className="relative min-h-screen w-full overflow-x-hidden bg-[#10090C] text-[#F4EDE1] selection:bg-[#461426] selection:text-[#F4EDE1] print:bg-white print:text-[#1a0b12]">
          <div className="print:hidden">
            {/* World Journey Progress Hairline at Top */}
            <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
              <div
                className="h-full bg-gradient-to-r from-[#C6A56A] via-[#E2C974] to-[#C6A56A] shadow-[0_0_8px_rgba(198,165,106,0.8)] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Ambient background particles & petals */}
            {!isCalmOrOff && (
              <>
                <StarFieldCanvas particleCount={isSubtle ? 16 : 36} />
                <RosePetalsCanvas count={isSubtle ? 8 : 16} density={isSubtle ? "low" : "medium"} />
              </>
            )}

            {/* Coordinated World Transition Overlay (Portal, Iris, Page Burn, Sweep, Push, Rebuild) */}
            <WorldTransitionOverlay
              active={transitionTarget !== null}
              transitionType={transitionType}
              worldCode={transitionTarget !== null ? BIRTHDAY_WORLDS[transitionTarget]?.code : undefined}
              worldTitle={transitionTarget !== null ? BIRTHDAY_WORLDS[transitionTarget]?.title : undefined}
            />

            {/* Persistent Audio Player */}
            {prefs.musicEnabled && <MusicPlayer />}

            {/* Personalization Controls Drawer */}
            <PersonalizationControls
              isOpen={prefsOpen}
              onClose={() => setPrefsOpen(false)}
              prefs={prefs}
              onUpdate={handleUpdatePrefs}
              onReset={handleResetPrefs}
            />

            {/* All Worlds Overview Modal */}
            <WorldsOverviewModal
              isOpen={worldsModalOpen}
              onClose={() => setWorldsModalOpen(false)}
              currentWorldIndex={worldProgress.currentWorldIndex}
              visitedWorlds={worldProgress.visitedWorlds}
              onSelectWorld={navigateToWorld}
              onRestartJourney={handleRestartJourney}
              onResetProgress={handleResetProgress}
            />

            {/* Luxury Floating Navigation Bar */}
            <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#C6A56A]/20 bg-[#10090C]/85 backdrop-blur-2xl transition-all duration-300">
              <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-3 px-3 py-2.5 sm:px-6 sm:py-3 xl:px-8">
                {/* Logo / Monogram */}
                <button
                  onClick={() => navigateToWorld(0)}
                  className="flex shrink-0 items-center gap-2 sm:gap-2.5 text-left whitespace-nowrap focus-visible:ring-1 focus-visible:ring-[#C6A56A] p-0.5 sm:p-1 group cursor-pointer"
                  aria-label="Return to Welcome World"
                >
                  <div className="flex h-8 min-w-[40px] sm:h-9 sm:min-w-[44px] shrink-0 items-center justify-center rounded-sm border border-[#C6A56A]/60 bg-[#15060E] px-1.5 sm:px-2 text-[#C6A56A] shadow-sm transition-colors group-hover:border-[#C6A56A] group-hover:bg-[#210912]">
                    <span className="font-serif text-[10px] sm:text-[11px] font-semibold tracking-wider whitespace-nowrap">
                      A · 29
                    </span>
                  </div>
                  <div className="hidden sm:block whitespace-nowrap">
                    <span className="font-serif text-sm tracking-wide text-[#F4EDE1] group-hover:text-[#C6A56A] transition-colors sm:text-base">
                      {t.siteTitle}
                    </span>
                    <span className="hidden 2xl:inline-block ml-2 text-[9px] text-[#C6A56A]/70 font-sans uppercase tracking-[0.25em]">
                      · {currentWorld.code}
                    </span>
                  </div>
                </button>

                {/* Desktop 6-World Navigation */}
                <nav className="hidden xl:flex min-w-0 items-center gap-1 2xl:gap-1.5" aria-label="Birthday Worlds">
                  {BIRTHDAY_WORLDS.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => navigateToWorld(w.index)}
                      className={`relative shrink-0 whitespace-nowrap px-2.5 2xl:px-3 py-1.5 rounded-full text-[10px] 2xl:text-[11px] font-serif tracking-[0.1em] uppercase transition-all cursor-pointer ${
                        worldProgress.currentWorldIndex === w.index
                          ? "bg-[#C6A56A]/15 text-[#E8C77D] font-semibold border border-[#C6A56A]/40 shadow-[0_0_12px_rgba(198,165,106,0.25)]"
                          : "text-[#F4EDE1]/70 hover:text-[#F4EDE1] hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      <span>
                        0{w.index + 1} · {w.title.replace(" World", "")}
                      </span>
                    </button>
                  ))}
                </nav>

                {/* Right Controls */}
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <button
                    onClick={() => setWorldsModalOpen(true)}
                    className="flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C6A56A]/45 bg-[#15060E] px-2.5 sm:px-3 text-[11px] font-serif tracking-wider uppercase text-[#E5C78A] hover:border-[#E5C78A] hover:bg-[#210912] transition-colors cursor-pointer"
                    aria-label="View all worlds"
                    title="View All Worlds"
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Worlds</span>
                  </button>

                  <button
                    onClick={() => setPrefsOpen(true)}
                    className="flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C6A56A]/45 bg-[#15060E] px-2.5 sm:px-3 text-[11px] font-serif tracking-wider uppercase text-[#E5C78A] hover:border-[#E5C78A] hover:bg-[#210912] transition-colors cursor-pointer"
                    aria-label="Open experience preferences"
                    title="Experience Mode & Preferences"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Mode</span>
                  </button>

                  <button
                    onClick={handleReplayIntro}
                    className="hidden sm:flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C6A56A]/40 bg-[#15060E] px-3 text-[11px] font-serif tracking-wider uppercase text-[#C6A56A] hover:border-[#C6A56A] hover:bg-[#210912] transition-colors cursor-pointer"
                    aria-label="Replay prologue animation"
                    title="Replay prologue"
                  >
                    <Play className="h-3 w-3 shrink-0" />
                    <span className="hidden 2xl:inline">Prologue</span>
                  </button>

                  <button
                    onClick={handleLockSurprise}
                    className="flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C6A56A]/40 bg-[#15060E] px-2.5 sm:px-3 text-[11px] font-serif tracking-wider uppercase text-[#D5A1A9] hover:border-[#C6A56A] hover:text-[#F4EDE1] transition-colors cursor-pointer"
                    aria-label="Lock atelier website"
                    title="Lock website"
                  >
                    <Lock className="h-3 w-3 shrink-0 text-[#C6A56A]" />
                    <span className="hidden 2xl:inline">Lock</span>
                  </button>

                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="flex xl:hidden h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#C6A56A]/40 bg-[#15060E] text-[#F4EDE1] hover:border-[#C6A56A] transition-colors cursor-pointer"
                    aria-label="Toggle birthday worlds menu"
                    aria-expanded={mobileMenuOpen}
                  >
                    {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Mobile Dropdown World Directory */}
              {mobileMenuOpen && (
                <div className="xl:hidden border-t border-[#C6A56A]/20 bg-[#10090C]/98 px-5 py-5 space-y-2 animate-fade-in shadow-2xl backdrop-blur-3xl rounded-b-2xl">
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[#C6A56A] font-serif border-b border-[#C6A56A]/20 pb-2 font-semibold">
                    BIRTHDAY WORLDS ({worldProgress.currentWorldIndex + 1} / {BIRTHDAY_WORLDS.length})
                  </div>
                  {BIRTHDAY_WORLDS.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => navigateToWorld(w.index)}
                      className={`flex items-center w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-serif uppercase tracking-wider transition-colors ${
                        worldProgress.currentWorldIndex === w.index
                          ? "border border-[#C6A56A]/50 bg-[#210912] text-[#E8C77D] font-bold"
                          : "text-[#F4EDE1]/80 hover:text-[#C6A56A] hover:bg-[#15060E]"
                      }`}
                    >
                      {w.code} · {w.title}
                    </button>
                  ))}

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleReplayIntro();
                    }}
                    className="flex items-center w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-serif text-[#C6A56A] hover:bg-[#15060E] mt-1"
                  >
                    ▶ Replay Prologue Introduction
                  </button>
                </div>
              )}
            </header>

            {/* ACTIVE WORLD HEADER BANNER (World Progress + Title + Intro) */}
            <div className="relative z-20 mx-auto max-w-6xl px-4 pt-20 sm:pt-24">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C6A56A]/20 pb-3">
                <div className="space-y-0.5 text-left">
                  <p className="text-[10px] font-sans uppercase tracking-[0.28em] text-[#C6A56A]">
                    {currentWorld.code} OF 0{BIRTHDAY_WORLDS.length} · {currentWorld.subtitle}
                  </p>
                  <p className="text-xs font-serif italic text-[#D5A1A9]/85">{currentWorld.intro}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReplayCurrentWorld}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/35 bg-[#15060E] px-3 py-1 text-[10px] font-serif uppercase tracking-wider text-[#D5A1A9] hover:border-[#E5C78A] hover:text-[#F4EDE1] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Replay World</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorldsModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/35 bg-[#15060E] px-3 py-1 text-[10px] font-serif uppercase tracking-wider text-[#E5C78A] hover:border-[#E5C78A] cursor-pointer"
                  >
                    <Compass className="h-3 w-3" />
                    <span>All Worlds</span>
                  </button>
                </div>
              </div>
            </div>

            {/* PROGRESSIVELY REVEALED ACTIVE WORLD (ONLY 1 MOUNTED AT A TIME) */}
            <div key={`${currentWorld.id}-${worldReplayKey}`} className="animate-fade-in">
              {worldProgress.currentWorldIndex === 0 && (
                <WelcomeSection
                  onEnter={() => navigateToWorld(1)}
                  language={prefs.language}
                />
              )}

              {worldProgress.currentWorldIndex === 1 && (
                <>
                  <CelebrationSection />
                  <SpecialMessagesSection />
                </>
              )}

              {worldProgress.currentWorldIndex === 2 && (
                <>
                  <GallerySection />
                  <StoryTimeline />
                </>
              )}

              {worldProgress.currentWorldIndex === 3 && (
                <>
                  <LoveLetterSection />
                  <VoiceCinemaSection />
                </>
              )}

              {worldProgress.currentWorldIndex === 4 && (
                <>
                  <WishGardenSection />
                  <BirthdaySurpriseCenter />
                  <LittleSurprisesSection />
                </>
              )}

              {worldProgress.currentWorldIndex === 5 && <GiftSection />}
            </div>

            {/* WORLD-TO-WORLD NAVIGATION BAR */}
            <div className="relative z-20 border-t border-[#C6A56A]/25 bg-[#12060C]/95 px-4 py-8">
              <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigateToWorld(worldProgress.currentWorldIndex - 1)}
                  disabled={worldProgress.currentWorldIndex === 0}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A56A]/40 bg-[#15060E] px-5 py-2.5 text-xs font-serif uppercase tracking-[0.18em] text-[#D5A1A9] hover:border-[#E5C78A] hover:text-[#F4EDE1] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous World</span>
                </button>

                <button
                  type="button"
                  onClick={() => setWorldsModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A56A]/35 bg-[#15060E] px-4 py-2 text-[11px] font-serif uppercase tracking-[0.18em] text-[#C6A56A] hover:border-[#E5C78A] cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>View All Worlds</span>
                </button>

                {worldProgress.currentWorldIndex < BIRTHDAY_WORLDS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => navigateToWorld(worldProgress.currentWorldIndex + 1)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5C78A] bg-gradient-to-r from-[#461426] to-[#210912] px-6 py-2.5 text-xs font-serif uppercase tracking-[0.2em] text-[#F4EDE1] shadow-lg hover:brightness-115 transition-all cursor-pointer"
                  >
                    <span>Enter Next World</span>
                    <ChevronRight className="h-4 w-4 text-[#E5C78A]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRestartJourney}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5C78A] bg-gradient-to-r from-[#461426] to-[#210912] px-6 py-2.5 text-xs font-serif uppercase tracking-[0.2em] text-[#F4EDE1] shadow-lg hover:brightness-115 transition-all cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#E5C78A]" />
                    <span>Restart Journey</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* WORLD 06 CREDITS + PRINTABLE A4 STORYBOOK */}
          {worldProgress.currentWorldIndex === 5 && (
            <BirthdayCreditsSection language={prefs.language} />
          )}
        </main>
      )}
    </>
  );
}
