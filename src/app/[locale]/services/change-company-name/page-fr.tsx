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
  FileSignature,
  Landmark,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Star,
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
import { FilingStampAnimation } from "@/components/ds/TrustAnimations";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import { buildWhatsAppUrl } from "@/components/home/home-data";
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
import { GOOGLE_REVIEWS_URL, NAME_CHANGE_PRICE } from "./name-change-data";

const NAME_CHANGE_PAGE_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/change-company-name";

const WA_CHANGE_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite changer le nom de ma société britannique.\nNom actuel de la société : \nNuméro de société : \nNouveau nom souhaité : "
);

const HERO_BENEFITS_FR = [
  "Frais Companies House inclus",
  "Disponibilité du nouveau nom vérifiée avant dépôt",
  "Résolution spéciale et procès-verbal rédigés",
  "Dépôt en ligne directement auprès de Companies House",
  "Toute UK Ltd, quel que soit le lieu de création",
  "Liste de contrôle post-changement incluse",
] as const;

const WHY_CHANGE_REASONS_FR = [
  {
    title: "Refonte de marque",
    description:
      "Un nouveau marché, une identité plus affirmée ou un nom qui correspond davantage à votre activité actuelle.",
  },
  {
    title: "Correction d’une erreur",
    description:
      "Une faute d’orthographe ou un terme indésirable figurant sur le registre public.",
  },
  {
    title: "Évolution d’activité",
    description:
      "Votre dénomination actuelle ne reflète plus les produits ou services que vous proposez.",
  },
  {
    title: "Acquisition ou réorganisation",
    description:
      "Changement d’actionnariat ou alignement de la dénomination avec l’identité du groupe.",
  },
] as const;

const NAME_CHANGE_RULES_FR = [
  {
    title: "Approbation des associés",
    description:
      "En principe par résolution spéciale (au moins 75 % des voix), ou selon les modalités prévues par vos statuts.",
  },
  {
    title: "Même numéro de société",
    description:
      "Seul le nom change. Numéro de société, dirigeants, parts sociales, contrats et références fiscales restent inchangés.",
  },
  {
    title: "Nom disponible",
    description:
      "Il ne peut pas être identique à une société déjà inscrite, et un nom trop proche peut faire l’objet d’une contestation.",
  },
  {
    title: "Termes sensibles soumis à accord",
    description:
      "Des termes comme « Bank », « Royal », « Chartered » ou « University » exigent des justificatifs et rallongent les délais.",
  },
  {
    title: "Mention Ltd ou Limited obligatoire",
    description:
      "Une private limited company doit se terminer par « Ltd », « Limited » ou leur équivalent gallois.",
  },
  {
    title: "Effet légal sur le certificat",
    description:
      "Le nouveau nom prend effet juridiquement dès que Companies House délivre le certificat de changement de dénomination.",
  },
] as const;

const COMPARISON_ROWS_FR = [
  {
    feature: "Prix total",
    sevenOak: "£100, sans TVA ajoutée",
    others: "Souvent + TVA",
  },
  {
    feature: "Frais Companies House",
    sevenOak: "Inclus",
    others: "Généralement inclus",
  },
  {
    feature: "Vérification du nom avant dépôt",
    sevenOak: "Incluse",
    others: "Variable",
  },
  {
    feature: "Résolution et procès-verbal rédigés",
    sevenOak: "Inclus",
    others: "Généralement inclus",
  },
  {
    feature: "Dépôt de la résolution effectué pour vous",
    sevenOak: "Fait pour vous",
    others: "Parfois à votre charge",
  },
  {
    feature: "Dirigeants non-résidents",
    sevenOak: "Acceptés",
    others: "Variable",
  },
  {
    feature: "Liste de contrôle post-changement",
    sevenOak: "Incluse",
    others: "Pas toujours",
  },
] as const;

