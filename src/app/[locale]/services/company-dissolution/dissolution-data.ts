export const DISSOLUTION_PRICE_NUM = 199;
export const DISSOLUTION_PRICE = "£199";
export const DISSOLUTION_PAGE_URL =
  "https://www.sevenoakprestige.com/services/company-dissolution";
export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

export const ELIGIBILITY_QUESTIONS = [
  {
    id: "traded",
    text: "Has the company traded or sold stock in the last 3 months?",
  },
  {
    id: "name",
    text: "Has it changed its name in the last 3 months?",
  },
  {
    id: "other",
    text: "Has it done anything other than close down in the last 3 months (beyond paying debts or selling assets)?",
  },
  {
    id: "legal",
    text: "Is it involved in legal proceedings, or threatened with liquidation?",
  },
  {
    id: "cva",
    text: "Is it in, or about to enter, a formal arrangement with creditors (such as a CVA) or liquidation?",
  },
  {
    id: "debts",
    text: "Does it still owe money it cannot pay, including to HMRC?",
  },
] as const;

export const TIMELINE_STEPS = [
  {
    time: "Day 0",
    title: "DS01 filed",
    body: "We file online once the directors have e-signed.",
  },
  {
    time: "7 days",
    title: "Notices sent",
    body: "Copies to shareholders, creditors, employees and others.",
  },
  {
    time: "~2 wks",
    title: "First Gazette notice",
    body: "Published by Companies House, inviting objections.",
  },
  {
    time: "2 mths",
    title: "Objection period",
    body: "We track the Gazette and alert you to any objection.",
  },
  {
    time: "~90 days",
    title: "Dissolved",
    body: "A final notice confirms the company no longer exists.",
  },
] as const;

export const CLOSING_CHECKLIST = [
  "Stop trading and selling",
  "Pay or settle every creditor",
  "Make staff redundant correctly and run final payroll",
  "Close PAYE and deregister for VAT if registered",
  "Settle final Corporation Tax and file final accounts if needed",
  "Distribute or sell remaining assets",
  "Close the company bank account",
  "Cancel contracts, subscriptions and domain renewals",
  "Keep the company’s records safe",
] as const;

export const COMPARISON_ROWS = [
  {
    label: "Price shown",
    typical: "Often excludes VAT or the fee",
    sevenOak: "£199 all-in, no VAT",
  },
  {
    label: "Eligibility review",
    typical: "Your responsibility",
    sevenOak: "Checked by us before filing",
  },
  {
    label: "Board resolution and DS01",
    typical: "Included",
    sevenOak: "Included, signed online",
  },
  {
    label: "7-day notices",
    typical: "Left to you",
    sevenOak: "Prepared for every interested party",
  },
  {
    label: "HMRC closure",
    typical: "“Contact us”",
    sevenOak: "Checklist included, accounts available",
  },
  {
    label: "Gazette tracking",
    typical: "Not offered",
    sevenOak: "Tracked until dissolved, objections flagged",
  },
  {
    label: "Account to create",
    typical: "Often required",
    sevenOak: "No",
  },
] as const;

export const AFTER_ORDER_STEPS = [
  {
    step: "01",
    title: "Eligibility review",
    body: "We check the company’s filings and your answers before anything is filed.",
  },
  {
    step: "02",
    title: "Documents for e-signature",
    body: "Board resolution and DS01, signed online by a majority of the directors.",
  },
  {
    step: "03",
    title: "Filed and notices prepared",
    body: "We file with Companies House and prepare the 7-day notices for interested parties.",
  },
  {
    step: "04",
    title: "Tracked to the end",
    body: "We watch The Gazette and confirm when your company is dissolved.",
  },
] as const;

