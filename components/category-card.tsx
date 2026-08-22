import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/catalog";

type Category = (typeof categories)[number];

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={category.href} className="group relative block aspect-[4/5] overflow-hidden border border-line">
      <Image
        src={category.image}
        alt=""
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        sizes="(min-width: 768px) 40vw, 90vw"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
      <span className="absolute inset-x-4 bottom-4 display text-5xl text-white sm:text-6xl">
        {category.name}
      </span>
    </Link>
  );
}

export function CategoryGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {categories.map((category) => (
        <CategoryCard key={category.slug} category={category} />
      ))}
    </div>
  );
}
