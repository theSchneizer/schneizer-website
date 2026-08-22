"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { GroqbotChat } from "@/components/groqbot-chat";

export function GroqbotDock() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname === "/groqbot") {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open ? (
        <div className="mb-3 w-[min(92vw,24rem)] border border-acid bg-ink p-3 sticker">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid">Groqbot</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel"
            >
              Close
            </button>
          </div>
          <GroqbotChat compact />
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto block bg-hot px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-chalk sticker-hot"
      >
        Talk to Groqbot
      </button>
    </div>
  );
}
