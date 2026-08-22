import type { Metadata } from "next";
import { CategoryGrid } from "@/components/category-card";

export const metadata: Metadata = {
  title: "Shop",
  description: "Apparel and sauce.",
};

export default function ShopPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <CategoryGrid />
    </section>
  );
}
