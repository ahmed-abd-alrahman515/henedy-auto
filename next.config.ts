import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
    // 31 days: replaced photos get a new file name (see README), so a long cache is safe
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    // Link (RFC 8288): where agents find a text guide and the Markdown version of the page.
    // (Vary: Accept is sent on the Markdown responses; on HTML, Next.js sets Vary itself.)
    const agentHeaders = (md: string) => [
      {
        key: "Link",
        value: `</llms.txt>; rel="describedby"; type="text/plain", <${md}>; rel="alternate"; type="text/markdown", </.well-known/api-catalog>; rel="api-catalog", </.well-known/ard.json>; rel="ard"`,
      },
    ];
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }],
      },
      { source: "/", headers: agentHeaders("/index.md") },
      { source: "/cars", headers: agentHeaders("/cars.md") },
      { source: "/cars/:slug([a-z0-9-]+)", headers: agentHeaders("/cars/:slug.md") },
    ];
  },
  async redirects() {
    return [
      // The old Vercel address sends every visitor and crawler to the real domain, same path and query.
      // Only this exact host: preview deployments (henedy-auto-<hash>.vercel.app) keep working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "henedy-auto\\.vercel\\.app" }],
        destination: "https://heneidyauto.com/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const markdown = [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }];
    return {
      beforeFiles: [
        // Markdown for agents: same URL with Accept: text/markdown ...
        { source: "/", has: markdown, destination: "/md" },
        { source: "/cars", has: markdown, destination: "/md/cars" },
        { source: "/cars/:slug", has: markdown, destination: "/md/cars/:slug" },
        // ... or the URL + .md (listed in /llms.txt)
        { source: "/index.md", destination: "/md" },
        { source: "/cars.md", destination: "/md/cars" },
        { source: "/cars/:slug.md", destination: "/md/cars/:slug" },
      ],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
