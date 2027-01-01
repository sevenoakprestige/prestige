import CommodityCodeClient from "./commodity-client";
import CommodityCodePageFr from "./page-fr";

export default async function CommodityCodePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "fr") {
    return <CommodityCodePageFr />;
  }
  return <CommodityCodeClient />;
}
