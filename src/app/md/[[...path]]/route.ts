import { site } from "@/config/site";
import { cars } from "@/data/cars";
import { carMarkdown, carsMarkdown, homeMarkdown, searchEndpoint, searchInstructions } from "@/lib/agent-content";

type Params = { path?: string[] };

/**
 * Markdown version of each public page. Reached through the rewrites in next.config.ts:
 * the page URL with `Accept: text/markdown`, or the page URL + ".md".
 */
export function generateStaticParams(): Params[] {
  return [{ path: [] }, { path: ["cars"] }, ...cars.map((c) => ({ path: ["cars", c.slug] }))];
}

export async function GET(_req: Request, { params }: { params: Promise<Params> }) {
  const { path = [] } = await params;
  const [first, slug, ...rest] = path;
  let page: string | null = null;
  let body: string | null = null;
  if (path.length === 0) [page, body] = ["/", homeMarkdown()];
  else if (first === "cars" && !slug) [page, body] = ["/cars", carsMarkdown()];
  else if (first === "cars" && slug && rest.length === 0) [page, body] = [`/cars/${slug}`, carMarkdown(slug)];

  if (!page || !body) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });

  const front = site.url
    ? `---\nagent:\n  instructions: "${searchInstructions}"\n  endpoint: "${searchEndpoint()}"\n  method: "GET"\n  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"\n---\n\n`
    : "";
  return new Response(front + body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      // the HTML page stays the one search engines index
      "X-Robots-Tag": "noindex",
      ...(site.url ? { Link: `<${site.url}${page}>; rel="canonical"` } : {}),
    },
  });
}
