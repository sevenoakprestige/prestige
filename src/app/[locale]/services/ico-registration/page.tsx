import IcoRegistrationClient from "./ico-client";
import IcoRegistrationPageFr from "./page-fr";

export default async function IcoRegistrationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return locale === "fr" ? <IcoRegistrationPageFr /> : <IcoRegistrationClient />;
}
