import type { Locale, LocalizedString } from "~/lib/i18n/types";
import { t } from "~/lib/i18n/types";

const ui = {
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    services: { en: "Practice Areas", ar: "مجالات الممارسة" },
    about: { en: "The Firm", ar: "الشركة" },
    insights: { en: "Insights", ar: "رؤى" },
    contact: { en: "Contact", ar: "تواصل معنا" },
  },
  cta: {
    contact: { en: "Contact us", ar: "تواصل معنا" },
    exploreServices: { en: "Practice areas", ar: "مجالات الممارسة" },
    readMore: { en: "Read more", ar: "اقرأ المزيد" },
    learnMore: { en: "Learn more", ar: "اعرف المزيد" },
    view: { en: "View", ar: "عرض" },
    viewAllInsights: { en: "View all insights", ar: "عرض كل الرؤى" },
    sendMessage: { en: "Send message", ar: "إرسال الرسالة" },
    sending: { en: "Sending…", ar: "جارٍ الإرسال…" },
    backToServices: { en: "All practice areas", ar: "كل مجالات الممارسة" },
    backToInsights: { en: "All insights", ar: "كل الرؤى" },
  },
  home: {
    arrivalKicker: {
      en: "Aurex Advisors",
      ar: "أوركس أدفايزرز",
    },
    arrivalCloseKicker: {
      en: "Private counsel",
      ar: "استشارة خاصة",
    },
    heroHeadline: {
      en: "Discretion. Judgement. Access.",
      ar: "سرية. حكم. وصول.",
    },
    heroSupport: {
      en: "Advisory to principals, family offices, founders and institutional investors globally.",
      ar: "استشارات للرؤساء ومكاتب العائلات والمؤسسين والمستثمرين المؤسسيين عالمياً.",
    },
    insightsTitle: { en: "Insights", ar: "رؤى" },
    contactBandTitle: {
      en: "Begin a confidential conversation",
      ar: "ابدأ محادثة سرية",
    },
    contactBandSupport: {
      en: "Share your objectives. We respond with discretion and clarity.",
      ar: "شاركنا أهدافك. نرد بسرية ووضوح.",
    },
  },
  services: {
    title: { en: "Practice Areas", ar: "مجالات الممارسة" },
    intro: {
      en: "Four interconnected advisory disciplines. Distinct in scope. Unified in execution.",
      ar: "أربعة تخصصات استشارية مترابطة. متمايزة في النطاق. موحدة في التنفيذ.",
    },
  },
  about: {
    title: { en: "The Firm", ar: "الشركة" },
    purposeTitle: { en: "Our purpose", ar: "غايتنا" },
    valuesTitle: { en: "How the Firm Works", ar: "كيف تعمل الشركة" },
  },
  insights: {
    title: { en: "Insights", ar: "رؤى" },
    intro: {
      en: "Perspectives on markets, strategy and long-term value creation.",
      ar: "وجهات نظر حول الأسواق والاستراتيجية وخلق القيمة على المدى الطويل.",
    },
    empty: {
      en: "New perspectives are in preparation.",
      ar: "وجهات النظر الجديدة قيد الإعداد.",
    },
    emptySupport: {
      en: "Until then, share your objectives and we will respond with discretion.",
      ar: "حتى ذلك الحين، شاركنا أهدافك وسنرد بسرية.",
    },
  },
  contact: {
    title: { en: "Contact", ar: "تواصل معنا" },
    intro: {
      en: "Tell us about your organisation and objectives. We treat every enquiry with discretion.",
      ar: "أخبرنا عن مؤسستك وأهدافك. نتعامل مع كل استفسار بسرية تامة.",
    },
    name: { en: "Name", ar: "الاسم" },
    email: { en: "Email", ar: "البريد الإلكتروني" },
    organisation: { en: "Organisation", ar: "المؤسسة" },
    message: { en: "Message", ar: "الرسالة" },
    success: {
      en: "Thank you. Your message has been received.",
      ar: "شكراً لك. تم استلام رسالتك.",
    },
    required: { en: "Required", ar: "مطلوب" },
    optional: { en: "Optional", ar: "اختياري" },
    nameError: {
      en: "Enter your name.",
      ar: "يرجى إدخال الاسم.",
    },
    emailError: {
      en: "Enter a valid email address.",
      ar: "يرجى إدخال بريد إلكتروني صالح.",
    },
    messageError: {
      en: "Enter a short message about your objectives.",
      ar: "يرجى كتابة رسالة موجزة عن أهدافك.",
    },
    rateLimited: {
      en: "Too many requests. Please try again later.",
      ar: "طلبات كثيرة جداً. يرجى المحاولة لاحقاً.",
    },
    submitFailed: {
      en: "Unable to submit. Please try again shortly.",
      ar: "تعذر الإرسال. يرجى المحاولة بعد قليل.",
    },
  },
  legal: {
    privacy: { en: "Privacy", ar: "الخصوصية" },
    terms: { en: "Terms", ar: "الشروط" },
  },
  footer: {
    tagline: {
      en: "Independent strategic advisory for long-term value.",
      ar: "استشارات استراتيجية مستقلة للقيمة طويلة الأمد.",
    },
    rights: {
      en: "All rights reserved.",
      ar: "جميع الحقوق محفوظة.",
    },
    legal: { en: "Legal", ar: "قانوني" },
    navLabel: { en: "Footer", ar: "التذييل" },
  },
  language: {
    en: { en: "English", ar: "English" },
    ar: { en: "العربية", ar: "العربية" },
  },
  a11y: {
    primaryNav: { en: "Primary", ar: "التنقل الرئيسي" },
    openMenu: { en: "Open menu", ar: "فتح القائمة" },
    closeMenu: { en: "Close menu", ar: "إغلاق القائمة" },
    skipToContent: { en: "Skip to content", ar: "تخطي إلى المحتوى" },
  },
} as const satisfies Record<string, Record<string, LocalizedString>>;

export function uiText(
  section: keyof typeof ui,
  key: string,
  locale: Locale,
): string {
  const group = ui[section] as Record<string, LocalizedString>;
  const value = group[key];
  if (!value) return key;
  return t(value, locale);
}

export { ui };
