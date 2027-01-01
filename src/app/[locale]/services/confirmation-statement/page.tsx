import ConfirmationStatementClient from "./cs-client";
import ConfirmationStatementPageFr from "./page-fr";

export default async function ConfirmationStatementPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "fr") {
    return <ConfirmationStatementPageFr />;
  }
  return <ConfirmationStatementClient />;
}
