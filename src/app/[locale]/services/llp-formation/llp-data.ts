export type LlpPlanId = "Starter" | "Prestige" | "Elite";

export const LLP_PAGE_URL =
  "https://www.sevenoakprestige.com/services/llp-formation";
export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

export const LLP_PRICES: Record<LlpPlanId, number> = {
  Starter: 199,
  Prestige: 299,
  Elite: 399,
};

export const LLP_CH_FEE = 100;
export const LLP_IDV_PRICE = 74;
export const LLP_BANK_PRICE = 300;
export const LLP_SA_PRICE = 35;

export const LLP_HERO_BENEFITS = [
  "£100 Companies House fee included, no VAT added",
  "Members verified without the GOV.UK app",
  "London registered office and member service address with Prestige",
  "Usually registered within 24–48 hours of checks",
  "Draft LLP agreement with Prestige and Elite",
  "Two refund promises, in writing",
] as const;

export const LLP_HERO_CARD_ITEMS = [
  "LLP registered at Companies House",
  "Two or more members, at least two designated",
  "Digital certificate and LLP documents",
  "Adviser review before we file",
] as const;

export const LLP_KEY_FACTS = [
  { value: "£199", label: "LLP fee included, no VAT" },
  { value: "2+ members", label: "individuals or companies" },
  { value: "24–48 h", label: "usual registration time" },
] as const;

export const LLP_PLANS: Array<{
  id: LlpPlanId;
  name: string;
  lead: string;
  price: number;
  featured?: boolean;
  badge?: string;
  features: string[];
}> = [
  {
    id: "Starter",
    name: "Starter",
    lead: "For partners who already have a UK registered office.",
    price: 199,
    features: [
      "LLP registration at Companies House",
      "£100 Companies House fee included",
      "Digital certificate and LLP documents",
      "Adviser review before we file",
      "Filing deadline reminders",
    ],
  },
  {
    id: "Prestige",
    name: "Prestige",
    lead: "Everything an LLP run from abroad needs in London.",
    price: 299,
    featured: true,
    badge: "Most chosen by partners abroad",
    features: [
      "Everything in Starter",
      "London registered office, 12 months",
      "Service address for one member, 12 months",
      "Draft LLP agreement, editable Word file",
      "Official post scanned and emailed",
    ],
  },
  {
    id: "Elite",
    name: "Elite",
    lead: "Full set-up support for international partners.",
    price: 399,
    features: [
      "Everything in Prestige",
      "Virtual business address, 12 months",
      "Identity verification for one member",
      "Banking readiness for your members’ countries",
      "Everything handled by one adviser",
    ],
  },
];

export const LLP_ELITE_BREAKDOWN = [
  { label: "LLP registration, fee included", value: "£199" },
  { label: "London registered office, 12 months", value: "£59" },
  { label: "Member service address, 12 months", value: "£35" },
  { label: "Virtual business address, 12 months", value: "£150" },
  { label: "Identity verification, one member", value: "£74" },
  { label: "Banking readiness preparation", value: "£300" },
  { label: "Standard draft LLP agreement", value: "Included" },
] as const;

export const FATF_BLACK_LIST = ["North Korea", "Iran", "Myanmar"] as const;

export const FATF_GREY_LIST = [
  "Angola",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Cameroon",
  "Haiti",
  "Iraq",
  "Kenya",
  "Kuwait",
  "Lao PDR",
  "Lebanon",
  "Nepal",
  "Papua New Guinea",
  "South Sudan",
  "Syria",
  "Venezuela",
  "Vietnam",
  "Virgin Islands (UK)",
  "Yemen",
] as const;

