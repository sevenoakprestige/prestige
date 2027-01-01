import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";
  const path = "/services/uk-vat-eori-registration-overseas-companies";
  const canonical = isFr
    ? `https://www.sevenoakprestige.com/fr${path}`
    : `https://www.sevenoakprestige.com${path}`;

  const title = "UK VAT & EORI Registration for Overseas Companies | £499";
  const description =
    "UK VAT and GB EORI registration for companies based outside the UK, with no UK company needed. Fixed fees: VAT £499, EORI £149, bundle £599. For Amazon, Shopify and importers.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: isFr ? "fr_FR" : "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical,
      languages: {
        en: `https://www.sevenoakprestige.com${path}`,
        fr: `https://www.sevenoakprestige.com/fr${path}`,
        "x-default": `https://www.sevenoakprestige.com${path}`,
      },
    },
  };
}

export default function OverseasVatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
