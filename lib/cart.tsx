"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/lib/catalog";

export type CartLine = {
  slug: string;
  qty: number;
  size?: string;
  color?: string;
};

type CartContextValue = {
  lines: CartLine[];
  add: (line: CartLine) => void;
  setQty: (slug: string, qty: number, size?: string, color?: string) => void;
  clear: () => void;
  count: number;
  totalCents: number;
  items: Array<CartLine & { product: Product }>;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "schneizer-cart";
const empty: CartLine[] = [];
let memory: CartLine[] = empty;
const listeners = new Set<() => void>();

function sameLine(a: CartLine, b: Pick<CartLine, "slug" | "size" | "color">) {
  return a.slug === b.slug && a.size === b.size && a.color === b.color;
}

function parseCart(raw: string | null): CartLine[] {
  if (!raw) {
    return empty;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return empty;
    }
    const next = parsed.flatMap((item) => {
      if (typeof item !== "object" || item === null) {
        return [];
      }
      const row = item as CartLine;
      if (typeof row.slug !== "string" || !getProduct(row.slug)) {
        return [];
      }
      return [
        {
          slug: row.slug,
          qty: Math.min(6, Math.max(1, Number(row.qty) || 1)),
          size: row.size,
          color: row.color,
        },
      ];
    });
    return next.length === 0 ? empty : next;
  } catch {
    return empty;
  }
}

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

function writeCart(next: CartLine[]) {
  memory = next.length === 0 ? empty : next;
  window.localStorage.setItem(storageKey, JSON.stringify(memory));
  emit();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    memory = parseCart(window.localStorage.getItem(storageKey));
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return memory;
}

function getServerSnapshot() {
  return empty;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);

  const add = useCallback((line: CartLine) => {
    const current = memory;
    const match = current.find((item) => sameLine(item, line));
    writeCart(
      match
        ? current.map((item) =>
            sameLine(item, line) ? { ...item, qty: Math.min(6, item.qty + line.qty) } : item,
          )
        : [...current, { ...line, qty: Math.min(6, line.qty) }],
    );
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number, size?: string, color?: string) => {
    const current = memory;
    writeCart(
      qty <= 0
        ? current.filter((item) => !sameLine(item, { slug, size, color }))
        : current.map((item) =>
            sameLine(item, { slug, size, color }) ? { ...item, qty: Math.min(6, qty) } : item,
          ),
    );
  }, []);

  const clear = useCallback(() => writeCart(empty), []);

  const value = useMemo(() => {
    const items = lines.flatMap((line) => {
      const product = getProduct(line.slug);
      return product ? [{ ...line, product }] : [];
    });
    return {
      lines,
      add,
      setQty,
      clear,
      open,
      setOpen,
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      totalCents: items.reduce((sum, item) => sum + item.product.priceCents * item.qty, 0),
    };
  }, [add, clear, lines, open, setQty]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("CartProvider missing");
  }
  return value;
}