const HOW_IT_WORKS_STEPS_FR = [
  {
    step: "01",
    title: "Réglez £100 en toute sécurité",
    description:
      "Effectuez le paiement par carte en ligne. Vous recevez un accès sécurisé au portail pour transmettre les informations de votre société.",
  },
  {
    step: "02",
    title: "Nous vérifions le nouveau nom",
    description:
      "Nous contrôlons la disponibilité et les règles sur les termes sensibles, puis recueillons votre code d’authentification via le portail.",
  },
  {
    step: "03",
    title: "Signez les documents",
    description:
      "Nous vous transmettons la résolution spéciale et le procès-verbal du conseil prêts à être signés.",
  },
  {
    step: "04",
    title: "Nous déposons, vous recevez le certificat",
    description:
      "Nous soumettons le formulaire NM01 et la résolution à Companies House, puis vous envoyons le nouveau certificat et la liste de contrôle par e-mail.",
  },
] as const;

const INCLUDED_ITEMS_FR = [
  "Vérification de disponibilité sur le registre Companies House",
  "Contrôle des termes sensibles et conseils en cas de justificatifs requis",
  "Rédaction de la résolution spéciale et du procès-verbal prêts à signer",
  "Dépôt en ligne du formulaire NM01 et de la résolution (frais inclus)",
  "Envoi par e-mail du certificat de changement de dénomination",
  "Liste de contrôle post-changement pour la banque, HMRC, la TVA et les fournisseurs",
] as const;

const NOT_INCLUDED_ITEMS_FR = [
  "Recherches de marques ou conseil juridique en propriété intellectuelle",
  "Lettres de non-objection pour les termes sensibles",
  "Mise à jour directe auprès de votre banque, HMRC ou vos fournisseurs",
  "Changement de nom d’une LLP ou transformation d’une Ltd en plc",
] as const;

const AFTER_CHANGE_ITEMS_FR = [
  {
    title: "Banque et prestataires de paiement",
    description:
      "Transmettez rapidement votre nouveau certificat afin d’éviter tout retard sur les paiements entrants.",
  },
  {
    title: "Factures, logiciels et site web",
    description:
      "Mettez à jour vos factures, outils comptables, e-mails et site web avec la nouvelle dénomination exacte.",
  },
  {
    title: "HMRC et TVA",
    description:
      "Vérifiez que HMRC met bien à jour votre nom pour l’impôt sur les sociétés (Corporation Tax) et la TVA.",
  },
  {
    title: "Marketplaces et fournisseurs",
    description:
      "Actualisez Amazon, Shopify, vos clients et vos fournisseurs afin qu’ils correspondent au certificat.",
  },
  {
    title: "Assurances, licences et contrats",
    description:
      "Informez votre assureur, les organismes d’agrément et vos principaux partenaires contractuels.",
  },
  {
    title: "Conservez les deux certificats",
    description:
      "Archivez votre certificat initial et le nouveau certificat ensemble pour justifier l’historique de la société.",
  },
] as const;

