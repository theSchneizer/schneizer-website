import type { Metadata } from "next";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = {
  title: "Inner Circle",
  description: "Early Schneizer drops.",
};

export default function InnerCirclePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <h1 className="display text-7xl">INNER CIRCLE</h1>
      <p className="mt-4 text-sm leading-6 text-chalk/70">
        First look at the next drop. Leave an email.
      </p>
      <div className="mt-8">
        <WaitlistForm source="inner-circle" />
      </div>
    </div>
  );
}
