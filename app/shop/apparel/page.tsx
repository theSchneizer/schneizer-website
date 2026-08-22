import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { apparel } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Apparel",
  description: "I'm a Schneizer tee.",
};

export default function ApparelPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <ProductGrid products={apparel()} />
    </section>
  );
}
