"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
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
import { Checkbox } from "@/components/ui/checkbox";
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
  "https://www.sevenoakprestige.com/fr/services/registered-office-service";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_RO = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite souscrire au service d’adresse de siège social à Londres (£59/an)."
);

const HERO_BENEFITS = [
  "Courrier Companies House & HMRC numérisé sous 1 jour ouvré",
  "Conforme aux règles 2024 d’« adresse appropriée »",
  "Protège votre domicile du registre de la société",
  "Conçu pour les dirigeants résidant hors du Royaume-Uni",
  "Sans TVA et sans frais par courrier",
  "Offert 12 mois avec Prestige & Elite",
] as const;

const FAQS = [
  {
    q: "Qu’est-ce qu’une adresse de siège social ?",
    a: "L’adresse légale officielle d’une société britannique (UK Limited Company) affichée sur Companies House. Les courriers officiels de Companies House, du HMRC et des tribunaux y sont envoyés.",
  },
  {
    q: "Combien coûte votre service de siège social ?",
    a: "£59 par an pour une société, sans TVA ajoutée. Ajoutez une adresse de service du dirigeant pour £35/an, ou choisissez le Pack Complet d’Adresses à Londres (les trois adresses) pour £219/an.",
  },
  {
    q: "Quel courrier numérisez-vous et envoyez-vous par e-mail ?",
    a: "Le courrier officiel de Companies House, du HMRC, des tribunaux britanniques et des organismes gouvernementaux — y compris les codes d’authentification, lettres UTR, certificats TVA et avis. Le courrier commercial général est couvert par notre adresse commerciale virtuelle.",
  },
  {
    q: "Puis-je l’utiliser si je vis hors du Royaume-Uni ?",
    a: "Oui. Toute société immatriculée en Angleterre et au Pays de Galles a besoin d’une adresse au Royaume-Uni, même si tous les dirigeants vivent à l’étranger. Tous les pays sont acceptés, sous réserve des vérifications d’identité.",
  },
  {
    q: "Est-ce conforme aux règles Companies House de 2024 ?",
    a: "Oui. Depuis le 4 mars 2024, un siège social doit être une « adresse appropriée » où la réception peut être confirmée. Notre bureau londonien avec personnel est conforme ; les boîtes postales (PO Box) ne le sont pas.",
  },
  {
    q: "J’ai déjà une société — puis-je transférer mon adresse chez vous ?",
    a: "Oui. Une fois vérifié, nous déposons gratuitement le formulaire AD01 auprès de Companies House.",
  },
  {
    q: "Puis-je me rendre au bureau en personne ?",
    a: "Non. Le 124 City Road est une adresse de gestion de courrier, pas un bureau ouvert au public. Le courrier est numérisé et envoyé par e-mail, et les originaux ou cartes bancaires peuvent être réexpédiés dans le monde entier en suivi.",
  },
  {
    q: "Le service se renouvelle-t-il automatiquement ?",
    a: "Non. Nous vous envoyons un e-mail avant la fin de vos 12 mois, et rien ne se renouvelle sans votre accord.",
  },
] as const;

