import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";
  const path = "/services/ico-registration";
  const canonical = isFr
    ? `https://www.sevenoakprestige.com/fr${path}`
    : `https://www.sevenoakprestige.com${path}`;

  const title = "ICO Registration Service UK | £94, ICO Fee Included";
  const description =
    "Register your UK company with the ICO for £94, with the ICO fee included and no VAT added. We check, apply and email your certificate. Directors worldwide.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: isFr ? "fr_FR" : "en_GB",
      images: [
        {
          url: "https://www.sevenoakprestige.com/seven-oak-logo-stacked-dark.png",
        },
      ],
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

export default function IcoRegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
