"use client";

import React, { useState, useRef } from "react";
import { Sparkles, RotateCcw, Download, X, Sun } from "lucide-react";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "@/config/content";
import { romanticAudio } from "@/lib/audio";
import ButterflyJourney from "@/components/ambient/ButterflyJourney";

interface GardenFlower {
  id: string;
  name: string;
  species: string;
  petalColor: string;
  accentColor: string;
  wishTitle: string;
  wishMessage: string;
}

const GARDEN_FLOWERS: GardenFlower[] = [
  {
    id: "flower-lotus",
    name: "Champagne Lotus",
    species: "Calm & Clarity",
    petalColor: "#E5C78A",
    accentColor: "#F4EDE1",
    wishTitle: "Peace & Bright Mornings",
    wishMessage:
      "May each new day bring you calm confidence, clear skies, and moments that genuinely make you smile.",
  },
  {
    id: "flower-iris",
    name: "Twilight Iris",
    species: "Strength & Growth",
    petalColor: "#B8A3C7",
    accentColor: "#E5C78A",
    wishTitle: "Steady Strength",
    wishMessage:
      "Keep trusting your own pace and hard work. Your Dada is always cheering for your growth and every step forward.",
  },
  {
    id: "flower-rose",
    name: "Burgundy Rose",
    species: "Kindness & Joy",
    petalColor: "#D5A1A9",
    accentColor: "#8C2D4C",
    wishTitle: "Warmth & Good Company",
    wishMessage:
      "May you always be surrounded by genuine friends, supportive family, and laughter that feels like home.",
  },
  {
    id: "flower-dahlia",
    name: "Golden Dahlia",
    species: "Success & Courage",
    petalColor: "#C6A56A",
    accentColor: "#FFF5DC",
    wishTitle: "Dreams & Achievements",
    wishMessage:
      "Wishing you the courage to chase big goals and the joy of seeing your efforts turn into proud milestones.",
  },
  {
    id: "flower-magnolia",
    name: "Ivory Magnolia",
    species: "Health & Blessings",
    petalColor: "#F4EDE1",
    accentColor: "#D5A1A9",
    wishTitle: "A Dada's Birthday Blessing",
    wishMessage:
      "Stay healthy, stay true to yourself, and never forget how valued you are as a good friend and younger sister.",
  },
];

const FIREFLIES = [
  { left: "12%", top: "24%", delay: "0s" },
  { left: "26%", top: "42%", delay: "1.1s" },
  { left: "44%", top: "18%", delay: "0.6s" },
  { left: "62%", top: "36%", delay: "1.8s" },
  { left: "78%", top: "22%", delay: "0.9s" },
  { left: "88%", top: "48%", delay: "2.2s" },
  { left: "34%", top: "60%", delay: "1.5s" },
  { left: "70%", top: "58%", delay: "0.4s" },
];

