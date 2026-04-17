import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "cipher-mcp-registry — x402 MCP Registry search API",
  description:
    "Pay-per-request Official MCP Registry search. $0.005 USDC on Base via x402. Returns top 10 matching MCP servers by keyword.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          background: "#0b0b12",
          color: "#e7e7ef",
          margin: 0,
          lineHeight: 1.6,
        }}
      >
        <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 20px" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
