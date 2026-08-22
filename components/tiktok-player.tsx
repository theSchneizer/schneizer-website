import Image from "next/image";
import { brand } from "@/lib/brand";

export function TikTokPlayer({
  title = "The Schneizer on TikTok",
  poster = "/clips/schneizing.svg",
}: {
  title?: string;
  poster?: string;
}) {
  return (
    <a
      href={brand.socials.tiktok}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block h-full min-h-[28rem] w-full overflow-hidden bg-ink"
      aria-label={`${title}. Open @theschneizer on TikTok`}
    >
      <Image
        src={poster}
        alt=""
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 360px, 90vw"
      />
      <span className="absolute inset-0 bg-black/25" />
      <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
          @theschneizer
        </span>
        <span className="bg-acid px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
          Watch on TikTok
        </span>
      </span>
      <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-acid text-ink">
        <span className="ml-1 display text-3xl">▶</span>
      </span>
    </a>
  );
}

export function TikTokProfileLink() {
  return (
    <a
      href={brand.socials.tiktok}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink"
    >
      Open @theschneizer
    </a>
  );
}
