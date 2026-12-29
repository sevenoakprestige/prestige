import { buildWhatsAppUrl } from "@/components/home/home-data";

export const ACCOUNTING_URL =
  "https://www.sevenoakprestige.com/services/uk-accounting-non-residents";

export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
export const CONTACT_EMAIL = "contact@sevenoakprestige.com";

export type PlanCode = "E" | "M" | "P";
export type CompanyStatus = "active" | "new" | "dormant" | "unsure";
export type FilingHistory = "no" | "yes" | "unsure";
export type BusinessModel = "standard" | "ecom" | "complex";
export type CompanySize = "micro" | "small";
export type VatChoice = "yes" | "no" | "unsure";
export type PayPreference = "annual" | "monthly";

/* ================= PRICING CONSTANTS (must match Cloudflare Worker) ================= */
export const BASE: Record<PlanCode, number> = { E: 699, M: 1699, P: 2199 };
export const SMALL = 300;
export const BK: Record<25 | 50 | 100, number> = { 25: 89, 50: 119, 100: 159 };
export const SA = 200;
export const VATQ = 119;
export const PAYROLL = 39;
export const EMP = 10;
export const PENSION = 16;
export const DIV = 39;
export const VATREG = 100;
export const VATREG_ALONE = 144;
export const FREEAGENT = 20;
export const DORMANT_FROM = 249;
export const CS_PRICE = 100;
export const CATCHUP_HOURLY = 117;

export const PLAN_NAME: Record<PlanCode, string> = {
  E: "Essential Accounting",
  M: "Managed Accounting",
  P: "Managed Plus",
};

export const PLAN_TAGLINE: Record<PlanCode, string> = {
  E: "Annual accounts, CT600, Confirmation Statement",
  M: "Essential + monthly bookkeeping (25 transactions)",
  P: "Managed + 50 transactions + 1 Self Assessment",
};

export const QUOTE_EXTRAS = [
  {
    id: "catch-up",
    label: "Catch-up / overdue filings",
    title: "Catch-up and overdue filings",
    priceLabel: `£${CATCHUP_HOURLY} per hour`,
    description:
      "Outstanding accounts, CT600s, Confirmation Statements or bookkeeping brought up to date. We estimate the hours and confirm with you in writing before starting.",
  },
  {
    id: "xero",
    label: "Xero subscription",
    title: "Keep your own Xero subscription",
    priceLabel: "Charged at Xero's published price",
    description:
      "Already use Xero? We work with it. Multi-currency is only available on Xero's higher-priced plans, so FreeAgent is usually the better-value choice if you trade in more than one currency.",
  },
] as const;

export const QUOTE_LABELS: Record<string, string> = {
  "Catch-up / overdue filings": "On request",
  "Xero subscription": "Xero's price",
};

export interface PlanAnswers {
  status: CompanyStatus;
  history: FilingHistory;
  model: BusinessModel;
  small: boolean;
  band: number;
  b: 0 | 25 | 50 | 100;
  over: boolean;
  vat: boolean;
  vatAsk: VatChoice;
  sa: number;
  payroll: boolean;
  emp: number;
  pension: boolean;
  div: number;
  vatReg: boolean;
  fa: boolean;
}

export interface RouteLine {
  label: string;
  amount: number;
}

export interface RouteCalculation {
  code: PlanCode;
  lines: RouteLine[];
  total: number;
  saPaid: number;
}

export interface PaymentSchedule {
  eligible: boolean;
  monthly: boolean;
  oneOff: number;
  regular: number;
  last: number;
  first: number;
}

export function formatGbp(amount: number): string {
  return (
    "£" +
    amount.toLocaleString("en-GB", {
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    })
  );
}

