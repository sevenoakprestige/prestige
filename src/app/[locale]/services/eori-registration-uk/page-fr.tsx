"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Globe2,
  MessageCircle,
  Package,
  ShieldCheck,
  Star,
  Truck,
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

const PAGE_URL = "https://www.sevenoakprestige.com/fr/services/eori-registration-uk";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_EORI = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, je souhaite un enregistrement EORI (£60 tout compris) pour ma société britannique.\nNom de la société : \nNuméro de société : "
);

const ROUTES = [
  { id: "gb-eu", label: "Grande-Bretagne ↔ UE", needs: "GB" },
  { id: "gb-row", label: "Grande-Bretagne ↔ reste du monde", needs: "GB" },
  { id: "gb-ni", label: "Grande-Bretagne ↔ Irlande du Nord", needs: "GB+XI" },
  { id: "ni-row", label: "Irlande du Nord ↔ hors UE", needs: "GB+XI" },
  { id: "ni-eu", label: "Uniquement Irlande du Nord ↔ UE", needs: "NONE" },
] as const;

const HERO_BENEFITS = [
  "Demande d’EORI GB déposée auprès de HMRC",
  "EORI XI inclus si nécessaire",
  "Inscription au CDS configurée",
  "Dirigeants non-résidents bienvenus",
  "Généralement délivré le jour même",
  "£60 tout compris, sans TVA ajoutée",
] as const;

const COMPARISON_ROWS = [
  { feature: "Tarif", sevenOak: "£60, sans TVA ajoutée", others: "Variable, TVA souvent ajoutée" },
  { feature: "GB et XI vérifiés", sevenOak: "Inclus", others: "À votre charge" },
  { feature: "Inscription CDS configurée", sevenOak: "Inclus", others: "Parfois" },
  { feature: "Documents listés à l’avance", sevenOak: "Oui", others: "Rarement" },
  { feature: "Dirigeants vivant à l’étranger", sevenOak: "Règle expliquée clairement", others: "Peu de détails" },
  { feature: "TVA & codes douaniers", sevenOak: "Même équipe", others: "Rarement proposé" },
] as const;

const FAQS = [
  {
    q: "Qu’est-ce qu’un numéro EORI ?",
    a: "Un numéro EORI (Economic Operators Registration and Identification) identifie votre entreprise auprès des douanes. Les transitaires, transporteurs et agents en douane l’exigent avant de faire circuler des marchandises au-delà des frontières.",
  },
  {
    q: "Quelle est la différence entre un numéro EORI GB et XI ?",
    a: "Un EORI GB couvre la Grande-Bretagne (Angleterre, Écosse et Pays de Galles). Un EORI XI couvre les marchandises à destination ou en provenance d’Irlande du Nord et utilise les mêmes chiffres avec le préfixe XI. Vous devez d’abord détenir un numéro GB.",
  },
  {
    q: "À quoi ressemble un numéro EORI ?",
    a: "GB suivi de 12 chiffres (ex. GB123456789000). Si vous êtes enregistré à la TVA, les 9 premiers chiffres correspondent à votre numéro de TVA.",
  },
  {
    q: "Dois-je d’abord être enregistré à la TVA ?",
    a: "Non. Vous pouvez demander un numéro EORI sans être enregistré à la TVA.",
  },
  {
    q: "Je vis hors du Royaume-Uni — ma société UK peut-elle obtenir un EORI GB ?",
    a: "Généralement oui. HMRC exige normalement une adresse au Royaume-Uni, et un siège social à Londres convient pour une société britannique (UK Ltd).",
  },
  {
    q: "Combien de temps prend HMRC ?",
    a: "Un EORI GB est généralement délivré immédiatement, ou sous 5 jours ouvrés en cas de vérification. Un EORI XI suit sous environ 5 jours.",
  },
  {
    q: "Combien cela coûte-t-il ?",
    a: "£60 tout compris, incluant un numéro XI si nécessaire ainsi que votre inscription au Customs Declaration Service (CDS). Sans TVA ajoutée.",
  },
  {
    q: "Qu’est-ce que le Customs Declaration Service (CDS) ?",
    a: "La plateforme de HMRC pour les déclarations d’importation et d’exportation. L’inscription relie votre EORI afin que votre agent en douane puisse déclarer vos marchandises et que vous puissiez consulter vos relevés de droits et de TVA à l’importation.",
  },
] as const;

