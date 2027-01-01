"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Globe2,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  ShoppingBag,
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
import { MailScanAnimation } from "@/components/ds/TrustAnimations";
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
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const PAGE_URL =
  "https://www.sevenoakprestige.com/fr/services/virtual-business-address";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_VBA = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite souscrire au service d’adresse commerciale virtuelle à Londres (£150/an)."
);

const HERO_BENEFITS = [
  "Numérisation et envoi par e-mail illimités",
  "Petits colis acceptés",
  "Originaux & cartes bancaires expédiés dans le monde entier",
  "Numérisé sous un jour ouvré",
  "À utiliser sur votre site web, vos factures & contrats",
  "Sans TVA et sans frais par lettre",
] as const;

const FAQS = [
  {
    q: "Qu’est-ce qu’une adresse commerciale virtuelle ?",
    a: "Une véritable adresse commerciale à Londres au 124 City Road, London EC1V 2NX. Nous recevons, numérisons et envoyons par e-mail vos courriers professionnels afin que vous puissiez utiliser une adresse londonienne crédible sans louer de bureau.",
  },
  {
    q: "Combien coûte le service, et la TVA est-elle ajoutée ?",
    a: "£150 par an, payés une fois pour 12 mois, renouvelables au même tarif. Sans TVA et sans frais de numérisation par lettre.",
  },
  {
    q: "Y a-t-il une limite sur le nombre de lettres numérisées ?",
    a: "Non. La numérisation et l’envoi par e-mail sont illimités pour votre courrier professionnel.",
  },
  {
    q: "Puis-je l’utiliser comme siège social ?",
    a: "Non — une adresse commerciale virtuelle est destinée à la correspondance commerciale. Pour le courrier Companies House et HMRC ainsi que la confidentialité du dirigeant, choisissez le Pack Complet d’Adresses à Londres (£219/an).",
  },
  {
    q: "Puis-je recevoir des colis ou des cartes bancaires ?",
    a: "Oui. Les petits colis et documents originaux (comme les cartes bancaires) sont acceptés et réexpédiés dans le monde entier en suivi après confirmation des frais d’envoi avec vous.",
  },
  {
    q: "Puis-je me rendre au bureau en personne ?",
    a: "Non. Le 124 City Road est uniquement une adresse de gestion de courrier, pas un bureau ouvert au public ni un espace de réunion.",
  },
  {
    q: "Est-ce inclus dans la création Elite ?",
    a: "Oui. Notre forfait de création Elite (£399) inclut gratuitement les trois adresses à Londres pendant les 12 premiers mois.",
  },
] as const;

