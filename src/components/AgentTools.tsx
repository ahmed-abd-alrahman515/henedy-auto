"use client";

import { useEffect } from "react";

/**
 * WebMCP (https://webmachinelearning.github.io/webmcp/): read-only tools an AI agent in the
 * browser can call. Feature-detected, so it does nothing in browsers without the API.
 * The spec is a Community Group draft; Chrome currently ships document.modelContext.
 */
type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: object;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
};

type ToolHost = { registerTool: (tool: unknown, options?: { signal?: AbortSignal }) => unknown };

const markdown = async (url: string) => {
  const res = await fetch(url, { headers: { accept: "text/markdown" } });
  return { content: [{ type: "text", text: await res.text() }] };
};

const tools: Tool[] = [
  {
    name: "search_site",
    title: "Search Heneidy Auto",
    description: "Search the Heneidy Auto (هنيدي أوتو) car showroom site: cars, FAQ, address and contact. Returns Markdown.",
    inputSchema: { type: "object", properties: { query: { type: "string", description: "Words to search for, Arabic or English" } }, required: ["query"] },
    execute: ({ query }) => markdown(`/.well-known/search?q=${encodeURIComponent(String(query ?? ""))}`),
  },
  {
    name: "list_cars",
    title: "List cars",
    description: "List the cars shown at Heneidy Auto with links to their pages. Prices and availability are confirmed on WhatsApp.",
    inputSchema: { type: "object", properties: {} },
    execute: () => markdown("/cars"),
  },
  {
    name: "get_page",
    title: "Read a page",
    description: "Read a Heneidy Auto page as Markdown, e.g. / or /cars/land-cruiser.",
    inputSchema: { type: "object", properties: { path: { type: "string", pattern: "^/(cars(/[a-z0-9-]+)?)?$" } }, required: ["path"] },
    execute: ({ path }) => markdown(String(path ?? "/")),
  },
];

export function AgentTools() {
  useEffect(() => {
    const w = window as unknown as { toolManager?: ToolHost };
    const d = document as unknown as { modelContext?: ToolHost };
    const host = w.toolManager ?? d.modelContext;
    if (!host?.registerTool) return;
    const ac = new AbortController();
    for (const t of tools) {
      const tool = w.toolManager
        ? { name: t.name, title: t.title, execute: t.execute, naturalLanguageProperties: { description: t.description, inputSchema: t.inputSchema, outputSchema: { type: "object" } }, annotations: { readOnlyHint: true } }
        : { ...t, annotations: { readOnlyHint: true } };
      try {
        void Promise.resolve(host.registerTool(tool, { signal: ac.signal })).catch(() => {});
      } catch {
        // an older or different draft of the API: the site works the same without it
      }
    }
    return () => ac.abort();
  }, []);
  return null;
}
