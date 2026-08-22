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
      <div className="mt-8 space-y-5 text-sm leading-7 text-chalk/80">
        <p>
          The Schneizer. Talking videos, reply videos, skits, and gym humor. The word is Schneizing,
          and the S stays big.
        </p>
        <p>
          He talks to camera. He replies to rest-day stories. He builds a fictional routine until it
          feels real. Then he still trains.
        </p>
        <p>
          This site is HQ. Shop the tees. Steal a program. Talk to the Groqbot. If you are a brand,
          bring a budget. If you are an agent, there is a door for you too.
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
          {brand.location}
        </p>
      </div>
    </div>
  );
}
