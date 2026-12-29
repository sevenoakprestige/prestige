import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";
  const path = "/services/confirmation-statement";
  const canonical = isFr
    ? `https://www.sevenoakprestige.com/fr${path}`
    : `https://www.sevenoakprestige.com${path}`;

  const title = "Confirmation Statement Filing Service | £100, Fee Included";
  const description =
    "We prepare and file your Companies House confirmation statement for £100, including the £50 filing fee, no VAT. Filed within 3 working days, or next working day with Express.";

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

export default function ConfirmationStatementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
