"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Globe2,
  MessageCircle,
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  XCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  BrandIcon,
  Heading,
  Metric,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { CrossBorderFlowAnimation } from "@/components/ds/TrustAnimations";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { buildWhatsAppUrl } from "@/components/home/home-data";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GOOGLE_REVIEWS_URL } from "./overseas-vat-data";

const OVERSEAS_VAT_PAGE_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/uk-vat-eori-registration-overseas-companies";

const WA_BASE_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite immatriculer ma société étrangère à la TVA et/ou obtenir un numéro EORI au Royaume-Uni."
);

const HERO_BENEFITS_FR = [
  "Aucune société ni dirigeant britannique requis",
  "TVA et EORI coordonnés ensemble",
  "Suivi et réponses aux questions de HMRC",
  "Comptabilité de TVA reportée (PVA) expliquée",
  "Tarifs forfaitaires affichés à l’avance",
  "Accompagnement en français et en anglais",
] as const;

const WHO_FOR_FR = [
  {
    title: "Vendeurs Amazon et marketplaces",
    description:
      "Vous stockez des marchandises dans des centres britanniques (comme Amazon FBA) et vendez à des acheteurs au Royaume-Uni.",
  },
  {
    title: "Boutiques Shopify et vente directe",
    description:
      "Vous vendez directement aux clients britanniques depuis un stock situé au Royaume-Uni ou en DDP (droits acquittés).",
  },
  {
    title: "Importateurs et grossistes",
    description:
      "Vous importez des marchandises en Grande-Bretagne et approvisionnez des clients professionnels britanniques.",
  },
  {
    title: "Fabricants et marques",
    description:
      "Vous livrez des distributeurs ou détaillants britanniques depuis un stock détenu au Royaume-Uni.",
  },
] as const;

const RULES_ONE_MINUTE_FR = [
  {
    title: "Aucun seuil de TVA",
    description:
      "Le seuil de £90 000 ne concerne que les entreprises établies au Royaume-Uni. Les vendeurs étrangers doivent normalement s’immatriculer dans les 30 jours suivant leur première vente taxable.",
  },
  {
    title: "Pas besoin de société britannique",
    description:
      "HMRC vous enregistre à votre adresse principale à l’étranger : une domiciliation virtuelle au Royaume-Uni ne vous rend pas établi au Royaume-Uni.",
  },
  {
    title: "TVA et EORI ont deux rôles distincts",
    description:
      "Le numéro de TVA sert à facturer et récupérer la TVA britannique. L’EORI GB vous identifie auprès des douanes britanniques à la frontière.",
  },
  {
    title: "Protégez votre trésorerie avec la PVA",
    description:
      "La comptabilité de TVA reportée (Postponed VAT Accounting) permet de déclarer la TVA à l’importation sur votre déclaration de TVA plutôt que de la payer d’avance au port.",
  },
  {
    title: "Recours à un représentant en douane",
    description:
      "Les entreprises étrangères ont généralement besoin d’un représentant en douane britannique pour soumettre les déclarations d’importation.",
  },
  {
    title: "Marketplaces vs ventes directes",
    description:
      "Amazon gère généralement la TVA sur les ventes B2C depuis un stock britannique. Les ventes directes sur Shopify exigent normalement votre propre déclaration de TVA.",
  },
] as const;

const VAT_VS_EORI_FR = [
  {
    feature: "Utilité",
    vat: "Facturer et récupérer la TVA britannique",
    eori: "Faire passer les marchandises en douane",
  },
  {
    feature: "Format",
    vat: "GB 123 4567 89",
    eori: "GB 123456789000",
  },
  {
    feature: "Délivré par",
    vat: "HMRC",
    eori: "HMRC",
  },
  {
    feature: "Délai habituel",
    vat: "Plusieurs semaines",
    eori: "Immédiat à 5 jours ouvrés",
  },
  {
    feature: "Requis pour vendre depuis un stock UK",
    vat: "Oui",
    eori: "Pas à lui seul",
  },
  {
    feature: "Requis pour importer des marchandises",
    vat: "Pour la TVA à l’importation",
    eori: "Oui",
  },
  {
    feature: "Récupérer la TVA à l’importation",
    vat: "Oui, selon les règles normales",
    eori: "Non",
  },
] as const;

