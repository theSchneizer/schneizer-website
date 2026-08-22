export type ProductKind = "apparel" | "sauce";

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

export const products: Product[] = [
  {
    slug: "im-a-schneizer-tee",
    kind: "apparel",
    name: "I'm a Schneizer Tee",
    priceCents: 3600,
    tag: "Apparel",
    blurb: "The shirt he already wears. I'm a Schneizer. S stays big.",
    details:
      "The real tee. Black, chest print, no tiny logo. If someone asks, you are a Schneizer.",
    image: "/shop/im-a-schneizer-tee.svg",
    colors: ["Ink"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    inStock: true,
    featured: true,
  },
  {
    slug: "schneiz-sauce",
    kind: "sauce",
    name: "Schneiz Sauce",
    priceCents: 1800,
    tag: "Sauce",
    blurb: "The special Schneiz Sauce. Shake it. Drizzle it. Schneize it.",
    details:
      "The bottle from the talking video. Not a bland gym condiment. A punchline you put on food.",
    image: "/shop/schneiz-sauce.svg",
    colors: ["Original"],
    sizes: ["Bottle"],
    inStock: true,
    featured: true,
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
  return products;
}

export function apparel() {
  return products.filter((product) => product.kind === "apparel");
}

export function sauces() {
  return products.filter((product) => product.kind === "sauce");
}

export function featuredMerch() {
  return products.filter((product) => product.featured);
}

export const categories = [
  {
    slug: "apparel",
    name: "Apparel",
    href: "/shop/apparel",
    image: "/shop/apparel-cover.jpg",
  },
  {
    slug: "sauce",
    name: "Sauce",
    href: "/shop/sauce",
    image: "/shop/sauce-cover.jpg",
  },
] as const;
