import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";
  const path = "/services/uk-subsidiary-formation";
  const canonical = isFr
    ? `https://www.sevenoakprestige.com/fr${path}`
    : `https://www.sevenoakprestige.com${path}`;

  const title = "UK Subsidiary Company Formation | £599 Complete Package";
  const description =
    "Set up a wholly-owned UK subsidiary of your overseas company. £599 complete package: Companies House fee, bespoke articles, ID verification and London address for 12 months.";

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

export default function UKSubsidiaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
