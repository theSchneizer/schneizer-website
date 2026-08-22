import { callTool, readResource, resources, toolList } from "@/lib/mcp";
import { agentAuthorized, clientError, corsHeaders, json, logSafe, requestId } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

type Rpc = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function POST(request: Request) {
  const id = requestId();
  const limited = rateLimit({
    key: `mcp:${agentAuthorized(request) ? "agent" : "public"}`,
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!limited.ok) {
    return clientError("Slow down", 429, id);
  }

  let rpc: Rpc;
  try {
    rpc = (await request.json()) as Rpc;
  } catch {
    return clientError("Bad request", 400, id);
  }

  const rpcId = rpc.id ?? null;
  const method = rpc.method ?? "";
  const allowWrite = agentAuthorized(request);

  try {
    const result = await handle(method, rpc.params ?? {}, allowWrite);
    logSafe({ route: "/api/mcp", status: 200, requestId: id, extra: { method } });
    return json(
      { jsonrpc: "2.0", id: rpcId, result },
      { requestId: id, headers: corsHeaders() },
    );
  } catch {
    logSafe({ route: "/api/mcp", status: 400, requestId: id, extra: { method } });
    return json(
      { jsonrpc: "2.0", id: rpcId, error: { code: -32601, message: "Unknown method" } },
      { status: 400, requestId: id, headers: corsHeaders() },
    );
  }
}

async function handle(method: string, params: Record<string, unknown>, allowWrite: boolean) {
  switch (method) {
    case "initialize":
      return {
        protocolVersion: "2025-03-26",
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: "the-schneizer", version: "0.1.0" },
      };
    case "ping":
      return {};
    case "tools/list":
      return { tools: toolList() };
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : "";
      const args =
        typeof params.arguments === "object" && params.arguments !== null
          ? (params.arguments as Record<string, unknown>)
          : {};
      const output = await callTool(name, args, { allowWrite });
      return {
        content: [{ type: "text", text: JSON.stringify(output) }],
        structuredContent: output,
      };
    }
    case "resources/list":
      return { resources: resources() };
    case "resources/read": {
      const uri = typeof params.uri === "string" ? params.uri : "";
      const contents = readResource(uri);
      if (!contents) {
        throw new Error("missing");
      }
      return {
        contents: [{ uri, mimeType: "application/json", text: JSON.stringify(contents) }],
      };
    }
    default:
      throw new Error("unknown");
  }
}
