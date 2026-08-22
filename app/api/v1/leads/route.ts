import { addLead } from "@/lib/store";
import { agentAuthorized, clientError, corsHeaders, json, logSafe, requestId } from "@/lib/http";
import { agentLeadSchema } from "@/lib/validation";

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function POST(request: Request) {
  const id = requestId();
  if (!agentAuthorized(request)) {
    logSafe({ route: "/api/v1/leads", status: 401, requestId: id });
    return clientError("Unauthorized", 401, id);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return clientError("Bad request", 400, id);
  }

  const parsed = agentLeadSchema.safeParse(body);
  if (!parsed.success) {
    return clientError("Invalid lead", 400, id);
  }

  const result = await addLead(parsed.data);
  logSafe({ route: "/api/v1/leads", status: 200, requestId: id, extra: { created: result.created } });
  return json({ ok: true, created: result.created, id: result.lead.id }, { requestId: id, headers: corsHeaders() });
}
