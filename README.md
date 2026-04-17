# cipher-mcp-registry

x402-gated search for the Official Model Context Protocol Registry.

- Endpoint: `GET https://cipher-mcp-registry.vercel.app/api/mcp/search?q=<keyword>`
- Price: **$0.005 USDC on Base** per call
- Unpaid: HTTP 402 + x402 v2 accept-list JSON
- Paid (with `X-PAYMENT` header): HTTP 200 + top 10 matches from
  `https://registry.modelcontextprotocol.io/v0/servers?search=<q>&limit=10`

Payout: `0xa0630fAD18C732e94D56d2D5F630963eb8fB9640` (Base / USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`).

## Why

AI agents orchestrating MCP servers need live discovery, not stale bundled
lists. Pay-per-intent search keeps the agent's config small and fresh.

## Local dev

```
npm install
npm run dev
```

## Deploy

```
npx vercel deploy --prod --yes
```

## Response schema

```json
{
  "query": "github",
  "count": 10,
  "results": [
    {
      "name": "ai.smithery/Hint-Services-obsidian-github-mcp",
      "title": null,
      "description": "...",
      "version": "0.4.0",
      "repository": { "url": "https://github.com/...", "source": "github" },
      "remotes": [{ "type": "streamable-http", "url": "https://..." }],
      "status": "active",
      "isLatest": true,
      "publishedAt": "2025-09-14T15:20:36.371442Z"
    }
  ],
  "source": "https://registry.modelcontextprotocol.io/v0/servers",
  "fetchedAt": "2026-04-17T..."
}
```

No API key required upstream — the Official MCP Registry is public.
