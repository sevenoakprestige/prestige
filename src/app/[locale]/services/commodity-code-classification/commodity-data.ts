export const COMMODITY_PAGE_URL =
  "https://www.sevenoakprestige.com/services/commodity-code-classification";
export const GOOGLE_REVIEWS_URL =
  "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

export const HERO_BENEFITS = [
  "10-digit import and 8-digit export codes",
  "Written reasoning under UK tariff rules",
  "Duty, import VAT and restrictions checked",
  "Advance Tariff Ruling applications",
  "Overpaid duty repayment claims",
  "Cars and classic vehicles covered",
] as const;

export const GOODS_CATEGORIES = [
  {
    id: "vehicle",
    title: "Cars, vans and classic vehicles",
    description:
      "Everyday imports, classics and collectors’ vehicles, where the obvious code is often wrong.",
    price: "£99 per vehicle · classics from £199",
    cta: "Classify my vehicle",
    serviceKey: "vehicle" as const,
  },
  {
    id: "ecommerce",
    title: "E-commerce and consumer goods",
    description:
      "Amazon, Shopify and eBay stock — homeware, accessories, toys and gifts — before your first shipment.",
    price: "From £79 per product",
    cta: "Classify my products",
    serviceKey: "products" as const,
  },
  {
    id: "electronics",
    title: "Electronics and electrical",
    description:
      "Chargers, lighting, gadgets, components and multi-function smart devices.",
    price: "Usually complex · from £149",
    cta: "Classify my electronics",
    serviceKey: "products" as const,
  },
  {
    id: "machinery",
    title: "Machinery and parts",
    description:
      "Industrial machines, spare parts, tools and components made for other equipment.",
    price: "Usually complex · from £149",
    cta: "Classify my machinery",
    serviceKey: "products" as const,
  },
  {
    id: "fashion",
    title: "Fashion and textiles",
    description:
      "Clothing, footwear, bags and fabrics, where fibre mix and knit or weave set the code.",
    price: "From £79 per product",
    cta: "Classify my clothing",
    serviceKey: "products" as const,
  },
  {
    id: "cosmetics",
    title: "Cosmetics, food and chemicals",
    description:
      "Skincare, supplements, food, drink and mixtures, where ingredients and use decide the code.",
    price: "Usually complex · from £149",
    cta: "Classify my products",
    serviceKey: "products" as const,
  },
] as const;

export type CommodityServiceKey =
  | "products"
  | "vehicle"
  | "review"
  | "ruling"
  | "repayment";

export const SERVICE_OPTIONS: Array<{
  key: CommodityServiceKey;
  title: string;
  subtitle: string;
  priceLabel: string;
}> = [
  {
    key: "products",
    title: "Classify new products",
    subtitle: "For goods you have not yet classified",
    priceLabel: "from £79 per product",
  },
  {
    key: "vehicle",
    title: "Classify a vehicle",
    subtitle: "Cars, vans, motorcycles and classics",
    priceLabel: "from £99 per vehicle",
  },
  {
    key: "review",
    title: "Review existing codes",
    subtitle: "Catch mistakes before HMRC checks",
    priceLabel: "from £395",
  },
  {
    key: "ruling",
    title: "Advance Tariff Ruling",
    subtitle: "Legally binding decision from HMRC",
    priceLabel: "from £249 per product",
  },
  {
    key: "repayment",
    title: "Reclaim overpaid duty",
    subtitle: "Paid too much under a wrong code?",
    priceLabel: "quoted individually",
  },
];

export const EXPLAINED_CARDS = [
  {
    title: "HS code vs commodity code",
    description:
      "The first 6 digits are the worldwide HS code. The UK adds extra digits for import and export rules.",
  },
  {
    title: "8 digits for exports",
    description:
      "UK export declarations use the first 8 digits of your commodity code.",
  },
  {
    title: "10 digits for imports",
    description:
      "Import declarations require all 10 digits — the final digits can change which measures apply.",
  },
  {
    title: "Do not rely on supplier codes",
    description:
      "Codes from China, the US or the EU only match the UK tariff to 6 digits. The importer stays responsible.",
  },
  {
    title: "Rules, not keywords",
    description:
      "Goods are classified by material, function and build under the UK tariff’s legal rules — not search terms.",
  },
  {
    title: "Codes change over time",
    description:
      "HMRC adds, splits and withdraws codes regularly, so review your product codes periodically.",
  },
] as const;

export const REPORT_SECTIONS = [
  {
    label: "Date of assessment",
    value: "Shown on every report; duty and VAT rates checked that day.",
  },
  {
    label: "Country of origin",
    value: "Bangladesh, as stated by the client.",
  },
  {
    label: "Evidence reviewed",
    value: "Product description, fabric composition label and photos.",
  },
  {
    label: "Assumptions",
    value: "Based on the product described. Material or design changes need a fresh review.",
  },
  {
    label: "Rules applied",
    value: "GIR 1 for the heading, GIR 6 for the subheading.",
  },
  {
    label: "Why not chapter 62?",
    value: "The fabric is knitted, not woven, so chapter 62 is excluded.",
  },
  {
    label: "Customs duty",
    value: "12% third-country rate (0% may apply under a trade preference if origin rules are met).",
  },
  {
    label: "Import VAT",
    value: "20%. Children’s sizes can be zero-rated under UK VAT rules.",
  },
  {
    label: "Licences and restrictions",
    value: "None found on the date of the report.",
  },
  {
    label: "Next step",
    value: "Optional: an Advance Tariff Ruling for legally binding certainty.",
  },
] as const;

