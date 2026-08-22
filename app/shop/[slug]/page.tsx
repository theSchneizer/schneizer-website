import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/add-to-bag";
import { MerchArt } from "@/components/merch-art";
import { getProduct, money, products } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return { title: "Not found" };
  }
  return { title: product.name, description: product.blurb };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
      <MerchArt slug={product.slug} className="min-h-[32rem] aspect-[4/5]" priority />
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">{product.tag}</p>
        <h1 className="display mt-3 text-6xl sm:text-7xl">{product.name}</h1>
        <p className="mt-4 text-2xl text-ink">{money(product.priceCents)}</p>
        <p className="mt-5 text-sm leading-7 text-ink/75">{product.details}</p>
        <div className="mt-8">
          <AddToBag product={product} />
        </div>
        <Link href="/shop" className="mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
          Back to shop
        </Link>
      </div>
    </div>
  );
}