export function computeRoute(code: PlanCode, a: PlanAnswers): RouteCalculation {
  const lines: RouteLine[] = [];
  const add = (label: string, amount: number) => lines.push({ label, amount });

  add(PLAN_NAME[code], BASE[code]);
  if (a.small) {
    add("Indicative small-company supplement (review required)", SMALL);
  }

  if (code === "E" && a.b > 0) {
    const rate = BK[a.b as 25 | 50 | 100];
    add(`Bookkeeping, up to ${a.b} transactions (£${rate} × 12)`, rate * 12);
  }
  if (code === "M" && a.b > 25) {
    const rate = BK[a.b as 50 | 100] - BK[25];
    add(`Bookkeeping top-up to ${a.b} transactions (£${rate} × 12)`, rate * 12);
  }
  if (code === "P" && a.b > 50) {
    const rate = BK[100] - BK[50];
    add(`Bookkeeping top-up to 100 transactions (£${rate} × 12)`, rate * 12);
  }

  const saPaid = code === "P" ? Math.max(0, a.sa - 1) : a.sa;
  if (code === "P" && a.sa >= 1) {
    add("Director Self Assessment × 1 (included)", 0);
  }
  if (saPaid > 0) {
    add(`Director Self Assessment × ${saPaid} (£${SA} each)`, saPaid * SA);
  }
  if (a.vat) {
    add(`VAT Returns × 4 quarters (£${VATQ} each)`, 4 * VATQ);
  }
  if (a.fa) {
    add(`FreeAgent software (£${FREEAGENT} × 12)`, FREEAGENT * 12);
  }
  if (a.vatReg) {
    add(`VAT registration (£${VATREG_ALONE} on its own)`, VATREG);
  }
  if (a.payroll) {
    add(`Payroll, director (£${PAYROLL} × 12)`, PAYROLL * 12);
  }
  if (a.emp > 0) {
    add(
      `Payroll, ${a.emp} additional employee${a.emp > 1 ? "s" : ""} (£${EMP * a.emp} × 12)`,
      EMP * a.emp * 12
    );
  }
  if (a.pension) {
    add(`Auto-enrolment pension (£${PENSION} × 12)`, PENSION * 12);
  }
  if (a.div > 0) {
    add(
      `Dividend vouchers and minutes × ${a.div} (£${DIV} each)`,
      DIV * a.div
    );
  }

  const total = lines.reduce((sum, l) => sum + l.amount, 0);
  return { code, lines, total, saPaid };
}

export function compareRoutes(a: PlanAnswers) {
  const routes = (["E", "M", "P"] as PlanCode[]).map((code) =>
    computeRoute(code, a)
  );
  const best = routes.reduce(
    (min, curr) => (curr.total < min.total ? curr : min),
    routes[0]
  );
  const byCode: Record<PlanCode, RouteCalculation> = {
    E: routes[0],
    M: routes[1],
    P: routes[2],
  };
  return { routes, best, byCode };
}

export function computeSchedule(
  a: PlanAnswers,
  r: RouteCalculation,
  payPref: PayPreference
): PaymentSchedule {
  const eligible = a.status === "new" && !a.small && !a.over;
  const monthly = eligible && payPref === "monthly";
  const oneOff = r.lines
    .filter(
      (l) =>
        l.label.startsWith("VAT registration") ||
        l.label.startsWith("Dividend vouchers")
    )
    .reduce((sum, l) => sum + l.amount, 0);
  const cents = Math.round((r.total - oneOff) * 100);
  const regularCents = Math.floor(cents / 12);
  const lastCents = cents - 11 * regularCents;
  const regular = regularCents / 100;
  const last = lastCents / 100;
  return {
    eligible,
    monthly,
    oneOff,
    regular,
    last,
    first: monthly ? regular + oneOff : r.total,
  };
}

export function needsTeamReview(
  a: PlanAnswers,
  r: RouteCalculation,
  quotes: string[]
): boolean {
  return (
    a.small ||
    a.over ||
    a.status === "dormant" ||
    a.status === "unsure" ||
    a.history !== "no" ||
    a.model !== "standard" ||
    a.vatAsk !== "no" ||
    r.code === "P" ||
    a.b > 25 ||
    a.fa ||
    a.payroll ||
    a.div > 0 ||
    a.vatReg ||
    quotes.length > 0
  );
}

export function routeWhy(code: PlanCode, a: PlanAnswers): string {
  if (code === "E") {
    return a.b === 0
      ? "You only need annual filings, so Essential covers you at the lowest cost."
      : "Essential with a bookkeeping add-on.";
  }
  if (code === "M") {
    return a.b <= 25
      ? "Monthly bookkeeping is built into Managed, so it costs less than adding bookkeeping to Essential."
      : "Managed with a bookkeeping top-up beats Managed Plus because you don't need its included Self Assessment.";
  }
  return "Managed Plus already includes bookkeeping for 50 transactions and one director Self Assessment, so it is the lowest total for your needs.";
}

export function buildPlanRef(
  a: PlanAnswers,
  r: RouteCalculation,
  quotes: string[]
): string {
  return [
    "SOP-ACC",
    r.code,
    a.small ? "SM" : "",
    a.b ? `BK${a.b}` : "",
    r.saPaid ? `SA${r.saPaid}` : "",
    a.vat ? "VAT4" : "",
    a.payroll ? `PAY${a.emp ? `E${a.emp}` : ""}` : "",
    a.div ? `DIV${a.div}` : "",
    a.vatReg ? "VATREG" : "",
    a.fa ? "FA" : "",
    quotes.length ? `Q${quotes.length}` : "",
  ]
    .filter(Boolean)
    .join("-");
}

export interface DeadlineRow {
  label: string;
  date: Date;
  formatted: string;
  past: boolean;
}