export default function VirtualBusinessAddressPageFr() {
  const [lettersPerMonth, setLettersPerMonth] = React.useState(10);
  const typicalTotal = 96 + Math.round(lettersPerMonth * 12 * 0.5);

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Adresse Commerciale Virtuelle à Londres",
        serviceType:
          "Adresse commerciale virtuelle avec numérisation illimitée du courrier",
        url: PAGE_URL,
        description:
          "Adresse commerciale virtuelle à Londres EC1V pour £150 par an, sans TVA. Numérisation et envoi par e-mail illimités, colis acceptés, réexpédition internationale.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/fr",
        },
        offers: {
          "@type": "Offer",
          price: "150",
          priceCurrency: "GBP",
          url: PAGE_URL,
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
              { label: "Services", href: "/fr/#services" },
              { label: "Adresse commerciale virtuelle" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Adresse commerciale virtuelle · Londres EC1V
                </span>
                <Heading as="h1" variant="display-md">
                  Adresse Commerciale Virtuelle à Londres.{" "}
                  <span className="text-gold">
                    Votre courrier, numérisé et dans votre boîte mail.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Donnez à votre entreprise une véritable adresse au 124 City
                  Road, London EC1V 2NX pour £150 par an. Chaque lettre est
                  numérisée et envoyée par e-mail sous un jour ouvré — sans
                  frais par courrier, sans TVA ajoutée.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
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
                  <a href="#pricing">
                    <span>Obtenir mon adresse à Londres</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Écrire sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Address Preview Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">
                    Votre adresse commerciale à Londres
                  </span>
                  <CardTitle className="font-headline text-headline-sm">
                    124 City Road, EC1V 2NX
                  </CardTitle>
                  <CardDescription>
                    Numérisation et envoi par e-mail illimités
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="rounded-md border border-border bg-secondary p-gutter-md font-mono text-mono-sm">
                    <p className="font-semibold text-primary">
                      Votre Société Ltd
                    </p>
                    <p>124 City Road</p>
                    <p>London EC1V 2NX</p>
                    <p>United Kingdom</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Text as="span" variant="label-md" muted>
                      Tarif annuel (sans TVA)
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £150
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                      Obtenir mon adresse à Londres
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
            <Metric value="£150/an" label="Sans TVA ajoutée" />
            <Metric value="Illimité" label="Courriers professionnels numérisés" />
            <Metric value="EC1V 2NX" label="Proche City of London" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — True cost calculator */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Le vrai coût annuel"
              title="Les frais par lettre s’accumulent. Nous n’en avons aucun."
              description="De nombreux prestataires affichent un tarif bas puis facturent 50p par courrier numérisé plus la TVA. Comparez selon votre volume mensuel."
            />
            <Card variant="ivory">
              <CardContent className="grid grid-cols-1 items-end gap-gutter-md pt-gutter-lg md:grid-cols-3">
                <FormField
                  id="letters-month"
                  label="Lettres reçues chaque mois"
                >
                  <Input
                    id="letters-month"
                    type="number"
                    min={0}
                    max={500}
                    value={lettersPerMonth}
                    onChange={(e) =>
                      setLettersPerMonth(Math.max(0, Number(e.target.value) || 0))
                    }
                  />
                </FormField>
                <div className="rounded-md border border-border bg-card p-gutter-md">
                  <Metric
                    value={`£${typicalTotal}`}
                    label="Prestataire classique (hors TVA)"
                    sublabel="£96 de base + 50p par lettre numérisée"
                  />
                </div>
                <div className="rounded-md border-2 border-primary bg-card p-gutter-md">
                  <Metric
                    value="£150"
                    label="Seven Oak Prestige (sans TVA)"
                    sublabel="Numérisation illimitée incluse"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 4. Ivory — Pricing */}
        <Section id="pricing" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Tarification annuelle simple"
              title="Un prix pour l’année. Sans TVA, sans frais par lettre."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <CardTitle>Adresse Commerciale Virtuelle</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £150/an
                    </span>
                    <CardDescription>
                      Pour votre correspondance commerciale et votre adresse
                      publique.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "124 City Road, London EC1V 2NX",
                        "Numérisation et envoi par e-mail illimités",
                        "Petits colis acceptés",
                        "Originaux & cartes bancaires expédiés dans le monde entier",
                        "À utiliser sur votre site web, vos factures & contrats",
                      ].map((f) => (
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
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                      Obtenir l’adresse virtuelle · £150
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <Badge variant="forest" className="w-fit">
                      Meilleure offre · Économisez £25
                    </Badge>
                    <CardTitle>Pack Complet d’Adresses à Londres</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £219/an
                    </span>
                    <CardDescription>
                      Les trois adresses à Londres pour une UK Ltd (incl. 1
                      dirigeant).
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Siège social (Companies House & HMRC)",
                        "Adresse de service pour 1 dirigeant",
                        "Adresse commerciale virtuelle (numérisation illimitée)",
                        "Petits colis reçus & réexpédiés dans le monde entier",
                        "Un paiement annuel unique, un seul interlocuteur",
                      ].map((f) => (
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
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={buildWhatsAppUrl(
                        "Bonjour l’équipe Seven Oak Prestige, je souhaite le Pack Complet d’Adresses à Londres (£219/an)."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Obtenir le Pack Complet · £219
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 5. White — Use it for / Not included + Who it is for */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Règles claires, sans surprise"
              title="À quoi sert votre adresse commerciale à Londres."
            />
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
                <img
                  src="/assets/address-virtual-1280.webp"
                  srcSet="/assets/address-virtual-640.webp 640w, /assets/address-virtual-1280.webp 1280w"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  alt="Intérieur d'adresse commerciale moderne à Londres au 124 City Road, EC1V 2NX"
                  className="h-full min-h-[260px] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-5">
                <MailScanAnimation locale="fr" mode="business" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>À utiliser pour</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Votre site web et votre signature e-mail",
                      "Factures, devis et contrats",
                      "Papier à en-tête et cartes de visite",
                      "Correspondance fournisseurs et clients",
                      "Réception de petits colis",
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
                  <CardTitle>Non inclus</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Le siège social de votre société",
                      "L’adresse de service des dirigeants",
                      "Une adresse résidentielle ou personnelle",
                      "Visites sans rendez-vous, réunions ou espace de bureau",
                      "Vérification bancaire ou Google Business automatique",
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

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Globe2,
                  title: "Fondateurs à l’étranger",
                  desc: "Pilotez votre société britannique où que vous soyez et lisez votre courrier le jour de sa numérisation.",
                },
                {
                  icon: Home,
                  title: "Fondateurs à domicile",
                  desc: "Protégez votre domicile privé tout en affichant une adresse londonienne crédible.",
                },
                {
                  icon: ShoppingBag,
                  title: "Vendeurs e-commerce",
                  desc: "Une adresse au Royaume-Uni pour votre boutique, vos courriers de retours et vos profils marketplace.",
                },
                {
                  icon: Briefcase,
                  title: "Consultants & agences",
                  desc: "Une adresse EC1V sur vos propositions et contrats sans louer de bureau.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
                  <CardHeader className="gap-gutter-sm">
                    <BrandIcon icon={item.icon} framed size="sm" />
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
                  Adresse commerciale virtuelle : vos questions, nos réponses.
                </Heading>
                <Text variant="body-md" muted>
                  Réponses claires sur la numérisation illimitée, les colis, la
                  réexpédition et les renouvellements.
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
                <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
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
              Votre adresse à Londres, prête dès aujourd’hui.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £150 par an, chaque lettre numérisée et envoyée par e-mail, sans
              TVA ajoutée.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Obtenir mon adresse à Londres
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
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