const TYPICAL_CASES_FR = [
  {
    title: "Marque européenne sur Shopify & Amazon",
    setup:
      "Expédie du stock en gros vers un entrepôt logistique au Royaume-Uni et vend à la fois sur Shopify et Amazon UK.",
    need: "TVA britannique dès la première vente Shopify, EORI GB, représentant en douane et comptabilité de TVA reportée (PVA).",
  },
  {
    title: "Marque de mode française",
    setup:
      "Stocke ses vêtements dans un entrepôt britannique et vend directement aux clients britanniques via son propre site.",
    need: "TVA britannique dès la première vente au Royaume-Uni, EORI GB et agent en douane utilisant la PVA.",
  },
  {
    title: "Vendeur chinois Amazon FBA",
    setup:
      "Importe des accessoires vers des centres Amazon britanniques pour des ventes aux particuliers au Royaume-Uni.",
    need: "Agent en douane, EORI GB et généralement immatriculation à la TVA britannique pour déclarer la TVA à l’importation.",
  },
  {
    title: "Fournisseur indien de machines",
    setup: "Fournit des équipements industriels à des distributeurs britanniques.",
    need: "Dépend de l’Incoterm : en livraison droits acquittés (DDP), il faut un numéro de TVA, un EORI et un agent en douane.",
  },
] as const;

const PRICING_PACKAGES_FR = [
  {
    id: "vat",
    title: "Immatriculation TVA britannique",
    price: "£499",
    badge: null as string | null,
    summary: "Forfait unique",
    features: [
      "Vérification d’éligibilité de la société étrangère",
      "Calcul de la date d’immatriculation appropriée",
      "Préparation et dépôt de la demande",
      "Réponses aux questions de suivi de HMRC",
      "Livraison du numéro et du certificat de TVA",
      "Conseils clairs pour la première déclaration",
    ],
    cta: "Lancer l’immatriculation TVA",
  },
  {
    id: "bundle",
    title: "Pack TVA & EORI Royaume-Uni",
    price: "£599",
    badge: "Recommandé · Économisez £49",
    summary: "Pour les sociétés qui importent et vendent au Royaume-Uni",
    features: [
      "Tout ce qui est inclus dans l’immatriculation TVA",
      "Enregistrement EORI GB inclus",
      "Coordination des deux demandes ensemble",
      "Instructions pour la comptabilité de TVA reportée (PVA)",
      "Une seule équipe dédiée pour les deux numéros",
    ],
    cta: "Lancer TVA & EORI",
  },
  {
    id: "eori",
    title: "Enregistrement EORI GB",
    price: "£149",
    badge: null as string | null,
    summary: "Forfait unique",
    features: [
      "Vérification d’éligibilité à l’EORI GB",
      "Préparation et dépôt de la demande",
      "Réponses aux questions de suivi de HMRC",
      "Confirmation de votre numéro EORI",
    ],
    cta: "Lancer l’enregistrement EORI",
  },
] as const;

const HOW_IT_WORKS_FR = [
  {
    step: "01",
    title: "Choisissez et réglez en ligne",
    description:
      "Sélectionnez la TVA, l’EORI ou le pack à £599. Vous recevez un accès sécurisé au portail et un court questionnaire.",
  },
  {
    step: "02",
    title: "Transmettez vos documents",
    description:
      "Extrait de registre, pièce d’identité et justificatif de domicile du dirigeant, ainsi que les détails de votre activité et lieu de stockage.",
  },
  {
    step: "03",
    title: "Nous vérifions et déposons",
    description:
      "Nous confirmons la date effective d’immatriculation, préparons le dossier et le soumettons à HMRC.",
  },
  {
    step: "04",
    title: "Numéros délivrés",
    description:
      "Nous répondons aux questions de HMRC et vous transmettons votre EORI, votre numéro de TVA, votre certificat et les étapes suivantes.",
  },
] as const;

