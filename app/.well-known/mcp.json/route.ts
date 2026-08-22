import { json } from "@/lib/http";

export function GET(request: Request) {
  const origin = new URL(request.url).origin;
  return json({
    name: "the-schneizer",
    description: "Official Schneizer HQ for brand, shop, clips, and media kit.",
    transport: "http",
    url: `${origin}/api/mcp`,
    endpoints: {
      mcp: `${origin}/api/mcp`,
      llms: `${origin}/llms.txt`,
      openapi: `${origin}/openapi.json`,
    },
  });
}