export const REPORT_BENEFITS = [
  {
    title: "Full 8 and 10-digit codes",
    description: "Ready for your customs agent or your own declarations.",
  },
  {
    title: "Clear legal reasoning",
    description: "The tariff route and rules applied, documented for HMRC or auditors.",
  },
  {
    title: "Alternatives ruled out",
    description: "Explains why obvious rival headings do not apply.",
  },
  {
    title: "Duty, VAT and preferences",
    description: "Current rates on the report date, plus eligible trade preferences.",
  },
  {
    title: "Licences and controls flagged",
    description: "Quotas, anti-dumping duty or safety controls caught before shipping.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Choose and pay online",
    description:
      "Select your service and pay securely by card, Apple Pay or Google Pay. Repayment claims are quoted first.",
  },
  {
    step: "02",
    title: "Send product details",
    description:
      "Complete our short questionnaire with photos, materials, specs or data sheets.",
  },
  {
    step: "03",
    title: "Specialist classification",
    description:
      "We apply the UK tariff legal rules, chapter notes and HMRC published rulings.",
  },
  {
    step: "04",
    title: "Receive your PDF report",
    description:
      "Delivered within 3 working days of your product details, complete with code, reasoning, duty and VAT.",
  },
  {
    step: "05",
    title: "Ongoing follow-up",
    description:
      "We answer questions from your customs agent and can prepare an Advance Tariff Ruling if needed.",
  },
] as const;

export const WHAT_WE_NEED = [
  "What the product is and how it is used",
  "Materials used, with percentage by weight for blends",
  "How it works (for machines, electrical and electronic items)",
  "Photos of the product, labels and packaging",
  "Spec sheet or data sheet (safety data sheet for chemicals)",
  "Country of origin and supplier’s code, if you have one",
] as const;

export const COMPARISON_ROWS = [
  {
    feature: "Matches the UK tariff",
    supplier: "Only to 6 digits",
    tool: "Suggestions only, often several",
    sevenOak: "Full 8 or 10-digit UK code",
  },
  {
    feature: "Legal rules applied",
    supplier: "Unknown",
    tool: "Keyword matching",
    sevenOak: "Tariff rules and chapter notes",
  },
  {
    feature: "Written reasoning",
    supplier: "No",
    tool: "No",
    sevenOak: "Yes — for your records and HMRC",
  },
  {
    feature: "Duty, VAT and restrictions",
    supplier: "No",
    tool: "Sometimes",
    sevenOak: "Checked and explained",
  },
  {
    feature: "Rulings and repayments",
    supplier: "No",
    tool: "No",
    sevenOak: "Advance Tariff Rulings & C285 claims",
  },
] as const;

export const COMMODITY_REVIEWS = [
  {
    quote:
      "I am based in another country and needed my startup incorporated in London, and the entire experience was nothing short of seamless.",
    author: "Raphael",
    role: "Founder based outside the UK",
  },
  {
    quote:
      "Very professional, available in both the IST and BST working hours. They are just a text away when needed urgently.",
    author: "Pooja P.",
    role: "First-time founder",
  },
  {
    quote:
      "Setting up a UK company from abroad can feel a bit overwhelming, but their team made everything simple and easy to understand.",
    author: "Safaat S.",
    role: "Entrepreneur from Bangladesh",
  },
] as const;

export const COMMODITY_FAQS = [
  {
    q: "What is a commodity code?",
    a: "It is the official number that identifies your goods on a customs declaration. It determines the customs duty and import VAT you pay, and whether licences, quotas or restrictions apply.",
  },
  {
    q: "Are commodity codes and HS codes the same?",
    a: "Almost. The HS code is the first 6 digits used worldwide. The UK adds national digits: 8 digits for exports and 10 digits for imports.",
  },
  {
    q: "Can I rely on my supplier’s commodity code?",
    a: "Use it only as a starting point. Codes from China, the US or the EU only match the UK tariff to 6 digits, and as the importer you remain legally responsible for the code declared.",
  },
  {
    q: "What happens if I use the wrong code?",
    a: "You risk overpaying duty for years or facing back-dated bills and penalties from HMRC. Wrong codes can also cause border delays or missed import licences.",
  },
  {
    q: "How much does classification cost?",
    a: "Standard products are £79 each and complex products from £149, with no VAT added. Everyday vehicles are £99 and classics from £199. Reviews are from £395 (up to 10 codes) or £795 (up to 25 codes). Advance Tariff Rulings are from £249 per product. Express handling adds 50%.",
  },
  {
    q: "What is the difference between a standard and a complex product?",
    a: "Standard products have one main material or one clear function (like a cotton T-shirt or ceramic mug). Complex goods involve multiple materials, electronics, machinery, spare parts, sets, chemicals, cosmetics or food.",
  },
  {
    q: "Can you classify a car or classic vehicle?",
    a: "Yes. Standard vehicles are £99 and classics from £199. Some older vehicles may qualify as collectors’ pieces under chapter 97, which changes duty and VAT. NOVA notification, customs clearance and DVLA registration are not included.",
  },
  {
    q: "Can I reclaim overpaid import duty?",
    a: "Often yes, generally within 3 years. Repayment claims (C285) are quoted individually after a quick look at your MRN, invoice and duty payment proof.",
  },
  {
    q: "What is an Advance Tariff Ruling?",
    a: "A legally binding decision from HMRC on your product’s commodity code in Great Britain, generally valid for 3 years. You need a GB EORI number first — we can register that for £60.",
  },
  {
    q: "How long does the report take?",
    a: "Within 3 working days of receiving your product details. Express handling (+50%) puts your order ahead of standard queue.",
  },
  {
    q: "Do you handle customs declarations?",
    a: "No. We supply the verified code and written reasoning ready for your customs agent, freight forwarder or in-house declarations.",
  },
  {
    q: "Is my product information kept confidential?",
    a: "Yes. All specs, photos and supplier details are strictly confidential and never shared without your permission.",
  },
] as const;
