export const brand = {
  name: "The Schneizer",
  handle: "theschneizer",
  short: "The Schneizer",
  tagline: "Talking. Replies. Schneizing.",
  oneLiner:
    "The Schneizer. Talking videos, reply videos, skits, and gym humor. If it is Schneizing, the S stays big.",
  mission:
    "Make gym comedy that people send to the group chat, then wear the joke out of the gym.",
  location: "On TikTok @theschneizer",
  email: "hello@theschneizer.com",
  collabEmail: "brands@theschneizer.com",
  socials: {
    tiktok: "https://www.tiktok.com/@theschneizer",
    instagram: "https://www.instagram.com/theschneizer",
    youtube: "https://www.youtube.com/@theschneizer",
    x: "https://x.com/theschneizer",
  },
  stats: [
    { label: "Format", value: "Talking" },
    { label: "Also", value: "Replies" },
    { label: "Ritual", value: "Schneizing" },
    { label: "Lane", value: "Gym humor" },
  ],
  phrases: [
    "SCHNEIZING IN SESSION",
    "THE SCHNEIZER",
    "TALKING VIDEOS",
    "REPLY VIDEOS",
    "GYM HUMOR ONLY",
    "S ALWAYS BIG",
    "SKIT THEN SET",
    "NO QUIET REST PERIODS",
  ],
} as const;

export type SocialPlatform = keyof typeof brand.socials;

export const nav = [
  { href: "/clips", label: "Clips" },
  { href: "/shop", label: "Shop" },
  { href: "/train", label: "Train" },
  { href: "/groqbot", label: "Groqbot" },
  { href: "/collab", label: "Brands" },
  { href: "/agents", label: "Agents" },
] as const;
