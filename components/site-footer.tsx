import Link from "next/link";
import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-acid">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="display text-5xl text-ink">THE SCHNEIZER</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">Shop</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/shop/apparel" className="text-sm text-ink hover:underline">
                Apparel
              </Link>
            </li>
            <li>
              <Link href="/shop/sauce" className="text-sm text-ink hover:underline">
                Sauce
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sm text-ink hover:underline">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60">Follow</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={brand.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <a href={brand.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:underline">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
