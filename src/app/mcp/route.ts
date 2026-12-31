import { handle } from "@/lib/mcp";

/**
 * MCP Streamable HTTP endpoint, stateless and read-only: POST one JSON-RPC message (or a batch),
 * get a JSON reply. No sessions and no server-sent stream, so GET and DELETE answer 405.
 */
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, accept, mcp-protocol-version, mcp-session-id, last-event-id",
};
const MAX_BYTES = 32 * 1024;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json", "X-Robots-Tag": "noindex" } });

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } }, 413);
  let msg: unknown;
  try {
    msg = JSON.parse(raw);
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }
  if (Array.isArray(msg)) {
    if (msg.length === 0 || msg.length > 20) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } }, 400);
    const replies = msg.map((m) => handle(m)).filter(Boolean);
    return replies.length ? json(replies) : new Response(null, { status: 202, headers: cors });
  }
  const reply = handle(msg as Parameters<typeof handle>[0]);
  return reply ? json(reply) : new Response(null, { status: 202, headers: cors });
}

const notAllowed = () =>
  new Response("This MCP server is stateless: send JSON-RPC with POST.", { status: 405, headers: { ...cors, Allow: "POST, OPTIONS" } });
export const GET = notAllowed;
export const DELETE = notAllowed;

export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}