export const DISSOLUTION_REVIEWS = [
  {
    initials: "R",
    name: "Raphael",
    role: "Founder based outside the UK",
    quote:
      "I am based in another country and needed my startup incorporated in London, and the entire experience was nothing short of seamless.",
  },
  {
    initials: "PP",
    name: "Pooja P.",
    role: "First-time founder",
    quote:
      "Very professional, available in both the IST and BST working hours. They are just a text away when needed urgently.",
  },
  {
    initials: "SS",
    name: "Safaat S.",
    role: "Entrepreneur from Bangladesh",
    quote:
      "Setting up a UK company from abroad can feel a bit overwhelming, but their team made everything simple and easy to understand.",
  },
] as const;

export const DISSOLUTION_FAQS = [
  {
    q: "How do I dissolve a limited company in the UK?",
    a: "For a solvent company that has stopped trading, you apply to Companies House for voluntary strike-off using form DS01, signed by a majority of the directors. Within 7 days you send a copy to everyone with an interest in the company. Companies House publishes a notice in The Gazette and, if nobody objects, the company is struck off and dissolved, usually about 90 days after applying.",
  },
  {
    q: "What do you need from us to close the company?",
    a: "Three things. First, the company authentication code from Companies House. Second, a personal code for each director, received after verifying their identity with Companies House; we can arrange verification for £74 per person. Third, approval from the directors and people with significant control (PSCs) to close the company. A majority of the directors then e-sign the application. For an LLP, all the designated members sign instead.",
  },
  {
    q: "How much does it cost to dissolve a company?",
    a: "Companies House charges £13 to apply online. Our price is £199 all-in, which includes that fee, an eligibility review, the board resolution, the DS01 application and the notices to interested parties. No VAT is added.",
  },
  {
    q: "Is dissolving the same as striking off?",
    a: "In everyday use, yes. Voluntary strike-off is the process; dissolution is the result. Liquidation is a different, formal process run by a licensed insolvency practitioner. It is used for insolvent companies, and also for solvent ones through a members’ voluntary liquidation.",
  },
  {
    q: "Who can apply for strike-off?",
    a: "A company that has not traded, sold stock, changed its name or done anything other than close down in the last 3 months, and that is not in legal proceedings, liquidation or a formal arrangement with creditors. Use the eligibility check on this page.",
  },
  {
    q: "Who must be told about the application?",
    a: "Within 7 days of applying, a copy must go to everyone with an interest in the company: shareholders, creditors, employees, pension fund managers or trustees, and any directors who did not sign. Failing to notify them is an offence. We prepare these notices for you.",
  },
  {
    q: "How long does it take?",
    a: "Companies House publishes a first notice in The Gazette, then the company is usually dissolved about 2 months later if nobody objects. Allow about 90 days in total.",
  },
  {
    q: "What happens to money left in the company bank account?",
    a: "Close the account and deal with the company’s assets before applying. Anything still owned by the company when it is dissolved passes to the Crown, including cash in its bank account.",
  },
  {
    q: "Do I need final accounts and a tax return?",
    a: "HMRC must be told and the company’s final Corporation Tax position settled. Depending on when it stopped trading, final accounts and a Company Tax Return may be needed. Our accounting partner can prepare them; dormant accounts start from £249.",
  },
  {
    q: "Can I dissolve a company with debts?",
    a: "Not by voluntary strike-off if it cannot pay them. Creditors, including HMRC, can object and stop the process. An insolvent company needs a formal insolvency procedure through a licensed insolvency practitioner.",
  },
  {
    q: "Can I stop the process once it has started?",
    a: "Yes. Directors can withdraw the application with form DS02, for example if the company starts trading again. Companies House also suspends the process if a valid objection is received.",
  },
  {
    q: "Can a dissolved company be restored?",
    a: "Yes. Creditors and others can apply for a dissolved company to be restored to the register, which is why it must be closed down properly first.",
  },
  {
    q: "Do you dissolve LLPs?",
    a: "Yes. LLPs use their own strike-off form, signed by a majority of the members, and follow the same process.",
  },
  {
    q: "Can non-resident directors close their company with you?",
    a: "Yes. Everything is done by email and e-signature, wherever the directors live.",
  },
] as const;
