import { getProduct, money } from "@/lib/catalog";
import { clientError, corsHeaders, json } from "@/lib/http";

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return clientError("Not found", 404);
  }
  const product = getProduct(slug);
  if (!product) {
    return clientError("Not found", 404);
  }
  return json({ ...product, price: money(product.priceCents) }, { headers: corsHeaders() });
}
