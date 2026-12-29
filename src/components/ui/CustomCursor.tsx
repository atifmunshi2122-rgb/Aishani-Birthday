"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const trailPos = useRef({ x: -100, y: -100 });
  const isVisibleRef = useRef(false);

  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouchDevice || prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        trailPos.current = { x: e.clientX, y: e.clientY };
        setIsVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = Boolean(
          target.tagName === "BUTTON" ||
            target.tagName === "A" ||
            target.tagName === "INPUT" ||
            target.closest("button") ||
            target.closest("a") ||
            target.getAttribute("role") === "button" ||
            target.getAttribute("tabindex") === "0"
        );
        setIsPointer((prev) => (prev !== isClickable ? isClickable : prev));
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let animId: number;
    const animateTrail = () => {
      trailPos.current.x += (mousePos.current.x - trailPos.current.x) * 0.22;
      trailPos.current.y += (mousePos.current.y - trailPos.current.y) * 0.22;

      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${trailPos.current.x}px, ${trailPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animId = requestAnimationFrame(animateTrail);
    };
    animId = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Core Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-[width,height,background-color,box-shadow] duration-100"
        style={{
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
          width: isPointer ? "10px" : "6px",
          height: isPointer ? "10px" : "6px",
          backgroundColor: isPointer ? "#D5A1A9" : "#E5C78A",
          boxShadow: isPointer
            ? "0 0 12px rgba(213, 161, 169, 0.9)"
            : "0 0 8px rgba(229, 199, 138, 0.85)",
        }}
      />

      {/* Trailing Soft Halo */}
      <div
        ref={haloRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border border-[#C6A56A]/45 transition-[width,height,background-color,border-color] duration-150"
        style={{
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
          width: isPointer ? "34px" : "24px",
          height: isPointer ? "34px" : "24px",
          backgroundColor: isPointer
            ? "rgba(213, 161, 169, 0.14)"
            : "rgba(198, 165, 106, 0.08)",
          boxShadow: "0 0 18px rgba(198, 165, 106, 0.22)",
        }}
      />
    </>
  );
}