function addMonthsUtc(d: Date, m: number): Date {
  const r = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1));
  const lastDay = new Date(
    Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)
  ).getUTCDate();
  const origLast = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)
  ).getUTCDate();
  const isEnd = d.getUTCDate() === origLast;
  r.setUTCDate(isEnd ? lastDay : Math.min(d.getUTCDate(), lastDay));
  return r;
}

function addDaysUtc(d: Date, n: number): Date {
  return new Date(d.getTime() + n * 86400000);
}

function parseUtcDate(value: string): Date | null {
  if (!value) return null;
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
}

function formatUtcDate(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function computeDeadlines(yeValue: string, incValue: string): {
  rows: DeadlineRow[];
  longFirstPeriod: boolean;
} {
  const ye = parseUtcDate(yeValue);
  if (!ye) return { rows: [], longFirstPeriod: false };
  const inc = parseUtcDate(incValue);
  const today = new Date();

  const first =
    Boolean(inc) &&
    ye.getTime() - inc!.getTime() <= 18 * 31 * 86400000 &&
    ye.getTime() > inc!.getTime();

  let acc = addMonthsUtc(ye, 9);
  if (first && inc) {
    const a21 = addMonthsUtc(inc, 21);
    const a3 = addMonthsUtc(ye, 3);
    acc = a21 > a3 ? a21 : a3;
  }

  const raw: Array<[string, Date]> = [
    [
      `Annual accounts to Companies House${first ? " (first accounts)" : ""}`,
      acc,
    ],
    ["Corporation Tax payment to HMRC", addDaysUtc(addMonthsUtc(ye, 9), 1)],
    ["CT600 Corporation Tax return", addMonthsUtc(ye, 12)],
  ];

  if (inc) {
    let rev = new Date(
      Date.UTC(today.getUTCFullYear(), inc.getUTCMonth(), inc.getUTCDate())
    );
    if (addDaysUtc(rev, 14) < today) {
      rev = new Date(
        Date.UTC(today.getUTCFullYear() + 1, inc.getUTCMonth(), inc.getUTCDate())
      );
    }
    raw.push([
      "Next Confirmation Statement (if review date matches incorporation anniversary)",
      addDaysUtc(rev, 14),
    ]);
  }

  const rows: DeadlineRow[] = raw.map(([label, date]) => ({
    label,
    date,
    formatted: formatUtcDate(date),
    past: date < today,
  }));

  const longFirstPeriod =
    Boolean(first && inc) && ye.getTime() - inc!.getTime() > 366 * 86400000;

  return { rows, longFirstPeriod };
}

/* ================= STATIC PAGE CONTENT ================= */

export const HERO_INCLUSIONS = [
  {
    title: "Annual accounts",
    subtitle: "Filed at Companies House",
    value: "Included",
    optional: false,
  },
  {
    title: "Corporation Tax return (CT600)",
    subtitle: "Filed with HMRC",
    value: "Included",
    optional: false,
  },
  {
    title: "Confirmation Statement",
    subtitle: "£50 Companies House fee included",
    value: "Included",
    optional: false,
  },
  {
    title: "Deadline tracking",
    subtitle: "Every filing date monitored",
    value: "Included",
    optional: false,
  },
  {
    title: "Monthly bookkeeping",
    subtitle: undefined,
    value: "from £89/mo",
    optional: true,
  },
  {
    title: "VAT Returns",
    subtitle: undefined,
    value: "£119/quarter",
    optional: true,
  },
  {
    title: "FreeAgent software, multi-currency",
    subtitle: "Potential saving of £420/yr vs Xero Comprehensive",
    value: "£20/mo",
    optional: true,
    highlight: true,
  },
] as const;

export const TRUST_STRIP = [
  { title: "Same annual price", subtitle: "No instalment surcharge" },
  {
    title: "Qualified UK professionals",
    subtitle: "Partner-delivered technical work",
  },
  { title: "Remote onboarding", subtitle: "Subject to eligibility" },
  { title: "Non-residents first", subtitle: "UK residents welcome" },
  {
    title: "New and existing companies",
    subtitle: "Clear payment options",
  },
] as const;

export interface PackageCard {
  code: PlanCode;
  stage: string;
  fit: string;
  title: string;
  price: string;
  priceSuffix: string;
  monthlyNote: string;
  subtitle: string;
  bestFor: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
  exclude: string;
  note?: string;
}

export const PACKAGES: PackageCard[] = [
  {
    code: "E",
    stage: "Start",
    fit: "For eligible micro-entities",
    title: "Essential Accounting",
    price: "£699",
    priceSuffix: "/year",
    monthlyNote: "£58.25/month × 12 for eligible new companies",
    subtitle: "Annual compliance, without bookkeeping",
    bestFor:
      "new or quiet companies with few transactions, where you keep your own records.",
    features: [
      "Annual statutory accounts",
      "Corporation Tax Return (CT600)",
      "One confirmation statement, standard online filing fee included",
      "Compliance deadline coordination",
    ],
    ctaLabel: "Get Started — Essential",
    featured: false,
    exclude:
      "Bookkeeping can be added from £89/month. VAT Returns £119/quarter. Accounting software: FreeAgent £20/month, or use your own Xero.",
  },
  {
    code: "M",
    stage: "Grow",
    fit: "For active companies",
    title: "Managed Accounting",
    price: "£1,699",
    priceSuffix: "/year",
    monthlyNote:
      "£141.58/month × 11 + £141.62 final payment · eligible new companies only",
    subtitle: "Monthly books + annual compliance",
    bestFor:
      "trading companies with regular sales and costs, up to 25 transactions a month.",
    features: [
      "Everything in Essential",
      "Monthly bookkeeping, up to 25 transactions",
      "Monthly record updates",
      "Receipt and transaction query coordination",
    ],
    ctaLabel: "Get Started — Managed",
    featured: true,
    exclude:
      "Excludes VAT Returns (£119/quarter) and software: FreeAgent £20/month, or your own Xero.",
  },
  {
    code: "P",
    stage: "Scale",
    fit: "For growing businesses",
    title: "Managed Plus",
    price: "£2,199",
    priceSuffix: "/year from",
    monthlyNote:
      "From £183.25/month × 12, subject to scope · eligible new companies only",
    subtitle: "Higher transaction capacity + personal filing",
    bestFor:
      "growing companies with up to 50 transactions a month and a director who files a Self Assessment.",
    features: [
      "Everything in Managed",
      "Monthly bookkeeping, up to 50 transactions total",
      "One director Self Assessment, where applicable",
      "Enhanced client-facing coordination",
    ],
    ctaLabel: "Get Started — Managed Plus",
    featured: false,
    exclude:
      "Excludes VAT Returns (£119/quarter), software (FreeAgent £20/month or your own Xero) and complex cross-border tax work.",
    note: "Indicative scope and starting price; confirmed by our team before payment.",
  },
];

export const COMPARISON_ROWS = [
  {
    feature: "Annual accounts + CT600",
    essential: "Included",
    managed: "Included",
    plus: "Included",
  },
  {
    feature: "Confirmation statement",
    essential: "Included",
    managed: "Included",
    plus: "Included",
  },
  {
    feature: "Monthly bookkeeping",
    essential: "Add-on from £89/month",
    managed: "25 transactions",
    plus: "50 transactions",
  },
  {
    feature: "Director Self Assessment",
    essential: "£200 add-on",
    managed: "£200 add-on",
    plus: "1 included",
  },
  {
    feature: "VAT Returns",
    essential: "£119/quarter",
    managed: "£119/quarter",
    plus: "£119/quarter",
  },
  {
    feature: "Accounting software",
    essential: "FreeAgent £20/mo or own Xero",
    managed: "FreeAgent £20/mo or own Xero",
    plus: "FreeAgent £20/mo or own Xero",
  },
] as const;

export const ONE_OFF_FILINGS = [
  {
    title: "Dormant company accounts",
    price: "From £249",
    subtitle: "Company not trading",
    href: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I only need dormant company accounts.\nCompany name: "
    ),
  },
  {
    title: "Confirmation Statement",
    price: "£100",
    subtitle: "Standalone annual filing",
    href: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I only need a Confirmation Statement.\nCompany name: "
    ),
  },
  {
    title: "Director Self Assessment",
    price: "£200",
    subtitle: "Per director",
    href: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I only need a director Self Assessment return.\nCountry I live in: "
    ),
  },
  {
    title: "VAT registration",
    price: "£144",
    subtitle: "£100 with an accounting plan",
    href: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I only need VAT registration.\nCompany name: "
    ),
  },
  {
    title: "VAT Returns",
    price: "£119",
    subtitle: "Per quarter",
    href: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I only need VAT Returns.\nCompany name: "
    ),
  },
] as const;

