export const ICO_SITE_URL = "https://www.sevenoakprestige.com";
export const ICO_PAGE_URL = `${ICO_SITE_URL}/services/ico-registration`;
export const ICO_CHECKOUT_URL =
  "https://seven-oak-checkout.sevenoakprestige.workers.dev";
export const ICO_GOOGLE_REVIEWS_URL =
  "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

export const ICO_WA_QUESTION =
  "https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%20team%2C%20I%20have%20a%20question%20about%20ICO%20registration.%20Company%20name%3A%20";
export const ICO_WA_LETTER =
  "https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%20team%2C%20my%20company%20received%20a%20letter%20from%20the%20ICO%20about%20the%20data%20protection%20fee.%20Company%20name%20or%20number%3A%20";
export const ICO_WA_QUOTE =
  "https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%20team%2C%20my%20company%20has%20more%20than%2010%20staff%20and%20turnover%20above%20%C2%A3632%2C000.%20Please%20quote%20for%20ICO%20registration.%20Company%20name%3A%20";

export const ICO_HERO_POINTS = [
  "ICO fee included, no VAT added",
  "We check for exemptions first",
  "One short questionnaire",
  "Directors from every country",
] as const;

export const ICO_SUMMARY_ROWS = [
  { label: "Exemption and tier check", value: "Included" },
  { label: "Application prepared and submitted", value: "Included" },
  { label: "ICO data protection fee, tier 1", value: "Included" },
  { label: "Registration number", value: "By email" },
  { label: "ICO certificate", value: "By email" },
] as const;

export const ICO_KEY_FACTS = [
  { value: "£94", label: "ICO fee included, no VAT" },
  { value: "12 months", label: "On the ICO register" },
  { value: "Worldwide", label: "Wherever directors live" },
  { value: "5.0 ★", label: "Excellent on Google", href: ICO_GOOGLE_REVIEWS_URL },
] as const;

export const ICO_WHO_ROWS: Array<{
  activity: string;
  status: "Usually yes" | "Yes" | "Often exempt" | "Not yet";
  tone: "yes" | "maybe" | "no";
}> = [
  {
    activity: "Apps, software or online platforms that hold user data",
    status: "Usually yes",
    tone: "yes",
  },
  {
    activity: "Consultants and agencies working with clients' personal data",
    status: "Usually yes",
    tone: "yes",
  },
  {
    activity: "Recruitment, or advertising for other businesses",
    status: "Yes",
    tone: "yes",
  },
  {
    activity: "Memberships and online communities",
    status: "Usually yes",
    tone: "yes",
  },
  {
    activity: "CCTV at your premises to prevent crime",
    status: "Yes",
    tone: "yes",
  },
  {
    activity: "Only your own staff, marketing and sales records",
    status: "Often exempt",
    tone: "maybe",
  },
  {
    activity: "Company formed but not trading yet",
    status: "Not yet",
    tone: "no",
  },
];

export const ICO_ORDER_INCLUDED = [
  "Exemption and tier check before we apply",
  "Application prepared and submitted for you",
  "Tier 1 ICO fee paid on your behalf",
  "Registration number and certificate by email",
  "Your company on the ICO public register",
] as const;

export const ICO_DELIVERABLES = [
  {
    title: "Your registration number",
    description:
      "The reference that proves your company is registered. Add it to your website, privacy notice and contracts.",
  },
  {
    title: "Your ICO certificate",
    description:
      "The official certificate, emailed as a PDF and ready for clients, partners or platforms that ask for it.",
  },
  {
    title: "Your entry on the public register",
    description:
      "Anyone can look up your company and confirm it has paid the data protection fee.",
  },
  {
    title: "12 months of registration",
    description:
      "Registration is yearly. We remind you before expiry so it doesn't lapse without you knowing.",
  },
] as const;

export const ICO_STEPS = [
  {
    title: "Order online",
    description: "Enter your company name and pay £94 by card.",
  },
  {
    title: "Answer a short questionnaire",
    description:
      "We email a few questions about your company and the personal data it uses.",
  },
  {
    title: "We check and register",
    description:
      "We confirm your tier and any exemption, submit the application and pay the ICO fee.",
  },
  {
    title: "Receive your certificate",
    description:
      "The ICO usually confirms by the next working day. We email your number and certificate as soon as issued.",
  },
] as const;

export const ICO_COMPARISON = [
  {
    feature: "Price you pay",
    ours: "£94, no VAT added",
    others: "VAT often added at checkout",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "ICO fee",
    ours: "Included",
    others: "Usually included",
    oursOk: true,
    othersOk: true,
  },
  {
    feature: "Exemption check",
    ours: "Done before we apply",
    others: "Often left to you",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "Company size limits",
    ours: "Shown before you pay",
    others: "Often not mentioned",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "To order",
    ours: "No account to create",
    others: "Often an account first",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "Questions",
    ours: "A real team on WhatsApp",
    others: "Tickets or call queues",
    oursOk: true,
    othersOk: false,
  },
] as const;

