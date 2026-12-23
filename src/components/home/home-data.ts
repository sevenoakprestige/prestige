export type EntitySuffix = "LTD" | "LIMITED" | "LLP";
export type PlanId = "Starter" | "Prestige" | "Elite";

export type NameCheckState =
  | { status: "not_checked" }
  | { status: "checking"; query: string }
  | { status: "clear"; query: string; similar: string[] }
  | { status: "taken"; query: string; matchName?: string }
  | { status: "warn"; message: string }
  | { status: "unavailable"; query: string };

export const WHATSAPP_NUMBER = "447447488755";
export const CHECKOUT_WORKER_ENDPOINT =
  "https://seven-oak-checkout.sevenoakprestige.workers.dev";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function cleanCompanyBaseName(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+(ltd\.?|limited|llp)$/i, "")
    .slice(0, 45);
}

export function formatGBP(amount: number): string {
  return `£${amount.toLocaleString("en-GB")}`;
}

export const FATF_REGEX =
  /north korea|dprk|korea,? democratic|\biran\b|myanmar|burma|angola|bolivia|bosnia|cameroon|haiti|\biraq\b|kenya|kuwait|\blao|lebanon|nepal|papua|south sudan|syria|venezuela|viet ?nam|virgin islands|\bbvi\b|yemen/i;

export const FATF_LIST = {
  updated: "30 October 2026",
  blackList: "North Korea (DPRK), Iran, Myanmar",
  greyList:
    "Angola, Bolivia, Bosnia and Herzegovina, Cameroon, Haiti, Iraq, Kenya, Kuwait, Lao PDR, Lebanon, Nepal, Papua New Guinea, South Sudan, Syria, Venezuela, Vietnam, Virgin Islands (UK), Yemen",
  note: "The FATF reviews these lists in February, June and October; we apply the version in force when you order. Every applicant is also screened against the UK sanctions list during KYC.",
} as const;

export interface FormationPackage {
  id: PlanId;
  stepNumber: string;
  tier: 0 | 1 | 2;
  name: PlanId;
  subtitle: string;
  price: number;
  featured?: boolean;
  badge?: string;
  summary: string;
  shortFunnelSummary: string;
  configuratorSummary: string;
  features: string[];
  providerNote?: string;
}

export const FORMATION_PACKAGES: Record<PlanId, FormationPackage> = {
  Starter: {
    id: "Starter",
    stepNumber: "01",
    tier: 0,
    name: "Starter",
    subtitle: "Essential incorporation",
    price: 199,
    summary:
      "For founders who already have their own suitable UK statutory address.",
    shortFunnelSummary:
      "Incorporation, digital documents, reminders and adviser review. For founders with suitable UK address arrangements.",
    configuratorSummary:
      "For founders with their own eligible UK statutory address arrangements.",
    features: [
      "UK limited company incorporation",
      "£100 Companies House filing fee",
      "Digital incorporation documents",
      "Filing and deadline reminders",
      "Adviser review before submission",
      "Money-back formation guarantee",
    ],
  },
  Prestige: {
    id: "Prestige",
    stepNumber: "02",
    tier: 1,
    name: "Prestige",
    subtitle: "Formation + London addresses",
    price: 299,
    featured: true,
    badge: "Popular for overseas founders",
    summary:
      "A practical setup for founders who need UK statutory address services.",
    shortFunnelSummary:
      "Starter plus UK registered office and director service address for 12 months.",
    configuratorSummary:
      "Includes a London registered office and director service address for 12 months.",
    features: [
      "Everything in Starter",
      "Registered office — 12 months",
      "Director service address — 12 months",
      "London EC1V service location",
      "Renewal fees stated in advance",
      "Money-back formation guarantee",
    ],
  },
  Elite: {
    id: "Elite",
    stepNumber: "03",
    tier: 2,
    name: "Elite",
    subtitle: "Formation + broader support",
    price: 399,
    summary:
      "For international founders who want additional business address and application preparation.",
    shortFunnelSummary:
      "Prestige plus virtual business address, identity-verification assistance for one director and banking-readiness preparation.",
    configuratorSummary:
      "Our most comprehensive package: London address services, virtual business address, identity-verification assistance and banking application preparation.",
    features: [
      "Everything in Prestige",
      "Virtual business address — 12 months",
      "Identity verification for one director, via our authorised partner",
      "Banking and EMI readiness: application preparation",
      "Money-back formation guarantee",
    ],
    providerNote:
      "Prepared for providers such as Wise, Airwallex, Payoneer and WorldFirst.",
  },
};

