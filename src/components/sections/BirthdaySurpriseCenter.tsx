"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Sparkles,
  Star,
  BookOpen,
  Award,
  Gift,
  Check,
  Copy,
  RotateCw,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  RefreshCcw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "@/config/content";
import { romanticAudio } from "@/lib/audio";

type CenterTab = "wishes" | "book" | "sky" | "hunt" | "scrapbook" | "keepsake";

interface SkyStar {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  message: string;
}

interface HuntClue {
  id: string;
  name: string;
  clue: string;
  symbol: string;
  wish: string;
}

export default function BirthdaySurpriseCenter() {
  const [activeTab, setActiveTab] = useState<CenterTab>("wishes");
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [litStars, setLitStars] = useState<string[]>(["star-1"]);
  const [selectedStarId, setSelectedStarId] = useState<string>("star-1");
  const [bookPage, setBookPage] = useState<number>(0);
  const [bookTurnDirection, setBookTurnDirection] = useState<"next" | "prev" | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [foundSurprises, setFoundSurprises] = useState<string[]>([]);
  const [activeClue, setActiveClue] = useState<HuntClue | null>(null);
  const [copiedKeepsake, setCopiedKeepsake] = useState(false);
  const keepsakeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const wishCards = [
    ...SITE_CONFIG.specialMessages.wishes.map((w) => ({
      id: w.id,
      tag: w.label,
      title: w.title,
      message: w.message,
    })),
    {
      id: SITE_CONFIG.hiddenMessages[3]?.id || "dada-blessing",
      tag: "DADA'S BLESSING",
      title: SITE_CONFIG.hiddenMessages[3]?.title || "A Dada's Birthday Blessing",
      message:
        SITE_CONFIG.hiddenMessages[3]?.message ||
        "May you always stay happy, healthy, and surrounded by people who support you.",
    },
  ];

  const wishBookPages = [
    {
      chapter: "Page I · Opening Wish",
      title: `Happy Birthday, ${SITE_CONFIG.names.recipient}!`,
      body: SITE_CONFIG.specialMessages.specialMessage,
      footer: `29 December 2026 · ${SITE_CONFIG.names.sender}`,
    },
    ...SITE_CONFIG.specialMessages.wishes.map((w, idx) => ({
      chapter: `Page ${["II", "III", "IV"][idx] || idx + 2} · ${w.label}`,
      title: w.title,
      body: w.message,
      footer: `With Best Wishes, ${SITE_CONFIG.names.sender}`,
    })),
    {
      chapter: "Page V · Closing Blessing",
      title: "Always Cheering For You",
      body: SITE_CONFIG.loveLetter.birthdayWish,
      footer: `${SITE_CONFIG.loveLetter.closing} ${SITE_CONFIG.names.sender}`,
    },
  ];

  const skyStars: SkyStar[] = [
    {
      id: "star-1",
      x: 16,
      y: 62,
      label: "Joy",
      title: SITE_CONFIG.specialMessages.wishes[0]?.title || "Happiness & Peace",
      message:
        SITE_CONFIG.specialMessages.wishes[0]?.message ||
        "May your days ahead be filled with calm mornings and cheerful moments.",
    },
    {
      id: "star-2",
      x: 34,
      y: 28,
      label: "Strength",
      title: SITE_CONFIG.specialMessages.wishes[1]?.title || "Strength & Success",
      message:
        SITE_CONFIG.specialMessages.wishes[1]?.message ||
        "Keep believing in yourself and chasing your goals.",
    },
    {
      id: "star-3",
      x: 52,
      y: 54,
      label: "Kindness",
      title: SITE_CONFIG.specialMessages.wishes[2]?.title || "Kindness & Laughter",
      message:
        SITE_CONFIG.specialMessages.wishes[2]?.message ||
        "Never lose the warmth and sincerity that make you such a wonderful friend.",
    },
    {
      id: "star-4",
      x: 68,
      y: 24,
      label: "29 Dec",
      title: "Birthday Milestone",
      message: `Celebrating ${SITE_CONFIG.names.recipient} on ${SITE_CONFIG.dates.birthdayDisplay} (${SITE_CONFIG.dates.timezone}).`,
    },
    {
      id: "star-5",
      x: 84,
      y: 58,
      label: "Dada",
      title: `From ${SITE_CONFIG.names.sender}`,
      message: SITE_CONFIG.specialMessages.finalAppreciation,
    },
    {
      id: "star-6",
      x: 48,
      y: 18,
      label: "Peace",
      title: "Year Ahead",
      message: SITE_CONFIG.loveLetter.birthdayWish,
    },
  ];

  const huntClues: HuntClue[] = [
    {
      id: "clue-quill",
      name: "The Golden Quill",
      clue: "Look where birthday notes are penned in ink.",
      symbol: "✒️",
      wish: "May your ideas always flow with clarity and confidence.",
    },
    {
      id: "clue-star",
      name: "The North Star",
      clue: "A quiet guide shining above December's night sky.",
      symbol: "🌟",
      wish: "Wherever your goals lead you, may you always find steady direction.",
    },
    {
      id: "clue-ribbon",
      name: "The Champagne Ribbon",
      clue: "Tied around the warmest wishes of the day.",
      symbol: "🎗️",
      wish: "Wishing you bright celebrations surrounded by good friends and family.",
    },
    {
      id: "clue-petal",
      name: "The Ivory Petal",
      clue: "Drifting gently across the winter breeze.",
      symbol: "🌸",
      wish: "May peace and kindness greet you in every season ahead.",
    },
    {
      id: "clue-lantern",
      name: "Dada's Lantern",
      clue: "A friendly light cheering you on from your older brother.",
      symbol: "🏮",
      wish: `Happy Birthday, ${SITE_CONFIG.names.recipient}! Always proud of you — ${SITE_CONFIG.names.sender}.`,
    },
  ];

  const selectedStar = skyStars.find((n) => n.id === selectedStarId) || skyStars[0];

  const toggleCardFlip = (id: string) => {
    if (romanticAudio) romanticAudio.playWhisperChime();
    setFlippedCards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStarClick = (id: string) => {
    if (romanticAudio) romanticAudio.playWhisperChime();
    setSelectedStarId(id);
    if (!litStars.includes(id)) {
      const next = [...litStars, id];
      setLitStars(next);
      if (next.length === skyStars.length) {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.65 },
          colors: ["#E5C78A", "#C6A56A", "#D5A1A9", "#F4EDE1"],
        });
      }
    }
  };

  const turnBookPage = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= wishBookPages.length) return;
    if (romanticAudio) romanticAudio.playPaperRustle();
    const dir = nextIdx > bookPage ? "next" : "prev";
    setBookTurnDirection(dir);
    setTimeout(() => {
      setBookPage(nextIdx);
    }, 180);
    setTimeout(() => {
      setBookTurnDirection(null);
    }, 480);
  };

  const handleBookKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") turnBookPage(bookPage + 1);
    if (e.key === "ArrowLeft") turnBookPage(bookPage - 1);
  };

  const handleDiscoverClue = (clue: HuntClue) => {
    if (romanticAudio) romanticAudio.playWhisperChime();
    setActiveClue(clue);
    if (!foundSurprises.includes(clue.id)) {
      const next = [...foundSurprises, clue.id];
      setFoundSurprises(next);
      if (next.length === huntClues.length) {
        confetti({
          particleCount: 80,
          spread: 75,
          origin: { y: 0.65 },
          colors: ["#E5C78A", "#C6A56A", "#F4EDE1", "#D5A1A9"],
        });
      }
    }
  };

  const handleResetHunt = () => {
    setFoundSurprises([]);
    setActiveClue(null);
  };

  const handleCopyKeepsake = async () => {
    const text = `Aishani's Birthday World (${SITE_CONFIG.dates.birthdayDisplay})\n"${SITE_CONFIG.loveLetter.birthdayWish}"\nWith Best Wishes, ${SITE_CONFIG.names.sender}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKeepsake(true);
      setTimeout(() => setCopiedKeepsake(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownloadKeepsakeImage = () => {
    const canvas = keepsakeCanvasRef.current || document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background gradient (Midnight Burgundy to Deep Plum)
    const bg = ctx.createLinearGradient(0, 0, 1200, 760);
    bg.addColorStop(0, "#240a15");
    bg.addColorStop(0.5, "#15060E");
    bg.addColorStop(1, "#1d0812");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 760);

    // Champagne gold outer & inner borders
    ctx.strokeStyle = "#C6A56A";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, 1128, 688);
    ctx.strokeStyle = "rgba(229, 199, 138, 0.45)";
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, 1096, 656);

    ctx.textAlign = "center";
    ctx.fillStyle = "#C6A56A";
    ctx.font = "600 18px Georgia, serif";
    ctx.fillText(`COMMEMORATIVE DIGITAL KEEPSAKE · ${SITE_CONFIG.dates.birthdayDisplay.toUpperCase()}`, 600, 150);

    ctx.fillStyle = "#F4EDE1";
    ctx.font = "normal 64px Georgia, serif";
    ctx.fillText(`Happy Birthday, ${SITE_CONFIG.names.recipient}!`, 600, 270);

    ctx.fillStyle = "#E5C78A";
    ctx.fillRect(480, 310, 240, 1.5);

    ctx.fillStyle = "rgba(244, 237, 225, 0.88)";
    ctx.font = "italic 26px Georgia, serif";
    const words = SITE_CONFIG.loveLetter.birthdayWish.split(" ");
    let line = "";
    let y = 390;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 820) {
        ctx.fillText(line, 600, y);
        line = w;
        y += 40;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 600, y);

    ctx.fillStyle = "#E5C78A";
    ctx.font = "italic 34px Georgia, serif";
    ctx.fillText(`${SITE_CONFIG.loveLetter.closing} ${SITE_CONFIG.names.sender}`, 600, 580);

    ctx.fillStyle = "rgba(213, 161, 169, 0.75)";
    ctx.font = "14px sans-serif";
    ctx.fillText("AISHANI'S BIRTHDAY WORLD · ASIA/KOLKATA", 600, 645);

    const link = document.createElement("a");
    link.download = "aishani-birthday-keepsake.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const scrollToFinalGift = () => {
    if (romanticAudio) romanticAudio.playButtonFeedback();
    document.getElementById("gift")?.scrollIntoView({ behavior: "smooth" });
  };

  const tabs: { id: CenterTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "wishes", label: "Wish Cards", icon: Sparkles },
    { id: "book", label: "Wish Book", icon: BookOpen },
    { id: "sky", label: "Birthday Sky", icon: Star },
    { id: "hunt", label: "Surprise Hunt", icon: Search },
    { id: "scrapbook", label: "Scrapbook", icon: BookOpen },
    { id: "keepsake", label: "Keepsake Card", icon: Award },
  ];

  const currentBookPage = wishBookPages[bookPage] || wishBookPages[0];

  return (
    <section
      id="surprise-center"
      className="relative w-full bg-gradient-to-b from-[#10090C] via-[#180710] to-[#10090C] px-4 py-24 sm:py-28 text-[#F4EDE1] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-full max-w-4xl bg-[radial-gradient(ellipse_at_top,_rgba(198,165,106,0.1)_0%,_transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.28em] text-[#C6A56A] uppercase font-sans">
            <span>BIRTHDAY SURPRISE CENTER</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>FROM {SITE_CONFIG.names.sender.toUpperCase()} (DADA)</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#F4EDE1]">
            Interactive Birthday Keepsakes
          </h2>

          <p className="mx-auto max-w-2xl text-xs sm:text-sm font-serif italic text-[#D5A1A9]/80">
            &ldquo;Explore interactive wish cards, turn the pages of the wish book, light up the birthday sky, or save your keepsake.&rdquo;
          </p>
        </div>

        {/* Tab Bar + Final Gift Shortcut */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-serif uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  isActive
                    ? "border border-[#E5C78A] bg-[#461426] text-[#F4EDE1] shadow-[0_0_18px_rgba(198,165,106,0.28)]"
                    : "border border-[#C6A56A]/30 bg-[#15060E]/85 text-[#D5A1A9]/80 hover:border-[#C6A56A] hover:text-[#F4EDE1]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#E5C78A]" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={scrollToFinalGift}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C78A]/70 bg-gradient-to-r from-[#210912] to-[#461426] px-3.5 py-2 text-[11px] font-serif uppercase tracking-[0.14em] text-[#E5C78A] hover:brightness-125 transition-all cursor-pointer"
          >
            <Gift className="h-3.5 w-3.5" />
            <span>Final Gift Reveal</span>
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>

        {/* TAB 1: INTERACTIVE 3D FLIPPABLE WISH CARDS */}
        {activeTab === "wishes" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
            {wishCards.map((card) => {
              const isFlipped = flippedCards.includes(card.id);
              return (
                <div
                  key={card.id}
                  onClick={() => toggleCardFlip(card.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCardFlip(card.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Flip wish card: ${card.title}`}
                  className="group h-64 cursor-pointer perspective-1000 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A56A]"
                >
                  <div
                    className="relative h-full w-full transition-transform duration-700 transform-style-3d"
                    style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
                  >
                    <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-between border border-[#C6A56A]/35 bg-[#15060E] p-6 text-center shadow-xl group-hover:border-[#E5C78A]">
                      <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
                        {card.tag}
                      </span>
                      <div className="space-y-2">
                        <Sparkles className="mx-auto h-6 w-6 text-[#E5C78A]" />
                        <h3 className="font-serif text-xl text-[#F4EDE1]">{card.title}</h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-widest text-[#D5A1A9]/80">
                        <RotateCw className="h-3 w-3 text-[#C6A56A]" />
                        <span>Tap To Reveal</span>
                      </span>
                    </div>

                    <div
                      className="absolute inset-0 backface-hidden flex flex-col justify-between border border-[#E5C78A] bg-gradient-to-b from-[#2a0b17] to-[#15060E] p-6 text-left shadow-2xl"
                      style={{ transform: "rotateY(180deg)" }}
                    >
                      <div className="flex items-center justify-between border-b border-[#C6A56A]/25 pb-2">
                        <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#E5C78A]">
                          {card.title}
                        </span>
                        <Sparkles className="h-3.5 w-3.5 text-[#E5C78A]" />
                      </div>
                      <p className="font-serif italic text-sm text-[#F4EDE1]/90 leading-relaxed">
                        &ldquo;{card.message}&rdquo;
                      </p>
                      <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#D5A1A9]/75">
                        With Best Wishes · {SITE_CONFIG.names.sender}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: INTERACTIVE WISH BOOK */}
        {activeTab === "book" && (
          <div
            tabIndex={0}
            onKeyDown={handleBookKeyDown}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = touchStartX - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 40) {
                if (diff > 0) turnBookPage(bookPage + 1);
                else turnBookPage(bookPage - 1);
              }
              setTouchStartX(null);
            }}
            className="mx-auto max-w-3xl border border-[#C6A56A]/50 bg-[#1B0811] p-4 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.9)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5C78A] animate-fade-in"
            aria-label="Interactive Wish Book — use arrow keys or swipe to turn pages"
          >
            <div
              className={`relative min-h-[300px] flex flex-col justify-between border border-[#C6A56A]/45 bg-[#F4EDE1] p-6 sm:p-10 text-[#210912] shadow-inner transition-all duration-300 ${
                bookTurnDirection === "next"
                  ? "animate-page-curl-next shadow-[0_0_28px_rgba(229,199,138,0.45)]"
                  : bookTurnDirection === "prev"
                  ? "animate-page-curl-prev"
                  : ""
              }`}
              style={{
                backgroundImage: "url('/editorial/paper-texture.svg')",
                backgroundSize: "cover",
              }}
            >
              <div className="flex items-center justify-between border-b border-[#210912]/15 pb-3 text-[10px] font-sans uppercase tracking-[0.25em] text-[#461426]">
                <span>{currentBookPage.chapter}</span>
                <span>
                  {bookPage + 1} / {wishBookPages.length}
                </span>
              </div>

              <div className="my-auto py-6 text-center space-y-4">
                <h3 className="font-cormorant text-3xl sm:text-4xl text-[#210912]">
                  {currentBookPage.title}
                </h3>
                <p className="mx-auto max-w-lg font-serif italic text-base sm:text-lg text-[#210912]/90 leading-relaxed">
                  &ldquo;{currentBookPage.body}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#210912]/15 pt-4">
                <button
                  type="button"
                  onClick={() => turnBookPage(bookPage - 1)}
                  disabled={bookPage === 0}
                  className="inline-flex items-center gap-1 border border-[#210912]/25 px-3 py-1.5 text-xs font-serif text-[#210912] hover:bg-[#210912] hover:text-[#F4EDE1] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>

                <span className="font-handwriting text-lg text-[#461426] hidden sm:inline">
                  {currentBookPage.footer}
                </span>

                <button
                  type="button"
                  onClick={() => turnBookPage(bookPage + 1)}
                  disabled={bookPage === wishBookPages.length - 1}
                  className="inline-flex items-center gap-1 border border-[#210912]/25 px-3 py-1.5 text-xs font-serif text-[#210912] hover:bg-[#210912] hover:text-[#F4EDE1] disabled:opacity-30 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BIRTHDAY SKY */}
        {activeTab === "sky" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-[#C6A56A]/35 bg-[#12060C] p-5 sm:p-8 shadow-2xl animate-fade-in">
            <div className="lg:col-span-7 relative h-72 sm:h-80 w-full overflow-hidden border border-[#C6A56A]/25 bg-[radial-gradient(circle_at_center,_#240a16_0%,_#090306_80%)]">
              <div className="pointer-events-none absolute inset-0 aurora-backdrop" aria-hidden="true" />
              <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {skyStars.slice(0, -1).map((node, idx) => {
                  const next = skyStars[idx + 1];
                  const bothLit = litStars.includes(node.id) && litStars.includes(next.id);
                  return (
                    <line
                      key={node.id}
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={bothLit ? "#E5C78A" : "rgba(198,165,106,0.2)"}
                      strokeWidth={bothLit ? "0.6" : "0.3"}
                      strokeDasharray={bothLit ? undefined : "1.5 1.5"}
                    />
                  );
                })}
              </svg>

              {skyStars.map((node) => {
                const isLit = litStars.includes(node.id);
                const isSelected = selectedStarId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleStarClick(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none"
                    aria-label={`Select birthday sky star ${node.label}`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                        isSelected
                          ? "border-[#F4EDE1] bg-[#E5C78A] text-[#10090C] scale-115 shadow-[0_0_20px_rgba(229,199,138,0.85)]"
                          : isLit
                          ? "border-[#E5C78A] bg-[#461426] text-[#E5C78A] shadow-[0_0_12px_rgba(229,199,138,0.5)]"
                          : "border-[#C6A56A]/45 bg-[#15060E] text-[#D5A1A9]/70 hover:border-[#E5C78A]"
                      }`}
                    >
                      <Star className={`h-3.5 w-3.5 ${isLit ? "fill-current" : ""}`} />
                    </span>
                    <span className="text-[9px] font-sans uppercase tracking-widest text-[#F4EDE1]/85 bg-[#10090C]/80 px-1.5 py-0.5 rounded">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 space-y-4 text-left p-2">
              <div className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
                BIRTHDAY SKY · {litStars.length} OF {skyStars.length} STARS LIT
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F4EDE1]">{selectedStar.title}</h3>
              <p className="font-serif italic text-sm sm:text-base text-[#F4EDE1]/85 leading-relaxed border-l-2 border-[#C6A56A] pl-4">
                &ldquo;{selectedStar.message}&rdquo;
              </p>
              <p className="text-[11px] font-sans text-[#D5A1A9]/75">
                Select stars in Aishani&apos;s Birthday Sky to reveal wishes from Atif.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: HIDDEN SURPRISE HUNT (5 OPTIONAL DISCOVERABLE WISHES) */}
        {activeTab === "hunt" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C6A56A]/20 pb-3">
              <span className="text-xs font-serif uppercase tracking-[0.2em] text-[#E5C78A]">
                {foundSurprises.length} OF {huntClues.length} HIDDEN SURPRISES FOUND
              </span>
              <button
                type="button"
                onClick={handleResetHunt}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A56A]/35 bg-[#15060E] px-3.5 py-1.5 text-[10px] font-serif uppercase tracking-wider text-[#D5A1A9] hover:border-[#C6A56A] hover:text-[#F4EDE1] cursor-pointer"
              >
                <RefreshCcw className="h-3 w-3" />
                <span>Reset Hunt</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {huntClues.map((clue) => {
                const isFound = foundSurprises.includes(clue.id);
                return (
                  <button
                    key={clue.id}
                    type="button"
                    onClick={() => handleDiscoverClue(clue)}
                    className={`flex flex-col items-center justify-between gap-3 border p-5 text-center transition-all cursor-pointer ${
                      isFound
                        ? "border-[#E5C78A] bg-[#2a0b17] shadow-[0_0_20px_rgba(229,199,138,0.2)]"
                        : "border-[#C6A56A]/25 bg-[#15060E] hover:border-[#C6A56A]/70"
                    }`}
                  >
                    <span className="text-2xl">{isFound ? clue.symbol : "✦"}</span>
                    <div className="space-y-1">
                      <p className="font-serif text-base text-[#F4EDE1]">{clue.name}</p>
                      <p className="text-[11px] font-serif italic text-[#D5A1A9]/75">{clue.clue}</p>
                    </div>
                    <span className="text-[9px] font-sans uppercase tracking-widest text-[#C6A56A]">
                      {isFound ? "Discovered" : "Tap Clue"}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeClue && (
              <div className="mx-auto max-w-xl border border-[#E5C78A]/60 bg-[#210912] p-5 text-center space-y-2 animate-fade-in">
                <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
                  {activeClue.symbol} {activeClue.name}
                </p>
                <p className="font-serif italic text-base text-[#F4EDE1]">
                  &ldquo;{activeClue.wish}&rdquo;
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: BIRTHDAY SCRAPBOOK */}
        {activeTab === "scrapbook" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {SITE_CONFIG.gallery.photos.slice(0, 3).map((photo, idx) => (
              <div
                key={photo.id}
                className="relative border border-[#C6A56A]/35 bg-[#F4EDE1] p-3.5 text-[#210912] shadow-2xl transition-transform duration-300 hover:-translate-y-1"
                style={{ transform: idx === 1 ? "rotate(0.6deg)" : idx === 2 ? "rotate(-0.6deg)" : undefined }}
              >
                <div className="mb-2 flex items-center justify-between text-[9px] font-sans uppercase tracking-[0.2em] text-[#461426]/80">
                  <span>SCRAPBOOK 0{idx + 1}</span>
                  <span>{photo.isPlaceholder ? "PLACEHOLDER" : photo.date || photo.category}</span>
                </div>
                <div
                  className={`relative ${
                    photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"
                  } w-full overflow-hidden bg-[#15060E]`}
                >
                  <Image
                    src={photo.url}
                    alt={photo.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 350px"
                    className="object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="pt-3 text-left">
                  <h3 className="font-serif text-base font-semibold text-[#210912]">{photo.title}</h3>
                  {photo.caption && (
                    <p className="mt-1 font-serif italic text-xs text-[#461426]/85 line-clamp-2">
                      &ldquo;{photo.caption}&rdquo;
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: DIGITAL KEEPSAKE CARD WITH CLIENT-SIDE PNG EXPORT & HOLOGRAPHIC REFLECTION */}
        {activeTab === "keepsake" && (
          <div className="mx-auto max-w-2xl border border-[#E5C78A]/60 bg-gradient-to-br from-[#240a15] via-[#15060E] to-[#1d0812] holo-reflection p-7 sm:p-10 text-center shadow-[0_25px_70px_rgba(0,0,0,0.9)] space-y-5 animate-fade-in">
            <canvas ref={keepsakeCanvasRef} className="hidden" aria-hidden="true" />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C78A] bg-[#210912] text-[#E5C78A]">
              <Award className="h-5 w-5" />
            </div>
            <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C6A56A]">
              COMMEMORATIVE DIGITAL KEEPSAKE · {SITE_CONFIG.dates.birthdayDisplay.toUpperCase()}
            </p>
            <h3 className="font-cormorant text-3xl sm:text-4xl text-[#F4EDE1]">
              Happy Birthday, {SITE_CONFIG.names.recipient}!
            </h3>
            <p className="font-serif italic text-sm sm:text-base text-[#F4EDE1]/85 leading-relaxed max-w-lg mx-auto">
              &ldquo;{SITE_CONFIG.loveLetter.birthdayWish}&rdquo;
            </p>
            <p className="font-handwriting text-2xl text-[#E5C78A]">
              {SITE_CONFIG.loveLetter.closing} {SITE_CONFIG.names.sender}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadKeepsakeImage}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5C78A] bg-[#461426] px-5 py-2 text-xs font-serif uppercase tracking-[0.18em] text-[#F4EDE1] hover:brightness-115 transition-all cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-[#E5C78A]" />
                <span>Save As Image (.png)</span>
              </button>

              <button
                type="button"
                onClick={handleCopyKeepsake}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A56A] bg-[#210912] px-5 py-2 text-xs font-serif uppercase tracking-[0.18em] text-[#F4EDE1] hover:bg-[#461426] transition-colors cursor-pointer"
              >
                {copiedKeepsake ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E5C78A]" />
                    <span>Keepsake Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#C6A56A]" />
                    <span>Copy Blessing</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
