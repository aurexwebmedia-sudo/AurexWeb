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
  title: { en: "Practice Areas", ar: "مجالات الممارسة" } satisfies LocalizedString,
  subtitle: {
    en: "Four interconnected advisory disciplines. Distinct in scope. Unified in execution.",
    ar: "أربعة تخصصات استشارية مترابطة. متمايزة في النطاق. موحدة في التنفيذ.",
  } satisfies LocalizedString,
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "transactions",
    label: { en: "Transactions", ar: "المعاملات" },
    title: {
      en: "Strategic Partnerships & Transaction Advisory",
      ar: "الشراكات الاستراتيجية واستشارات المعاملات",
    },
    summary: {
      en: "Covering cross-border transactions, joint ventures, co-investments and commercial partnerships.",
      ar: "تغطي المعاملات العابرة للحدود والمشاريع المشتركة والاستثمارات المشتركة والشراكات التجارية.",
    },
    body: {
      en: "Covering cross-border transactions, joint ventures, co-investments and commercial partnerships. Transaction architecture is shaped, counterparties coordinated and each stage managed through to close.",
      ar: "تغطي المعاملات العابرة للحدود والمشاريع المشتركة والاستثمارات المشتركة والشراكات التجارية. تُصاغ بنية المعاملة، وتُنسَّق الأطراف، وتُدار كل مرحلة حتى الإغلاق.",
    },
    image: "/images/practice/transactions.jpg",
    imageAlt: {
      en: "Desk and documents suggesting cross-border transaction coordination",
      ar: "مكتب ومستندات توحي بتنسيق معاملة عابرة للحدود",
    },
  },
  {
    slug: "capital",
    label: { en: "Capital", ar: "رأس المال" },
    title: { en: "Capital Strategy", ar: "استراتيجية رأس المال" },
    summary: {
      en: "Capital structured and deployed across real assets, private markets and alternative opportunities.",
      ar: "رأس مال يُهيكَل ويُوظَّف عبر الأصول الحقيقية والأسواق الخاصة والفرص البديلة.",
    },
    body: {
      en: "Capital structured and deployed across real assets, private markets and alternative opportunities, calibrated to the principal’s mandate, objectives and risk appetite.",
      ar: "رأس مال يُهيكَل ويُوظَّف عبر الأصول الحقيقية والأسواق الخاصة والفرص البديلة، بما يتوافق مع تفويض الشريك الرئيسي وأهدافه وقدرته على تحمل المخاطر.",
    },
    image: "/images/practice/capital.jpg",
    imageAlt: {
      en: "Gulf financial district skyline representing capital strategy",
      ar: "أفق حي مالي في الخليج يمثل استراتيجية رأس المال",
    },
  },
  {
    slug: "governance",
    label: { en: "Governance", ar: "الحوكمة" },
    title: { en: "Governance & Strategic Counsel", ar: "الحوكمة والمشورة الاستراتيجية" },
    summary: {
      en: "Discreet senior counsel for founders, family offices and private capital groups.",
      ar: "مشورة رفيعة ومتحفظة للمؤسسين ومكاتب العائلات ومجموعات رأس المال الخاص.",
    },
    body: {
      en: "Discreet senior counsel for founders, family offices and private capital groups on governance, continuity, control and long-term commercial positioning. Practical, confidential, anchored in the realities of execution.",
      ar: "مشورة رفيعة ومتحفظة للمؤسسين ومكاتب العائلات ومجموعات رأس المال الخاص حول الحوكمة والاستمرارية والسيطرة والموقع التجاري طويل الأمد. عملية وسرية ومرتكزة على واقع التنفيذ.",
    },
    image: "/images/practice/governance.jpg",
    imageAlt: {
      en: "Quiet counsel room with structured light suggesting governance and continuity",
      ar: "غرفة مشورة هادئة بإضاءة منظمة توحي بالحوكمة والاستمرارية",
    },
  },
  {
    slug: "digital-assets",
    label: { en: "Digital Assets", ar: "الأصول الرقمية" },
    title: { en: "Digital Assets & Tokenisation", ar: "الأصول الرقمية والترميز" },
    summary: {
      en: "Digital asset strategy and tokenisation structures within institutional and regulated contexts.",
      ar: "استراتيجية الأصول الرقمية وهياكل الترميز ضمن سياقات مؤسسية ومنظمة.",
    },
    body: {
      en: "Digital asset strategy and tokenisation structures within institutional and regulated contexts, integrated across capital mandates as part of a cohesive investment framework.",
      ar: "استراتيجية الأصول الرقمية وهياكل الترميز ضمن سياقات مؤسسية ومنظمة، ومدمجة عبر تفويضات رأس المال كجزء من إطار استثماري متماسك.",
    },
    image: "/images/practice/digital-assets.jpg",
    imageAlt: {
      en: "Abstract institutional lattice suggesting regulated digital asset structures",
      ar: "شبكة مؤسسية مجردة توحي بهياكل أصول رقمية منظمة",
    },
  },
];

