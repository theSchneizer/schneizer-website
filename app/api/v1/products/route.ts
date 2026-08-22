import { money, products } from "@/lib/catalog";
import { corsHeaders, json } from "@/lib/http";

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export function GET() {
  return json(
    {
      products: products.map((product) => ({
        slug: product.slug,
        kind: product.kind,
        name: product.name,
        price: money(product.priceCents),
        priceCents: product.priceCents,
        tag: product.tag,
        blurb: product.blurb,
        inStock: product.inStock,
        url: `/shop/${product.slug}`,
      })),
    },
    { headers: corsHeaders() },
  );
}
