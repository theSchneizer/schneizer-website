import type { Metadata } from "next";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About",
  description: "Who The Schneizer is.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="display text-7xl">THE SCHNEIZER</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-ink/80">
        <p>
          I am The Schneizer. I make talking videos, reply videos, skits, and gym humor. The word
          is Schneizing.
        </p>
        <p>TikTok and Instagram {brand.handle}.</p>
      </div>
    </div>
  );
}
