export const brand = {
  name: "The Schneizer",
  handle: "theschneizer",
  short: "The Schneizer",
  tagline: "Tee. Sauce. Schneizing.",
  oneLiner: "The Schneizer. I'm a Schneizer tee. Schneiz Sauce. More drops later.",
  mission: "Sell the joke people already wear and the sauce they already heard about.",
  location: "TikTok and Instagram @theschneizer",
  email: "hello@theschneizer.com",
  collabEmail: "brands@theschneizer.com",
  socials: {
    tiktok: "https://www.tiktok.com/@theschneizer",
    instagram: "https://www.instagram.com/theschneizer/",
    youtube: "https://www.youtube.com/@theschneizer",
    x: "https://x.com/theschneizer",
  },
  stats: [
    { label: "Apparel", value: "The tee" },
    { label: "Pantry", value: "The sauce" },
    { label: "Next", value: "Shoes later" },
    { label: "S", value: "Always big" },
  ],
  phrases: [
    "I'M A SCHNEIZER",
    "SCHNEIZ SAUCE",
    "THE SCHNEIZER",
    "S ALWAYS BIG",
    "MORE DROPS COMING",
  ],
} as const;

export type SocialPlatform = keyof typeof brand.socials;

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/shop#apparel", label: "Apparel" },
  { href: "/shop#sauce", label: "Sauce" },
  { href: "https://www.instagram.com/theschneizer/", label: "Instagram", external: true },
  { href: "https://www.tiktok.com/@theschneizer", label: "TikTok", external: true },
] as const;
