"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CreditCard,
  FileText,
  Globe,
  Info,
  Lock,
  MessageCircle,
  ShieldCheck,
  Star,
  UserCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  BrandIcon,
  Heading,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { buildWhatsAppUrl } from "@/components/home/home-data";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  FRANCE_GUIDES,
  RelatedGuidesSection,
} from "@/components/home/RelatedGuidesSection";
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
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PAGE_URL =
  "https://www.sevenoakprestige.com/countries/france/uk-company-formation";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const STRIPE_PRESTIGE = "https://buy.stripe.com/aFa6ozbwY5nv3ZX8Jufw40a";
const STRIPE_ELITE = "https://buy.stripe.com/9B6fZ958AbLT5417Fqfw402";
const WA_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je vis en France et je souhaite créer une société au Royaume-Uni. Mon activité : "
);

const HERO_BENEFITS = [
  "Frais Companies House de 100 £ inclus",
  "Adresse officielle à Londres pendant 12 mois",
  "Aucun déplacement, aucun dirigeant britannique",
  "Immatriculation en 24–48 h après KYC",
  "Accompagnement en français",
  "Vous conservez le contrôle de votre société",
] as const;

const PLANS = {
  prestige: {
    key: "prestige" as const,
    name: "Prestige",
    priceGbp: 299,
    stripeUrl: STRIPE_PRESTIGE,
    idv: "En option, 74 £",
    vba: "Elite uniquement",
    tagline: "Une société conforme, avec une adresse officielle à Londres.",
    features: [
      "Private limited company créée et déposée par notre équipe",
      "Frais Companies House de 100 £ inclus",
      "Adresse officielle (registered office) à Londres pendant 12 mois",
      "Adresse de correspondance du dirigeant : votre adresse en France reste hors du registre public",
      "Courrier officiel scanné et envoyé par e-mail",
      "Certificat d’immatriculation, statuts et certificat d’actions",
    ],
  },
  elite: {
    key: "elite" as const,
    name: "Elite",
    priceGbp: 399,
    stripeUrl: STRIPE_ELITE,
    idv: "Inclus",
    vba: "Inclus",
    tagline: "Pour vendre, facturer et être payé rapidement.",
    features: [
      "Tout le contenu de Prestige",
      "Vérification d’identité Companies House pour un dirigeant, réalisée via notre partenaire agréé",
      "Adresse commerciale à Londres pour votre site, vos factures et votre correspondance",
      "Demande de compte professionnel préparée avec vous, étape par étape",
      "Support prioritaire sur WhatsApp et par e-mail",
    ],
  },
} as const;

const COMPARISON_ROWS = [
  {
    need: "Le prix",
    others: "Sur devis, ou frais officiels en plus",
    oursLead: "Prix fixe affiché, payable en ligne",
    oursRest: ", frais Companies House de 100 £ inclus, sans TVA ajoutée",
  },
  {
    need: "Adresse à Londres",
    others: "Domiciliation facturée à part",
    oursLead: "Incluse 12 mois",
    oursRest: ", courrier officiel scanné et envoyé par e-mail",
  },
  {
    need: "Vérification d’identité",
    others: "À faire vous-même, en anglais",
    oursLead: "Réalisée via notre partenaire agréé, incluse avec Elite",
    oursRest:
      ", avec un suivi en français ; votre code personnel arrive en général quelques minutes après la vérification",
  },
  {
    need: "Qui crée la société",
    others: "Pas toujours précisé",
    oursLead: "Notre propre équipe, en interne",
    oursRest: ", à Londres",
  },
  {
    need: "Après la création",
    others: "Une liste d’échéances à gérer seul",
    oursLead: "Nous pouvons déposer",
    oursRest:
      " vos comptes, votre déclaration d’impôt et votre confirmation statement",
  },
] as const;

const BANKING_LOGOS = [
  { name: "Lloyds Bank", src: "/assets/lloyds.webp", width: 118, height: 28 },
  {
    name: "Airwallex",
    src: "/assets/airwallex-ref.webp",
    width: 112,
    height: 26,
  },
  {
    name: "Payoneer",
    src: "/assets/payoneer-ref.webp",
    width: 104,
    height: 26,
  },
  { name: "Revolut", src: "/assets/revolut-ref.webp", width: 96, height: 26 },
  { name: "NatWest", src: "/assets/natwest.webp", width: 108, height: 24 },
  {
    name: "WorldFirst",
    src: "/assets/worldfirst-ref.webp",
    width: 112,
    height: 26,
  },
  { name: "Wise", src: "/assets/wise-ref.webp", width: 96, height: 26 },
] as const;

const HOW_STEPS = [
  {
    step: "01",
    title: "Choisissez et payez",
    description:
      "Votre offre, payée par carte en toute sécurité. Comptez une dizaine de minutes.",
  },
  {
    step: "02",
    title: "Complétez votre dossier",
    description:
      "Un court formulaire, votre passeport et un justificatif de domicile de moins de trois mois.",
  },
  {
    step: "03",
    title: "Vérifiez votre identité",
    description:
      "Chaque dirigeant, et toute personne détenant plus de 25 % des parts, se vérifie auprès de Companies House. Si vous cumulez les deux, une seule vérification suffit. Elle se fait en ligne depuis la France, via notre partenaire agréé.",
  },
  {
    step: "04",
    title: "Recevez votre société",
    description:
      "En général 24 à 48 heures après le KYC : certificat d’immatriculation, statuts et certificat d’actions. Avec Elite, l’accompagnement bancaire démarre aussitôt.",
  },
] as const;

