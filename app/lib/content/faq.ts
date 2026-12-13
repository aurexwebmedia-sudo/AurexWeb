import { site } from "~/lib/content/site";
import type { LocalizedString } from "~/lib/i18n/types";

export const faqTitle = [
  { en: "Good questions,", ar: "أسئلة جيدة،" },
  { en: "clear answers", ar: "إجابات واضحة" },
] as const satisfies readonly [LocalizedString, LocalizedString];

export const faqItems = [
  {
    q: {
      en: "How do we begin working together?",
      ar: "كيف نبدأ العمل معاً؟",
    },
    a: {
      en: `Write to ${site.email} with a short note on your objectives. We reply within two working days with a discreet call slot and an initial view.`,
      ar: `راسلنا على ${site.email} بملاحظة قصيرة عن أهدافك. نرد خلال يومي عمل بموعد اتصال سري ونظرة أولية.`,
    },
  },
  {
    q: {
      en: "What should I share before we speak?",
      ar: "ماذا أشارك قبل المكالمة؟",
    },
    a: {
      en: "Context on the mandate, timing, counterparties if known, and any constraints around confidentiality. A brief outline is enough.",
      ar: "سياق التفويض والتوقيت والأطراف المقابلة إن عُرفت وأي قيود تتعلق بالسرية. ملخص موجز يكفي.",
    },
  },
  {
    q: {
      en: "How are engagements structured?",
      ar: "كيف تُنظَّم الارتباطات؟",
    },
    a: {
      en: "Selective and principal-led. Scope, cadence and deliverables are agreed in writing before work begins.",
      ar: "انتقائية ويقودها الشريك الرئيسي. يُتفق على النطاق والإيقاع والمخرجات كتابياً قبل بدء العمل.",
    },
  },
  {
    q: {
      en: "Do you work across borders?",
      ar: "هل تعملون عبر الحدود؟",
    },
    a: {
      en: "Yes. Mandates often span the Gulf, Europe and Asia, with counterparties and counsel in more than one jurisdiction.",
      ar: "نعم. غالباً ما تمتد التفويضات عبر الخليج وأوروبا وآسيا، مع أطراف ومستشارين في أكثر من ولاية قضائية.",
    },
  },
  {
    q: {
      en: "Who will I work with day to day?",
      ar: "مع من أعمل يومياً؟",
    },
    a: {
      en: "You work directly with the principal responsible for the engagement. There is no account-manager layer in between.",
      ar: "تعمل مباشرة مع الشريك المسؤول عن الارتباط. لا توجد طبقة مدير حساب بينهما.",
    },
  },
  {
    q: {
      en: "How is confidentiality handled?",
      ar: "كيف تُدار السرية؟",
    },
    a: {
      en: "Need-to-know protocols by design. Information is compartmentalised through every stage of an engagement.",
      ar: "بروتوكولات الحاجة إلى المعرفة منذ التصميم. تُجزَّأ المعلومات في كل مرحلة من الارتباط.",
    },
  },
  {
    q: {
      en: "Which mandates do you take on?",
      ar: "أي التفويضات تقبلونها؟",
    },
    a: {
      en: "Cross-border transactions, capital strategy, governance and digital asset structures. Engagements are selective.",
      ar: "المعاملات العابرة للحدود واستراتيجية رأس المال والحوكمة وهياكل الأصول الرقمية. الارتباطات انتقائية.",
    },
  },
] as const;
