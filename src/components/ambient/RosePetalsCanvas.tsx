"use client";

import React, { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  depth: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
  wobble: number;
  wobbleSpeed: number;
}

const PETAL_COLORS = [
  "rgba(213, 161, 169, 0.72)", // Rose gold blush
  "rgba(244, 63, 94, 0.65)",   // Crimson rose
  "rgba(180, 48, 82, 0.78)",   // Deep burgundy petal
  "rgba(229, 199, 138, 0.48)", // Champagne gold accent petal
  "rgba(245, 213, 220, 0.55)", // Soft blush
];

export default function RosePetalsCanvas({
  count = 28,
  density = "medium",
}: {
  count?: number;
  density?: "low" | "medium" | "high";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const isCompactDevice = width < 768;
    const baseCount =
      density === "low" ? Math.floor(count * 0.5) : density === "high" ? Math.floor(count * 1.4) : count;
    const actualCount = isCompactDevice ? Math.max(6, Math.floor(baseCount * 0.55)) : baseCount;

    const petals: Petal[] = [];

    for (let i = 0; i < actualCount; i++) {
      const depth = 0.45 + Math.random() * 0.65;
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        depth,
        size: (Math.random() * 10 + 7) * depth,
        speedY: (Math.random() * 1.0 + 0.5) * depth,
        speedX: (Math.random() - 0.5) * 0.7,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.018,
        opacity: Math.min(0.85, (Math.random() * 0.4 + 0.35) * depth),
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        wobble: Math.random() * Math.PI,
        wobbleSpeed: Math.random() * 0.025 + 0.01,
      });
    }

    const drawPetal = (p: Petal, parallaxY: number) => {
      const drawY = ((p.y - parallaxY) % (height + 40) + (height + 40)) % (height + 40) - 20;
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, drawY);
      ctx.rotate(p.rotation + Math.sin(p.wobble) * 0.2);
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        -p.size * 0.8,
        -p.size * 0.4,
        -p.size * 0.6,
        -p.size * 1.4,
        0,
        -p.size * 1.5
      );
      ctx.bezierCurveTo(
        p.size * 0.6,
        -p.size * 1.4,
        p.size * 0.8,
        -p.size * 0.4,
        0,
        0
      );
      ctx.fill();

      ctx.strokeStyle = "rgba(244, 237, 225, 0.22)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.2);
      ctx.lineTo(0, -p.size * 1.2);
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const scrollY = window.scrollY || 0;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.7;
        p.rotation += p.rotationSpeed;
        p.wobble += p.wobbleSpeed;

        if (p.y > height + 40) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        drawPetal(p, scrollY * 0.035 * p.depth);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count, density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-10 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}
