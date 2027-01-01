import type { Metadata } from "next";

const URL_FR =
  "https://www.sevenoakprestige.com/countries/france/uk-company-formation";

export const metadata: Metadata = {
  title: {
    absolute:
      "Créer une société UK (Ltd) depuis la France | Seven Oak Prestige",
  },
  description:
    "Immatriculez votre société britannique (UK Ltd) depuis la France dès 199 £, frais Companies House de 100 £ inclus, sans TVA. Adresses à Londres, comptabilité et préparation bancaire.",
  alternates: {
    canonical: URL_FR,
    languages: {
      fr: URL_FR,
      "x-default": URL_FR,
    },
  },
  openGraph: {
    title: "Créer une société UK (Ltd) depuis la France | Seven Oak Prestige",
    description:
      "Immatriculez votre UK Ltd à distance depuis la France dès 199 £ tout compris, sans TVA. Siège social à Londres, vérification d'identité et préparation bancaire.",
    type: "website",
    url: URL_FR,
    locale: "fr_FR",
    images: [
      { url: "/assets/logo/seven-oak-og.png", width: 1200, height: 630 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Créer une société UK (Ltd) depuis la France | Seven Oak Prestige",
    description:
      "Créez votre UK Ltd depuis la France dès 199 £, frais officiels de 100 £ inclus.",
    images: ["/assets/logo/seven-oak-og.png"],
  },
};

export default function FranceCountryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
