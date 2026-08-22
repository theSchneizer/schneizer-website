"use client";

import Image from "next/image";
import { useState } from "react";
import type { Clip } from "@/lib/catalog";
import { TikTokPlayer } from "@/components/tiktok-player";

export function ClipCard({ clip }: { clip: Clip }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="border border-line bg-concrete p-4">
      <div className="relative aspect-[9/16] overflow-hidden bg-ink">
        <Image
          src={clip.poster}
          alt={`${clip.title} poster`}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 28vw, 90vw"
        />
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 flex items-center justify-center bg-black/25"
          aria-label={`Play ${clip.title}`}
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-acid text-ink">
            <span className="ml-1 display text-3xl">▶</span>
          </span>
        </button>
        <p className="pointer-events-none absolute bottom-3 right-3 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
          {clip.duration}
        </p>
      </div>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-hot">{clip.views}</p>
      <h3 className="mt-1 text-lg">{clip.title}</h3>
      <p className="mt-2 text-sm leading-6 text-chalk/70">{clip.caption}</p>
      {playing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/80"
            aria-label="Close player"
            onClick={() => setPlaying(false)}
          />
          <div className="relative z-10 flex h-[min(90vh,52rem)] w-full max-w-md flex-col border border-acid bg-ink">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">{clip.title}</p>
              <button
                type="button"
                onClick={() => setPlaying(false)}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel"
              >
                Close
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <TikTokPlayer title={clip.title} />
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
