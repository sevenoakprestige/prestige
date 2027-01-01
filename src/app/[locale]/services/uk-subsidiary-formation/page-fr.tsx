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
  Landmark,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Users,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  EXTRA_DIRECTOR_ADDRESS_PRICE,
  EXTRA_IDV_PRICE,
  GOOGLE_REVIEWS_URL,
  SUBSIDIARY_BASE_PRICE,
} from "./subsidiary-data";

const SUBSIDIARY_PAGE_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/uk-subsidiary-formation";

const WA_ADVISER_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite échanger au sujet de la création d’une filiale britannique pour ma société étrangère."
);

const HERO_BENEFITS_FR = [
  "Détention à 100 % par votre société mère",
  "Statuts (Articles of Association) sur mesure",
  "Vérification d’identité pour jusqu’à 3 personnes",
  "Adresse complète à Londres pendant 12 mois",
  "Aucun dirigeant résident au Royaume-Uni requis",
  "Garantie satisfait ou remboursé*",
] as const;

const PACKAGE_INCLUDES_FR = [
  "Constitution d’une UK Limited Company",
  "Frais de dépôt Companies House (£100)",
  "Statuts de filiale sur mesure",
  "Revue des documents de la société mère",
  "Modèle de résolution du conseil",
  "Vérification d’identité pour jusqu’à 3 personnes",
  "Siège social à Londres (12 mois)",
  "Adresse commerciale virtuelle (12 mois)",
  "Adresse de service dirigeant (jusqu’à 3 dirigeants)",
  "Analyse d’actionnariat et PSC / RLE",
  "Documents constitutifs numériques",
  "Garantie remboursement (selon conditions)",
] as const;

const WHY_SUBSIDIARY_FR = [
  {
    title: "Accéder au marché britannique",
    description:
      "Créez une société opérationnelle britannique dédiée à vos clients au Royaume-Uni.",
  },
  {
    title: "Renforcer la crédibilité commerciale",
    description:
      "Contractez directement avec vos clients et fournisseurs britanniques via une UK Ltd.",
  },
  {
    title: "Séparer la responsabilité juridique",
    description:
      "Disposez d’une entité juridique distincte de votre société mère à l’étranger.",
  },
  {
    title: "Développer vos opérations locales",
    description:
      "Facilitez vos recrutements au Royaume-Uni, comptes fournisseurs et développement commercial.",
  },
  {
    title: "Ouvrir un compte bancaire UK",
    description:
      "Demandez un compte professionnel ou fintech au nom de la filiale (selon éligibilité).",
  },
  {
    title: "Conserver le contrôle du groupe",
    description:
      "Maintenez une détention à 100 % par votre société mère étrangère.",
  },
] as const;

const PARENT_DOCUMENTS_FR = [
  "Certificat d’immatriculation ou extrait officiel du registre (ex. Kbis)",
  "Registre des associés / actionnaires",
  "Derniers comptes annuels (ou relevé bancaire récent si création récente)",
  "Résolution du conseil approuvant la filiale et les dirigeants (modèle fourni)",
  "Traduction certifiée en anglais pour tout document non rédigé en anglais",
] as const;

const INDIVIDUAL_DOCUMENTS_FR = [
  "Passeport en cours de validité (les cartes d’identité ne sont pas acceptées)",
  "Justificatif de domicile de moins de 3 mois (facture ou relevé bancaire)",
  "Adresse e-mail pour la vérification d’identité à distance",
  "Justificatif de provenance des fonds si des pays de la liste grise GAFI sont concernés",
] as const;

const HOW_IT_WORKS_FR = [
  {
    step: "01",
    title: "Configurez et commandez",
    description:
      "Sélectionnez le pays de la société mère et le nombre de personnes à vérifier.",
  },
  {
    step: "02",
    title: "Revue de structure et KYC",
    description:
      "Nous analysons la structure de la maison mère pendant que chaque personne valide son identité à distance.",
  },
  {
    step: "03",
    title: "Statuts et dépôt",
    description:
      "Nous rédigeons les statuts sur mesure, validons les mentions PSC/RLE et déposons auprès de Companies House.",
  },
  {
    step: "04",
    title: "Votre filiale britannique",
    description:
      "La plupart des filiales sont immatriculées sous 24 à 48 heures après réception des documents et validation KYC.",
  },
] as const;

