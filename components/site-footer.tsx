import Link from "next/link";
import { brand, nav } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="display text-5xl text-acid">THE SCHNEIZER</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-chalk/70">{brand.oneLiner}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-steel">Move</p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-chalk/80 hover:text-acid">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" className="text-sm text-chalk/80 hover:text-acid">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-steel">Connect</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={brand.socials.tiktok} className="hover:text-acid">
                TikTok
              </a>
            </li>
            <li>
              <a href={brand.socials.instagram} className="hover:text-acid">
                Instagram
              </a>
            </li>
            <li>
              <a href={brand.socials.youtube} className="hover:text-acid">
                YouTube
              </a>
            </li>
            <li>
              <Link href="/llms.txt" className="hover:text-acid">
                llms.txt
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-4 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
        Official HQ. Built for fans, brands, and agents.
      </div>
    </footer>
  );
}
