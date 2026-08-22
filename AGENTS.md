# The Schneizer HQ

This site is the official HQ for The Schneizer. Humans use the pages. Agents use the machine door.

## Read first

- Brand and socials live in `lib/brand.ts`
- Merch, programs, and clip hooks live in `lib/catalog.ts`
- Do not log emails, names, or message bodies

## Connect

1. `GET /llms.txt`
2. `GET /.well-known/mcp.json`
3. `POST /api/mcp` JSON-RPC (`initialize`, `tools/list`, `tools/call`, `resources/list`, `resources/read`, `ping`)
4. REST under `/api/v1/*`
5. OpenAPI at `/openapi.json`

Write tools (`submit_fan_lead`, `POST /api/v1/leads`) need `Authorization: Bearer $AGENT_API_KEY`.

## Voice

Funny. Short. Gym-fluent. No medical advice. No fake transformation claims.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
