import type { Metadata } from "next";
import Link from "next/link";
import { MerchArt } from "@/components/merch-art";
import { merch, money, programs } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Official Schneizer merch and training programs.",
};

function Grid({
  title,
  items,
}: {
  title: string;
  items: ReturnType<typeof merch>;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="display text-7xl sm:text-8xl">{title}</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <Link key={product.slug} href={`/shop/${product.slug}`} className="border border-line">
            <MerchArt slug={product.slug} className="aspect-[4/5]" />
            <div className="p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                {product.tag}
              </p>
              <p className="mt-1">{product.name}</p>
              <p className="mt-2 text-sm text-chalk/65">{product.blurb}</p>
              <p className="mt-3 text-acid">{money(product.priceCents)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function ShopPage() {
  return (
    <>
      <Grid title="MERCH" items={merch()} />
      <div className="border-t border-line">
        <Grid title="TRAIN" items={programs()} />
      </div>
    </>
  );
}
