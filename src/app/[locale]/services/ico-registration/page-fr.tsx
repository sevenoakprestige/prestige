"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  FileText,
  Hash,
  Home,
  Loader2,
  Lock,
  MessageCircle,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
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
import { FilingStampAnimation } from "@/components/ds/TrustAnimations";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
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
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ICO_CHECKOUT_URL,
  ICO_GOOGLE_REVIEWS_URL,
  ICO_SITE_URL,
} from "./ico-data";

const ICO_PAGE_URL_FR = `${ICO_SITE_URL}/fr/services/ico-registration`;

const ICO_WA_QUESTION_FR =
  "https://wa.me/447447488755?text=Bonjour%20l%27%C3%A9quipe%20Seven%20Oak%20Prestige%2C%20j%27ai%20une%20question%20sur%20l%27enregistrement%20ICO.%20Nom%20de%20la%20soci%C3%A9t%C3%A9%20%3A%20";
const ICO_WA_LETTER_FR =
  "https://wa.me/447447488755?text=Bonjour%20l%27%C3%A9quipe%20Seven%20Oak%20Prestige%2C%20ma%20soci%C3%A9t%C3%A9%20a%20re%C3%A7u%20un%20courrier%20de%20l%27ICO%20concernant%20la%20redevance%20de%20protection%20des%20donn%C3%A9es.%20Nom%20ou%20num%C3%A9ro%20de%20la%20soci%C3%A9t%C3%A9%20%3A%20";
const ICO_WA_QUOTE_FR =
  "https://wa.me/447447488755?text=Bonjour%20l%27%C3%A9quipe%20Seven%20Oak%20Prestige%2C%20ma%20soci%C3%A9t%C3%A9%20compte%20plus%20de%2010%20salari%C3%A9s%20et%20un%20chiffre%20d%27affaires%20sup%C3%A9rieur%20%C3%A0%20%C2%A3632%E2%80%AF000.%20Merci%20de%20me%20transmettre%20un%20devis%20pour%20l%27enregistrement%20ICO.%20Nom%20de%20la%20soci%C3%A9t%C3%A9%20%3A%20";

const HERO_POINTS_FR = [
  "Frais ICO inclus, sans TVA ajoutée",
  "Vérification préalable des exemptions",
  "Un court questionnaire par e-mail",
  "Dirigeants de tous pays acceptés",
] as const;

const SUMMARY_ROWS_FR = [
  { label: "Vérification d’exemption et de palier", value: "Incluse" },
  { label: "Dossier préparé et soumis", value: "Inclus" },
  { label: "Redevance ICO (palier 1)", value: "Incluse" },
  { label: "Numéro d’enregistrement", value: "Par e-mail" },
  { label: "Certificat ICO", value: "Par e-mail" },
] as const;

const KEY_FACTS_FR = [
  { value: "£94", label: "Frais ICO inclus, sans TVA" },
  { value: "12 mois", label: "Sur le registre de l’ICO" },
  { value: "Monde entier", label: "Quel que soit le pays des dirigeants" },
  { value: "5.0 ★", label: "Excellent sur Google", href: ICO_GOOGLE_REVIEWS_URL },
] as const;

const WHO_ROWS_FR: Array<{
  activity: string;
  status: "Généralement oui" | "Oui" | "Souvent exempté" | "Pas encore";
  tone: "yes" | "maybe" | "no";
}> = [
  {
    activity: "Applications, logiciels ou plateformes conservant des données utilisateurs",
    status: "Généralement oui",
    tone: "yes",
  },
  {
    activity: "Consultants et agences traitant les données personnelles de clients",
    status: "Généralement oui",
    tone: "yes",
  },
  {
    activity: "Recrutement, ou publicité pour le compte d’autres entreprises",
    status: "Oui",
    tone: "yes",
  },
  {
    activity: "Abonnements, adhésions et communautés en ligne",
    status: "Généralement oui",
    tone: "yes",
  },
  {
    activity: "Vidéosurveillance dans vos locaux pour prévenir la délinquance",
    status: "Oui",
    tone: "yes",
  },
  {
    activity: "Uniquement votre propre personnel, prospection et gestion commerciale",
    status: "Souvent exempté",
    tone: "maybe",
  },
  {
    activity: "Société immatriculée mais pas encore en activité",
    status: "Pas encore",
    tone: "no",
  },
];

