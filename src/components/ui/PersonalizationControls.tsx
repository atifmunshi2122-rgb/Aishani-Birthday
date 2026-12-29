"use client";

import React, { useEffect } from "react";
import { X, RotateCcw, Sparkles, Compass, Leaf, Volume2, VolumeX, Sun, Moon, Languages } from "lucide-react";
import {
  VisitorPreferences,
  ExperienceMode,
  AnimationIntensity,
  ThemeMode,
  LanguageCode,
  UI_TRANSLATIONS,
} from "@/lib/preferences";

interface PersonalizationControlsProps {
  isOpen: boolean;
  onClose: () => void;
  prefs: VisitorPreferences;
  onUpdate: (patch: Partial<VisitorPreferences>) => void;
  onReset: () => void;
}

export default function PersonalizationControls({
  isOpen,
  onClose,
  prefs,
  onUpdate,
  onReset,
}: PersonalizationControlsProps) {
  const t = UI_TRANSLATIONS[prefs.language];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modes: { id: ExperienceMode; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "cinematic", label: "Cinematic", desc: "Guided chapter journey & lighting", icon: Sparkles },
    { id: "explore", label: "Explore", desc: "Free navigation & journey map", icon: Compass },
    { id: "calm", label: "Calm", desc: "Minimal motion, no autoplay, high clarity", icon: Leaf },
  ];

  const selectMode = (mode: ExperienceMode) => {
    if (mode === "calm") {
      onUpdate({ mode, animationIntensity: "off", musicEnabled: false });
    } else if (mode === "cinematic") {
      onUpdate({ mode, animationIntensity: "full" });
    } else {
      onUpdate({ mode });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.preferencesTitle}
      className="fixed inset-0 z-[70] flex items-center justify-end bg-black/75 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className={`relative h-full w-full max-w-md overflow-y-auto border-l border-[#C6A56A]/40 p-6 sm:p-8 shadow-2xl space-y-6 ${
          prefs.theme === "light"
            ? "bg-[#FAF6EE] text-[#2A0C18]"
            : "bg-[#14070E] text-[#F4EDE1]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C6A56A]/25 pb-4">
          <div>
            <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
              AISHANI&apos;S BIRTHDAY WORLD
            </p>
            <h2 className="font-serif text-2xl text-[#F4EDE1]">{t.preferencesTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preferences"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A56A]/40 text-[#D5A1A9] hover:border-[#E5C78A] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 1. Experience Mode */}
        <div className="space-y-2.5">
          <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#C6A56A]">{t.modeLabel}</p>
          <div className="grid grid-cols-1 gap-2">
            {modes.map((m) => {
              const Icon = m.icon;
              const active = prefs.mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => selectMode(m.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#E5C78A] bg-[#461426]/80 text-[#F4EDE1]"
                      : "border-[#C6A56A]/25 bg-[#1B0912]/70 text-[#D5A1A9] hover:border-[#C6A56A]/60"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#E5C78A]" />
                  <div>
                    <p className="font-serif text-sm font-semibold">{m.label}</p>
                    <p className="text-[11px] opacity-80">{m.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Language (English / Bengali) */}
        <div className="space-y-2">
          <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#C6A56A] flex items-center gap-1.5">
            <Languages className="h-3.5 w-3.5" />
            <span>{t.languageLabel}</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "en" as LanguageCode, label: "English" },
                { id: "bn" as LanguageCode, label: "বাংলা (Bengali)" },
              ] as const
            ).map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => onUpdate({ language: lang.id })}
                aria-pressed={prefs.language === lang.id}
                className={`rounded-xl border px-3 py-2 text-xs font-serif transition-colors cursor-pointer ${
                  prefs.language === lang.id
                    ? "border-[#E5C78A] bg-[#461426] text-[#F4EDE1] font-semibold"
                    : "border-[#C6A56A]/25 bg-[#1B0912] text-[#D5A1A9] hover:border-[#C6A56A]"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Audio Toggles (Music & SFX) */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onUpdate({ musicEnabled: !prefs.musicEnabled })}
            aria-pressed={prefs.musicEnabled}
            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-serif cursor-pointer ${
              prefs.musicEnabled
                ? "border-[#E5C78A] bg-[#2a0c1c] text-[#F4EDE1]"
                : "border-[#C6A56A]/25 bg-[#1B0912] text-[#D5A1A9]/75"
            }`}
          >
            <span>{t.musicLabel}</span>
            {prefs.musicEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#E5C78A]" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ sfxEnabled: !prefs.sfxEnabled })}
            aria-pressed={prefs.sfxEnabled}
            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-serif cursor-pointer ${
              prefs.sfxEnabled
                ? "border-[#E5C78A] bg-[#2a0c1c] text-[#F4EDE1]"
                : "border-[#C6A56A]/25 bg-[#1B0912] text-[#D5A1A9]/75"
            }`}
          >
            <span>{t.sfxLabel}</span>
            {prefs.sfxEnabled ? <Sparkles className="h-3.5 w-3.5 text-[#E5C78A]" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* 4. Animation Intensity */}
        <div className="space-y-2">
          <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#C6A56A]">{t.animationLabel}</p>
          <div className="grid grid-cols-3 gap-2">
            {(["full", "subtle", "off"] as AnimationIntensity[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onUpdate({ animationIntensity: level })}
                aria-pressed={prefs.animationIntensity === level}
                className={`rounded-xl border px-2 py-2 text-xs font-serif capitalize cursor-pointer ${
                  prefs.animationIntensity === level
                    ? "border-[#E5C78A] bg-[#461426] text-[#F4EDE1] font-semibold"
                    : "border-[#C6A56A]/25 bg-[#1B0912] text-[#D5A1A9]"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* 5. Theme (Dark / Light) */}
        <div className="space-y-2">
          <p className="text-xs font-serif uppercase tracking-[0.2em] text-[#C6A56A]">{t.themeLabel}</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "dark" as ThemeMode, label: "Midnight Dark", icon: Moon },
                { id: "light" as ThemeMode, label: "Warm Ivory", icon: Sun },
              ] as const
            ).map((th) => {
              const Icon = th.icon;
              return (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => onUpdate({ theme: th.id })}
                  aria-pressed={prefs.theme === th.id}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-serif cursor-pointer ${
                    prefs.theme === th.id
                      ? "border-[#E5C78A] bg-[#461426] text-[#F4EDE1] font-semibold"
                      : "border-[#C6A56A]/25 bg-[#1B0912] text-[#D5A1A9]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#E5C78A]" />
                  <span>{th.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset */}
        <div className="border-t border-[#C6A56A]/25 pt-4">
          <button
            type="button"
            onClick={onReset}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C6A56A]/45 bg-[#210912] px-4 py-2.5 text-xs font-serif uppercase tracking-[0.18em] text-[#E5C78A] hover:bg-[#461426] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.resetLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
