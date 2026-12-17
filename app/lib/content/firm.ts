import type { LocalizedString } from "~/lib/i18n/types";

export const firm = {
  title: { en: "The Firm", ar: "الشركة" } satisfies LocalizedString,
  subtitle: {
    en: "Advisory to principals, family offices, founders and institutional investors globally.",
    ar: "استشارات للرؤساء ومكاتب العائلات والمؤسسين والمستثمرين المؤسسيين عالمياً.",
  } satisfies LocalizedString,
  body: {
    en: "The firm advises on cross-border transactions, strategic partnerships, capital deployment and complex commercial mandates. Engagements are selective, principal-led and conducted under strict confidentiality.",
    ar: "تقدم الشركة المشورة في المعاملات العابرة للحدود والشراكات الاستراتيجية وتوظيف رأس المال والتفويضات التجارية المعقدة. الارتباطات انتقائية ويقودها الشريك الرئيسي وتُدار بسرية تامة.",
  } satisfies LocalizedString,
  closingLead: {
    en: "Discretion. Judgement. Access.",
    ar: "سرية. حكم. وصول.",
  } satisfies LocalizedString,
  closingSupport: {
    en: "Carried through with discipline from the first conversation to the executed outcome.",
    ar: "تُنفَّذ بانضباط من المحادثة الأولى إلى النتيجة المنفذة.",
  } satisfies LocalizedString,
  image: "/images/firm/panorama.jpg",
  imageAlt: {
    en: "Dusk view across a quiet Gulf financial district",
    ar: "مشهد الغسق عبر حي مالي هادئ في الخليج",
  } satisfies LocalizedString,
  panels: [
    {
      title: { en: "Discretion", ar: "السرية" } satisfies LocalizedString,
      text: {
        en: "Need-to-know protocols. Information stays compartmentalised through every stage.",
        ar: "بروتوكولات الحاجة إلى المعرفة. تبقى المعلومات مجزأة في كل مرحلة.",
      } satisfies LocalizedString,
    },
    {
      title: { en: "Judgement", ar: "الحكم" } satisfies LocalizedString,
      text: {
        en: "Principal-led counsel. Continuity of perspective from first assessment to close.",
        ar: "مشورة يقودها الشريك الرئيسي. استمرارية الرؤية من التقييم الأول حتى الإغلاق.",
      } satisfies LocalizedString,
    },
    {
      title: { en: "Access", ar: "الوصول" } satisfies LocalizedString,
      text: {
        en: "Cross-border fluency across the Gulf, Europe and Asia, with the right counterparties.",
        ar: "طلاقة عابرة للحدود عبر الخليج وأوروبا وآسيا، مع الأطراف المناسبة.",
      } satisfies LocalizedString,
    },
  ] as const,
};

export const firmPrinciples = [
  {
    title: { en: "Principal-Led", ar: "قيادة الشريك الرئيسي" } satisfies LocalizedString,
    body: {
      en: "Strategic judgement remains directly engaged throughout the advisory process, ensuring continuity of perspective, alignment of interests and accountability from initial assessment through execution.",
      ar: "يبقى الحكم الاستراتيجي حاضراً مباشرة طوال عملية الاستشارة، بما يضمن استمرارية الرؤية وتوافق المصالح والمساءلة من التقييم الأول حتى التنفيذ.",
    } satisfies LocalizedString,
  },
  {
    title: {
      en: "Confidentiality by Design",
      ar: "السرية منذ التصميم",
    } satisfies LocalizedString,
    body: {
      en: "The firm operates under strict confidentiality protocols. Information is managed on a need-to-know basis, with discretion embedded throughout each stage of an engagement.",
      ar: "تعمل الشركة وفق بروتوكولات سرية صارمة. تُدار المعلومات على أساس الحاجة إلى المعرفة، مع تضمين التحفظ في كل مرحلة من الارتباط.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Cross-Border Fluency", ar: "طلاقة عابرة للحدود" } satisfies LocalizedString,
    body: {
      en: "Experience across Gulf markets and international counterparties enables effective navigation of diverse commercial, regulatory and cultural environments.",
      ar: "تمكّن الخبرة عبر أسواق الخليج والأطراف الدولية من التعامل بفعالية مع بيئات تجارية وتنظيمية وثقافية متنوعة.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Clarity in Execution", ar: "وضوح في التنفيذ" } satisfies LocalizedString,
    body: {
      en: "Complex situations are approached through disciplined analysis, clear prioritisation and practical implementation pathways designed to support informed decision-making.",
      ar: "تُقارب المواقف المعقدة بتحليل منضبط وأولويات واضحة ومسارات تنفيذ عملية تدعم اتخاذ قرار مستنير.",
    } satisfies LocalizedString,
  },
  {
    title: { en: "Built for the Long Term", ar: "مبنية للأمد الطويل" } satisfies LocalizedString,
    body: {
      en: "The firm’s focus extends beyond individual transactions, with emphasis placed on enduring relationships, institutional credibility and sustainable outcomes.",
      ar: "يتجاوز تركيز الشركة المعاملات الفردية، مع التأكيد على علاقات دائمة ومصداقية مؤسسية ونتائج مستدامة.",
    } satisfies LocalizedString,
  },
] as const;

