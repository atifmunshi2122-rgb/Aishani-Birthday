export type AnimationPresetName = "subtle" | "elegant" | "cinematic" | "magical" | "grand";

export type WorldTransitionType =
  | "golden-portal"
  | "circular-iris"
  | "page-burn"
  | "glass-shatter"
  | "liquid-gold"
  | "cinematic-freeze"
  | "camera-push"
  | "particle-rebuild"
  | "golden-sweep"
  | "morph-shape"
  | "crossfade-reverse";

export interface AnimationPreset {
  name: AnimationPresetName;
  durationMs: number;
  easing: string;
  delayMs: number;
  staggerMs: number;
  intensity: number; // 0..1
  reducedMotionFallback: string;
}

export const ANIMATION_PRESETS: Record<AnimationPresetName, AnimationPreset> = {
  subtle: {
    name: "subtle",
    durationMs: 320,
    easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    delayMs: 0,
    staggerMs: 40,
    intensity: 0.35,
    reducedMotionFallback: "opacity-100",
  },
  elegant: {
    name: "elegant",
    durationMs: 550,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    delayMs: 60,
    staggerMs: 75,
    intensity: 0.65,
    reducedMotionFallback: "opacity-100",
  },
  cinematic: {
    name: "cinematic",
    durationMs: 750,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    delayMs: 100,
    staggerMs: 90,
    intensity: 0.85,
    reducedMotionFallback: "opacity-100",
  },
  magical: {
    name: "magical",
    durationMs: 850,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    delayMs: 80,
    staggerMs: 110,
    intensity: 0.9,
    reducedMotionFallback: "opacity-100",
  },
  grand: {
    name: "grand",
    durationMs: 1100,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    delayMs: 120,
    staggerMs: 130,
    intensity: 1,
    reducedMotionFallback: "opacity-100",
  },
};

export const WORLD_TRANSITION_MAP: Record<number, WorldTransitionType> = {
  0: "golden-portal",
  1: "circular-iris",
  2: "glass-shatter",
  3: "cinematic-freeze",
  4: "particle-rebuild",
  5: "liquid-gold",
};

export function getWorldTransition(
  fromIndex: number,
  toIndex: number,
  reducedMotion: boolean
): { type: WorldTransitionType; durationMs: number; switchAtMs: number } {
  if (reducedMotion) {
    return { type: "crossfade-reverse", durationMs: 0, switchAtMs: 0 };
  }
  if (toIndex < fromIndex) {
    return { type: "crossfade-reverse", durationMs: 650, switchAtMs: 260 };
  }
  const type = WORLD_TRANSITION_MAP[toIndex] || "golden-portal";
  const durationMs =
    type === "page-burn" || type === "glass-shatter" || type === "liquid-gold" ? 1050 : 950;
  const switchAtMs = Math.round(durationMs * 0.42);
  return { type, durationMs, switchAtMs };
}

/**
 * Central Animation Orchestrator for timing, cancellation, and world pause state.
 */
export class AnimationOrchestrator {
  private timers = new Set<ReturnType<typeof setTimeout>>();
  private paused = false;

  public setPaused(paused: boolean) {
    this.paused = paused;
    if (paused) this.cancelAll();
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public schedule(fn: () => void, delayMs: number): ReturnType<typeof setTimeout> | null {
    if (this.paused) return null;
    const id = setTimeout(() => {
      this.timers.delete(id);
      if (!this.paused) fn();
    }, delayMs);
    this.timers.add(id);
    return id;
  }

  public cancelAll() {
    this.timers.forEach((id) => clearTimeout(id));
    this.timers.clear();
  }
}
