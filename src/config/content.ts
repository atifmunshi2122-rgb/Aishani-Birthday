// Centralized Content Configuration for Aishani's Birthday World
// Sender: Atif (friend & older-brother figure / Dada)
// Recipient: Aishani
// See CONTENT_GUIDE.md in the project root for photo & audio naming conventions.

export interface TimelineEvent {
  id: string;
  year: string;
  date?: string;
  dateStr?: string;
  tag: string;
  title: string;
  description: string;
  image?: string;
  caption?: string;
  quote?: string;
  icon: "school" | "journey" | "heart" | "sparkles";
  accentColor?: string;
  isPlaceholder?: boolean;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption?: string;
  date?: string;
  url: string;
  tag?: string;
  category: string;
  aspect?: "portrait" | "landscape" | "square";
  isPlaceholder?: boolean;
}

export interface HiddenMessage {
  id: string;
  triggerName: string;
  triggerHint: string;
  icon: "rose" | "star" | "bottle" | "lock";
  title: string;
  message: string;
  subtitle: string;
}

export interface BirthdayWishItem {
  id: string;
  label: string;
  title: string;
  message: string;
}

export interface SpecialMessagesConfig {
  sectionTag: string;
  heading: string;
  openingGreeting: string;
  specialMessage: string;
  wishes: BirthdayWishItem[];
  quote?: {
    text: string;
    attribution?: string;
  };
  finalAppreciation: string;
}

