"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Calculator,
  Check,
  FileCheck2,
  Globe2,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  ReceiptText,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { GoogleLogo } from "./GoogleLogo";
import { PaymentLogos } from "./PaymentLogos";
import Link from "next/link";
import { BrandIcon, Heading, Section, SectionHeader, Text } from "@/components/ds";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/i18n/TranslationContext";
import { GuaranteeSealSvg } from "./FatfNotice";
import {
  ACCOUNTING_TIERS,
  buildWhatsAppUrl,
  COMPARISON_ROWS,
  COUNTRY_GUIDES,
  HOME_FAQS,
  PREREQUISITE_ITEMS,
  PROCESS_STEPS,
  TWO_YEAR_TIMELINE,
} from "./home-data";

const GOOGLE_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

const PREREQUISITE_ITEMS_FR = [
  {
    step: "01",
    title: "Un nom de société",
    description:
      "Conforme aux règles de Companies House et se terminant par Ltd, Limited ou LLP.",
    actionLabel: "Testez votre nom ci-dessus",
    actionHref: "#oak-configurator",
  },
  {
    step: "02",
    title: "Documents d’identité et de domicile",
    description:
      "Passeport valide et justificatif de domicile récent pour chaque administrateur et associé.",
  },
  {
    step: "03",
    title: "Un siège social au Royaume-Uni",
    description:
      "Inclus pendant 12 mois avec Prestige et Elite, ou utilisez le vôtre avec Starter.",
  },
  {
    step: "04",
    title: "Informations sur les administrateurs et associés",
    description:
      "Noms, date de naissance, nationalité et répartition des parts (ou 2+ membres pour une LLP).",
  },
] as const;

const PROCESS_STEPS_FR = [
  {
    number: "01",
    title: "Choisissez une formule",
    description: "Sélectionnez un pack et indiquez le nom et l’activité de votre société.",
  },
  {
    number: "02",
    title: "Complétez l’inscription",
    description: "Transmettez en toute sécurité les informations des administrateurs, associés et pièces d’identité.",
  },
  {
    number: "03",
    title: "Nous vérifions et déposons",
    description: "Revue par un conseiller avant le dépôt auprès de Companies House.",
  },
  {
    number: "04",
    title: "Recevez vos documents",
    description: "Obtenez vos certificats numériques et nos conseils pour la suite.",
  },
] as const;

const COMPARISON_ROWS_FR = [
  {
    aspect: "Prix",
    diy: "Frais de £100 uniquement",
    sevenOak: "À partir de £199, frais de £100 inclus",
  },
  {
    aspect: "Siège social au Royaume-Uni",
    diy: "Votre propre adresse britannique requise",
    sevenOak: "Adresse à Londres pendant 12 mois (Prestige, Elite)",
  },
  {
    aspect: "Vérification d’identité des administrateurs",
    diy: "Chaque administrateur seul, sur GOV.UK",
    sevenOak: "Coordonnée via notre partenaire agréé",
  },
  {
    aspect: "Vérification avant dépôt",
    diy: "Aucune : les erreurs entraînent un rejet ou un retard",
    sevenOak: "Un conseiller vérifie chaque dossier",
  },
  {
    aspect: "Fondateurs à l’étranger",
    diy: "Service générique, sans aide spécialisée",
    sevenOak: "Notre spécialité : tous les pays étudiés, sous réserve de KYC",
  },
  {
    aspect: "Après la création",
    diy: "Vous suivez vous-même chaque échéance",
    sevenOak: "Rappels d’échéances ; comptabilité dès £699 par an",
  },
  {
    aspect: "En cas de problème",
    diy: "Aucune garantie",
    sevenOak: "Garantie satisfait ou remboursé",
  },
] as const;

const COUNTRY_GUIDES_FR = [
  {
    label: "Inde",
    href: "/fr/blog/how-to-start-a-uk-company-from-india-the-complete-guide-for-indian-entrepreneurs-2026",
  },
  {
    label: "Pakistan",
    href: "/fr/blog/how-to-start-a-uk-company-from-pakistan",
  },
  {
    label: "Irak",
    href: "/fr/countries/iraq/uk-company-formation",
  },
  {
    label: "France (en français)",
    href: "/fr/blog/creer-societe-uk-depuis-france",
  },
  {
    label: "ÉAU : compte bancaire professionnel",
    href: "/fr/blog/uk-business-bank-account-uae-residents-2026",
  },
  {
    label: "Tous les fondateurs non-résidents",
    href: "/fr/services/uk-company-formation-for-non-residents",
  },
] as const;

const ACCOUNTING_TIERS_FR = [
  {
    tag: "Pour les micro-entités éligibles",
    name: "Essential Accounting",
    price: "£699",
    unit: "/an",
    featured: false,
    features: [
      "Comptes annuels statutaires",
      "Déclaration d’impôt sur les sociétés (CT600)",
      "Confirmation Statement, frais de dépôt inclus",
      "Coordination des échéances",
    ],
    note: "Tenue comptable en option dès £89/mois.",
  },
  {
    tag: "Pour les sociétés actives",
    name: "Managed Accounting",
    price: "£1,699",
    unit: "/an",
    featured: true,
    features: [
      "Tout ce qui est inclus dans Essential",
      "Tenue comptable mensuelle, jusqu’à 25 opérations",
      "Mises à jour mensuelles des écritures",
      "Coordination des justificatifs et questions sur les transactions",
    ],
    note: "Déclarations de TVA £119/trimestre si assujetti.",
  },
  {
    tag: "Pour les entreprises en croissance",
    name: "Managed Plus",
    prefix: "dès ",
    price: "£2,199",
    unit: "/an",
    featured: false,
    features: [
      "Tout ce qui est inclus dans Managed",
      "Tenue comptable, jusqu’à 50 opérations par mois",
      "Une déclaration Self Assessment d’administrateur, le cas échéant",
      "Coordination renforcée",
    ],
    note: "Les dossiers fiscaux transfrontaliers complexes font l’objet d’un devis séparé.",
  },
] as const;

