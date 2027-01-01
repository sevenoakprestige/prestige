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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
  "https://www.sevenoakprestige.com/fr/services/buy-shelf-company-uk";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_BASE = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, je souhaite voir les sociétés shelf britanniques disponibles."
);

const YEARS = [
  "2026",
  "2025",
  "2024",
  "2023",
  "2020 à 2022",
  "2015 à 2019",
  "Avant 2015",
] as const;

const TYPES = ["Dormante", "Assujettie à la TVA", "TVA & EORI"] as const;

const FAQS = [
  {
    q: "Qu'est-ce qu'une société shelf ?",
    a: "Une société à responsabilité limitée britannique (Ltd) immatriculée par le passé et maintenue dormante jusqu'à sa reprise par un acquéreur. Elle conserve son numéro d'immatriculation et sa date de constitution d'origine.",
  },
  {
    q: "Les sociétés shelf sont-elles légales au Royaume-Uni ?",
    a: "Oui. Il s'agit d'une cession d'actions standard. Le nouveau dirigeant et le propriétaire (PSC) sont déclarés auprès de Companies House et tous deux effectuent la vérification d'identité.",
  },
  {
    q: "Combien coûte une société shelf au Royaume-Uni ?",
    a: "Le tarif dépend de l'année d'immatriculation et de l'inclusion éventuelle de la TVA ou du numéro EORI. Les sociétés plus anciennes coûtent plus cher — indiquez-nous l'année et le type souhaités pour recevoir un devis fixe.",
  },
  {
    q: "Combien de temps dure le transfert ?",
    a: "Généralement 1 à 2 jours ouvrables une fois vos contrôles d'identité et de conformité validés.",
  },
  {
    q: "La société a-t-elle des dettes ou un historique commercial ?",
    a: "Non. Chaque société est vérifiée (dépôts, charges, CCJ et statut fiscal), et le vendeur confirme par écrit qu'elle n'a jamais exercé d'activité.",
  },
  {
    q: "Puis-je changer le nom de la société ?",
    a: "Oui. Vous conservez le numéro d'immatriculation et la date de constitution. Notre option de changement de dénomination sociale est à £100, frais Companies House inclus.",
  },
  {
    q: "La société shelf est-elle livrée avec un compte bancaire ?",
    a: "Non — les banques réexaminent chaque nouveau propriétaire. Nous vous accompagnons dans votre demande grâce à notre évaluation d'éligibilité bancaire (£300).",
  },
  {
    q: "Puis-je utiliser une société shelf britannique pour une licence MISA en Arabie saoudite ?",
    a: "Oui, de nombreux fondateurs saoudiens le font. Nous fournissons des sociétés de plus d'un an avec des comptes déposés et pouvons organiser l'apostille sur demande.",
  },
] as const;

