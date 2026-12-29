export const SUBSIDIARY_PAGE_URL =
  "https://www.sevenoakprestige.com/services/uk-subsidiary-formation";
export const GOOGLE_REVIEWS_URL =
  "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
export const SUBSIDIARY_BASE_PRICE = 599;
export const EXTRA_IDV_PRICE = 74;
export const EXTRA_DIRECTOR_ADDRESS_PRICE = 35;

export const HERO_BENEFITS = [
  "100% corporate ownership by your parent company",
  "Bespoke articles of association",
  "Identity verification for up to 3 people",
  "Complete London address for 12 months",
  "No UK-resident director required",
  "Money-back guarantee*",
] as const;

export const PACKAGE_INCLUDES = [
  "UK limited company incorporation",
  "£100 Companies House filing fee",
  "Bespoke subsidiary articles",
  "Parent company documentation review",
  "Board resolution template",
  "Identity verification for up to 3 people",
  "London registered office (12 months)",
  "Virtual business address (12 months)",
  "Director service address for up to 3 directors",
  "Ownership and PSC assessment",
  "Digital incorporation documents",
  "Money-back guarantee (subject to terms)",
] as const;

export const WHY_SUBSIDIARY = [
  {
    title: "Enter the UK market",
    description:
      "Establish a dedicated British operating company for your UK customers.",
  },
  {
    title: "Build commercial trust",
    description:
      "Contract with UK clients and suppliers directly as a UK limited company.",
  },
  {
    title: "Separate corporate liability",
    description:
      "Keep a distinct legal entity separate from your overseas parent company.",
  },
  {
    title: "Expand local operations",
    description:
      "Support UK hiring, supplier accounts and business development.",
  },
  {
    title: "Apply for UK banking",
    description:
      "Open a business bank or fintech account in your subsidiary’s name (subject to provider eligibility).",
  },
  {
    title: "Keep group control",
    description:
      "Retain 100% corporate ownership through your overseas parent company.",
  },
] as const;

export const PARENT_DOCUMENTS = [
  "Certificate of incorporation or official company register extract",
  "Register of shareholders",
  "Latest annual accounts (or a recent parent bank statement if newly formed)",
  "Board resolution approving the subsidiary and directors (template provided)",
  "Certified English translations of any non-English documents",
] as const;

export const INDIVIDUAL_DOCUMENTS = [
  "Valid passport (national ID cards are not accepted)",
  "Proof of home address dated within 3 months (utility bill or bank statement)",
  "Email address for remote identity verification",
  "Proof of funds and extra checks where FATF grey-list countries apply",
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Configure and order",
    description:
      "Select the parent company’s country and the number of people needing verification.",
  },
  {
    step: "02",
    title: "Ownership and KYC review",
    description:
      "We verify your parent’s structure and documents while each person completes remote ID verification.",
  },
  {
    step: "03",
    title: "Articles and filing",
    description:
      "We prepare bespoke articles, confirm PSC/RLE entries and submit directly to Companies House.",
  },
  {
    step: "04",
    title: "Your UK subsidiary",
    description:
      "Most subsidiaries are incorporated within 24–48 hours of complete documents and KYC approval.",
  },
] as const;

export const SUBSIDIARY_FAQS = [
  {
    q: "Can our existing overseas company use this service?",
    a: "Yes. Your overseas company becomes the 100% shareholder of a new UK private limited company. Everything — incorporation, ID checks and London addresses — is handled remotely with no UK-resident director required.",
  },
  {
    q: "What is included in the £599 package?",
    a: "The £100 Companies House fee, bespoke articles of association, parent document review, identity verification for up to 3 people, and 12 months of London registered office, virtual business address and director service address for up to 3 directors. No VAT added.",
  },
  {
    q: "What if more than 3 people need verifying, or we have extra directors?",
    a: "Each extra person costs £74 for identity verification, and each extra director needs a director service address at £35 for 12 months. Use the configurator to see your exact total.",
  },
  {
    q: "What are the renewal fees after year one?",
    a: "Standard annual renewals are stated upfront: registered office £59, virtual business address £150, and director service address £35 per director. Accounting is optional and quoted separately.",
  },
  {
    q: "Who are the persons with significant control (PSCs)?",
    a: "It depends on your ownership chain. If the parent qualifies as a registrable relevant legal entity (RLE), the parent itself is recorded. Otherwise we trace through to individuals holding majority stakes or control. We prepare the register correctly for you.",
  },
  {
    q: "What documents does the parent company need?",
    a: "Certificate of incorporation (or official register extract), register of shareholders, latest annual accounts (or recent bank statement), and a board resolution approving the subsidiary. Non-English documents need certified English translations.",
  },
  {
    q: "How long does incorporation take?",
    a: "Most UK subsidiaries are incorporated within 24 to 48 hours of receiving complete documents and passing compliance checks.",
  },
  {
    q: "What is included in the complete London address?",
    a: "Three addresses at 124 City Road, London for 12 months: registered office (Companies House & HMRC), virtual business address (invoices & website), and director service address (keeps home addresses off the public register). Official mail is scanned and emailed.",
  },
  {
    q: "Do you provide accounting for UK subsidiaries?",
    a: "Yes. Because group structures and reporting vary, we quote annual subsidiary accounting individually once we review your setup.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes. If we cannot accept your application following compliance checks, or if you cancel before we submit to Companies House, we refund your payment in full. Statutory filing fees become non-refundable once filed.",
  },
  {
    q: "Do you accept parent companies from every country?",
    a: "We review each group individually. Structures linked to FATF grey-list countries require extra checks including proof of funds. We cannot onboard entities or individuals linked to FATF black-list countries.",
  },
] as const;

export const COMMON_COUNTRIES = [
  "United States",
  "France",
  "Germany",
  "Netherlands",
  "Spain",
  "Italy",
  "Ireland",
  "Switzerland",
  "United Arab Emirates",
  "Saudi Arabia",
  "India",
  "Singapore",
  "Hong Kong",
  "China",
  "Australia",
  "Canada",
  "Japan",
  "Türkiye",
  "Other country",
] as const;