const ORDER_INCLUDED_FR = [
  "Vérification d’exemption et de palier avant le dépôt",
  "Préparation et soumission de la demande pour votre compte",
  "Paiement de la redevance ICO (palier 1) en votre nom",
  "Numéro d’enregistrement et certificat envoyés par e-mail",
  "Inscription de votre société au registre public de l’ICO",
] as const;

const DELIVERABLES_FR = [
  {
    title: "Votre numéro d’enregistrement",
    description:
      "La référence officielle prouvant l’enregistrement de votre société. À afficher sur votre site, politique de confidentialité et contrats.",
  },
  {
    title: "Votre certificat ICO",
    description:
      "Le certificat officiel transmis au format PDF, prêt pour les clients, partenaires ou plateformes qui le demandent.",
  },
  {
    title: "Votre fiche au registre public",
    description:
      "Toute personne peut rechercher votre société et vérifier qu’elle a bien acquitté la redevance de protection des données.",
  },
  {
    title: "12 mois d’enregistrement",
    description:
      "L’enregistrement est annuel. Nous vous rappelons l’échéance avant expiration afin d’éviter toute interruption.",
  },
] as const;

const STEPS_FR = [
  {
    title: "Commandez en ligne",
    description: "Indiquez le nom de votre société et réglez £94 par carte.",
  },
  {
    title: "Répondez au questionnaire",
    description:
      "Nous vous envoyons quelques questions par e-mail sur votre société et l’usage des données personnelles.",
  },
  {
    title: "Nous vérifions et déposons",
    description:
      "Nous confirmons votre palier et toute exemption éventuelle, soumettons le dossier et payons la redevance ICO.",
  },
  {
    title: "Recevez votre certificat",
    description:
      "L’ICO confirme généralement dès le jour ouvré suivant. Nous vous transmettons le numéro et le certificat dès leur émission.",
  },
] as const;

const COMPARISON_FR = [
  {
    feature: "Prix payé",
    ours: "£94, sans TVA ajoutée",
    others: "TVA souvent ajoutée au paiement",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "Redevance ICO",
    ours: "Incluse",
    others: "Généralement incluse",
    oursOk: true,
    othersOk: true,
  },
  {
    feature: "Vérification d’exemption",
    ours: "Effectuée avant le dépôt",
    others: "Souvent laissée à votre charge",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "Seuils de taille",
    ours: "Affichés avant de payer",
    others: "Souvent non mentionnés",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "Pour commander",
    ours: "Sans création de compte",
    others: "Souvent création de compte requise",
    oursOk: true,
    othersOk: false,
  },
  {
    feature: "Questions",
    ours: "Une vraie équipe sur WhatsApp",
    others: "Tickets ou files d’attente",
    oursOk: true,
    othersOk: false,
  },
] as const;

const GOOD_TO_KNOW_FR = [
  {
    title: "Ce n’est pas une conformité RGPD complète",
    description:
      "L’enregistrement couvre la redevance annuelle. Votre société doit tout de même protéger les données personnelles et publier une notice de confidentialité.",
  },
  {
    title: "Votre adresse devient publique",
    description:
      "Le registre affiche le siège social de votre société. S’il s’agit de votre domicile, envisagez un siège social à Londres.",
    linkLabel: "Siège social à Londres",
    linkHref: "/fr/services/registered-office-service",
  },
  {
    title: "Une société, un enregistrement",
    description:
      "Chaque société traitant des données personnelles doit s’enregistrer séparément, même si elle appartient au même actionnaire.",
  },
  {
    title: "Ne pas payer peut coûter cher",
    description:
      "L’ICO peut infliger une amende de £400 à une petite société en défaut de paiement. Le maximum légal est de £4 350.",
  },
] as const;

