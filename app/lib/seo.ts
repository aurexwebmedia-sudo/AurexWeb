import { site } from "~/lib/content/site";
import type { Locale } from "~/lib/i18n/types";
import { t } from "~/lib/i18n/types";

function getSiteUrl() {
  const fromProcess =
    typeof process !== "undefined"
      ? process.env?.SITE_URL?.trim()
      : undefined;
  const fromVite = import.meta.env?.VITE_SITE_URL?.trim();
  return (fromProcess || fromVite || "http://localhost:5173").replace(
    /\/$/,
    "",
  );
}

export function pageMeta({
  locale,
  title,
  description,
  path = "",
}: {
  locale: Locale;
  title?: string;
  description?: string;
  path?: string;
}) {
  const resolvedTitle = title
    ? `${title} | ${site.name}`
    : t(site.defaultTitle, locale);
  const resolvedDescription =
    description ?? t(site.defaultDescription, locale);
  const siteUrl = getSiteUrl();
  const cleanPath = path.replace(/^\//, "");
  const url = `${siteUrl}/${locale}${cleanPath ? `/${cleanPath}` : ""}`;
  const otherLocale = locale === "en" ? "ar" : "en";
  const otherUrl = `${siteUrl}/${otherLocale}${cleanPath ? `/${cleanPath}` : ""}`;

  return [
    { title: resolvedTitle },
    { name: "description", content: resolvedDescription },
    { tagName: "link", rel: "canonical", href: url },
    { tagName: "link", rel: "alternate", hrefLang: locale, href: url },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: otherLocale,
      href: otherUrl,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: `${siteUrl}/en${cleanPath ? `/${cleanPath}` : ""}`,
    },
    { property: "og:title", content: resolvedTitle },
    { property: "og:description", content: resolvedDescription },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${siteUrl}/og.svg` },
    { property: "og:site_name", content: site.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: resolvedTitle },
    { name: "twitter:description", content: resolvedDescription },
    { name: "twitter:image", content: `${siteUrl}/og.svg` },
  ];
}