export const LLP_COUNTRIES =
  "Afghanistan,Albania,Algeria,Andorra,Angola,Argentina,Armenia,Australia,Austria,Azerbaijan,Bahamas,Bahrain,Bangladesh,Barbados,Belarus,Belgium,Belize,Benin,Bhutan,Bolivia,Bosnia and Herzegovina,Botswana,Brazil,Brunei,Bulgaria,Burkina Faso,Burundi,Cambodia,Cameroon,Canada,Cape Verde,Central African Republic,Chad,Chile,China,Colombia,Comoros,Congo,Costa Rica,Côte d’Ivoire,Croatia,Cuba,Cyprus,Czech Republic,Democratic Republic of the Congo,Denmark,Djibouti,Dominica,Dominican Republic,Ecuador,Egypt,El Salvador,Equatorial Guinea,Eritrea,Estonia,Eswatini,Ethiopia,Fiji,Finland,France,Gabon,Gambia,Georgia,Germany,Ghana,Greece,Grenada,Guatemala,Guinea,Guinea-Bissau,Guyana,Haiti,Honduras,Hong Kong,Hungary,Iceland,India,Indonesia,Iran,Iraq,Ireland,Israel,Italy,Jamaica,Japan,Jordan,Kazakhstan,Kenya,Kosovo,Kuwait,Kyrgyzstan,Lao PDR,Latvia,Lebanon,Lesotho,Liberia,Libya,Liechtenstein,Lithuania,Luxembourg,Macau,Madagascar,Malawi,Malaysia,Maldives,Mali,Malta,Mauritania,Mauritius,Mexico,Moldova,Monaco,Mongolia,Montenegro,Morocco,Mozambique,Myanmar,Namibia,Nepal,Netherlands,New Zealand,Nicaragua,Niger,Nigeria,North Korea,North Macedonia,Norway,Oman,Pakistan,Palestine,Panama,Papua New Guinea,Paraguay,Peru,Philippines,Poland,Portugal,Qatar,Romania,Russia,Rwanda,Saint Lucia,Samoa,San Marino,Saudi Arabia,Senegal,Serbia,Seychelles,Sierra Leone,Singapore,Slovakia,Slovenia,Somalia,South Africa,South Korea,South Sudan,Spain,Sri Lanka,Sudan,Suriname,Sweden,Switzerland,Syria,Taiwan,Tajikistan,Tanzania,Thailand,Timor-Leste,Togo,Trinidad and Tobago,Tunisia,Turkey,Turkmenistan,Uganda,Ukraine,United Arab Emirates,United Kingdom,United States,Uruguay,Uzbekistan,Vanuatu,Venezuela,Vietnam,Virgin Islands (UK),Yemen,Zambia,Zimbabwe".split(
    ","
  );

export const LLP_RECEIVE_GROUPS = [
  {
    title: "Registration",
    items: [
      "LLP registered at Companies House",
      "Members and designated members filed",
      "People with significant control recorded",
      "£100 statutory fee paid for you",
    ],
  },
  {
    title: "Documents",
    items: [
      "Certificate of incorporation",
      "Companies House registration details",
      "Company authentication code",
      "Draft LLP agreement (Prestige and Elite)",
    ],
  },
  {
    title: "London addresses",
    items: [
      "Registered office (Prestige and Elite)",
      "Service address for one member",
      "Business address for your website (Elite)",
      "Official post scanned and emailed",
    ],
  },
  {
    title: "After registration",
    items: [
      "Banking readiness (Elite)",
      "Filing deadline reminders",
      "Accounts and tax returns on request",
      "One adviser on WhatsApp and email",
    ],
  },
] as const;

export const LLP_FIT_LLP = [
  "Two or more partners will share the profits",
  "You want each partner taxed on their own share",
  "You run a professional or advisory practice",
  "Every member’s countries are outside the FATF lists",
] as const;

export const LLP_FIT_LTD = [
  "You are a single founder",
  "You plan to bring in investors or issue shares",
  "A member’s nationality or residence is on a FATF list",
  "You prefer the company itself to pay Corporation Tax",
] as const;

