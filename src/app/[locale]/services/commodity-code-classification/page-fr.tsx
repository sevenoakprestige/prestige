"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  Check,
  CheckCircle2,
  Cpu,
  FileCheck2,
  FlaskConical,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Shirt,
  Wrench,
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
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import { buildWhatsAppUrl } from "@/components/home/home-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  COMMODITY_PAGE_URL,
  type CommodityServiceKey,
  GOOGLE_REVIEWS_URL,
} from "./commodity-data";

const WA_BASE = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, j'ai besoin d'aide pour la classification tarifaire (code douanier) au Royaume-Uni."
);

const HERO_BENEFITS_FR = [
  "Codes à 10 chiffres (import) et 8 chiffres (export)",
  "Raisonnement écrit selon les règles tarifaires britanniques",
  "Droits de douane, TVA à l'import et restrictions vérifiés",
  "Demandes de renseignement tarifaire contraignant (RTC / ATR)",
  "Demandes de remboursement de droits trop perçus (C285)",
  "Véhicules modernes et voitures de collection pris en charge",
] as const;

const GOODS_CATEGORIES_FR = [
  {
    id: "vehicle",
    title: "Voitures, utilitaires et véhicules de collection",
    description:
      "Imports courants, classiques et véhicules de collection, pour lesquels le code évident est souvent erroné.",
    price: "£99 par véhicule · collection dès £199",
    cta: "Classer mon véhicule",
    serviceKey: "vehicle" as const,
  },
  {
    id: "ecommerce",
    title: "E-commerce et biens de consommation",
    description:
      "Stocks Amazon, Shopify et eBay — maison, accessoires, jouets et cadeaux — avant votre première expédition.",
    price: "À partir de £79 par produit",
    cta: "Classer mes produits",
    serviceKey: "products" as const,
  },
  {
    id: "electronics",
    title: "Électronique et matériel électrique",
    description:
      "Chargeurs, éclairages, gadgets, composants et appareils connectés multifonctions.",
    price: "Généralement complexe · dès £149",
    cta: "Classer mon matériel",
    serviceKey: "products" as const,
  },
  {
    id: "machinery",
    title: "Machines et pièces détachées",
    description:
      "Machines industrielles, pièces de rechange, outillage et composants destinés à d'autres équipements.",
    price: "Généralement complexe · dès £149",
    cta: "Classer mes machines",
    serviceKey: "products" as const,
  },
  {
    id: "fashion",
    title: "Mode et textiles",
    description:
      "Vêtements, chaussures, sacs et tissus, où la composition des fibres et le tissage ou tricotage déterminent le code.",
    price: "À partir de £79 par produit",
    cta: "Classer mes vêtements",
    serviceKey: "products" as const,
  },
  {
    id: "cosmetics",
    title: "Cosmétiques, alimentation et chimie",
    description:
      "Soins, compléments, produits alimentaires, boissons et mélanges, où les ingrédients et l'usage fixent le code.",
    price: "Généralement complexe · dès £149",
    cta: "Classer mes produits",
    serviceKey: "products" as const,
  },
] as const;

const CATEGORY_ICONS = {
  vehicle: Car,
  ecommerce: Package,
  electronics: Cpu,
  machinery: Wrench,
  fashion: Shirt,
  cosmetics: FlaskConical,
} as const;

const SERVICE_OPTIONS_FR: Array<{
  key: CommodityServiceKey;
  title: string;
  subtitle: string;
  priceLabel: string;
}> = [
  {
    key: "products",
    title: "Classer de nouveaux produits",
    subtitle: "Pour les marchandises non encore classées",
    priceLabel: "dès £79 par produit",
  },
  {
    key: "vehicle",
    title: "Classer un véhicule",
    subtitle: "Voitures, utilitaires, motos et collection",
    priceLabel: "dès £99 par véhicule",
  },
  {
    key: "review",
    title: "Vérifier des codes existants",
    subtitle: "Détectez les erreurs avant un contrôle HMRC",
    priceLabel: "à partir de £395",
  },
  {
    key: "ruling",
    title: "Advance Tariff Ruling",
    subtitle: "Décision juridiquement contraignante d'HMRC",
    priceLabel: "dès £249 par produit",
  },
  {
    key: "repayment",
    title: "Remboursement de droits",
    subtitle: "Vous avez trop payé sous un mauvais code ?",
    priceLabel: "sur devis individuel",
  },
];

