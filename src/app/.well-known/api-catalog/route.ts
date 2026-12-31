import { site } from "@/config/site";

/** RFC 9727 API catalog: the site's only API is the read-only agent search */
export function GET() {
  const base = site.url ?? "";
  const body = {
    linkset: [
      {
        anchor: `${base}/.well-known/search`,
        "service-doc": [{ href: `${base}/.well-known/agent-skills/heneidy-auto-car-inquiry/SKILL.md`, type: "text/markdown" }],
        describedby: [{ href: `${base}/llms.txt`, type: "text/plain" }],
      },
    ],
  };
  return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/linkset+json", "Access-Control-Allow-Origin": "*" } });
}