export const LLP_HOW_IT_WORKS = [
  {
    step: "1",
    title: "Choose and pay",
    body: "Pick your package and pay securely. It takes two minutes.",
  },
  {
    step: "2",
    title: "Checks and verification",
    body: "Each member completes identity and compliance checks through a secure link.",
  },
  {
    step: "3",
    title: "We file",
    body: "We prepare and submit your registration. Usually registered within 24–48 hours of checks.",
  },
  {
    step: "4",
    title: "You are ready",
    body: "Your certificate and documents arrive by email, with your next deadlines.",
  },
] as const;

export const LLP_GUARANTEES = [
  {
    title: "Our checks decline a member? Full refund.",
    body: "If we cannot accept your LLP after our identity and compliance checks, we refund your payment in full.",
  },
  {
    title: "Changed your mind before filing? Full refund.",
    body: "Cancel any time before we submit your registration to Companies House and we refund your payment in full.",
  },
] as const;

export const LLP_REVIEWS = [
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

export const LLP_FAQS = [
  {
    q: "What is an LLP?",
    a: "A limited liability partnership is a UK legal entity owned and run by its members. It has the flexibility of a partnership with the protection of a company: the LLP itself signs contracts and owns assets, and each member’s liability is normally limited to what they agreed to contribute.",
  },
  {
    q: "How many members does an LLP need?",
    a: "At least two. At least two members must also be designated members, who are responsible for the LLP’s filings with Companies House. With two members, both are designated. Members can be individuals or companies.",
  },
  {
    q: "Can LLP members live outside the UK?",
    a: "Yes. Members can live anywhere and the whole process is online. Under our LLP acceptance policy, we do not form an LLP when any member is a national of, or lives in, a country on the FATF black or grey list. A UK limited company may still be possible after an individual compliance assessment.",
  },
  {
    q: "How much does an LLP cost in total for two members?",
    a: "Starter is £199, Prestige £299 and Elite £399, each including the £100 Companies House fee, with no VAT added. Each individual member also verifies their identity: £74 per member through us, or £0 for members who already have a Companies House personal code. Elite includes one verification, so Elite for two members with no codes is £473.",
  },
  {
    q: "Do we need an LLP agreement?",
    a: "It is not required to register an LLP, but it is strongly recommended. Without one, default rules apply, such as profits being shared equally. Prestige and Elite include a standard draft LLP agreement covering profit shares, decisions and members joining or leaving. You receive it as an editable Word document by email once your LLP is registered, ready to adapt and sign. If you need bespoke terms, we quote separately.",
  },
  {
    q: "Do members need to verify their identity?",
    a: "Yes. Every individual member must verify with Companies House and receive a personal code; corporate members are assessed separately. Members can verify free on GOV.UK if the app works for them. Or we arrange it through an authorised partner: no app, passports with or without a chip. Codes often arrive within minutes and typically within one working day. Members who already have a code pay nothing extra.",
  },
  {
    q: "How is an LLP taxed?",
    a: "A trading LLP is generally tax-transparent: the LLP itself does not usually pay Corporation Tax, and each member is taxed on their share of the profits, depending on where they live and whether they are an individual or a company. Each year the LLP files accounts and a confirmation statement with Companies House and a partnership tax return with HMRC. Members living abroad should also take advice in their own country.",
  },
  {
    q: "Can an LLP open a business bank account?",
    a: "Yes, but no provider guarantees an account. UK high-street banks usually expect UK-resident members, so partners abroad generally open an account with an electronic money institution. Elite includes banking readiness preparation matched to your members’ countries.",
  },
  {
    q: "How long does registration take?",
    a: "Usually 24 to 48 hours once our checks are complete and every member is verified. Your certificate of incorporation arrives by email.",
  },
  {
    q: "What will we pay after the first year?",
    a: "Two kinds of cost. First, the addresses you keep: registered office £59, service address £35 per member and virtual business address £150 a year, no VAT added. Second, the LLP’s legal filings: annual accounts and the confirmation statement at Companies House, and the partnership tax return at HMRC. These apply to every LLP. Our accounting team can handle all of them, from £699 a year.",
  },
] as const;
