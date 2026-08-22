import { randomUUID } from "node:crypto";

export function requestId() {
  return randomUUID();
}

export function json(
  body: unknown,
  init?: { status?: number; headers?: HeadersInit; requestId?: string },
) {
  const id = init?.requestId ?? requestId();
  return Response.json(body, {
    status: init?.status ?? 200,
    headers: {
      "x-request-id": id,
      "cache-control": "no-store",
      ...init?.headers,
    },
  });
}

export function clientError(message: string, status = 400, id?: string) {
  return json({ error: message, requestId: id ?? requestId() }, { status, requestId: id });
}

export function logSafe(event: {
  route: string;
  status: number;
  requestId: string;
  extra?: Record<string, string | number | boolean>;
}) {
  console.info(
    JSON.stringify({
      route: event.route,
      status: event.status,
      requestId: event.requestId,
      ...event.extra,
    }),
  );
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }
  const here = new URL(request.url).origin;
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  return origin === here || (configured !== undefined && origin === configured);
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const raw = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  let hash = 0;
  for (let i = 0; i < raw.length; i += 1) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return `ip_${hash.toString(16)}`;
}

export function agentAuthorized(request: Request) {
  const expected = process.env.AGENT_API_KEY;
  if (!expected) {
    return false;
  }
  const header = request.headers.get("authorization");
  if (header === `Bearer ${expected}`) {
    return true;
  }
  return request.headers.get("x-agent-key") === expected;
}

export function corsHeaders() {
  return {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "content-type,authorization,x-agent-key",
  };
}