const SUBSIDIARY_FAQS_FR = [
  {
    q: "Notre société étrangère existante peut-elle utiliser ce service ?",
    a: "Oui. Votre société étrangère devient actionnaire à 100 % d’une nouvelle UK private limited company. Tout — immatriculation, vérifications d’identité et adresses à Londres — est géré à distance, sans obligation d’avoir un dirigeant résident au Royaume-Uni.",
  },
  {
    q: "Qu’est-ce qui est inclus dans le forfait à £599 ?",
    a: "Les frais Companies House de £100, les statuts sur mesure, la revue des documents de la société mère, la vérification d’identité pour jusqu’à 3 personnes, et 12 mois de siège social à Londres, d’adresse commerciale virtuelle et d’adresse de service dirigeant pour jusqu’à 3 dirigeants. Aucune TVA ajoutée.",
  },
  {
    q: "Que se passe-t-il s’il y a plus de 3 personnes à vérifier ou des dirigeants supplémentaires ?",
    a: "Chaque personne supplémentaire coûte £74 pour la vérification d’identité, et chaque dirigeant supplémentaire requiert une adresse de service dirigeant à £35 pour 12 mois. Utilisez le configurateur pour connaître votre total exact.",
  },
  {
    q: "Quels sont les frais de renouvellement à partir de la deuxième année ?",
    a: "Les renouvellements annuels standards sont annoncés clairement : siège social £59, adresse commerciale virtuelle £150 et adresse de service dirigeant £35 par dirigeant. La comptabilité est optionnelle et chiffrée séparément.",
  },
  {
    q: "Qui sont les personnes ayant un contrôle significatif (PSC) ?",
    a: "Cela dépend de la chaîne de détention. Si la société mère remplit les conditions d’une Relevant Legal Entity (RLE), elle est enregistrée en tant que telle. Sinon, nous remontons jusqu’aux personnes physiques détenant la majorité ou le contrôle. Nous préparons le registre correctement pour vous.",
  },
  {
    q: "Quels documents la société mère doit-elle fournir ?",
    a: "Certificat d’immatriculation (ou extrait officiel du registre), registre des associés/actionnaires, derniers comptes annuels (ou relevé bancaire récent) et une résolution approuvant la filiale. Les documents non anglophones nécessitent une traduction certifiée en anglais.",
  },
  {
    q: "Combien de temps prend l’immatriculation ?",
    a: "La majorité des filiales britanniques sont immatriculées sous 24 à 48 heures après réception du dossier complet et validation des contrôles de conformité.",
  },
  {
    q: "Que comprend l’adresse complète à Londres ?",
    a: "Trois adresses au 124 City Road, Londres pendant 12 mois : siège social (Companies House et HMRC), adresse commerciale virtuelle (factures et site web) et adresse de service dirigeant (préserve l’adresse personnelle hors du registre public). Le courrier officiel est numérisé et envoyé par e-mail.",
  },
  {
    q: "Proposez-vous la comptabilité pour les filiales britanniques ?",
    a: "Oui. Les structures de groupe et obligations de reporting étant variées, nous établissons un devis comptable annuel personnalisé après analyse de votre montage.",
  },
  {
    q: "Proposez-vous une garantie satisfait ou remboursé ?",
    a: "Oui. Si nous ne pouvons pas accepter votre dossier suite aux contrôles de conformité, ou si vous annulez avant le dépôt auprès de Companies House, nous remboursons votre paiement intégralement. Les frais officiels de dépôt ne sont plus remboursables une fois déposés.",
  },
  {
    q: "Acceptez-vous les sociétés mères de tous les pays ?",
    a: "Nous étudions chaque groupe au cas par cas. Les structures liées à des pays de la liste grise GAFI font l’objet de contrôles renforcés incluant la provenance des fonds. Nous ne pouvons pas accepter les entités ou personnes liées à des pays de la liste noire GAFI.",
  },
] as const;

const COMMON_COUNTRIES_FR = [
  "France",
  "États-Unis",
  "Allemagne",
  "Pays-Bas",
  "Espagne",
  "Italie",
  "Irlande",
  "Suisse",
  "Belgique",
  "Luxembourg",
  "Canada",
  "Émirats arabes unis",
  "Arabie saoudite",
  "Inde",
  "Singapour",
  "Hong Kong",
  "Chine",
  "Australie",
  "Japon",
  "Turquie",
  "Autre pays",
] as const;

