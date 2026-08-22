"use client";

import { useState } from "react";

export function CollabForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "err" | "busy">("idle");

  return (
    <form
      className="grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        setStatus("busy");
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            kind: "collab",
            brandName: String(data.get("brandName") ?? ""),
            email: String(data.get("email") ?? ""),
            budget: String(data.get("budget") ?? ""),
            message: String(data.get("message") ?? ""),
          }),
        });
        setStatus(response.ok ? "ok" : "err");
        if (response.ok) {
          form.reset();
        }
      }}
    >
      <label className="grid gap-2 text-sm">
        Brand
        <input
          name="brandName"
          required
          maxLength={80}
          className="border border-line bg-ink px-3 py-3 outline-none focus:border-acid"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="border border-line bg-ink px-3 py-3 outline-none focus:border-acid"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Budget
        <select
          name="budget"
          className="border border-line bg-ink px-3 py-3 outline-none focus:border-acid"
          defaultValue="2k-10k"
        >
          <option value="under-2k">Under $2k</option>
          <option value="2k-10k">$2k to $10k</option>
          <option value="10k-plus">$10k+</option>
          <option value="trade">Trade / product</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm">
        What do you want to make
        <textarea
          name="message"
          required
          maxLength={1200}
          rows={5}
          className="border border-line bg-ink px-3 py-3 outline-none focus:border-acid"
        />
      </label>
      <button
        type="submit"
        disabled={status === "busy"}
        className="bg-hot px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-chalk disabled:opacity-50"
      >
        Send the brief
      </button>
      {status === "ok" ? <p className="text-sm text-acid">Got it. He will look.</p> : null}
      {status === "err" ? <p className="text-sm text-hot">That did not land. Try again.</p> : null}
    </form>
  );
}
