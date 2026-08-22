import { addLead, addOrder } from "@/lib/store";
import { clientError, clientKey, json, logSafe, requestId, sameOrigin } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { checkoutSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const id = requestId();

  if (!sameOrigin(request)) {
    return clientError("Forbidden", 403, id);
  }

  const limited = rateLimit({
    key: `checkout:${clientKey(request)}`,
    limit: 6,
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

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return clientError("Check the bag", 400, id);
  }

  try {
    const order = await addOrder(parsed.data);
    await addLead({ email: parsed.data.email, source: "shop" });
    logSafe({
      route: "/api/checkout",
      status: 200,
      requestId: id,
      extra: { items: order.items.length, totalCents: order.totalCents },
    });
    return json({ ok: true, orderId: order.id, totalCents: order.totalCents }, { requestId: id });
  } catch {
    return clientError("Unknown product", 400, id);
  }
}