function buildSchemasFr() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Création de filiale britannique (UK Subsidiary)",
      serviceType: "Immatriculation d’une filiale britannique détenue à 100 %",
      url: SUBSIDIARY_PAGE_URL_FR,
      description:
        "Créez une filiale britannique détenue à 100 % par votre société étrangère pour £599. Frais Companies House, statuts sur mesure, vérification d’identité pour 3 personnes et 12 mois d’adresses à Londres inclus.",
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
        price: String(SUBSIDIARY_BASE_PRICE),
        priceCurrency: "GBP",
        url: SUBSIDIARY_PAGE_URL_FR,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SUBSIDIARY_FAQS_FR.map((f) => ({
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

export default function UKSubsidiaryPageFr() {
  const schemas = React.useMemo(() => buildSchemasFr(), []);

  const [parentCountry, setParentCountry] = React.useState("");
  const [activity, setActivity] = React.useState("");
  const [peopleCount, setPeopleCount] = React.useState(3);
  const [extraDirectors, setExtraDirectors] = React.useState(0);

  const extraPeople = Math.max(0, peopleCount - 3);
  const extraIdvCost = extraPeople * EXTRA_IDV_PRICE;
  const extraDirCost = extraDirectors * EXTRA_DIRECTOR_ADDRESS_PRICE;
  const totalPrice = SUBSIDIARY_BASE_PRICE + extraIdvCost + extraDirCost;

  const configWaUrl = buildWhatsAppUrl(
    [
      "Bonjour l’équipe Seven Oak Prestige, je souhaite créer une filiale britannique.",
      parentCountry ? `Pays de la société mère : ${parentCountry}` : "",
      `Nombre de personnes à vérifier : ${peopleCount}`,
      `Dirigeants supplémentaires (adresse de service) : ${extraDirectors}`,
      activity ? `Activité prévue au Royaume-Uni : ${activity}` : "",
      `Total estimé : £${totalPrice}`,
    ]
      .filter(Boolean)
      .join("\n")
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
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Services", href: "/fr#services" },
              { label: "Création de filiale UK" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Expansion internationale · Détention à 100 %
                </span>
                <Heading as="h1" variant="display-md">
                  Votre société étrangère,{" "}
                  <span className="text-white/85">sa filiale britannique.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Immatriculez une UK Limited Company détenue à 100 % par votre
                  groupe. Nous gérons la création, les statuts sur mesure, la
                  vérification d’identité et les adresses à Londres de bout en
                  bout.{" "}
                  <strong className="font-label text-foreground">
                    Forfait complet à £{SUBSIDIARY_BASE_PRICE}
                  </strong>{" "}
                  avec frais Companies House de £100 inclus et sans TVA ajoutée.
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
                  <a href="#configure">
                    <span>Configurer ma filiale UK</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={WA_ADVISER_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Parler à un conseiller</span>
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Noté Excellent sur Google, lire nos avis"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-foreground transition-colors duration-state-change hover:border-white/50"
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
                <Text variant="body-sm" muted>
                  *Selon nos{" "}
                  <Link
                    href="/fr/refund"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    conditions de remboursement
                  </Link>
                  .
                </Text>
              </div>
            </div>

            {/* White Configurator Card inside Forest Hero */}
            <div id="configure" className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Configurateur tarifaire</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Configurez votre filiale britannique
                  </CardTitle>
                  <CardDescription>
                    L’éligibilité finale est confirmée par notre équipe conformité.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <FormField
                    id="parent-country"
                    label="Pays de la société mère"
                  >
                    <Select
                      value={parentCountry}
                      onValueChange={setParentCountry}
                    >
                      <SelectTrigger id="parent-country">
                        <SelectValue placeholder="Sélectionnez un pays" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMMON_COUNTRIES_FR.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField
                    id="uk-activity"
                    label="Activité prévue au Royaume-Uni (optionnel)"
                  >
                    <Input
                      id="uk-activity"
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                      placeholder="ex. vente SaaS, conseil, commerce de gros"
                    />
                  </FormField>

                  <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary p-3">
                    <div>
                      <Text as="p" variant="label-sm">
                        Personnes à vérifier
                      </Text>
                      <Text as="p" variant="body-sm" muted>
                        Jusqu’à 3 incluses (+£74 par personne supp.)
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          setPeopleCount((p) => Math.max(1, p - 1))
                        }
                        aria-label="Diminuer le nombre de personnes"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums text-foreground">
                        {peopleCount}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setPeopleCount((p) => p + 1)}
                        aria-label="Augmenter le nombre de personnes"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary p-3">
                    <div>
                      <Text as="p" variant="label-sm">
                        Dirigeants supplémentaires (adresse)
                      </Text>
                      <Text as="p" variant="body-sm" muted>
                        Jusqu’à 3 inclus (+£35/an par dirigeant supp.)
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          setExtraDirectors((d) => Math.max(0, d - 1))
                        }
                        aria-label="Diminuer le nombre de dirigeants supplémentaires"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums text-foreground">
                        {extraDirectors}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setExtraDirectors((d) => d + 1)}
                        aria-label="Augmenter le nombre de dirigeants supplémentaires"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex flex-col gap-1.5 font-body text-body-sm">
                    <div className="flex justify-between">
                      <Text as="span" variant="body-sm" muted>
                        Forfait filiale
                      </Text>
                      <Text as="span" variant="mono-sm">
                        £{SUBSIDIARY_BASE_PRICE}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text as="span" variant="body-sm" muted>
                        Vérifications supplémentaires
                      </Text>
                      <Text as="span" variant="mono-sm">
                        £{extraIdvCost}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text as="span" variant="body-sm" muted>
                        Adresses dirigeant supplémentaires
                      </Text>
                      <Text as="span" variant="mono-sm">
                        £{extraDirCost}
                      </Text>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex items-baseline justify-between">
                      <Text as="span" variant="label-md">
                        Prix total
                      </Text>
                      <span className="font-mono text-headline-sm font-semibold tabular-nums text-primary">
                        £{totalPrice}
                      </span>
                    </div>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={configWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Poursuivre avec ma filiale
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Sans TVA ajoutée · Devis écrit disponible sur demande
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£599" label="Forfait complet, sans TVA ajoutée" />
            <Metric value="3 personnes" label="Vérification d’identité incluse" />
            <Metric
              value="3 adresses"
              label="Bureau & confidentialité Londres (12 mois)"
            />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Everything included */}
        <Section id="included" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Constitution complète"
              title="Tout ce qui est inclus dans votre forfait à £599."
              description="Les renouvellements standards à partir de l’année 2 sont transparents : siège social £59, adresse commerciale virtuelle £150, adresse de service dirigeant £35 par dirigeant."
            />
            <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3">
              {PACKAGE_INCLUDES_FR.map((item) => (
                <Card key={item} variant="ivory">
                  <CardContent className="flex items-start gap-2.5 p-gutter-md font-body text-body-sm text-foreground">
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{item}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Why establish a UK subsidiary */}
        <Section id="why" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Votre stratégie d’expansion UK"
              title="Pourquoi créer une filiale britannique ?"
              description="Une filiale britannique offre à votre groupe une société distincte avec sa propre identité, ses contrats et ses comptes, tout en conservant le contrôle au niveau de la société mère."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {WHY_SUBSIDIARY_FR.map((item, idx) => {
                const Icon = [
                  Globe2,
                  Building2,
                  ShieldCheck,
                  Users,
                  Landmark,
                  FileCheck2,
                ][idx];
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

        {/* 5. White — Ownership & PSC checks */}
        <Section id="ownership" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Actionnariat et contrôle"
              title="Qui doit effectuer les vérifications d’identité et d’actionnariat ?"
              description="Nous analysons la structure de votre société mère étrangère pour identifier les bénéficiaires effectifs, les dirigeants britanniques et toute PSC ou Relevant Legal Entity (RLE) déclarable."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "Dirigeants de la filiale UK",
                  desc: "Chaque dirigeant complète la vérification d’identité Companies House. Au moins un dirigeant doit être une personne physique, résidant où elle le souhaite.",
                },
                {
                  title: "PSC ou RLE déclarable",
                  desc: "Toute entité ou personne identifiée via les règles PSC — ou la société mère elle-même si elle est qualifiée de RLE — est inscrite au registre.",
                },
                {
                  title: "Bénéficiaires effectifs ultimes",
                  desc: "Les personnes physiques derrière la société mère sont contrôlées selon les règles AML avec passeport et justificatif de domicile si nécessaire.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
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
                </Card>
              ))}
            </div>
            <Alert>
              <Building2 className="size-4" />
              <AlertTitle>Filiale ou succursale britannique</AlertTitle>
              <AlertDescription>
                Une filiale est une société britannique distincte qui protège la
                maison mère d’une responsabilité directe et permet de contracter
                en son nom propre. Une succursale (branch) est simplement votre
                société étrangère enregistrée au Royaume-Uni.
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* 6. Ivory — Required Documents */}
        <Section id="documents" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Documents requis"
              title="Pièces à fournir pour votre filiale britannique."
              description="Après commande, nous vous envoyons une liste personnalisée avec nos modèles et vérifions l’ensemble avant le dépôt."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>De la société mère</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {PARENT_DOCUMENTS_FR.map((doc) => (
                      <li
                        key={doc}
                        className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                      >
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>De chaque personne vérifiée</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {INDIVIDUAL_DOCUMENTS_FR.map((doc) => (
                      <li
                        key={doc}
                        className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                      >
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 7. White — How it works */}
        <Section id="how-it-works" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="De la commande à l’immatriculation."
            />
            <CrossBorderFlowAnimation locale="fr" variant="subsidiary" />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_FR.map((item) => (
                <Card key={item.step} variant="ivory" className="h-full">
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
          </div>
        </Section>

        {/* 8. Ivory — Guarantee & Corporate Support */}
        <Section id="guarantee" surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card>
              <CardHeader className="gap-gutter-xs">
                <span className="eyebrow">Sérénité</span>
                <CardTitle>Notre garantie remboursement</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Text variant="body-sm">
                  <strong className="font-label">
                    1. Échec des contrôles de conformité ?
                  </strong>{" "}
                  Remboursement intégral.
                </Text>
                <Text variant="body-sm">
                  <strong className="font-label">
                    2. Changement d’avis avant le dépôt ?
                  </strong>{" "}
                  Remboursement intégral.
                </Text>
                <Text variant="body-sm" muted>
                  Une fois le dossier soumis à Companies House, les frais
                  officiels de dépôt ne sont plus remboursables. Les décisions
                  bancaires appartiennent aux établissements financiers. Consultez
                  nos{" "}
                  <Link href="/fr/refund" className="underline underline-offset-4">
                    conditions de remboursement
                  </Link>
                  .
                </Text>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <span className="eyebrow">Support corporate</span>
                <CardTitle>Échangez sur votre expansion au Royaume-Uni</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-gutter-md">
                <Text variant="body-sm" muted>
                  Besoin d’un devis écrit pour validation interne ou d’une
                  étude pour un groupe à plusieurs niveaux ? Parlez à notre
                  équipe corporate avant de payer.
                </Text>
                <div className="flex flex-wrap gap-gutter-sm">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={WA_ADVISER_FR}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      Parler à un conseiller
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <a
                      href="https://find-and-update.company-information.service.gov.uk/company/16903092"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Vérifier sur Companies House
                      <ArrowUpRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 9. White — After incorporation */}
        <Section id="after" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Après l’immatriculation"
              title="Tout ce dont votre filiale britannique a besoin ensuite."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Ouverture bancaire pro",
                  desc: "Préparation et orientation pour les sociétés britanniques à dirigeants non-résidents.",
                  href: "/fr/resources/uk-business-banking-readiness-assessment",
                },
                {
                  title: "Comptabilité et fiscalité",
                  desc: "Comptes annuels, déclarations CT600 et conformité continue au Royaume-Uni.",
                  href: "/fr/services/uk-accounting-non-residents",
                },
                {
                  title: "Enregistrement TVA (VAT)",
                  desc: "Seuils, règles applicables aux sociétés étrangères et inscription auprès de HMRC.",
                  href: "/fr/services/vat-registration-uk",
                },
                {
                  title: "Enregistrement EORI",
                  desc: "Pour les filiales important ou exportant des marchandises physiques.",
                  href: "/fr/services/eori-registration-uk",
                },
                {
                  title: "Renouvellement du siège social",
                  desc: "Adresse légale à Londres EC1V pour Companies House et HMRC.",
                  href: "/fr/services/registered-office-service",
                },
                {
                  title: "Détenue par des particuliers ?",
                  desc: "Optez plutôt pour une création de UK Ltd standard pour non-résidents.",
                  href: "/fr/services/uk-company-formation-for-non-residents",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  variant="ivory"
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
                        Découvrir le service
                        <ArrowRight strokeWidth={1.75} />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="ivory" divider />

        {/* 10. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Questions avant de commander.
                </Heading>
                <Text variant="body-md" muted>
                  Tout ce que les sociétés mères étrangères demandent avant de
                  créer une filiale au Royaume-Uni.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {SUBSIDIARY_FAQS_FR.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_ADVISER_FR} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Posez votre question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 11. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Implantez votre société au Royaume-Uni dans les règles.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Forfait complet à £599 : immatriculation, statuts sur mesure,
              vérification d’identité pour trois personnes et adresse complète à
              Londres.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#configure">
                  Créer ma filiale britannique
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_ADVISER_FR} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Parler à un conseiller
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
