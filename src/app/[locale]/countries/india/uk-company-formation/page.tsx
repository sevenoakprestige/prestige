import type { Metadata } from "next";
import { getExchangeRate } from "@/lib/getExchangeRate";
import IndiaPageClient from "./IndiaPageClient";

const PATH = "/countries/india/uk-company-formation";
const TITLE = "UK Company Registration from India | From £299";
const DESCRIPTION =
  "Register a UK limited company from India, fully online. £299 or £399, Companies House fee included, no VAT added. London address, identity check and banking support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `https://www.sevenoakprestige.com${PATH}`,
    languages: {
      "en-IN": `https://www.sevenoakprestige.com${PATH}`,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://www.sevenoakprestige.com${PATH}`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function IndiaCountryPage() {
  let inrRate = 112;
  try {
    const rate = await getExchangeRate("GBP", "INR");
    if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) {
      inrRate = rate;
    }
  } catch {
    inrRate = 112;
  }

  return <IndiaPageClient inrRate={inrRate} />;
}
