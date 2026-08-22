import { json } from "@/lib/http";

export function GET(request: Request) {
  const origin = new URL(request.url).origin;
  return json({
    openapi: "3.1.0",
    info: {
      title: "The Schneizer HQ",
      version: "0.1.0",
      description: "Public read APIs plus authenticated lead writes for agents.",
    },
    servers: [{ url: origin }],
    paths: {
      "/api/v1/brand": { get: { summary: "Brand profile", responses: { "200": { description: "OK" } } } },
      "/api/v1/products": { get: { summary: "Catalog", responses: { "200": { description: "OK" } } } },
      "/api/v1/products/{slug}": {
        get: {
          summary: "One product",
          parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
          responses: { "200": { description: "OK" }, "404": { description: "Missing" } },
        },
      },
      "/api/v1/clips": { get: { summary: "Clips", responses: { "200": { description: "OK" } } } },
      "/api/v1/programs": { get: { summary: "Programs", responses: { "200": { description: "OK" } } } },
      "/api/v1/media-kit": { get: { summary: "Media kit", responses: { "200": { description: "OK" } } } },
      "/api/v1/leads": {
        post: {
          summary: "Submit a fan lead",
          security: [{ agentKey: [] }],
          responses: { "200": { description: "OK" }, "401": { description: "Need key" } },
        },
      },
      "/api/mcp": { post: { summary: "MCP JSON-RPC", responses: { "200": { description: "OK" } } } },
    },
    components: {
      securitySchemes: {
        agentKey: { type: "http", scheme: "bearer" },
      },
    },
  });
}
