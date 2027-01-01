import CompanyDissolutionClient from "./dissolution-client";
import CompanyDissolutionPageFr from "./page-fr";

export default async function CompanyDissolutionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "fr") {
    return <CompanyDissolutionPageFr />;
  }
  return <CompanyDissolutionClient />;
}
