import type { LocalizedString } from "~/lib/i18n/types";

export type PracticeArea = {
  slug: string;
  label: LocalizedString;
  title: LocalizedString;
  summary: LocalizedString;
  body: LocalizedString;
  image: string;
  imageAlt: LocalizedString;
};

export const practiceAreasIntro = {
  title: { en: "Practice Areas" } satisfies LocalizedString,
  subtitle: {
    en: "Four interconnected advisory disciplines. Distinct in scope. Unified in execution.",
  } satisfies LocalizedString,
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "transactions",
    label: { en: "Transactions" },
    title: { en: "Strategic Partnerships & Transaction Advisory" },
    summary: {
      en: "Covering cross-border transactions, joint ventures, co-investments and commercial partnerships.",
    },
    body: {
      en: "Covering cross-border transactions, joint ventures, co-investments and commercial partnerships. Transaction architecture is shaped, counterparties coordinated and each stage managed through to close.",
    },
    image: "/images/practice/transactions.jpg",
    imageAlt: {
      en: "Desk and documents suggesting cross-border transaction coordination",
    },
  },
  {
    slug: "capital",
    label: { en: "Capital" },
    title: { en: "Capital Strategy" },
    summary: {
      en: "Capital structured and deployed across real assets, private markets and alternative opportunities.",
    },
    body: {
      en: "Capital structured and deployed across real assets, private markets and alternative opportunities – calibrated to the principal’s mandate, objectives and risk appetite.",
    },
    image: "/images/practice/capital.jpg",
    imageAlt: {
      en: "Gulf financial district skyline representing capital strategy",
    },
  },
  {
    slug: "governance",
    label: { en: "Governance" },
    title: { en: "Governance & Strategic Counsel" },
    summary: {
      en: "Discreet senior counsel for founders, family offices and private capital groups.",
    },
    body: {
      en: "Discreet senior counsel for founders, family offices and private capital groups on governance, continuity, control and long-term commercial positioning. Practical, confidential, anchored in the realities of execution.",
    },
    image: "/images/practice/governance.jpg",
    imageAlt: {
      en: "Quiet counsel room with structured light suggesting governance and continuity",
    },
  },
  {
    slug: "digital-assets",
    label: { en: "Digital Assets" },
    title: { en: "Digital Assets & Tokenisation" },
    summary: {
      en: "Digital asset strategy and tokenisation structures within institutional and regulated contexts.",
    },
    body: {
      en: "Digital asset strategy and tokenisation structures within institutional and regulated contexts – integrated across capital mandates as part of a cohesive investment framework.",
    },
    image: "/images/practice/digital-assets.jpg",
    imageAlt: {
      en: "Abstract institutional lattice suggesting regulated digital asset structures",
    },
  },
];

export const advisoryCapabilitiesIntro = {
  title: { en: "Advisory Capabilities" } satisfies LocalizedString,
  subtitle: {
    en: "Representative areas of advisory support provided across strategic, transactional and commercial mandates.",
  } satisfies LocalizedString,
};

export const advisoryCapabilities = [
  {
    title: { en: "Strategic Transactions" } satisfies LocalizedString,
    body: {
      en: "Structuring, coordination and execution support for acquisitions, divestitures, joint ventures and strategic commercial arrangements across jurisdictions.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Board & Stakeholder Advisory" } satisfies LocalizedString,
    body: {
      en: "Advisory support on governance frameworks, decision-making structures, stakeholder alignment and continuity planning.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Capital Formation & Partnerships" } satisfies LocalizedString,
    body: {
      en: "Alignment of investors, operators and strategic counterparties for growth capital, project financing and long-term partnerships.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Digital Asset Structures" } satisfies LocalizedString,
    body: {
      en: "Strategic advisory relating to tokenisation initiatives, digital asset frameworks and emerging technology opportunities.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Market Entry & Expansion" } satisfies LocalizedString,
    body: {
      en: "Commercial positioning, partner identification and execution support for businesses entering new markets across the Gulf and internationally.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Strategic Assessment" } satisfies LocalizedString,
    body: {
      en: "Assessment of growth initiatives, strategic alternatives, business positioning and complex commercial decision-making.",
    } satisfies LocalizedString,
  },
];

export function getPracticeAreaBySlug(slug: string) {
  return practiceAreas.find((area) => area.slug === slug) ?? null;
}