const FAQS_FR = [
  {
    q: "Qu’est-ce que l’enregistrement ICO ?",
    a: "L’enregistrement ICO consiste à acquitter la redevance annuelle de protection des données auprès de l’Information Commission’s Office (ICO), l’autorité britannique de protection des données. Votre société reçoit un numéro d’enregistrement et un certificat, et figure sur le registre public de l’ICO.",
  },
  {
    q: "Ma société britannique doit-elle s’enregistrer auprès de l’ICO ?",
    a: "En général oui, si elle détermine la finalité du traitement des données personnelles (comptes utilisateurs, fichiers clients, recrutement, vidéosurveillance). Certaines sociétés sont exemptées, par exemple lorsqu’elles n’utilisent des données que pour leur propre personnel, leur propre prospection et leur comptabilité. Nous vérifions votre situation avant tout dépôt.",
  },
  {
    q: "Que se passe-t-il si ma société s’avère exemptée ?",
    a: "Nous vous en informons avant toute soumission et vous remboursons intégralement. Si votre activité évolue par la suite, nous pourrons enregistrer la société à ce moment-là.",
  },
  {
    q: "Combien coûte l’enregistrement ICO ?",
    a: "Avec Seven Oak Prestige, le tarif est de £94 pour 12 mois, redevance ICO incluse et sans TVA ajoutée. Ce tarif couvre les sociétés de palier 1. Les redevances officielles de l’ICO varient selon la taille : £52 pour le palier 1, £78 pour le palier 2 et £3 763 pour le palier 3.",
  },
  {
    q: "De quel palier relève ma société ?",
    a: "Le palier 1 couvre les sociétés dont le chiffre d’affaires ne dépasse pas £632 000 ou qui emploient au maximum 10 salariés. Remplir l’un des deux critères suffit, si bien que la plupart des petites et nouvelles sociétés relèvent du palier 1. Le palier 2 va jusqu’à £36 millions de chiffre d’affaires ou 250 salariés. Pour les paliers 2 ou 3, contactez-nous pour un devis avant de payer.",
  },
  {
    q: "Je réside hors du Royaume-Uni. Ma société doit-elle quand même s’enregistrer ?",
    a: "Oui, si votre société britannique utilise des données personnelles et n’est pas exemptée. L’obligation incombe à la société, indépendamment du pays de résidence de ses dirigeants. Nous enregistrons des sociétés pour des dirigeants du monde entier.",
  },
  {
    q: "Ma société a reçu un courrier de l’ICO. Que faire ?",
    a: "Ne l’ignorez pas. L’ICO écrit aux sociétés britanniques pour leur demander de régler la redevance ou d’expliquer pourquoi elles sont exemptées. Écrivez-nous avec le nom ou le numéro de votre société et nous prendrons le relais.",
  },
  {
    q: "Ma société n’a pas encore commencé son activité. Dois-je payer ?",
    a: "Pas encore. L’ICO indique que les sociétés n’ayant pas démarré leur activité n’ont pas à payer la redevance. La situation change dès le lancement : contactez-nous lorsque vous serez prêt.",
  },
  {
    q: "Combien de temps cela prend-il ?",
    a: "Nous démarrons dès réception de votre court questionnaire. Une fois la demande payée et soumise, l’ICO confirme généralement dès le jour ouvré suivant et publie la fiche sur son registre sous sept jours ouvrés.",
  },
  {
    q: "Quelles informations devez-vous recueillir ?",
    a: "Le nom et le numéro de votre société, son siège social, l’effectif, le chiffre d’affaires, les éventuels noms commerciaux, une personne de contact et la manière dont les données personnelles sont utilisées. Si vous avez un délégué à la protection des données (DPO), nous aurons également besoin de ses coordonnées.",
  },
  {
    q: "Quelles informations apparaîtront sur le registre public ?",
    a: "La dénomination sociale, le siège social, les noms commerciaux éventuels, le numéro d’enregistrement, le palier tarifaire et les dates de début et d’expiration. Si vous avez désigné un DPO, ses coordonnées figurent aussi. Le nom de votre contact opérationnel courant n’est pas publié.",
  },
  {
    q: "Faut-il renouveler chaque année ?",
    a: "Oui, tous les 12 mois tant que votre société reste soumise à l’obligation d’enregistrement. Nous vous contactons avant la date d’expiration afin que vous puissiez renouveler à temps.",
  },
  {
    q: "Puis-je obtenir un remboursement ?",
    a: "Oui. Vous bénéficiez d’un remboursement intégral si votre société est exemptée, si vous ne passez pas notre contrôle de conformité ou si vous annulez avant la fin de ce contrôle. Une fois la redevance ICO versée pour votre compte, le paiement n’est plus remboursable. Cela n’affecte pas vos droits légaux.",
  },
  {
    q: "Seven Oak Prestige fait-elle partie de l’ICO ?",
    a: "Non. Nous sommes une société britannique indépendante qui prépare et dépose les dossiers pour ses clients. Nous sommes nous-mêmes inscrits au registre de l’ICO sous le numéro ZC181349.",
  },
] as const;