const TWO_YEAR_TIMELINE_FR = [
  {
    step: "01",
    when: "Jour 1",
    title: "Société immatriculée",
    description: "Certificat numérique et documents de la société envoyés par e-mail.",
  },
  {
    step: "02",
    when: "Semaines 1–4",
    title: "Banque et référence fiscale",
    description:
      "Demande de compte bancaire. HMRC envoie votre UTR à votre siège social (scanné avec Prestige et Elite).",
  },
  {
    step: "03",
    when: "Mois 12",
    title: "Confirmation Statement",
    description: "À déposer sous 14 jours après la date anniversaire (frais statutaires de £50).",
  },
  {
    step: "04",
    when: "Mois 21",
    title: "Premiers comptes annuels",
    description: "À déposer auprès de Companies House 21 mois après l’immatriculation.",
  },
  {
    step: "05",
    when: "Chaque année",
    title: "Impôt sur les sociétés",
    description: "Paiement sous 9 mois + 1 jour ; dépôt du CT600 sous 12 mois.",
  },
] as const;

const HOME_FAQS_FR = [
  {
    question: "Combien coûte la création d’une société Ltd au Royaume-Uni ?",
    answer:
      "Les formules Seven Oak coûtent £199 (Starter), £299 (Prestige) et £399 (Elite). Chaque tarif inclut les frais numériques de dépôt Companies House de £100. Les renouvellements d’adresses après la première année sont transparents : siège social £59/an, adresse de service de l’administrateur £35/an, adresse commerciale virtuelle £150/an.",
  },
  {
    question: "Un non-résident britannique peut-il créer une société Ltd au Royaume-Uni ?",
    answer:
      "Oui. Résider au Royaume-Uni n’est généralement pas requis pour détenir ou diriger une société Ltd britannique. Les demandeurs doivent satisfaire aux exigences d’identité, d’adresse et d’éligibilité.",
  },
  {
    question: "Un résident britannique peut-il utiliser vos formules de création ?",
    answer:
      "Oui. Nous accompagnons aussi bien les fondateurs basés au Royaume-Uni que les entrepreneurs internationaux. Starter est conçu pour ceux qui disposent déjà d’une adresse statutaire britannique éligible.",
  },
  {
    question: "Créez-vous aussi des LLP et des sociétés garanties ?",
    answer:
      "Oui — sélectionnez LLP dans la recherche de nom. Mêmes formules et tarifs, frais de £100 inclus. Requiert au moins 2 membres désignés avec vérification d’identité. Non disponible si un membre relève d’un pays sur liste noire ou grise du FATF ; la Ltd est ouverte au monde entier.",
  },
  {
    question: "Les frais d’immatriculation Companies House sont-ils inclus ?",
    answer:
      "Oui. Les frais standards d’immatriculation numérique de £100 sont inclus dans nos tarifs Starter, Prestige et Elite.",
  },
  {
    question: "Ai-je besoin d’une adresse au Royaume-Uni pour créer une société ?",
    answer:
      "Oui. Toute société britannique doit disposer d’un siège social au Royaume-Uni. Les administrateurs ont aussi besoin d’une adresse de service, qui peut être une adresse professionnelle et non leur domicile. Prestige et Elite incluent les deux pendant les 12 premiers mois. Les boîtes postales ne sont pas acceptées comme siège social.",
  },
  {
    question: "Quelle formule inclut une adresse à Londres ?",
    answer:
      "Prestige et Elite incluent le siège social et l’adresse de service d’administrateur pendant les 12 premiers mois. Elite inclut également une adresse commerciale virtuelle pendant 12 mois, selon les conditions du service.",
  },
  {
    question: "Les administrateurs doivent-ils vérifier leur identité auprès de Companies House ?",
    answer:
      "Oui. La vérification s’applique à tous les administrateurs et PSC. Nous la coordonnons via notre partenaire ACSP agréé (1 administrateur inclus dans Elite), ou vous pouvez la faire directement sur GOV.UK.",
  },
  {
    question: "Comment Elite accompagne-t-il l’ouverture d’un compte bancaire professionnel ?",
    answer:
      "Elite vous aide à préparer votre profil d’entreprise, vos pièces justificatives et votre dossier de demande pour les banques ou prestataires de paiement adaptés. Chaque établissement évalue les demandes de façon indépendante selon ses propres critères.",
  },
  {
    question: "Que se passe-t-il après la première année ?",
    answer:
      "La société doit respecter ses obligations déclaratives et fiscales : comptes annuels, déclaration d’impôt sur les sociétés (CT600) et Confirmation Statement. Les services d’adresse se renouvellent aux tarifs publiés. La comptabilité est un service distinct, dès £699 par an.",
  },
  {
    question: "Proposez-vous une garantie satisfait ou remboursé ?",
    answer:
      "Oui. Remboursement intégral si nous ne pouvons pas accepter votre dossier après les vérifications de conformité, ou si vous annulez avant le dépôt. Les frais statutaires et les décisions indépendantes des banques ne sont pas couverts. Vos droits légaux restent inchangés.",
  },
] as const;

