import type { Metadata } from "next";
import Link from "next/link";
import { money, programs } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Train",
  description: "Schneizer training programs for gym and film.",
};

export default function TrainPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="display text-7xl sm:text-8xl">TRAIN</h1>
      <p className="mt-4 max-w-xl text-sm leading-6 text-chalk/70">
        Short programs. Real lifts. Enough structure to grow, not enough homework to quit. Digital
        after checkout.
      </p>
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {programs().map((program) => (
          <article key={program.slug} className="flex flex-col border border-line p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-hot">{program.tag}</p>
            <h2 className="mt-3 text-2xl">{program.name}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-chalk/70">{program.details}</p>
            <p className="mt-6 text-acid">{money(program.priceCents)}</p>
            <Link
              href={`/shop/${program.slug}`}
              className="mt-4 border border-acid px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-acid"
            >
              Get it
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
