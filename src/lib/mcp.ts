/**
 * A small, stateless, read-only MCP server (Streamable HTTP, JSON responses only) for AI agents.
 * Same three tools as the in-page WebMCP tools (src/components/AgentTools.tsx), built from the same
 * public data as the Markdown pages, so it never says more than the HTML pages do. No auth, no writes.
 */
import { site } from "@/config/site";
import { carMarkdown, carsMarkdown, homeMarkdown, searchMarkdown } from "@/lib/agent-content";

export const MCP_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
export const SERVER_VERSION = "1.0.0";
export const SERVER_NAME = "com.heneidyauto/cars";
export const SERVER_DESCRIPTION = "Read-only search and car pages of Heneidy Auto, a car showroom in Nasr City, Cairo.";

type Id = string | number | null;
type Rpc = { jsonrpc?: unknown; id?: Id; method?: unknown; params?: Record<string, unknown> };
type Reply = { jsonrpc: "2.0"; id: Id } & ({ result: unknown } | { error: { code: number; message: string } });

const PAGE = /^\/(cars(\/[a-z0-9-]+)?)?$/;
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const tools = [
  {
    name: "search_site",
    title: "Search Heneidy Auto",
    description: "Search the Heneidy Auto (هنيدي أوتو) car showroom site: cars, FAQ, address and contact. Returns Markdown.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Words to search for, Arabic or English", maxLength: 200 } },
      required: ["query"],
    },
    annotations: readOnly,
  },
  {
    name: "list_cars",
    title: "List cars",
    description: "List the cars at Heneidy Auto with their status and page links. Prices are confirmed on WhatsApp.",
    inputSchema: { type: "object", properties: {} },
    annotations: readOnly,
  },
  {
    name: "get_page",
    title: "Read a page",
    description: "Read a Heneidy Auto page as Markdown, e.g. / or /cars or /cars/lexus-lx570.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", pattern: PAGE.source, description: "Page path" } },
      required: ["path"],
    },
    annotations: readOnly,
  },
];

const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], isError });

function page(path: string): string | null {
  if (path === "/") return homeMarkdown();
  if (path === "/cars") return carsMarkdown();
  return carMarkdown(path.slice("/cars/".length));
}

function callTool(name: unknown, args: Record<string, unknown> = {}) {
  if (name === "search_site") {
    const q = String(args.query ?? "").trim().slice(0, 200);
    return q ? text(searchMarkdown(q)) : text("query is required", true);
  }
  if (name === "list_cars") return text(carsMarkdown());
  if (name === "get_page") {
    const path = String(args.path ?? "");
    if (!PAGE.test(path)) return text("path must be /, /cars or /cars/<slug>", true);
    const md = page(path);
    return md ? text(md) : text(`No page at ${path}. Use list_cars to see the car pages.`, true);
  }
  return null;
}

/** One JSON-RPC message in, one reply out (null for notifications). */
export function handle(msg: Rpc): Reply | null {
  const isRequest = msg && typeof msg === "object" && "id" in msg;
  const id: Id = isRequest ? (msg.id ?? null) : null;
  const fail = (code: number, message: string): Reply => ({ jsonrpc: "2.0", id, error: { code, message } });
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return fail(-32600, "Invalid Request");
  if (!isRequest) return null; // notifications/initialized and other notifications need no reply
  const ok = (result: unknown): Reply => ({ jsonrpc: "2.0", id, result });

  switch (msg.method) {
    case "initialize": {
      const asked = String(msg.params?.protocolVersion ?? "");
      return ok({
        protocolVersion: MCP_VERSIONS.includes(asked) ? asked : MCP_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: SERVER_NAME, title: `${site.nameEn} (${site.name})`, version: SERVER_VERSION },
        instructions:
          "Read-only tools for the Heneidy Auto car showroom in Nasr City, Cairo. Prices and availability are confirmed on WhatsApp; never state a price the pages do not show.",
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools });
    case "tools/call": {
      const args = msg.params?.arguments;
      const result = callTool(msg.params?.name, args && typeof args === "object" ? (args as Record<string, unknown>) : {});
      return result ? ok(result) : fail(-32602, `Unknown tool: ${String(msg.params?.name)}`);
    }
    default:
      return fail(-32601, `Method not found: ${msg.method}`);
  }
}
