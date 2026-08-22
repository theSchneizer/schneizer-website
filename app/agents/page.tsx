import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agents",
  description: "Machine door for The Schneizer shop.",
};

const tools = ["get_brand", "list_products", "get_product", "get_media_kit", "submit_fan_lead"];

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-acid">Machine door</p>
      <h1 className="display mt-3 text-7xl">AGENTS</h1>
      <p className="mt-5 text-sm leading-7 text-chalk/75">
        Shop catalog and brand facts for machines. Not a fan page.
      </p>
      <div className="mt-10 grid gap-3 font-mono text-xs">
        <a href="/llms.txt" className="border border-line px-4 py-3 hover:border-acid">
          GET /llms.txt
        </a>
        <a href="/openapi.json" className="border border-line px-4 py-3 hover:border-acid">
          GET /openapi.json
        </a>
        <a href="/.well-known/mcp.json" className="border border-line px-4 py-3 hover:border-acid">
          GET /.well-known/mcp.json
        </a>
        <a href="/api/v1/brand" className="border border-line px-4 py-3 hover:border-acid">
          GET /api/v1/brand
        </a>
      </div>
      <h2 className="display mt-12 text-4xl">MCP</h2>
      <p className="mt-3 text-sm leading-6 text-chalk/70">
        POST JSON-RPC to <code className="text-acid">/api/mcp</code>. Write tools need{" "}
        <code className="text-acid">Authorization: Bearer AGENT_API_KEY</code>.
      </p>
      <ul className="mt-6 space-y-2 font-mono text-xs text-chalk/80">
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </div>
  );
}