const HMRC_CHECKLIST_FR = [
  {
    title: "Votre société",
    description:
      "Extrait de registre, numéro d’immatriculation, adresse à l’étranger, numéro fiscal/TVA local et coordonnées bancaires.",
  },
  {
    title: "Votre dirigeant",
    description:
      "Passeport valide, justificatif de domicile et coordonnées de la personne autorisée.",
  },
  {
    title: "Votre activité",
    description:
      "Produits vendus, canaux de vente (Amazon, Shopify, gros) et chiffre d’affaires prévisionnel au Royaume-Uni.",
  },
  {
    title: "Vos dates",
    description:
      "Date de la première vente au Royaume-Uni (réalisée ou prévue) — elle détermine la date d’immatriculation.",
  },
  {
    title: "Vos marchandises",
    description:
      "Origine des marchandises, entrepôt/centre logistique britannique et coordonnées du représentant en douane.",
  },
  {
    title: "Preuves d’activité",
    description:
      "Contrats, factures, bons de commande ou captures d’écran de marketplace si HMRC les demande.",
  },
] as const;

const INCLUDED_ITEMS_FR = [
  "Vérification d’éligibilité en tant qu’entreprise étrangère non établie (NETP)",
  "Calcul de la date effective d’immatriculation",
  "Préparation et dépôt des demandes de TVA et/ou d’EORI",
  "Réponses aux demandes de précision de HMRC pendant l’examen",
  "Instructions PVA (comptabilité de TVA reportée) pour votre agent en douane",
  "Numéros d’immatriculation, certificat et prochaines étapes de conformité",
] as const;

const NOT_INCLUDED_ITEMS_FR = [
  "Déclarations de TVA périodiques (disponibles séparément)",
  "Déclarations en douane et honoraires d’agent en douane",
  "Représentant fiscal solidairement responsable si HMRC l’impose",
  "TVA rétroactive, pénalités ou contentieux avec HMRC",
  "Garantie d’approbation ou de délai de traitement par HMRC",
] as const;

