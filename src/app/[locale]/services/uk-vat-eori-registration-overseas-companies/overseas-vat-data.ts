export const OVERSEAS_VAT_PAGE_URL =
  "https://www.sevenoakprestige.com/services/uk-vat-eori-registration-overseas-companies";
export const GOOGLE_REVIEWS_URL =
  "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

export const HERO_BENEFITS = [
  "No UK company or director needed",
  "VAT and EORI planned together",
  "HMRC follow-up questions handled",
  "Postponed VAT accounting explained",
  "Fixed fees shown up front",
  "Support in English and French",
] as const;

export const WHO_FOR = [
  {
    title: "Amazon and marketplace sellers",
    description:
      "You store stock in UK fulfilment centres (like Amazon FBA) and sell to UK buyers.",
  },
  {
    title: "Shopify and direct stores",
    description:
      "You sell directly to UK customers from UK stock or on delivered-duties-paid terms.",
  },
  {
    title: "Importers and wholesalers",
    description:
      "You import goods into Great Britain and supply UK trade buyers.",
  },
  {
    title: "Manufacturers and brands",
    description:
      "You fulfil UK distributors or retailers from inventory held in the UK.",
  },
] as const;

export const RULES_ONE_MINUTE = [
  {
    title: "No VAT threshold",
    description:
      "The £90,000 threshold only covers UK-based businesses. Overseas sellers normally register within 30 days of their first taxable UK sale.",
  },
  {
    title: "No UK company needed",
    description:
      "HMRC registers you at your main business address abroad — a UK virtual office does not make you UK-established.",
  },
  {
    title: "VAT and EORI do different jobs",
    description:
      "Your VAT number charges and reclaims UK VAT. Your GB EORI identifies you to UK customs at the border.",
  },
  {
    title: "Protect cash flow with PVA",
    description:
      "Postponed VAT accounting lets you record import VAT on your VAT return instead of paying it upfront at the port.",
  },
  {
    title: "Use a UK customs agent",
    description:
      "Overseas businesses generally need a UK customs representative to submit import declarations.",
  },
  {
    title: "Marketplaces vs direct sales",
    description:
      "Amazon generally handles VAT on consumer sales of UK-held stock. Direct Shopify sales normally require your own VAT return.",
  },
] as const;

export const VAT_VS_EORI = [
  {
    feature: "What it is for",
    vat: "Charging and reclaiming UK VAT",
    eori: "Moving goods through UK customs",
  },
  {
    feature: "Format",
    vat: "GB 123 4567 89",
    eori: "GB 123456789000",
  },
  {
    feature: "Issued by",
    vat: "HMRC",
    eori: "HMRC",
  },
  {
    feature: "Typical timing",
    vat: "Several weeks",
    eori: "Immediate to 5 working days",
  },
  {
    feature: "Needed to sell from UK stock",
    vat: "Yes",
    eori: "Not on its own",
  },
  {
    feature: "Needed to import goods",
    vat: "For import VAT",
    eori: "Yes",
  },
  {
    feature: "Reclaim import VAT",
    vat: "Yes, under normal rules",
    eori: "No",
  },
] as const;

export const TYPICAL_CASES = [
  {
    title: "European brand on Shopify & Amazon",
    setup:
      "Ships stock in bulk to a UK fulfilment warehouse and sells on both Shopify and Amazon UK.",
    need: "UK VAT from the first Shopify sale, a GB EORI, a customs representative and postponed VAT accounting.",
  },
  {
    title: "French fashion brand",
    setup:
      "Stores clothing in a UK warehouse and sells directly to UK shoppers via its own website.",
    need: "UK VAT from the first UK sale, a GB EORI and a customs agent using postponed VAT accounting.",
  },
  {
    title: "Chinese Amazon FBA seller",
    setup:
      "Imports accessories into UK Amazon fulfilment centres for UK consumer sales.",
    need: "A customs agent, a GB EORI and usually UK VAT registration to account for import VAT.",
  },
  {
    title: "Indian machinery supplier",
    setup: "Supplies industrial equipment to UK distributors.",
    need: "Depends on delivery terms: if delivering duties paid (DDP), you need VAT, EORI and a customs agent.",
  },
] as const;

export const PRICING_PACKAGES = [
  {
    id: "vat",
    title: "UK VAT registration",
    price: "£499",
    badge: null as string | null,
    summary: "One-off fixed fee",
    features: [
      "Overseas company eligibility check",
      "Correct registration date calculated",
      "Application prepared and submitted",
      "HMRC follow-up questions handled",
      "VAT number and certificate delivered",
      "Clear first VAT return guidance",
    ],
    cta: "Start VAT registration",
  },
  {
    id: "bundle",
    title: "UK VAT & EORI package",
    price: "£599",
    badge: "Recommended · Save £49",
    summary: "For companies importing and selling in the UK",
    features: [
      "Everything in UK VAT registration",
      "GB EORI registration included",
      "Both applications coordinated together",
      "Postponed VAT accounting instructions",
      "One dedicated team for both numbers",
    ],
    cta: "Start VAT & EORI",
  },
  {
    id: "eori",
    title: "GB EORI registration",
    price: "£149",
    badge: null as string | null,
    summary: "One-off fixed fee",
    features: [
      "Eligibility check for a GB EORI",
      "Application prepared and submitted",
      "HMRC follow-up questions handled",
      "EORI number confirmed to you",
    ],
    cta: "Start EORI registration",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose and pay online",
    description:
      "Pick VAT, EORI or the £599 bundle. Receive secure portal access and a short questionnaire.",
  },
  {
    step: "02",
    title: "Upload your documents",
    description:
      "Company extract, director ID and address, plus details of what you sell and where stock is held.",
  },
  {
    step: "03",
    title: "We check and apply",
    description:
      "We confirm your effective registration date, prepare the paperwork and submit to HMRC.",
  },
  {
    step: "04",
    title: "Numbers issued",
    description:
      "We answer HMRC’s questions and send your EORI, VAT number, certificate and next steps.",
  },
] as const;