export const CREDENTIALS = [
  {
    code: "ACCA",
    title: "Chartered Certified Accountant",
    body: "Association of Chartered Certified Accountants",
    description:
      "Professional expertise in financial reporting, annual accounts and taxation.",
  },
  {
    code: "FCCA",
    title: "Fellow Chartered Certified Accountant",
    body: "Association of Chartered Certified Accountants",
    description:
      "Senior ACCA membership status, reflecting sustained membership and continuing professional development.",
  },
  {
    code: "ACMA",
    title: "Associate Chartered Management Accountant",
    body: "Chartered Institute of Management Accountants (CIMA)",
    description:
      "Expertise in management accounting, financial planning and business performance.",
  },
  {
    code: "CGMA",
    title: "Chartered Global Management Accountant",
    body: "AICPA & CIMA",
    description:
      "Management accounting and strategic financial decision-making in an international business context.",
  },
  {
    code: "ATT",
    title: "Association of Taxation Technicians",
    body: "UK professional taxation body",
    description:
      "Specialist UK tax knowledge, including tax compliance and the practical application of tax rules.",
  },
] as const;

export const TRUST_PILLARS = [
  {
    title: "Clear responsibilities",
    description:
      "Your engagement terms identify who is responsible for the technical work and filings.",
  },
  {
    title: "Credentials confirmed in writing",
    description:
      "Qualifications and professional indemnity cover are confirmed before you commit.",
  },
  {
    title: "Confidential onboarding",
    description:
      "Identity documents and financial records go through our secure onboarding process, never over WhatsApp.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose your plan",
    description:
      "Build your package online and pay securely, or ask our team first. We then complete the identity and AML checks.",
  },
  {
    step: "02",
    title: "Authorise and share",
    description:
      "Accept the HMRC agent authorisation online and send your records securely. If your Companies House identity verification is not done yet, we guide you through it.",
  },
  {
    step: "03",
    title: "Approve. We file.",
    description:
      "We prepare your accounts and returns, you approve them, and we submit them. You receive proof of every submission and exactly what, if anything, to pay and when.",
  },
] as const;

