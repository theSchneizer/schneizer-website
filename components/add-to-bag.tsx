"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/catalog";

export function AddToBag({ product }: { product: Product }) {
  const cart = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);

  return (
    <div className="grid gap-4">
      <fieldset>
        <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">Color</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.colors.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setColor(item)}
              className={`border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] ${
                color === item ? "border-ink bg-ink text-acid" : "border-ink text-ink/70"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">Size</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.sizes.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSize(item)}
              className={`border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] ${
                size === item ? "border-ink bg-ink text-acid" : "border-ink text-ink/70"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      <button
        type="button"
        onClick={() => cart.add({ slug: product.slug, qty: 1, size, color })}
        className="bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-acid"
      >
        Add to bag
      </button>
    </div>
  );
}
