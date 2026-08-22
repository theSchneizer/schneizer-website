import Link from "next/link";
import { MerchArt } from "@/components/merch-art";
import { money, type Product } from "@/lib/catalog";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {products.map((product) => (
        <Link key={product.slug} href={`/shop/${product.slug}`} className="border border-line">
          <MerchArt slug={product.slug} className="aspect-[4/5]" />
          <div className="p-4">
            <p className="mt-1">{product.name}</p>
            <p className="mt-2 text-sm text-ink/70">{product.blurb}</p>
            <p className="mt-3 text-ink">{money(product.priceCents)}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