/* ---------------- Guarantee + Verify ---------------- */
export function GuaranteeSection() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const credentials: Array<{
    icon?: typeof Building2;
    isGoogle?: boolean;
    title: string;
    detail: string;
    href?: string;
    actionLabel?: string;
  }> = [
    {
      icon: Building2,
      title: isFr ? "Enregistrée auprès de Companies House" : "Registered at Companies House",
      detail: isFr ? "Seven Oak Prestige Ltd · N° 16903092" : "Seven Oak Prestige Ltd · No. 16903092",
      href: "https://find-and-update.company-information.service.gov.uk/company/16903092",
      actionLabel: isFr ? "Vérifier le registre" : "Verify record",
    },
    {
      icon: ShieldCheck,
      title: isFr ? "Enregistrée à l’ICO (protection des données)" : "ICO data-protection registered",
      detail: isFr ? "Immatriculation ZC181349" : "Registration ZC181349",
      href: "https://ico.org.uk/ESDWebPages/Entry/ZC181349",
      actionLabel: isFr ? "Consulter le registre" : "Check register",
    },
    {
      isGoogle: true,
      title: isFr ? "Avis Google cinq étoiles" : "Five-star Google reviews",
      detail: isFr ? "Lire les avis de nos clients" : "Read real client feedback",
      href: GOOGLE_URL,
      actionLabel: isFr ? "Lire les avis" : "Read reviews",
    },
    {
      icon: MapPin,
      title: isFr ? "Adresse enregistrée à Londres" : "London registered address",
      detail: "124 City Road, London EC1V 2NX",
    },
    {
      icon: BadgeCheck,
      title: isFr ? "Partenaire comptable qualifié" : "Qualified accounting partner",
      detail: isFr
        ? "Équipe ACCA, FCCA & ATT assurée en responsabilité civile professionnelle"
        : "ACCA, FCCA & ATT team with professional indemnity insurance",
    },
  ];

  return (
    <Section id="guarantee" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <Card
          variant="ivory"
          className="overflow-hidden border border-border p-gutter-lg md:p-gutter-xl"
        >
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-8">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  {isFr ? "La promesse Seven Oak" : "The Seven Oak Promise"}
                </span>
                <Heading as="h2" variant="headline-lg">
                  {isFr ? "Notre garantie satisfait ou remboursé" : "Our money-back guarantee"}
                </Heading>
                <Text variant="body-md" muted prose>
                  {isFr
                    ? "Chaque dossier est vérifié avant le dépôt. Annulez à tout moment avant l’envoi pour un remboursement intégral."
                    : "Every application is checked before filing. Cancel anytime before submission for a full refund."}
                </Text>
              </div>

              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    tag: isFr ? "Remboursement intégral" : "Full refund",
                    title: isFr
                      ? "Impossible de valider nos contrôles de conformité ?"
                      : "Unable to pass our compliance checks?",
                    body: isFr
                      ? "Si nous ne pouvons pas accepter votre demande suite à nos contrôles d’identité et de conformité, nous vous remboursons intégralement."
                      : "If we cannot accept your application following our identity and compliance checks, we refund your payment in full.",
                  },
                  {
                    icon: Check,
                    tag: isFr ? "Remboursement intégral" : "Full refund",
                    title: isFr
                      ? "Vous changez d’avis avant le dépôt ?"
                      : "Changed your mind before submission?",
                    body: isFr
                      ? "Si vous annulez avant que nous ne soumettions votre dossier à Companies House, nous vous remboursons intégralement."
                      : "If you cancel before we submit your application to Companies House, we refund your payment in full.",
                  },
                ].map((item) => (
                  <Card
                    key={item.title}
                    className="border border-border bg-card shadow-sm transition-colors duration-state-change hover:border-primary/40"
                  >
                    <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                      <div className="flex items-center justify-between gap-2">
                        <BrandIcon icon={item.icon} framed size="sm" />
                        <Badge variant="forest">{item.tag}</Badge>
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-title text-title-md text-primary">
                          {item.title}
                        </p>
                        <p className="font-body text-body-sm text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex flex-col items-start gap-gutter-sm border-t border-border pt-gutter-md">
                <Text variant="label-sm" muted className="max-w-2xl">
                  {isFr
                    ? "Les frais statutaires de dépôt ne sont pas remboursables une fois soumis. Les décisions des banques et prestataires de paiement sont indépendantes. Vos droits de consommateur restent inchangés."
                    : "Statutory filing fees are non-refundable once submitted. Bank and payment provider approvals are independent. Your consumer rights remain unaffected."}
                </Text>
                <Button asChild variant="outline" size="sm">
                  <Link href={isFr ? "/fr/refund" : "/refund"}>
                    <span>{isFr ? "Conditions complètes de la garantie" : "Full guarantee terms"}</span>
                    <ArrowRight strokeWidth={1.75} className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-gutter-md rounded-xl border border-border bg-card p-gutter-lg text-center lg:col-span-4 lg:p-gutter-xl">
              <div className="rounded-full border border-border bg-secondary p-3 shadow-sm">
                <GuaranteeSealSvg size={156} idPrefix="main-seal" />
              </div>
              <div className="space-y-1">
                <p className="font-title text-title-md text-primary">
                  {isFr ? "Protégé avant le dépôt" : "Protected before filing"}
                </p>
                <p className="font-body text-body-sm text-muted-foreground">
                  {isFr
                    ? "Vérifié par un humain avant l’envoi à Companies House."
                    : "Human-checked before filing with Companies House."}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-gutter-md pt-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-title text-title-md text-primary">
              {isFr ? "Ne nous croyez pas sur parole" : "Don’t just take our word for it"}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-5">
            {credentials.map((c) => (
              <div
                key={c.title}
                className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-border bg-card p-gutter-md shadow-sm transition-colors duration-state-change hover:border-primary/40"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    {c.isGoogle ? (
                      <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-secondary"
                      >
                        <GoogleLogo className="size-4" />
                      </span>
                    ) : (
                      c.icon && <BrandIcon icon={c.icon} framed size="sm" />
                    )}
                    {c.isGoogle && (
                      <span className="font-mono text-label-sm font-semibold leading-none tabular-nums text-primary">
                        5.0 / 5
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="font-label text-label-md font-medium text-primary">
                      {c.title}
                    </p>
                    <p className="font-body text-label-sm text-muted-foreground">
                      {c.detail}
                    </p>
                  </div>
                </div>
                {c.href && c.actionLabel && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{c.actionLabel}</span>
                      <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                    </a>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- What you need + Process ---------------- */
export function WhatYouNeedSection() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const prerequisites = isFr ? PREREQUISITE_ITEMS_FR : PREREQUISITE_ITEMS;
  const steps = isFr ? PROCESS_STEPS_FR : PROCESS_STEPS;
  return (
    <Section id="what-you-need" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow={isFr ? "Avant de commencer" : "Before you start"}
          title={
            isFr
              ? "Ce dont vous avez besoin pour créer votre société britannique"
              : "What you need to register your UK company"
          }
          description={
            isFr
              ? "Préparez ces éléments — nos conseillers vérifient tout avant le dépôt."
              : "Have these ready — our advisers review everything before filing."
          }
        />

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-4">
          {prerequisites.map((item) => (
            <Card key={item.step} variant="elevated">
              <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                <span className="font-mono text-mono-md text-primary">
                  {item.step}
                </span>
                <h3 className="font-title text-title-md text-primary">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-muted-foreground">
                  {item.description}
                </p>
                {"actionHref" in item && (
                  <a
                    href={item.actionHref}
                    className="mt-auto inline-flex items-center gap-1 font-label text-label-md text-primary underline-offset-4 hover:underline"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight strokeWidth={1.75} className="size-4" />
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Identity verification band */}
        <div
          data-surface="forest"
          className="grid grid-cols-1 gap-gutter-lg rounded-lg bg-background p-gutter-xl text-foreground lg:grid-cols-[1fr_2fr]"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="eyebrow">
              {isFr ? "Vérification d’identité" : "Identity verification"}
            </span>
            <Heading as="h3" variant="headline-sm">
              {isFr
                ? "Obligatoire pour chaque administrateur, gérée discrètement de bout en bout"
                : "Required for every director, handled discreetly end to end"}
            </Heading>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
            {[
              {
                t: isFr ? "Une obligation légale" : "A legal requirement",
                d: isFr
                  ? "Depuis le 18 novembre 2025, chaque nouvel administrateur doit vérifier son identité avant que Companies House n’accepte l’immatriculation."
                  : "Since 18 November 2025, every new director must verify their identity before Companies House accepts the incorporation.",
              },
              {
                t: isFr ? "Via un partenaire agréé" : "Through an authorised partner",
                d: isFr
                  ? "Réalisée par notre partenaire agréé, un ACSP enregistré auprès de Companies House. Chaque administrateur effectue une session en ligne sécurisée ; nous coordonnons le reste."
                  : "Carried out through our authorised partner, a Companies House–registered ACSP. Each director completes one secure online session; we coordinate the rest.",
              },
              {
                t: isFr ? "Tarification claire" : "Clear pricing",
                d: isFr
                  ? "Incluse pour un administrateur avec Elite. £74 par administrateur supplémentaire, ou £0 si vos administrateurs disposent déjà d’un code personnel."
                  : "Included for one director with Elite. £74 for each additional director, or £0 if your directors already have a personal code.",
              },
            ].map((p) => (
              <div key={p.t} className="border-s-2 border-primary/30 ps-gutter-sm">
                <p className="font-label text-label-md text-foreground">
                  {p.t}
                </p>
                <p className="mt-1 font-body text-body-sm text-muted-foreground">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div
          id="process"
          className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2"
        >
          <div className="flex flex-col gap-gutter-md">
            <span className="eyebrow">
              {isFr ? "Un processus clair et guidé" : "A clear, guided process"}
            </span>
            <Heading as="h2" variant="headline-md">
              {isFr
                ? "De votre idée à votre société Ltd britannique"
                : "From your idea to your UK limited company"}
            </Heading>
            <ol className="flex flex-col">
              {steps.map((s) => (
                <li
                  key={s.number}
                  className="flex gap-gutter-md border-b border-border py-gutter-md first:pt-0 last:border-b-0"
                >
                  <span className="font-mono text-mono-md text-primary">
                    {s.number}
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-primary">
                      {s.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div
            data-surface="forest"
            className="flex flex-col justify-center gap-gutter-md rounded-lg bg-background p-gutter-xl text-foreground"
          >
            <span className="eyebrow">
              {isFr ? "Au-delà de la création" : "Beyond incorporation"}
            </span>
            <Heading as="h3" variant="headline-md">
              {isFr
                ? "Un meilleur départ pour votre activité au Royaume-Uni"
                : "A stronger start for your UK business"}
            </Heading>
            <Text variant="body-sm" muted>
              {isFr
                ? "Nous vous aidons à préparer les étapes pratiques après l’immatriculation, notamment les demandes de compte bancaire professionnel et le suivi de conformité. Les banques et prestataires de paiement évaluent l’éligibilité de manière indépendante ; la détention d’une société britannique n’accorde pas en soi de droits d’immigration."
                : "We help you prepare for the practical steps after incorporation, including business banking applications and ongoing compliance. Banking and payment providers assess eligibility independently; UK company ownership does not itself grant immigration rights."}
            </Text>
            <Text variant="body-sm" muted>
              {isFr
                ? "Pour les fondateurs non-résidents, nous aidons à préparer un dossier crédible tandis que chaque prestataire évalue l’éligibilité de façon indépendante."
                : "For non-resident founders, we help prepare a credible application while each provider independently assesses eligibility."}
            </Text>
            <div>
              <Button asChild>
                <a href="#enquiry">
                  <span>{isFr ? "Parler de votre situation" : "Ask about your situation"}</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Agent vs DIY ---------------- */
export function ComparisonSection({
  onChoosePrestige,
}: {
  onChoosePrestige: () => void;
}) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const rows = isFr ? COMPARISON_ROWS_FR : COMPARISON_ROWS;
  return (
    <Section id="agent-vs-diy" surface="ivory" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow={isFr ? "Agent ou par vous-même ?" : "Agent or do it yourself?"}
          title={
            isFr
              ? "Seven Oak face à Companies House en direct"
              : "Seven Oak vs Companies House direct"
          }
          description={
            isFr
              ? "Ce qui change lorsque notre équipe londonienne s’en occupe avec vous."
              : "What changes when our London team handles it with you."
          }
        />

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{isFr ? "Ce qui change" : "What changes"}</TableHead>
              <TableHead>
                {isFr ? "Directement auprès de Companies House" : "Directly with Companies House"}
              </TableHead>
              <TableHead>
                <span className="flex flex-wrap items-center gap-2">
                  <span>Seven Oak Prestige</span>
                  <Badge variant="forest">
                    {isFr ? "Recommandé pour les fondateurs à l’étranger" : "Recommended for founders abroad"}
                  </Badge>
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.aspect}>
                <TableCell className="font-label text-primary">
                  {row.aspect}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <span className="inline-flex items-start gap-2">
                    <Minus
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    />
                    <span>{row.diy}</span>
                  </span>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-start gap-2">
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{row.sevenOak}</span>
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Card variant="ivory">
          <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg md:flex-row md:items-center">
            <Text variant="body-sm" className="max-w-prose">
              <strong className="font-label text-primary">
                {isFr
                  ? "Quand l’enregistrement direct est pertinent :"
                  : "When registering directly makes sense:"}
              </strong>{" "}
              {isFr
                ? "si vous vivez au Royaume-Uni, avez déjà une adresse britannique adaptée et pouvez vérifier votre identité en ligne, déposer seul peut être la solution la moins chère. Si vous êtes à l’étranger, avez besoin d’une adresse à Londres ou souhaitez qu’un conseiller vérifie tout au préalable, nous simplifions la démarche."
                : "if you live in the UK, already have a suitable UK address and can verify your identity online, filing yourself can be the cheapest route. If you are abroad, need a London address or want an adviser to check everything first, we make it simpler."}
            </Text>
            <div className="flex flex-wrap gap-gutter-sm">
              <Button type="button" onClick={onChoosePrestige}>
                <span>
                  {isFr ? "Démarrer avec Prestige — " : "Start with Prestige — "}
                  <span className="font-mono tabular-nums">£299</span>
                </span>
                <ArrowRight strokeWidth={1.75} />
              </Button>
              <Button variant="outline" asChild>
                <a href="#packages">
                  {isFr ? "Comparer les formules" : "Compare packages"}
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

/* ---------------- International ---------------- */
export function InternationalSection() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const guides = isFr ? COUNTRY_GUIDES_FR : COUNTRY_GUIDES;
  return (
    <Section id="international" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow={
            isFr
              ? "Notre spécialité : les fondateurs hors Royaume-Uni"
              : "Our specialism: founders outside the UK"
          }
          title={
            isFr
              ? "Basé à l’étranger ou au Royaume-Uni ? Votre société commence ici"
              : "Based abroad or based in Britain? Your company starts here"
          }
        />

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          <Card variant="elevated">
            <CardContent className="flex h-full flex-col items-start gap-gutter-sm p-gutter-lg">
              <span className="eyebrow">
                {isFr
                  ? "Fondateurs internationaux et non-résidents"
                  : "International & non-resident founders"}
              </span>
              <Heading as="h3" variant="headline-sm">
                {isFr
                  ? "Créez votre société britannique sans vous déplacer"
                  : "Form your UK company without travelling"}
              </Heading>
              <Text variant="body-sm" muted>
                {isFr
                  ? "La création pour les non-résidents est notre spécialité, pas une activité secondaire. Nous gérons l’adresse à Londres, la vérification d’identité de l’administrateur et la préparation bancaire à distance, en termes clairs, de votre première question jusqu’à votre certificat."
                  : "Non-resident formation is our specialism, not a sideline. We handle the London address, director identity verification and banking preparation remotely, in plain English, from your first question to your certificate."}
              </Text>
              <Button variant="outline" className="mt-auto" asChild>
                <Link
                  href={
                    isFr
                      ? "/fr/services/uk-company-formation-for-non-residents"
                      : "/services/uk-company-formation-for-non-residents"
                  }
                >
                  <span>
                    {isFr
                      ? "Création de société britannique pour non-résidents"
                      : "UK company formation for non-residents"}
                  </span>
                  <ArrowRight strokeWidth={1.75} />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardContent className="flex h-full flex-col items-start gap-gutter-sm p-gutter-lg">
              <span className="eyebrow">
                {isFr ? "Fondateurs basés au Royaume-Uni" : "UK-based founders"}
              </span>
              <Heading as="h3" variant="headline-sm">
                {isFr
                  ? "Lancez-vous en toute confiance, sans options superflues"
                  : "Launch with confidence, without unnecessary extras"}
              </Heading>
              <Text variant="body-sm" muted>
                {isFr
                  ? "Vous disposez déjà d’une adresse britannique éligible ? Starter assure l’immatriculation et les documents essentiels, avec un accompagnement optionnel au fil de votre croissance."
                  : "Already have an eligible UK address? Starter provides incorporation and essential documentation, with optional support as your business grows."}
              </Text>
              <Button variant="outline" className="mt-auto" asChild>
                <a href="#packages">
                  <span>
                    {isFr
                      ? "Comparer les formules de création"
                      : "Compare UK formation packages"}
                  </span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card variant="elevated">
          <CardContent className="grid grid-cols-1 gap-gutter-lg p-gutter-lg lg:grid-cols-2">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow inline-flex items-center gap-1.5">
                <Globe2 strokeWidth={1.75} className="size-4 text-primary" />
                {isFr ? "Où que vous viviez" : "Wherever you live"}
              </span>
              <Heading as="h3" variant="headline-sm">
                {isFr
                  ? "Fondateurs de tous pays étudiés"
                  : "Founders from every country considered"}
              </Heading>
              <Text variant="body-sm" muted>
                {isFr
                  ? "Certains prestataires n’acceptent que les demandes issues d’une liste restreinte de pays. Nous examinons chaque fondateur individuellement selon nos contrôles KYC et de conformité. Une société Ltd est ouverte aux fondateurs de tous les pays ; des vérifications supplémentaires et une preuve de fonds peuvent s’appliquer. Les LLP et sociétés garanties ne sont pas disponibles si un membre est ressortissant ou résident d’un pays sur liste noire ou grise du FATF. Si nous ne pouvons pas accepter votre dossier, vos frais de création sont remboursés intégralement."
                  : "Some providers only accept applicants from a published list of countries. We review every founder individually against our KYC and compliance checks instead. A private limited company (Ltd) is open to founders from every country; additional checks and proof of funds can apply. LLPs and companies limited by guarantee are not available where any member is a national or resident of a FATF black- or grey-list country. If we cannot accept you, your formation fee is refunded in full."}
              </Text>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-primary">
                {isFr
                  ? "Guides pour les fondateurs selon votre pays"
                  : "Guides for founders in your country"}
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {guides.map((g) => (
                  <Button key={g.href} variant="outline" size="sm" asChild>
                    <Link href={g.href}>
                      <span>{g.label}</span>
                      <ArrowRight
                        strokeWidth={1.75}
                        className="size-3.5 text-primary"
                      />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

/* ---------------- Accounting + Timeline + Services ---------------- */
export function AccountingSection() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const tiers = isFr ? ACCOUNTING_TIERS_FR : ACCOUNTING_TIERS;
  const timeline = isFr ? TWO_YEAR_TIMELINE_FR : TWO_YEAR_TIMELINE;
  const lp = (href: string) => (isFr && href.startsWith("/") ? `/fr${href}` : href);

  const services = [
    {
      icon: Building2,
      title: isFr ? "Siège social" : "Registered Office",
      body: isFr ? (
        <>
          Une adresse de siège social britannique pour les non-résidents, avec
          courrier officiel scanné et envoyé par e-mail. Dès{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £59/an
          </strong>
          .
        </>
      ) : (
        <>
          A UK registered office address for non-residents, with official post
          scanned and emailed. From{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £59/year
          </strong>
          .
        </>
      ),
      href: lp("/services/registered-office-service"),
      cta: isFr ? "Découvrir le service" : "Explore service",
    },
    {
      icon: Calculator,
      title: isFr ? "Comptabilité et fiscalité UK" : "UK Accounting & Tax",
      body: isFr ? (
        <>
          Comptes annuels, CT600, Confirmation Statement et tenue comptable pour
          sociétés Ltd britanniques, y compris pour les dirigeants non-résidents.
          Essential dès{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £699/an
          </strong>
          .
        </>
      ) : (
        <>
          Annual accounts, CT600, Confirmation Statement and bookkeeping for UK
          Ltd companies, including non-resident owners. Essential from{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £699/year
          </strong>
          .
        </>
      ),
      href: lp("/services/uk-accounting-non-residents"),
      cta: isFr ? "Découvrir le service" : "Explore service",
    },
    {
      icon: UserCheck,
      title: isFr ? "Vérification d’identité" : "Identity Verification",
      body: isFr ? (
        <>
          Vérification d’identité Companies House, coordonnée via notre
          partenaire ACSP agréé.{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £74
          </strong>{" "}
          par administrateur ; incluse pour un administrateur avec Elite.
        </>
      ) : (
        <>
          Companies House identity verification, coordinated through our
          authorised ACSP partner.{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £74
          </strong>{" "}
          per director; included for one director with Elite.
        </>
      ),
      href: lp("/services/companies-house-identity-verification"),
      cta: isFr ? "Découvrir le service" : "Explore service",
    },
    {
      icon: Landmark,
      title: isFr ? "Préparation bancaire" : "Banking Readiness",
      body: isFr
        ? "Préparation du dossier et des pièces justificatives, sous réserve d’éligibilité auprès du prestataire."
        : "Application preparation and supporting evidence, subject to provider eligibility.",
      href: lp("/resources/uk-business-banking-readiness-assessment"),
      cta: isFr ? "Discuter des options" : "Discuss options",
    },
    {
      icon: ReceiptText,
      title: isFr ? "TVA & EORI" : "VAT & EORI",
      body: isFr
        ? "Accompagnement d’immatriculation et de conformité pour les entreprises concernées."
        : "Registration and compliance support for businesses with relevant obligations.",
      href: lp("/services/vat-registration-uk"),
      cta: isFr ? "Demander les conditions" : "Ask about requirements",
    },
    {
      icon: FileCheck2,
      title: isFr ? "Tarifs comptable UK Ltd" : "UK Ltd accountant costs",
      body: isFr
        ? "Honoraires, prestations incluses et budget à prévoir pour les comptes annuels et le CT600."
        : "Fees, what is included and how to budget for accounts and CT600.",
      href: lp("/blog"),
      cta: isFr ? "Lire les guides" : "Read the guides",
    },
  ];

  return (
    <>
      <Section id="accounting" surface="ivory" divider>
        <div className="flex flex-col gap-gutter-xl">
          <SectionHeader
            eyebrow={isFr ? "Au-delà de la création" : "Beyond incorporation"}
            title={
              isFr
                ? "Nous créons votre société. Nous vous aidons à rester conforme"
                : "We form your company. We help you stay compliant"
            }
            description={
              isFr
                ? "Comptabilité britannique et déclarations légales à tarif fixe, sans TVA ajoutée. Rejoignez-nous à tout moment — même si nous n’avons pas créé votre société."
                : "Fixed-fee UK accounting and statutory filings with no VAT added. Join at any time — even if we didn’t form your company."
            }
          />

          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                variant={tier.featured ? "selected" : "elevated"}
              >
                <CardContent className="flex h-full flex-col gap-gutter-md p-gutter-lg">
                  <Badge variant={tier.featured ? "forest" : "ghost"} className="self-start">
                    {tier.tag}
                  </Badge>
                  <h3 className="font-headline text-headline-sm text-primary">
                    {tier.name}
                  </h3>
                  <p className="flex items-baseline gap-1">
                    {"prefix" in tier && (
                      <span className="font-body text-body-sm text-muted-foreground">
                        {tier.prefix}
                      </span>
                    )}
                    <span className="font-mono text-display-md-mobile font-semibold tabular-nums text-primary">
                      {tier.price}
                    </span>
                    <span className="font-body text-body-sm text-muted-foreground">
                      {tier.unit}
                    </span>
                  </p>
                  <ul className="space-y-2">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 font-body text-body-sm"
                      >
                        <Check
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto font-body text-label-sm text-muted-foreground">
                    {tier.note}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-gutter-md rounded-lg border border-border bg-card p-gutter-lg md:flex-row md:items-center">
            <Text variant="body-sm">
              {isFr ? (
                <>
                  Multi-devises ? FreeAgent{" "}
                  <span className="font-mono tabular-nums">£20/mois</span> via
                  Seven Oak, ou conservez votre propre Xero.
                </>
              ) : (
                <>
                  Multi-currency? FreeAgent{" "}
                  <span className="font-mono tabular-nums">£20/month</span> through
                  Seven Oak, or keep your own Xero.
                </>
              )}
            </Text>
            <Button asChild>
              <Link href={lp("/services/uk-accounting-non-residents")}>
                <span>
                  {isFr
                    ? "Découvrir la comptabilité et obtenir votre tarif exact"
                    : "Explore accounting and get your exact price"}
                </span>
                <ArrowRight strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="after-formation" surface="white" divider>
        <div className="flex flex-col gap-gutter-xl">
          <SectionHeader
            eyebrow={isFr ? "Vos deux premières années" : "Your first two years"}
            title={
              isFr
                ? "Ce qui se passe après la création de votre société"
                : "What happens after your company is formed"
            }
            description={
              isFr
                ? "Les échéances clés de chaque Ltd britannique — et quand nous intervenons."
                : "Key deadlines for every UK Ltd — and where we step in."
            }
          />
          <ol className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-5">
            {timeline.map((t) => (
              <li
                key={t.step}
                className="flex flex-col gap-1.5 border-t-2 border-primary/30 pt-gutter-sm"
              >
                <span className="font-mono text-mono-sm uppercase text-primary">
                  {t.when}
                </span>
                <h3 className="font-title text-title-md text-primary">
                  {t.title}
                </h3>
                <p className="font-body text-body-sm text-muted-foreground">
                  {t.description}
                </p>
              </li>
            ))}
          </ol>
          <div
            data-surface="forest"
            className="flex flex-col items-start justify-between gap-gutter-md rounded-lg bg-background p-gutter-lg text-foreground md:flex-row md:items-center"
          >
            <Text variant="body-sm" className="max-w-prose">
              <strong className="font-label">
                {isFr
                  ? "Respectez toutes vos échéances déclaratives."
                  : "Stay on top of your filing deadlines."}
              </strong>{" "}
              {isFr ? (
                <>
                  Essential Accounting couvre vos comptes annuels, le CT600 et le
                  Confirmation Statement pour{" "}
                  <span className="font-mono tabular-nums">£699</span> par an, sans
                  TVA ajoutée.
                </>
              ) : (
                <>
                  Essential Accounting covers your annual accounts, CT600 and
                  Confirmation Statement for{" "}
                  <span className="font-mono tabular-nums">£699</span> a year, with
                  no VAT added.
                </>
              )}
            </Text>
            <Button asChild>
              <Link href={lp("/services/uk-accounting-non-residents")}>
                <span>{isFr ? "Découvrir la comptabilité" : "Explore accounting"}</span>
                <ArrowRight strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="services" surface="ivory" divider>
        <div className="flex flex-col gap-gutter-xl">
          <SectionHeader
            eyebrow={isFr ? "Services aux entreprises" : "Business services"}
            title={
              isFr
                ? "Tout ce dont votre société britannique peut avoir besoin ensuite"
                : "Everything your UK company may need next"
            }
            description={
              isFr
                ? "Accompagnement à la création et pour les sociétés britanniques existantes."
                : "Support at incorporation and for existing UK companies."
            }
          />
          <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Card
                key={s.title}
                variant="elevated"
                className="flex h-full flex-col transition-colors duration-state-change hover:border-primary/40"
              >
                <CardHeader className="flex-row items-start justify-between gap-gutter-sm space-y-0">
                  <CardTitle>{s.title}</CardTitle>
                  <BrandIcon icon={s.icon} />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-gutter-md pt-gutter-sm">
                  <p className="font-body text-body-sm text-muted-foreground">
                    {s.body}
                  </p>
                  <div className="mt-auto pt-1">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="bg-card"
                    >
                      <Link href={s.href}>
                        <span>{s.cta}</span>
                        <ArrowRight strokeWidth={1.75} className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqSection() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const faqs = isFr ? HOME_FAQS_FR : HOME_FAQS;
  return (
    <Section id="faq" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col gap-gutter-sm">
            <span className="eyebrow">FAQ</span>
            <Heading as="h2" variant="headline-lg">
              {isFr
                ? "Les questions utiles avant de commander"
                : "Questions worth answering before you order"}
            </Heading>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((f, i) => (
              <AccordionItem key={f.question} value={`faq-${i}`}>
                <AccordionTrigger>{f.question}</AccordionTrigger>
                <AccordionContent>{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="flex justify-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a
              href={buildWhatsAppUrl(
                isFr
                  ? "Bonjour Seven Oak Prestige, j’ai une question concernant la création d’une société au Royaume-Uni."
                  : "Hello Seven Oak Prestige, I have a question about UK company formation."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle strokeWidth={1.75} />
              <span>{isFr ? "Posez votre question" : "Ask your question"}</span>
              <ArrowRight strokeWidth={1.75} />
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Enquiry + Closing ---------------- */
export function EnquirySection({
  defaultPackage,
}: {
  defaultPackage: string;
}) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const [override, setPkg] = React.useState<string | null>(null);
  const pkg = override ?? defaultPackage;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const message = isFr
      ? `Bonjour Seven Oak Prestige, je souhaite obtenir des conseils pour la création d’une société au Royaume-Uni. Ref: SOP-HOME-V24\nNom : ${d.get("name")}\nPays : ${d.get("country")}\nFormule : ${pkg}\nActivité : ${d.get("activity") || "Non précisée"}`
      : `Hello Seven Oak Prestige, I would like UK company formation guidance. Ref: SOP-HOME-V24\nName: ${d.get("name")}\nCountry: ${d.get("country")}\nPackage: ${pkg}\nBusiness activity: ${d.get("activity") || "Not provided"}`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <Section id="enquiry" surface="ivory" divider>
      <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2">
        <div className="flex flex-col gap-gutter-md">
          <span className="eyebrow">
            {isFr ? "Échangez avec Seven Oak Prestige" : "Speak with Seven Oak Prestige"}
          </span>
          <Heading as="h2" variant="headline-lg">
            {isFr ? "Parlez-nous de votre projet" : "Tell us what you’re building"}
          </Heading>
          <Text variant="body-md" muted prose>
            {isFr
              ? "Vous hésitez sur la formule adaptée ? Envoyez-nous une demande rapide et nous vous orienterons vers la bonne option."
              : "Unsure which package fits? Send a quick enquiry and we’ll point you to the right option."}
          </Text>
          <div className="flex flex-wrap gap-gutter-sm pt-1">
            <Button asChild size="default">
              <a
                href={buildWhatsAppUrl(
                  isFr
                    ? "Bonjour Seven Oak Prestige, je souhaite échanger au sujet de la création d’une société au Royaume-Uni."
                    : "Hello Seven Oak Prestige, I would like to discuss UK company formation."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle strokeWidth={1.75} />
                <span>WhatsApp</span>
                <ArrowUpRight strokeWidth={1.75} />
              </a>
            </Button>
            <Button asChild variant="outline" size="default">
              <a href="mailto:contact@sevenoakprestige.com">
                <Mail strokeWidth={1.75} />
                <span>{isFr ? "Écrivez-nous" : "Email us"}</span>
              </a>
            </Button>
          </div>
          <Text variant="label-sm" muted>
            {isFr
              ? "N’envoyez pas de pièces d’identité via ce formulaire. L’intégration sécurisée se fait séparément."
              : "Do not send identity documents through this enquiry form. Secure onboarding is arranged separately."}
          </Text>
        </div>

        <Card variant="elevated">
          <CardContent className="p-gutter-lg">
            <form onSubmit={onSubmit} className="flex flex-col gap-gutter-md">
              <Heading as="h3" variant="headline-sm">
                {isFr ? "Demander un conseil sur les formules" : "Request package guidance"}
              </Heading>
              <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                <FormField
                  id="enq-name"
                  label={isFr ? "Votre nom" : "Your name"}
                  required
                >
                  <Input
                    id="enq-name"
                    name="name"
                    placeholder={isFr ? "Nom complet" : "Full name"}
                    required
                  />
                </FormField>
                <FormField
                  id="enq-country"
                  label={isFr ? "Pays de résidence" : "Country of residence"}
                  required
                >
                  <Input
                    id="enq-country"
                    name="country"
                    placeholder={isFr ? "Pays" : "Country"}
                    required
                  />
                </FormField>
              </div>
              <FormField
                id="enq-package"
                label={isFr ? "Formule souhaitée" : "Package of interest"}
              >
                <Select value={pkg} onValueChange={setPkg}>
                  <SelectTrigger id="enq-package">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Not sure — please advise">
                      {isFr ? "Je ne sais pas encore — conseillez-moi" : "Not sure — please advise"}
                    </SelectItem>
                    <SelectItem value="Starter — £199">Starter — £199</SelectItem>
                    <SelectItem value="Prestige — £299">Prestige — £299</SelectItem>
                    <SelectItem value="Elite — £399">Elite — £399</SelectItem>
                    <SelectItem value="UK subsidiary — £599">
                      {isFr ? "Filiale britannique — £599" : "UK subsidiary — £599"}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField
                id="enq-activity"
                label={isFr ? "Activité de l’entreprise" : "Business activity"}
              >
                <Textarea
                  id="enq-activity"
                  name="activity"
                  placeholder={
                    isFr
                      ? "Une brève description de votre activité envisagée"
                      : "A short description of your planned business"
                  }
                />
              </FormField>
              <Button type="submit">
                <span>{isFr ? "Continuer sur WhatsApp" : "Continue on WhatsApp"}</span>
                <ArrowRight strokeWidth={1.75} />
              </Button>
              <Text variant="label-sm" muted>
                {isFr
                  ? "Ouvre WhatsApp avec votre demande pour échanger directement avec un conseiller."
                  : "Opens WhatsApp with your enquiry so you can speak to an adviser directly."}
              </Text>
            </form>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

export function ClosingBand() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  return (
    <Section surface="forest" divider>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-md text-center">
        <span className="eyebrow">Seven Oak Prestige Ltd</span>
        <Heading as="h2" variant="headline-lg">
          {isFr
            ? "Une création de société au Royaume-Uni claire, et une équipe à votre écoute"
            : "A UK company setup you can understand, and a team you can speak to"}
        </Heading>
        <Text variant="body-md" muted>
          {isFr ? (
            <>
              Tarifs fixes de création dès{" "}
              <strong className="font-mono font-bold tabular-nums text-foreground">
                £199
              </strong>
              , frais de dépôt Companies House inclus, et couverts par notre garantie
              satisfait ou remboursé.
            </>
          ) : (
            <>
              Fixed formation prices from{" "}
              <strong className="font-mono font-bold tabular-nums text-foreground">
                £199
              </strong>
              , Companies House filing fee included, and backed by our money-back
              guarantee.
            </>
          )}
        </Text>
        <div className="flex flex-wrap justify-center gap-gutter-sm">
          <Button size="lg" asChild>
            <a href="#packages">
              <span>{isFr ? "Choisir une formule de création" : "Choose a formation package"}</span>
              <ArrowRight strokeWidth={1.75} />
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a
              href={buildWhatsAppUrl(
                isFr
                  ? "Bonjour l’équipe Seven Oak Prestige, je souhaite créer une société au Royaume-Uni. Ref: SOP-HOME-V38"
                  : "Hello Seven Oak Prestige team, I would like to form a UK company. Ref: SOP-HOME-V38"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isFr ? "Nous écrire sur WhatsApp" : "Message us on WhatsApp"}
            </a>
          </Button>
        </div>
        <PaymentLogos />
      </div>
    </Section>
  );
}
