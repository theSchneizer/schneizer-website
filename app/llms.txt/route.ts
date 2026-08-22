import { brand } from "@/lib/brand";
import { clips, money, products } from "@/lib/catalog";

export function GET() {
  const catalog = products
    .map((product) => `- ${product.name} (${money(product.priceCents)}) /shop/${product.slug} — ${product.blurb}`)
    .join("\n");
  const clipLines = clips.map((clip) => `- ${clip.title}: ${clip.caption}`).join("\n");

  const body = `# ${brand.name}

> ${brand.oneLiner}

Official HQ for a rising gym-and-meme creator. Humans use the site. Agents use these endpoints.

## Connect

- MCP JSON-RPC: POST /api/mcp
- Discovery: /.well-known/mcp.json
- OpenAPI: /openapi.json
- REST: /api/v1/brand /api/v1/products /api/v1/clips /api/v1/programs /api/v1/media-kit
- Fan chat: POST /api/chat (same-origin)
- Write leads: POST /api/v1/leads with Authorization: Bearer AGENT_API_KEY

## Pages

- / clips + merch + groqbot
- /shop merch and digital programs
- /clips
- /train
- /groqbot
- /collab brand deals
- /agents this machine door
- /inner-circle email list

## Catalog

${catalog}

## Clip hooks

${clipLines}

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
