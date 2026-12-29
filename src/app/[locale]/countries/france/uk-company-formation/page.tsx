"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Star,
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
const WA_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite créer une société Ltd au Royaume-Uni depuis la France."
);

const HERO_BENEFITS = [
  "Frais Companies House de 100 £ inclus",
  "Adresse officielle à Londres (12 mois)",
  "Aucun déplacement, aucun dirigeant UK",
  "Immatriculation en 24–48 h après KYC",
  "Accompagnement complet en français",
  "Vous conservez le contrôle total",
] as const;

const FAQS = [
  {
    q: "Combien coûte la création d’une société en Angleterre ?",
    a: "Notre offre Prestige coûte 299 £ et Elite 399 £, en paiement unique. Les deux incluent les frais Companies House de 100 £, une adresse officielle à Londres et une adresse de dirigeant pendant 12 mois, sans TVA ajoutée.",
  },
  {
    q: "Puis-je créer une Ltd au Royaume-Uni en vivant en France ?",
    a: "Oui. Un résident français peut être l’unique dirigeant et actionnaire d’une UK Ltd, sans résider au Royaume-Uni ni s’y déplacer.",
  },
  {
    q: "Une société anglaise me dispense-t-elle des impôts français ?",
    a: "Non. Si votre Ltd est dirigée depuis la France, elle peut y être considérée comme fiscalement résidente ou y avoir un établissement stable. Validez votre structure avec votre expert-comptable.",
  },
  {
    q: "Ma carte d’identité française suffit-elle ?",
    a: "Non, il faut un passeport en cours de validité et un justificatif de domicile de moins de trois mois (facture d’électricité, gaz, internet ou relevé bancaire).",
  },
  {
    q: "Qui doit effectuer la vérification d’identité Companies House ?",
    a: "Chaque dirigeant et personne détenant plus de 25 % des parts. Elite inclut une vérification ; chaque vérification supplémentaire coûte 74 £.",
  },
  {
    q: "Puis-je ouvrir un compte bancaire depuis la France ?",
    a: "Les banques traditionnelles UK ouvrent rarement aux non-résidents. La voie réaliste est un établissement de monnaie électronique réglementé. Avec Elite, nous préparons votre dossier étape par étape.",
  },
  {
    q: "Combien coûte la société chaque année ensuite ?",
    a: "Renouvellement des adresses dès la 2e année : 94 £ (Prestige) ou 244 £ (Elite). La comptabilité Essential (comptes, IS et confirmation statement) est à 699 £/an.",
  },
  {
    q: "Ai-je besoin d’un visa pour créer une UK Ltd ?",
    a: "Non pour la créer et la diriger à distance. Posséder une Ltd ne donne toutefois pas le droit de vivre ou travailler au Royaume-Uni.",
  },
] as const;

