import { practiceAreas } from "~/lib/content/practice-areas";
import { getPublishedInsights } from "~/lib/insights.server";

import type { Route } from "./+types/sitemap[.]xml";

function siteUrl() {
  return (process.env.SITE_URL ?? "http://localhost:5173").replace(/\/$/, "");
}

export async function loader({}: Route.LoaderArgs) {
  const base = siteUrl();
  const locales = ["en", "ar"] as const;
  const staticPaths = ["", "services", "about", "insights", "contact", "privacy", "terms"];

  const urls: string[] = [];
  for (const locale of locales) {
    for (const path of staticPaths) {
      const loc = path ? `${base}/${locale}/${path}` : `${base}/${locale}`;
      urls.push(loc);
    }
    for (const area of practiceAreas) {
      urls.push(`${base}/${locale}/services/${area.slug}`);
    }
  }

  const insights = await getPublishedInsights("en", 100);
  for (const locale of locales) {
    for (const insight of insights) {
      urls.push(`${base}/${locale}/insights/${insight.slug}`);
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
