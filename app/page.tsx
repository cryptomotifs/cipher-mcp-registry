export default function Home() {
  return (
    <article>
      <header style={{ marginBottom: 32 }}>
        <p style={{ fontSize: 13, opacity: 0.6, margin: 0 }}>
          cipher-mcp-registry &mdash; x402-gated Official MCP Registry search
        </p>
        <h1 style={{ fontSize: 36, lineHeight: 1.2, margin: "8px 0 16px" }}>
          MCP Registry search,{" "}
          <span style={{ color: "#8ab4ff" }}>$0.005 per call</span>.
        </h1>
        <p style={{ fontSize: 17, opacity: 0.85 }}>
          One HTTP call, one JSON response: the top 10 MCP servers matching your
          keyword. Priced at $0.005 USDC on Base via the{" "}
          <a href="https://x402.org" style={{ color: "#8ab4ff" }}>
            x402 protocol
          </a>
          . No login, no subscription &mdash; your AI agent auto-pays and gets a
          typed list of servers, versions, repos, and remote MCP endpoints.
        </p>
      </header>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 20, borderBottom: "1px solid #2a2a3a", paddingBottom: 8 }}>
          Endpoint
        </h2>
        <pre
          style={{
            background: "#1a1a26",
            padding: 16,
            borderRadius: 6,
            overflow: "auto",
          }}
        >
{`GET https://cipher-mcp-registry.vercel.app/api/mcp/search?q=github

# Unpaid: HTTP 402 + accept-list JSON ($0.005 USDC on Base)
# Paid  : HTTP 200 + { query, count, results: Server[] }
#   each Server = { name, title, description, version, repository, remotes[] }`}
        </pre>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 20, borderBottom: "1px solid #2a2a3a", paddingBottom: 8 }}>
          Why
        </h2>
        <p>
          Agents that orchestrate MCP servers need to <em>discover</em> the right
          server for a user intent on the fly. Instead of bundling a stale copy
          of the MCP directory, have the agent query this endpoint per-intent,
          pay $0.005, and get a live top-10 straight from{" "}
          <code style={{ background: "#1a1a26", padding: "2px 6px" }}>
            registry.modelcontextprotocol.io
          </code>
          .
        </p>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 20, borderBottom: "1px solid #2a2a3a", paddingBottom: 8 }}>
          Free resources
        </h2>
        <ul>
          <li>
            Playbook:{" "}
            <a href="https://github.com/cryptomotifs/cipher-starter" style={{ color: "#8ab4ff" }}>
              cryptomotifs/cipher-starter
            </a>
          </li>
          <li>
            More x402 endpoints:{" "}
            <a href="https://cipher-x402.vercel.app" style={{ color: "#8ab4ff" }}>
              cipher-x402.vercel.app
            </a>
          </li>
        </ul>
      </section>

      <section>
        <h2 style={{ fontSize: 20, borderBottom: "1px solid #2a2a3a", paddingBottom: 8 }}>
          Payout
        </h2>
        <p>
          x402 payout wallet (Base / USDC):{" "}
          <code style={{ background: "#1a1a26", padding: "2px 6px" }}>
            0xa0630fAD18C732e94D56d2D5F630963eb8fB9640
          </code>
        </p>
      </section>
    </article>
  );
}
