export const NAME_CHANGE_PAGE_URL =
  "https://www.sevenoakprestige.com/services/company-name-change";
export const GOOGLE_REVIEWS_URL =
  "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
export const NAME_CHANGE_PRICE = 100;

export const HERO_BENEFITS = [
  "Companies House filing fee included",
  "New name availability checked first",
  "Special resolution and board minutes drafted",
  "Filed online directly with Companies House",
  "Any UK Ltd, wherever it was formed",
  "After-change checklist included",
] as const;

export const WHY_CHANGE_REASONS = [
  {
    title: "Rebranding",
    description:
      "A new market, a sharper identity or a name that fits your business today.",
  },
  {
    title: "Fixing a mistake",
    description:
      "A spelling error or an unwanted word on the public register.",
  },
  {
    title: "Shift in activity",
    description:
      "Your current name no longer reflects what the company sells or does.",
  },
  {
    title: "Acquisition or group change",
    description:
      "New ownership or bringing your company name in line with your group.",
  },
] as const;

export const NAME_CHANGE_RULES = [
  {
    title: "Shareholders approve it",
    description:
      "Usually passed by a special resolution (at least 75% of votes), or as set out in your articles.",
  },
  {
    title: "Same company number",
    description:
      "Only the name changes. Your number, directors, shares, contracts and tax references stay the same.",
  },
  {
    title: "Name must be available",
    description:
      "It cannot match an existing name on the register, and very similar names can be challenged.",
  },
  {
    title: "Sensitive words need permission",
    description:
      "Words like 'Bank', 'Royal', 'Chartered' or 'University' require supporting evidence and take longer.",
  },
  {
    title: "Keep Ltd or Limited",
    description:
      "Private limited companies must end with 'Ltd', 'Limited' or the Welsh equivalent.",
  },
  {
    title: "Official on the certificate",
    description:
      "Your new name takes legal effect when Companies House issues the change of name certificate.",
  },
] as const;

export const COMPARISON_ROWS = [
  {
    feature: "Total price",
    sevenOak: "£100, no VAT added",
    others: "Often + VAT",
  },
  {
    feature: "Companies House fee",
    sevenOak: "Included",
    others: "Usually included",
  },
  {
    feature: "Name check before filing",
    sevenOak: "Included",
    others: "Varies",
  },
  {
    feature: "Resolution and minutes drafted",
    sevenOak: "Included",
    others: "Usually",
  },
  {
    feature: "Resolution filed for you",
    sevenOak: "Done for you",
    others: "Sometimes left to you",
  },
  {
    feature: "Non-resident directors",
    sevenOak: "Welcome",
    others: "Varies",
  },
  {
    feature: "After-change checklist",
    sevenOak: "Included",
    others: "Not always",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Pay £100 securely",
    description:
      "Complete card checkout online. You receive secure portal access for your company details.",
  },
  {
    step: "02",
    title: "We check the new name",
    description:
      "We verify availability and sensitive-word rules, and collect your authentication code securely in the portal.",
  },
  {
    step: "03",
    title: "Sign the paperwork",
    description:
      "We send the drafted special resolution and board minutes ready for signature.",
  },
  {
    step: "04",
    title: "We file, you receive the certificate",
    description:
      "We submit NM01 and the resolution to Companies House, then email your new certificate and checklist.",
  },
] as const;

export const INCLUDED_ITEMS = [
  "Availability check on the Companies House register",
  "Sensitive-word check and guidance if evidence is needed",
  "Special resolution and board minutes drafted for signature",
  "NM01 and special resolution filed online (fee included)",
  "Certificate of incorporation on change of name emailed to you",
  "After-change checklist for your bank, HMRC, VAT and suppliers",
] as const;

export const NOT_INCLUDED_ITEMS = [
  "Trade mark searches or brand-rights legal advice",
  "Letters of non-objection for sensitive words",
  "Updating your bank, HMRC or suppliers directly",
  "LLP name changes or re-registration as a plc",
] as const;

export const AFTER_CHANGE_ITEMS = [
  {
    title: "Bank and payment providers",
    description:
      "Send your new certificate promptly so incoming payments are not delayed.",
  },
  {
    title: "Invoices, software and website",
    description:
      "Update invoices, accounting tools, emails and your website with the exact new name.",
  },
  {
    title: "HMRC and VAT",
    description:
      "Confirm HMRC updates your name across Corporation Tax and VAT records.",
  },
  {
    title: "Marketplaces and suppliers",
    description:
      "Update Amazon, Shopify, customers and suppliers to match your certificate.",
  },
  {
    title: "Insurance, licences and contracts",
    description:
      "Notify your insurer, licensing bodies and key contract counterparties.",
  },
  {
    title: "Keep both certificates",
    description:
      "Store your original and new certificates together to show company history.",
  },
] as const;

export const NAME_CHANGE_REVIEWS = [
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

export const NAME_CHANGE_FAQS = [
  {
    q: "How much does it cost to change a company name?",
    a: "Our fixed fee is £100 with no VAT added. It covers the Companies House filing fee, name check, special resolution, board minutes, NM01 filing and your new certificate.",
  },
  {
    q: "How long does a company name change take?",
    a: "Once the resolution is signed, we file online with Companies House. Most online name changes complete within a few working days, though sensitive-word checks take longer.",
  },
  {
    q: "Does my company number change?",
    a: "No. Your company number, directors, shareholders, contracts and tax references all stay the same. Only the registered name changes.",
  },
  {
    q: "Who has to approve the new name?",
    a: "Normally shareholders approve it with a special resolution (at least 75% of votes), unless your articles specify another method. We draft the documents and file the resolution within the 15-day statutory deadline.",
  },
  {
    q: "What is form NM01?",
    a: "NM01 is the official Companies House notice for a change of name by resolution. We prepare and submit it alongside your special resolution.",
  },
  {
    q: "Can I choose any name I like?",
    a: "The name cannot match an existing registered company, must end in Ltd, Limited or the Welsh equivalent, and cannot be offensive. Names too close to existing companies may be challenged. We check availability before filing.",
  },
  {
    q: "What are sensitive words?",
    a: "Words suggesting official status or authority — such as 'Bank', 'Royal', 'Chartered', 'Charity' or 'University'. They require supporting evidence before Companies House will approve them.",
  },
  {
    q: "Will I receive a new certificate?",
    a: "Yes. Companies House issues a certificate of incorporation on change of name. Keep it alongside your original certificate — we email it as soon as it arrives.",
  },
  {
    q: "Do I need to tell HMRC, my bank and customers?",
    a: "Yes. Update your bank, payment providers, HMRC, VAT, marketplaces, suppliers, invoices and website. Our after-change checklist walks you through each step.",
  },
  {
    q: "Can you change the name of a company formed elsewhere?",
    a: "Yes. We handle name changes for any UK private limited company, wherever it was formed and wherever the directors live, subject to standard checks.",
  },
  {
    q: "Can I change my company name back later?",
    a: "Yes, using the same process — provided the old name has not been taken by another company in the meantime.",
  },
  {
    q: "Can you change an LLP name or convert my Ltd to a plc?",
    a: "LLP name changes follow a separate process — message us for help. Converting a Ltd to a plc is a re-registration and is quoted separately.",
  },
] as const;