export const SUBMITTED_FOR_YOU = [
  "Annual accounts to Companies House",
  "Corporation Tax return (CT600) to HMRC",
  "VAT Returns, where included",
  "Confirmation Statement",
  "Payroll (RTI) submissions, where included",
  "Director Self Assessment, where included",
  "Replies to HMRC and Companies House letters about your filings",
] as const;

export const WORKED_EXAMPLE_PROFILE = [
  { label: "Director", value: "Lives in Dubai, no UK address" },
  {
    label: "Business",
    value: "Consulting, invoicing clients in USD and EUR",
  },
  { label: "Activity", value: "About 20 bank transactions a month" },
  { label: "Banking", value: "A UK multi-currency account" },
  { label: "Year-end", value: "31 March" },
  {
    label: "VAT",
    value:
      "Not registered: its clients are businesses outside the UK, so the consulting is generally outside the scope of UK VAT. We check VAT status for every client, because the UK threshold may not apply to a company run from abroad.",
  },
] as const;

export const WORKED_EXAMPLE_TIMELINE = [
  {
    when: "Every month",
    detail:
      "Transactions in USD, EUR and GBP are recorded in FreeAgent and reconciled.",
  },
  {
    when: "After 31 March",
    detail:
      "We prepare the annual accounts and Corporation Tax computation and send them for your approval. One click from you.",
  },
  {
    when: "By 31 December",
    detail:
      "We file the accounts at Companies House for you (9 months after year-end).",
  },
  {
    when: "By 1 January",
    detail:
      "We tell you the exact Corporation Tax to pay and how to pay it (9 months and 1 day after year-end).",
  },
  {
    when: "By 31 March",
    detail:
      "We submit the CT600 to HMRC for you (12 months after year-end), and file your Confirmation Statement on its own annual date.",
  },
] as const;

export const BOOKKEEPING_STEPS = [
  {
    number: "1",
    title: "Connect your bank",
    description:
      "Link your accounts to FreeAgent once. Transactions flow in automatically where your bank supports feeds.",
  },
  {
    number: "2",
    title: "Snap your receipts",
    description:
      "Photograph receipts in the FreeAgent mobile app wherever you are, or email them to us.",
  },
  {
    number: "3",
    title: "We do the rest",
    description:
      "Our team categorises, reconciles and asks you only about items we cannot match.",
  },
] as const;

export const SWITCHING_STEPS = [
  {
    step: "01",
    title: "You say yes",
    description:
      "Choose your plan and complete our onboarding checks online.",
  },
  {
    step: "02",
    title: "We contact your current accountant",
    description:
      "We request professional clearance, your records and the latest filings, so nothing is lost.",
  },
  {
    step: "03",
    title: "You accept one HMRC invitation",
    description:
      "We send an agent authorisation request; you accept it online. From then on, the filings in your plan are submitted to HMRC for you.",
  },
  {
    step: "04",
    title: "Your deadlines continue",
    description:
      "We check what is due next and make sure nothing is missed in the changeover.",
  },
] as const;

export const FREEAGENT_FEATURES = [
  {
    title: "Bank accounts in supported currencies",
    description:
      "GBP, EUR, USD and more, with automatic bank feeds where your bank supports them.",
  },
  {
    title: "Invoices and bills in your clients’ currencies",
    description: "Bill in the currency your customer pays in.",
  },
  {
    title: "Exchange rates applied for you",
    description:
      "Foreign transactions are converted using the applicable exchange rate.",
  },
  {
    title: "One set of live records",
    description:
      "Your accountant works in the same books, so there are no spreadsheets to email at year end.",
  },
] as const;

