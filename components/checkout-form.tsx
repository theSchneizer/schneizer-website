"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";

export function CheckoutForm() {
  const cart = useCart();
  const [status, setStatus] = useState<"idle" | "ok" | "err" | "busy">("idle");
  const [orderId, setOrderId] = useState<string | null>(null);

  if (cart.items.length === 0 && status !== "ok") {
    return <p className="text-sm text-chalk/70">Bag is empty. Go pick a tee first.</p>;
  }

  if (status === "ok") {
    return (
      <div className="border border-acid bg-concrete p-6">
        <p className="display text-5xl text-acid">LOCKED IN</p>
        <p className="mt-3 text-sm leading-6 text-chalk/80">
          Order recorded. When Stripe is connected this becomes a real charge. Until then we have
          your drop request and will fulfill from the list.
        </p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
          Ref {orderId}
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const email = String(new FormData(form).get("email") ?? "");
        setStatus("busy");
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            email,
            items: cart.lines,
          }),
        });
        if (!response.ok) {
          setStatus("err");
          return;
        }
        const payload: unknown = await response.json();
        if (
          typeof payload === "object" &&
          payload !== null &&
          "orderId" in payload &&
          typeof payload.orderId === "string"
        ) {
          setOrderId(payload.orderId);
        }
        cart.clear();
        setStatus("ok");
      }}
    >
      <label className="grid gap-2 text-sm">
        Email for the drop
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="border border-line bg-ink px-3 py-3 outline-none focus:border-acid"
        />
      </label>
      <button
        type="submit"
        disabled={status === "busy"}
        className="bg-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink disabled:opacity-50"
      >
        Place the order
      </button>
      {status === "err" ? <p className="text-sm text-hot">Checkout bounced. Try again.</p> : null}
    </form>
  );
}