const NAME_CHANGE_FAQS_FR = [
  {
    q: "Combien coûte le changement de nom d’une société ?",
    a: "Notre tarif forfaitaire est de £100 sans TVA ajoutée. Il couvre les frais de dépôt Companies House, la vérification du nom, la résolution spéciale, le procès-verbal, le dépôt du formulaire NM01 et votre nouveau certificat.",
  },
  {
    q: "Combien de temps prend un changement de nom de société ?",
    a: "Une fois la résolution signée, nous déposons le dossier en ligne auprès de Companies House. La plupart des changements en ligne aboutissent en quelques jours ouvrés, mais les contrôles de termes sensibles prennent plus de temps.",
  },
  {
    q: "Mon numéro de société change-t-il ?",
    a: "Non. Votre numéro de société, vos dirigeants, vos associés, vos contrats et vos références fiscales restent identiques. Seule la dénomination enregistrée change.",
  },
  {
    q: "Qui doit approuver le nouveau nom ?",
    a: "Normalement, les associés l’approuvent par résolution spéciale (au moins 75 % des voix), sauf si vos statuts prévoient une autre procédure. Nous rédigeons les documents et déposons la résolution dans le délai légal de 15 jours.",
  },
  {
    q: "Qu’est-ce que le formulaire NM01 ?",
    a: "Le formulaire NM01 est l’avis officiel de Companies House permettant de notifier un changement de nom par résolution. Nous le préparons et le déposons avec votre résolution spéciale.",
  },
  {
    q: "Puis-je choisir n’importe quel nom ?",
    a: "Le nom ne doit pas être identique à celui d’une société déjà enregistrée, doit se terminer par Ltd, Limited ou leur équivalent gallois, et ne doit pas être offensant. Un nom trop proche d’une société existante peut être contesté. Nous vérifions la disponibilité avant le dépôt.",
  },
  {
    q: "Que sont les termes sensibles ?",
    a: "Ce sont des termes évoquant un statut officiel ou une autorité — tels que « Bank », « Royal », « Chartered », « Charity » ou « University ». Ils nécessitent des justificatifs avant validation par Companies House.",
  },
  {
    q: "Vais-je recevoir un nouveau certificat ?",
    a: "Oui. Companies House délivre un certificat de changement de dénomination (certificate of incorporation on change of name). Conservez-le avec votre certificat initial : nous vous l’envoyons par e-mail dès réception.",
  },
  {
    q: "Dois-je prévenir HMRC, ma banque et mes clients ?",
    a: "Oui. Mettez à jour votre banque, vos prestataires de paiement, HMRC, la TVA, les marketplaces, vos fournisseurs, vos factures et votre site web. Notre liste de contrôle post-changement vous guide étape par étape.",
  },
  {
    q: "Pouvez-vous changer le nom d’une société créée ailleurs ?",
    a: "Oui. Nous gérons le changement de nom pour toute private limited company britannique, quel que soit le lieu de constitution ou de résidence des dirigeants, sous réserve des vérifications habituelles.",
  },
  {
    q: "Puis-je revenir à mon ancien nom plus tard ?",
    a: "Oui, en suivant la même procédure — à condition que l’ancien nom n’ait pas été repris par une autre société entre-temps.",
  },
  {
    q: "Pouvez-vous changer le nom d’une LLP ou transformer ma Ltd en plc ?",
    a: "Le changement de nom d’une LLP suit une procédure distincte : contactez-nous pour en discuter. La transformation d’une Ltd en plc est une ré-immatriculation facturée sur devis.",
  },
] as const;