export const SOFTWARE_COMPARISON = [
  {
    name: "Xero Grow",
    note: "£39/month · no multi-currency",
    price: "Not included",
    state: "excluded" as const,
  },
  {
    name: "Xero Comprehensive",
    note: "£55/month",
    price: "£660",
    state: "neutral" as const,
  },
  {
    name: "FreeAgent, bought directly",
    note: "£33/month",
    price: "£396",
    state: "neutral" as const,
  },
  {
    name: "FreeAgent through Seven Oak",
    note: "£20/month",
    price: "£240",
    state: "winner" as const,
  },
] as const;

export const QUICK_ANSWERS = [
  {
    question: "Can a non-resident hire a UK accountant?",
    answer:
      "Yes. You can own and run a UK limited company from any country and have its accounts and tax returns prepared remotely. Seven Oak Prestige handles onboarding and is your single point of contact; our qualified UK accounting partner prepares and files the returns.",
  },
  {
    question: "How much does UK company accounting cost?",
    answer:
      "From £699 a year for a micro-entity, covering annual accounts, the CT600 and the Confirmation Statement. Monthly bookkeeping is included in Managed (£1,699) or added from £89 a month. VAT Returns are £119 a quarter. All prices are fixed, with no VAT added.",
  },
  {
    question: "Which accounting software should I use?",
    answer:
      "FreeAgent, if you trade in more than one currency. It connects bank accounts in foreign currencies, with automatic bank feeds and multi-currency invoices and bills, for £20 a month through Seven Oak. Xero also handles multi-currency, but only on its higher-priced plans. Already on Xero? We work with it too.",
  },
  {
    question: "Do I need to travel to the UK?",
    answer:
      "No. Identity checks, record sharing and approvals are handled online, wherever you live. You keep full visibility of every deadline, and we tell you exactly what we need and when.",
  },
] as const;

export const DEADLINES_AT_GLANCE = [
  {
    num: "1",
    title: "Confirmation Statement",
    description:
      "At least once every 12 months, filed within 14 days of your review date.",
  },
  {
    num: "2",
    title: "Corporation Tax payment",
    description:
      "Normally due 9 months and 1 day after the end of your accounting period.",
  },
  {
    num: "3",
    title: "Annual accounts",
    description:
      "First accounts 21 months after incorporation, then 9 months after each financial year end.",
  },
  {
    num: "4",
    title: "CT600 Company Tax Return",
    description: "Due 12 months after the end of your accounting period.",
  },
] as const;

export const WHO_WE_HELP = [
  {
    num: "01",
    title: "Newly incorporated UK Ltd",
    description:
      "Understand your first accounting period, record-keeping requirements and upcoming Companies House and HMRC deadlines.",
    cta: "Discuss first-year accounting",
    href: "#start",
    external: false,
  },
  {
    num: "02",
    title: "Active company, overseas director",
    description:
      "Coordinate year-end accounts, CT600 and, where included in your package, ongoing bookkeeping from abroad.",
    cta: "Explore annual packages",
    href: "#packages",
    external: false,
  },
  {
    num: "03",
    title: "Dormant, overdue or complex",
    description:
      "Dormant company accounts from £249. Filings overdue? We confirm what can be done and the turnaround before you commit. Cross-border cases get an individual review.",
    cta: "Message us about your filings",
    href: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, my UK company has an overdue filing.\nCompany name: \nWhat is overdue: \nCan you tell me what can be done and how quickly?"
    ),
    external: true,
  },
] as const;

export const ACCOUNTING_REVIEWS = [
  {
    name: "Raphael",
    initials: "RA",
    role: "Founder based outside the UK",
    quote:
      "I am based in another country and needed my startup incorporated in London, and the entire experience was nothing short of seamless.",
  },
  {
    name: "Pooja P.",
    initials: "PP",
    role: "First-time founder",
    quote:
      "Very professional, available in both the IST and BST working hours. They are just a text away when needed urgently.",
  },
  {
    name: "Safaat S.",
    initials: "SS",
    role: "Entrepreneur from Bangladesh",
    quote:
      "Setting up a UK company from abroad can feel a bit overwhelming, but their team made everything simple and easy to understand.",
  },
  {
    name: "Hussein E.",
    initials: "HE",
    role: "UK company registration",
    quote:
      "The team was responsive, professional, and helpful throughout the process. I’m very satisfied with the experience.",
  },
  {
    name: "Elero Store",
    initials: "ES",
    role: "Iraqi resident",
    quote:
      "They guided me through the KYC, compliance and UK company formation process step by step… my UK company was successfully incorporated.",
  },
  {
    name: "Korhan K.",
    initials: "KK",
    role: "UK company incorporation",
    quote:
      "Among the many options available for company incorporation services, we are extremely pleased to have worked with Seven Oak Prestige.",
  },
] as const;

