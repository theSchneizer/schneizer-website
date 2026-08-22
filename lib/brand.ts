export const brand = {
  name: "The Schneizer",
  handle: "theschneizer",
  short: "The Schneizer",
  tagline: "Tshirts and sauces.",
  oneLiner: "Get your tshirts and sauces now.",
  mission: "Sell the joke people already wear and the sauce they already heard about.",
  portrait: "/portraits/theschneizer.jpg",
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
  ],
  phrases: ["I'M A SCHNEIZER", "SCHNEIZ SAUCE", "THE SCHNEIZER"],
} as const;

export type SocialPlatform = keyof typeof brand.socials;

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/shop/apparel", label: "Apparel" },
] as const;
