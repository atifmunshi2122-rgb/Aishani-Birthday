"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  depth: number;
  radius: number;
  alpha: number;
  targetAlpha: number;
  speedAlpha: number;
  vx: number;
  vy: number;
  color: string;
  twinkleCross: boolean;
}

const GOLD_PALETTE = [
  "rgba(198, 165, 106, ", // Antique gold
  "rgba(229, 199, 138, ", // Champagne gold
  "rgba(244, 237, 225, ", // Warm ivory starlight
  "rgba(213, 161, 169, ", // Rose gold shimmer
];

export default function StarFieldCanvas({ particleCount = 45 }: { particleCount?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const actualCount = width < 768 ? Math.max(12, Math.floor(particleCount * 0.55)) : particleCount;
    const particles: Particle[] = [];

    for (let i = 0; i < actualCount; i++) {
      const depth = 0.4 + Math.random() * 0.8;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        radius: (Math.random() * 1.6 + 0.5) * depth,
        alpha: Math.random() * 0.65 + 0.1,
        targetAlpha: Math.random() * 0.8 + 0.2,
        speedAlpha: Math.random() * 0.015 + 0.005,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (-Math.random() * 0.26 - 0.08) * depth,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        twinkleCross: i % 5 === 0,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const scrollY = window.scrollY || 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (Math.abs(p.alpha - p.targetAlpha) < 0.05) {
          p.targetAlpha = Math.random() * 0.8 + 0.15;
        }
        p.alpha += (p.targetAlpha - p.alpha) * p.speedAlpha;

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const drawY = ((p.y - scrollY * 0.025 * p.depth) % (height + 20) + (height + 20)) % (height + 20) - 10;

        const glow = ctx.createRadialGradient(p.x, drawY, 0, p.x, drawY, p.radius * 3.2);
        glow.addColorStop(0, `${p.color}${p.alpha})`);
        glow.addColorStop(1, `${p.color}0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `${p.color}${Math.min(1, p.alpha * 1.4)})`;
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.twinkleCross && p.alpha > 0.55) {
          ctx.strokeStyle = `${p.color}${p.alpha * 0.6})`;
          ctx.lineWidth = 0.6;
          const arm = p.radius * 3.2;
          ctx.beginPath();
          ctx.moveTo(p.x - arm, drawY);
          ctx.lineTo(p.x + arm, drawY);
          ctx.moveTo(p.x, drawY - arm);
          ctx.lineTo(p.x, drawY + arm);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
}
