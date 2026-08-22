import type { Metadata } from "next";
import Link from "next/link";
import { MerchArt } from "@/components/merch-art";
import { apparel, money, sauces } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "I'm a Schneizer tee and Schneiz Sauce.",
};

function Grid({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: ReturnType<typeof apparel>;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="display text-7xl sm:text-8xl">{title}</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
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
      <Grid id="apparel" title="APPAREL" items={apparel()} />
      <div className="border-t border-line">
        <Grid id="sauce" title="SAUCE" items={sauces()} />
      </div>
    </>
  );
}