const OVERSEAS_VAT_FAQS_FR = [
  {
    q: "Une société basée hors du Royaume-Uni peut-elle s’immatriculer à la TVA britannique ?",
    a: "Oui. HMRC la qualifie de non-established taxable person (NETP). Votre société existante s’immatricule sous son propre nom à son adresse à l’étranger : aucune société, aucun dirigeant ni bureau britannique n’est requis.",
  },
  {
    q: "Existe-t-il un seuil de TVA pour les sociétés étrangères ?",
    a: "Non. Le seuil de £90 000 s’applique uniquement aux entreprises établies au Royaume-Uni. Les sociétés étrangères doivent généralement s’immatriculer dans les 30 jours suivant leur première vente taxable au Royaume-Uni, sauf exception.",
  },
  {
    q: "Quelle est la différence entre un numéro de TVA et un numéro EORI ?",
    a: "Le numéro de TVA sert à facturer et récupérer la TVA britannique. Le numéro EORI GB identifie votre entreprise auprès des douanes britanniques lors de l’importation. La plupart des vendeurs importateurs ont besoin des deux.",
  },
  {
    q: "Combien coûte l’immatriculation ?",
    a: "Tarifs forfaitaires uniques : £499 pour l’immatriculation à la TVA britannique, £149 pour l’EORI GB, ou £599 pour les deux ensemble (économie de £49).",
  },
  {
    q: "Combien de temps prend HMRC ?",
    a: "Un EORI GB est souvent délivré immédiatement (ou sous 5 jours ouvrés en cas de contrôle). L’immatriculation TVA d’une société étrangère prend généralement plusieurs semaines ; HMRC demande d’attendre 40 jours ouvrés avant toute relance.",
  },
  {
    q: "Ai-je besoin d’une adresse ou d’un compte bancaire britannique ?",
    a: "Aucune adresse ni compte bancaire britannique n’est requis pour l’immatriculation. HMRC vous enregistre à votre adresse commerciale principale à l’étranger.",
  },
  {
    q: "Je vends sur Amazon FBA — dois-je quand même m’immatriculer ?",
    a: "Amazon gère généralement la TVA sur les ventes B2C depuis un stock britannique, mais l’importation du stock déclenche toujours de la TVA à l’importation et nécessite un EORI GB et généralement un numéro de TVA britannique pour utiliser la TVA reportée (PVA). Nous vérifions d’abord votre configuration exacte.",
  },
  {
    q: "Qu’est-ce qui change si je vends aussi sur Shopify ?",
    a: "Les ventes directes à des clients britanniques depuis un stock situé au Royaume-Uni vous obligent normalement à facturer et déclarer vous-même la TVA britannique. Nous analysons chaque canal de vente séparément.",
  },
  {
    q: "Qu’est-ce que la comptabilité de TVA reportée (PVA) ?",
    a: "La PVA (Postponed VAT Accounting) permet aux entreprises assujetties de déclarer et généralement récupérer la TVA à l’importation sur leur déclaration de TVA plutôt que de la payer d’avance à la frontière. Votre agent en douane doit recevoir l’instruction de l’appliquer.",
  },
  {
    q: "Vais-je payer des droits de douane sur mes marchandises ?",
    a: "Possiblement. Les droits de douane sont distincts de la TVA et dépendent du code douanier de chaque produit, de son origine et d’éventuels accords commerciaux préférentiels. La PVA couvre uniquement la TVA à l’importation, pas les droits de douane.",
  },
  {
    q: "Ai-je besoin d’un agent en douane britannique ?",
    a: "Généralement oui. Une société étrangère a besoin d’un représentant en douane britannique pour soumettre les déclarations d’importation. Nous ne sommes pas agent en douane, mais nous veillons à ce que vos numéros et instructions soient prêts pour lui.",
  },
  {
    q: "Quelle est la différence entre un agent TVA et un représentant fiscal ?",
    a: "Un agent TVA agit en votre nom auprès de HMRC, mais votre société reste responsable de sa TVA. Un représentant fiscal est solidairement responsable avec vous de la TVA britannique. La plupart des sociétés étrangères n’ont besoin que d’un agent, mais HMRC peut exiger un représentant dans certains cas, notamment pour les pays sans accord de coopération fiscale avec le Royaume-Uni. Nous vous l’indiquons dès le départ si cela s’applique à votre pays.",
  },
  {
    q: "Qui dépose mes déclarations de TVA après l’immatriculation ?",
    a: "Votre société reste responsable de ses déclarations de TVA britanniques, généralement trimestrielles et déposées via un logiciel compatible Making Tax Digital. Les déclarations ne sont pas incluses dans le forfait d’immatriculation, mais nous pouvons organiser un suivi TVA continu.",
  },
  {
    q: "Créer une société britannique permettrait-il d’éviter ces règles ?",
    a: "Pas nécessairement. Une société britannique entièrement pilotée depuis l’étranger peut toujours être considérée comme non établie pour la TVA. Créer une UK Ltd est pertinent si vous prévoyez d’embaucher, de signer des contrats locaux ou d’ouvrir un compte bancaire britannique — pas pour contourner les règles de TVA.",
  },
] as const;

