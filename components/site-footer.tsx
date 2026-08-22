import Link from "next/link";
import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="display text-5xl text-acid">THE SCHNEIZER</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-chalk/70">{brand.oneLiner}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-steel">Shop</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/shop#apparel" className="text-sm text-chalk/80 hover:text-acid">
                Apparel
              </Link>
            </li>
            <li>
              <Link href="/shop#sauce" className="text-sm text-chalk/80 hover:text-acid">
                Sauce
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sm text-chalk/80 hover:text-acid">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-steel">Follow</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={brand.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-acid">
                Instagram
              </a>
            </li>
            <li>
              <a href={brand.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-acid">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-4 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
        Official HQ.
      </div>
    </footer>
  );
}
