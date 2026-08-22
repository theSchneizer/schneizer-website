import { addCollab, addLead } from "@/lib/store";
import { clientError, clientKey, json, logSafe, requestId, sameOrigin } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { collabSchema, leadSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const id = requestId();

  if (!sameOrigin(request)) {
    logSafe({ route: "/api/leads", status: 403, requestId: id });
    return clientError("Forbidden", 403, id);
  }

  const limited = rateLimit({
    key: `leads:${clientKey(request)}`,
    limit: 8,
    windowMs: 10 * 60 * 1000,
  });
  if (!limited.ok) {
    return clientError("Slow down", 429, id);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return clientError("Bad request", 400, id);
  }

  if (typeof body === "object" && body !== null && "kind" in body && body.kind === "collab") {
    const parsed = collabSchema.safeParse(body);
    if (!parsed.success) {
      return clientError("Check the form", 400, id);
    }
    const row = await addCollab(parsed.data);
    logSafe({ route: "/api/leads", status: 200, requestId: id, extra: { kind: "collab" } });
    return json({ ok: true, id: row.id }, { requestId: id });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return clientError("Check the email", 400, id);
  }

  const result = await addLead(parsed.data);
  logSafe({
    route: "/api/leads",
    status: 200,
    requestId: id,
    extra: { kind: "lead", created: result.created },
  });
  return json({ ok: true, created: result.created }, { requestId: id });
}