function buildSchemasFr() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Service de changement de nom de société britannique",
      serviceType: "Changement de dénomination sociale d’une UK Ltd (NM01)",
      url: NAME_CHANGE_PAGE_URL_FR,
      description:
        "Changez le nom de votre société britannique (UK Ltd) pour £100, frais Companies House inclus. Vérification du nom, résolution spéciale, procès-verbal, dépôt NM01 et certificat.",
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
        price: String(NAME_CHANGE_PRICE),
        priceCurrency: "GBP",
        url: NAME_CHANGE_PAGE_URL_FR,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: NAME_CHANGE_FAQS_FR.map((f) => ({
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

export default function CompanyNameChangePageFr() {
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
              { label: "Changement de nom de société" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Changement de nom · Companies House NM01
                </span>
                <Heading as="h1" variant="display-md">
                  Changez le nom de votre société britannique.{" "}
                  <span>£100, tout compris.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Un nouveau nom, la même société. Nous vérifions la
                  disponibilité, rédigeons la{" "}
                  <strong className="font-label text-foreground">
                    résolution spéciale et le procès-verbal
                  </strong>
                  , déposons le formulaire{" "}
                  <strong className="font-label text-foreground">NM01</strong>{" "}
                  auprès de Companies House et vous envoyons votre nouveau
                  certificat. Votre numéro de société reste inchangé.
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
                  <a
                    href={WA_CHANGE_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Changer le nom de ma société</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={WA_CHANGE_FR}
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

            {/* White card inside Forest hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Forfait tout compris</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Changement de nom de société
                  </CardTitle>
                  <CardDescription>
                    Pour toute private limited company britannique
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between rounded-md border border-border bg-secondary px-gutter-md py-3 font-mono text-mono-sm">
                    <span className="text-muted-foreground line-through">
                      ANCIEN NOM LTD
                    </span>
                    <ArrowRight
                      strokeWidth={1.75}
                      className="size-4 text-primary"
                    />
                    <span className="font-semibold text-primary">
                      NOUVEAU NOM LTD
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2.5">
                    {INCLUDED_ITEMS_FR.map((item) => (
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
                      £{NAME_CHANGE_PRICE}
                    </span>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={WA_CHANGE_FR}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Changer le nom de ma société
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Sans TVA ajoutée · Même numéro · Paiement sécurisé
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
              value="£100 au total"
              label="Frais Companies House inclus"
            />
            <Metric
              value="Même numéro"
              label="Seule la dénomination change"
            />
            <Metric
              value="Toute UK Ltd"
              label="Créée chez nous ou ailleurs"
            />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Consulter les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Why companies change their name */}
        <Section id="why" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Pourquoi changer de nom"
              title="La dénomination doit refléter votre activité."
              description="Quelle que soit la raison, la procédure légale reste simple lorsqu’elle est bien accompagnée."
            />
            <FilingStampAnimation locale="fr" variant="name" />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHANGE_REASONS_FR.map((reason, idx) => {
                const Icon = [RefreshCw, FileSignature, Building2, Landmark][
                  idx
                ];
                return (
                  <Card key={reason.title} className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed />
                      <CardTitle className="text-title-md">
                        {reason.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {reason.description}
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
              title="Ce qu’il faut savoir avant de changer de nom."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {NAME_CHANGE_RULES_FR.map((rule) => (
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

        {/* 5. White — Comparison Table */}
        <Section id="compare" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comparatif"
              title="Un seul prix, rien d’ajouté au paiement."
              description="Comparaison basée sur les offres publiques habituelles des prestataires en ligne britanniques. Les services et tarifs varient."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Prestation</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                    <TableHead>De nombreux prestataires en ligne</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS_FR.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        <span className="inline-flex items-center gap-2">
                          <Check
                            strokeWidth={1.75}
                            className="size-4 text-primary"
                          />
                          {row.sevenOak}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.others}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — How it works */}
        <Section id="how-it-works" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Votre nouveau nom en quatre étapes."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_STEPS_FR.map((item) => (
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
          </div>
        </Section>

        {/* 7. White — Scope */}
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

        {/* 8. Ivory — After the change */}
        <Section id="after-change" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Après le changement"
              title="Qui informer une fois le nom modifié."
              description="Le certificat est la première étape. Notre liste de contrôle vous accompagne dans chaque mise à jour ci-dessous."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {AFTER_CHANGE_ITEMS_FR.map((item) => (
                <Card key={item.title} className="h-full">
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
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Text variant="body-sm" muted>
                Besoin d’une adresse à Londres ou d’une nouvelle société pour
                votre refonte ?
              </Text>
              <Button asChild variant="outline" size="sm">
                <Link href="/fr/services/registered-office-service">
                  Siège social (Registered Office)
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/fr/services/uk-company-formation-for-non-residents">
                  Création de société
                </Link>
              </Button>
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 10. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Changement de nom : vos questions.
                </Heading>
                <Text variant="body-md" muted>
                  Réponses claires sur les frais, les résolutions, le formulaire
                  NM01 et les délais.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {NAME_CHANGE_FAQS_FR.map((faq, idx) => (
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
                  href={WA_CHANGE_FR}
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

        {/* 11. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Prêt pour votre nouveau nom de société ?
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £100, frais Companies House inclus. Indiquez-nous le nom souhaité
              et nous le vérifions avant tout dépôt.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a
                  href={WA_CHANGE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Changer le nom de ma société · £100
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={WA_CHANGE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  Nous écrire sur WhatsApp
                </a>
              </Button>
            </div>
            <Text variant="body-sm" muted>
              Companies House décide seul d’accepter le nouveau nom et du délai
              de traitement. Consultez notre{" "}
              <Link
                href="/fr/refund"
                className="underline underline-offset-4 hover:text-foreground"
              >
                politique de remboursement
              </Link>
              .
            </Text>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
