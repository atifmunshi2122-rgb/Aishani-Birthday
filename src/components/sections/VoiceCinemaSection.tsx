"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mic, Play, Pause, RotateCcw } from "lucide-react";
import { SITE_CONFIG } from "@/config/content";

const IDLE_BARS = [24, 42, 32, 58, 44, 68, 38, 52, 62, 36, 48, 28];

export default function VoiceCinemaSection() {
  const voiceSrc = SITE_CONFIG.music.voiceNoteSrc;
  const voiceTitle = SITE_CONFIG.music.voiceNoteTitle || "A Birthday Voice Note From Atif (Dada)";
  const hasVoiceFile = Boolean(voiceSrc && voiceSrc.trim() !== "");

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bars, setBars] = useState<number[]>(IDLE_BARS);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = () => {
      if (audioRef.current && audioRef.current.duration) {
        setProgress(audioRef.current.currentTime);
        setDuration(audioRef.current.duration);
      }
      setBars((prev) =>
        prev.map((_, i) => 22 + Math.round(Math.abs(Math.sin(Date.now() / 180 + i * 0.7)) * 68))
      );
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const ensureAudio = () => {
    if (!hasVoiceFile) return null;
    if (!audioRef.current) {
      const audio = new Audio(voiceSrc);
      audio.addEventListener("loadedmetadata", () => {
        setDuration(audio.duration || 0);
      });
      audio.addEventListener("ended", () => {
        setIsPlaying(false);
        setProgress(0);
        setBars(IDLE_BARS);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  const handlePlayPause = async () => {
    const audio = ensureAudio();
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleReplay = async () => {
    const audio = ensureAudio();
    if (!audio) return;
    audio.currentTime = 0;
    setProgress(0);
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const formatTime = (sec: number) => {
    if (!sec || !Number.isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <section
      id="voice-cinema"
      className="relative w-full bg-[#10090C] px-4 py-20 sm:py-28 text-[#F4EDE1] overflow-hidden print:hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(70,20,38,0.28)_0%,_transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.3em] text-[#C6A56A] uppercase font-sans">
            <span>VOICE CINEMA</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>FROM {SITE_CONFIG.names.sender.toUpperCase()} (DADA)</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#F4EDE1]">
            A Personal Voice Message
          </h2>
        </div>

        <div className="border border-[#C6A56A]/35 bg-[#15060E]/95 p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.85)] space-y-6">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C78A]/60 bg-[#210912] text-[#E5C78A]">
              <Mic className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h3 className="font-serif text-lg sm:text-xl text-[#F4EDE1]">{voiceTitle}</h3>
              <p className="text-[11px] font-sans text-[#D5A1A9]/80">
                {hasVoiceFile ? "Press play whenever you are ready" : "Optional local voice recording slot"}
              </p>
            </div>
          </div>

          {/* Waveform Visualization */}
          <div
            className="flex h-16 items-end justify-center gap-1.5 sm:gap-2 border border-[#C6A56A]/20 bg-[#0B0408] px-4 py-3"
            aria-hidden="true"
          >
            {bars.map((height, idx) => (
              <span
                key={idx}
                className="w-2 rounded-t-sm bg-gradient-to-t from-[#461426] via-[#C6A56A] to-[#E5C78A] transition-all duration-150"
                style={{ height: `${isPlaying ? height : IDLE_BARS[idx]}%` }}
              />
            ))}
          </div>

          {/* Progress Bar */}
          {hasVoiceFile && (
            <div className="space-y-1.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#210912]">
                <div
                  className="h-full bg-gradient-to-r from-[#C6A56A] to-[#E5C78A] transition-all duration-150"
                  style={{ width: duration > 0 ? `${(progress / duration) * 100}%` : "0%" }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-[#D5A1A9]/75">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          )}

          {/* Controls */}
          {hasVoiceFile ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePlayPause}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5C78A] bg-[#461426] px-6 py-2.5 text-xs font-serif uppercase tracking-[0.2em] text-[#F4EDE1] hover:brightness-115 transition-all cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? "Pause" : progress > 0 ? "Resume" : "Play Voice Message"}</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A56A]/40 bg-[#210912] px-5 py-2.5 text-xs font-serif uppercase tracking-[0.18em] text-[#E5C78A] hover:border-[#E5C78A] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </button>
            </div>
          ) : (
            <p className="mx-auto max-w-md text-xs font-serif italic text-[#D5A1A9]/80 leading-relaxed">
              No voice recording has been attached yet. To enable this cinema player locally, place a permitted recording at{" "}
              <code className="text-[#E5C78A] not-italic">public/music/atif-voice-note.mp3</code> and set{" "}
              <code className="text-[#E5C78A] not-italic">voiceNoteSrc</code> in{" "}
              <code className="text-[#E5C78A] not-italic">src/config/content.ts</code>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
