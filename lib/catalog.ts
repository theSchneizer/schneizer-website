export type ProductKind = "merch" | "program";

export type Product = {
  slug: string;
  kind: ProductKind;
  name: string;
  priceCents: number;
  tag: string;
  blurb: string;
  details: string;
  image: string;
  colors: string[];
  sizes: string[];
  inStock: boolean;
  featured: boolean;
};

export type ClipKind = "talking" | "reply" | "skit" | "schneizing";

export type Clip = {
  id: string;
  title: string;
  caption: string;
  duration: string;
  views: string;
  hook: string;
  kind: ClipKind;
  poster: string;
  tiktok: string;
};

export const products: Product[] = [
  {
    slug: "im-a-schneizer-tee",
    kind: "merch",
    name: "I'm a Schneizer Tee",
    priceCents: 3600,
    tag: "His tee",
    blurb: "The one he already wears. I'm a Schneizer. S stays big.",
    details:
      "The real shirt. Black tee, chest print, no tiny logo hiding in the corner. If someone asks, you are a Schneizer.",
    image: "/shop/im-a-schneizer-tee.svg",
    colors: ["Ink"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    inStock: true,
    featured: true,
  },
  {
    slug: "schneiz-sauce",
    kind: "merch",
    name: "Schneiz Sauce",
    priceCents: 1800,
    tag: "Special recipe",
    blurb: "The sauce from the talking video. Shake it. Drizzle it. Schneize it.",
    details:
      "The special Schneiz Sauce. He already made the talking video. Bottle lands with the same energy. Not a bland gym condiment. A punchline you can put on food.",
    image: "/shop/schneiz-sauce.svg",
    colors: ["Original"],
    sizes: ["Bottle"],
    inStock: true,
    featured: true,
  },
  {
    slug: "pump-protocol-tee",
    kind: "merch",
    name: "Pump Protocol Tee",
    priceCents: 3900,
    tag: "Drop 01",
    blurb: "Heavy cotton. Acid mark on the chest. Built for the walk from rack to mirror.",
    details:
      "240gsm oversized tee. Rib collar that survives laundry. Print sits high so the camera catches it.",
    image: "/shop/pump-protocol-tee.svg",
    colors: ["Ink", "Acid", "Chalk"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    inStock: true,
    featured: false,
  },
  {
    slug: "wordmark-hoodie",
    kind: "merch",
    name: "Schneizer Wordmark Hoodie",
    priceCents: 6900,
    tag: "Core",
    blurb: "The one you wear out of the gym when the clip already did the talking.",
    details:
      "Fleece that actually holds shape. Hidden phone pocket. Wordmark across the back like a tour merch piece.",
    image: "/shop/wordmark-hoodie.svg",
    colors: ["Ink", "Concrete"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    inStock: true,
    featured: true,
  },
  {
    slug: "skip-day-tank",
    kind: "merch",
    name: "Skip Day Is A Myth Tank",
    priceCents: 3400,
    tag: "Meme",
    blurb: "For people who film the warmup and still finish the set.",
    details: "Dropped armholes. Slight crop. The joke is on the front so comments write themselves.",
    image: "/shop/skip-day-tank.svg",
    colors: ["Ink", "Hot"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    featured: false,
  },
  {
    slug: "acid-drop-shorts",
    kind: "merch",
    name: "Acid Drop Shorts",
    priceCents: 4200,
    tag: "Train",
    blurb: "7 inch inseam. No zipper drama. Lime stitch so the clip grades itself.",
    details: "Stretch shell, liner that does not fight you, and a waistband that stays put on lunges.",
    image: "/shop/acid-drop-shorts.svg",
    colors: ["Ink", "Acid"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    featured: false,
  },
  {
    slug: "chalk-dust-cap",
    kind: "merch",
    name: "Chalk Dust Cap",
    priceCents: 3200,
    tag: "Daily",
    blurb: "Low profile. Sweat-proof brim. Looks like you just left a serious gym.",
    details: "Washed cotton, metal buckle, tiny Schneizer stamp on the side.",
    image: "/shop/chalk-dust-cap.svg",
    colors: ["Ink", "Chalk"],
    sizes: ["One size"],
    inStock: true,
    featured: false,
  },
  {
    slug: "sticker-pack",
    kind: "merch",
    name: "Chaos Sticker Pack",
    priceCents: 1200,
    tag: "Free shipping",
    blurb: "Six die-cuts for laptops, shakers, and the friend who still skips legs.",
    details: "Vinyl, dishwasher-safe enough for a shaker, ugly-funny on purpose.",
    image: "/shop/sticker-pack.svg",
    colors: ["Mix"],
    sizes: ["Pack"],
    inStock: true,
    featured: false,
  },
  {
    slug: "first-plate-protocol",
    kind: "program",
    name: "First Plate Protocol",
    priceCents: 2900,
    tag: "8 weeks",
    blurb: "For the first serious block. Simple lifts, filmed cues, no 40-page PDF novel.",
    details:
      "3 days a week. Video checkpoints. A grocery list that is not a personality. Download after checkout.",
    image: "/shop/first-plate-protocol.svg",
    colors: ["Digital"],
    sizes: ["PDF + clips"],
    inStock: true,
    featured: true,
  },
  {
    slug: "schneizer-split",
    kind: "program",
    name: "Schneizer Split",
    priceCents: 3900,
    tag: "PPL",
    blurb: "Push. Pull. Legs. Meme captions included so you actually post the work.",
    details: "6 day optional, 4 day busy-life version. Warmup cards. How to film a set without being that guy.",
    image: "/shop/schneizer-split.svg",
    colors: ["Digital"],
    sizes: ["PDF + clips"],
    inStock: true,
    featured: true,
  },
  {
    slug: "cut-without-crying",
    kind: "program",
    name: "Cut Without Crying",
    priceCents: 4900,
    tag: "Nutrition",
    blurb: "A cut you can keep while still making clips. No crash. No sad salad cult.",
    details: "Macros that flex around real food. Weekly check prompts. What to do when hunger gets loud.",
    image: "/shop/cut-without-crying.svg",
    colors: ["Digital"],
    sizes: ["PDF"],
    inStock: true,
    featured: false,
  },
];

export const clips: Clip[] = [
  {
    id: "schneiz-sauce-talk",
    title: "Schneiz Sauce",
    caption: "Talking video. The special recipe. He will not give the grams.",
    duration: "0:21",
    views: "Talking",
    hook: "Straight to camera about the sauce. Then you buy the bottle.",
    kind: "talking",
    poster: "/shop/schneiz-sauce.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
  {
    id: "schneizing",
    title: "Schneizing",
    caption: "The routine. The religion. The S stays big.",
    duration: "0:14",
    views: "Trending",
    hook: "Talking video. How to Schneize without making it weird.",
    kind: "schneizing",
    poster: "/clips/schneizing.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
  {
    id: "rest-period-reply",
    title: "Rest Period Reply",
    caption: "You took eight minutes. I took that personally.",
    duration: "0:11",
    views: "Reply",
    hook: "Reply video. Their clip on top, The Schneizer underneath.",
    kind: "reply",
    poster: "/clips/rest-reply.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
  {
    id: "talking-to-camera",
    title: "Talking To Camera",
    caption: "No dance. No filter. Just the truth about chest day.",
    duration: "0:18",
    views: "Talking",
    hook: "Straight to lens. Gym humor, no montage.",
    kind: "talking",
    poster: "/clips/talking.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
  {
    id: "protein-court",
    title: "Protein Court",
    caption: "Guilty of skipping the shake. Sentenced to another set.",
    duration: "0:15",
    views: "Skit",
    hook: "Courtroom audio. One shaker. No mercy.",
    kind: "skit",
    poster: "/clips/protein-court.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
  {
    id: "mirror-negotiation",
    title: "Mirror Negotiation",
    caption: "He asked the mirror for a pump. The mirror said earn it.",
    duration: "0:09",
    views: "Hot",
    hook: "Talking video in the gym mirror.",
    kind: "talking",
    poster: "/clips/mirror.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
  {
    id: "skip-day-audit",
    title: "Skip Day Audit",
    caption: "Your story said rest. Your coffee said betrayal.",
    duration: "0:10",
    views: "Roast",
    hook: "Reply to the rest-day story. Schneizing continues.",
    kind: "reply",
    poster: "/clips/skip-day.svg",
    tiktok: "https://www.tiktok.com/@theschneizer",
  },
];

export function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function merch() {
  return products.filter((product) => product.kind === "merch");
}

export function programs() {
  return products.filter((product) => product.kind === "program");
}

export function featuredMerch() {
  return merch().filter((product) => product.featured);
}
