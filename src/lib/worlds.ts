export interface WorldDefinition {
  index: number;
  id: string;
  code: string;
  title: string;
  subtitle: string;
  intro: string;
}

export const BIRTHDAY_WORLDS: WorldDefinition[] = [
  {
    index: 0,
    id: "welcome-world",
    code: "WORLD 01",
    title: "Welcome World",
    subtitle: "Aishani's Birthday Sanctuary",
    intro: "Step inside a warm birthday celebration crafted with care by Atif (Dada).",
  },
  {
    index: 1,
    id: "celebration-world",
    code: "WORLD 02",
    title: "Celebration World",
    subtitle: "Cake, Candles & Warm Wishes",
    intro: "Make a birthday wish, blow out the candles, and read heartfelt wishes from Atif.",
  },
  {
    index: 2,
    id: "memory-world",
    code: "WORLD 03",
    title: "Memory World",
    subtitle: "Gallery, Film Strip & Milestones",
    intro: "Explore Aishani's photographs, video memory, and birthday timeline.",
  },
  {
    index: 3,
    id: "letter-world",
    code: "WORLD 04",
    title: "Letter World",
    subtitle: "Birthday Note & Voice Cinema",
    intro: "Break the wax seal on a personal birthday letter and voice message from Dada.",
  },
  {
    index: 4,
    id: "wish-garden-world",
    code: "WORLD 05",
    title: "Wish Garden World",
    subtitle: "Magical Garden, Sky & Surprises",
    intro: "Bloom the twilight flowers, light the birthday sky, and discover hidden surprises.",
  },
  {
    index: 5,
    id: "finale-world",
    code: "WORLD 06",
    title: "Grand Finale World",
    subtitle: "Gift Reveal, Credits & Storybook",
    intro: "Unwrap the final birthday gift, watch the end credits, and save your A4 storybook.",
  },
];

export interface WorldProgressState {
  currentWorldIndex: number;
  visitedWorlds: number[];
}

const PROGRESS_KEY = "aishani_world_progress_v1";

export const DEFAULT_WORLD_PROGRESS: WorldProgressState = {
  currentWorldIndex: 0,
  visitedWorlds: [0],
};

export function loadWorldProgress(): WorldProgressState {
  if (typeof window === "undefined") return DEFAULT_WORLD_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_WORLD_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<WorldProgressState>;
    const idx =
      typeof parsed.currentWorldIndex === "number" &&
      parsed.currentWorldIndex >= 0 &&
      parsed.currentWorldIndex < BIRTHDAY_WORLDS.length
        ? parsed.currentWorldIndex
        : 0;
    const visited = Array.isArray(parsed.visitedWorlds)
      ? parsed.visitedWorlds.filter(
          (v): v is number => typeof v === "number" && v >= 0 && v < BIRTHDAY_WORLDS.length
        )
      : [0];
    if (!visited.includes(idx)) visited.push(idx);
    return { currentWorldIndex: idx, visitedWorlds: visited };
  } catch {
    return DEFAULT_WORLD_PROGRESS;
  }
}

export function saveWorldProgress(state: WorldProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignore unavailable localStorage
  }
}

export function clearWorldProgress(): WorldProgressState {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(PROGRESS_KEY);
    } catch {
      // Ignore unavailable localStorage
    }
  }
  return DEFAULT_WORLD_PROGRESS;
}
