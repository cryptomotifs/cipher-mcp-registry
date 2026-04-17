/**
 * Gated route: GET /api/mcp/search?q=<keyword>
 *
 * Reached only if the proxy saw an `X-PAYMENT` header. Queries the Official
 * Model Context Protocol Registry by keyword and returns the top 10 matches.
 *
 * Upstream: https://registry.modelcontextprotocol.io/v0/servers?search=<q>&limit=10
 */
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const REGISTRY_BASE = "https://registry.modelcontextprotocol.io/v0/servers";

interface RegistryRemote {
  type?: string;
  url?: string;
}

interface RegistryRepository {
  url?: string;
  source?: string;
}

interface RegistryServerEntry {
  server?: {
    name?: string;
    title?: string;
    description?: string;
    version?: string;
    repository?: RegistryRepository;
    remotes?: RegistryRemote[];
  };
  _meta?: {
    "io.modelcontextprotocol.registry/official"?: {
      status?: string;
      isLatest?: boolean;
      publishedAt?: string;
      updatedAt?: string;
    };
  };
}

interface RegistryResponse {
  servers?: RegistryServerEntry[];
}

interface NormalizedServer {
  name: string;
  title: string | null;
  description: string | null;
  version: string | null;
  repository: { url: string; source: string } | null;
  remotes: Array<{ type: string; url: string }>;
  status: string | null;
  isLatest: boolean;
  publishedAt: string | null;
}

function normalize(e: RegistryServerEntry): NormalizedServer | null {
  const s = e.server;
  if (!s || !s.name) return null;
  const meta = e._meta?.["io.modelcontextprotocol.registry/official"];
  const remotes: Array<{ type: string; url: string }> = (s.remotes ?? [])
    .filter((r): r is Required<Pick<RegistryRemote, "type" | "url">> =>
      typeof r.type === "string" && typeof r.url === "string",
    )
    .map((r) => ({ type: r.type, url: r.url }));
  return {
    name: s.name,
    title: s.title ?? null,
    description: s.description ?? null,
    version: s.version ?? null,
    repository:
      s.repository?.url && s.repository?.source
        ? { url: s.repository.url, source: s.repository.source }
        : null,
    remotes,
    status: meta?.status ?? null,
    isLatest: meta?.isLatest ?? false,
    publishedAt: meta?.publishedAt ?? null,
  };
}

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim();

  if (!q) {
    return NextResponse.json(
      {
        error: "missing_query",
        message:
          "Provide a keyword via ?q=<keyword>, e.g. /api/mcp/search?q=github",
      },
      { status: 400 },
    );
  }

  if (q.length > 120) {
    return NextResponse.json(
      { error: "query_too_long", message: "Keyword must be <= 120 chars." },
      { status: 400 },
    );
  }

  const url = `${REGISTRY_BASE}?search=${encodeURIComponent(q)}&limit=10`;

  try {
    const r = await fetch(url, {
      headers: {
        accept: "application/json",
        "user-agent": "cipher-mcp-registry/0.1 (+https://cipher-mcp-registry.vercel.app)",
      },
      cache: "no-store",
    });
    if (!r.ok) {
      return NextResponse.json(
        {
          error: "registry_failure",
          message: `Upstream MCP Registry returned HTTP ${r.status}`,
        },
        { status: 502 },
      );
    }
    const data = (await r.json()) as RegistryResponse;
    const servers = (data.servers ?? [])
      .map(normalize)
      .filter((x): x is NormalizedServer => x !== null);

    return NextResponse.json(
      {
        query: q,
        count: servers.length,
        results: servers,
        source: "https://registry.modelcontextprotocol.io/v0/servers",
        fetchedAt: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "cache-control": "private, no-store",
          "x-cipher-product": "mcp-registry",
        },
      },
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      { error: "fetch_failure", message: msg },
      { status: 502 },
    );
  }
}
