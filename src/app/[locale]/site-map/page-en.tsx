import { SitemapView, type SitemapViewContent } from "./sitemap-view";

const CONTENT: SitemapViewContent = {
  homeHref: "/",
  homeLabel: "Home",
  backLabel: "Back to Home",
  eyebrow: "Directory",
  title: "Site Map",
  lead: "Browse our complete directory of services, country guides, resources, and legal pages.",
  pagesLabel: "Pages Indexed",
  pageSingular: "page",
  pagePlural: "pages",
  xmlTitle: "Looking for the XML Sitemap?",
  xmlDescription: "For search engines and crawlers",
  sections: [
    {
      title: "Formation & Structure",
      icon: "building",
      description:
        "Register your UK limited company, LLP, subsidiary or acquire a ready-made structure",
      links: [
        {
          name: "UK Company Formation for Non-Residents",
          href: "/services/uk-company-formation-for-non-residents",
          description:
            "Remote UK limited company incorporation, UK address options & onboarding from £199",
        },
        {
          name: "UK LLP Formation",
          href: "/services/llp-formation",
          description:
            "Register a UK Limited Liability Partnership from £199, £100 fee included",
        },
        {
          name: "UK Subsidiary Formation",
          href: "/services/uk-subsidiary-formation",
          description:
            "Wholly-owned UK subsidiary package for £599, address included",
        },
        {
          name: "Buy a UK Shelf Company",
          href: "/services/buy-shelf-company-uk",
          description:
            "Aged clean-balance-sheet UK companies for immediate transfer",
        },
        {
          name: "UK Nominee Director Service",
          href: "/services/uk-nominee-director-service",
          description:
            "Professional resident nominee director and corporate governance",
        },
      ],
    },
    {
      title: "Business Address & Office",
      icon: "mapPin",
      description: "Authorised UK company, director & correspondence addresses",
      links: [
        {
          name: "Registered Office Address",
          href: "/services/registered-office-service",
          description:
            "Official UK address for Companies House & HMRC statutory post (£59/year)",
        },
        {
          name: "Director Service Address",
          href: "/services/director-service-address",
          description:
            "Public correspondence address for UK company directors (£35/year)",
        },
        {
          name: "Virtual Business Address",
          href: "/services/virtual-business-address",
          description:
            "London correspondence address for client & commercial post (£150/year)",
        },
      ],
    },
    {
      title: "Tax, VAT & Customs",
      icon: "calculator",
      description: "Year-end accounts, Corporation Tax, VAT & customs codes",
      links: [
        {
          name: "UK Accounting Services for Non-Residents",
          href: "/services/uk-accounting-non-residents",
          description:
            "Annual statutory accounts, CT600, bookkeeping & VAT from £699/year",
        },
        {
          name: "VAT Registration UK",
          href: "/services/vat-registration-uk",
          description: "HMRC VAT registration preparation, filing & guidance",
        },
        {
          name: "EORI Registration UK",
          href: "/services/eori-registration-uk",
          description: "GB EORI number application for UK customs, import & export",
        },
        {
          name: "UK VAT & EORI (Overseas Companies)",
          href: "/services/uk-vat-eori-registration-overseas-companies",
          description:
            "NETP UK VAT (£499) and GB EORI (£149) for overseas sellers — bundle £599",
        },
        {
          name: "Commodity Code Classification",
          href: "/services/commodity-code-classification",
          description: "UK customs tariff codes with written report from £79",
        },
      ],
    },
    {
      title: "Filings & Compliance",
      icon: "shield",
      description: "Ongoing UK statutory filings and registrations",
      links: [
        {
          name: "Companies House Identity Verification",
          href: "/services/companies-house-identity-verification",
          description:
            "Guided ACSP identity verification & personal code assistance (£74)",
        },
        {
          name: "Confirmation Statement (CS01)",
          href: "/services/confirmation-statement",
          description:
            "Companies House annual CS01 filing for £100, £50 fee included",
        },
        {
          name: "Company Name Change (NM01)",
          href: "/services/change-company-name",
          description:
            "Change your UK Ltd name for £100 all-in, Companies House fee included",
        },
        {
          name: "ICO Registration",
          href: "/services/ico-registration",
          description:
            "Register your UK company with the ICO for £94, fee included",
        },
        {
          name: "Company Dissolution (DS01)",
          href: "/services/company-dissolution",
          description: "Voluntary strike-off (DS01) for £199 all-in, fee included",
        },
      ],
    },
    {
      title: "Country Specific Formation",
      icon: "globe",
      description: "Tailored setup guides for international founders",
      links: [
        {
          name: "Global Jurisdictions Overview",
          href: "/countries",
          description: "Select your country of residence",
        },
        {
          name: "UK Company Formation from France",
          href: "/countries/france/uk-company-formation",
          description: "French remote setup guide & packages",
        },
        {
          name: "UK Company Formation from Germany",
          href: "/countries/germany/uk-company-formation",
          description: "German remote setup guide & packages for founders & GmbHs",
        },
        {
          name: "UK Company Formation from India",
          href: "/countries/india/uk-company-formation",
          description: "Remote UK setup guide for Indian founders",
        },
        {
          name: "UK Company Formation from Iraq",
          href: "/countries/iraq/uk-company-formation",
          description: "Arabic remote setup guide & packages for Iraqi founders",
        },
      ],
    },
    {
      title: "General",
      icon: "home",
      description: "Main site pages",
      links: [
        {
          name: "Homepage",
          href: "/",
          description: "Seven Oak Prestige — UK Company Formation Services",
        },
        {
          name: "About Us",
          href: "/about",
          description: "Our firm, standards, and international advisory team",
        },
        {
          name: "Partners Program",
          href: "/partners",
          description:
            "Referral, reseller, and white-label partnership opportunities",
        },
        {
          name: "Contact",
          href: "/contact",
          description: "Get in touch with our team",
        },
        {
          name: "Consultation",
          href: "/consultation",
          description: "Book a private strategic advisory session",
        },
      ],
    },
    {
      title: "Legal & Policies",
      icon: "scale",
      description: "Terms, privacy, security & refund policies",
      links: [
        {
          name: "Terms & Conditions",
          href: "/terms",
          description: "Our terms of service",
        },
        {
          name: "Privacy Policy",
          href: "/privacy",
          description: "How we handle your data under UK GDPR",
        },
        {
          name: "Refund Policy",
          href: "/refund",
          description: "Our refund and cancellation policy",
        },
        {
          name: "Trust & Security",
          href: "/security",
          description:
            "Our commitment to security, confidentiality & ICO compliance",
        },
      ],
    },
    {
      title: "Resources & Guides",
      icon: "newspaper",
      description: "Guides, assessments & articles",
      links: [
        {
          name: "Guides & Resources",
          href: "/resources/guides",
          description: "In-depth guides for UK company formation",
        },
        {
          name: "Banking Readiness Assessment",
          href: "/resources/uk-business-banking-readiness-assessment",
          description: "Evaluate your company's banking readiness",
        },
        {
          name: "Blog",
          href: "/blog",
          description: "Latest articles and guides on UK company formation",
        },
      ],
    },
  ],
};

export default function SitemapPageEn() {
  return <SitemapView content={CONTENT} />;
}
