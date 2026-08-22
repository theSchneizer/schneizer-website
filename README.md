# The Schneizer

Official HQ for The Schneizer. Gym clips, merch, training drops, a Groqbot for fans, and an MCP door for other agents.

## Run it

```bash
copy .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `GROQ_API_KEY` to make the Groqbot live. Without it, the bot still answers in offline mode.

## What is here

- Landing page built for follow + shop + chat
- Shop for tees and digital programs
- Clip board (swap in real TikTok embeds in `lib/catalog.ts`)
- Groqbot on `/groqbot` and as a dock on every page
- Brand collab form
- Inner Circle email list
- Agent layer: `/llms.txt`, `/api/mcp`, `/api/v1`, `/openapi.json`

Orders and emails write to `data/*.json` on this machine. Stripe can be wired later with the env vars in `.env.example`.

## Edit the brand

Change handles, emails, and copy in `lib/brand.ts`. Change products in `lib/catalog.ts`.
