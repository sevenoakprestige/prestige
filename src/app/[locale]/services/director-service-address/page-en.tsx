import {
  DirectorServiceAddressView,
  type DirectorServiceAddressContent,
} from "./director-service-address-view";

const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/7sYfZ9asU9DL1RP5xifw404";
const CONTACT_EMAIL = "contact@sevenoakprestige.com";
const WHATSAPP_BASE = "https://wa.me/447447488755";
const EMAIL_SUBJECT = "Director Service Address order request — £35/year";
const MESSAGE_TEXT =
  "Hello Seven Oak Prestige, I would like to start an order for your director service address service (£35/year). Please confirm the address, permitted use, mail handling and onboarding terms before payment. I will not send identity documents in this initial message.";

const EMAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(MESSAGE_TEXT)}`;
const WHATSAPP_HREF = `${WHATSAPP_BASE}?text=${encodeURIComponent(MESSAGE_TEXT)}`;

const FAQS = [
  {
    q: "What is a company director service address?",
    a: "The public correspondence address shown for a director on Companies House. This offer covers director use only; secretary and PSC address permissions must be confirmed separately.",
  },
  {
    q: "Do I still have to give my home address to Companies House?",
    a: "Yes. You must supply your genuine usual residential address separately. It is not normally public, subject to permitted disclosures.",
  },
  {
    q: "Is this a directors privacy address?",
    a: "It replaces your home on the current public director record, but does not offer anonymity. Your name and reportable details stay public, and older filings are not erased automatically.",
  },
  {
    q: "Can a director who lives overseas use this service?",
    a: "Yes, subject to onboarding. Companies House accepts UK or overseas service addresses. We confirm the address and mail handling in writing before payment.",
  },
  {
    q: "Can the registered office and director service address be the same?",
    a: "Yes, with written permission for both roles. They are separate services and mail scopes — buying one does not include the other.",
  },
  {
    q: "Does one service cover all directors or all my companies?",
    a: "No. £35/year covers one director. Tell us all directors and companies needing cover so we can confirm fees in writing before you pay.",
  },
  {
    q: "Can I change the address for an existing appointment?",
    a: "Yes. Once authorised, notify Companies House of the director-detail change. Cancelling an old service does not update the register for you.",
  },
  {
    q: "Will changing my address remove it from old filings?",
    a: "No, not automatically. Removal from historical documents requires a separate Companies House application under its eligibility rules.",
  },
  {
    q: "Does this hide PSC details or provide a nominee director?",
    a: "No. Ownership disclosures remain, and you stay the acting director with all statutory duties.",
  },
  {
    q: "How much does a director service address cost?",
    a: "£35/year for one director, no VAT. Prestige and Elite formation packages include it for the first 12 months.",
  },
];

const CONTENT: DirectorServiceAddressContent = {
  lang: "en",
  url: "https://www.sevenoakprestige.com/services/director-service-address",
  stripeUrl: STRIPE_CHECKOUT_URL,
  emailHref: EMAIL_HREF,
  whatsappHref: WHATSAPP_HREF,
  breadcrumbHome: "Home",
  breadcrumbServices: "Services",
  breadcrumbCurrent: "Director Service Address",
  servicesHref: "/#services",
  homeHref: "/",
  termsHref: "/terms",
  refundHref: "/refund",
  registeredOfficeHref: "/services/registered-office-service",
  virtualAddressHref: "/services/virtual-business-address",
  directorAddressHref: "/services/director-service-address",
  formationHref: "/services/uk-company-formation-for-non-residents",
  idvHref: "/services/companies-house-identity-verification",
  blogPrefix: "/blog",
  eyebrow: "Address services · Companies House compliance",
  h1: "UK Director Service Address",
  h1Accent: "to Protect Your Home.",
  lead: "Use an authorised address instead of your home for your current public director correspondence. Your genuine residential address is still supplied separately to Companies House and stays off the public record.",
  priceAmount: "£35",
  priceSuffix: "per year · no VAT",
  priceNote: "Address and mail handling confirmed in writing before payment.",
  ctaOrder: "Order — £35/year",
  ctaWhatsApp: "Ask on WhatsApp",
  ctaEmail: "Email us",
  orderDisclaimer:
    "Payment starts onboarding, subject to acceptance and AML checks. It does not authorise address use until confirmed.",
  termsBefore: "Read our",
  termsLink: "terms",
  termsMid: "and",
  refundLink: "refund policy",
  termsAfter: " before paying.",
  roleCardEyebrow: "Address separation",
  roleCardTitle: "Two records. Two purposes.",
  roleCardSub: "For new and existing directors, UK or overseas.",
  roleCompareCta: "Compare address types",
  diagramTitle: "Privacy separation",
  diagramSub:
    "Your service address handles public correspondence; your home stays on a separate, restricted record.",
  diagramPublicLabel: "Public register",
  diagramPublicTitle: "Service address",
  diagramPublicDesc: "Shown on Companies House for director correspondence.",
  diagramPrivateLabel: "Supplied separately",
  diagramPrivateTitle: "Residential address",
  diagramPrivateDesc: "Where you live — not normally visible to the public.",
  diagramFootnote:
    "Disclosure exceptions apply for specified public authorities and credit reference agencies.",
  photoAlt:
    "A director relaxing at home with a tablet, an envelope and house keys on the table",
  photoCaption:
    "Keep your current public correspondence separate from your home.",
  practicalEyebrow: "Privacy in practice",
  practicalTitle: "Know what changes — and what stays public",
  practicalChecks: [
    {
      title: "Public correspondence, private residence",
      text: "Companies House publishes the service address. Your usual residential address is filed separately and kept off the public view, subject to statutory disclosures.",
    },
    {
      title: "Privacy has limits",
      text: "Your name, directorships and reportable ownership remain public. Historic home addresses are not erased automatically without a separate removal application.",
    },
    {
      title: "Separate records need separate updates",
      text: "Updating your director address does not change your registered office or PSC address. Confirm coverage for every role where your home appears.",
    },
    {
      title: "An address is not an appointment",
      text: "This is a correspondence service only. You remain the acting director with full statutory duties — it does not appoint a nominee.",
    },
  ],
  guidanceTitle: "Official GOV.UK guidance",
  guidanceLinks: [
    {
      label: "Removing your home address from public records",
      href: "https://www.gov.uk/guidance/removing-your-home-address-from-the-companies-house-register",
    },
    {
      label: "Directors and company secretaries",
      href: "https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries",
    },
    {
      label: "Personal information on the public register",
      href: "https://www.gov.uk/guidance/your-personal-information-on-the-companies-house-register",
    },
    {
      label: "Reporting changes to directors' details",
      href: "https://www.gov.uk/make-changes-to-your-limited-company/directors-and-company-secretaries",
    },
  ],
  scopeEyebrow: "Scope of service",
  scopeTitle: "A public address for your role. Not a nominee.",
  scopeIntro:
    "A director service address changes where director correspondence is sent on the company register — it never alters ownership or control.",
  includedTitle: "What we confirm in writing",
  receives: [
    {
      title: "Authorised director correspondence use",
      text: "Named director, covered company or companies, and permitted address scope confirmed before use.",
    },
    {
      title: "Defined mail handling",
      text: "Which director letters are covered, how you are notified, and any scanning or forwarding terms.",
    },
    {
      title: "Address-change plan",
      text: "Clear steps for updating Companies House on existing appointments or setting up a new one cleanly.",
    },
  ],
  excludedTitle: "Not included by default",
  excludes: [
    "Nominee or replacement director appointment",
    "Anonymity or removal of PSC disclosures",
    "Automatic erasure of historic residential addresses",
    "Company registered office or general business mail",
  ],
  excludedNote:
    "Your written quotation and service agreement define the exact scope.",
  useCasesEyebrow: "Who it is for",
  useCasesTitle: "For acting directors, wherever you live",
  useCases: [
    {
      title: "Directors working from home",
      text: "Keep your home off your current public director record. Check whether it also appears as a registered office or PSC address.",
    },
    {
      title: "Non-resident directors",
      text: "UK or overseas addresses are permitted. Choose a UK correspondence address for clear, local handling of official post.",
    },
    {
      title: "New or multiple appointments",
      text: "Start clean from day one. Confirm separate cover for each company if you hold more than one directorship.",
    },
  ],
  stepsEyebrow: "How it works",
  stepsTitle: "Four steps to authorised use",
  steps: [
    {
      title: "Identify the appointment",
      text: "Share whether you are a new or existing director and your company number if formed. Do not send ID in your first message.",
    },
    {
      title: "Confirm coverage and terms",
      text: "Agree the named director, covered companies, mail scope, £35/year fee and renewal terms in writing.",
    },
    {
      title: "Verify and update details",
      text: "Complete onboarding securely. Once approved, file the service address and keep your genuine home address on the restricted record.",
    },
    {
      title: "Maintain access to post",
      text: "Keep contact details current. When leaving, update Companies House first — ending the service does not change the register.",
    },
  ],
  compareEyebrow: "Three roles. No blurred lines.",
  compareTitle: "Which address do you actually need?",
  compareHeaders: {
    distinction: "Distinction",
    ro: "Registered Office",
    vba: "Virtual Business",
    dsa: "Director Service",
  },
  compareRows: [
    {
      label: "Yearly price",
      ro: "£59/yr",
      vba: "£150/yr",
      dsa: "£35/yr",
      mono: true,
    },
    {
      label: "Primary role",
      ro: "Company's official legal address",
      vba: "Client & supplier trading address",
      dsa: "Director's public correspondence",
    },
    {
      label: "Main mail scope",
      ro: "Statutory company letters",
      vba: "General business letters",
      dsa: "Named director official post",
    },
    {
      label: "Type",
      ro: "Statutory requirement",
      vba: "Commercial service",
      dsa: "Officer disclosure rule",
    },
  ],
  compareSpanLabel: "Scanning / forwarding",
  compareSpanText:
    "Confirmed in writing within your service agreement; no blanket delivery promise.",
  compareFootnote:
    "The same address can serve multiple roles with permission, under separate agreements.",
  faqTitle: "Director service address questions",
  faqCta: "Ask your question",
  faqs: FAQS,
  relatedEyebrow: "Keep services connected",
  relatedTitle: "New company or existing appointment?",
  relatedCards: [
    {
      title: "Forming a new UK company",
      body: "Prestige includes registered office and director service addresses for 12 months. Elite adds a virtual business address for 12 months.",
      cta: "Explore formation packages",
      href: "/services/uk-company-formation-for-non-residents",
    },
    {
      title: "Existing UK company",
      body: "Order standalone: registered office £59/yr, director service £35/yr, virtual business £150/yr. Add identity verification help when needed.",
      cta: "Identity verification (£74)",
      href: "/services/companies-house-identity-verification",
    },
  ],
  relatedLinksLabel: "Related address services and guides",
  relatedLinks: [
    { label: "Registered Office (£59/yr)", href: "/services/registered-office-service" },
    { label: "Virtual Business Address (£150/yr)", href: "/services/virtual-business-address" },
    {
      label: "Registered Office vs Director Service Address",
      href: "/blog/registered-office-vs-director-service-address-uk",
    },
    {
      label: "UK Director Duties for Non-Residents",
      href: "/blog/uk-company-director-duties-non-resident",
    },
    {
      label: "Formation Without a UK Address",
      href: "/blog/uk-company-formation-without-uk-address",
    },
  ],
  closingEyebrow: "Confirm before you pay",
  closingTitle: "Keep your home off the public record",
  closingBody:
    "Tell us your country of residence and company number if formed. We confirm the address, mail scope and onboarding terms before you commit.",
  closingSecurityNote:
    "Do not send passports or ID via WhatsApp or initial email. Ask for our secure upload channel.",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sevenoakprestige.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Director Service Address",
            item: "https://www.sevenoakprestige.com/services/director-service-address",
          },
        ],
      },
      {
        "@type": "Service",
        name: "UK Director Service Address to Protect Your Home Address",
        description:
          "UK director service address — £35/year. Separate your public correspondence address from home. Address, permitted use and mail scope confirmed before purchase.",
        url: "https://www.sevenoakprestige.com/services/director-service-address",
        provider: { "@type": "Organization", name: "Seven Oak Prestige Ltd" },
        areaServed: "GB",
        offers: {
          "@type": "Offer",
          price: "35",
          priceCurrency: "GBP",
          url: "https://www.sevenoakprestige.com/services/director-service-address",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  },
};

export default function DirectorServiceAddressPageEn() {
  return <DirectorServiceAddressView content={CONTENT} />;
}