export const ACCOUNTING_FAQS = [
  {
    question: "Do I need to file anything with HMRC or Companies House myself?",
    answer:
      "Usually not. We send you an HMRC agent authorisation request; once you accept it online, we prepare and submit your filings on your company’s behalf: annual accounts, CT600, VAT Returns, Confirmation Statement and, where included, payroll and Self Assessment. You approve your accounts before we file and receive confirmation of every submission. Two things stay with you: paying the tax itself (we tell you exactly how much and how to pay) and your own Companies House identity verification as a director, which we guide you through.",
  },
  {
    question: "Can I hire a UK accountant if I live outside the UK?",
    answer:
      "Yes. If you own or direct a UK limited company from abroad, you can arrange its UK accounts and tax compliance remotely. Seven Oak coordinates onboarding, document collection and communication with our UK accounting partner. We review the company’s activity, filing history and identity-verification requirements before accepting an engagement.",
  },
  {
    question: "What if my UK company is dormant?",
    answer:
      "If your UK Ltd is genuinely dormant, it may need a different service from an active trading company. Dormant companies usually still file Companies House accounts and a confirmation statement; HMRC requirements depend on the company’s tax status and notices issued. Dormant accounts support is listed separately at £249, subject to eligibility and scope.",
  },
  {
    question:
      "What happens if my Companies House accounts or CT600 are already overdue?",
    answer:
      "We can assess outstanding Companies House accounts, confirmation statements and HMRC returns for an existing UK Ltd, including one managed from overseas. Send your company number and the periods involved so we can identify what is missing and provide a separate catch-up quotation. Late-filing penalties, interest and complex reconstruction are not included in standard annual packages.",
  },
  {
    question: "Why do you recommend FreeAgent instead of Xero?",
    answer:
      "FreeAgent includes multi-currency on every plan: bank accounts, invoices and bills in foreign currencies, with exchange rates applied automatically. Xero only includes multi-currency on its Comprehensive plan, at £55 a month excluding VAT. Through Seven Oak, FreeAgent costs £20 a month, so a company that needs multi-currency saves about £420 a year compared with Xero Comprehensive. If you already use Xero, we work with it at Xero’s published price.",
  },
  {
    question: "What is included in Managed Plus?",
    answer:
      "Managed Plus includes the Managed services, bookkeeping for up to 50 transactions per month and one director Self Assessment return where applicable, as shown in the approved package. It does not automatically cover additional directors, foreign personal tax returns or specialist cross-border tax advice. We confirm eligibility and scope before engagement.",
  },
  {
    question: "What counts as one bookkeeping transaction?",
    answer:
      "For bookkeeping, a transaction is typically a recordable item such as a customer receipt, supplier payment, expense or bank fee. Ecommerce payouts can contain multiple underlying sales, refunds and fees, so a single bank deposit is not necessarily one bookkeeping transaction. We confirm the counting method and source records for your platform before agreeing the package.",
  },
  {
    question: "What is included in the Essential Accounting package?",
    answer:
      "Essential Accounting is designed for an eligible micro-entity and covers annual statutory accounts, the CT600 Corporation Tax Return and one annual confirmation statement, including its standard Companies House online filing fee, within the agreed scope. Bookkeeping can be added from £89 a month, VAT Returns at £119 a quarter and a director Self Assessment at £200. Accounting software is separate: FreeAgent is available through us at £20 a month, or you can keep your own Xero subscription.",
  },
  {
    question: "What is included in Managed Accounting?",
    answer:
      "Managed Accounting includes the Essential services and bookkeeping for up to 25 transactions per month, as stated in the approved package. It suits companies that need records maintained throughout the year rather than only at year-end. Transaction counting, document handover and any work outside the allowance are agreed before onboarding.",
  },
  {
    question: "Are VAT returns included in any of your packages?",
    answer:
      "VAT registration and quarterly VAT Returns are separate from the annual accounting packages. Our VAT Return service is £119 per quarter and can be added to any package, subject to scope; VAT registration is £100 when added to an accounting plan (£144 on its own). Whether you need VAT registration depends on your supplies, turnover, goods location and applicable UK VAT rules—not simply on having a UK Ltd.",
  },
  {
    question:
      "Do your annual package prices include the Companies House confirmation statement fee?",
    answer:
      "Yes. The annual packages include one standard confirmation statement filing and its standard Companies House online fee within the agreed service scope. The confirmation statement is separate from annual accounts and confirms key company information; changes to company records or exceptional filing work may require separate assistance.",
  },
  {
    question: "What if I exceed the bookkeeping transaction limit?",
    answer:
      "If you expect to exceed your package’s monthly allowance, tell us before onboarding. We will review bank entries, invoices, payment processors and marketplace reports to estimate the real workload. Any additional bookkeeping or change of package will be explained and agreed before extra charges arise.",
  },
  {
    question:
      "Do I need a UK-resident director or to travel to the UK to use your service?",
    answer:
      "You do not generally need to appoint a UK-resident director or visit the UK simply to arrange accounting for an existing UK Ltd. You can provide records and complete onboarding remotely, subject to identity checks and the nature of the business. This does not determine whether the company has separate UK or overseas tax-residence obligations.",
  },
  {
    question: "Can you take over from my current UK accountant?",
    answer:
      "Yes, we can usually consider taking over the accounting for an existing UK Ltd, even if another provider incorporated it. We will ask for previous accounts, CT600 filings, bookkeeping records, company authorisations and, where appropriate, professional handover information. Any overdue or incomplete periods are assessed separately so the ongoing package starts on a clear basis.",
  },
  {
    question: "What documents do I need to get started?",
    answer:
      "For an existing UK Ltd, we typically start with the company number, details of directors and beneficial owners, the latest accounts and tax filings, bank statements and relevant sales or expense records. Ecommerce businesses may also need payment processor and marketplace exports. We provide a tailored, secure document checklist after the initial review rather than requesting every document from every client.",
  },
] as const;

