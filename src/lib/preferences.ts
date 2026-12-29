export type ExperienceMode = "cinematic" | "explore" | "calm";
export type LanguageCode = "en" | "bn";
export type AnimationIntensity = "full" | "subtle" | "off";
export type ThemeMode = "dark" | "light";

export interface VisitorPreferences {
  mode: ExperienceMode;
  language: LanguageCode;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  animationIntensity: AnimationIntensity;
  theme: ThemeMode;
}

const STORAGE_KEY = "aishani_birthday_prefs_v1";

export const DEFAULT_PREFERENCES: VisitorPreferences = {
  mode: "cinematic",
  language: "en",
  musicEnabled: true,
  sfxEnabled: true,
  animationIntensity: "full",
  theme: "dark",
};

export function loadPreferences(): VisitorPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return prefersReduced
        ? { ...DEFAULT_PREFERENCES, mode: "calm", animationIntensity: "off" }
        : DEFAULT_PREFERENCES;
    }
    const parsed = JSON.parse(raw) as Partial<VisitorPreferences>;
    return {
      mode: parsed.mode === "cinematic" || parsed.mode === "explore" || parsed.mode === "calm" ? parsed.mode : DEFAULT_PREFERENCES.mode,
      language: parsed.language === "bn" ? "bn" : "en",
      musicEnabled: typeof parsed.musicEnabled === "boolean" ? parsed.musicEnabled : DEFAULT_PREFERENCES.musicEnabled,
      sfxEnabled: typeof parsed.sfxEnabled === "boolean" ? parsed.sfxEnabled : DEFAULT_PREFERENCES.sfxEnabled,
      animationIntensity:
        parsed.animationIntensity === "full" ||
        parsed.animationIntensity === "subtle" ||
        parsed.animationIntensity === "off"
          ? parsed.animationIntensity
          : DEFAULT_PREFERENCES.animationIntensity,
      theme: parsed.theme === "light" ? "light" : "dark",
    };
  } catch {
    return prefersReduced
      ? { ...DEFAULT_PREFERENCES, mode: "calm", animationIntensity: "off" }
      : DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: VisitorPreferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function clearPreferences(): VisitorPreferences {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return DEFAULT_PREFERENCES;
}

export const UI_TRANSLATIONS: Record<
  LanguageCode,
  {
    siteTitle: string;
    happyBirthday: string;
    welcomeSubtitle: string;
    enterWorld: string;
    celebrationHeading: string;
    wishGardenHeading: string;
    creditsHeading: string;
    signature: string;
    preferencesTitle: string;
    modeLabel: string;
    languageLabel: string;
    musicLabel: string;
    sfxLabel: string;
    animationLabel: string;
    themeLabel: string;
    resetLabel: string;
    prevChapter: string;
    nextChapter: string;
  }
> = {
  en: {
    siteTitle: "Aishani's World",
    happyBirthday: "Happy Birthday,",
    welcomeSubtitle:
      "Today is all about celebrating you, your smile, your kindness, and wishing you a bright, joyful year ahead.",
    enterWorld: "Enter Your Birthday World",
    celebrationHeading: "Happy Birthday, Aishani!",
    wishGardenHeading: "Aishani's Magical Wish Garden",
    creditsHeading: "Aishani's Birthday Credits",
    signature: "With Best Wishes, Atif",
    preferencesTitle: "Experience Preferences",
    modeLabel: "Experience Mode",
    languageLabel: "Language",
    musicLabel: "Background Music",
    sfxLabel: "Sound Effects",
    animationLabel: "Animation Intensity",
    themeLabel: "Theme",
    resetLabel: "Reset Preferences",
    prevChapter: "Previous",
    nextChapter: "Next Chapter",
  },
  bn: {
    siteTitle: "ঐশানীর জন্মদিন",
    happyBirthday: "শুভ জন্মদিন,",
    welcomeSubtitle:
      "আজকের দিনটি শুধু তোমার হাসি, তোমার ভালো থাকা আর সামনে উজ্জ্বল সুন্দর একটি বছরের শুভকামনার জন্য।",
    enterWorld: "জন্মদিনের জগতে প্রবেশ করো",
    celebrationHeading: "শুভ জন্মদিন, ঐশানী!",
    wishGardenHeading: "ঐশানীর শুভেচ্ছা বাগান",
    creditsHeading: "জন্মদিনের সমাপ্তি ও শুভেচ্ছা",
    signature: "শুভেচ্ছান্তে, আতিফ (দাদা)",
    preferencesTitle: "অভিজ্ঞতা সেটিংস",
    modeLabel: "অভিজ্ঞতার ধরন",
    languageLabel: "ভাষা",
    musicLabel: "আবহ সংগীত",
    sfxLabel: "সাউন্ড এফেক্ট",
    animationLabel: "অ্যানিমেশন মাত্রা",
    themeLabel: "থিম",
    resetLabel: "রিসেট করুন",
    prevChapter: "পূর্ববর্তী",
    nextChapter: "পরবর্তী অধ্যায়",
  },
};
