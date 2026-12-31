import { site } from "@/config/site";

/** ARD v0.91 manifest (https://agenticresourcediscovery.org): the one agent resource this site has, its skill */
export function GET() {
  const host = new URL(site.url ?? "https://heneidyauto.com").host;
  const body = {
    specVersion: "0.9",
    host: { displayName: `${site.nameEn} (${site.name})`, identifier: `did:web:${host}` },
    entries: [
      {
        identifier: `urn:air:${host}:car-inquiry:skill`,
        displayName: `${site.nameEn} car inquiry`,
        type: 'text/markdown; profile="urn:air:agent-skills"',
        url: `${site.url ?? ""}/.well-known/agent-skills/heneidy-auto-car-inquiry/SKILL.md`,
        representativeQueries: [
          "cars for sale in Nasr City Cairo",
          "Toyota Land Cruiser for sale Heneidy Auto",
          "معرض سيارات مدينة نصر",
          "رقم واتساب هنيدي أوتو",
        ],
      },
    ],
  };
  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/ai-catalog+json", "Access-Control-Allow-Origin": "*" },
  });
}