export const PLAN_ORDER: PlanId[] = ["Starter", "Prestige", "Elite"];

export const ADDON_PRICES = {
  accounting: 699,
  banking: 300,
  idv: 74,
} as const;

export interface OakRingService {
  title: string;
  detail: string;
  tier: 0 | 1 | 2;
}

export const OAK_RING_SERVICES: OakRingService[] = [
  { title: "Company name review", detail: "Before filing", tier: 0 },
  {
    title: "UK company formation and Companies House filing",
    detail: "£100 digital filing fee included",
    tier: 0,
  },
  {
    title: "Digital company documents",
    detail: "Following incorporation",
    tier: 0,
  },
  {
    title: "Key compliance reminders",
    detail: "Throughout the year",
    tier: 0,
  },
  {
    title: "London Registered Office",
    detail: "First 12 months",
    tier: 1,
  },
  {
    title: "Director Service Address",
    detail: "First 12 months",
    tier: 1,
  },
  {
    title: "Virtual Business Address",
    detail: "First 12 months",
    tier: 2,
  },
  {
    title: "Identity-verification assistance",
    detail: "One director included",
    tier: 2,
  },
  {
    title: "Banking and EMI readiness",
    detail: "Application preparation; providers decide independently",
    tier: 2,
  },
];

export const KEY_FACTS = [
  {
    value: "24–48h",
    label: "Typical incorporation after KYC",
  },
  {
    value: "£100",
    label: "Companies House fee included",
  },
  {
    value: "Global",
    label: "Subject to eligibility and KYC",
  },
  {
    value: "100%",
    label: "Money-back formation guarantee",
  },
  {
    value: "5.0 / 5",
    label: "Verified reviews on Google",
    href: "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26",
  },
] as const;

export interface ClientReview {
  quote: string;
  author: string;
  context: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    quote:
      "I am based in another country and needed my startup incorporated in London, and the entire experience was nothing short of seamless. The speed of execution was truly amazing.",
    author: "Raphael",
    context: "Founder based outside the UK",
  },
  {
    quote:
      "The team was responsive, professional, and helpful throughout the process. I’m very satisfied with the experience.",
    author: "Hussein E.",
    context: "UK company registration",
  },
  {
    quote:
      "Setting up a UK company from abroad can feel a bit overwhelming, but their team made everything simple and easy to understand.",
    author: "Safaat S.",
    context: "Entrepreneur from Bangladesh",
  },
  {
    quote:
      "They guided me through the KYC, compliance and UK company formation process step by step… my UK company was successfully incorporated.",
    author: "Elero Store",
    context: "Iraqi resident",
  },
  {
    quote:
      "Very professional, available in both the IST and BST working hours. They are just a text away when needed urgently.",
    author: "Pooja P.",
    context: "First-time founder",
  },
  {
    quote:
      "Among the many options available for company incorporation services, we are extremely pleased to have worked with Seven Oak Prestige.",
    author: "Korhan K.",
    context: "UK company incorporation",
  },
];

export const EMI_PROVIDERS = [
  { name: "Wise", logo: "/assets/wise-ref.webp", width: 92, height: 26 },
  { name: "Revolut", logo: "/assets/revolut-ref.webp", width: 96, height: 26 },
  { name: "Airwallex", logo: "/assets/airwallex-ref.webp", width: 112, height: 26 },
  { name: "Payoneer", logo: "/assets/payoneer-ref.webp", width: 104, height: 26 },
  { name: "WorldFirst", logo: "/assets/worldfirst-ref.webp", width: 112, height: 26 },
] as const;

export const HIGH_STREET_BANKS = [
  { name: "Lloyds Bank", logo: "/assets/lloyds.webp", width: 118, height: 28 },
  { name: "NatWest", logo: "/assets/natwest.webp", width: 108, height: 24 },
] as const;

export const BUSINESS_ACTIVITIES = [
  "Software / SaaS / IT",
  "Consulting / professional services",
  "E-commerce / online retail",
  "Import / export / wholesale",
  "Holding / investment company",
  "Other business activity",
] as const;

