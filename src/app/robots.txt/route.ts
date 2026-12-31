import { site } from "@/config/site";

/**
 * robots.txt. Same rules as before (everything allowed, sitemap listed), plus Content Signals
 * (https://contentsignals.org): show in search and in AI answers, no AI model training.
 * Written by hand because the metadata robots file has no field for Content-Signal.
 */
export function GET() {
  const lines = [
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    ...(site.url ? [`Host: ${site.url}`, `Sitemap: ${site.url}/sitemap.xml`, ""] : []),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
