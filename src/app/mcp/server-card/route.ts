import { serverCard } from "@/lib/catalog";

/** MCP Server Card (SEP-2127) for the /mcp endpoint */
export function GET() {
  return new Response(JSON.stringify(serverCard()), {
    headers: {
      "Content-Type": "application/mcp-server-card+json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
