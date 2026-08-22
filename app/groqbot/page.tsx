import type { Metadata } from "next";
import { GroqbotChat } from "@/components/groqbot-chat";

export const metadata: Metadata = {
  title: "Groqbot",
  description: "Talk to the Schneizer Groqbot.",
};

export default function GroqbotPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-hot">Fan line</p>
      <h1 className="display mt-3 text-7xl">GROQBOT</h1>
      <p className="mt-4 text-sm leading-6 text-chalk/70">
        Fast mouth. Gym brain. Powered by Groq when the key is set. Offline he still talks, just
        with a smaller plate.
      </p>
      <div className="mt-10">
        <GroqbotChat />
      </div>
    </div>
  );
}
