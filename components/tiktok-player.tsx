"use client";

import { brand } from "@/lib/brand";

export function TikTokPlayer({ title = "The Schneizer on TikTok" }: { title?: string }) {
  return (
    <iframe
      title={title}
      src="https://www.tiktok.com/embed/@theschneizer"
      className="h-full w-full border-0 bg-ink"
      allow="encrypted-media; fullscreen; autoplay; clipboard-write"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

export function TikTokProfileLink() {
  return (
    <a
      href={brand.socials.tiktok}
      className="bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink"
    >
      Open @theschneizer
    </a>
  );
}
