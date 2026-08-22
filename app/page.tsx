import Link from "next/link";
import { ClipCard } from "@/components/clip-card";
import { WaitlistForm } from "@/components/waitlist-form";
import { MerchArt } from "@/components/merch-art";
import { TikTokPlayer } from "@/components/tiktok-player";
import { brand } from "@/lib/brand";
import { clips, featuredMerch, money, programs } from "@/lib/catalog";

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
              href={brand.socials.tiktok}
              className="bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink"
            >
              Follow on TikTok
            </Link>
            <Link
              href="/shop"
              className="border border-chalk px-5 py-3 font-mono text-xs uppercase tracking-[0.2em]"
            >
              Shop the tees
            </Link>
            <Link
              href="/groqbot"
              className="border border-hot px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-hot"
            >
              Open Groqbot
            </Link>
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

      <section className="mx-auto grid max-w-6xl gap-px border-b border-line bg-line sm:grid-cols-4">
        {brand.stats.map((stat) => (
          <div key={stat.label} className="bg-ink px-4 py-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{stat.label}</p>
            <p className="display mt-2 text-4xl text-chalk">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Clips</p>
            <h2 className="display mt-2 text-6xl sm:text-8xl">SCHNEIZING</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-chalk/70">
              Talking videos. Reply videos. Skits. Gym humor. Hit play and the live TikTok loads.
            </p>
          </div>
          <Link href="/clips" className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-steel sm:block">
            All clips
          </Link>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="border border-acid bg-ink">
            <div className="aspect-[9/16] min-h-[28rem]">
              <TikTokPlayer title="The Schneizer live on TikTok" />
            </div>
            <p className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
              Live from @theschneizer
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {clips.slice(0, 4).map((clip) => (
              <ClipCard key={clip.id} clip={clip} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-concrete/40">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Merch</p>
          <h2 className="display mt-2 text-6xl sm:text-8xl">WEAR THE JOKE</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-chalk/70">
            Start with the I'm a Schneizer tee and the Schneiz Sauce from the talking video.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featuredMerch().map((product) => (
              <Link key={product.slug} href={`/shop/${product.slug}`} className="group border border-line">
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
          <Link
            href="/shop"
            className="mt-8 inline-block border border-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-acid"
          >
            Full shop
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-hot">Groqbot</p>
          <h2 className="display mt-2 text-6xl sm:text-8xl">THE BOT THAT ROASTS SKIP DAYS</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-chalk/75">
            Fans talk to him here. Agents talk to him through MCP. Same brain, two doors. He can
            point people to tees, programs, and the next clip hook without sounding like a help desk.
          </p>
          <Link
            href="/groqbot"
            className="mt-6 inline-block bg-hot px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-chalk"
          >
            Chat now
          </Link>
        </div>
        <div className="border border-line bg-ink p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">Sample</p>
          <p className="mt-4 text-sm leading-7 text-chalk/80">
            You: I skipped yesterday because I was tired.
            <br />
            Groqbot: Tired is a warm-up. The myth is that rest looks like a sofa and a story. Walk
            in, do the first set, then decide if you are tired.
          </p>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Train</p>
          <h2 className="display mt-2 text-6xl">PROGRAMS THAT FIT IN A PHONE</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {programs().map((program) => (
              <Link key={program.slug} href={`/shop/${program.slug}`} className="border border-line p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-hot">{program.tag}</p>
                <h3 className="mt-2 text-xl">{program.name}</h3>
                <p className="mt-3 text-sm leading-6 text-chalk/70">{program.blurb}</p>
                <p className="mt-4 text-acid">{money(program.priceCents)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 border border-acid bg-ink p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Inner circle</p>
            <h2 className="display mt-2 text-6xl">GET THE DROP BEFORE THE COMMENT SECTION</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-chalk/70">
              Early merch, clip links, and Groqbot experiments. No daily spam. That would be a skip
              day of taste.
            </p>
          </div>
          <WaitlistForm source="landing" />
        </div>
      </section>

      <section className="border-t border-line bg-acid text-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em]">Agents</p>
            <p className="display mt-2 text-5xl">LLMS.TXT · MCP · OPENAPI</p>
          </div>
          <Link href="/agents" className="border border-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.2em]">
            Connect an agent
          </Link>
        </div>
      </section>
    </div>
  );
}
