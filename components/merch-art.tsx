import Image from "next/image";
import { cn } from "@/lib/cn";
import { getProduct } from "@/lib/catalog";

export function MerchArt({
  slug,
  className,
  priority = false,
}: {
  slug: string;
  className?: string;
  priority?: boolean;
}) {
  const product = getProduct(slug);
  const src = product?.image ?? "/shop/im-a-schneizer-tee.svg";
  const alt = product ? `${product.name} preview` : "The Schneizer merch";

  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(min-width: 1024px) 40vw, 90vw"
      />
    </div>
  );
}