const SERVICE_SCHEMA_FR = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Service d’enregistrement ICO Royaume-Uni",
  serviceType: "Enregistrement ICO et redevance de protection des données",
  url: ICO_PAGE_URL_FR,
  areaServed: "Worldwide",
  description:
    "Enregistrez votre société britannique auprès de l’ICO pour £94, redevance ICO incluse et sans TVA ajoutée. Vérification, dépôt et certificat par e-mail. Dirigeants du monde entier.",
  offers: {
    "@type": "Offer",
    name: "Enregistrement ICO pour sociétés de palier 1, 12 mois, redevance ICO incluse",
    price: "94",
    priceCurrency: "GBP",
    url: `${ICO_PAGE_URL_FR}#order`,
  },
  provider: {
    "@type": "Organization",
    name: "Seven Oak Prestige",
    url: `${ICO_SITE_URL}/`,
    logo: `${ICO_SITE_URL}/seven-oak-logo-stacked-dark.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
    sameAs: [
      "https://www.linkedin.com/company/sevenoakprestige/",
      ICO_GOOGLE_REVIEWS_URL,
    ],
  },
};

const FAQ_SCHEMA_FR = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS_FR.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const DELIVERABLE_ICONS = [Hash, FileText, Search, Calendar] as const;
const GOOD_TO_KNOW_ICONS = [Lock, Home, Building2, ShieldAlert] as const;

export default function IcoRegistrationPageFr() {
  const [previewName, setPreviewName] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [companyNumber, setCompanyNumber] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [nameEdited, setNameEdited] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [statusError, setStatusError] = React.useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("order") === "success") {
      setOrderSuccess(true);
    }
  }, []);

  const displayRegisterName =
    (previewName || companyName).trim().toUpperCase() || "VOTRE SOCIÉTÉ LTD";

  const handlePreviewChange = (value: string) => {
    const trimmed = value.slice(0, 80);
    setPreviewName(trimmed);
    if (!nameEdited) {
      setCompanyName(trimmed);
    }
  };

  const handleCompanyChange = (value: string) => {
    setNameEdited(true);
    setCompanyName(value);
    setPreviewName(value.slice(0, 80));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCompany = companyName.trim();
    const trimmedEmail = email.trim();
    const trimmedNumber = companyNumber.trim();

    if (!trimmedCompany) {
      setStatusError("Veuillez indiquer le nom de votre société.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatusError(
        "Veuillez indiquer une adresse e-mail valide pour recevoir votre questionnaire."
      );
      return;
    }

    setSubmitting(true);
    setStatusError(null);

    try {
      const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "begin_checkout",
        service: "ico",
        value: 94,
        currency: "GBP",
      });
    } catch {
      // ignore analytics errors
    }

    try {
      const res = await fetch(ICO_CHECKOUT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: "ico",
          company: trimmedCompany,
          number: trimmedNumber,
          email: trimmedEmail,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string };
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("Checkout unavailable");
    } catch {
      setSubmitting(false);
      setStatusError("fallback");
    }
  };

  const waFallbackUrl = `https://wa.me/447447488755?text=${encodeURIComponent(
    `Bonjour l'équipe Seven Oak Prestige, je souhaite un enregistrement ICO (£94) pour ${companyName.trim()}. Numéro de société : ${companyNumber.trim() || "-"}.`
  )}`;

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA_FR) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA_FR) }}
      />

      <main>
        {/* 1. Forest Green Hero */}
        <Section surface="forest" className="pt-28 pb-14 md:pt-32 md:pb-20">
          <div className="flex flex-col gap-gutter-lg">
            <PageBreadcrumb
              surface="forest"
              items={[
                { label: "Accueil", href: "/fr" },
                { label: "Services", href: "/fr/services" },
                { label: "Enregistrement ICO" },
              ]}
            />

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col gap-gutter-md">
                <span className="eyebrow">
                  Protection des données pour sociétés UK
                </span>

                <Heading as="h1" variant="display-lg" className="max-w-2xl">
                  Enregistrement ICO pour votre société britannique.{" "}
                  <span className="text-white/85">£94, frais ICO inclus.</span>
                </Heading>

                <Text variant="body-lg" className="font-medium text-white">
                  Enregistré en bonne et due forme. Certificat dans votre boîte mail.
                </Text>

                <Text variant="body-md" muted className="max-w-xl">
                  Si votre société utilise des données personnelles, la loi
                  britannique exige généralement son enregistrement auprès de
                  l’ICO et le paiement d’une redevance annuelle. Nous vérifions
                  votre obligation, déposons le dossier, réglons la redevance
                  ICO et vous envoyons votre certificat.
                </Text>

                <ul className="grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {HERO_POINTS_FR.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 font-body text-body-sm text-ivory/90"
                    >
                      <Check
                        strokeWidth={1.75}
                        className="mt-0.5 size-4 shrink-0 text-white"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-gutter-sm pt-2 sm:flex-row sm:flex-wrap">
                  <Button asChild size="lg">
                    <a href="#order">
                      <span>Enregistrer ma société £94</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a
                      href={ICO_WA_QUESTION_FR}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      <span>Nous écrire sur WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>

              {/* Right Summary Card */}
              <div data-surface="white">
                <Card variant="elevated" className="border-white/10">
                  <CardHeader>
                    <CardTitle className="font-headline text-title-lg text-primary">
                      Enregistrement ICO
                    </CardTitle>
                    <CardDescription>
                      Une société britannique · 12 mois
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <dl className="divide-y divide-border">
                      {SUMMARY_ROWS_FR.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-4 py-2.5 font-body text-body-sm"
                        >
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="shrink-0 font-semibold text-primary">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="flex items-baseline justify-between border-t border-border pt-4">
                      <span className="font-body text-body-md font-semibold text-foreground">
                        Total
                      </span>
                      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        £94{" "}
                        <span className="font-body text-label-sm font-normal text-muted-foreground">
                          sans TVA
                        </span>
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex-col items-stretch gap-3">
                    <Button asChild size="lg" className="w-full">
                      <a href="#order">
                        <span>Enregistrer ma société</span>
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                    <Text variant="label-sm" muted className="text-center">
                      Paiement sécurisé par carte via Stripe
                    </Text>
                    <div className="rounded-lg bg-secondary/70 px-3.5 py-2.5 font-body text-label-sm text-foreground">
                      <strong className="font-semibold">
                        Vous avez reçu un courrier de l’ICO ?
                      </strong>{" "}
                      <a
                        href="#letter"
                        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      >
                        Voir la marche à suivre
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            {KEY_FACTS_FR.map((fact) =>
              "href" in fact && fact.href ? (
                <a
                  key={fact.label}
                  href={fact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group transition-opacity hover:opacity-80"
                >
                  <Metric value={fact.value} label={`${fact.label} ↗`} />
                </a>
              ) : (
                <Metric
                  key={fact.label}
                  value={fact.value}
                  label={fact.label}
                />
              )
            )}
          </div>
        </Section>

        {/* 3. White — Who Needs It */}
        <Section id="who" surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Qui est concerné"
              title="Votre société doit-elle s’enregistrer auprès de l’ICO ?"
              description="Cela dépend de l’usage que votre société fait des données personnelles (noms, e-mails, fichiers clients ou images de vidéosurveillance)."
            />

            <Card className="overflow-hidden border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-white">
                      Activité de votre société
                    </TableHead>
                    <TableHead className="w-[190px] text-white">
                      Enregistrement ICO ?
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {WHO_ROWS_FR.map((row) => (
                    <TableRow key={row.activity}>
                      <TableCell className="font-medium text-foreground">
                        {row.activity}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={row.tone === "yes" ? "forest" : "ghost"}
                        >
                          {row.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <Text variant="label-sm" muted>
              À titre indicatif uniquement, car une seule activité peut modifier
              la réponse. Nous vérifions votre situation avant tout dépôt.
            </Text>

            <Card variant="ivory" className="border-l-4 border-l-primary p-5 sm:p-6">
              <Text variant="body-md" className="leading-relaxed text-foreground">
                L’enregistrement ICO correspond à la redevance annuelle de
                protection des données que la plupart des sociétés britanniques
                traitant des données personnelles doivent régler à l’Information
                Commission’s Office. Seven Oak Prestige s’en occupe pour £94,
                redevance ICO de palier 1 incluse et sans TVA ajoutée. Nous
                vérifions votre obligation, soumettons le dossier et vous
                envoyons votre numéro d’enregistrement et votre certificat par
                e-mail.
              </Text>
            </Card>
          </div>
        </Section>

        {/* 4. Ivory — Received a Letter */}
        <Section id="letter" surface="ivory" divider>
          <Card className="border-l-4 border-l-primary bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <Heading as="h2" variant="headline-sm">
                  Vous avez reçu un courrier de l’ICO ?
                </Heading>
                <Text variant="body-md" muted>
                  L’ICO écrit aux sociétés britanniques au sujet de la redevance
                  de protection des données, généralement à leur siège social,
                  pour demander le paiement ou une justification d’exemption. Ne
                  laissez pas ce courrier sans réponse : écrivez-nous et nous
                  prenons le relais.
                </Text>
              </div>
              <Button asChild size="lg" className="shrink-0">
                <a
                  href={ICO_WA_LETTER_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Nous écrire sur WhatsApp</span>
                </a>
              </Button>
            </div>
          </Card>
        </Section>

        {/* 5. White — Order £94 */}
        <Section id="order" surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Un tarif clair"
              title="£94. La redevance ICO est déjà incluse."
              description="Commandez en une minute. Nous vous envoyons votre court questionnaire juste après le paiement."
            />

            <FilingStampAnimation locale="fr" variant="ico" />

            {orderSuccess && (
              <Alert variant="forest">
                <ShieldCheck strokeWidth={1.75} />
                <AlertTitle>Paiement reçu, merci.</AlertTitle>
                <AlertDescription>
                  Nous allons vous envoyer votre court questionnaire ICO par e-mail.
                </AlertDescription>
              </Alert>
            )}

            <Card className="overflow-hidden border-border shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
                <div
                  data-surface="forest"
                  className="flex flex-col justify-between gap-gutter-md bg-background p-6 text-foreground sm:p-8"
                >
                  <div>
                    <Heading as="h3" variant="title-lg" className="text-white">
                      Enregistrement ICO
                    </Heading>
                    <p className="mt-2 font-mono text-display-md font-semibold tabular-nums text-white">
                      £94
                    </p>
                    <Text variant="body-sm" className="mt-1 text-ivory/80">
                      12 mois · frais ICO inclus · sans TVA ajoutée
                    </Text>
                  </div>

                  <ul className="space-y-3">
                    {ORDER_INCLUDED_FR.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-body-sm text-ivory/90"
                      >
                        <Check
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-white"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form
                  onSubmit={handleCheckout}
                  className="flex flex-col gap-4 bg-card p-6 sm:p-8"
                >
                  <Heading as="h3" variant="title-lg">
                    Enregistrer votre société
                  </Heading>

                  <FormField id="ico-company-name" label="Nom de la société" required>
                    <Input
                      id="ico-company-name"
                      type="text"
                      autoComplete="organization"
                      maxLength={160}
                      placeholder="Votre Société Ltd"
                      value={companyName}
                      onChange={(e) => handleCompanyChange(e.target.value)}
                    />
                  </FormField>

                  <FormField
                    id="ico-company-number"
                    label="Numéro de société (si vous l’avez)"
                  >
                    <Input
                      id="ico-company-number"
                      type="text"
                      maxLength={8}
                      autoComplete="off"
                      placeholder="ex. 16903092"
                      value={companyNumber}
                      onChange={(e) => setCompanyNumber(e.target.value)}
                    />
                  </FormField>

                  <FormField id="ico-email" label="E-mail" required>
                    <Input
                      id="ico-email"
                      type="email"
                      autoComplete="email"
                      placeholder="vous@societe.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormField>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="mt-1 w-full"
                  >
                    {submitting ? (
                      <>
                        <Loader2 strokeWidth={1.75} className="animate-spin" />
                        <span>Ouverture du paiement sécurisé…</span>
                      </>
                    ) : (
                      <>
                        <span>Payer £94 en toute sécurité</span>
                        <ArrowRight strokeWidth={1.75} />
                      </>
                    )}
                  </Button>

                  {statusError === "fallback" ? (
                    <Alert variant="destructive">
                      <AlertDescription>
                        Le paiement sécurisé n’a pas pu s’ouvrir.{" "}
                        <a
                          href={waFallbackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline underline-offset-4"
                        >
                          Commander sur WhatsApp à la place
                        </a>
                        .
                      </AlertDescription>
                    </Alert>
                  ) : statusError ? (
                    <p
                      role="status"
                      className="font-body text-label-sm text-destructive"
                    >
                      {statusError}
                    </p>
                  ) : null}

                  <Text variant="label-sm" muted className="text-center">
                    Paiement sécurisé par carte via Stripe. Vous préférez poser
                    une question d’abord ?{" "}
                    <a
                      href={ICO_WA_QUESTION_FR}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                    >
                      Écrivez-nous sur WhatsApp
                    </a>
                  </Text>
                </form>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              <Card variant="ivory" className="p-5">
                <p className="font-body text-body-sm font-semibold text-primary">
                  £94 couvre la majorité des petites sociétés
                </p>
                <Text variant="body-sm" muted className="mt-1">
                  Chiffre d’affaires jusqu’à £632 000 ou 10 salariés maximum.
                  Un seul des deux critères suffit.
                </Text>
              </Card>
              <Card variant="ivory" className="p-5">
                <p className="font-body text-body-sm font-semibold text-primary">
                  Société plus grande ?
                </p>
                <Text variant="body-sm" muted className="mt-1">
                  Au-delà de ces deux seuils, la redevance ICO est plus élevée.{" "}
                  <a
                    href={ICO_WA_QUOTE_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                  >
                    Demandez un devis
                  </a>{" "}
                  avant de payer.
                </Text>
              </Card>
            </div>

            <Text variant="label-sm" muted className="text-center">
              Remboursement intégral si votre société s’avère exemptée ou si
              vous annulez avant la fin de notre contrôle de conformité. Cela
              n’affecte pas vos droits légaux.{" "}
              <Link
                href="/fr/refund"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Politique de remboursement
              </Link>
            </Text>
          </div>
        </Section>

        {/* 6. Ivory — What You Receive */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Ce que vous recevez"
              title="La preuve que votre société prend la protection des données au sérieux."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERABLES_FR.map((item, idx) => {
                const Icon = DELIVERABLE_ICONS[idx];
                return (
                  <Card key={item.title} className="bg-card p-6">
                    <div className="flex flex-col gap-3">
                      <BrandIcon icon={Icon} framed />
                      <Heading as="h3" variant="title-md">
                        {item.title}
                      </Heading>
                      <Text variant="body-sm" muted>
                        {item.description}
                      </Text>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 7. White — Public Register Preview */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Ce que voit le public"
              title="Votre société sur le registre de l’ICO."
            />

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.15fr_0.85fr]">
              <Card variant="elevated" className="p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-label-sm uppercase tracking-wider text-muted-foreground">
                    Registre ICO des redevables
                  </span>
                  <Badge variant="ghost">Exemple</Badge>
                </div>

                <Heading
                  as="h3"
                  variant="headline-sm"
                  className="mb-4 break-words text-primary"
                >
                  {displayRegisterName}
                </Heading>

                <dl className="divide-y divide-border">
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">
                      Référence d’enregistrement
                    </dt>
                    <dd className="font-semibold text-foreground">
                      Délivrée par l’ICO
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">Adresse</dt>
                    <dd className="font-semibold text-foreground">
                      Votre siège social
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">Palier de redevance</dt>
                    <dd className="font-semibold text-foreground">Palier 1</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">
                      Fin de l’enregistrement
                    </dt>
                    <dd className="font-semibold text-foreground">
                      12 mois plus tard
                    </dd>
                  </div>
                </dl>
              </Card>

              <div className="flex flex-col gap-gutter-sm">
                <Heading as="h3" variant="title-lg">
                  Visualisez votre fiche
                </Heading>
                <Text variant="body-md" muted>
                  Clients, partenaires et plateformes peuvent consulter ce
                  registre pour confirmer que votre société est en règle.
                </Text>
                <div className="pt-2">
                  <FormField id="ico-preview-name" label="Nom de votre société">
                    <Input
                      id="ico-preview-name"
                      type="text"
                      maxLength={80}
                      autoComplete="off"
                      placeholder="Saisissez le nom de votre société"
                      value={previewName}
                      onChange={(e) => handlePreviewChange(e.target.value)}
                    />
                  </FormField>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 8. Ivory — How It Works */}
        <Section id="how" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Quatre étapes, dont seulement deux pour vous."
            />

            <ol className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {STEPS_FR.map((step, idx) => (
                <li key={step.title}>
                  <Card className="h-full bg-card p-6">
                    <div className="flex flex-col gap-3">
                      <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary font-mono text-label-md font-semibold tabular-nums text-white">
                        {idx + 1}
                      </span>
                      <Heading as="h3" variant="title-md">
                        {step.title}
                      </Heading>
                      <Text variant="body-sm" muted>
                        {step.description}
                      </Text>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* 9. White — Compare */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Comparer"
              title="Le prix affiché est le prix payé."
            />

            <Card className="overflow-hidden border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-white">Critère</TableHead>
                    <TableHead className="text-white">
                      Seven Oak Prestige
                    </TableHead>
                    <TableHead className="text-white/85">
                      De nombreux prestataires en ligne
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_FR.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-semibold text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-2 font-body text-body-sm text-foreground">
                          <Check
                            strokeWidth={1.75}
                            className="size-4 shrink-0 text-primary"
                          />
                          {row.ours}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-2 font-body text-body-sm text-muted-foreground">
                          {row.othersOk ? (
                            <Check
                              strokeWidth={1.75}
                              className="size-4 shrink-0 text-primary"
                            />
                          ) : (
                            <X
                              strokeWidth={1.75}
                              className="size-4 shrink-0 text-muted-foreground"
                            />
                          )}
                          {row.others}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <Text variant="label-sm" muted>
              Sur la base des conditions publiées par des agents de création
              britanniques en décembre 2026. Les conditions varient selon les
              prestataires.
            </Text>
          </div>
        </Section>

        {/* 10. Ivory — Good To Know */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Bon à savoir"
              title="Quatre points à connaître avant de vous enregistrer."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {GOOD_TO_KNOW_FR.map((item, idx) => {
                const Icon = GOOD_TO_KNOW_ICONS[idx];
                return (
                  <Card key={item.title} className="bg-card p-6">
                    <div className="flex flex-col gap-3">
                      <BrandIcon icon={Icon} framed />
                      <Heading as="h3" variant="title-md">
                        {item.title}
                      </Heading>
                      <Text variant="body-sm" muted>
                        {item.description}
                      </Text>
                      {"linkHref" in item && item.linkHref && (
                        <Link
                          href={item.linkHref}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-primary underline-offset-4 hover:underline"
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                        </Link>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 11. White — Accounting Cross-Sell */}
        <Section surface="white" divider>
          <Card variant="ivory" className="border-l-4 border-l-primary p-6 sm:p-8">
            <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <Heading as="h2" variant="headline-sm">
                  Vous venez de créer votre société britannique ?
                </Heading>
                <Text variant="body-md" muted>
                  L’enregistrement ICO fait partie de plusieurs obligations
                  annuelles. Nous pouvons aussi gérer vos comptes, votre
                  déclaration d’impôt sur les sociétés et votre Confirmation
                  Statement.
                </Text>
              </div>
              <Button asChild variant="outline" size="lg" className="shrink-0 bg-card">
                <Link href="/fr/services/uk-accounting-non-residents">
                  <span>Voir nos services comptables</span>
                  <ArrowRight strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </Card>
        </Section>

        {/* 12. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="ivory" divider />

        {/* 13. White — Standard 2-Column FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Enregistrement ICO : vos questions.
                </Heading>
                <Text variant="body-sm" muted>
                  L’ICO est l’Information Commission’s Office, anciennement
                  Information Commissioner’s Office jusqu’au 30 septembre 2026.
                  Seven Oak Prestige est indépendant de l’ICO (numéro
                  d’enregistrement ZC181349). Tarifs et règles vérifiés en
                  décembre 2026.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {FAQS_FR.map((faq, idx) => (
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
                  href={ICO_WA_QUESTION_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Posez votre question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 14. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Inscrivez votre société au registre de l’ICO.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £94 pour 12 mois. Redevance ICO incluse, sans TVA ajoutée.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#order">
                  <span>Enregistrer ma société £94</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={ICO_WA_QUESTION_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Nous écrire sur WhatsApp</span>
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
