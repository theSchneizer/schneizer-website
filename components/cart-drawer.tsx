"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/catalog";

export function CartDrawer() {
  const cart = useCart();

  if (!cart.open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/70"
        aria-label="Close bag"
        onClick={() => cart.setOpen(false)}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-line bg-ink">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="display text-3xl">BAG</p>
          <button
            type="button"
            onClick={() => cart.setOpen(false)}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel"
          >
            Close
          </button>
        </div>
        <div className="flex-1 overflow-auto px-5 py-5">
          {cart.items.length === 0 ? (
            <p className="text-sm text-chalk/70">Empty. That is a skip day energy. Do not do that.</p>
          ) : (
            <ul className="space-y-4">
              {cart.items.map((item) => (
                <li
                  key={`${item.slug}-${item.size}-${item.color}`}
                  className="flex items-start justify-between gap-4 border-b border-line pb-4"
                >
                  <div>
                    <p className="text-sm font-medium">{item.product.name}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                      {item.color} {item.size}
                    </p>
                    <div className="mt-2 flex items-center gap-2 font-mono text-xs">
                      <button
                        type="button"
                        onClick={() => cart.setQty(item.slug, item.qty - 1, item.size, item.color)}
                      >
                        -
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => cart.setQty(item.slug, item.qty + 1, item.size, item.color)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-acid">{money(item.product.priceCents * item.qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-line p-5">
          <div className="mb-4 flex justify-between text-sm">
            <span>Total</span>
            <span className="text-acid">{money(cart.totalCents)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={() => cart.setOpen(false)}
            className="block bg-acid px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink"
          >
            Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
