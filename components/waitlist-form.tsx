"use client";

import { useState } from "react";

export function WaitlistForm({ source }: { source: "inner-circle" | "landing" }) {
  const [status, setStatus] = useState<"idle" | "ok" | "err" | "busy">("idle");

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const email = String(data.get("email") ?? "");
        setStatus("busy");
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email, source }),
        });
        setStatus(response.ok ? "ok" : "err");
        if (response.ok) {
          form.reset();
        }
      }}
    >
      <label className="sr-only" htmlFor={`${source}-email`}>
        Email
      </label>
      <input
        id={`${source}-email`}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="your@email"
        className="flex-1 border border-line bg-ink px-3 py-3 text-sm outline-none focus:border-acid"
      />
      <button
        type="submit"
        disabled={status === "busy"}
        className="bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink disabled:opacity-50"
      >
        Join the inner circle
      </button>
      {status === "ok" ? (
        <p className="self-center font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
          You are in.
        </p>
      ) : null}
      {status === "err" ? (
        <p className="self-center font-mono text-[10px] uppercase tracking-[0.18em] text-hot">
          Try again.
        </p>
      ) : null}
    </form>
  );
}
