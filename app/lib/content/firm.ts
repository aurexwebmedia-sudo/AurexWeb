import type { LocalizedString } from "~/lib/i18n/types";

export const firm = {
  title: { en: "The Firm" } satisfies LocalizedString,
  subtitle: {
    en: "Advisory to principals, family offices, founders and institutional investors globally.",
  } satisfies LocalizedString,
  body: {
    en: "The firm advises on cross-border transactions, strategic partnerships, capital deployment and complex commercial mandates. Engagements are selective, principal-led and conducted under strict confidentiality.",
  } satisfies LocalizedString,
  closingLead: {
    en: "Discretion. Judgement. Access.",
  } satisfies LocalizedString,
  closingSupport: {
    en: "Carried through with discipline from the first conversation to the executed outcome.",
  } satisfies LocalizedString,
  image: "/images/firm/panorama.jpg",
  imageAlt: {
    en: "Dusk view across a quiet Gulf financial district",
  } satisfies LocalizedString,
  panels: [
    {
      title: { en: "Discretion" } satisfies LocalizedString,
      text: {
        en: "Need-to-know protocols. Information stays compartmentalised through every stage.",
      } satisfies LocalizedString,
    },
    {
      title: { en: "Judgement" } satisfies LocalizedString,
      text: {
        en: "Principal-led counsel. Continuity of perspective from first assessment to close.",
      } satisfies LocalizedString,
    },
    {
      title: { en: "Access" } satisfies LocalizedString,
      text: {
        en: "Cross-border fluency across the Gulf, Europe and Asia — with the right counterparties.",
      } satisfies LocalizedString,
    },
  ] as const,
};

export const firmPrinciples = [
  {
    title: { en: "Principal-Led" } satisfies LocalizedString,
    body: {
      en: "Strategic judgement remains directly engaged throughout the advisory process, ensuring continuity of perspective, alignment of interests and accountability from initial assessment through execution.",
    } satisfies LocalizedString,
    icon: "principal" as const,
  },
  {
    title: { en: "Confidentiality by Design" } satisfies LocalizedString,
    body: {
      en: "The firm operates under strict confidentiality protocols. Information is managed on a need-to-know basis, with discretion embedded throughout each stage of an engagement.",
    } satisfies LocalizedString,
    icon: "lock" as const,
  },
  {
    title: { en: "Cross-Border Fluency" } satisfies LocalizedString,
    body: {
      en: "Experience across Gulf markets and international counterparties enables effective navigation of diverse commercial, regulatory and cultural environments.",
    } satisfies LocalizedString,
    icon: "globe" as const,
  },
  {
    title: { en: "Clarity in Execution" } satisfies LocalizedString,
    body: {
      en: "Complex situations are approached through disciplined analysis, clear prioritisation and practical implementation pathways designed to support informed decision-making.",
    } satisfies LocalizedString,
    icon: "target" as const,
  },
  {
    title: { en: "Built for the Long Term" } satisfies LocalizedString,
    body: {
      en: "The firm’s focus extends beyond individual transactions, with emphasis placed on enduring relationships, institutional credibility and sustainable outcomes.",
    } satisfies LocalizedString,
    icon: "column" as const,
  },
] as const;

export const firmWorksIntro = {
  title: { en: "How the Firm Works" } satisfies LocalizedString,
  subtitle: {
    en: "The operating principles that underpin the firm’s advisory approach, execution standards and long-term client relationships.",
  } satisfies LocalizedString,
};

export const coverage = {
  title: { en: "Coverage" } satisfies LocalizedString,
  subtitle: {
    en: "Mandate focus across the Gulf, Europe and Asia.",
  } satisfies LocalizedString,
  points: [
    { en: "Regional presence." } satisfies LocalizedString,
    { en: "International access." } satisfies LocalizedString,
    { en: "Coordinated execution." } satisfies LocalizedString,
  ],
  cities: ["Dubai", "Doha", "Istanbul", "London", "Singapore"] as const,
};

export const principal = {
  label: { en: "Principal" } satisfies LocalizedString,
  name: "Aysel Yavuz",
  role: {
    en: "Founder & Managing Director",
  } satisfies LocalizedString,
  paragraphs: [
    {
      en: "Aurex Advisors is led by its Founder, who brings more than fifteen years of experience across the Gulf region advising on cross-border transactions, capital structuring and strategic commercial mandates.",
    },
    {
      en: "Based in the UAE with experience in Qatar, her work spans regional markets, real assets, private capital and investment mandates for principals, family offices and institutional counterparties.",
    },
    {
      en: "She completed executive education at Harvard Law School in International Finance, Policy, Regulation and Transactions.",
    },
  ] as LocalizedString[],
  image: "/images/firm/aysel-yavuz.jpg",
  imageAlt: {
    en: "Aysel Yavuz, Founder & Managing Director of Aurex Advisors",
  } satisfies LocalizedString,
};

export const licenseNote = {
  en: "Selected licensed activities include management consultancy, feasibility studies, strategic and commercial assessments, innovation advisory and related commercial consulting services.",
} satisfies LocalizedString;
