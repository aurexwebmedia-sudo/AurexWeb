import type { Route } from "./+types/robots[.]txt";

function siteUrl() {
  return (process.env.SITE_URL ?? "http://localhost:5173").replace(/\/$/, "");
}

export async function loader({}: Route.LoaderArgs) {
  const base = siteUrl();
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