export const PREREQUISITE_ITEMS = [
  {
    step: "01",
    title: "A company name",
    description:
      "It must meet Companies House naming rules and end in Ltd or Limited, or LLP for a limited liability partnership.",
    actionLabel: "Try your name above",
    actionHref: "#oak-configurator",
  },
  {
    step: "02",
    title: "Identity and address documents",
    description:
      "A valid passport for each director and shareholder, plus recent proof of residential address. Some applicants may be asked for additional documents during KYC.",
  },
  {
    step: "03",
    title: "A UK registered office",
    description:
      "Your registered office must be in the UK jurisdiction where your company is registered. Prestige and Elite include a London address for 12 months, or use your own with Starter.",
  },
  {
    step: "04",
    title: "Director and shareholder details",
    description:
      "Names, dates of birth, nationality, service address and shareholdings. Forming an LLP? You need at least two designated members instead. We guide you through it during secure onboarding.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Choose a package",
    description:
      "Select your service level and provide the proposed company name and activity.",
  },
  {
    number: "02",
    title: "Complete secure onboarding",
    description:
      "Provide director, shareholder and PSC details, plus identity and address evidence as required.",
  },
  {
    number: "03",
    title: "We review and submit",
    description:
      "Our team checks the application before submitting it to Companies House, subject to completed checks.",
  },
  {
    number: "04",
    title: "Receive your company documents",
    description:
      "Following approval, receive digital documentation and guidance on next steps.",
  },
] as const;

export const COMPARISON_ROWS = [
  {
    aspect: "Price",
    diy: "£100 fee only",
    sevenOak: "From £199, £100 fee included",
  },
  {
    aspect: "UK registered office",
    diy: "Your own UK address required",
    sevenOak: "London address for 12 months (Prestige, Elite)",
  },
  {
    aspect: "Director ID verification",
    diy: "Each director alone, on GOV.UK",
    sevenOak: "Coordinated through our authorised partner",
  },
  {
    aspect: "Review before filing",
    diy: "None: errors cause rejection or delay",
    sevenOak: "An adviser checks every application",
  },
  {
    aspect: "Founders abroad",
    diy: "Generic service, no specialist help",
    sevenOak: "Our specialism: every country considered, subject to KYC",
  },
  {
    aspect: "After incorporation",
    diy: "You track every deadline",
    sevenOak: "Deadline reminders; accounting from £699 a year",
  },
  {
    aspect: "If it goes wrong",
    diy: "No guarantee",
    sevenOak: "Money-back formation guarantee",
  },
] as const;

export const COUNTRY_GUIDES = [
  {
    label: "India",
    href: "/blog/how-to-start-a-uk-company-from-india-the-complete-guide-for-indian-entrepreneurs-2026",
  },
  {
    label: "Pakistan",
    href: "/blog/how-to-start-a-uk-company-from-pakistan",
  },
  {
    label: "Iraq",
    href: "/countries/iraq/uk-company-formation",
  },
  {
    label: "France (en français)",
    href: "/blog/creer-societe-uk-depuis-france",
  },
  {
    label: "UAE: business banking",
    href: "/blog/uk-business-bank-account-uae-residents-2026",
  },
  {
    label: "All non-resident founders",
    href: "/services/uk-company-formation-for-non-residents",
  },
] as const;

export const ACCOUNTING_TIERS = [
  {
    tag: "For eligible micro-entities",
    name: "Essential Accounting",
    price: "£699",
    unit: "/year",
    featured: false,
    features: [
      "Annual statutory accounts",
      "Corporation Tax return (CT600)",
      "Confirmation Statement, filing fee included",
      "Deadline coordination",
    ],
    note: "Bookkeeping can be added from £89/month.",
  },
  {
    tag: "For active companies",
    name: "Managed Accounting",
    price: "£1,699",
    unit: "/year",
    featured: true,
    features: [
      "Everything in Essential",
      "Monthly bookkeeping, up to 25 transactions",
      "Monthly record updates",
      "Receipt and transaction query coordination",
    ],
    note: "VAT Returns £119/quarter if registered.",
  },
  {
    tag: "For growing businesses",
    name: "Managed Plus",
    prefix: "from ",
    price: "£2,199",
    unit: "/year",
    featured: false,
    features: [
      "Everything in Managed",
      "Bookkeeping, up to 50 transactions a month",
      "One director Self Assessment, where applicable",
      "Enhanced coordination",
    ],
    note: "Complex cross-border tax work quoted separately.",
  },
] as const;

