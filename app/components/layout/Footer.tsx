import type { CSSProperties } from "react";

import { WordmarkFooter } from "~/components/ui/wordmark-footer";
import { site } from "~/lib/content/site";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";

const firmLinks = ["services", "about", "insights", "contact"] as const;

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

  const theme = {
    "--background": "#0a0a0a",
    "--foreground": "#f9f7f2",
    "--muted-foreground": "rgba(249, 247, 242, 0.58)",
    "--primary": "#b5935b",
    "--color-primary": "#b5935b",
    "--color-background": "#0a0a0a",
    "--color-foreground": "#f9f7f2",
    "--color-muted-foreground": "rgba(249, 247, 242, 0.58)",
  } as CSSProperties;

  return (
    <div style={theme}>
      <WordmarkFooter
        name={site.shortName}
        legalName={`${site.name}. ${t(ui.footer.rights, locale)}`}
        year={year}
        description={t(ui.footer.tagline, locale)}
        email={site.email}
        navLabel={t(ui.footer.navLabel, locale)}
        columns={[
          {
            title: t(ui.about.title, locale),
            links: firmLinks.map((key) => ({
              label: t(ui.nav[key], locale),
              href: localePath(locale, `/${key}`),
            })),
          },
          {
            title: t(ui.footer.legal, locale),
            links: [
              {
                label: t(ui.legal.privacy, locale),
                href: localePath(locale, "/privacy"),
              },
              {
                label: t(ui.legal.terms, locale),
                href: localePath(locale, "/terms"),
              },
            ],
          },
          {
            title: t(ui.contact.title, locale),
            links: [
              {
                label: t(ui.cta.contact, locale),
                href: localePath(locale, "/contact"),
              },
              {
                label: site.email,
                href: `mailto:${site.email}`,
              },
            ],
          },
        ]}
      />
    </div>
  );
}
