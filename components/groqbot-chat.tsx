"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useMemo, useState } from "react";

const prompts = [
  "Roast my skip day",
  "What tee should I buy",
  "Give me a 3-day split",
  "How do brands work with you",
];

export function GroqbotChat({ compact = false }: { compact?: boolean }) {
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    [],
  );
  const { messages, sendMessage, status } = useChat({ transport });
  const [input, setInput] = useState("");
  const busy = status === "submitted" || status === "streaming";

  return (
    <div className={compact ? "flex h-[28rem] flex-col" : "flex min-h-[32rem] flex-col"}>
      <div className="flex-1 space-y-4 overflow-auto border border-line bg-concrete/60 p-4">
        {messages.length === 0 ? (
          <p className="text-sm leading-6 text-chalk/70">
            The Groqbot is on shift. Ask about clips, tees, training, or why your rest day looks
            suspicious.
          </p>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={message.role === "user" ? "text-right" : "text-left"}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                {message.role === "user" ? "You" : "Groqbot"}
              </p>
              <div className="mt-1 text-sm leading-6">
                {message.parts.map((part, index) =>
                  part.type === "text" ? <span key={index}>{part.text}</span> : null,
                )}
              </div>
            </div>
          ))
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={busy}
            onClick={() => sendMessage({ text: prompt })}
            className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/70 hover:border-acid hover:text-acid disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!input.trim() || busy) {
            return;
          }
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          disabled={busy}
          maxLength={500}
          placeholder="Talk to the Groqbot"
          className="flex-1 border border-line bg-ink px-3 py-3 text-sm outline-none focus:border-acid"
        />
        <button
          type="submit"
          disabled={busy}
          className="bg-acid px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
