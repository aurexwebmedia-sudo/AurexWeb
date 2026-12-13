import { site } from "~/lib/content/site";
import { coverage } from "~/lib/content/firm";

function siteUrl() {
  const fromProcess =
    typeof process !== "undefined" ? process.env?.SITE_URL?.trim() : undefined;
  const fromVite = import.meta.env?.VITE_SITE_URL?.trim();
  return (fromProcess || fromVite || "http://localhost:5173").replace(
    /\/$/,
    "",
  );
}

export function OrganizationJsonLd() {
  const base = siteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: base,
    email: site.email,
    description: site.defaultDescription.en,
    areaServed: coverage.cities.map((city) => ({
      "@type": "City",
      name: city,
    })),
    knowsAbout: [
      "Strategic transactions",
      "Capital strategy",
      "Governance",
      "Digital assets",
      "Market entry",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
