"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/brand";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/cn";

function NavLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 transition-colors hover:text-ink"
      onClick={onClick}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const cart = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-acid/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="display text-2xl tracking-tight text-ink">
          SCHNEIZER
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => cart.setOpen(true)}
            className="border border-ink px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-ink hover:text-acid"
          >
            Bag {cart.count}
          </button>
          <button
            type="button"
            className="border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Menu"
          >
            Menu
          </button>
        </div>
      </div>
      <div className={cn("border-t border-line md:hidden", open ? "block" : "hidden")}>
        <nav className="flex flex-col gap-3 px-4 py-3">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              onClick={() => setOpen(false)}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}