export const EXPERT_GUIDES = [
  {
    title: "How Much Does a UK Limited Company Accountant Cost?",
    description: "Fees, annual accounts, CT600 and bookkeeping.",
    cta: "Read the cost guide",
    href: "/blog/uk-ltd-accounting-cost",
  },
  {
    title: "Do I Need an Accountant If I Live Abroad?",
    description: "Your UK obligations and when professional support helps.",
    cta: "Read the non-resident guide",
    href: "/blog/do-i-need-accountant-uk-company-non-resident",
  },
] as const;

export const OFFICIAL_GUIDANCE = [
  {
    title: "UK company annual accounts",
    href: "https://www.gov.uk/annual-accounts",
  },
  {
    title: "Corporation Tax returns",
    href: "https://www.gov.uk/company-tax-returns",
  },
  {
    title: "Running a UK limited company",
    href: "https://www.gov.uk/running-a-limited-company",
  },
] as const;

export const JSON_LD_SERVICE = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "UK Limited Company Accounting for Non-Residents",
  serviceType: "UK limited company accounting and tax compliance coordination",
  url: ACCOUNTING_URL,
  provider: {
    "@type": "Organization",
    name: "Seven Oak Prestige Ltd",
    url: "https://www.sevenoakprestige.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
  },
  areaServed: { "@type": "Place", name: "Worldwide" },
  audience: {
    "@type": "Audience",
    audienceType: "Non-resident UK limited company owners and directors",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Essential Accounting",
      price: "699",
      priceCurrency: "GBP",
      url: `${ACCOUNTING_URL}#packages`,
      description: "Annual compliance package; eligibility and scope apply",
    },
    {
      "@type": "Offer",
      name: "Managed Accounting",
      price: "1699",
      priceCurrency: "GBP",
      url: `${ACCOUNTING_URL}#packages`,
      description: "Annual accounting and monthly bookkeeping package; scope applies",
    },
    {
      "@type": "Offer",
      name: "Managed Plus",
      price: "2199",
      priceCurrency: "GBP",
      url: `${ACCOUNTING_URL}#packages`,
      description: "Starting price; final fee depends on scope",
    },
    {
      "@type": "Offer",
      name: "Bookkeeping add-on, up to 25 transactions a month",
      price: "89",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "89",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "Bookkeeping add-on, up to 50 transactions a month",
      price: "119",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "119",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "Bookkeeping add-on, up to 100 transactions a month",
      price: "159",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "159",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "VAT Return",
      price: "119",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "119",
        priceCurrency: "GBP",
        unitText: "quarter",
      },
    },
    {
      "@type": "Offer",
      name: "Director Self Assessment",
      price: "200",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "VAT registration with an accounting plan",
      price: "100",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "Payroll, director",
      price: "39",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "39",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "FreeAgent accounting software",
      price: "20",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "20",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
  ],
  description:
    "Fixed-price UK limited company accounting for non-resident directors and foreign-owned UK companies: annual accounts, CT600 Corporation Tax return, Confirmation Statement, bookkeeping, VAT Returns, director Self Assessment and payroll, delivered remotely by a qualified UK accounting partner.",
};

export const JSON_LD_BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.sevenoakprestige.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Accounting for Non-Residents",
      item: ACCOUNTING_URL,
    },
  ],
};

export const JSON_LD_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ACCOUNTING_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};