const FRANCE_RULES = [
  {
    title: "Où la société est-elle imposée ?",
    body: "Une Ltd dirigée depuis la France peut y être considérée comme fiscalement résidente, ou y avoir un établissement stable. La convention fiscale franco-britannique peut éviter une double imposition, selon ses conditions.",
    linkLabel: "Créer une société UK depuis la France",
    href: "/blog/creer-societe-uk-depuis-france",
  },
  {
    title: "Vos revenus personnels",
    body: "Si vous résidez en France, les dividendes et salaires versés par votre Ltd sont en principe imposables en France. Votre expert-comptable vous indiquera la meilleure façon de vous rémunérer.",
  },
  {
    title: "L’impôt britannique",
    body: "19 % sur les bénéfices jusqu’à 50 000 £ et 25 % au-delà de 250 000 £, avec une réduction progressive entre les deux ; ces seuils sont réduits en présence de sociétés associées. Notre offre Essential dépose les comptes, la déclaration et la confirmation statement pour 699 £ par an.",
    linkLabel: "Comptabilité pour non-résidents",
    href: "/fr/services/uk-accounting-non-residents",
  },
  {
    title: "Vos comptes à l’étranger",
    body: "Un résident fiscal français doit déclarer ses comptes détenus à l’étranger, et dans certains cas ceux sur lesquels il a une procuration, comme le compte de sa société. Votre expert-comptable vous confirmera ce qui s’applique à vous.",
  },
  {
    title: "Votre compte professionnel",
    body: "Les grandes banques britanniques ouvrent rarement des comptes aux non-résidents. La voie réaliste est un compte auprès d’un établissement de monnaie électronique réglementé, au nom de la société.",
    linkLabel: "Compte bancaire pour une Ltd depuis la France",
    href: "/blog/compte-bancaire-uk-ltd-france",
  },
  {
    title: "TVA et douane depuis le Brexit",
    body: "Le Royaume-Uni est hors de l’Union européenne. Si vous vendez des biens vers l’UE, prévoyez TVA, douane et numéro EORI. Nous obtenons votre EORI britannique pour 60 £.",
    linkLabel: "Numéro EORI britannique",
    href: "/fr/services/eori-registration-uk",
  },
] as const;

const REQUIRED_ITEMS = [
  {
    icon: UserCheck,
    title: "Votre passeport",
    description:
      "En cours de validité, pour chaque dirigeant et actionnaire. La carte d’identité ne suffit pas.",
  },
  {
    icon: FileText,
    title: "Un justificatif de domicile",
    description:
      "Facture d’électricité, de gaz, d’internet ou relevé bancaire de moins de trois mois. L’attestation d’assurance habitation n’est pas acceptée.",
  },
  {
    icon: Building2,
    title: "Les informations de la société",
    description:
      "Le nom souhaité, une courte description de l’activité et la répartition des parts.",
  },
  {
    icon: Globe,
    title: "Dix minutes de formulaire",
    description:
      "Un formulaire sécurisé après le paiement. Nous préparons tout le reste.",
  },
] as const;