const EXPLAINED_CARDS_FR = [
  {
    title: "Code SH vs code douanier",
    description:
      "Les 6 premiers chiffres forment le code SH mondial. Le Royaume-Uni ajoute des chiffres pour ses règles d'import et d'export.",
  },
  {
    title: "8 chiffres à l'export",
    description:
      "Les déclarations d'exportation britanniques utilisent les 8 premiers chiffres de votre code marchandise.",
  },
  {
    title: "10 chiffres à l'import",
    description:
      "Les déclarations d'importation exigent les 10 chiffres — les derniers peuvent modifier les mesures applicables.",
  },
  {
    title: "Ne vous fiez pas au code fournisseur",
    description:
      "Les codes venant de Chine, des États-Unis ou de l'UE ne correspondent au tarif britannique que sur 6 chiffres. L'importateur reste responsable.",
  },
  {
    title: "Des règles, pas des mots-clés",
    description:
      "Les biens sont classés selon la matière, la fonction et la fabrication d'après les règles légales du tarif britannique.",
  },
  {
    title: "Les codes évoluent",
    description:
      "HMRC ajoute, scinde et retire des codes régulièrement. Pensez à vérifier vos codes produits périodiquement.",
  },
] as const;

const REPORT_SECTIONS_FR = [
  {
    label: "Date d'évaluation",
    value: "Indiquée sur chaque rapport ; taux de droits et TVA vérifiés ce jour.",
  },
  {
    label: "Pays d'origine",
    value: "Bangladesh, selon les indications du client.",
  },
  {
    label: "Éléments examinés",
    value: "Description produit, étiquette de composition et photographies.",
  },
  {
    label: "Hypothèses",
    value: "Fondé sur le produit décrit. Tout changement de matière ou de design exige une nouvelle analyse.",
  },
  {
    label: "Règles appliquées",
    value: "RGI 1 pour la position, RGI 6 pour la sous-position.",
  },
  {
    label: "Pourquoi pas le chapitre 62 ?",
    value: "Le tissu est tricoté (maille), non tissé : le chapitre 62 est donc exclu.",
  },
  {
    label: "Droits de douane",
    value: "12 % taux pays tiers (0 % possible sous préférence tarifaire si les règles d'origine sont respectées).",
  },
  {
    label: "TVA à l'importation",
    value: "20 %. Les tailles enfants peuvent bénéficier du taux zéro au Royaume-Uni.",
  },
  {
    label: "Licences et restrictions",
    value: "Aucune identifiée à la date du rapport.",
  },
  {
    label: "Étape suivante",
    value: "En option : un Advance Tariff Ruling pour une sécurité juridique contraignante.",
  },
] as const;

const REPORT_BENEFITS_FR = [
  {
    title: "Codes complets à 8 et 10 chiffres",
    description: "Prêts pour votre transitaire ou vos propres déclarations.",
  },
  {
    title: "Raisonnement juridique clair",
    description: "Le cheminement tarifaire et les règles appliquées, documentés pour HMRC ou vos auditeurs.",
  },
  {
    title: "Alternatives écartées",
    description: "Explique pourquoi les positions concurrentes évidentes ne s'appliquent pas.",
  },
  {
    title: "Droits, TVA et préférences",
    description: "Taux en vigueur à la date du rapport et préférences tarifaires éligibles.",
  },
  {
    title: "Licences et contrôles signalés",
    description: "Quotas, droits antidumping ou contrôles de sécurité repérés avant l'expédition.",
  },
] as const;

const PROCESS_STEPS_FR = [
  {
    step: "01",
    title: "Choisissez et réglez en ligne",
    description:
      "Sélectionnez votre prestation et payez par carte, Apple Pay ou Google Pay. Les remboursements C285 sont d'abord chiffrés.",
  },
  {
    step: "02",
    title: "Transmettez les détails",
    description:
      "Remplissez notre court questionnaire avec photos, matières, fiches techniques ou fiches de données.",
  },
  {
    step: "03",
    title: "Classification spécialisée",
    description:
      "Nous appliquons les règles légales du tarif britannique, les notes de chapitre et les décisions publiées par HMRC.",
  },
  {
    step: "04",
    title: "Recevez votre rapport PDF",
    description:
      "Livré sous 3 jours ouvrés après réception de vos éléments, avec code, raisonnement, droits et TVA.",
  },
  {
    step: "05",
    title: "Suivi continu",
    description:
      "Nous répondons aux questions de votre transitaire et pouvons déposer un Advance Tariff Ruling si nécessaire.",
  },
] as const;

const WHAT_WE_NEED_FR = [
  "Ce qu'est le produit et comment il est utilisé",
  "Les matières utilisées, avec pourcentage en poids pour les mélanges",
  "Son fonctionnement (machines, appareils électriques et électroniques)",
  "Des photos du produit, des étiquettes et de l'emballage",
  "Une fiche technique ou de données (FDS pour les produits chimiques)",
  "Le pays d'origine et le code du fournisseur, si vous l'avez",
] as const;