export default function WishGardenSection() {
  const [bloomedIds, setBloomedIds] = useState<string[]>([]);
  const [activeFlower, setActiveFlower] = useState<GardenFlower | null>(null);
  const [isGrandFinale, setIsGrandFinale] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const allBloomed = bloomedIds.length === GARDEN_FLOWERS.length || isGrandFinale;

  const triggerFinaleCelebration = () => {
    setIsGrandFinale(true);
    setBloomedIds(GARDEN_FLOWERS.map((f) => f.id));
    if (romanticAudio) {
      romanticAudio.playGiftFanfare();
    }
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.65 },
      colors: ["#E5C78A", "#C6A56A", "#B8A3C7", "#F4EDE1", "#D5A1A9"],
    });
  };

  const handleFlowerClick = (flower: GardenFlower) => {
    if (romanticAudio) {
      romanticAudio.playWhisperChime();
    }
    setActiveFlower(flower);
    if (!bloomedIds.includes(flower.id)) {
      const next = [...bloomedIds, flower.id];
      setBloomedIds(next);
      if (next.length === GARDEN_FLOWERS.length) {
        triggerFinaleCelebration();
      }
    }
  };

  const handleReplayGarden = () => {
    setBloomedIds([]);
    setActiveFlower(null);
    setIsGrandFinale(false);
    if (romanticAudio) {
      romanticAudio.playButtonFeedback();
    }
  };

  const handleSaveGardenImage = () => {
    const canvas = canvasRef.current || document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Twilight garden sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 760);
    sky.addColorStop(0, "#12060E");
    sky.addColorStop(0.55, "#230B1B");
    sky.addColorStop(1, "#160711");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1200, 760);

    // Horizon radial glow
    const glow = ctx.createRadialGradient(600, 420, 40, 600, 420, 520);
    glow.addColorStop(0, "rgba(229, 199, 138, 0.22)");
    glow.addColorStop(0.5, "rgba(184, 163, 199, 0.12)");
    glow.addColorStop(1, "rgba(16, 9, 12, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1200, 760);

    // Champagne gold frame
    ctx.strokeStyle = "#C6A56A";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, 1128, 688);
    ctx.strokeStyle = "rgba(229, 199, 138, 0.4)";
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, 1096, 656);

    // Draw 5 stylized bloomed flowers across the garden horizon
    GARDEN_FLOWERS.forEach((f, idx) => {
      const cx = 200 + idx * 200;
      const cy = 470 + (idx % 2 === 0 ? -15 : 15);

      // Stem
      ctx.strokeStyle = "rgba(198, 165, 106, 0.65)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 12);
      ctx.lineTo(cx, 620);
      ctx.stroke();

      // Petals
      ctx.fillStyle = f.petalColor;
      for (let p = 0; p < 6; p++) {
        const angle = (p * Math.PI) / 3;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, -24, 12, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Flower center
      ctx.fillStyle = f.accentColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
    });

    // Fireflies
    FIREFLIES.forEach((ff, idx) => {
      const fx = 140 + idx * 130;
      const fy = 160 + (idx % 3) * 75;
      ctx.fillStyle = "rgba(229, 199, 138, 0.75)";
      ctx.beginPath();
      ctx.arc(fx, fy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Typography
    ctx.textAlign = "center";
    ctx.fillStyle = "#C6A56A";
    ctx.font = "600 16px Georgia, serif";
    ctx.fillText(`AISHANI'S MAGICAL WISH GARDEN · ${SITE_CONFIG.dates.birthdayDisplay.toUpperCase()}`, 600, 120);

    ctx.fillStyle = "#F4EDE1";
    ctx.font = "normal 56px Georgia, serif";
    ctx.fillText(`Happy Birthday, ${SITE_CONFIG.names.recipient}!`, 600, 215);

    ctx.fillStyle = "#B8A3C7";
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillText("Five birthday wishes bloomed in the twilight garden", 600, 265);

    ctx.fillStyle = "#E5C78A";
    ctx.font = "italic 32px Georgia, serif";
    ctx.fillText(`With Best Wishes, ${SITE_CONFIG.names.sender}`, 600, 675);

    const link = document.createElement("a");
    link.download = "aishani-wish-garden.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section
      id="wish-garden"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#10090C] via-[#1B0A17] to-[#10090C] px-4 py-24 sm:py-32 text-[#F4EDE1] print:hidden"
    >
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* Twilight & Soft Lavender Aurora Atmospheric Lighting + Volumetric Light Rays + Butterflies */}
      <div className="pointer-events-none absolute inset-0 aurora-backdrop" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 volumetric-light-rays opacity-75" aria-hidden="true" />
      <ButterflyJourney />
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          allBloomed
            ? "bg-[radial-gradient(circle_at_center,_rgba(229,199,138,0.22)_0%,_rgba(184,163,199,0.12)_45%,_transparent_75%)] opacity-100"
            : "bg-[radial-gradient(circle_at_center,_rgba(184,163,199,0.1)_0%,_rgba(70,20,38,0.22)_50%,_transparent_78%)] opacity-90"
        }`}
        aria-hidden="true"
      />

      {/* Gentle Fireflies */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FIREFLIES.map((ff, i) => (
          <span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-[#E5C78A] shadow-[0_0_10px_rgba(229,199,138,0.9)] animate-firefly"
            style={{ left: ff.left, top: ff.top, animationDelay: ff.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-12 text-center">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.3em] text-[#C6A56A] uppercase font-sans">
            <span>TWILIGHT SANCTUARY</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>FROM {SITE_CONFIG.names.sender.toUpperCase()} (DADA)</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F4EDE1]">
            Aishani&apos;s Magical Wish Garden
          </h2>

          <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base font-serif italic text-[#B8A3C7] leading-relaxed">
            &ldquo;Touch each twilight flower to watch it bloom and unveil a birthday wish from your Dada.&rdquo;
          </p>

          {/* Progress & Controls Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <span className="inline-flex items-center gap-2 border border-[#C6A56A]/35 bg-[#15060E]/90 px-4 py-1.5 text-[10px] font-sans uppercase tracking-[0.2em] text-[#E5C78A]">
              <Sparkles className="h-3 w-3" />
              <span>
                {bloomedIds.length} OF {GARDEN_FLOWERS.length} FLOWERS BLOOMED
              </span>
            </span>

            {!allBloomed && (
              <button
                type="button"
                onClick={triggerFinaleCelebration}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C78A]/60 bg-[#461426]/80 px-4 py-1.5 text-[10px] font-serif uppercase tracking-[0.18em] text-[#F4EDE1] hover:brightness-115 transition-all cursor-pointer"
              >
                <Sun className="h-3 w-3 text-[#E5C78A]" />
                <span>Bloom All</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReplayGarden}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/35 bg-[#15060E] px-4 py-1.5 text-[10px] font-serif uppercase tracking-[0.18em] text-[#D5A1A9] hover:border-[#E5C78A] hover:text-[#F4EDE1] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay Garden</span>
            </button>

            <button
              type="button"
              onClick={handleSaveGardenImage}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/50 bg-[#210912] px-4 py-1.5 text-[10px] font-serif uppercase tracking-[0.18em] text-[#E5C78A] hover:bg-[#461426] transition-colors cursor-pointer"
            >
              <Download className="h-3 w-3" />
              <span>Save Garden (.png)</span>
            </button>
          </div>
        </div>

        {/* 5 Interactive Flowers Stage */}
        <div className="relative border border-[#C6A56A]/30 bg-gradient-to-b from-[#160712]/90 via-[#1E0A18]/85 to-[#12060D]/95 p-6 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-end">
            {GARDEN_FLOWERS.map((flower, idx) => {
              const isBloomed = bloomedIds.includes(flower.id);
              const isSelected = activeFlower?.id === flower.id;

              return (
                <button
                  key={flower.id}
                  type="button"
                  onClick={() => handleFlowerClick(flower)}
                  aria-label={`Bloom ${flower.name}: ${flower.wishTitle}`}
                  aria-pressed={isBloomed}
                  className={`group relative flex flex-col items-center justify-end gap-3 rounded-xl border p-4 transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5C78A] ${
                    isSelected
                      ? "border-[#E5C78A] bg-[#2a0c1c]/90 shadow-[0_0_28px_rgba(229,199,138,0.28)]"
                      : isBloomed
                      ? "border-[#C6A56A]/60 bg-[#210914]/80"
                      : "border-[#C6A56A]/20 bg-[#14060E]/75 hover:border-[#C6A56A]/60"
                  }`}
                >
                  {/* PBR Botanical SVG Flower (Subsurface Petals + Anisotropic Gold Stem) */}
                  <div
                    className={`relative flex h-28 w-24 items-center justify-center transition-transform duration-700 ${
                      isBloomed ? "scale-110" : "scale-90 group-hover:scale-95"
                    }`}
                  >
                    {isBloomed && (
                      <>
                        <div
                          className="pointer-events-none absolute inset-2 rounded-full blur-xl opacity-55"
                          style={{ backgroundColor: flower.petalColor }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute h-16 w-16 rounded-full border border-[#E5C78A]/70 animate-water-ripple"
                        />
                      </>
                    )}
                    <svg viewBox="0 0 100 120" className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_8px_14px_rgba(0,0,0,0.65)]">
                      <defs>
                        {/* Anisotropic Brushed Gold Stem & Vein Shader */}
                        <linearGradient id={`pbr-gold-${flower.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7a5a21" />
                          <stop offset="35%" stopColor="#e5c78a" />
                          <stop offset="52%" stopColor="#fff6d6" />
                          <stop offset="72%" stopColor="#c6a56a" />
                          <stop offset="100%" stopColor="#6e501c" />
                        </linearGradient>

                        {/* PBR Subsurface Scattering & Specular Petal Shader */}
                        <radialGradient id={`pbr-petal-${flower.id}`} cx="35%" cy="25%" r="80%">
                          <stop offset="0%" stopColor="#fffaf0" stopOpacity="0.95" />
                          <stop offset="28%" stopColor={flower.petalColor} stopOpacity="0.96" />
                          <stop offset="75%" stopColor={flower.accentColor} stopOpacity="0.92" />
                          <stop offset="100%" stopColor="#1c0812" stopOpacity="0.85" />
                        </radialGradient>

                        {/* PBR Deep Velvet Back-Petal Shader (Ambient Occlusion) */}
                        <linearGradient id={`pbr-back-${flower.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor={flower.petalColor} stopOpacity="0.72" />
                          <stop offset="100%" stopColor="#15060E" stopOpacity="0.95" />
                        </linearGradient>

                        {/* PBR Glossy Jewel Center */}
                        <radialGradient id={`pbr-core-${flower.id}`} cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="35%" stopColor={flower.accentColor} />
                          <stop offset="100%" stopColor="#5e3e12" />
                        </radialGradient>
                      </defs>

                      {/* Metallic Gold Stem & Velvet Leaves */}
                      <path
                        d="M50 56 Q48 86 50 116"
                        stroke={`url(#pbr-gold-${flower.id})`}
                        strokeWidth="2.8"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d="M50 88 Q34 80 30 90 Q40 96 50 92"
                        fill={`url(#pbr-back-${flower.id})`}
                        stroke={`url(#pbr-gold-${flower.id})`}
                        strokeWidth="0.9"
                      />
                      <path
                        d="M50 82 Q66 74 70 84 Q60 90 50 86"
                        fill={`url(#pbr-back-${flower.id})`}
                        stroke={`url(#pbr-gold-${flower.id})`}
                        strokeWidth="0.9"
                      />

                      {/* Layered PBR Bloom Petals */}
                      <g
                        className="origin-center transition-all duration-700"
                        style={{
                          transform: isBloomed ? "rotate(12deg) scale(1)" : "rotate(0deg) scale(0.68)",
                          transformOrigin: "50px 42px",
                        }}
                      >
                        {/* Outer Ambient-Occluded Petal Layer */}
                        {[30, 90, 150, 210, 270, 330].map((deg) => (
                          <ellipse
                            key={`back-${deg}`}
                            cx="50"
                            cy="24"
                            rx="10.5"
                            ry="21"
                            fill={`url(#pbr-back-${flower.id})`}
                            stroke="rgba(229, 199, 138, 0.35)"
                            strokeWidth="0.6"
                            transform={`rotate(${deg} 50 42)`}
                          />
                        ))}

                        {/* Front Specular-Lit Petal Layer */}
                        {[0, 60, 120, 180, 240, 300].map((deg) => (
                          <g key={`front-${deg}`} transform={`rotate(${deg} 50 42)`}>
                            <ellipse
                              cx="50"
                              cy="24"
                              rx="9.5"
                              ry="19.5"
                              fill={`url(#pbr-petal-${flower.id})`}
                              stroke="rgba(255, 250, 240, 0.55)"
                              strokeWidth="0.7"
                            />
                            {/* Specular Rim Catchlight */}
                            <ellipse
                              cx="47.5"
                              cy="17"
                              rx="2.2"
                              ry="6"
                              fill="rgba(255, 255, 255, 0.28)"
                            />
                          </g>
                        ))}

                        {/* Metallic Stamen Crown & Glossy Core */}
                        <circle
                          cx="50"
                          cy="42"
                          r={isBloomed ? 9.5 : 6.5}
                          fill={`url(#pbr-core-${flower.id})`}
                          stroke={`url(#pbr-gold-${flower.id})`}
                          strokeWidth="1.4"
                        />
                        <circle cx="47.5" cy="39.5" r="2.2" fill="rgba(255,255,255,0.75)" />
                      </g>
                    </svg>
                  </div>

                  <div className="space-y-0.5 text-center">
                    <p className="font-serif text-sm text-[#F4EDE1]">{flower.name}</p>
                    <p className="text-[10px] font-sans uppercase tracking-widest text-[#B8A3C7]/80">
                      0{idx + 1} · {isBloomed ? "Bloomed" : flower.species}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Flower Wish Card */}
          {activeFlower && (
            <div className="mx-auto mt-8 max-w-2xl border border-[#E5C78A]/65 bg-[#15060E]/95 p-6 text-center shadow-2xl animate-fade-in relative">
              <button
                type="button"
                onClick={() => setActiveFlower(null)}
                aria-label="Close wish message"
                className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center border border-[#C6A56A]/35 text-[#D5A1A9] hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
                {activeFlower.name} · {activeFlower.species}
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#F4EDE1]">{activeFlower.wishTitle}</h3>
              <p className="mt-3 font-serif italic text-base text-[#F4EDE1]/90 leading-relaxed">
                &ldquo;{activeFlower.wishMessage}&rdquo;
              </p>
            </div>
          )}

          {/* Grand Blooming Finale Banner */}
          {allBloomed && (
            <div className="mx-auto mt-8 max-w-2xl border border-[#E5C78A] bg-gradient-to-b from-[#2b0c1d] to-[#15060E] p-7 text-center shadow-[0_0_45px_rgba(229,199,138,0.22)] animate-fade-in space-y-2">
              <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#E5C78A]">
                GRAND BLOOMING FINALE
              </p>
              <h3 className="font-cormorant text-3xl sm:text-5xl text-[#F4EDE1]">
                Happy Birthday, {SITE_CONFIG.names.recipient}!
              </h3>
              <p className="font-handwriting text-2xl sm:text-3xl text-[#E5C78A] pt-1">
                With Best Wishes, {SITE_CONFIG.names.sender}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
