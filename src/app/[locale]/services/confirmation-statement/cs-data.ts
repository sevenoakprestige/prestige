export const CS_STANDARD_PRICE = 100;
export const CS_EXPRESS_PRICE = 140;
export const CS_IDV_PRICE = 74;
export const CS_CH_FEE = 50;
export const CS_PAGE_URL =
  "https://www.sevenoakprestige.com/services/confirmation-statement";
export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

export const CS_HERO_BENEFITS = [
  "£50 Companies House fee included",
  "Filed within 3 working days, or one working day with Express",
  "For limited companies and LLPs, including dormant",
  "Directors’ identity verification checked",
  "Nothing filed until you approve it",
  "Confirmation and next due date by email",
] as const;

export const CS_KEY_FACTS = [
  {
    value: "£100",
    label: "£50 fee included, no VAT",
  },
  {
    value: "3 days",
    label: "standard filing",
  },
  {
    value: "1 day",
    label: "express filing, £140",
  },
] as const;

export const CS_INCLUDED_ITEMS = [
  "£50 Companies House filing fee",
  "Check of your current public register entry",
  "Updates to SIC codes, shareholders and share capital",
  "Registered email address and lawful purpose confirmation",
  "Identity verification status checked for each director and PSC",
  "Filing of the statement (form CS01, or LL CS01 for an LLP)",
  "Filed copy and your next due date by email",
] as const;

export const CS_RISK_ITEMS = [
  {
    bold: "Fines of up to £5,000",
    rest: ", and Companies House can issue a financial penalty.",
  },
  {
    bold: "Your company can be struck off",
    rest: " the Companies House register and dissolved.",
  },
  {
    bold: "Anything the company owns",
    rest: ", including money in its bank account, passes to the Crown once it is dissolved.",
  },
  {
    bold: "Banks can freeze or close the account",
    rest: " of a company that is being struck off.",
  },
  {
    bold: "Not filing is an offence",
    rest: " by the company and its officers.",
  },
] as const;

export const CS_HOW_IT_WORKS = [
  {
    step: "1",
    title: "Order online",
    body: "Choose Standard or Express and pay securely. No account to create.",
  },
  {
    step: "2",
    title: "Send your codes",
    body: "We email a short questionnaire straight away: your authentication code, each director’s personal code and anything that has changed.",
  },
  {
    step: "3",
    title: "Check and approve",
    body: "We prepare your statement from the live register and send it to you to approve.",
  },
  {
    step: "4",
    title: "We file it",
    body: "We submit your confirmation statement (form CS01, or LL CS01 for an LLP) within 3 working days, or one working day with Express.",
  },
  {
    step: "5",
    title: "Confirmation by email",
    body: "Once Companies House accepts it, we email you the confirmation and your next due date.",
  },
] as const;

export const CS_ACCOUNTING_ITEMS = [
  "Annual statutory accounts",
  "Corporation Tax return (CT600)",
  "Confirmation statement, fee included",
  "Deadline coordination",
] as const;

export const CS_REVIEWS = [
  {
    name: "Raphael",
    role: "Founder based outside the UK",
    quote:
      "I am based in another country and needed my startup incorporated in London, and the entire experience was nothing short of seamless.",
  },
  {
    name: "Pooja P.",
    role: "First-time founder",
    quote:
      "Very professional, available in both the IST and BST working hours. They are just a text away when needed urgently.",
  },
  {
    name: "Safaat S.",
    role: "Entrepreneur from Bangladesh",
    quote:
      "Setting up a UK company from abroad can feel a bit overwhelming, but their team made everything simple and easy to understand.",
  },
] as const;

export const CS_FAQS = [
  {
    q: "What do you need from me to file?",
    a: "Two codes. First, your company authentication code: the 6-character code Companies House sends to your registered office. Second, a personal code for each director, which they receive after verifying their identity with Companies House. If the authentication code is lost, we request a new one. If a director has no personal code, they can verify through us for £74.",
  },
  {
    q: "What is a confirmation statement?",
    a: "It is the yearly check that the information Companies House holds about your company is correct: registered office, directors, people with significant control, shareholders, share capital and business activity (SIC codes). Every UK limited company and LLP must file one at least once every 12 months, even if nothing has changed.",
  },
  {
    q: "When is my confirmation statement due?",
    a: "Your review period runs for 12 months from incorporation or from your last statement. You then have 14 days to file. Enter your company number in the checker at the top of this page to see your exact due date.",
  },
  {
    q: "What happens if I file late?",
    a: "Companies House can issue a financial penalty, and fines of up to £5,000 apply for not filing. Not filing is also an offence, and Companies House can strike the company off the register and dissolve it. Anything a dissolved company owns, including money in its bank account, passes to the Crown. If yours is overdue, choose Express and we file within one working day of receiving your information.",
  },
  {
    q: "Does a dormant company or LLP need to file one?",
    a: "Yes. Dormant companies, non-trading companies and LLPs all file a confirmation statement every year, and the £50 Companies House fee applies to each of them. LLPs file the LLP version (LL CS01) and confirm their members instead of directors and shareholders; we handle both.",
  },
  {
    q: "What if I have lost my authentication code?",
    a: "We request a new one for you. Companies House posts it to your registered office, which usually takes about five working days.",
  },
  {
    q: "What can be updated in the statement?",
    a: "Business activity (SIC codes), shareholder details and the statement of capital are updated within the statement itself. A new director, a director leaving or a new registered office needs a separate filing; we flag anything like this before we file.",
  },
  {
    q: "Do our directors need to verify their identity?",
    a: "Yes. Companies House now expects every director and person with significant control to have verified their identity and to hold a personal code. We check each person’s status while preparing your statement. Anyone without a code can verify through us for £74, with no GOV.UK app needed.",
  },
  {
    q: "How quickly will it be filed?",
    a: "Standard: within 3 working days of receiving your completed information. Express: within one working day. Companies House usually accepts it the same day, and we email you the confirmation and your next due date.",
  },
  {
    q: "Is the Companies House fee included?",
    a: "Yes. The £50 Companies House filing fee is included in both prices, and no VAT is added.",
  },
] as const;

export const CS_CROSS_SELL = [
  {
    title: "Annual accounts and tax returns",
    body: "Accounts, Corporation Tax and HMRC filings by our accounting team.",
    price: "From £699 a year",
    href: "/services/uk-accounting-non-residents",
  },
  {
    title: "London registered office",
    body: "An official UK address for Companies House, with post scanned to you.",
    price: "£59 a year",
    href: "/services/registered-office-service",
  },
  {
    title: "Identity verification",
    body: "Personal codes for directors and PSCs, without the GOV.UK app.",
    price: "£74 per person",
    href: "/services/companies-house-identity-verification",
  },
] as const;
