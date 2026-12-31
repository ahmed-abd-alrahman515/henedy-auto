import { createHash } from "node:crypto";
import { site } from "@/config/site";
import { skillMd } from "@/lib/agent-content";

/** Agent Skills Discovery v0.2.0 (https://github.com/cloudflare/agent-skills-discovery-rfc) */
export function GET() {
  const md = skillMd();
  return Response.json(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: [
        {
          name: "heneidy-auto-car-inquiry",
          type: "skill-md",
          description: `Find a car at ${site.nameEn} in Nasr City, Cairo, and help the user ask about it or book a viewing on WhatsApp.`,
          url: `${site.url ?? ""}/.well-known/agent-skills/heneidy-auto-car-inquiry/SKILL.md`,
          digest: `sha256:${createHash("sha256").update(md, "utf8").digest("hex")}`,
        },
      ],
    },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  );
}
