import UKSubsidiaryClient from "./subsidiary-client";
import UKSubsidiaryPageFr from "./page-fr";

export default async function UKSubsidiaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return locale === "fr" ? <UKSubsidiaryPageFr /> : <UKSubsidiaryClient />;
}