const COMPARISON_ROWS_FR = [
  {
    feature: "Correspond au tarif britannique",
    supplier: "Sur 6 chiffres seulement",
    tool: "Simples suggestions, souvent multiples",
    sevenOak: "Code UK complet à 8 ou 10 chiffres",
  },
  {
    feature: "Règles légales appliquées",
    supplier: "Inconnu",
    tool: "Recherche par mots-clés",
    sevenOak: "Règles tarifaires et notes de chapitre",
  },
  {
    feature: "Raisonnement écrit",
    supplier: "Non",
    tool: "Non",
    sevenOak: "Oui — pour vos archives et HMRC",
  },
  {
    feature: "Droits, TVA et restrictions",
    supplier: "Non",
    tool: "Parfois",
    sevenOak: "Vérifiés et expliqués",
  },
  {
    feature: "Décisions et remboursements",
    supplier: "Non",
    tool: "Non",
    sevenOak: "Advance Tariff Rulings & demandes C285",
  },
] as const;

const COMMODITY_FAQS_FR = [
  {
    q: "Qu'est-ce qu'un code douanier (commodity code) ?",
    a: "C'est le numéro officiel qui identifie vos marchandises sur une déclaration en douane. Il détermine les droits de douane et la TVA à l'importation que vous payez, ainsi que les licences, quotas ou restrictions éventuels.",
  },
  {
    q: "Les codes douaniers et les codes SH sont-ils identiques ?",
    a: "Presque. Le code SH correspond aux 6 premiers chiffres utilisés dans le monde entier. Le Royaume-Uni ajoute des chiffres nationaux : 8 chiffres pour l'exportation et 10 chiffres pour l'importation.",
  },
  {
    q: "Puis-je me fier au code fourni par mon fournisseur ?",
    a: "Utilisez-le uniquement comme point de départ. Les codes de Chine, des États-Unis ou de l'UE ne correspondent au tarif britannique que sur 6 chiffres, et en tant qu'importateur vous restez juridiquement responsable du code déclaré.",
  },
  {
    q: "Que se passe-t-il si j'utilise le mauvais code ?",
    a: "Vous risquez de payer trop de droits pendant des années ou de recevoir des rappels rétroactifs et des pénalités d'HMRC. Un mauvais code peut aussi bloquer vos marchandises à la frontière ou faire manquer une licence obligatoire.",
  },
  {
    q: "Combien coûte une classification ?",
    a: "Les produits standards sont à £79 l'unité et les produits complexes à partir de £149, sans TVA ajoutée. Les véhicules courants sont à £99 et les véhicules de collection à partir de £199. Les audits démarrent à £395 (jusqu'à 10 codes) ou £795 (jusqu'à 25 codes). Les Advance Tariff Rulings sont à partir de £249 par produit. L'option Express majore le tarif de 50 %.",
  },
  {
    q: "Quelle différence entre un produit standard et un produit complexe ?",
    a: "Un produit standard comporte une matière principale ou une fonction claire (ex. tee-shirt en coton, mug en céramique). Un produit complexe combine plusieurs matières, de l'électronique, des machines, des pièces détachées, des coffrets, des produits chimiques, des cosmétiques ou de l'alimentaire.",
  },
  {
    q: "Pouvez-vous classer une voiture ou un véhicule de collection ?",
    a: "Oui. Les véhicules courants sont facturés £99 et les classiques à partir de £199. Certains véhicules anciens peuvent relever du chapitre 97 (pièces de collection), ce qui modifie les droits et la TVA. La notification NOVA, le dédouanement et l'immatriculation DVLA ne sont pas inclus.",
  },
  {
    q: "Puis-je récupérer des droits d'importation payés en trop ?",
    a: "Souvent oui, généralement dans un délai de 3 ans. Les demandes de remboursement (C285) sont chiffrées sur devis individuel après examen de votre MRN, de votre facture et de la preuve de paiement des droits.",
  },
  {
    q: "Qu'est-ce qu'un Advance Tariff Ruling ?",
    a: "C'est une décision juridiquement contraignante d'HMRC confirmant le code douanier de votre produit en Grande-Bretagne, généralement valable 3 ans. Vous devez d'abord disposer d'un numéro EORI GB — nous pouvons l'obtenir pour £60.",
  },
  {
    q: "Quel est le délai de livraison du rapport ?",
    a: "Sous 3 jours ouvrés après réception des détails de votre produit. L'option Express (+50 %) place votre commande en priorité devant la file standard.",
  },
  {
    q: "Effectuez-vous les déclarations en douane ?",
    a: "Non. Nous fournissons le code vérifié et son raisonnement écrit, prêts à être transmis à votre transitaire, commissionnaire en douane ou service interne.",
  },
  {
    q: "Mes informations produit restent-elles confidentielles ?",
    a: "Oui. Toutes vos fiches techniques, photos et coordonnées fournisseurs restent strictement confidentielles et ne sont jamais partagées sans votre accord.",
  },
] as const;

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Classification tarifaire et codes douaniers au Royaume-Uni",
      serviceType: "Classification de codes douaniers et tarif SH",
      url: `${COMMODITY_PAGE_URL.replace("/services/", "/fr/services/")}`,
      description:
        "Classification tarifaire et codes douaniers britanniques pour produits et véhicules. Rapport écrit avec codes à 8 chiffres (export) et 10 chiffres (import), raisonnement juridique, droits et TVA à partir de £79.",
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
        price: "79",
        priceCurrency: "GBP",
        url: `${COMMODITY_PAGE_URL.replace("/services/", "/fr/services/")}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COMMODITY_FAQS_FR.map((f) => ({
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

export default function CommodityCodePageFr() {
  const schemas = React.useMemo(() => buildSchemas(), []);

  // Code structure explorer
  const [explorerCode, setExplorerCode] = React.useState("9705100048");
  const cleanDigits = explorerCode.replace(/\D/g, "").slice(0, 10);

  // Order configurator
  const [service, setService] = React.useState<CommodityServiceKey>("products");
  const [stdQty, setStdQty] = React.useState(1);
  const [complexQty, setComplexQty] = React.useState(0);
  const [stdVehicleQty, setStdVehicleQty] = React.useState(1);
  const [classicVehicleQty, setClassicVehicleQty] = React.useState(0);
  const [reviewTier, setReviewTier] = React.useState<"10" | "25">("10");
  const [rulingQty, setRulingQty] = React.useState(1);
  const [express, setExpress] = React.useState(false);
  const [goodsDesc, setGoodsDesc] = React.useState("");
  const [movement, setMovement] = React.useState("import-gb");
  const [origin, setOrigin] = React.useState("");
  const [email, setEmail] = React.useState("");

  // Duty calculator
  const [customsValue, setCustomsValue] = React.useState("50000");
  const [currentRate, setCurrentRate] = React.useState("12");
  const [altRate, setAltRate] = React.useState("4");

  const dutyDiff = React.useMemo(() => {
    const val = Math.max(0, Number(customsValue) || 0);
    const c = Math.max(0, Number(currentRate) || 0);
    const a = Math.max(0, Number(altRate) || 0);
    return Math.round(val * (Math.abs(c - a) / 100));
  }, [customsValue, currentRate, altRate]);

  const subtotal = React.useMemo(() => {
    if (service === "products") return stdQty * 79 + complexQty * 149;
    if (service === "vehicle")
      return stdVehicleQty * 99 + classicVehicleQty * 199;
    if (service === "review") return reviewTier === "10" ? 395 : 795;
    if (service === "ruling") return rulingQty * 249;
    return 0;
  }, [
    service,
    stdQty,
    complexQty,
    stdVehicleQty,
    classicVehicleQty,
    reviewTier,
    rulingQty,
  ]);

  const total =
    express && service !== "repayment" ? Math.round(subtotal * 1.5) : subtotal;

  const orderWaUrl = React.useMemo(() => {
    const lines = [
      "Bonjour l'équipe Seven Oak Prestige, je souhaite commander une classification tarifaire (code douanier).",
      `Service : ${service}`,
      service !== "repayment"
        ? `Total estimé : £${total}${express ? " (Express)" : ""}`
        : "Devis demandé pour un remboursement de droits (C285)",
      `Flux : ${movement}`,
      goodsDesc ? `Marchandises : ${goodsDesc}` : "",
      origin ? `Origine : ${origin}` : "",
      email ? `E-mail : ${email}` : "",
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join("\n"));
  }, [service, total, express, movement, goodsDesc, origin, email]);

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
              { label: "Services", href: "/fr/#services" },
              { label: "Classification tarifaire" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Codes douaniers UK · Rapport écrit · Sans TVA
                </span>
                <Heading as="h1" variant="display-md">
                  Connaissez votre code douanier{" "}
                  <span className="text-white">avant d&apos;expédier.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Votre code marchandise détermine les droits de douane, la TVA
                  à l&apos;importation et les licences applicables. Nous classons
                  vos biens selon les règles tarifaires britanniques avec un
                  rapport écrit motivé,{" "}
                  <strong className="font-label text-foreground">
                    dès £79 par produit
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
                    <span>Classer mon produit</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Écrire sur WhatsApp</span>
                  </a>
                </Button>
              </div>
              <Text variant="body-sm" muted>
                Pour sociétés britanniques et dirigeants non-résidents · Suivi
                par e-mail et WhatsApp
              </Text>
            </div>

            {/* White card inside Forest hero: Code Structure Explorer */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Analyseur de code</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Décomposer un code douanier UK
                  </CardTitle>
                  <CardDescription>
                    Exemple : 9705 10 00 48 (Advance Tariff Ruling d&apos;HMRC).
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <FormField
                    id="commodity-explorer"
                    label="Saisissez un code (jusqu'à 10 chiffres)"
                  >
                    <Input
                      id="commodity-explorer"
                      value={explorerCode}
                      onChange={(e) => setExplorerCode(e.target.value)}
                      placeholder="ex. 9705 10 00 48"
                      className="font-mono tracking-wider tabular-nums"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-gutter-sm">
                    {[
                      {
                        label: "Chapitre · 2 chiffres",
                        desc: "Grande famille de marchandises",
                        digits: cleanDigits.slice(0, 2) || "—",
                      },
                      {
                        label: "Position · 4 chiffres",
                        desc: "Groupe de produits",
                        digits: cleanDigits.slice(0, 4) || "—",
                      },
                      {
                        label: "Sous-position SH · 6 chiffres",
                        desc: "Commune au niveau mondial",
                        digits: cleanDigits.slice(0, 6) || "—",
                      },
                      {
                        label: "Code export UK · 8 chiffres",
                        desc: "Déclarations d'exportation",
                        digits: cleanDigits.slice(0, 8) || "—",
                      },
                      {
                        label: "Code import UK · 10 chiffres",
                        desc: "Déclarations d'importation",
                        digits: cleanDigits.slice(0, 10) || "—",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary px-3 py-2"
                      >
                        <div>
                          <Text as="p" variant="label-sm">
                            {row.label}
                          </Text>
                          <Text as="p" variant="body-sm" muted>
                            {row.desc}
                          </Text>
                        </div>
                        <Badge variant="ghost" className="tabular-nums font-mono tabular-nums">
                          {row.digits}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£79" label="Par produit standard, sans TVA" />
            <Metric value="Par écrit" label="Raisonnement opposable à HMRC" />
            <Metric value="GB et NI" label="Règles tarifaires appliquées" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Goods we classify */}
        <Section id="goods" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Que souhaitez-vous importer ?"
              title="Classification pour tous types de marchandises."
              description="Chaque produit suit ses propres règles dans le tarif britannique. Sélectionnez votre catégorie pour commencer."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {GOODS_CATEGORIES_FR.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                return (
                  <Card
                    key={cat.id}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <CardHeader className="gap-gutter-sm">
                        <BrandIcon icon={Icon} framed />
                        <CardTitle className="text-title-md">
                          {cat.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Text variant="body-sm" muted>
                          {cat.description}
                        </Text>
                      </CardContent>
                    </div>
                    <CardFooter className="flex-col items-start gap-gutter-sm">
                      <Text
                        as="span"
                        variant="mono-sm"
                        className="tabular-nums text-primary"
                      >
                        {cat.price}
                      </Text>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setService(cat.serviceKey);
                          document
                            .getElementById("pricing")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        {cat.cta}
                        <ArrowRight strokeWidth={1.75} />
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Order Configurator */}
        <Section id="pricing" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Tarifs fixes · commande en ligne"
              title="Indiquez votre besoin. Obtenez le prix exact."
              description="Honoraires transparents sans TVA ajoutée. Après validation, nous vous envoyons un court questionnaire pour établir votre rapport."
            />

            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">
              <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                {/* Step 1: shadcn/ui RadioGroup + Card variants */}
                <div className="flex flex-col gap-gutter-sm">
                  <Text as="span" variant="label-md" className="text-primary">
                    1. De quoi avez-vous besoin ?
                  </Text>
                  <RadioGroup
                    value={service}
                    onValueChange={(val) =>
                      setService(val as CommodityServiceKey)
                    }
                    className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2"
                  >
                    {SERVICE_OPTIONS_FR.map((opt) => {
                      const selected = service === opt.key;
                      const id = `svc-${opt.key}`;
                      return (
                        <label
                          key={opt.key}
                          htmlFor={id}
                          className="cursor-pointer"
                        >
                          <Card
                            variant={selected ? "selected" : "interactive"}
                            className="h-full"
                          >
                            <CardContent className="flex items-start gap-gutter-sm p-gutter-md">
                              <RadioGroupItem
                                value={opt.key}
                                id={id}
                                className="mt-0.5 shrink-0"
                              />
                              <div className="flex flex-col gap-1">
                                <Text as="span" variant="label-md">
                                  {opt.title}
                                </Text>
                                <Text as="span" variant="body-sm" muted>
                                  {opt.subtitle}
                                </Text>
                                <Text
                                  as="span"
                                  variant="mono-sm"
                                  className="pt-1 tabular-nums text-primary"
                                >
                                  {opt.priceLabel}
                                </Text>
                              </div>
                            </CardContent>
                          </Card>
                        </label>
                      );
                    })}
                  </RadioGroup>
                </div>

                {/* Step 2: Quantities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-title-md">
                      2. Votre commande
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-gutter-sm">
                    {service === "products" && (
                      <>
                        <QtyRow
                          label="Produits standards"
                          sublabel="Une matière principale ou fonction simple · £79 unité"
                          value={stdQty}
                          onChange={setStdQty}
                        />
                        <QtyRow
                          label="Produits complexes"
                          sublabel="Électronique, machines, pièces, mélanges, lots, cosmétiques · £149 unité"
                          value={complexQty}
                          onChange={setComplexQty}
                        />
                      </>
                    )}
                    {service === "vehicle" && (
                      <>
                        <QtyRow
                          label="Véhicules courants"
                          sublabel="Voitures, utilitaires et motos · £99 unité"
                          value={stdVehicleQty}
                          onChange={setStdVehicleQty}
                        />
                        <QtyRow
                          label="Véhicules de collection ou spéciaux"
                          sublabel="Modèles classiques ou modifiés · £199 unité"
                          value={classicVehicleQty}
                          onChange={setClassicVehicleQty}
                        />
                      </>
                    )}
                    {service === "review" && (
                      <div className="flex flex-wrap gap-gutter-sm">
                        <Button
                          type="button"
                          variant={reviewTier === "10" ? "default" : "outline"}
                          onClick={() => setReviewTier("10")}
                        >
                          Jusqu&apos;à 10 codes · £395
                        </Button>
                        <Button
                          type="button"
                          variant={reviewTier === "25" ? "default" : "outline"}
                          onClick={() => setReviewTier("25")}
                        >
                          Jusqu&apos;à 25 codes · £795
                        </Button>
                      </div>
                    )}
                    {service === "ruling" && (
                      <QtyRow
                        label="Produits concernés"
                        sublabel="Une demande d'Advance Tariff Ruling HMRC par produit · £249 unité"
                        value={rulingQty}
                        onChange={setRulingQty}
                      />
                    )}
                    {service === "repayment" && (
                      <Text variant="body-sm" muted>
                        Chaque demande de remboursement de droits (C285) est
                        chiffrée sur devis individuel. Préparez votre référence
                        de déclaration (MRN), votre facture et votre preuve de
                        paiement des droits.
                      </Text>
                    )}
                  </CardContent>
                </Card>

                {/* Step 3: Goods details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-title-md">
                      3. Vos marchandises
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-gutter-md">
                    <FormField
                      id="goods-desc"
                      label="Décrivez vos marchandises"
                    >
                      <Textarea
                        id="goods-desc"
                        value={goodsDesc}
                        onChange={(e) => setGoodsDesc(e.target.value)}
                        placeholder="ex. Tee-shirt homme 100 % coton tricoté, importé du Bangladesh"
                        rows={3}
                      />
                    </FormField>
                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField
                        id="goods-movement"
                        label="Sens de circulation"
                      >
                        <Select value={movement} onValueChange={setMovement}>
                          <SelectTrigger id="goods-movement">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="import-gb">
                              Importation en Grande-Bretagne
                            </SelectItem>
                            <SelectItem value="export-gb">
                              Exportation depuis la Grande-Bretagne
                            </SelectItem>
                            <SelectItem value="both">
                              Importation et exportation
                            </SelectItem>
                            <SelectItem value="ni">
                              Envoi vers l&apos;Irlande du Nord
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormField>
                      <FormField
                        id="goods-origin"
                        label="Pays d'origine (si connu)"
                      >
                        <Input
                          id="goods-origin"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                          placeholder="ex. Chine, Bangladesh, UE"
                        />
                      </FormField>
                    </div>
                    <FormField
                      id="goods-email"
                      label="E-mail pour le questionnaire et le rapport"
                    >
                      <Input
                        id="goods-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="vous@entreprise.com"
                      />
                    </FormField>
                    {service !== "repayment" && (
                      <label className="flex cursor-pointer items-start gap-gutter-sm rounded-md border border-border bg-secondary p-gutter-md">
                        <Checkbox
                          checked={express}
                          onCheckedChange={(v) => setExpress(Boolean(v))}
                        />
                        <Text as="span" variant="body-sm">
                          <strong className="font-label">
                            Express (+50 %)
                          </strong>{" "}
                          — Marchandises bloquées au port ou expédition urgente ?
                          Votre rapport passe en priorité devant les dossiers
                          standards.
                        </Text>
                      </label>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Order summary card */}
              <div className="lg:col-span-5">
                <Card className="sticky top-28 shadow-md">
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <span className="eyebrow">Récapitulatif</span>
                    <CardTitle>Garantie de prix fixe</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-gutter-md">
                    <div className="flex items-baseline justify-between">
                      <Text as="span" variant="label-md" muted>
                        {service === "repayment"
                          ? "Tarification"
                          : "Total estimé"}
                      </Text>
                      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        {service === "repayment" ? "Sur devis" : `£${total}`}
                      </span>
                    </div>
                    <Text variant="body-sm" muted>
                      Sans TVA ajoutée · paiement unique. Si un produit
                      s&apos;avère complexe, nous vous confirmons le tarif avant
                      de démarrer — aucun supplément n&apos;est facturé sans
                      votre accord.
                    </Text>
                    <div className="flex flex-col gap-gutter-sm">
                      <Button asChild size="lg" className="w-full">
                        <a
                          href={orderWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {service === "repayment"
                            ? "Demander mon devis"
                            : `Continuer · £${total}`}
                          <ArrowRight strokeWidth={1.75} />
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="w-full"
                      >
                        <a
                          href={orderWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle strokeWidth={1.75} />
                          Poser une question avant
                        </a>
                      </Button>
                    </div>
                    <Separator />
                    <ul className="flex flex-col gap-2 font-body text-body-sm text-foreground">
                      <li className="flex items-center gap-2">
                        <Check
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        Rapport écrit sous 3 jours ouvrés
                      </li>
                      <li className="flex items-center gap-2">
                        <Check
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        Remboursement intégral avant le début des travaux
                      </li>
                      <li className="flex items-center gap-2">
                        <Check
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        Spécifications produit strictement confidentielles
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </Section>

        {/* 5. White — Commodity codes explained */}
        <Section id="explained" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comprendre les codes douaniers"
              title="Qu'est-ce qu'un code douanier ?"
              description="Il identifie vos marchandises en douane, fixe les droits et la TVA à l'importation, et indique les licences ou quotas éventuels."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {EXPLAINED_CARDS_FR.map((card) => (
                <Card key={card.title} variant="ivory" className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {card.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Alert>
              <ShieldCheck className="size-4 text-primary" />
              <AlertTitle>
                Pourquoi le code évident n&apos;est pas toujours le bon
              </AlertTitle>
              <AlertDescription>
                Dans un Advance Tariff Ruling publié en mars 2026, HMRC a classé
                un Range Rover Classic de 1989 au chapitre 97 (
                <strong className="font-mono tabular-nums">
                  9705 10 00 48
                </strong>
                , pièce de collection) plutôt qu&apos;au chapitre 87 avec les
                véhicules ordinaires. La classification suit des règles légales,
                jamais des suppositions.
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* 6. Ivory — Sample Report */}
        <Section id="sample-report" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Ce que vous recevez"
              title="Un rapport écrit opposable à HMRC, votre transitaire et vos auditeurs."
              description="Exemple de rapport pour un tee-shirt homme 100 % coton en jersey tricoté — le niveau d'analyse appliqué à chaque produit."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">
              <Card className="lg:col-span-8">
                <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="eyebrow">
                      Exemple de rapport · SOP-HS-SAMPLE
                    </span>
                    <Badge variant="ghost" className="tabular-nums font-mono tabular-nums">
                      6109 10 00 10
                    </Badge>
                  </div>
                  <CardTitle>
                    Tee-shirt homme, 100 % coton, jersey tricoté
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-3">
                    {[
                      { label: "Import UK (10 chiffres)", code: "6109 10 00 10" },
                      { label: "Export UK (8 chiffres)", code: "6109 10 00" },
                      { label: "Code SH (mondial)", code: "6109 10" },
                    ].map((c) => (
                      <div
                        key={c.label}
                        className="rounded-md border border-border bg-secondary p-3"
                      >
                        <Text as="p" variant="label-sm" muted>
                          {c.label}
                        </Text>
                        <p className="font-mono text-title-md font-semibold tabular-nums text-primary">
                          {c.code}
                        </p>
                      </div>
                    ))}
                  </div>
                  <dl className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
                    {REPORT_SECTIONS_FR.map((row) => (
                      <div
                        key={row.label}
                        className="border-b border-border pb-2.5"
                      >
                        <dt className="font-label text-label-sm text-foreground">
                          {row.label}
                        </dt>
                        <dd className="font-body text-body-sm text-muted-foreground">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-gutter-sm lg:col-span-4">
                <Heading as="h3" variant="headline-sm">
                  L&apos;utilité de chaque section
                </Heading>
                {REPORT_BENEFITS_FR.map((b) => (
                  <Card key={b.title}>
                    <CardContent className="pt-gutter-md">
                      <Text as="p" variant="label-md">
                        {b.title}
                      </Text>
                      <Text variant="body-sm" muted>
                        {b.description}
                      </Text>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 7. White — How it works */}
        <Section id="how-it-works" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Des détails de votre produit à un code défendable en cinq étapes."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS_FR.map((item) => (
                <Card key={item.step} variant="ivory" className="h-full">
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit tabular-nums font-mono tabular-nums">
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

            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={FileCheck2} framed size="sm" />
                  <CardTitle>Ce dont nous avons besoin</CardTitle>
                </div>
                <CardDescription>
                  Envoyez ce que vous avez — nous vous demanderons tout élément
                  manquant sans vous laisser deviner.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WHAT_WE_NEED_FR.map((item) => (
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
          </div>
        </Section>

        {/* 8. Ivory — Duty Calculator */}
        <Section id="calculator" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Le coût d'un mauvais code"
              title="Estimez l'impact d'un taux de droits différent."
              description="Les droits sont calculés sur la valeur en douane (incluant souvent fret et assurance). Estimation indicative uniquement."
            />
            <Card>
              <CardContent className="grid grid-cols-1 items-end gap-gutter-md pt-gutter-lg md:grid-cols-4">
                <FormField
                  id="calc-value"
                  label="Valeur en douane annuelle (£)"
                >
                  <Input
                    id="calc-value"
                    type="number"
                    value={customsValue}
                    onChange={(e) => setCustomsValue(e.target.value)}
                    className="font-mono tabular-nums"
                  />
                </FormField>
                <FormField id="calc-current" label="Taux actuel (%)">
                  <Input
                    id="calc-current"
                    type="number"
                    value={currentRate}
                    onChange={(e) => setCurrentRate(e.target.value)}
                    className="font-mono tabular-nums"
                  />
                </FormField>
                <FormField id="calc-alt" label="Taux alternatif (%)">
                  <Input
                    id="calc-alt"
                    type="number"
                    value={altRate}
                    onChange={(e) => setAltRate(e.target.value)}
                    className="font-mono tabular-nums"
                  />
                </FormField>
                <div className="rounded-md border border-border bg-secondary p-gutter-md">
                  <Metric
                    value={`£${dutyDiff.toLocaleString("en-GB")}`}
                    label="Écart annuel de droits"
                    sublabel={`Sur 3 ans : £${(dutyDiff * 3).toLocaleString("en-GB")}`}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 9. White — Comparison Table */}
        <Section id="compare" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comparer vos options"
              title="Au hasard, un outil gratuit, ou une classification fiable."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Critère</TableHead>
                    <TableHead>Code fournisseur</TableHead>
                    <TableHead>Outil en ligne</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS_FR.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.supplier}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.tool}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        {row.sevenOak}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="ivory" divider />

        {/* 11. White — Standard FAQ Section */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Classification tarifaire : vos questions fréquentes.
                </Heading>
                <Text variant="body-md" muted>
                  Des réponses claires sur les codes, les décisions HMRC, les
                  véhicules et les remboursements de droits.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {COMMODITY_FAQS_FR.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Poser votre question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 12. Ivory — Related Services */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Commercer avec le Royaume-Uni"
              title="Tout ce qu'il vous faut pour importer et exporter."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "Enregistrement EORI",
                  desc: "£60 · Le numéro GB indispensable à tout importateur ou exportateur.",
                  href: "/fr/services/eori-registration-uk",
                  cta: "Obtenir mon EORI",
                },
                {
                  title: "Enregistrement TVA (VAT)",
                  desc: "£144 · Pour récupérer la TVA à l'importation et rester en règle.",
                  href: "/fr/services/vat-registration-uk",
                  cta: "S'inscrire à la TVA",
                },
                {
                  title: "Création de société UK",
                  desc: "Pour les fondateurs vendant au Royaume-Uni depuis l'étranger.",
                  href: "/fr/services/uk-company-formation-for-non-residents",
                  cta: "Voir les forfaits",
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
                  <CardFooter>
                    <Button asChild variant="outline" size="sm">
                      <Link href={item.href}>
                        {item.cta}
                        <ArrowRight strokeWidth={1.75} />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 13. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Démarrer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Ne devinez plus vos codes douaniers.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Le bon code britannique, avec son raisonnement écrit, dès £79 par
              produit. Sans TVA ajoutée.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Classer mes produits
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Écrire sur WhatsApp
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

function QtyRow({
  label,
  sublabel,
  value,
  onChange,
}: {
  label: string;
  sublabel: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-gutter-md rounded-md border border-border bg-secondary p-3">
      <div>
        <Text as="p" variant="label-md">
          {label}
        </Text>
        <Text as="p" variant="body-sm" muted>
          {sublabel}
        </Text>
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Diminuer ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
        >
          <Minus className="size-4" />
        </Button>
        <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums text-foreground">
          {value}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Augmenter ${label}`}
          onClick={() => onChange(value + 1)}
        >
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
}
