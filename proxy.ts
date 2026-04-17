/**
 * x402 payment proxy for cipher-mcp-registry.
 *
 * Gates GET /api/mcp/search behind $0.005 USDC on Base.
 * Returns HTTP 402 + v2 accept-list JSON for unpaid requests.
 */
import { NextRequest, NextResponse } from "next/server";

const PAY_TO =
  process.env.X402_RECIPIENT_ADDRESS ??
  "0xa0630fAD18C732e94D56d2D5F630963eb8fB9640";

const USDC_BASE = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const NETWORK_BASE = "eip155:8453";
const PRICE_0005_USDC = "5000"; // 0.005 USDC (6 decimals)
const BASE_URL = "https://cipher-mcp-registry.vercel.app";

function acceptListFor(query: string) {
  const q = query || "<keyword>";
  return {
    x402Version: 2,
    accepts: [
      {
        scheme: "exact",
        network: NETWORK_BASE,
        maxAmountRequired: PRICE_0005_USDC,
        resource: `${BASE_URL}/api/mcp/search?q=${encodeURIComponent(q)}`,
        description:
          "cipher-mcp-registry: Search the Official Model Context Protocol Registry for servers matching a keyword. Returns top 10 matches with name, description, version, repository, and remote endpoints.",
        mimeType: "application/json",
        payTo: PAY_TO,
        maxTimeoutSeconds: 30,
        asset: USDC_BASE,
      },
    ],
    error: null,
  };
}

export function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  if (!pathname.startsWith("/api/mcp/search")) {
    return NextResponse.next();
  }

  const query = req.nextUrl.searchParams.get("q") ?? "";

  const paymentHeader = req.headers.get("x-payment");
  if (!paymentHeader) {
    return new NextResponse(JSON.stringify(acceptListFor(query)), {
      status: 402,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-store, max-age=0",
        "x-402-version": "2",
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/mcp/search"],
};