export default function RegisteredOfficeServicePageFr() {
  const [directors, setDirectors] = React.useState(1);
  const [altAddress, setAltAddress] = React.useState(false);

  const extraDirCost = Math.max(0, directors - 1) * 35;
  const comboPrice = 94 + extraDirCost;
  const bundlePrice = 219 + extraDirCost;

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Service d’Adresse de Siège Social à Londres",
        serviceType:
          "Adresse de siège social au Royaume-Uni (124 City Road, Londres)",
        url: PAGE_URL,
        description:
          "Service d’adresse de siège social à Londres pour sociétés britanniques (UK Limited Companies) : £59 par an, sans TVA. Courrier Companies House et HMRC numérisé et envoyé par e-mail sous un jour ouvré.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/fr",
        },
        offers: {
          "@type": "Offer",
          price: "59",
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
              { label: "Adresse de siège social" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Service d’adresse de siège social · Londres EC1V
                </span>
                <Heading as="h1" variant="display-md">
                  Adresse de Siège Social à Londres.{" "}
                  <span className="text-gold">£59 par an, sans TVA.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Donnez à votre société britannique son adresse officielle au
                  124 City Road, London EC1V 2NX. Les courriers officiels de
                  Companies House, du HMRC et des tribunaux sont numérisés et
                  envoyés par e-mail sous un jour ouvré, où que vous viviez.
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
                    <span>Obtenir mon siège social</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_RO} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Écrire sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Public Register Preview Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Aperçu du registre public</span>
                  <CardTitle className="font-headline text-headline-sm">
                    VOTRE SOCIÉTÉ LTD
                  </CardTitle>
                  <CardDescription>
                    Private limited company · Active
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="rounded-md border border-border bg-secondary p-gutter-md">
                    <Text as="p" variant="label-sm" muted>
                      Adresse du siège social
                    </Text>
                    <Text as="p" variant="label-md" className="text-primary">
                      124 City Road, London, EC1V 2NX
                    </Text>
                    <Badge variant="forest" className="mt-2">
                      Votre adresse officielle à Londres
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-card p-3">
                    <div>
                      <Text as="p" variant="label-sm">
                        Dirigeants ayant besoin d’une adresse de service
                      </Text>
                      <Text as="p" variant="body-sm" muted>
                        +£35/an par dirigeant supplémentaire
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setDirectors((d) => Math.max(1, d - 1))}
                        aria-label="Réduire le nombre de dirigeants"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums">
                        {directors}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setDirectors((d) => d + 1)}
                        aria-label="Augmenter le nombre de dirigeants"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <label className="flex cursor-pointer items-start gap-2.5 font-body text-body-sm">
                    <Checkbox
                      checked={altAddress}
                      onCheckedChange={(v) => setAltAddress(Boolean(v))}
                    />
                    <span>
                      Je souhaite demander une autre adresse dans le centre de
                      Londres (confirmée avant paiement).
                    </span>
                  </label>
                  <Button asChild size="lg" className="w-full">
                    <a href="#pricing">
                      Comparer les formules annuelles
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
            <Metric value="£59/an" label="Sans TVA ajoutée" />
            <Metric value="EC1V 2NX" label="Adresse London Tech City" />
            <Metric value="1 jour" label="Courrier officiel numérisé" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — What we scan */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Ce que nous numérisons"
              title="Les lettres qui comptent le plus, dans votre boîte mail."
              description="Chaque lettre officielle est numérisée et envoyée par e-mail sous un jour ouvré afin que les dirigeants du monde entier respectent leurs échéances."
            />
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
                <img
                  src="/assets/address-registered-1280.webp"
                  srcSet="/assets/address-registered-640.webp 640w, /assets/address-registered-1280.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  alt="Courrier officiel scellé dans un bac de bureau en bois foncé représentant un siège social britannique"
                  width={1280}
                  height={730}
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <MailScanAnimation locale="fr" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  icon: Building2,
                  title: "Companies House",
                  items: [
                    "Code d’authentification de la société",
                    "Rappels de dépôt et avis",
                    "Lettres de radiation et de conformité",
                  ],
                },
                {
                  icon: Landmark,
                  title: "HMRC",
                  items: [
                    "Référence Corporation Tax (UTR)",
                    "Certificat d’immatriculation TVA",
                    "Avis fiscaux et lettres de pénalité",
                  ],
                },
                {
                  icon: ShieldCheck,
                  title: "Tribunaux & gouvernement",
                  items: [
                    "Documents et réclamations judiciaires",
                    "ICO et régulateurs britanniques",
                    "Courrier gouvernemental officiel",
                  ],
                },
              ].map((group) => (
                <Card key={group.title} variant="ivory">
                  <CardHeader className="gap-gutter-sm">
                    <BrandIcon icon={group.icon} framed size="sm" />
                    <CardTitle className="text-title-md">
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-body text-body-sm"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Simple annual pricing */}
        <Section id="pricing" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Tarification annuelle simple"
              title="Un tarif annuel unique. Sans TVA. Sans frais cachés."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {[
                {
                  title: "Siège Social",
                  price: "£59/an",
                  badge: null as string | null,
                  desc: "L’adresse légale dont toute société britannique a besoin.",
                  features: [
                    "124 City Road, London EC1V 2NX",
                    "Courrier Companies House, HMRC & tribunaux numérisé",
                    "Conforme aux règles 2024 d’« adresse appropriée »",
                    "Dépôt AD01 gratuit en cas de transfert chez nous",
                    "Originaux réexpédiés sur demande",
                  ],
                },
                {
                  title: "Siège Social + Dirigeant",
                  price: `£${comboPrice}/an`,
                  badge: "Recommandé",
                  desc: `Inclut ${directors} adresse${directors > 1 ? "s" : ""} de service de dirigeant.`,
                  features: [
                    "Tout ce qui est inclus dans Siège Social",
                    `Adresse de service du dirigeant (${directors} dirigeant${directors > 1 ? "s" : ""})`,
                    "Courrier du dirigeant numérisé et envoyé par e-mail",
                    "Protège les adresses personnelles du registre",
                  ],
                },
                {
                  title: "Pack Complet Londres",
                  price: `£${bundlePrice}/an`,
                  badge: "Économisez £25",
                  desc: "Toutes les adresses dont votre société a besoin, courrier commercial inclus.",
                  features: [
                    "Siège social",
                    `Adresse de service du dirigeant (${directors} dirigeant${directors > 1 ? "s" : ""})`,
                    "Adresse commerciale virtuelle (factures & site web)",
                    "Numérisation illimitée du courrier commercial",
                    "Petits colis reçus & réexpédiés",
                  ],
                },
              ].map((plan) => (
                <Card
                  key={plan.title}
                  variant={plan.badge === "Recommandé" ? "selected" : "elevated"}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                      {plan.badge && (
                        <Badge variant="forest" className="w-fit">
                          {plan.badge}
                        </Badge>
                      )}
                      <CardTitle>{plan.title}</CardTitle>
                      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        {plan.price}
                      </span>
                      <CardDescription>{plan.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2.5">
                        {plan.features.map((f) => (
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
                      variant={
                        plan.badge === "Recommandé" ? "default" : "outline"
                      }
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={buildWhatsAppUrl(
                          `Bonjour l’équipe Seven Oak Prestige, je souhaite la formule ${plan.title} (${plan.price}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Commencer
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — Compare three addresses */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Savoir quelle adresse choisir"
              title="Siège social, adresse de dirigeant ou adresse commerciale ?"
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Adresse</TableHead>
                    <TableHead>Objet</TableHead>
                    <TableHead>Courrier traité</TableHead>
                    <TableHead className="text-primary">Tarif</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Siège social
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Adresse légale officielle (requise par la loi)
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Companies House, HMRC & tribunaux
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £59/an
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Adresse de service du dirigeant
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Protège l’adresse personnelle du dirigeant
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Courrier officiel du dirigeant
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £35/an
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Adresse commerciale virtuelle
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Adresse commerciale pour site web & factures
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Courrier commercial illimité & petits colis
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £150/an
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Location + Terms */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={MapPin} framed size="sm" />
                  <CardTitle>124 City Road, London EC1V 2NX</CardTitle>
                </div>
                <CardDescription>
                  Fergusson House — à 1 minute de la station Old Street, là où
                  Shoreditch rencontre la City de Londres.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 font-body text-body-sm">
                <Text variant="body-sm" muted>
                  Convient aux sociétés immatriculées en Angleterre et au Pays
                  de Galles dont les dirigeants vivent partout dans le monde.
                  Adresse de gestion de courrier uniquement (pas de bureau
                  ouvert au public).
                </Text>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={Mail} framed size="sm" />
                  <CardTitle>Conditions claires. Sans surprise.</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 font-body text-body-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      Remboursement intégral si votre société ne réussit pas les
                      vérifications de conformité.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      Valable 12 mois à compter de l’activation, et non du
                      paiement.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      Aucun renouvellement automatique — renouvelez uniquement
                      quand vous êtes prêt.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 7. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Adresse de siège social : vos questions, nos réponses.
                </Heading>
                <Text variant="body-md" muted>
                  Réponses claires sur la numérisation du courrier, les règles
                  2024, les transferts AD01 et les renouvellements.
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
                <a href={WA_RO} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Posez votre question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 8. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              L’adresse londonienne de votre société, prête dès aujourd’hui.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £59 par an, sans TVA ajoutée. Courrier Companies House et HMRC
              numérisé et envoyé par e-mail sous un jour ouvré.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Obtenir mon siège social
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_RO} target="_blank" rel="noopener noreferrer">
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