export const firmWorksIntro = {
  title: { en: "How the Firm Works", ar: "كيف تعمل الشركة" } satisfies LocalizedString,
  subtitle: {
    en: "The operating principles that underpin the firm’s advisory approach, execution standards and long-term client relationships.",
    ar: "المبادئ التشغيلية التي تسند نهج الشركة الاستشاري ومعايير التنفيذ وعلاقات العملاء طويلة الأمد.",
  } satisfies LocalizedString,
};

export const coverage = {
  title: { en: "Coverage", ar: "التغطية" } satisfies LocalizedString,
  subtitle: {
    en: "Mandate focus across the Gulf, Europe and Asia.",
    ar: "تركيز التفويضات عبر الخليج وأوروبا وآسيا.",
  } satisfies LocalizedString,
  points: [
    { en: "Regional presence.", ar: "حضور إقليمي." } satisfies LocalizedString,
    { en: "International access.", ar: "وصول دولي." } satisfies LocalizedString,
    { en: "Coordinated execution.", ar: "تنفيذ منسق." } satisfies LocalizedString,
  ],
  cities: ["Dubai", "Doha", "Istanbul", "London", "Singapore"] as const,
  cityLabels: [
    { en: "Dubai", ar: "دبي" },
    { en: "Doha", ar: "الدوحة" },
    { en: "Istanbul", ar: "إسطنبول" },
    { en: "London", ar: "لندن" },
    { en: "Singapore", ar: "سنغافورة" },
  ] as LocalizedString[],
};

export const principal = {
  label: { en: "Principal", ar: "الشريك الرئيسي" } satisfies LocalizedString,
  name: "Aysel Yavuz",
  role: {
    en: "Founder & Managing Director",
    ar: "المؤسسة والعضو المنتدب",
  } satisfies LocalizedString,
  paragraphs: [
    {
      en: "Aurex Advisors is led by its Founder, who brings more than fifteen years of experience across the Gulf region advising on cross-border transactions, capital structuring and strategic commercial mandates.",
      ar: "تقود أوركس أدفايزرز مؤسستها، التي تتمتع بأكثر من خمسة عشر عاماً من الخبرة في منطقة الخليج في تقديم المشورة حول المعاملات العابرة للحدود وهيكلة رأس المال والتفويضات التجارية الاستراتيجية.",
    },
    {
      en: "Based in the UAE with experience in Qatar, her work spans regional markets, real assets, private capital and investment mandates for principals, family offices and institutional counterparties.",
      ar: "تعمل من دولة الإمارات ولديها خبرة في قطر، ويمتد عملها عبر الأسواق الإقليمية والأصول الحقيقية ورأس المال الخاص وتفويضات الاستثمار للرؤساء ومكاتب العائلات والأطراف المؤسسية.",
    },
    {
      en: "She completed executive education at Harvard Law School in International Finance, Policy, Regulation and Transactions.",
      ar: "أتمت تعليماً تنفيذياً في كلية الحقوق بجامعة هارفارد في التمويل الدولي والسياسات والتنظيم والمعاملات.",
    },
  ] as LocalizedString[],
  image: "/images/firm/aysel-yavuz.jpg",
  imageAlt: {
    en: "Aysel Yavuz, Founder & Managing Director of Aurex Advisors",
    ar: "عائشة ياووز، المؤسسة والعضو المنتدب لأوركس أدفايزرز",
  } satisfies LocalizedString,
};

export const licenseNote = {
  en: "Selected licensed activities include management consultancy, feasibility studies, strategic and commercial assessments, innovation advisory and related commercial consulting services.",
  ar: "تشمل الأنشطة المرخصة المختارة الاستشارات الإدارية ودراسات الجدوى والتقييمات الاستراتيجية والتجارية واستشارات الابتكار وخدمات الاستشارات التجارية ذات الصلة.",
} satisfies LocalizedString;