const FAQS = [
  {
    q: "Combien coûte la création d’une société en Angleterre ?",
    a: "Notre offre Prestige coûte 299 £ et Elite 399 £, une seule fois. Les deux incluent les frais Companies House de 100 £, une adresse officielle à Londres et une adresse de correspondance pour le dirigeant pendant 12 mois, sans TVA ajoutée. Votre carte convertit les euros au moment du paiement.",
  },
  {
    q: "Puis-je créer une Ltd au Royaume-Uni en vivant en France ?",
    a: "Oui. Un résident français peut être l’unique dirigeant et actionnaire d’une private limited company, sans résider au Royaume-Uni. Tout se fait en ligne, sans déplacement.",
  },
  {
    q: "Une société anglaise me dispense-t-elle des impôts français ?",
    a: "Non. Si votre Ltd est dirigée depuis la France, elle peut y être considérée comme fiscalement résidente, ou y avoir un établissement stable. Vos dividendes restent imposables en France si vous y résidez. Une Ltd est pertinente quand votre activité est réellement internationale : validez votre situation avec votre expert-comptable.",
  },
  {
    q: "Combien de temps faut-il pour créer la société ?",
    a: "Votre société est généralement immatriculée 24 à 48 heures après la validation de votre dossier KYC. Avec Elite, l’accompagnement bancaire démarre dès l’immatriculation.",
  },
  {
    q: "Ma carte d’identité française suffit-elle ?",
    a: "Non, il faut un passeport en cours de validité. Ajoutez une facture d’électricité, de gaz ou d’internet, ou un relevé bancaire, datés de moins de trois mois. Une attestation d’assurance habitation n’est pas acceptée.",
  },
  {
    q: "Qui doit faire la vérification d’identité Companies House ?",
    a: "Chaque dirigeant et chaque personne détenant le contrôle de la société, en général plus de 25 % des parts. Si vous êtes seul dirigeant et actionnaire, une seule vérification couvre les deux rôles. Elite l’inclut pour une personne ; chaque vérification supplémentaire coûte 74 £.",
  },
  {
    q: "Puis-je ouvrir un compte bancaire pour ma Ltd depuis la France ?",
    a: "Les banques traditionnelles britanniques ouvrent rarement des comptes aux non-résidents. La voie réaliste est un compte professionnel auprès d’un établissement de monnaie électronique réglementé, au nom de la société. Avec Elite, nous préparons votre demande avec vous ; la décision appartient au prestataire.",
  },
  {
    q: "Le Brexit change-t-il quelque chose ?",
    a: "Oui pour les échanges : le Royaume-Uni est hors de l’Union européenne. Si vous vendez des biens vers l’UE, pensez TVA, douane et numéro EORI. Pour les services et le conseil, les obligations dépendent de votre activité et de votre situation fiscale.",
  },
  {
    q: "Combien coûte la société chaque année ensuite ?",
    a: "L’adresse officielle se renouvelle à 59 £ et l’adresse du dirigeant à 35 £ par an, soit 94 £. Avec Elite, l’adresse commerciale ajoute 150 £, soit 244 £ par an. Les comptes annuels, la déclaration d’impôt sur les sociétés et la confirmation statement sont couverts par notre offre Essential à 699 £ par an.",
  },
  {
    q: "Ai-je besoin d’un visa pour créer une société au Royaume-Uni ?",
    a: "Non pour la créer et la diriger depuis la France. En revanche, posséder une société britannique ne donne pas le droit de vivre ou de travailler au Royaume-Uni. Une fois votre société créée, nous pouvons vous présenter un cabinet spécialisé en immigration.",
  },
  {
    q: "Le paiement est-il sécurisé, et à qui je paie ?",
    a: "Vous payez par carte via Stripe, directement à Seven Oak Prestige Ltd, société immatriculée en Angleterre et au pays de Galles sous le numéro 16903092. Vous recevez une facture officielle.",
  },
  {
    q: "Que se passe-t-il si mon dossier KYC n’est pas validé ?",
    a: "Vous êtes intégralement remboursé. Vous l’êtes aussi si vous annulez avant la fin de nos vérifications de conformité. Cela n’affecte pas vos droits légaux.",
  },
] as const;

function pushBeginCheckout(plan: "prestige" | "elite") {
  try {
    const win = window as unknown as {
      dataLayer?: Array<Record<string, string>>;
    };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: "begin_checkout", page: "france", plan });
  } catch {
    // ignore analytics errors
  }
}

function formatEur(gbp: number, rate: number): string {
  const safeRate = rate >= 0.8 && rate <= 1.6 ? rate : 1.15;
  return `≈ ${Math.round(gbp * safeRate).toLocaleString("fr-FR")} €`;
}

function PaymentMethodsLight() {
  return (
    <div
      aria-label="Moyens de paiement acceptés : Visa, Mastercard, American Express, Apple Pay, Google Pay. Paiement sécurisé par Stripe."
      className="flex flex-col items-center gap-2.5 pt-2"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-foreground/80">
        <span className="font-sans text-[13px] font-extrabold italic tracking-tight">
          VISA
        </span>
        <span
          className="inline-flex items-center"
          role="img"
          aria-label="Mastercard"
        >
          <span className="size-4 rounded-full bg-red-600" />
          <span className="-ml-1.5 size-4 rounded-full bg-amber-500/90" />
        </span>
        <span className="font-sans text-[11px] font-extrabold tracking-wider">
          AMEX
        </span>
        <span className="font-sans text-[12px] font-semibold">Apple Pay</span>
        <span className="font-sans text-[12px] font-semibold">G Pay</span>
      </div>
      <div className="inline-flex items-center gap-1.5 font-body text-label-sm text-muted-foreground">
        <Lock strokeWidth={1.75} className="size-3.5 text-primary" />
        <span>Paiement sécurisé par</span>
        <img
          src="/assets/stripe.svg"
          alt="Stripe"
          width={42}
          height={16}
          className="h-3.5 w-auto object-contain"
        />
      </div>
    </div>
  );
}

