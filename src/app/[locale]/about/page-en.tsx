import { AboutView, type AboutViewContent } from "./about-view";

const CONTENT: AboutViewContent = {
  isFr: false,
  homeHref: "/",
  homeLabel: "Home",
  backLabel: "Back to Home",
  pricingHref: "/#packages",
  whatsAppHref:
    "https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%2C%20I%20would%20like%20to%20discuss%20my%20UK%20company%20setup.",
  eyebrow: "About Seven Oak Prestige",
  title: "UK Company Formation Built Around International Founders",
  lead1:
    "Seven Oak Prestige Ltd helps international entrepreneurs establish and maintain UK companies with clear guidance, secure onboarding and practical support beyond incorporation.",
  lead2:
    "From company formation and UK address services to Companies House compliance and banking readiness, we help you understand what is required, what happens next and where third-party approval still applies.",
  primaryCta: "Discuss on WhatsApp",
  secondaryCta: "View Formation Packages",
  trustItems: [
    ["UK-Registered Company", "Seven Oak Prestige Ltd · Company No. 16903092"],
    ["London Registered Office", "124 City Road, London EC1V 2NX"],
    ["ICO Registered", "Registration No. ZC181349"],
    [
      "International Founder Support",
      "Remote onboarding for eligible overseas clients",
    ],
  ],
  limitsEyebrow: "Transparency matters",
  limitsTitle: "What We Will Never Promise You",
  limitsLead:
    "A professional adviser should tell you where its responsibility ends.",
  limits: [
    [
      "Companies House approval",
      "Final incorporation decisions remain with Companies House.",
    ],
    [
      "Bank or fintech approval",
      "Banks, EMIs and payment providers make their own KYC, eligibility and risk decisions.",
    ],
    [
      "Tax, legal or regulatory outcomes",
      "These depend on the client’s circumstances and may require assessment by an appropriately qualified professional.",
    ],
    [
      "Immigration outcomes",
      "UK company ownership does not itself provide residence or work rights.",
    ],
  ],
  quote:
    "“Our commitment is not to promise every outcome. It is to prepare your case professionally, communicate clearly and tell you when specialist advice is required.”",
  whyEyebrow: "Why Seven Oak exists",
  whyTitle: "Incorporation Is the Beginning, Not the Whole Setup",
  whyLead:
    "Registering a UK company can be straightforward. Building a structure that is usable afterwards is where international founders often need more support.",
  whyParagraphs: [
    "Identity verification, a suitable UK address, Companies House correspondence, banking eligibility, tax registrations and ongoing compliance can all become important after incorporation.",
    "Seven Oak Prestige was built to help founders understand not only how to register a UK company, but what must happen afterwards.",
  ],
  whyClosing:
    "We do not believe in selling an incorporation and leaving the founder to work out the rest alone.",
  audiencesEyebrow: "Who we support",
  audiencesTitle: "Built for International Business Owners",
  audiencesLead:
    "Seven Oak Prestige supports entrepreneurs and overseas businesses establishing a genuine UK company for commercial purposes.",
  audiences: [
    [
      "International founders",
      "Setting up their first UK limited company while continuing to live overseas.",
    ],
    [
      "Established overseas businesses",
      "Creating a UK subsidiary or UK presence as part of international expansion.",
    ],
    [
      "E-commerce and digital businesses",
      "Needing a UK company, address infrastructure and banking readiness.",
    ],
    [
      "Consultants, agencies and technology companies",
      "Establishing a professional UK structure for international business.",
    ],
    [
      "Founders with more complex profiles",
      "Where residence, ownership or documentation requires more careful preparation before applying.",
    ],
  ],
  audiencesNote:
    "Every case is assessed on its actual facts. Residence, nationality, business activity, ownership and documentation can affect which services and providers are available.",
  diffEyebrow: "More than an online formation form",
  diffTitle: "A More Considered Way to Establish Your UK Company",
  differentiators: [
    [
      "Human review before filing",
      "Your incorporation details are reviewed before submission, helping identify inconsistencies that automated formation portals may miss.",
    ],
    [
      "Built around non-resident founders",
      "Our process is designed around overseas documents, remote onboarding, international ownership and banking-readiness issues.",
    ],
    [
      "Clear pricing before commitment",
      "Our formation packages and year-two address renewal fees are published upfront so you can understand the commercial commitment before purchasing.",
    ],
    [
      "Banking readiness, not banking promises",
      "We help eligible clients prepare and apply for suitable business banking or fintech solutions. Final decisions always remain with the provider.",
    ],
  ],
  pricingInlineLabel: "View formation packages.",
  founderEyebrow: "Founder-led",
  founderTitle: "Human Support, Not an Anonymous Portal",
  founderLead:
    "Seven Oak Prestige operates with a hands-on, founder-led approach rather than as an anonymous automated formation platform.",
  founderParagraphs: [
    "Our clients receive direct guidance throughout onboarding, incorporation and the agreed post-incorporation services.",
    "Where we can assist directly, we do.",
    "Where a matter requires specialist accounting, legal, tax or immigration expertise, we make that distinction clearly rather than pretending one provider can legitimately do everything.",
  ],
  founderCta: "Ask Our Team About Your Setup",
  processEyebrow: "How we work",
  processTitle: "A Clear Process From Enquiry to Incorporation",
  process: [
    [
      "Understand the proposed business",
      "We establish the founder profile, business activity, ownership and services required.",
    ],
    [
      "Select the appropriate setup",
      "You choose the formation package and any additional services relevant to your case.",
    ],
    [
      "Complete secure onboarding",
      "Identity, address and company information are collected through the appropriate onboarding and verification process.",
    ],
    [
      "Adviser review",
      "We review the information and resolve material inconsistencies before filing.",
    ],
    [
      "Incorporation",
      "Once the required checks are complete, the application is prepared and submitted to Companies House.",
    ],
    [
      "Post-incorporation support",
      "Depending on your package and requirements, we can assist with address services, documentation, banking readiness and other agreed services.",
    ],
  ],
  caseEyebrow: "A real international founder case",
  caseTitle: "UK Company Formation From Overseas",
  caseRows: [
    [
      "Situation",
      "An international founder residing overseas required a UK company for a digital business without travelling to the UK.",
    ],
    [
      "Challenge",
      "Remote onboarding, review of overseas residence documentation and preparation of a consistent company structure.",
    ],
    [
      "Our role",
      "KYC and document support, company structure, Companies House submission and post-incorporation banking readiness.",
    ],
    [
      "Result",
      "The company was successfully incorporated once the required information and verification were complete.",
    ],
  ],
  caseDisclaimer:
    "Individual circumstances and processing times vary. Companies House and third-party providers retain their own approval and processing responsibilities.",
  ctaEyebrow: "Ready when you are",
  ctaTitle: "Start With a UK Company Setup You Understand",
  ctaLead:
    "Whether you are forming your first UK company or establishing a UK presence for an existing overseas business, we can help you understand the process, select the appropriate services and complete the setup remotely.",
  ctaSecondary: "Compare Formation Packages",
  ctaBullets: [
    "No UK travel required for standard eligible formations",
    "Companies House filing included in every formation package",
    "Clear year-two address pricing",
    "Human support throughout onboarding",
  ],
};

export default function AboutPageEn() {
  return <AboutView content={CONTENT} />;
}
