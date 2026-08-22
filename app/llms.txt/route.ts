import { brand } from "@/lib/brand";
import { money, products } from "@/lib/catalog";

export function GET() {
  const catalog = products
    .map((product) => `- ${product.name} (${money(product.priceCents)}) /shop/${product.slug} — ${product.blurb}`)
    .join("\n");

  const body = `# ${brand.name}

> ${brand.oneLiner}

Official shop. Humans buy the tee and the sauce. Agents use these endpoints.

## Connect

- MCP JSON-RPC: POST /api/mcp
- Discovery: /.well-known/mcp.json
- OpenAPI: /openapi.json
- REST: /api/v1/brand /api/v1/products /api/v1/media-kit
- Write leads: POST /api/v1/leads with Authorization: Bearer AGENT_API_KEY

## Pages

- / shop drop
- /shop apparel and sauce
- /collab brand deals
- /inner-circle email list

## Catalog

${catalog}

## Voice

Funny. Short. Gym-fluent. No medical advice. No fake transformation claims.
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
