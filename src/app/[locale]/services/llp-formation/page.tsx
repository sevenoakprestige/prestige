import LlpFormationClient from "./llp-client";
import LlpFormationPageFr from "./page-fr";

export default async function LlpFormationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "fr") {
    return <LlpFormationPageFr />;
  }
  return <LlpFormationClient />;
}
