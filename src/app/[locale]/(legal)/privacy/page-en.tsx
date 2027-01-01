import {
  RefundPolicyView,
  type RefundPolicyContent,
} from "../refund/refund-policy-view";
import { buildWhatsAppUrl } from "@/components/home/home-data";

const CONTENT: RefundPolicyContent = {
  isFr: false,
  homeHref: "/",
  homeLabel: "Home",
  termsHref: "/terms",
  eyebrow: "GDPR Compliant",
  title: "Privacy Policy",
  lastUpdated: "Last updated: 2025",
  introParagraphs: [
    "This Privacy Policy explains how Seven Oak Prestige Ltd collects, uses, stores, and protects your personal data in compliance with UK GDPR, the Data Protection Act 2018, and EU GDPR where applicable.",
  ],
  backLabel: "Back to Home",
  termsButtonLabel: "Terms & Conditions",
  tocLabel: "Policy contents",
  highlights: [
    {
      value: "UK GDPR",
      label: "Compliance standard",
      detail:
        "Processed under UK GDPR, Data Protection Act 2018, and EU GDPR where applicable.",
      icon: "building",
    },
    {
      value: "5 yrs",
      label: "Minimum retention",
      detail:
        "Records are kept for at least 5 years or as legally required for AML compliance.",
      icon: "clock",
    },
    {
      value: "Never",
      label: "Sold to third parties",
      detail:
        "Shared only with authorities, payment processors and compliance partners.",
      icon: "percent",
    },
    {
      value: "18+",
      label: "Minimum age",
      detail: "Our services are intended for individuals aged 18 or older.",
      icon: "card",
    },
  ],
  sections: [
    {
      id: "section-1",
      number: "01",
      title: "Introduction",
      paragraphs: [
        "This Privacy Policy explains how we collect, use, store, and protect your personal data in compliance with UK GDPR, Data Protection Act 2018, and EU GDPR where applicable.",
      ],
    },
    {
      id: "section-2",
      number: "02",
      title: "Data We Collect",
      paragraphs: [
        "We may collect personal and business information including identification documents for compliance purposes.",
      ],
    },
    {
      id: "section-3",
      number: "03",
      title: "How We Use Your Data",
      paragraphs: [
        "Your data is used to provide services, verify identity, process payments, and improve our website.",
      ],
    },
    {
      id: "section-4",
      number: "04",
      title: "Legal Basis for Processing",
      paragraphs: [
        "We process data based on contract necessity, legal obligations, legitimate interests, and consent.",
      ],
    },
    {
      id: "section-5",
      number: "05",
      title: "Data Sharing",
      paragraphs: [
        "We may share data with authorities, payment processors, and compliance partners. We never sell data.",
      ],
    },
    {
      id: "section-6",
      number: "06",
      title: "International Transfers",
      paragraphs: [
        "Data transfers outside the UK/EU are secured and GDPR-compliant.",
      ],
    },
    {
      id: "section-7",
      number: "07",
      title: "Data Security",
      paragraphs: [
        "We apply encryption, secure servers, and access controls.",
      ],
    },
    {
      id: "section-8",
      number: "08",
      title: "Data Retention",
      paragraphs: [
        "Data is retained for a minimum of 5 years or as legally required.",
      ],
    },
    {
      id: "section-9",
      number: "09",
      title: "Your Rights",
      paragraphs: [
        "You may access, correct, delete, or object to processing of your data.",
      ],
    },
    {
      id: "section-10",
      number: "10",
      title: "Cookies",
      paragraphs: [
        "Cookies are used for analytics and website functionality. If you accept cookies, we also load the tawk.to live chat widget, which uses cookies and processes the messages you send and basic visitor information (such as page visited and language) to provide customer support. If you reject cookies, the chat widget is not loaded.",
      ],
    },
    {
      id: "section-11",
      number: "11",
      title: "Minimum Age",
      paragraphs: [
        "Services are intended for individuals aged 18 or older.",
      ],
    },
    {
      id: "section-12",
      number: "12",
      title: "Changes to This Policy",
      paragraphs: ["Updates will be published on this page."],
    },
  ],
  contact: {
    eyebrow: "Contact & Data Rights",
    title: "Questions regarding this Privacy Policy?",
    lead: "Contact our London team to access, correct, delete, or object to processing of your personal data.",
    officeTitle: "Seven Oak Prestige Ltd",
    addressLines: ["124 City Road", "London EC1V 2NX", "United Kingdom"],
    phoneLabel: "Telephone",
    phone: "+44 20 4578 0726",
    emailLabel: "Email",
    email: "contact@sevenoakprestige.com",
    subjectsTitle: "Recommended email subject lines",
    subjects: [
      { label: "Data rights", value: "Data Request" },
      { label: "Complaints", value: "Complaint" },
    ],
    ctaEmailLabel: "Email our team",
    ctaWhatsAppLabel: "Message on WhatsApp",
    whatsAppHref: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I have a question about your Privacy Policy."
    ),
    copyright: "© 2026 Seven Oak Prestige Ltd. All rights reserved.",
  },
};

export default function PrivacyPolicyEn() {
  return <RefundPolicyView content={CONTENT} />;
}