export default function ShelfCompanyPageFr() {
  const [year, setYear] = React.useState<string>("2024");
  const [type, setType] = React.useState<string>("Dormante");

  const quoteWaUrl = buildWhatsAppUrl(
    `Bonjour l'équipe Seven Oak Prestige, je souhaite un devis pour une société shelf au Royaume-Uni.\nAnnée souhaitée : ${year}\nType : ${type}`
  );

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Sociétés shelf britanniques à vendre",
        serviceType:
          "Sociétés Ltd britanniques clé en main dormantes, assujetties à la TVA et EORI",
        url: PAGE_URL,
        description:
          "Achetez une société shelf britannique n'ayant jamais exercé : ancienne dormante, assujettie à la TVA ou prête TVA & EORI. Vérifiée avant transfert avec siège social à Londres inclus.",
        areaServed: "Dans le monde entier",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/fr",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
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
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Services", href: "/fr#services" },
              { label: "Acheter une société shelf au Royaume-Uni" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">Sociétés britanniques clé en main</span>
                <Heading as="h1" variant="display-md">
                  Sociétés shelf UK à vendre.{" "}
                  <span className="text-gold">
                    Anciennes, prêtes TVA et EORI.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Une société établie, transférée à votre nom. Jamais exploitée,
                  entièrement vérifiée avant cession et fournie avec un siège
                  social à Londres pendant 12 mois.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {[
                  "Jamais exploitée, dépôts à jour",
                  "Vérifiée pour charges et CCJ",
                  "Options TVA et EORI disponibles",
                  "Siège social à Londres inclus",
                  "Compatible licence MISA (1+ an)",
                  "Aucun déplacement au Royaume-Uni",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href={quoteWaUrl} target="_blank" rel="noopener noreferrer">
                    <span>Choisir votre société</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Écrivez-nous sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Year/Type Selector Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Demander la disponibilité</span>
                  <CardTitle className="font-headline text-headline-sm">
                    De quelle année d&apos;immatriculation avez-vous besoin ?
                  </CardTitle>
                  <CardDescription>
                    Nous répondons avec les sociétés disponibles et un prix fixe
                    exact.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      Année d&apos;immatriculation
                    </Text>
                    <RadioGroup
                      value={year}
                      onValueChange={setYear}
                      className="grid grid-cols-2 gap-2"
                    >
                      {YEARS.map((y) => (
                        <label
                          key={y}
                          className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 font-mono text-mono-sm"
                        >
                          <RadioGroupItem value={y} />
                          <span>{y}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      Type de société
                    </Text>
                    <RadioGroup
                      value={type}
                      onValueChange={setType}
                      className="flex flex-wrap gap-gutter-md"
                    >
                      {TYPES.map((t) => (
                        <label
                          key={t}
                          className="flex cursor-pointer items-center gap-2 font-body text-body-sm"
                        >
                          <RadioGroupItem value={t} />
                          <span>{t}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <Separator />

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={quoteWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Voir les sociétés {year} disponibles
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="Sur mesure" label="Devis selon l'année et le type" />
            <Metric value="Jamais exploitée" label="Vérifiée avant transfert" />
            <Metric value="International" label="Achat à distance depuis l'étranger" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Three packages */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Formules"
              title="Trois façons de démarrer avec une société établie."
              description="Chaque société n'a jamais exercé, est vérifiée avant transfert et inclut un siège social à Londres pendant 12 mois."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {[
                {
                  title: "Société dormante ancienne",
                  badge: null as string | null,
                  features: [
                    "Jamais exploitée, comptes dormants déposés",
                    "Cession d'actions et nomination du nouveau dirigeant",
                    "Siège social à Londres pendant 12 mois",
                    "Dossier documentaire numérique",
                  ],
                },
                {
                  title: "Société assujettie à la TVA",
                  badge: "La plus demandée",
                  features: [
                    "Tout ce qui est inclus dans Dormante",
                    "Numéro de TVA britannique actif",
                    "HMRC notifié du nouveau propriétaire et dirigeant",
                    "Référence Corporation Tax (UTR)",
                  ],
                },
                {
                  title: "Société TVA & EORI",
                  badge: null as string | null,
                  features: [
                    "Tout ce qui est inclus dans Assujettie à la TVA",
                    "Numéro GB EORI actif",
                    "Prête pour les déclarations douanières",
                    "Accompagnement pour votre transitaire",
                  ],
                },
              ].map((pkg) => (
                <Card
                  key={pkg.title}
                  variant={pkg.badge ? "selected" : "elevated"}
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
                      <Text as="span" variant="mono-md" className="text-primary">
                        Prix sur demande
                      </Text>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2.5">
                        {pkg.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 font-body text-body-sm"
                          >
                            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                  <CardFooter>
                    <Button
                      asChild
                      variant={pkg.badge ? "default" : "outline"}
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={buildWhatsAppUrl(
                          `Bonjour l'équipe Seven Oak Prestige, je souhaite un devis pour une ${pkg.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Demander un devis
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Shelf vs New + MISA */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Société shelf ou nouvelle société ?</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Caractéristique</TableHead>
                      <TableHead className="text-primary">Shelf</TableHead>
                      <TableHead>Nouvelle</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      [
                        "Date d'immatriculation",
                        "Plusieurs années passées",
                        "Aujourd'hui",
                      ],
                      ["Numéro de société", "Déjà attribué", "Après dépôt"],
                      ["Numéro de TVA", "Disponible", "Demande après"],
                      ["Numéro GB EORI", "Disponible", "Demande après"],
                      ["Historique commercial", "Aucun", "Aucun"],
                    ].map(([f, s, n]) => (
                      <TableRow key={f}>
                        <TableCell className="font-label text-label-sm">
                          {f}
                        </TableCell>
                        <TableCell className="font-label text-label-sm text-primary">
                          {s}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {n}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={Globe2} framed size="sm" />
                  <CardTitle>Arabie saoudite · Licence MISA</CardTitle>
                </div>
                <CardDescription>
                  De nombreux fondateurs saoudiens achètent une société
                  britannique ancienne pour une licence d&apos;investissement
                  MISA.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <ul className="flex flex-col gap-2.5">
                  {[
                    "Plus d'un an d'ancienneté avec comptes déjà déposés",
                    "Certificat, statuts, registres et certificat d'actions inclus",
                    "Apostille disponible sur demande pour légalisation en ambassade",
                    "Indiquez-nous si votre conseiller exige des comptes audités",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-body-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. White — Scope & Post-transfer costs */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Périmètre & frais récurrents"
              title="Ce qui est inclus, et ce qui ne l'est pas."
            />
            <img
              src="/assets/shelf-hero-1280.webp"
              srcSet="/assets/shelf-hero-640.webp 640w, /assets/shelf-hero-1280.webp 1280w"
              sizes="100vw"
              alt="Documents de société shelf britannique clé en main dans un cadre professionnel à Londres"
              className="aspect-[21/9] max-h-[300px] w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <BrandIcon icon={ShieldCheck} framed size="sm" />
                    <CardTitle>Inclus dans chaque société</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Vérifications avant cession : dépôts, charges, CCJ et statut fiscal",
                      "Acte de cession d'actions, registre mis à jour et certificat d'actions",
                      "Nouveau dirigeant nommé et PSC déclaré à Companies House",
                      "Confirmation écrite du vendeur qu'elle n'a jamais exercé",
                      "Siège social à Londres pendant 12 mois",
                    ].map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 font-body text-body-sm"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card variant="ivory">
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <FileCheck2 className="size-5 text-muted-foreground" />
                    <CardTitle>Non inclus</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Compte bancaire (les banques réexaminent chaque nouveau propriétaire)",
                      "Vérification d'identité (£74 par personne)",
                      "Apostille ou documents légalisés (sur devis séparé)",
                      "Changement de nom de la société (option à £100)",
                      "Comptabilité récurrente : dormante £249/an, active £699/an, TVA £119/trimestre",
                    ].map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 font-body text-body-sm text-muted-foreground"
                      >
                        <XCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 6. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Sociétés shelf UK : vos questions.
                </Heading>
                <Text variant="body-md" muted>
                  Réponses sur la légalité, les transferts, le droit de timbre,
                  MISA et la banque.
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
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Posez votre question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 7. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Démarrez avec une société déjà inscrite au registre.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Indiquez-nous l&apos;année et le type souhaités. Nous répondons
              avec les sociétés disponibles et un prix fixe exact.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={quoteWaUrl} target="_blank" rel="noopener noreferrer">
                  Choisir votre société
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Écrivez-nous sur WhatsApp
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
              <span className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </span>
              <span>Avis clients vérifiés sur Google</span>
              <ArrowUpRight className="size-4 text-primary" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