export const TWO_YEAR_TIMELINE = [
  {
    step: "01",
    when: "Day 1",
    title: "Your company exists",
    description:
      "Your certificate of incorporation and company documents are emailed to you.",
  },
  {
    step: "02",
    when: "Weeks 1–4",
    title: "Banking and tax reference",
    description:
      "Apply for your business account (Elite includes application preparation). HMRC posts your Corporation Tax reference to your registered office, which we scan and email to Prestige and Elite clients.",
  },
  {
    step: "03",
    when: "Month 12",
    title: "Confirmation Statement",
    description:
      "Due within 14 days of your review date, with a £50 Companies House fee.",
  },
  {
    step: "04",
    when: "Month 21",
    title: "First annual accounts",
    description:
      "Your first accounts are due at Companies House 21 months after incorporation.",
  },
  {
    step: "05",
    when: "Each year",
    title: "Corporation Tax",
    description:
      "Pay within 9 months and 1 day of your accounting period end, and file your CT600 within 12 months.",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "How much does it cost to form a UK limited company?",
    answer:
      "Seven Oak formation packages cost £199 (Starter), £299 (Prestige) and £399 (Elite). Each price includes the £100 Companies House digital incorporation fee. Address renewals after year one are published: registered office £59/year, director service address £35/year, virtual business address £150/year.",
  },
  {
    question: "Can a non-UK resident register a UK limited company?",
    answer:
      "Yes. UK residence is not generally required to own or direct a UK private limited company. Applicants must meet identity, address and eligibility requirements.",
  },
  {
    question: "Can a UK resident use your formation packages?",
    answer:
      "Yes. We support UK-based founders as well as international entrepreneurs. Starter is designed for those who already have an eligible UK statutory address.",
  },
  {
    question: "Do you also form LLPs and companies limited by guarantee?",
    answer:
      "Yes. Choose LLP in the name search. A limited liability partnership is formed on the same packages and prices as a limited company, with the £100 Companies House LLP registration fee included. An LLP needs at least two designated members instead of directors and shareholders, and each member must verify their identity with Companies House. LLPs and companies limited by guarantee are only available when no member is a national or resident of a FATF black- or grey-list country; a limited company (Ltd) is open to founders from every country.",
  },
  {
    question: "Is the Companies House incorporation fee included?",
    answer:
      "Yes. The standard £100 digital incorporation fee is included in our Starter, Prestige and Elite formation prices.",
  },
  {
    question: "Do I need a UK address to form a company?",
    answer:
      "Yes. Every UK company needs a registered office address in the UK. Directors also need a service address, which can be a business address and not the home address. Prestige and Elite include both for the first 12 months. PO Boxes are not accepted as a registered office.",
  },
  {
    question: "Which package includes a London address?",
    answer:
      "Prestige and Elite include registered office and director service address services for the first 12 months. Elite also includes a virtual business address for the first 12 months, subject to the service terms.",
  },
  {
    question: "Do directors need to verify their identity with Companies House?",
    answer:
      "Yes. Companies House identity verification applies to directors and people with significant control. We coordinate it for you through our authorised identity-verification partner, an ACSP registered with Companies House, and Elite includes it for one director. Directors who prefer can verify independently through GOV.UK. Seven Oak Prestige is not itself an ACSP; verification is carried out by our authorised partner.",
  },
  {
    question: "How does Elite support a UK business banking application?",
    answer:
      "Elite helps you prepare your business profile, supporting documents and application information for suitable banking or payment providers. Each provider assesses applications independently under its own eligibility and compliance criteria.",
  },
  {
    question: "What happens after the first year?",
    answer:
      "Companies must meet ongoing filing and tax obligations, including accounts, a Corporation Tax return and a Confirmation Statement. Address services renew at the published rates. Accounting support is a separate service, from £699 a year.",
  },
  {
    question: "Do you offer a money-back guarantee?",
    answer:
      "Yes. If we cannot accept your application following our identity and compliance checks, we refund your payment in full. If you cancel before we submit your application to Companies House, we also refund your payment in full. Once your application has been submitted to Companies House, statutory filing fees are non-refundable. Decisions by banks and payment providers are made independently and are not covered. Your statutory consumer rights remain unaffected.",
  },
] as const;