export const advisoryCapabilitiesIntro = {
  title: { en: "Advisory Capabilities", ar: "القدرات الاستشارية" } satisfies LocalizedString,
  subtitle: {
    en: "Representative areas of advisory support provided across strategic, transactional and commercial mandates.",
    ar: "مجالات تمثيلية للدعم الاستشاري عبر التفويضات الاستراتيجية والمعاملاتية والتجارية.",
  } satisfies LocalizedString,
};

export const advisoryCapabilities = [
  {
    title: { en: "Strategic Transactions", ar: "المعاملات الاستراتيجية" } satisfies LocalizedString,
    body: {
      en: "Structuring, coordination and execution support for acquisitions, divestitures, joint ventures and strategic commercial arrangements across jurisdictions.",
      ar: "دعم الهيكلة والتنسيق والتنفيذ لعمليات الاستحواذ والتخارج والمشاريع المشتركة والترتيبات التجارية الاستراتيجية عبر الولايات القضائية.",
    } satisfies LocalizedString,
  },
  {
    title: {
      en: "Board & Stakeholder Advisory",
      ar: "استشارات مجالس الإدارة وأصحاب المصلحة",
    } satisfies LocalizedString,
    body: {
      en: "Advisory support on governance frameworks, decision-making structures, stakeholder alignment and continuity planning.",
      ar: "دعم استشاري حول أطر الحوكمة وهياكل اتخاذ القرار ومواءمة أصحاب المصلحة وتخطيط الاستمرارية.",
    } satisfies LocalizedString,
  },
  {
    title: {
      en: "Capital Formation & Partnerships",
      ar: "تكوين رأس المال والشراكات",
    } satisfies LocalizedString,
    body: {
      en: "Alignment of investors, operators and strategic counterparties for growth capital, project financing and long-term partnerships.",
      ar: "مواءمة المستثمرين والمشغلين والأطراف الاستراتيجية لرأس مال النمو وتمويل المشاريع والشراكات طويلة الأمد.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Digital Asset Structures", ar: "هياكل الأصول الرقمية" } satisfies LocalizedString,
    body: {
      en: "Strategic advisory relating to tokenisation initiatives, digital asset frameworks and emerging technology opportunities.",
      ar: "استشارات استراتيجية تتعلق بمبادرات الترميز وأطر الأصول الرقمية وفرص التقنيات الناشئة.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Market Entry & Expansion", ar: "دخول الأسواق والتوسع" } satisfies LocalizedString,
    body: {
      en: "Commercial positioning, partner identification and execution support for businesses entering new markets across the Gulf and internationally.",
      ar: "التموضع التجاري وتحديد الشركاء ودعم التنفيذ للشركات الداخلة إلى أسواق جديدة في الخليج ودولياً.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Strategic Assessment", ar: "التقييم الاستراتيجي" } satisfies LocalizedString,
    body: {
      en: "Assessment of growth initiatives, strategic alternatives, business positioning and complex commercial decision-making.",
      ar: "تقييم مبادرات النمو والبدائل الاستراتيجية وتموضع الأعمال واتخاذ القرار التجاري المعقد.",
    } satisfies LocalizedString,
  },
];

export function getPracticeAreaBySlug(slug: string) {
  return practiceAreas.find((area) => area.slug === slug) ?? null;
}