export const SITE_CONFIG = {
  names: {
    recipient: "Aishani",
    sender: "Atif",
    senderRole: "Older Brother (Dada)",
    fullNameRecipient: "Aishani",
    nicknames: ["Birthday Star", "Aishani"],
  },

  dates: {
    // Aishani's birthday in ISO 8601 with Asia/Kolkata timezone offset (+05:30)
    birthdayTarget: "2026-12-29T00:00:00+05:30",
    timezone: "Asia/Kolkata",
    birthdayDisplay: "29 December 2026",
    relationshipStart: "[SPECIAL DATE]",
    relationshipMilestoneText: "29 December 2026 — Celebrating Aishani's Special Day.",
  },

  meta: {
    title: "Aishani's Birthday World",
    description: "A warm, heartfelt birthday surprise crafted for Aishani by Atif.",
  },

  passwordProtection: {
    // Default secret password if not specified via environment variable SURPRISE_PASSWORD
    defaultPassword: "aishani2912",
    hint: "Enter the secret password shared with you to unlock this birthday world.",
    welcomeMessage: "A Little Surprise Awaits You, Aishani...",
    welcomeSubtitle: "Your Dada has put together a cheerful birthday space just for you.",
    inputPlaceholder: "Enter your secret password",
    unlockButtonText: "Unlock Your Surprise",
  },

  welcomeSection: {
    preTitle: "A Birthday Celebration For Aishani",
    mainHeading: "Celebrating Aishani's Special Day",
    birthdayGreeting: "Happy Birthday, Aishani!",
    supportingText:
      "Today is all about celebrating you, your smile, your kindness, and wishing you a bright, joyful year ahead.",
    enterButtonText: "Enter Your Birthday World",
  },

  celebrationSection: {
    mainHeading: "Happy Birthday, Aishani!",
    cakeSubtitle: "Make a wish and blow out the candles!",
    birthdayWishPrompt: "Click the candles to blow them out with a wish ✨",
    blownWishText: "May every good wish you make today bring you happiness and success!",
    countdownTitle: "Counting Down to Your Special Day",
    celebrationArrivalText:
      "Today is the day! Wishing you laughter, good health, and a wonderful year ahead.",
  },

  specialMessages: {
    sectionTag: "BIRTHDAY DEDICATION",
    heading: "Warm Wishes For Aishani",
    openingGreeting: "Happy Birthday, Aishani!",
    specialMessage:
      "Wishing you a truly joyful 29th of December. May the year ahead bring you confidence, peace of mind, and plenty of reasons to smile.",
    wishes: [
      {
        id: "wish-joy",
        label: "WISH 01",
        title: "Happiness & Peace",
        message:
          "May your days ahead be filled with calm mornings, cheerful moments, and the warmth of family and good friends.",
      },
      {
        id: "wish-dreams",
        label: "WISH 02",
        title: "Strength & Success",
        message:
          "Keep believing in yourself and chasing your goals. Your Dada is always cheering for your growth and every milestone you reach.",
      },
      {
        id: "wish-light",
        label: "WISH 03",
        title: "Kindness & Laughter",
        message:
          "Never lose the warmth, humor, and sincerity that make you such a wonderful friend and younger sister to have around.",
      },
    ],
    quote: {
      text: "Wishing you a year that rewards your hard work, protects your peace, and brings bright memories at every turn.",
      attribution: "With Best Wishes · Atif (Dada)",
    },
    finalAppreciation:
      "Have the happiest birthday, Aishani — always rooting for you!",
  } as SpecialMessagesConfig,

  timeline: [
    {
      id: "chapter-01-first-message",
      year: "Chapter 01",
      tag: "The Beginning",
      title: "The First Message",
      description:
        "It all started with a simple message from you. You texted me because you wanted to ask something about your crush, who happened to be in my section. Little did we know that one small question would become the beginning of a lovely friendship.",
      icon: "school",
      accentColor: "#fb7185",
      isPlaceholder: false,
    },
    {
      id: "chapter-02-crush-conversation",
      year: "Chapter 02",
      tag: "Getting to Know Each Other",
      title: "The Crush Conversation",
      description:
        "At first, most of our conversations were about your crush. You had questions, and I happened to be someone who could help. Back then, we were just getting to know each other.",
      icon: "journey",
      accentColor: "#e2c974",
      isPlaceholder: false,
    },
    {
      id: "chapter-03-beyond-first-question",
      year: "Chapter 03",
      tag: "Growing Closer",
      title: "Beyond the First Question",
      description:
        "But our conversations didn't end with that one question. Slowly, we started talking about other things, too. One conversation led to another, and we gradually got to know each other better.",
      icon: "journey",
      accentColor: "#e2c974",
      isPlaceholder: false,
    },
    {
      id: "chapter-04-close-friends",
      year: "Chapter 04",
      tag: "A Genuine Bond",
      title: "From New Acquaintances to Close Friends",
      description:
        "As time passed, our conversations became more natural, and our bond grew stronger. Without even planning it, we went from being two people who barely knew each other to becoming close friends.",
      icon: "heart",
      accentColor: "#f43f5e",
      isPlaceholder: false,
    },
    {
      id: "chapter-05-friendship-celebrating",
      year: "Chapter 05",
      tag: "Looking Back",
      title: "A Friendship Worth Celebrating",
      description:
        "Looking back, it feels special to remember how everything began with such a simple message. The beginning may have been ordinary, but the friendship that grew from it became a beautiful part of the journey.",
      icon: "sparkles",
      accentColor: "#C6A56A",
      isPlaceholder: false,
    },
    {
      id: "birthday-celebration",
      year: "29 December 2026",
      date: "29 December 2026",
      dateStr: "29 December 2026",
      tag: "A Little Birthday Note",
      title: "Happy Birthday, Aishani!",
      description:
        "Aishani, may this new chapter of your life bring you happiness, success, confidence, and countless beautiful moments. Keep smiling, keep growing, and always stay true to yourself. May our friendship continue to remain as special and genuine as it is today.",
      quote: "With Best Wishes, Atif",
      icon: "sparkles",
      accentColor: "#f43f5e",
      isPlaceholder: false,
    },
  ] as TimelineEvent[],

  gallery: {
    title: "Moments & Memories of Aishani",
    subtitle: "A Polaroid-inspired editorial gallery ready for Aishani's favorite photographs and captions.",
    emptyNotice:
      "Personal photos of Aishani can be added anytime in /public/photos/ and configured in src/config/content.ts.",
    categories: ["All", "Portraits", "Celebrations", "Memories"],
    photos: [
      {
        id: "moment-1",
        title: "Crimson Elegance",
        caption: "Warm smiles and effortless grace — wishing you the brightest birthday, Aishani!",
        date: "29 December 2026",
        url: "/photos/aishani-01.jpg",
        tag: "Plate I",
        category: "Portraits",
        aspect: "square",
        isPlaceholder: false,
      },
      {
        id: "moment-2",
        title: "Grace in Tradition",
        caption: "Sunlight, serenity, and timeless elegance in a floral saree.",
        date: "Portrait",
        url: "/photos/aishani-02.jpg",
        tag: "Plate II",
        category: "Portraits",
        aspect: "square",
        isPlaceholder: false,
      },
      {
        id: "moment-3",
        title: "Royal Blue & Gold",
        caption: "Dressed to shine — may your year ahead sparkle just as brightly.",
        date: "Celebration",
        url: "/photos/aishani-03.jpg",
        tag: "Plate III",
        category: "Celebrations",
        aspect: "portrait",
        isPlaceholder: false,
      },
      {
        id: "moment-4",
        title: "Under Golden Lights",
        caption: "Surrounded by warmth, laughter, and festive lights.",
        date: "Festive",
        url: "/photos/aishani-04.jpg",
        tag: "Plate IV",
        category: "Celebrations",
        aspect: "square",
        isPlaceholder: false,
      },
      {
        id: "moment-5",
        title: "Ivory Evening Glow",
        caption: "Stepping into a new year with grace, confidence, and joy.",
        date: "29 December 2026",
        url: "/photos/aishani-05.jpg",
        tag: "Plate V",
        category: "Memories",
        aspect: "square",
        isPlaceholder: false,
      },
      {
        id: "moment-6",
        title: "Heritage Archway",
        caption: "Calm poise in teal and sandstone — wishing you strength and serenity.",
        date: "Portrait",
        url: "/photos/aishani-06.jpg",
        tag: "Plate VI",
        category: "Portraits",
        aspect: "square",
        isPlaceholder: false,
      },
      {
        id: "moment-7",
        title: "Teal Saree Grace",
        caption: "Timeless elegance and warm confidence on your special day.",
        date: "Memories",
        url: "/photos/aishani-07.jpg",
        tag: "Plate VII",
        category: "Memories",
        aspect: "square",
        isPlaceholder: false,
      },
      {
        id: "moment-8",
        title: "By The River",
        caption: "Peaceful horizons and bright skies ahead — Happy Birthday, Aishani!",
        date: "29 December 2026",
        url: "/photos/aishani-08.jpg",
        tag: "Plate VIII",
        category: "Memories",
        aspect: "square",
        isPlaceholder: false,
      },
    ] as GalleryPhoto[],
  },

  loveLetter: {
    envelopeTitle: "A Birthday Note From Atif",
    envelopeSubtitle: "Tap the wax seal to unfold a birthday note from your Dada...",
    salutation: "Dear Aishani,",
    paragraphs: [
      "Happy Birthday, Aishani!",
      "I wanted to put together this little birthday space to wish you a wonderful 29th of December and to remind you how glad I am to have you as a good friend and younger sister.",
      "As you step into another year, I hope you stay confident in your abilities, take good care of yourself, and keep moving toward everything you hope to achieve.",
      "No matter what challenges or busy days come your way, remember that your Dada is always cheering for you and wishing you the very best.",
      "Have a joyful celebration today and a bright, fulfilling year ahead!",
    ],
    birthdayWish: "May this year bring you good health, steady strength, genuine happiness, and every success you work toward.",
    closing: "With Best Wishes,",
    signature: "Atif",
    date: "29 December 2026",
  },

  hiddenMessages: [
    {
      id: "blooming-rose",
      triggerName: "The Birthday Rose",
      triggerHint: "Tap to unveil the first birthday wish",
      icon: "rose",
      title: "A Birthday Wish in Bloom 🌹",
      subtitle: "Birthday Token I · From Atif",
      message:
        "Wishing you a year that brings fresh energy, cheerful mornings, and plenty of reasons to smile, Aishani.",
    },
    {
      id: "wishing-star",
      triggerName: "The Midnight Star",
      triggerHint: "Tap the brightest star in the sky",
      icon: "star",
      title: "Aim High & Shine ⭐",
      subtitle: "Birthday Token II · From Atif",
      message:
        "Keep aiming high and trusting your own path. You have so much potential, and better things are always ahead of you.",
    },
    {
      id: "driftwood-bottle",
      triggerName: "The Glass Bottle",
      triggerHint: "Retrieve the note drifting on quiet waters",
      icon: "bottle",
      title: "A Note of Encouragement 📜",
      subtitle: "Birthday Token III · From Atif",
      message:
        "Thank you for being a genuine, kind, and thoughtful friend. Always stay true to yourself and never doubt your worth.",
    },
    {
      id: "golden-blessing",
      triggerName: "The Golden Keepsake",
      triggerHint: "Open the golden birthday blessing",
      icon: "lock",
      title: "A Dada's Birthday Blessing ✨",
      subtitle: "Birthday Token IV · From Atif",
      message:
        "May you always stay happy, healthy, and surrounded by people who appreciate and support you. Happy Birthday, Aishani!",
    },
  ] as HiddenMessage[],

  music: {
    trackTitle: "A Melody of Soft Rain & Roses",
    artist: "Birthday Soundtrack for Aishani",
    audioSrc: "", // Optional: place a permitted .mp3 at public/music/aishani-birthday.mp3 and set "/music/aishani-birthday.mp3"; empty uses built-in synthetic piano
    voiceNoteSrc: "", // Optional: place a permitted voice recording at public/music/atif-voice-note.mp3 and set "/music/atif-voice-note.mp3"
    voiceNoteTitle: "A Birthday Voice Note From Atif (Dada)",
    emptyMessage: "Playing custom piano chime synthesizer created for Aishani's birthday.",
    subtitle: "A gentle melody to accompany Aishani's birthday celebration.",
  },

  finalGift: {
    sectionHeading: "One Last Little Surprise...",
    sectionSubtitle: "Something cheerful is waiting inside this box, just for Aishani.",
    buttonText: "Open Your Gift 🎁",
    openedHeading: "Happy Birthday, Aishani! ✨",
    messageBody: [
      "Happy Birthday, Aishani!",
      "May today bring you lots of laughter, good memories, and everything that makes you smile.",
      "Keep shining, keep growing, and know that your Dada is always wishing the best for you.",
      "Have an amazing year ahead!",
    ],
    signoff: "With Best Wishes,",
    senderName: "Atif",
    closingCard: "Made With Care, Just For You.",
    closingSubtitle: "Aishani's Birthday World • 29 December 2026",
    footerSignature: "Crafted with warm birthday wishes for Aishani by Atif.",
  },
};
