import Image from "next/image";
import Link from "next/link";
import { CategoryGrid } from "@/components/category-card";
import { WaitlistForm } from "@/components/waitlist-form";
import { brand } from "@/lib/brand";

export default function HomePage() {
  return (
    <div>
      <section className="relative min-h-[88vh] overflow-hidden border-b border-line">
        <Image
          src={brand.portrait}
          alt=""
          fill
          priority
          className="object-cover object-[center_20%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/20" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 py-16 sm:py-20">
          <h1 className="display text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
            <span className="block text-[18vw] leading-none tracking-normal sm:text-8xl lg:text-[7.25rem]">
              THE
            </span>
            <span className="mt-5 block text-[12vw] leading-none tracking-normal sm:mt-6 sm:text-7xl lg:text-[6.25rem]">
              SCHNEIZER
            </span>
          </h1>
          <div className="mt-8">
            <Link
              href="/shop"
              className="bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-acid"
            >
              Shop
            </Link>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-line bg-ink text-acid">
        <div className="marquee-track py-3 font-mono text-xs uppercase tracking-[0.28em]">
          {[...brand.phrases, ...brand.phrases].map((phrase, index) => (
            <span key={`${phrase}-${index}`} className="px-6">
              {phrase} ·
            </span>
          ))}
        </div>
      </div>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <CategoryGrid />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 border border-ink p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="display text-6xl">SUBSCRIBE</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-ink/80">
              Get your tshirts and sauces now.
            </p>
          </div>
          <WaitlistForm source="landing" />
        </div>
      </section>
    </div>
  );
}