export default function FranceUkCompanyFormationPage() {
  const [selectedPlan, setSelectedPlan] = React.useState<"prestige" | "elite">(
    "prestige"
  );
  const [rateInput, setRateInput] = React.useState<string>("1.15");

  const parsedRate = React.useMemo(() => {
    const n = parseFloat(rateInput.replace(",", "."));
    return Number.isFinite(n) && n >= 0.8 && n <= 1.6 ? n : 1.15;
  }, [rateInput]);

  const activePlan = PLANS[selectedPlan];

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Création de société en Angleterre depuis la France",
        serviceType: "Création de société au Royaume-Uni",
        url: PAGE_URL,
        inLanguage: "fr",
        areaServed: { "@type": "Country", name: "France" },
        description:
          "Créez votre Ltd au Royaume-Uni depuis la France, 100 % en ligne et en français. 299 £ ou 399 £, frais Companies House inclus, sans TVA ajoutée. Adresse à Londres incluse.",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
          logo: "https://www.sevenoakprestige.com/seven-oak-logo-stacked-dark.png",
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
        offers: [
          {
            "@type": "Offer",
            name: "Prestige",
            price: "299",
            priceCurrency: "GBP",
            url: `${PAGE_URL}#offres`,
          },
          {
            "@type": "Offer",
            name: "Elite",
            price: "399",
            priceCurrency: "GBP",
            url: `${PAGE_URL}#offres`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: "fr",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Accueil",
            item: "https://www.sevenoakprestige.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Créer une société en Angleterre depuis la France",
            item: PAGE_URL,
          },
        ],
      },
    ],
    []
  );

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
        {/* 1. Forest Green Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Créer une société en Angleterre depuis la France" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <div className="inline-flex flex-wrap items-center gap-2 font-label text-label-sm uppercase tracking-wider text-ivory/90">
                  <img
                    src="/assets/flags/fr.svg"
                    alt=""
                    width={22}
                    height={15}
                    className="h-3.5 w-auto rounded-[2px] border border-white/25"
                  />
                  <span>France</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    className="size-3.5 text-ivory/70"
                    aria-hidden="true"
                  />
                  <span>Royaume-Uni</span>
                  <img
                    src="/assets/flags/gb.svg"
                    alt=""
                    width={22}
                    height={15}
                    className="h-3.5 w-auto rounded-[2px] border border-white/25"
                  />
                </div>

                <Heading as="h1" variant="display-md">
                  Créer une société en Angleterre depuis la France.{" "}
                  <span className="text-ivory/85">
                    Entreprenez à l’international, en toute confiance.
                  </span>
                </Heading>

                <Text variant="body-lg" muted prose>
                  Notre équipe à Londres crée votre{" "}
                  <strong className="font-semibold text-white">
                    Ltd en interne
                  </strong>
                  , s’occupe de votre{" "}
                  <strong className="font-semibold text-white">
                    vérification d’identité Companies House
                  </strong>{" "}
                  et vous fournit une{" "}
                  <strong className="font-semibold text-white">
                    adresse à Londres
                  </strong>
                  . Tout se fait en ligne, avec un accompagnement{" "}
                  <strong className="font-semibold text-white">
                    en français
                  </strong>
                  , et vous voyez le prix complet en livres, et en euros, avant
                  de payer.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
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
                  <a href="#offres">
                    <span>Créer ma société</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Poser une question sur WhatsApp</span>
                  </a>
                </Button>
              </div>

              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit flex-wrap items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-body-sm text-foreground shadow-sm transition hover:bg-ivory"
                aria-label="Noté Excellent sur Google, lire nos avis"
                data-surface="white"
              >
                <GoogleLogo className="size-4 shrink-0" />
                <span className="font-semibold text-primary">Excellent</span>
                <span
                  className="inline-flex items-center gap-0.5 text-primary"
                  aria-hidden="true"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-gold text-gold" />
                  ))}
                </span>
                <span className="border-l border-border pl-2 text-muted-foreground">
                  avis Google
                </span>
              </a>
            </div>

            {/* White Interactive First-Year Summary Card */}
            <div className="lg:col-span-5">
              <Card
                data-surface="white"
                className="rounded-2xl border-border/40 bg-card shadow-2xl"
              >
                <CardHeader className="gap-3 pb-4">
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Ce que vous payez la première année
                  </CardTitle>
                  <div
                    role="group"
                    aria-label="Choisir une offre"
                    className="grid grid-cols-2 gap-1.5 rounded-xl bg-secondary p-1"
                  >
                    {(["prestige", "elite"] as const).map((key) => {
                      const active = selectedPlan === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedPlan(key)}
                          className={`rounded-lg px-3 py-2 font-body text-body-sm font-semibold transition ${
                            active
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "text-foreground hover:text-primary"
                          }`}
                        >
                          {PLANS[key].name}
                        </button>
                      );
                    })}
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                  <dl className="divide-y divide-border font-body text-body-sm">
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        Création de la société par notre équipe
                      </dt>
                      <dd className="shrink-0 font-semibold text-primary">
                        Inclus
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        Frais Companies House (100 £)
                      </dt>
                      <dd className="shrink-0 font-semibold text-primary">
                        Inclus
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        Adresse officielle à Londres, 12 mois
                      </dt>
                      <dd className="shrink-0 font-semibold text-primary">
                        Inclus
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        Adresse du dirigeant, 12 mois
                      </dt>
                      <dd className="shrink-0 font-semibold text-primary">
                        Inclus
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        Vérification d’identité, un dirigeant
                      </dt>
                      <dd
                        className={`shrink-0 font-semibold ${
                          selectedPlan === "elite"
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {activePlan.idv}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        Adresse commerciale et accompagnement bancaire
                      </dt>
                      <dd
                        className={`shrink-0 font-semibold ${
                          selectedPlan === "elite"
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {activePlan.vba}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-2.5">
                      <dt className="text-muted-foreground">
                        TVA ajoutée à nos tarifs
                      </dt>
                      <dd className="shrink-0 font-semibold text-foreground">
                        Aucune
                      </dd>
                    </div>
                  </dl>

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="font-body text-body-md font-semibold text-primary">
                      Total
                    </span>
                    <div className="text-right">
                      <span className="block font-mono text-headline-md font-semibold leading-none tabular-nums whitespace-nowrap text-primary">
                        {activePlan.priceGbp} £
                      </span>
                      <span className="mt-1 block font-mono text-label-sm tabular-nums text-muted-foreground">
                        {formatEur(activePlan.priceGbp, parsedRate)}
                      </span>
                    </div>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={activePlan.stripeUrl}
                      rel="noopener"
                      onClick={() => pushBeginCheckout(activePlan.key)}
                    >
                      <span>Choisir {activePlan.name}</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>

                  <div className="flex flex-wrap items-center gap-1.5 font-body text-label-sm text-muted-foreground">
                    <span>Euros calculés à</span>
                    <Input
                      id="eur-rate"
                      type="number"
                      inputMode="decimal"
                      min={0.8}
                      max={1.6}
                      step={0.01}
                      value={rateInput}
                      onChange={(e) => setRateInput(e.target.value)}
                      aria-label="Euros pour une livre"
                      className="h-7 w-[68px] px-2 py-0.5 text-center font-mono text-label-sm font-semibold tabular-nums"
                    />
                    <span>
                      € pour 1 £, une estimation modifiable. Votre banque
                      applique son propre taux le jour du paiement.
                    </span>
                  </div>

                  <p className="text-center font-body text-label-sm text-muted-foreground">
                    Paiement sécurisé par Stripe · Remboursement intégral si
                    votre KYC n’est pas validé
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Trust Strip */}
        <Section surface="ivory" divider className="py-6 md:py-8">
          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <BrandIcon icon={Lock} framed size="sm" />
              <div className="font-body text-body-sm">
                <strong className="block font-semibold text-primary">
                  Paiement sécurisé
                </strong>
                <span className="text-muted-foreground">
                  Par carte via Stripe, jamais par virement à un particulier
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BrandIcon icon={Building2} framed size="sm" />
              <div className="font-body text-body-sm">
                <strong className="block font-semibold text-primary">
                  Société britannique enregistrée
                </strong>
                <span className="text-muted-foreground">
                  Seven Oak Prestige Ltd, n°&nbsp;16903092, facture officielle
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BrandIcon icon={MessageCircle} framed size="sm" />
              <div className="font-body text-body-sm">
                <strong className="block font-semibold text-primary">
                  En français
                </strong>
                <span className="text-muted-foreground">
                  Sur WhatsApp et par e-mail, du premier message au suivi
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BrandIcon icon={Star} framed size="sm" />
              <div className="font-body text-body-sm">
                <strong className="block font-semibold text-primary">
                  Excellent sur Google
                </strong>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
                >
                  <span>Voir nos avis</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* 3. White — Est-ce fait pour vous ? */}
        <Section id="pourvous" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Est-ce fait pour vous ?"
              title="Une Ltd britannique est excellente dans le bon contexte."
              description="Nous préférons vous le dire avant : la bonne structure dépend de la réalité de votre activité, pas seulement du prix."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Une Ltd est pertinente si…
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-gutter-md">
                  <ul className="flex flex-col gap-3 font-body text-body-sm">
                    {[
                      "vous avez des clients au Royaume-Uni ou à l’international",
                      "vous lancez un SaaS, une agence digitale ou du conseil B2B international",
                      "vous faites de l’e-commerce hors de France",
                      "vous voulez une présence au Royaume-Uni ou une filiale",
                      "vous faites de l’import-export",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card variant="ivory" className="flex flex-col justify-between">
                <div>
                  <CardHeader className="border-b border-border pb-gutter-md">
                    <CardTitle className="font-headline text-headline-sm text-primary">
                      Mieux vaut d’abord en parler si…
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-gutter-md">
                    <ul className="flex flex-col gap-3 font-body text-body-sm text-muted-foreground">
                      {[
                        "toute votre activité et vos clients sont en France",
                        "la société serait entièrement dirigée depuis la France",
                        "votre seul objectif est de payer moins d’impôts",
                        "vos salariés et vos locaux sont tous en France",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Info
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 font-body text-body-sm text-muted-foreground">
                      Dans ces cas, une SASU ou une EURL peut être plus adaptée.
                    </p>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild variant="outline" size="sm">
                    <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                      <MessageCircle strokeWidth={1.75} />
                      <span>Parlons de votre projet</span>
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Pourquoi Seven Oak Prestige */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Pourquoi Seven Oak Prestige"
              title="Des tarifs fixes pour les prestations incluses."
              description="Beaucoup de prestataires fonctionnent sur devis ou après un rendez-vous, puis ajoutent les frais officiels et la domiciliation. Voici ce que comprennent nos offres."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-primary-foreground">
                      Ce dont vous avez besoin
                    </TableHead>
                    <TableHead className="text-primary-foreground/85">
                      Beaucoup de prestataires
                    </TableHead>
                    <TableHead className="text-primary-foreground">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.need}>
                      <TableCell className="font-semibold text-primary">
                        {row.need}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.others}
                      </TableCell>
                      <TableCell>
                        <strong className="font-semibold text-primary">
                          {row.oursLead}
                        </strong>
                        <span className="text-muted-foreground">
                          {row.oursRest}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 5. White — Nos offres */}
        <Section id="offres" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Nos offres pour les entrepreneurs français"
              title="Choisissez votre offre."
              description="Les deux incluent les frais Companies House. Choisissez Elite si vous avez besoin d’un compte professionnel, d’une adresse pour votre site et vos factures, ou d’une vérification d’identité faite pour vous."
            />

            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              {/* Prestige */}
              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <CardTitle className="font-headline text-headline-sm text-primary">
                      Prestige
                    </CardTitle>
                    <CardDescription>{PLANS.prestige.tagline}</CardDescription>
                    <div className="pt-2">
                      <span className="font-mono text-headline-md font-semibold tabular-nums whitespace-nowrap text-primary">
                        299 £
                      </span>{" "}
                      <span className="font-body text-body-sm text-muted-foreground">
                        une fois
                      </span>
                      <span className="mt-1 block font-mono text-label-sm tabular-nums text-muted-foreground">
                        {formatEur(299, parsedRate)}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-3 font-body text-body-sm">
                      {PLANS.prestige.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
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
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a
                      href={STRIPE_PRESTIGE}
                      rel="noopener"
                      onClick={() => pushBeginCheckout("prestige")}
                    >
                      <span>Choisir Prestige</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              {/* Elite */}
              <Card
                variant="selected"
                className="flex flex-col justify-between border-2 border-primary"
              >
                <div>
                  <CardHeader>
                    <Badge variant="forest" className="w-fit">
                      Avec accompagnement bancaire
                    </Badge>
                    <CardTitle className="font-headline text-headline-sm text-primary">
                      Elite
                    </CardTitle>
                    <CardDescription>{PLANS.elite.tagline}</CardDescription>
                    <div className="pt-2">
                      <span className="font-mono text-headline-md font-semibold tabular-nums whitespace-nowrap text-primary">
                        399 £
                      </span>{" "}
                      <span className="font-body text-body-sm text-muted-foreground">
                        une fois
                      </span>
                      <span className="mt-1 block font-mono text-label-sm tabular-nums text-muted-foreground">
                        {formatEur(399, parsedRate)}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-3 font-body text-body-sm">
                      {PLANS.elite.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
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
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={STRIPE_ELITE}
                      rel="noopener"
                      onClick={() => pushBeginCheckout("elite")}
                    >
                      <span>Choisir Elite</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>

            <div className="flex flex-col items-center gap-3">
              <PaymentMethodsLight />
              <p className="text-center font-body text-body-sm text-muted-foreground">
                Paiement sécurisé par Stripe · Aucune TVA ajoutée ·
                Remboursement intégral si votre KYC n’est pas validé
              </p>
            </div>

            <Card variant="ivory" className="mx-auto w-full max-w-4xl">
              <CardContent className="flex items-start gap-3 pt-gutter-lg">
                <ShieldCheck
                  strokeWidth={1.75}
                  className="mt-0.5 size-5 shrink-0 text-primary"
                />
                <p className="font-body text-body-sm text-muted-foreground">
                  <strong className="font-semibold text-primary">
                    Plusieurs dirigeants ?
                  </strong>{" "}
                  Chaque dirigeant supplémentaire ajoute 74 £ de vérification
                  d’identité et 35 £ d’adresse de correspondance. Nous vous
                  confirmons le total avant de commencer.
                </p>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Votre activité internationale (Banking / EMI) */}
        <Section id="banque" surface="ivory" divider>
          <div className="flex flex-col items-center gap-gutter-xl text-center">
            <SectionHeader
              className="mx-auto max-w-2xl items-center text-center md:flex-col md:items-center"
              eyebrow="Votre activité internationale"
              title="Encaissez vos paiements. Développez votre activité."
              description="Avec Elite, nous préparons avec vous votre demande de compte professionnel, selon votre activité et votre pays de résidence."
            />

            <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {BANKING_LOGOS.map((bank) => (
                <div
                  key={bank.name}
                  className="flex h-[88px] items-center justify-center rounded-xl border border-border bg-card px-4 py-3"
                >
                  <img
                    src={bank.src}
                    alt={bank.name}
                    width={bank.width}
                    height={bank.height}
                    className="max-h-9 w-auto max-w-[140px] object-contain"
                  />
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-body text-body-sm font-semibold text-primary">
              {[
                "Préparation de votre dossier",
                "Orientation selon votre profil",
                "Assistance incluse avec Elite",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check strokeWidth={1.75} className="size-4 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="max-w-2xl font-body text-label-sm text-muted-foreground">
              L’ouverture d’un compte dépend de l’éligibilité, des contrôles de
              conformité et de l’accord de chaque établissement. Seven Oak
              Prestige n’est partenaire officiel d’aucun d’eux.
            </p>
          </div>
        </Section>

        {/* 7. White — Au-delà de la création */}
        <Section id="cout" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Au-delà de la création"
              title="Ce que coûte votre société, année après année."
              description="Chaque société britannique dépose des comptes annuels, une déclaration d’impôt sur les sociétés et une confirmation statement. Voici le coût complet pour une société avec un seul dirigeant, avec notre offre comptable Essential qui s’en charge pour vous."
            />

            <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Prestige
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="divide-y divide-border font-body text-body-sm">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-muted-foreground">Création seule</dt>
                      <dd className="flex shrink-0 items-baseline justify-end whitespace-nowrap text-right">
                        <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                          299 £
                        </span>
                        <span className="ml-1 inline-block w-7" aria-hidden="true" />
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-muted-foreground">
                        Première année avec Essential
                      </dt>
                      <dd className="flex shrink-0 items-baseline justify-end whitespace-nowrap text-right">
                        <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                          998 £
                        </span>
                        <span className="ml-1 inline-block w-7" aria-hidden="true" />
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-muted-foreground">
                        Dès la 2e année : adresses + comptabilité
                      </dt>
                      <dd className="flex shrink-0 items-baseline justify-end whitespace-nowrap text-right">
                        <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                          793 £
                        </span>
                        <span className="ml-1 inline-block w-7 text-left font-body text-label-sm font-normal text-muted-foreground">
                          /an
                        </span>
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card className="border-forest-green bg-forest-green text-white">
                <CardHeader>
                  <CardTitle className="font-headline text-headline-sm text-white">
                    Elite
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="divide-y divide-white/15 font-body text-body-sm">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-ivory/80">Création seule</dt>
                      <dd className="flex shrink-0 items-baseline justify-end whitespace-nowrap text-right">
                        <span className="font-mono text-title-lg font-semibold tabular-nums text-white">
                          399 £
                        </span>
                        <span className="ml-1 inline-block w-7" aria-hidden="true" />
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-ivory/80">
                        Première année avec Essential
                      </dt>
                      <dd className="flex shrink-0 items-baseline justify-end whitespace-nowrap text-right">
                        <span className="font-mono text-title-lg font-semibold tabular-nums text-white">
                          1098 £
                        </span>
                        <span className="ml-1 inline-block w-7" aria-hidden="true" />
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-ivory/80">
                        Dès la 2e année : adresses + comptabilité
                      </dt>
                      <dd className="flex shrink-0 items-baseline justify-end whitespace-nowrap text-right">
                        <span className="font-mono text-title-lg font-semibold tabular-nums text-white">
                          943 £
                        </span>
                        <span className="ml-1 inline-block w-7 text-left font-body text-label-sm font-normal text-ivory/80">
                          /an
                        </span>
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            </div>

            <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 text-center">
              <div className="w-full rounded-xl border border-border bg-secondary/40 px-5 py-3.5 font-body text-body-sm text-foreground">
                <CreditCard
                  strokeWidth={1.75}
                  className="mr-2 inline-block size-4 align-text-bottom text-primary"
                />
                Pour toute nouvelle société, en Prestige comme en Elite, la
                comptabilité Essential peut être réglée en{" "}
                <strong className="font-semibold text-primary">
                  10 mensualités de 69,90 £
                </strong>
                .
              </div>
              <p className="font-body text-body-sm text-muted-foreground">
                L’offre Essential coûte 699 £ par an pour les micro-entreprises
                éligibles : comptes annuels, déclaration d’impôt sur les
                sociétés et une confirmation statement avec ses 50 £ de frais
                Companies House, déposés pour vous. Renouvellement des adresses
                dès la 2e année : 94 £ pour Prestige, 244 £ pour Elite. Tenue
                comptable, déclarations de TVA, vérifications d’identité
                supplémentaires (74 £) et adresses de dirigeant supplémentaires
                (35 £) en sus.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/fr/services/uk-accounting-non-residents">
                  <span>Découvrir nos offres comptables</span>
                  <ArrowRight strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </div>
        </Section>

        {/* 8. Ivory — Qui sommes-nous */}
        <Section id="qui" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Qui sommes-nous"
              title="Une entreprise britannique. Un accompagnement francophone."
              description="Vous savez à qui vous confiez votre société : une société britannique immatriculée, installée au cœur de Londres, qui vous répond en français."
            />

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
              <figure className="lg:col-span-5">
                <img
                  src="/assets/address-registered-1280.webp"
                  alt="Fergusson House, 124 City Road, Londres"
                  width={900}
                  height={675}
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
                />
                <figcaption className="mt-2 font-body text-label-sm text-muted-foreground">
                  Fergusson House, 124 City Road, Londres
                </figcaption>
              </figure>

              <div className="flex flex-col gap-gutter-md lg:col-span-7">
                <Card>
                  <CardContent className="pt-gutter-md">
                    <dl className="divide-y divide-border font-body text-body-sm">
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[190px_1fr]">
                        <dt className="text-muted-foreground">Société</dt>
                        <dd className="font-semibold text-primary">
                          Seven Oak Prestige Ltd
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[190px_1fr]">
                        <dt className="text-muted-foreground">Adresse</dt>
                        <dd className="font-semibold text-primary">
                          124 City Road, Londres EC1V 2NX, Royaume-Uni
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[190px_1fr]">
                        <dt className="text-muted-foreground">
                          Numéro de société
                        </dt>
                        <dd className="font-mono font-semibold text-primary">
                          16903092{" "}
                          <span className="font-body font-normal text-muted-foreground">
                            (Angleterre et pays de Galles)
                          </span>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[190px_1fr]">
                        <dt className="text-muted-foreground">
                          Protection des données
                        </dt>
                        <dd className="font-semibold text-primary">
                          Enregistrée auprès de l’ICO, n°{" "}
                          <span className="font-mono">ZC181349</span>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[190px_1fr]">
                        <dt className="text-muted-foreground">Contact</dt>
                        <dd className="font-semibold text-primary">
                          <a
                            href="mailto:contact@sevenoakprestige.com"
                            className="underline-offset-4 hover:underline"
                          >
                            contact@sevenoakprestige.com
                          </a>{" "}
                          <span className="font-normal text-muted-foreground">
                            · WhatsApp +44 7447 488755
                          </span>
                        </dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>

                <p className="font-body text-body-sm text-muted-foreground">
                  Notre adresse est un siège administratif et de domiciliation,
                  pas un bureau d’accueil : tout se fait en ligne, sans
                  rendez-vous.
                </p>
              </div>
            </div>

            {/* UK Subsidiary Banner */}
            <Card className="border-forest-green bg-forest-green text-white">
              <CardContent
                data-surface="forest"
                className="flex flex-col items-start justify-between gap-gutter-md pt-gutter-lg sm:flex-row sm:items-center"
              >
                <div className="flex flex-col gap-1">
                  <Heading as="h3" variant="headline-sm">
                    Vous avez déjà une société en France ?
                  </Heading>
                  <Text as="p" variant="body-sm" muted>
                    Créez sa filiale britannique : 599 £ tout compris, statuts
                    sur mesure, vérification d’identité jusqu’à trois personnes
                    et adresse complète à Londres pendant 12 mois.
                  </Text>
                </div>
                <Button asChild size="lg" className="shrink-0">
                  <Link href="/fr/services/uk-subsidiary-formation">
                    <span>Créer une filiale britannique</span>
                    <ArrowRight strokeWidth={1.75} />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 9. White — Comment ça marche */}
        <Section id="how-t" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Du paiement à votre société en quatre étapes."
            />
            <ol className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_STEPS.map((s) => (
                <li key={s.step}>
                  <Card className="h-full">
                    <CardHeader className="gap-3">
                      <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary font-mono text-label-sm font-semibold text-primary-foreground">
                        {s.step}
                      </span>
                      <CardTitle className="font-headline text-title-lg text-primary">
                        {s.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text as="p" variant="body-sm" muted>
                        {s.description}
                      </Text>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* 10. Ivory — Côté France */}
        <Section id="france" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Côté France"
              title="Ce qu’il faut valider avec votre expert-comptable."
              description="Nous gérons tout le côté britannique. Quelques règles françaises restent de votre ressort ; mieux vaut les connaître dès le départ."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
              {FRANCE_RULES.map((rule) => (
                <Card key={rule.title} className="flex h-full flex-col justify-between">
                  <CardHeader>
                    <CardTitle className="font-headline text-title-lg text-primary">
                      {rule.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between gap-4">
                    <Text as="p" variant="body-sm" muted>
                      {rule.body}
                    </Text>
                    {"href" in rule && rule.href ? (
                      <Link
                        href={rule.href}
                        className="inline-flex items-center gap-1 font-body text-body-sm font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        <span>{rule.linkLabel}</span>
                        <ArrowRight strokeWidth={1.75} className="size-3.5" />
                      </Link>
                    ) : null}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 11. White — Ce dont nous avons besoin */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Ce dont nous avons besoin"
              title="Quatre éléments, envoyés en ligne."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {REQUIRED_ITEMS.map((item) => (
                <Card key={item.title} className="h-full">
                  <CardHeader className="gap-3">
                    <BrandIcon icon={item.icon} framed size="sm" />
                    <CardTitle className="font-headline text-title-lg text-primary">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text as="p" variant="body-sm" muted>
                      {item.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 12. Ivory — Shared Reviews Carousel */}
        <ReviewsSection surface="ivory" divider />

        {/* 13. White — Standard 2-Column FAQ (all 12 French FAQs) */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Les questions que se posent les entrepreneurs français.
                </Heading>
                <Text variant="body-md" muted>
                  Fiscalité, KYC, compte bancaire, Brexit et coûts annuels
                  expliqués simplement.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <Separator />

            <div className="flex flex-col items-center gap-gutter-md text-center">
              <p className="font-body text-label-sm text-muted-foreground">
                Rédigé par{" "}
                <strong className="font-semibold text-foreground">
                  Isaac Jackson
                </strong>
                , Founder &amp; Managing Director · Mis à jour en décembre 2026
                · Seven Oak Prestige n’est pas un cabinet de conseil fiscal.
              </p>
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask your question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 14. Ivory — Related Guides Carousel */}
        <RelatedGuidesSection
          surface="ivory"
          divider
          guides={FRANCE_GUIDES}
          title="Guides pratiques pour les fondateurs en France"
          description="Tout comprendre sur la création, la fiscalité, le compte bancaire et le comparatif UK Ltd vs SASU."
          viewAllLabel="Voir tous les guides"
          readMoreLabel="Lire l'article"
          prevLabel="Faire défiler vers la gauche"
          nextLabel="Faire défiler vers la droite"
        />

        {/* 15. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Prêt à créer votre société au Royaume-Uni ?
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Choisissez votre offre maintenant, ou décrivez-nous votre activité
              sur WhatsApp : nous vous recommanderons la bonne formule, en
              français.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#offres">
                  <span>Voir les offres</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Écrivez-nous sur WhatsApp</span>
                </a>
              </Button>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-2 font-body text-body-sm text-ivory/80 hover:text-foreground"
            >
              <GoogleLogo className="size-4" />
              <span className="flex items-center gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </span>
              <span>Avis vérifiés sur Google</span>
              <ArrowUpRight className="size-4 text-primary" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
