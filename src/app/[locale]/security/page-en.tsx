import { SecurityView, type SecurityPageContent } from "./security-view";

const CONTENT: SecurityPageContent = {
  homeHref: "/",
  homeLabel: "Home",
  backLabel: "Back to Home",
  eyebrow: "Trust & Security",
  title: "How we protect your data — and how you can verify us.",
  lead: "We do not display badges or certifications we have not earned. Instead, this page sets out exactly what we do, so you can judge for yourself.",
  verifyLinks: [
    {
      label: "Companies House record",
      href: "https://find-and-update.company-information.service.gov.uk/company/16903092",
    },
    {
      label: "GOV.UK IDV guidance",
      href: "https://www.gov.uk/guidance/verifying-your-identity-for-companies-house",
    },
    {
      label: "ICO register search",
      href: "https://ico.org.uk/ESDWebPages/Search",
    },
  ],
  practicesEyebrow: "Security practices",
  practicesTitle: "Plainly stated, with nothing overclaimed.",
  practices: [
    {
      title: "Encryption in transit and at rest",
      body: "The site and our client channels are served over HTTPS/TLS, and documents you send us are stored encrypted at rest by our hosting and storage providers.",
    },
    {
      title: "Access control",
      body: "Client files are accessible only to the advisers working on your engagement, on individual accounts with two-factor authentication enabled.",
    },
    {
      title: "Secure hosting",
      body: "We rely on established UK/EU cloud infrastructure providers rather than self-managed servers, and we do not store payment card data — card payments are processed directly by Stripe.",
    },
    {
      title: "Backups and deletion",
      body: "Records are backed up regularly. AML records are kept for five years after our relationship ends, as UK law requires; other documents are deleted on request or once no longer needed.",
    },
    {
      title: "Incident response",
      body: "If a data incident affected your information, we would investigate, contain it, notify affected clients, and report to the ICO where the law requires it.",
    },
  ],
  regulatoryEyebrow: "Regulatory position",
  regulatoryTitle: "The rules we work under, in plain English.",
  regulatory: [
    {
      title: "Companies House",
      body: "Companies House is the UK registrar of companies. Every incorporation we prepare is filed into that official framework, and your company record is publicly verifiable once registered.",
    },
    {
      title: "Economic Crime and Corporate Transparency Act (ECCTA)",
      body: "ECCTA introduced stricter identity-verification and transparency duties for UK companies, their directors and people with significant control. We prepare every engagement to meet these requirements as they apply to you.",
    },
    {
      title: "Who prepares and files your company",
      body: "Seven Oak Prestige prepares and submits your incorporation to Companies House. Your matter stays with one named adviser — there is no hand-off to an anonymous intermediary — and every filing is made in line with Companies House requirements.",
    },
    {
      title: "Anti-money laundering (AML)",
      body: "UK AML rules require us to identify and verify every client and beneficial owner before a company is formed. This protects you as much as it protects the register — it is the reason we cannot skip document checks.",
    },
  ],
  idvEyebrow: "Identity verification",
  idvTitle: "How we verify your identity.",
  idvSteps: [
    {
      title: "You submit your documents",
      body: "A valid passport or national ID, plus your residential address details.",
    },
    {
      title: "Onfido or Credas verifies them",
      body: "We use our KYC and AML verification partners, Onfido and Credas, to check the document and match it to you. Which partner is used depends on your document type and country.",
    },
    {
      title: "Verification is recorded for your filing",
      body: "We use the verified result for the Companies House filing we prepare on your behalf, and keep it in our AML records.",
    },
  ],
  privacyEyebrow: "Privacy & data protection",
  privacyTitle: "Your data is used for your filing — nothing else.",
  privacyBody:
    "Seven Oak Prestige Ltd is the data controller for the information you give us and is registered with the UK Information Commissioner's Office as a data controller; our registration reference is available on request. We process personal data under UK GDPR and the Data Protection Act 2018. We do not sell your data and we do not use it for third-party marketing.",
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Data Protection & AML", href: "/data-protection" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export default function SecurityPageEn() {
  return <SecurityView content={CONTENT} />;
}
