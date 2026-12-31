import type { NextRequest } from "next/server";
import { searchMarkdown } from "@/lib/agent-content";

/** Search for Agents: GET /.well-known/search?q=... returns Markdown results from the public pages */
export function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 200);
  const headers = { "Content-Type": "text/markdown; charset=utf-8", "X-Robots-Tag": "noindex", "Access-Control-Allow-Origin": "*" };
  if (!q) return new Response("# Search results\n\nAdd a query: /.well-known/search?q=لاند كروزر\n", { status: 400, headers });
  return new Response(searchMarkdown(q), { headers: { ...headers, "Cache-Control": "public, max-age=0, s-maxage=3600" } });
}
