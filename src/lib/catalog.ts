import { site } from "@/config/site";
import { SERVER_DESCRIPTION, SERVER_NAME, SERVER_VERSION } from "@/lib/mcp";

/** The site's agent resources (skill + MCP server), listed by /.well-known/ard.json and /.well-known/ai-catalog.json */
const host = () => new URL(site.url ?? "https://heneidyauto.com").host;

export function catalog() {
  const base = site.url ?? "";
  return {
    specVersion: "0.9",
    host: { displayName: `${site.nameEn} (${site.name})`, identifier: `did:web:${host()}` },
    entries: [
      {
        identifier: `urn:air:${host()}:car-inquiry:skill`,
        displayName: `${site.nameEn} car inquiry`,
        type: 'text/markdown; profile="urn:air:agent-skills"',
        url: `${base}/.well-known/agent-skills/heneidy-auto-car-inquiry/SKILL.md`,
        representativeQueries: [
          "cars for sale in Nasr City Cairo",
          "Toyota Land Cruiser for sale Heneidy Auto",
          "معرض سيارات مدينة نصر",
          "رقم واتساب هنيدي أوتو",
        ],
      },
      {
        identifier: `urn:air:${host()}:cars:mcp`,
        displayName: `${site.nameEn} MCP server`,
        type: "application/mcp-server-card+json",
        url: `${base}/mcp/server-card`,
      },
    ],
  };
}

export const catalogResponse = () =>
  new Response(JSON.stringify(catalog()), {
    headers: { "Content-Type": "application/ai-catalog+json", "Access-Control-Allow-Origin": "*" },
  });

/** MCP Server Card (SEP-2127) */
export const serverCard = () => ({
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: SERVER_NAME,
  version: SERVER_VERSION,
  title: `${site.nameEn} (${site.name})`,
  description: SERVER_DESCRIPTION,
  websiteUrl: site.url ?? undefined,
  remotes: [{ type: "streamable-http", url: `${site.url ?? ""}/mcp` }],
});
