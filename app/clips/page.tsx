import type { Metadata } from "next";
import { ClipCard } from "@/components/clip-card";
import { TikTokPlayer } from "@/components/tiktok-player";
import { brand } from "@/lib/brand";
import { clips } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Clips",
  description: "Talking videos, reply videos, skits, and Schneizing from The Schneizer.",
};

export default function ClipsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">@theschneizer</p>
      <h1 className="display mt-3 text-7xl sm:text-8xl">CLIPS</h1>
      <p className="mt-4 max-w-xl text-sm leading-6 text-chalk/70">
        The live player is his TikTok. The posters are the formats: Schneizing, talking, replies,
        and gym skits. Play a card and the same feed opens in place.
      </p>
      <a
        href={brand.socials.tiktok}
        className="mt-6 inline-block bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink"
      >
        Follow The Schneizer
      </a>
      <div className="mt-12 grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="border border-acid">
          <div className="aspect-[9/16] min-h-[32rem]">
            <TikTokPlayer />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {clips.map((clip) => (
            <ClipCard key={clip.id} clip={clip} />
          ))}
        </div>
      </div>
    </div>
  );
}
