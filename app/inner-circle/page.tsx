import type { Metadata } from "next";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = {
  title: "Subscribe",
  description: "Get your tshirts and sauces now.",
};

export default function InnerCirclePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <h1 className="display text-7xl">SUBSCRIBE</h1>
      <p className="mt-4 text-sm leading-6 text-ink/80">Get your tshirts and sauces now.</p>
      <div className="mt-8">
        <WaitlistForm source="inner-circle" />
      </div>
    </div>
  );
}
