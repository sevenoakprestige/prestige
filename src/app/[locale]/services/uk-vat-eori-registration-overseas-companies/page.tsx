import OverseasVatClient from "./overseas-vat-client";
import OverseasVatPageFr from "./page-fr";

export default async function OverseasVatPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "fr") {
    return <OverseasVatPageFr />;
  }
  return <OverseasVatClient />;
}
