import { groq } from "@ai-sdk/groq";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  type UIMessage,
} from "ai";
import { groqbotFallback, groqbotInstructions, groqModel } from "@/lib/groqbot";
import { clientError, clientKey, logSafe, requestId, sameOrigin } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

export const maxDuration = 30;

export async function POST(request: Request) {
  const id = requestId();

  if (!sameOrigin(request)) {
    logSafe({ route: "/api/chat", status: 403, requestId: id });
    return clientError("Forbidden", 403, id);
  }

  const limited = rateLimit({
    key: `chat:${clientKey(request)}`,
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });
  if (!limited.ok) {
    logSafe({ route: "/api/chat", status: 429, requestId: id });
    return clientError("Slow down", 429, id);
  }

  let messages: UIMessage[] = [];
  try {
    const body: unknown = await request.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "messages" in body &&
      Array.isArray(body.messages)
    ) {
      messages = body.messages as UIMessage[];
    }
  } catch {
    return clientError("Bad request", 400, id);
  }

  if (messages.length > 24) {
    return clientError("Too many messages", 400, id);
  }

  if (!process.env.GROQ_API_KEY) {
    const text =
      groqbotFallback[Math.floor(Math.random() * groqbotFallback.length)] ?? groqbotFallback[0];
    const stream = createUIMessageStream({
      execute: ({ writer }) => {
        writer.write({ type: "text-start", id: "offline" });
        writer.write({ type: "text-delta", id: "offline", delta: text });
        writer.write({ type: "text-end", id: "offline" });
      },
    });
    logSafe({ route: "/api/chat", status: 200, requestId: id, extra: { mode: "offline" } });
    return createUIMessageStreamResponse({ stream });
  }

  const result = streamText({
    model: groq(groqModel),
    instructions: groqbotInstructions(),
    messages: await convertToModelMessages(messages),
  });

  logSafe({ route: "/api/chat", status: 200, requestId: id, extra: { mode: "groq" } });
  return result.toUIMessageStreamResponse();
}