function buildSchemasFr() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Immatriculation TVA & EORI au Royaume-Uni pour sociétés étrangères",
      serviceType: "Immatriculation TVA britannique NETP et EORI GB",
      url: OVERSEAS_VAT_PAGE_URL_FR,
      description:
        "Immatriculation à la TVA britannique et à l’EORI GB pour les sociétés étrangères (NETP) sans créer de société au Royaume-Uni. Forfaits : TVA £499, EORI £149, pack £599.",
      areaServed: "Worldwide",
      provider: {
        "@type": "Organization",
        name: "Seven Oak Prestige",
        url: "https://www.sevenoakprestige.com/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "124 City Road",
          addressLocality: "London",
          postalCode: "EC1V 2NX",
          addressCountry: "GB",
        },
        sameAs: [
          "https://www.linkedin.com/company/sevenoakprestige/",
          GOOGLE_REVIEWS_URL,
        ],
      },
      offers: {
        "@type": "Offer",
        price: "499",
        priceCurrency: "GBP",
        url: OVERSEAS_VAT_PAGE_URL_FR,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: OVERSEAS_VAT_FAQS_FR.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ];
}

export default function OverseasVatPageFr() {
  const schemas = React.useMemo(() => buildSchemasFr(), []);

  return (
    <div className="min-h-screen bg-background">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Services", href: "/fr#services" },
              { label: "TVA & EORI pour sociétés étrangères" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Aucune société UK requise · NETP · TVA & EORI GB
                </span>
                <Heading as="h1" variant="display-md">
                  Immatriculation TVA & EORI au Royaume-Uni{" "}
                  <span>pour sociétés étrangères.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Vous importez des marchandises ou vendez depuis un stock au
                  Royaume-Uni ? Immatriculez votre société existante sous son
                  propre nom. Nous gérons les deux demandes auprès de HMRC, les
                  questions de suivi et la mise en place de la{" "}
                  <strong className="font-label text-foreground">
                    comptabilité de TVA reportée (PVA)
                  </strong>
                  .
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS_FR.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-white"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href="#pricing">
                    <span>Voir les tarifs et commencer</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={WA_BASE_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Nous écrire sur WhatsApp</span>
                  </a>
                </Button>
              </div>

              <div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Noté Excellent sur Google, lire nos avis"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-foreground transition-colors duration-state-change hover:border-white/40"
                >
                  <GoogleLogo className="size-5" />
                  <span className="font-label text-label-md font-semibold">
                    Excellent
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-0.5 text-white"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        strokeWidth={1.75}
                        className="size-3.5 fill-white text-white"
                      />
                    ))}
                  </span>
                  <span className="border-s border-white/20 ps-2.5 font-body text-label-sm text-ivory/80">
                    Avis Google
                  </span>
                  <ArrowUpRight
                    strokeWidth={1.75}
                    className="size-4 text-white"
                  />
                </a>
              </div>
            </div>

            {/* White bundle card inside Forest hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow">Pack recommandé</span>
                    <Badge variant="forest">Économisez £49</Badge>
                  </div>
                  <CardTitle className="font-headline text-headline-sm">
                    Pack TVA & EORI Royaume-Uni
                  </CardTitle>
                  <CardDescription>
                    Pour les sociétés basées hors du Royaume-Uni
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Vérification d’éligibilité de la société étrangère",
                      "Immatriculation à la TVA britannique",
                      "Enregistrement EORI GB (si éligible)",
                      "Réponses aux questions de suivi de HMRC",
                      "Guide de mise en place de la PVA",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-3 border-b border-border pb-2 font-body text-body-sm last:border-b-0 last:pb-0"
                      >
                        <span className="text-foreground">{item}</span>
                        <Badge variant="forest" className="shrink-0">
                          Inclus
                        </Badge>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="flex items-baseline justify-between">
                    <Text as="span" variant="label-md" muted>
                      Forfait unique total
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £599
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={buildWhatsAppUrl(
                        "Bonjour l’équipe Seven Oak Prestige, je souhaite souscrire au pack TVA & EORI Royaume-Uni à £599 pour ma société étrangère."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Démarrer mon immatriculation
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Besoin d’un seul numéro ? TVA £499 ou EORI £149.
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric
              value="Seuil £0"
              label="Pour les vendeurs étrangers au Royaume-Uni"
            />
            <Metric
              value="30 jours"
              label="Pour s’immatriculer dès la 1re vente UK"
            />
            <Metric
              value="Sans UK Ltd"
              label="Utilisez votre société existante"
            />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Consulter les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Who this is for */}
        <Section id="who-for" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="À qui s’adresse ce service"
              title="Vous vendez au Royaume-Uni. Votre société est basée à l’étranger."
              description="Conçu pour les entreprises enregistrées dans l’UE, en Chine, en Turquie, aux États-Unis, au Moyen-Orient ou ailleurs sans établissement au Royaume-Uni."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {WHO_FOR_FR.map((item, idx) => {
                const Icon = [Package, ShoppingBag, Truck, Building2][idx];
                return (
                  <Card key={item.title} className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed />
                      <CardTitle className="text-title-md">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {item.description}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Rules in one minute */}
        <Section id="rules" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Les règles en une minute"
              title="Ce que tout vendeur étranger doit savoir."
              description="HMRC désigne une entreprise sans établissement au Royaume-Uni sous le terme de non-established taxable person (NETP)."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {RULES_ONE_MINUTE_FR.map((rule) => (
                <Card key={rule.title} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{rule.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {rule.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — VAT vs EORI table */}
        <Section id="compare" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="TVA ou EORI ?"
              title="Deux numéros, deux rôles distincts."
              description="La plupart des sociétés étrangères qui importent et vendent des marchandises au Royaume-Uni ont besoin des deux."
            />
            <CrossBorderFlowAnimation locale="fr" variant="overseas" />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Caractéristique</TableHead>
                    <TableHead className="text-primary">
                      Numéro de TVA UK
                    </TableHead>
                    <TableHead>Numéro EORI GB</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {VAT_VS_EORI_FR.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-mono text-mono-sm text-primary">
                        {row.vat}
                      </TableCell>
                      <TableCell className="font-mono text-mono-sm text-foreground">
                        {row.eori}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Typical cases */}
        <Section id="cases" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Cas typiques"
              title="Ce dont les entreprises étrangères ont habituellement besoin."
              description="Exemples illustratifs — chaque dossier est vérifié individuellement."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {TYPICAL_CASES_FR.map((c) => (
                <Card key={c.title}>
                  <CardHeader className="gap-gutter-xs">
                    <div className="flex items-center gap-gutter-sm">
                      <BrandIcon icon={Globe2} framed size="sm" />
                      <CardTitle className="text-title-md">{c.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    <Text variant="body-sm" muted>
                      {c.setup}
                    </Text>
                    <Text variant="body-sm">
                      <strong className="font-label">
                        Généralement requis :
                      </strong>{" "}
                      {c.need}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 7. White — Pricing packages */}
        <Section id="pricing" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Tarifs forfaitaires"
              title="Choisissez votre immatriculation."
              description="Forfaits uniques affichés à l’avance. Remboursement intégral si votre dossier ne passe pas notre contrôle de conformité."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {PRICING_PACKAGES_FR.map((pkg) => {
                const isBundle = pkg.id === "bundle";
                return (
                  <Card
                    key={pkg.id}
                    variant={isBundle ? "selected" : "elevated"}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                        {pkg.badge && (
                          <Badge variant="forest" className="w-fit">
                            {pkg.badge}
                          </Badge>
                        )}
                        <CardTitle>{pkg.title}</CardTitle>
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                            {pkg.price}
                          </span>
                          <Text as="span" variant="body-sm" muted>
                            paiement unique
                          </Text>
                        </div>
                        <CardDescription>{pkg.summary}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="flex flex-col gap-2.5">
                          {pkg.features.map((f) => (
                            <li
                              key={f}
                              className="flex items-start gap-2 font-body text-body-sm text-foreground"
                            >
                              <Check
                                strokeWidth={1.75}
                                className="mt-0.5 size-4 shrink-0 text-primary"
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </div>
                    <CardFooter>
                      <Button
                        asChild
                        variant={isBundle ? "default" : "outline"}
                        size="lg"
                        className="w-full"
                      >
                        <a
                          href={buildWhatsAppUrl(
                            `Bonjour l’équipe Seven Oak Prestige, je souhaite le forfait ${pkg.title} (${pkg.price}) pour ma société étrangère.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {pkg.cta}
                          <ArrowRight strokeWidth={1.75} />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 8. Ivory — How it works & HMRC Checklist */}
        <Section id="how-it-works" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Du paiement à l’obtention des numéros."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_FR.map((item) => (
                <Card key={item.step} className="h-full">
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {item.step}
                    </Badge>
                    <CardTitle className="text-title-md">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {item.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>

            <SectionHeader
              eyebrow="Pièces à préparer"
              title="Les informations demandées par HMRC."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {HMRC_CHECKLIST_FR.map((item) => (
                <Card key={item.title}>
                  <CardHeader>
                    <CardTitle className="text-title-md">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {item.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 9. White — Scope */}
        <Section id="scope" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Périmètre"
              title="Ce qui est inclus, et ce qui ne l’est pas."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <BrandIcon icon={ShieldCheck} framed size="sm" />
                    <CardTitle>Inclus</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {INCLUDED_ITEMS_FR.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                      >
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card variant="ivory">
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <FileCheck2
                      strokeWidth={1.75}
                      className="size-5 text-muted-foreground"
                    />
                    <CardTitle>Non inclus</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {NOT_INCLUDED_ITEMS_FR.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-body-sm text-muted-foreground"
                      >
                        <XCircle
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 10. Ivory — After registration */}
        <Section id="after" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Après l’immatriculation"
              title="Restez en conformité une fois enregistré."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Déclarations de TVA trimestrielles",
                  desc: "Déposées dans les délais via un logiciel compatible Making Tax Digital.",
                },
                {
                  title: "Rapprochement TVA à l’import",
                  desc: "Relevés de TVA reportée (PVA) rapprochés proprement de vos déclarations.",
                },
                {
                  title: "Codes douaniers et droits",
                  desc: "Codes tarifaires britanniques à 8/10 chiffres vérifiés pour vos expéditions.",
                  href: "/fr/services/commodity-code-classification",
                },
                {
                  title: "Mises à jour et radiation",
                  desc: "Notification des changements à HMRC ou clôture propre de votre numéro de TVA.",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader>
                      <CardTitle className="text-title-md">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {item.desc}
                      </Text>
                    </CardContent>
                  </div>
                  {item.href && (
                    <CardFooter>
                      <Button asChild variant="outline" size="sm">
                        <Link href={item.href}>
                          En savoir plus
                          <ArrowRight strokeWidth={1.75} />
                        </Link>
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 11. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  TVA et EORI pour sociétés étrangères : vos questions.
                </Heading>
                <Text variant="body-md" muted>
                  Réponses claires sur les règles NETP, les seuils, Amazon FBA,
                  Shopify et la comptabilité de TVA reportée.
                </Text>
                <Text variant="body-sm" muted className="pt-2">
                  Seven Oak Prestige prépare et suit vos demandes
                  d’immatriculation. HMRC décide seul d’enregistrer votre
                  entreprise et des délais de traitement. Ce contenu ne
                  constitue pas un conseil fiscal ou douanier pour vos
                  transactions spécifiques.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {OVERSEAS_VAT_FAQS_FR.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={WA_BASE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  Posez votre question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 12. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Vendez au Royaume-Uni avec les bons numéros dès le premier jour.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              TVA £499, EORI £149, ou £599 pour les deux ensemble. Indiquez-nous
              ce que vous vendez et où votre stock est entreposé.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Voir les tarifs et commencer
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={WA_BASE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  Nous écrire sur WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