export const ICO_GOOD_TO_KNOW = [
  {
    title: "It isn't full GDPR compliance",
    description:
      "Registration covers the yearly fee. Your company still needs to protect personal data and publish a privacy notice.",
  },
  {
    title: "Your address becomes public",
    description:
      "The register shows your company's registered office. If that is your home, consider a London registered office.",
    linkLabel: "London registered office",
    linkHref: "/services/registered-office-service",
  },
  {
    title: "One company, one registration",
    description:
      "Each company that uses personal data registers separately, even when the same person owns them all.",
  },
  {
    title: "Not paying can be expensive",
    description:
      "The ICO can fine a small company £400 for not paying when required. The legal maximum is £4,350.",
  },
] as const;

export const ICO_FAQS = [
  {
    q: "What is ICO registration?",
    a: "ICO registration means paying the yearly data protection fee to the Information Commission's Office (ICO), the UK's data protection regulator. Your company then receives a registration number and a certificate, and appears on the ICO's public register.",
  },
  {
    q: "Does my UK company need to register with the ICO?",
    a: "Usually yes, if it decides how people's personal data is used, for example user accounts, client files, recruitment or CCTV. Some companies are exempt, such as those that only use personal data for their own staff, their own marketing and their own accounts. We check your case before we apply.",
  },
  {
    q: "What happens if my company turns out to be exempt?",
    a: "We tell you before anything is submitted and refund your payment in full. If your activity changes later, we can register the company then.",
  },
  {
    q: "How much does ICO registration cost?",
    a: "With us it is £94 for 12 months, with the ICO fee included and no VAT added. That price covers tier 1 companies. The ICO's own yearly fee depends on size: £52 for tier 1, £78 for tier 2 and £3,763 for tier 3.",
  },
  {
    q: "Which tier is my company in?",
    a: "Tier 1 covers companies with turnover up to £632,000, or no more than 10 staff. Meeting either one is enough, so most new and small companies are tier 1. Tier 2 goes up to £36 million turnover or 250 staff. For tier 2 or tier 3, message us for a quote before paying.",
  },
  {
    q: "I live outside the UK. Does my company still need ICO registration?",
    a: "Yes, if your UK company uses personal data and isn't exempt. The duty belongs to the company, not to where its directors live. We register companies for directors in every country.",
  },
  {
    q: "My company received a letter from the ICO. What should I do?",
    a: "Don't ignore it. The ICO writes to UK companies to ask them to pay the fee or explain why they are exempt. Message us with your company name or number and we'll take it from there.",
  },
  {
    q: "My company isn't trading yet. Do I need to pay?",
    a: "Not yet. The ICO says companies that haven't started trading don't have to pay the fee. The position changes once you start, so contact us when you're ready to launch.",
  },
  {
    q: "How long does it take?",
    a: "We start as soon as your short questionnaire is back. Once the application is paid and submitted, the ICO usually confirms by the next working day and publishes the entry on its register within seven working days.",
  },
  {
    q: "What information do you need?",
    a: "Your company name and number, registered office, number of staff, turnover, any trading names, a contact person and how your company uses personal data. If your company has a data protection officer, we need their details too.",
  },
  {
    q: "What will the public register show?",
    a: "Your company name, registered office, any trading names, registration number, fee tier and the start and expiry dates. If you have a data protection officer, their contact details appear too. The name of your everyday contact person isn't published.",
  },
  {
    q: "Do I have to renew?",
    a: "Yes, every 12 months for as long as your company needs to be registered. We contact you before the expiry date so you can renew in time.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes. You get a full refund if your company is exempt, if you don't pass our compliance check, or if you cancel before that check is complete. Once the ICO fee has been paid for you, the payment can't be refunded. This does not affect your statutory rights.",
  },
  {
    q: "Is Seven Oak Prestige part of the ICO?",
    a: "No. We are an independent UK company that prepares and submits registrations for clients. We are on the ICO register ourselves, under number ZC181349.",
  },
] as const;

export const ICO_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "ICO registration service",
  serviceType: "ICO registration and data protection fee",
  url: ICO_PAGE_URL,
  areaServed: "Worldwide",
  description:
    "Register your UK company with the ICO for £94, with the ICO fee included and no VAT added. We check, apply and email your certificate. Directors worldwide.",
  offers: {
    "@type": "Offer",
    name: "ICO registration for tier 1 companies, 12 months, ICO fee included",
    price: "94",
    priceCurrency: "GBP",
    url: `${ICO_PAGE_URL}#order`,
  },
  provider: {
    "@type": "Organization",
    name: "Seven Oak Prestige",
    url: `${ICO_SITE_URL}/`,
    logo: `${ICO_SITE_URL}/seven-oak-logo-stacked-dark.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
    sameAs: [
      "https://www.linkedin.com/company/sevenoakprestige/",
      ICO_GOOGLE_REVIEWS_URL,
    ],
  },
};

export const ICO_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ICO_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};
