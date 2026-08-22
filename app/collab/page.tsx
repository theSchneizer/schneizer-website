import type { Metadata } from "next";
import { CollabForm } from "@/components/collab-form";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Brands",
  description: "Work with The Schneizer.",
};

export default function CollabPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-2">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-hot">Media kit</p>
        <h1 className="display mt-3 text-7xl">WORK WITH HIM</h1>
        <p className="mt-5 text-sm leading-7 text-chalk/75">
          Merch drops and sauce. He will not read a 14-page deck that says synergy. Send the
          product, the money, and the joke.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-chalk/80">
          <li>Merch people actually wear</li>
          <li>Sauce drops</li>
          <li>TikTok and Instagram @theschneizer</li>
        </ul>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
          {brand.collabEmail}
        </p>
      </div>
      <div className="border border-line p-6">
        <CollabForm />
      </div>
    </div>
  );
}
