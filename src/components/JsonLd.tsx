export default function JsonLd() {
  const BASE = "https://www.sevenoakprestige.com";

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    url: BASE,
    name: "Seven Oak Prestige",
    description:
      "UK company formation, London registered addresses, accounting, VAT/EORI registration and corporate compliance for UK and international founders.",
    inLanguage: ["en-GB", "fr-FR", "de-DE", "ar"],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BASE}/#service`,
    name: "Seven Oak Prestige",
    image: `${BASE}/assets/logo/seven-oak-og.png`,
    url: BASE,
    telephone: "+447447488755",
    email: "contact@sevenoakprestige.com",
    areaServed: "Worldwide",
    priceRange: "£35–£2,199",
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
    availableLanguage: [
      { "@type": "Language", name: "English", alternateName: "en" },
      { "@type": "Language", name: "French", alternateName: "fr" },
      { "@type": "Language", name: "German", alternateName: "de" },
      { "@type": "Language", name: "Arabic", alternateName: "ar" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "UK Company Formation & Compliance Services",
      itemListElement: [
        {
          "@type": "Offer",
          price: "199",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "UK Company Formation — Starter",
            url: `${BASE}/services/uk-company-formation-for-non-residents`,
          },
        },
        {
          "@type": "Offer",
          price: "299",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "UK Company Formation — Prestige",
            url: `${BASE}/services/uk-company-formation-for-non-residents`,
          },
        },
        {
          "@type": "Offer",
          price: "399",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "UK Company Formation — Elite",
            url: `${BASE}/services/uk-company-formation-for-non-residents`,
          },
        },
        {
          "@type": "Offer",
          price: "59",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "London Registered Office Address (per year)",
            url: `${BASE}/services/registered-office-service`,
          },
        },
        {
          "@type": "Offer",
          price: "35",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "Director Service Address (per year)",
            url: `${BASE}/services/director-service-address`,
          },
        },
        {
          "@type": "Offer",
          price: "150",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "Virtual Business Address (per year)",
            url: `${BASE}/services/virtual-business-address`,
          },
        },
        {
          "@type": "Offer",
          price: "74",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "Companies House Identity Verification Assistance",
            url: `${BASE}/services/companies-house-identity-verification`,
          },
        },
        {
          "@type": "Offer",
          price: "144",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "UK VAT Registration",
            url: `${BASE}/services/vat-registration-uk`,
          },
        },
        {
          "@type": "Offer",
          price: "60",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "UK GB EORI Registration",
            url: `${BASE}/services/eori-registration-uk`,
          },
        },
        {
          "@type": "Offer",
          price: "699",
          priceCurrency: "GBP",
          itemOffered: {
            "@type": "Service",
            name: "UK Accounting for Non-Residents (Essential, per year)",
            url: `${BASE}/services/uk-accounting-non-residents`,
          },
        },
      ],
    },
    sameAs: [BASE, "https://www.linkedin.com/company/sevenoakprestige"],
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE}/#organization`,
    name: "Seven Oak Prestige Ltd",
    legalName: "SEVEN OAK PRESTIGE LTD",
    url: BASE,
    logo: `${BASE}/assets/logo/seven-oak-emblem-square.png`,
    description:
      "Seven Oak Prestige Ltd specialises in remote UK company formation, London address services, accounting, VAT/EORI registration, and Companies House compliance for UK and international founders. Banking and payment-provider approvals are decided independently by each provider.",
    taxID: "16903092",
    identifier: [
      {
        "@type": "PropertyValue",
        name: "Companies House Number",
        value: "16903092",
      },
      {
        "@type": "PropertyValue",
        name: "ICO Registration",
        value: "ZC181349",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+447447488755",
      email: "contact@sevenoakprestige.com",
      contactType: "customer service",
      availableLanguage: [
        { "@type": "Language", name: "English" },
        { "@type": "Language", name: "French", alternateName: "Français" },
      ],
      url: `${BASE}/contact`,
    },
    sameAs: [
      "https://www.linkedin.com/company/sevenoakprestige",
      "https://find-and-update.company-information.service.gov.uk/company/16903092",
    ],
    knowsAbout: [
      "UK Company Formation",
      "UK Company Formation for Non-Residents",
      "UK LLP Formation",
      "UK Subsidiary Formation",
      "UK Shelf Companies",
      "UK Nominee Director Service",
      "London Registered Office Address",
      "Director Service Address",
      "Virtual Business Address London",
      "Companies House Identity Verification Assistance",
      "Confirmation Statement (CS01) Filing",
      "Company Name Change (NM01)",
      "Company Dissolution (DS01)",
      "ICO Data Protection Registration",
      "UK VAT Registration",
      "UK EORI Registration",
      "NETP Overseas UK VAT & EORI Registration",
      "Commodity Code Classification (UK Trade Tariff)",
      "UK Accounting for Non-Residents",
      "UK Business Banking & EMI Application Readiness",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </>
  );
}