export default function FranceUkCompanyFormationPage() {
  const [selectedPlan, setSelectedPlan] = React.useState<"prestige" | "elite">(
    "elite"
  );

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Créer une société en Angleterre depuis la France",
        serviceType: "UK Ltd formation for French residents",
        url: PAGE_URL,
        inLanguage: "fr-FR",
        description:
          "Créez votre Ltd au Royaume-Uni depuis la France, 100 % en ligne et en français. 299 £ ou 399 £, frais Companies House inclus, adresse à Londres incluse.",
        areaServed: "FR",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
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
              { label: "Pays", href: "/fr/countries" },
              { label: "France → Royaume-Uni" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">France → Royaume-Uni</span>
                <Heading as="h1" variant="display-md">
                  Créer une société en Angleterre depuis la France.{" "}
                  <span className="text-gold">
                    Entreprenez à l’international.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Notre équipe à Londres crée votre Ltd en interne, gère votre
                  vérification d’identité Companies House et fournit votre
                  adresse à Londres — 100 % en ligne et en français.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href="#tarifs">
                    <span>Créer ma société</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="gold-outline" size="lg">
                  <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Poser une question</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Summary Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Première année</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Ce que vous payez
                  </CardTitle>
                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      variant={
                        selectedPlan === "prestige" ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedPlan("prestige")}
                    >
                      Prestige · 299 £
                    </Button>
                    <Button
                      type="button"
                      variant={selectedPlan === "elite" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPlan("elite")}
                    >
                      Elite · 399 £
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2 font-body text-body-sm">
                    {[
                      "Création par notre équipe à Londres",
                      "Frais Companies House (100 £) inclus",
                      "Adresse officielle Londres (12 mois)",
                      "Adresse de dirigeant (12 mois)",
                      selectedPlan === "elite"
                        ? "Vérification d’identité incluse (1 personne)"
                        : "Vérification d’identité en option (+74 £)",
                      selectedPlan === "elite"
                        ? "Adresse commerciale & dossier bancaire inclus"
                        : "Accompagnement bancaire en option",
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="flex items-baseline justify-between">
                    <Text as="span" variant="label-md" muted>
                      Total (sans TVA)
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      {selectedPlan === "prestige" ? "299 £" : "399 £"}
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={buildWhatsAppUrl(
                        `Bonjour Seven Oak Prestige, je souhaite l’offre ${selectedPlan === "prestige" ? "Prestige (299 £)" : "Elite (399 £)"} depuis la France.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Choisir{" "}
                      {selectedPlan === "prestige" ? "Prestige" : "Elite"}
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
            <Metric value="299 £" label="Offre Prestige (frais inclus)" />
            <Metric value="399 £" label="Offre Elite (tout compris)" />
            <Metric value="24–48 h" label="Immatriculation après KYC" />
            <Metric
              value="5.0 / 5"
              label="Avis vérifiés Google"
              sublabel="Accompagnement francophone"
            />
          </div>
        </Section>

        {/* 3. White — Pertinent ou pas */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Est-ce fait pour vous ?"
              title="Une Ltd britannique est excellente dans le bon contexte."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>Une Ltd est pertinente si…</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                    {[
                      "Vous avez des clients au Royaume-Uni ou à l’international",
                      "Vous lancez un SaaS, une agence digitale ou du conseil B2B",
                      "Vous faites de l’e-commerce hors de France",
                      "Vous souhaitez une filiale au Royaume-Uni",
                      "Vous faites de l’import-export",
                    ].map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card variant="ivory">
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>Mieux vaut en parler d’abord si…</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5 font-body text-body-sm text-muted-foreground">
                    {[
                      "Toute votre activité et vos clients sont en France",
                      "La société serait entièrement dirigée depuis la France",
                      "Votre seul objectif est de réduire vos impôts français",
                      "Vos salariés et locaux sont tous en France",
                    ].map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Offers */}
        <Section id="tarifs" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Nos offres"
              title="Choisissez votre offre."
              description="Les deux incluent les frais Companies House (100 £) et aucune TVA n’est ajoutée."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <CardTitle>Prestige</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      299 £
                    </span>
                    <CardDescription>
                      Une société conforme avec adresse officielle à Londres.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                      {[
                        "Création UK Ltd & frais Companies House inclus",
                        "Adresse officielle à Londres (12 mois)",
                        "Adresse de dirigeant (confidentialité)",
                        "Courrier officiel scanné et envoyé par e-mail",
                        "Certificat, statuts et certificat d’actions",
                      ].map((i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                      Choisir Prestige · 299 £
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <Badge variant="gold" className="w-fit">
                      Recommandée · avec banque
                    </Badge>
                    <CardTitle>Elite</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      399 £
                    </span>
                    <CardDescription>
                      Pour vendre, facturer et être payé rapidement.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                      {[
                        "Tout le contenu de Prestige",
                        "Vérification d’identité Companies House (1 dirigeant)",
                        "Adresse commerciale à Londres (site & factures)",
                        "Dossier bancaire préparé étape par étape",
                        "Support prioritaire WhatsApp & e-mail en français",
                      ].map((i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                      Choisir Elite · 399 £
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 5. White — Yearly costs table */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Au-delà de la création"
              title="Ce que coûte votre société, année après année."
              description="Avec notre offre comptable Essential (699 £/an pour micro-entreprises éligibles)."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Offre</TableHead>
                    <TableHead>Création seule</TableHead>
                    <TableHead>1re année + Essential</TableHead>
                    <TableHead className="text-primary">
                      Dès la 2e année
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Prestige
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      299 £
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      998 £
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      793 £/an
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Elite
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      399 £
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      1 098 £
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      943 £/an
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
            <Card variant="ivory">
              <CardContent className="flex flex-col items-start justify-between gap-gutter-md pt-gutter-lg sm:flex-row sm:items-center">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={Building2} framed size="sm" />
                  <div>
                    <Text as="p" variant="label-md">
                      Vous avez déjà une société en France ?
                    </Text>
                    <Text as="p" variant="body-sm" muted>
                      Créez sa filiale britannique pour 599 £ tout compris.
                    </Text>
                  </div>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/fr/services/uk-subsidiary-formation">
                    Filiale britannique
                    <ArrowRight strokeWidth={1.75} />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="ivory" divider />

        {/* 6. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Questions fréquentes.
                </Heading>
                <Text variant="body-md" muted>
                  Fiscalité, KYC, banque, Brexit et coûts annuels expliqués
                  simplement.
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
                <a href={WA_FR} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Ask your question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 6.5. White — Guides pratiques France */}
        <RelatedGuidesSection
          surface="white"
          divider
          guides={FRANCE_GUIDES}
          title="Guides pratiques pour les fondateurs en France"
          description="Tout comprendre sur la création, la fiscalité, le compte bancaire et le comparatif UK Ltd vs SASU."
          viewAllLabel="Voir tous les guides"
          readMoreLabel="Lire l'article"
          prevLabel="Faire défiler vers la gauche"
          nextLabel="Faire défiler vers la droite"
        />

        {/* 7. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Prêt à créer votre société au Royaume-Uni ?
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Choisissez votre offre maintenant ou écrivez-nous en français sur
              WhatsApp.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#tarifs">
                  Voir les offres
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="gold-outline" size="lg">
                <a href={WA_FR} target="_blank" rel="noopener noreferrer">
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
              <span>Avis vérifiés sur Google</span>
              <ArrowUpRight className="size-4 text-gold" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