export const HMRC_CHECKLIST = [
  {
    title: "Your company",
    description:
      "Register extract, company number, overseas business address, local tax/VAT number and bank details.",
  },
  {
    title: "Your director",
    description:
      "Valid passport, proof of home address and contact details for the authorised person.",
  },
  {
    title: "Your activity",
    description:
      "What you sell, sales channels (Amazon, Shopify, wholesale) and expected UK turnover.",
  },
  {
    title: "Your dates",
    description:
      "When your first UK sale occurred or is expected — this sets your registration date.",
  },
  {
    title: "Your goods",
    description:
      "Origin of goods, UK warehouse/fulfilment centre and customs representative details.",
  },
  {
    title: "Evidence of trading",
    description:
      "Contracts, invoices, purchase orders or marketplace screenshots if HMRC requests them.",
  },
] as const;

export const INCLUDED_ITEMS = [
  "Eligibility check as a non-established overseas business",
  "Correct effective registration date calculation",
  "VAT and/or EORI applications prepared and filed",
  "Responses to HMRC follow-up queries during review",
  "Postponed VAT accounting instructions for your customs agent",
  "Registration numbers, certificate and next compliance steps",
] as const;

export const NOT_INCLUDED_ITEMS = [
  "Ongoing VAT return filings (available separately)",
  "Customs declarations and customs agent fees",
  "A joint-liability tax representative if HMRC mandates one",
  "Back-dated VAT, penalties or HMRC disputes",
  "Guaranteed HMRC approval or processing times",
] as const;

export const OVERSEAS_VAT_FAQS = [
  {
    q: "Can a company based outside the UK register for UK VAT?",
    a: "Yes. HMRC calls it a non-established taxable person (NETP). Your existing company registers in its own name at its overseas business address — no UK company, director or office is required.",
  },
  {
    q: "Is there a VAT threshold for overseas companies?",
    a: "No. The £90,000 threshold applies only to UK-established businesses. Overseas companies generally must register within 30 days of their first taxable UK sale, unless an exception applies.",
  },
  {
    q: "What is the difference between a VAT number and an EORI number?",
    a: "The VAT number is for charging and reclaiming UK VAT. The GB EORI number identifies your business to UK customs when importing goods. Most importing sellers need both.",
  },
  {
    q: "How much does registration cost?",
    a: "One-off fixed fees: £499 for UK VAT registration, £149 for GB EORI registration, or £599 for both together (saving £49).",
  },
  {
    q: "How long does HMRC take?",
    a: "A GB EORI is often issued immediately (or up to 5 working days if checked). Overseas VAT registration usually takes several weeks; HMRC asks applicants to wait 40 working days before chasing.",
  },
  {
    q: "Do I need a UK address or UK bank account?",
    a: "No UK address or UK bank account is required to register. HMRC registers you at your main business address abroad.",
  },
  {
    q: "I sell on Amazon FBA — do I still need to register?",
    a: "Amazon generally accounts for VAT on consumer sales of UK-held stock, but importing stock still triggers import VAT and requires a GB EORI and usually a UK VAT number to use postponed VAT accounting. We check your exact setup first.",
  },
  {
    q: "What changes if I also sell on Shopify?",
    a: "Direct sales to UK customers from stock held in the UK normally require you to charge and report UK VAT yourself. We review each sales channel separately.",
  },
  {
    q: "What is postponed VAT accounting (PVA)?",
    a: "PVA lets VAT-registered businesses declare and usually reclaim import VAT on their VAT return rather than paying cash upfront at the border. Your customs agent must be instructed to use it.",
  },
  {
    q: "Will I pay customs duty on my goods?",
    a: "Possibly. Customs duty is separate from VAT and depends on each product’s commodity code, its origin and whether a preferential trade agreement applies. Postponed VAT accounting covers import VAT, not duty.",
  },
  {
    q: "Do I need a UK customs agent?",
    a: "Usually yes. An overseas company generally needs a UK customs representative to submit import declarations. We are not a customs agent, but we make sure your numbers and instructions are ready for them.",
  },
  {
    q: "What is the difference between a VAT agent and a tax representative?",
    a: "A VAT agent acts for you with HMRC, but your company stays liable for its VAT. A tax representative is jointly liable with you for your UK VAT. Most overseas companies only need an agent, but HMRC can require a representative in some cases, for example for businesses in countries without tax cooperation arrangements with the UK. We tell you at the start if this is likely for your country.",
  },
  {
    q: "Who submits my VAT returns after registration?",
    a: "Your company stays responsible for its UK VAT returns, which must usually be filed every quarter using Making Tax Digital compatible software. VAT returns are not included in the registration fee, but we can arrange ongoing VAT return support for you.",
  },
  {
    q: "Would forming a UK company avoid these rules?",
    a: "Not necessarily. A UK company run entirely from abroad can still be treated as non-established for VAT. A UK company makes sense if you plan to hire, sign UK contracts or need UK banking — not to bypass VAT rules.",
  },
] as const;
