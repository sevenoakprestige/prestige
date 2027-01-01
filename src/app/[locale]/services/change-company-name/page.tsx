import CompanyNameChangeClient from "./name-change-client";
import CompanyNameChangePageFr from "./page-fr";

export default async function CompanyNameChangePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "fr") {
    return <CompanyNameChangePageFr />;
  }
  return <CompanyNameChangeClient />;
}
