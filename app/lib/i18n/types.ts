export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export type LocalizedString = {
  en: string;
  ar?: string;
};

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "ar";
}

export function t(value: LocalizedString, locale: Locale): string {
  if (locale === "ar" && value.ar?.trim()) return value.ar;
  return value.en;
}

export function localePath(locale: Locale, path = "") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

export function switchLocalePath(pathname: string, next: Locale) {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    parts[1] = next;
    return parts.join("/") || `/${next}`;
  }
  return `/${next}${pathname === "/" ? "" : pathname}`;
}
