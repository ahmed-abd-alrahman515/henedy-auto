import { llmsTxt } from "@/lib/agent-content";

/** https://llmstxt.org — a short guide to the site for language models, built from the site data */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
