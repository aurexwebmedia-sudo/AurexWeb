import type { LocalizedString } from "~/lib/i18n/types";

export type Service = {
  slug: string;
  title: LocalizedString;
  summary: LocalizedString;
  body: LocalizedString;
};

export const services: Service[] = [
  {
    slug: "investment-advisory",
    title: { en: "Investment Advisory" },
    summary: {
      en: "Identify and evaluate strategic investment opportunities across sectors and geographies.",
    },
    body: {
      en: "We support clients in identifying and evaluating strategic investment opportunities across sectors and geographies. Our approach focuses on commercial viability, strategic alignment, transaction structuring and engagement with relevant investment counterparties, enabling clients to make informed decisions aligned with their long-term objectives.",
    },
  },
  {
    slug: "corporate-strategy",
    title: { en: "Corporate Strategy" },
    summary: {
      en: "Strengthen positioning, growth pathways and institutional relationships.",
    },
    body: {
      en: "We advise businesses and shareholders on strategic positioning, business development and corporate growth. By understanding each client’s objectives, market dynamics and competitive environment, we develop strategies that strengthen commercial positioning, establish institutional relationships and support sustainable business expansion.",
    },
  },
  {
    slug: "ma-and-partnerships",
    title: { en: "M&A and Partnerships" },
    summary: {
      en: "Support mergers, acquisitions, joint ventures and strategic partnerships.",
    },
    body: {
      en: "We support mergers, acquisitions, joint ventures and strategic partnerships through opportunity identification, counterparty selection, commercial structuring and stakeholder coordination. Our role is to facilitate alignment between parties, address commercial complexities and support negotiations throughout the transaction process.",
    },
  },
  {
    slug: "capital-and-project-advisory",
    title: { en: "Capital & Project Advisory" },
    summary: {
      en: "Advise on capital structures, commercial frameworks and project pathways.",
    },
    body: {
      en: "We advise businesses and project owners on capital structures, commercial frameworks and strategic project development. Our approach includes evaluating transaction pathways, aligning stakeholder interests and facilitating engagement with relevant financial, strategic and institutional counterparties to advance commercially viable projects.",
    },
  },
  {
    slug: "market-entry-and-expansion",
    title: { en: "Market Entry & Expansion" },
    summary: {
      en: "Enter and expand across new markets, with particular expertise in the GCC.",
    },
    body: {
      en: "We assist international businesses in entering and expanding across new markets, with particular expertise in the GCC. Our services encompass market positioning, local partnership development, government and institutional engagement, and the establishment of commercial frameworks tailored to regional business environments and strategic priorities.",
    },
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug) ?? null;
}
