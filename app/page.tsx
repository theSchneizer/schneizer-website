import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist-form";
import { MerchArt } from "@/components/merch-art";
import { brand } from "@/lib/brand";
import { featuredMerch, money } from "@/lib/catalog";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-acid">
            <span className="live-dot size-2 rounded-full bg-acid" />
            Official HQ · @theschneizer
          </div>
          <h1 className="display mt-6 text-[22vw] text-chalk sm:text-[10.5rem]">
            THE
            <br />
            SCHNEIZER
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-chalk/75">{brand.oneLiner}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink"
            >
              Shop
            </Link>
            <a
              href={brand.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-chalk px-5 py-3 font-mono text-xs uppercase tracking-[0.2em]"
            >
              Instagram
            </a>
            <a
              href={brand.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.2em]"
            >
              TikTok
            </a>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-line bg-acid text-ink">
        <div className="marquee-track py-3 font-mono text-xs uppercase tracking-[0.28em]">
          {[...brand.phrases, ...brand.phrases].map((phrase, index) => (
            <span key={`${phrase}-${index}`} className="px-6">
              {phrase} ·
            </span>
          ))}
        </div>
      </div>

      <section className="border-b border-line bg-concrete/40">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Shop</p>
          <h2 className="display mt-2 text-6xl sm:text-8xl">THE DROP</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-chalk/70">
            Apparel and sauce. Shoes and the rest come later.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {featuredMerch().map((product) => (
              <Link key={product.slug} href={`/shop/${product.slug}`} className="border border-line">
                <MerchArt slug={product.slug} className="aspect-[4/5]" />
                <div className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-sm">{product.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                      {product.tag}
                    </p>
                  </div>
                  <p className="text-acid">{money(product.priceCents)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 border border-acid bg-ink p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Inner circle</p>
            <h2 className="display mt-2 text-6xl">GET THE NEXT DROP FIRST</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-chalk/70">
              Tee and sauce now. Shoes and more later. Leave an email.
            </p>
          </div>
          <WaitlistForm source="landing" />
        </div>
      </section>
    </div>
  );
}
