import type { LocalizedString } from "~/lib/i18n/types";

export type ValueItem = {
  title: LocalizedString;
  body: LocalizedString;
};

export const values: ValueItem[] = [
  {
    title: { en: "Integrity" },
    body: {
      en: "We conduct our engagements with transparency, accountability and professional independence, ensuring that our advice and actions remain aligned with the interests and strategic objectives of our clients.",
    },
  },
  {
    title: { en: "Expertise" },
    body: {
      en: "We combine commercial insight, regional market knowledge and an understanding of complex institutional and business environments to deliver informed, practical and strategically relevant advisory.",
    },
  },
  {
    title: { en: "Discretion" },
    body: {
      en: "We recognise the importance of confidentiality in sensitive transactions, corporate negotiations and high-level relationships. Every engagement is managed with professionalism, discretion and respect for the interests of all parties involved.",
    },
  },
  {
    title: { en: "Partnership" },
    body: {
      en: "We believe successful outcomes are built on trust, mutual understanding and alignment of interests. We work closely with our clients and counterparties, fostering collaborative relationships that extend beyond individual transactions.",
    },
  },
  {
    title: { en: "Long-Term Value" },
    body: {
      en: "We prioritise sustainable commercial outcomes over short-term gains. Our approach focuses on establishing meaningful strategic relationships, developing sound commercial structures and creating opportunities that deliver lasting value for our clients and their stakeholders.",
    },
  },
];