export default function EORIRegistrationServicePageFr() {
  const [selectedRoutes, setSelectedRoutes] = React.useState<string[]>(["gb-row"]);
  const [vatNumber, setVatNumber] = React.useState("");

  const toggleRoute = (id: string) => {
    setSelectedRoutes((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const needsXi = selectedRoutes.some((r) => r === "gb-ni" || r === "ni-row");
  const needsGb = selectedRoutes.some((r) => r !== "ni-eu");
  const cleanVat = vatNumber.replace(/\D/g, "").slice(0, 9);
  const previewNumber =
    cleanVat.length === 9
      ? `${needsXi ? "GB / XI" : "GB"} ${cleanVat}000`
      : needsXi
      ? "GB + XI 12 chiffres"
      : "GB 12 chiffres";

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Demande de numéro EORI UK",
        serviceType: "Enregistrement EORI GB et XI avec inscription au CDS",
        url: PAGE_URL,
        description:
          "Obtenez un numéro EORI GB pour votre société britannique, plus XI pour l’Irlande du Nord et l’accès au Customs Declaration Service. £60 tout compris, sans TVA ajoutée.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
        },
        offers: {
          "@type": "Offer",
          price: "60",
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
              { label: "Services", href: "/fr#services" },
              { label: "Enregistrement EORI UK" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Enregistrement EORI · GB + XI + CDS · Sans TVA ajoutée
                </span>
                <Heading as="h1" variant="display-md">
                  Obtenez votre numéro EORI UK.{" "}
                  <span className="text-gold">
                    Prêt pour la douane, pas seulement enregistré.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Nous demandons votre EORI GB, ajoutons un EORI XI pour
                  l’Irlande du Nord si nécessaire, et vous inscrivons au Customs
                  Declaration Service de HMRC afin que votre transitaire puisse
                  dédouaner vos marchandises.{" "}
                  <strong className="font-label text-foreground">
                    £60 tout compris, sans TVA ajoutée.
                  </strong>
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
                  <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                    <span>Obtenir mon numéro EORI · £60</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Nous écrire sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Route Selector Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Vérification rapide</span>
                  <CardTitle className="font-headline text-headline-sm">
                    De quel numéro EORI avez-vous besoin ?
                  </CardTitle>
                  <CardDescription>
                    Sélectionnez chaque itinéraire emprunté par vos marchandises.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    {ROUTES.map((route) => (
                      <label
                        key={route.id}
                        className="flex cursor-pointer items-center gap-gutter-sm rounded-md border border-border bg-secondary px-3 py-2.5 font-body text-body-sm"
                      >
                        <Checkbox
                          checked={selectedRoutes.includes(route.id)}
                          onCheckedChange={() => toggleRoute(route.id)}
                        />
                        <span>{route.label}</span>
                      </label>
                    ))}
                  </div>
                  <Input
                    value={vatNumber}
                    onChange={(e) => setVatNumber(e.target.value)}
                    placeholder="Optionnel : numéro TVA UK (9 chiffres)"
                  />
                  <div className="rounded-md border border-border bg-secondary p-3">
                    <Text as="p" variant="label-sm" muted>
                      {!needsGb && selectedRoutes.length > 0
                        ? "Vous n’avez peut-être pas besoin d’un EORI GB"
                        : "Format de votre EORI"}
                    </Text>
                    <p className="font-mono text-title-md font-semibold tabular-nums text-primary">
                      {selectedRoutes.length === 0
                        ? "Choisissez un itinéraire ci-dessus"
                        : previewNumber}
                    </p>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                      Faire la demande pour £60 tout compris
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
            <Metric value="£60" label="Tout compris, sans TVA ajoutée" />
            <Metric value="GB + XI" label="Les deux numéros, un seul prix" />
            <Metric value="CDS" label="Inscription incluse" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — GB or XI */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="GB ou XI"
              title="Quel numéro EORI convient à votre société."
            />
            <CrossBorderFlowAnimation locale="fr" variant="eori" />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  icon: Truck,
                  code: "GB",
                  title: "Grande-Bretagne",
                  desc: "Transport de marchandises entre l’Angleterre, l’Écosse ou le Pays de Galles et tout autre pays, y compris l’UE ou l’Irlande du Nord.",
                },
                {
                  icon: Globe2,
                  code: "XI",
                  title: "Irlande du Nord",
                  desc: "Transport de marchandises entre l’Irlande du Nord et des pays hors UE. Mêmes chiffres, préfixe XI — numéro GB requis d’abord.",
                },
                {
                  icon: Package,
                  code: "Aucun",
                  title: "Services uniquement",
                  desc: "Si vous vendez uniquement des services tels que le conseil ou des logiciels, vous n’avez pas besoin de numéro EORI.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
                  <CardHeader className="gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <BrandIcon icon={item.icon} framed size="sm" />
                      <Badge variant="ghost" className="font-mono tabular-nums">{item.code}</Badge>
                    </div>
                    <CardTitle className="text-title-md">{item.title}</CardTitle>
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

        {/* 4. Ivory — Pricing & What we need */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card variant="selected">
              <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                <span className="eyebrow">Tarification transparente</span>
                <CardTitle>Enregistrement EORI — £60 tout compris</CardTitle>
                <CardDescription>
                  Aucun compte à créer et aucune TVA ajoutée.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-gutter-md">
                <ul className="flex flex-col gap-2.5">
                  {[
                    "Numéro EORI GB demandé auprès de HMRC",
                    "EORI XI pour l’Irlande du Nord si nécessaire",
                    "Inscription au Customs Declaration Service (CDS)",
                    "Configuration de Government Gateway si nécessaire",
                    "EORI vérifié sur le registre officiel",
                    "Fondateurs hors du Royaume-Uni bienvenus",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-body text-body-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <Button asChild size="lg" className="w-full">
                  <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                    Payer £60 en toute sécurité
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                <span className="eyebrow">Ce dont nous avons besoin</span>
                <CardTitle>Cinq informations. Dix minutes.</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-3">
                  {[
                    "Numéro de société figurant sur votre certificat d’immatriculation",
                    "Numéro UTR (Unique Taxpayer Reference) à 10 chiffres de HMRC",
                    "Date de début d’activité et code SIC (nous pouvons les vérifier)",
                    "Numéro de TVA et date d’effet, si déjà enregistré à la TVA",
                    "Coordonnées pour HMRC et votre transitaire",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-sm"
                    >
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. White — Comparison */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comparez avant de choisir"
              title="Un numéro EORI est le début. Être prêt pour la douane est l’objectif."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Caractéristique</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                    <TableHead>De nombreux prestataires en ligne</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        {row.sevenOak}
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

        {/* 6. Ivory — Related Services */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Prêt à commercialiser des marchandises"
              title="Tout le reste dont vos marchandises ont besoin pour passer la douane."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "Enregistrement à la TVA",
                  desc: "Obligatoire au-dessus de £90 000, ou dès votre première vente UK si la société est gérée depuis l’étranger.",
                  price: "£144 tout compris",
                  href: "/fr/services/vat-registration-uk",
                },
                {
                  title: "Classification des codes douaniers",
                  desc: "Rapport tarifaire britannique écrit pour payer les bons droits dès le premier jour.",
                  price: "dès £79",
                  href: "/fr/services/commodity-code-classification",
                },
                {
                  title: "TVA & EORI pour sociétés étrangères",
                  desc: "Enregistrez votre société étrangère existante sans avoir à créer de société au Royaume-Uni.",
                  price: "Forfait £599",
                  href: "/fr/services/uk-vat-eori-registration-overseas-companies",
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
                    <Badge variant="ghost" className="font-mono tabular-nums">{item.price}</Badge>
                    <Button asChild variant="outline" size="sm">
                      <Link href={item.href}>
                        Découvrir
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
        <ReviewsSection surface="white" divider />

        {/* 7. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Numéros EORI : réponses à vos questions.
                </Heading>
                <Text variant="body-md" muted>
                  Des réponses claires sur GB, XI, le CDS et l’éligibilité des
                  non-résidents.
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
                <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Poser votre question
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
              Soyez prêt avant que vos marchandises n’arrivent à la frontière.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Numéros EORI GB et XI avec accès au CDS. £60 tout compris, sans
              TVA ajoutée.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                  Obtenir mon numéro EORI
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Nous écrire sur WhatsApp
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
