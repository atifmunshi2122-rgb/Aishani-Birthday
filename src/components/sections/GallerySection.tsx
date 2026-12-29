"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, PlusCircle, Maximize2, Film, LayoutGrid } from "lucide-react";
import { SITE_CONFIG, GalleryPhoto } from "@/config/content";
import CinematicVideo from "@/components/ui/CinematicVideo";

function EditorialPlate({
  photo,
  index,
  className = "",
  aspectClass = "aspect-[4/5]",
  onClick,
}: {
  photo: GalleryPhoto;
  index: number;
  className?: string;
  aspectClass?: string;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const roman = romanNumerals[index] || `NO. ${index + 1}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    );
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => {
        setIsHovered(true);
        handleMouseMove(e);
      }}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: transformStyle,
        transition: "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      className={`group relative cursor-pointer overflow-hidden border border-[#C6A56A]/25 bg-[#15060E] p-3 sm:p-4 shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-all duration-500 hover:border-[#C6A56A]/60 hover:shadow-[0_25px_60px_rgba(198,165,106,0.15)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A56A] ${className}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
      aria-label={`Exhibition plate ${roman}: ${photo.title}`}
    >
      {/* Passe-Partout Matting Frame */}
      <div className="relative w-full overflow-hidden border border-[#C6A56A]/15 bg-[#0D0408] p-2 sm:p-2.5">
        {/* Roman Plate Inscription Badge */}
        <div className="mb-2 flex items-center justify-between px-1 text-[9px] sm:text-[10px] tracking-[0.25em] text-[#C6A56A]/80 uppercase font-sans">
          <span>PLATE {roman}</span>
          <span>{photo.tag || "MEMORY"}</span>
        </div>

        {/* Artwork Image Container */}
        <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#0D0408]`}>
          <Image
            src={photo.url}
            alt={photo.title}
            fill
            unoptimized
            className="object-contain"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />

          {/* Luxury Gallery Glass Reflection & Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#10090C]/90 via-[#10090C]/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#C6A56A]/5 to-[#F4EDE1]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Quick Enlarge Prompt Pill on Hover */}
          <div
            className={`absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-[#C6A56A]/40 bg-[#10090C]/85 px-3 py-1 text-[10px] tracking-widest text-[#F4EDE1] backdrop-blur-md transition-all duration-300 ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <Maximize2 className="h-3 w-3 text-[#C6A56A]" />
            <span className="font-serif uppercase">VIEW PLATE</span>
          </div>
        </div>

        {/* Exhibition Plaque Below Artwork — Polaroid-Inspired Ivory Strip */}
        <div className="mt-3 rounded-sm bg-[#F4EDE1] px-3.5 py-3 text-left text-[#210912] shadow-inner">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#C6A56A]/35 pb-1.5">
            <h3 className="font-serif text-base sm:text-lg text-[#210912] group-hover:text-[#461426] transition-colors">
              {photo.title}
            </h3>
            <div className="flex items-center gap-1.5 shrink-0">
              {photo.isPlaceholder && (
                <span className="rounded-sm border border-[#461426]/30 bg-[#461426]/10 px-1.5 py-0.5 text-[8px] font-sans font-semibold uppercase tracking-widest text-[#461426]">
                  Placeholder
                </span>
              )}
              {photo.date && (
                <span className="text-[10px] sm:text-[11px] tracking-widest text-[#461426]/75 font-sans uppercase">
                  {photo.date}
                </span>
              )}
            </div>
          </div>
          {photo.caption && (
            <p className="mt-2 text-xs sm:text-[13px] text-[#210912]/80 font-serif italic line-clamp-2 leading-relaxed">
              &ldquo;{photo.caption}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function GallerySection() {
  const allPhotos = SITE_CONFIG.gallery.photos;
  const categories = SITE_CONFIG.gallery.categories || ["All"];
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "filmstrip">("grid");
  const photos = useMemo(
    () =>
      activeCategory === "All"
        ? allPhotos
        : allPhotos.filter((p) => p.category === activeCategory),
    [activeCategory, allPhotos]
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showHowToAdd, setShowHowToAdd] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const handleNext = () => {
    if (selectedIndex === null) return;
    setIsZoomed(false);
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % photos.length : 0));
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setIsZoomed(false);
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : 0));
  };

  const handleClose = () => {
    setSelectedIndex(null);
    setIsZoomed(false);
  };

  // Keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setIsZoomed(false);
      } else if (e.key === "ArrowRight") {
        setIsZoomed(false);
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % photos.length : 0));
      } else if (e.key === "ArrowLeft") {
        setIsZoomed(false);
        setSelectedIndex((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, photos.length]);

  // Touch swipe handling for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        handleNext(); // swiped left
      } else {
        handlePrev(); // swiped right
      }
    }
    setTouchStartX(null);
  };

  return (
    <section
      id="gallery"
      className="relative min-h-screen w-full bg-[#10090C] px-4 py-24 sm:py-32 text-[#F4EDE1] overflow-hidden"
    >
      {/* Subtle Vignette Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(70,20,38,0.35)_0%,_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(198,165,106,0.06)_0%,_transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-12 sm:space-y-16">
        {/* Curatorial Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-1 border-b border-[#C6A56A]/30 pb-2 text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em] text-[#C6A56A] uppercase font-sans">
            <span>EXHIBITION</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>CHAPTER 05</span>
            <span className="text-[#C6A56A]/40">·</span>
            <span>OUR MEMORIES</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F4EDE1]">
            {SITE_CONFIG.gallery.title}
          </h2>

          <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base font-serif italic text-[#D5A1A9]/80 leading-relaxed px-4">
            &ldquo;{SITE_CONFIG.gallery.subtitle}&rdquo;
          </p>

          <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C6A56A]/50 to-transparent" />

          {/* Category Filter Pills & View Mode Toggle */}
          {allPhotos.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              {categories.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setSelectedIndex(null);
                      }}
                      className={`rounded-full px-4 py-1.5 text-[11px] font-serif uppercase tracking-[0.18em] transition-all cursor-pointer ${
                        activeCategory === cat
                          ? "border border-[#C6A56A] bg-[#461426] text-[#F4EDE1] shadow-[0_0_15px_rgba(198,165,106,0.25)]"
                          : "border border-[#C6A56A]/25 bg-[#15060E]/80 text-[#D5A1A9]/80 hover:border-[#C6A56A]/60 hover:text-[#F4EDE1]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              {/* Grid vs Film-Strip View Toggle */}
              <div className="inline-flex items-center rounded-full border border-[#C6A56A]/35 bg-[#15060E] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-serif uppercase tracking-wider transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#C6A56A] text-[#10090C] font-semibold"
                      : "text-[#D5A1A9]/80 hover:text-[#F4EDE1]"
                  }`}
                  aria-label="Editorial Grid View"
                >
                  <LayoutGrid className="h-3 w-3" />
                  <span>Editorial</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("filmstrip")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-serif uppercase tracking-wider transition-colors cursor-pointer ${
                    viewMode === "filmstrip"
                      ? "bg-[#C6A56A] text-[#10090C] font-semibold"
                      : "text-[#D5A1A9]/80 hover:text-[#F4EDE1]"
                  }`}
                  aria-label="Cinema Film-Strip View"
                >
                  <Film className="h-3 w-3" />
                  <span>Film Strip</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ZERO PHOTOS CASE */}
        {photos.length === 0 && (
          <div className="mx-auto max-w-lg border border-dashed border-[#C6A56A]/40 bg-[#15060E]/80 p-8 text-center space-y-4 backdrop-blur-md">
            <h3 className="font-serif text-xl font-normal text-[#C6A56A]">
              An Exhibition Waiting For Your Story
            </h3>
            <p className="text-xs sm:text-sm text-[#F4EDE1]/70 font-sans leading-relaxed">
              No personal photographs have been cataloged yet. You can drop your personal images into{" "}
              <code className="text-[#C6A56A]">/public/photos/</code> to exhibit them here.
            </p>
            <button
              onClick={() => setShowHowToAdd(!showHowToAdd)}
              className="inline-flex items-center gap-2 border border-[#C6A56A]/50 bg-[#210912] px-4 py-2 text-xs font-serif text-[#C6A56A] hover:bg-[#461426] transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Curation Guide</span>
            </button>
          </div>
        )}

        {/* FILM-STRIP PRESENTATION MODE */}
        {photos.length > 0 && viewMode === "filmstrip" && (
          <div className="relative border-y border-[#C6A56A]/40 bg-[#0B0408] py-4 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
            {/* Top Sprocket Perforations */}
            <div className="mb-3 flex justify-between gap-2 overflow-hidden px-3 opacity-60" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={`top-${i}`} className="h-2.5 w-4 shrink-0 rounded-[2px] border border-[#C6A56A]/40 bg-[#15060E]" />
              ))}
            </div>

            <div className="flex gap-5 overflow-x-auto px-4 sm:px-8 pb-2 snap-x snap-mandatory">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setSelectedIndex(idx);
                  }}
                  aria-label={`Film frame ${idx + 1}: ${photo.title}`}
                  className="group relative w-64 sm:w-72 shrink-0 snap-center cursor-pointer border border-[#C6A56A]/35 bg-[#15060E] p-3 transition-all duration-300 hover:border-[#E5C78A] hover:-translate-y-1"
                >
                  <div className="mb-2 flex items-center justify-between text-[9px] font-mono tracking-[0.25em] text-[#C6A56A]">
                    <span>FRAME {String(idx + 1).padStart(2, "0")}</span>
                    <span>{photo.category.toUpperCase()}</span>
                  </div>
                  <div
                    className={`relative ${
                      photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"
                    } w-full overflow-hidden bg-[#0D0408]`}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 256px, 288px"
                      className="object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-2.5 border-t border-[#C6A56A]/20 pt-2 text-left">
                    <p className="font-serif text-sm text-[#F4EDE1] truncate">{photo.title}</p>
                    {photo.caption && (
                      <p className="mt-0.5 text-[11px] font-serif italic text-[#D5A1A9]/75 line-clamp-1">
                        &ldquo;{photo.caption}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Sprocket Perforations */}
            <div className="mt-3 flex justify-between gap-2 overflow-hidden px-3 opacity-60" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={`bot-${i}`} className="h-2.5 w-4 shrink-0 rounded-[2px] border border-[#C6A56A]/40 bg-[#15060E]" />
              ))}
            </div>
          </div>
        )}

        {/* SINGLE PHOTO CASE */}
        {photos.length === 1 && viewMode === "grid" && (
          <div className="mx-auto max-w-md">
            <EditorialPlate
              photo={photos[0]}
              index={0}
              aspectClass={photos[0].aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"}
              onClick={() => setSelectedIndex(0)}
            />
          </div>
        )}

        {/* MULTIPLE PHOTOS CASE — ASYMMETRIC EDITORIAL SPREAD (EXACT ASPECT RATIOS) */}
        {photos.length > 1 && viewMode === "grid" && (
          <div className="space-y-6 sm:space-y-8">
            {/* Row 1: Featured Duo */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
              {photos[0] && (
                <div className="md:col-span-6">
                  <EditorialPlate
                    photo={photos[0]}
                    index={0}
                    aspectClass={photos[0].aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"}
                    onClick={() => setSelectedIndex(0)}
                  />
                </div>
              )}
              {photos[1] && (
                <div className="md:col-span-6">
                  <EditorialPlate
                    photo={photos[1]}
                    index={1}
                    aspectClass={photos[1].aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"}
                    onClick={() => setSelectedIndex(1)}
                  />
                </div>
              )}
            </div>

            {/* Row 2: Triptych Balance (Plates III, IV, V) */}
            {photos.length > 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
                {photos.slice(2, 5).map((photo, idx) => (
                  <EditorialPlate
                    key={photo.id}
                    photo={photo}
                    index={idx + 2}
                    aspectClass={photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"}
                    onClick={() => setSelectedIndex(idx + 2)}
                  />
                ))}
              </div>
            )}

            {/* Row 3: Additional Plates (Plates VI+) */}
            {photos.length > 5 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
                {photos.slice(5).map((photo, idx) => (
                  <EditorialPlate
                    key={photo.id}
                    photo={photo}
                    index={idx + 5}
                    aspectClass={photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-square"}
                    onClick={() => setSelectedIndex(idx + 5)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Featured Video Memory */}
        <div className="mx-auto max-w-3xl pt-4">
          <div className="border border-[#C6A56A]/30 bg-[#15060E] p-3 sm:p-4 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
            <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-sans uppercase tracking-[0.25em] text-[#C6A56A]">
              <span>VIDEO MEMORY</span>
              <span>AISHANI · 29 DECEMBER 2026</span>
            </div>
            <CinematicVideo
              src="/videos/aishani-clip-01.mp4"
              poster="/videos/aishani-clip-01.jpg"
              aspectRatio="16/9"
              caption="Aishani · Birthday Video Memory"
              borderTreatment="none"
              rounded="none"
              loop={true}
              autoPlay={false}
              muted={false}
              showControls={true}
            />
          </div>
        </div>

        {/* Private Curation Guidance Note */}
        <div className="pt-6 text-center">
          <button
            onClick={() => setShowHowToAdd(!showHowToAdd)}
            className="inline-flex min-h-[36px] items-center gap-2 border-b border-[#C6A56A]/20 pb-1 text-xs tracking-wider font-serif text-[#D5A1A9]/70 hover:text-[#C6A56A] transition-colors"
          >
            <PlusCircle className="h-3 w-3" />
            <span>How to append private photographs to this exhibition</span>
          </button>

          {showHowToAdd && (
            <div className="mx-auto mt-4 max-w-lg border border-[#C6A56A]/30 bg-[#15060E]/95 p-5 text-left text-xs text-[#F4EDE1]/80 font-sans shadow-2xl backdrop-blur-md space-y-2">
              <h4 className="font-serif font-normal text-[#C6A56A] text-sm tracking-wide">
                Curating Personal Photographs for Aishani:
              </h4>
              <p className="leading-relaxed">
                1. Place your personal images in <code className="text-[#C6A56A]">/public/photos/</code> (e.g.,{" "}
                <code className="text-[#C6A56A]">aishani_portrait.jpg</code>).
              </p>
              <p className="leading-relaxed">
                2. In <code className="text-[#C6A56A]">src/config/content.ts</code>, update the{" "}
                <code className="text-[#C6A56A]">gallery.photos</code> array with your titles, captions, and file paths.
              </p>
              <p className="text-[#D5A1A9]/70 italic pt-1 font-serif">
                The gallery will automatically adapt with museum matting, 3D perspective, and full-screen private salon viewing.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* PRIVATE VIEWING SALON LIGHTBOX (Portaled to document.body so fixed inset-0 always covers viewport) */}
      {activePhoto &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#070205]/95 p-3 sm:p-6 backdrop-blur-3xl animate-fade-in"
            onClick={handleClose}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Private salon plate preview"
          >
          {/* Curatorial Ambient Top Light */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-[#C6A56A]/10 blur-[100px]" />

          {/* Top Controls Bar */}
          <div className="absolute top-5 right-5 z-50 flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(!isZoomed);
              }}
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center border border-[#C6A56A]/30 bg-[#15060E]/80 text-[#F4EDE1] backdrop-blur-md transition-all hover:border-[#C6A56A] hover:bg-[#210912]"
              aria-label={isZoomed ? "Zoom out" : "Zoom in"}
            >
              {isZoomed ? <ZoomOut className="h-4 w-4 text-[#C6A56A]" /> : <ZoomIn className="h-4 w-4 text-[#C6A56A]" />}
            </button>

            <button
              onClick={handleClose}
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center border border-[#C6A56A]/30 bg-[#15060E]/80 text-[#F4EDE1] backdrop-blur-md transition-all hover:border-[#C6A56A] hover:bg-[#210912]"
              aria-label="Close salon viewing"
            >
              <X className="h-4 w-4 text-[#F4EDE1]" />
            </button>
          </div>

          {/* Navigation Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center border border-[#C6A56A]/30 bg-[#15060E]/85 text-[#F4EDE1] shadow-2xl backdrop-blur-md transition-all hover:border-[#C6A56A] hover:bg-[#210912]"
            aria-label="Previous plate"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#C6A56A]" />
          </button>

          {/* Navigation Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center border border-[#C6A56A]/30 bg-[#15060E]/85 text-[#F4EDE1] shadow-2xl backdrop-blur-md transition-all hover:border-[#C6A56A] hover:bg-[#210912]"
            aria-label="Next plate"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#C6A56A]" />
          </button>

          {/* Exhibition Plate Frame */}
          <div
            className="relative max-h-[92dvh] max-w-4xl w-full overflow-y-auto border border-[#C6A56A]/40 bg-[#10090C] shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header info bar */}
            <div className="flex items-center justify-between border-b border-[#C6A56A]/20 bg-[#15060E] px-4 py-2.5 text-[10px] tracking-[0.25em] text-[#C6A56A] uppercase font-sans">
              <span>SALON VIEWING ROOM</span>
              <span>
                PLATE {selectedIndex !== null ? selectedIndex + 1 : 1} OF {photos.length}
              </span>
            </div>

            {/* Artwork Container with Smooth Transition & Full-Resolution Zoom */}
            <div
              key={activePhoto.id}
              className={`relative h-[62vh] sm:h-[72vh] max-h-[820px] w-full bg-black overflow-hidden ${
                isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <div
                className="relative h-full w-full transition-transform duration-300 ease-out"
                style={{ transform: isZoomed ? "scale(1.4)" : "scale(1)" }}
              >
                <Image
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  fill
                  unoptimized
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Curatorial Plaque */}
            <div className="p-5 sm:p-7 bg-[#15060E] border-t border-[#C6A56A]/20 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-4">
                <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F4EDE1] font-normal">
                    {activePhoto.title}
                  </h3>
                  {activePhoto.tag && (
                    <span className="text-[10px] tracking-widest text-[#C6A56A] uppercase font-sans">
                      [{activePhoto.tag}]
                    </span>
                  )}
                </div>
                {activePhoto.date && (
                  <span className="text-xs text-[#D5A1A9]/80 font-sans tracking-wider">
                    {activePhoto.date}
                  </span>
                )}
              </div>
              <p className="font-serif italic text-sm sm:text-base text-[#F4EDE1]/80 leading-relaxed pt-1">
                &ldquo;{activePhoto.caption}&rdquo;
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}