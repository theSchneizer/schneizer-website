import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { sauces } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Sauce",
  description: "Schneiz Sauce.",
};

export default function SaucePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <ProductGrid products={sauces()} />
    </section>
  );
}
