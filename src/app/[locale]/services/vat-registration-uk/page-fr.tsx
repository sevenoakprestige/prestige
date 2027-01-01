"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileCheck2,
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
import { FilingStampAnimation } from "@/components/ds/TrustAnimations";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PAGE_URL = "https://www.sevenoakprestige.com/fr/services/vat-registration-uk";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_VAT = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, je souhaite enregistrer ma société britannique à la TVA (£144 forfait fixe)."
);

const HERO_BENEFITS = [
  "Date d’enregistrement et seuil vérifiés",
  "Régime de TVA adapté recommandé",
  "Dossier préparé et soumis",
  "Questions de suivi HMRC incluses",
  "Dirigeants à l’étranger bienvenus (sans NI)",
  "Économisez £44 avec notre comptabilité (£100)",
] as const;

const SIX_MISTAKES = [
  {
    title: "Mauvaise date d’enregistrement",
    desc: "Un enregistrement tardif entraîne la TVA due sur les ventes passées ainsi que des pénalités. Nous calculons d’abord votre date exacte.",
  },
  {
    title: "Absence de numéro National Insurance",
    desc: "Les dirigeants non-résidents ont rarement de numéro NI. Nous préparons les pièces d’identité alternatives attendues par HMRC.",
  },
  {
    title: "Activité commerciale vague",
    desc: "Des descriptions qui ne correspondent pas à vos factures entraînent des retards chez HMRC. Nous les formulons clairement selon les termes de HMRC.",
  },
  {
    title: "UTR ou coordonnées bancaires manquants",
    desc: "Nous confirmons dès le départ ce dont HMRC a besoin afin que votre demande ne soit pas bloquée en cours de traitement.",
  },
  {
    title: "Informations incohérentes",
    desc: "Des noms, adresses ou dates différents de Companies House ralentissent l’examen. Nous alignons chaque dossier.",
  },
  {
    title: "Mauvais régime de TVA",
    desc: "Nous comparons les régimes Standard, Flat Rate, Cash et Annual Accounting pour éviter de trop payer chaque trimestre.",
  },
] as const;

const FAQS = [
  {
    q: "Combien coûte l’enregistrement à la TVA ?",
    a: "£144 forfait fixe sans TVA ajoutée — ou £100 lorsque nous gérons également la comptabilité annuelle de votre société (soit £44 d’économie).",
  },
  {
    q: "Quand ma société britannique doit-elle s’enregistrer à la TVA ?",
    a: "Lorsque le chiffre d’affaires taxable dépasse £90 000 sur toute période glissante de 12 mois (enregistrement dans les 30 jours suivant la fin du mois), ou lorsque vous prévoyez de dépasser £90 000 au cours des 30 prochains jours seulement.",
  },
  {
    q: "Ma société est gérée depuis l’étranger — le seuil de £90 000 s’applique-t-il ?",
    a: "Pas nécessairement. Une société britannique entièrement gérée depuis l’étranger avec uniquement un siège social au Royaume-Uni peut être considérée comme non établie (NETP), c’est-à-dire sans seuil et avec enregistrement dès la première opération taxable au Royaume-Uni.",
  },
  {
    q: "Un dirigeant sans numéro National Insurance peut-il s’enregistrer ?",
    a: "Oui. HMRC accepte à la place un passeport et un justificatif de domicile — nous préparons ces documents avec vous.",
  },
  {
    q: "Combien de temps prend HMRC ?",
    a: "HMRC ne garantit aucun délai ; de nombreuses demandes aboutissent en quelques semaines, et HMRC demande d’attendre 40 jours ouvrés avant de relancer.",
  },
  {
    q: "Puis-je m’enregistrer volontairement en dessous de £90 000 ?",
    a: "Oui — utile pour récupérer la TVA sur vos coûts ou travailler avec des clients professionnels assujettis à la TVA. Nous vérifions d’abord si cela vous est avantageux.",
  },
  {
    q: "Ma société est enregistrée hors du Royaume-Uni. Est-ce le bon service ?",
    a: "Non — utilisez plutôt notre service dédié Enregistrement TVA & EORI UK pour sociétés étrangères.",
  },
] as const;

export default function VATRegistrationServicePageFr() {
  const [vatMode, setVatMode] = React.useState<"add" | "remove">("add");
  const [amount, setAmount] = React.useState("1000");
  const [rate, setRate] = React.useState<20 | 5 | 0>(20);

  const parsed = Math.max(0, Number(amount) || 0);
  const net = vatMode === "add" ? parsed : parsed / (1 + rate / 100);
  const vatAmt = vatMode === "add" ? parsed * (rate / 100) : parsed - net;
  const gross = vatMode === "add" ? parsed + vatAmt : parsed;

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Service d’enregistrement à la TVA UK",
        serviceType: "Enregistrement TVA HMRC pour sociétés britanniques (UK Ltd)",
        url: PAGE_URL,
        description:
          "Enregistrement à la TVA pour les sociétés britanniques (UK Ltd), y compris pour les dirigeants vivant à l’étranger. Vérification de la date d’enregistrement, recommandation de régime et demande HMRC gérée pour £144 forfait fixe.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
        },
        offers: {
          "@type": "Offer",
          price: "144",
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
              { label: "Enregistrement TVA UK" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Enregistrement à la TVA pour sociétés britanniques
                </span>
                <Heading as="h1" variant="display-md">
                  Enregistrez votre société UK à la TVA.{" "}
                  <span className="text-gold">£144, forfait fixe.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Vous avez dépassé £90 000, vous en approchez ou vous optez
                  pour un enregistrement volontaire ? Nous vérifions votre date
                  d’enregistrement, recommandons le bon régime de TVA, déposons
                  votre demande et répondons aux questions de HMRC jusqu’à la
                  réception de votre numéro.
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
                  <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                    <span>S’enregistrer à la TVA · £144</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Nous écrire sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Pricing Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Forfait unique fixe</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Enregistrement à la TVA
                  </CardTitle>
                  <CardDescription>
                    Pour toute société britannique à responsabilité limitée (UK Ltd)
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Vérification de la date & du seuil",
                      "Recommandation de régime TVA",
                      "Dossier préparé et soumis",
                      "Dossier d’identité pour dirigeants à l’étranger",
                      "Questions de suivi HMRC gérées",
                    ].map((item) => (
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
                      Total (sans TVA ajoutée)
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £144
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                      Enregistrer ma société à la TVA
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Économisez £44 : seulement £100 avec notre{" "}
                    <Link
                      href="/fr/services/uk-accounting-non-residents"
                      className="text-primary underline underline-offset-4"
                    >
                      service de comptabilité.
                    </Link>
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£144 fixe" label="Sans TVA (£100 avec comptabilité)" />
            <Metric value="£90 000" label="Seuil UK vérifié pour vous" />
            <Metric value="Sans NI" label="Dirigeants à l’étranger bienvenus" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Four situations */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Quand s’enregistrer"
              title="Quatre situations, quatre règles différentes."
              description="Le lieu d’immatriculation de votre société et le lieu où elle est réellement dirigée sont deux questions distinctes selon les règles de HMRC."
            />
            <FilingStampAnimation locale="fr" variant="vat" />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Plus de £90 000 (12 derniers mois)",
                  desc: "Enregistrez-vous dans les 30 jours suivant la fin du mois où vos ventes taxables sur 12 mois glissants ont dépassé £90 000.",
                },
                {
                  title: "Plus de £90 000 (30 prochains jours)",
                  desc: "Si vous prévoyez de dépasser £90 000 au cours des 30 prochains jours seulement, enregistrez-vous avant la fin de ce délai.",
                },
                {
                  title: "Gérée depuis l’étranger",
                  desc: "HMRC peut considérer votre UK Ltd comme non établie — soit sans seuil et avec enregistrement dès la première vente au Royaume-Uni.",
                },
                {
                  title: "Enregistrement volontaire",
                  desc: "En dessous de £90 000, enregistrez-vous volontairement pour récupérer la TVA sur vos dépenses et rassurer vos clients B2B.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory" className="h-full">
                  <CardHeader>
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

        {/* 4. Ivory — VAT Schemes Table */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Régimes de TVA"
              title="Le bon régime peut vous faire économiser chaque trimestre."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Régime de TVA</TableHead>
                    <TableHead>Éligibilité</TableHead>
                    <TableHead>Ce que cela change</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    [
                      "Standard accounting",
                      "Sans limite",
                      "TVA facturée sur les factures émises ; déclarations généralement trimestrielles.",
                    ],
                    [
                      "Flat Rate Scheme",
                      "Jusqu’à £150 000",
                      "Pourcentage fixe du chiffre d’affaires ; les sociétés à faibles coûts paient 16,5 %.",
                    ],
                    [
                      "Cash Accounting",
                      "Jusqu’à £1.35m",
                      "Payez la TVA lorsque vos clients vous règlent ; récupérez-la lorsque vous payez vos fournisseurs.",
                    ],
                    [
                      "Annual Accounting",
                      "Jusqu’à £1.35m",
                      "Une seule déclaration de TVA par an avec acomptes provisionnels.",
                    ],
                  ].map(([name, limit, desc]) => (
                    <TableRow key={name}>
                      <TableCell className="font-label text-label-md text-primary">
                        {name}
                      </TableCell>
                      <TableCell className="font-mono text-mono-sm">
                        {limit}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {desc}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 5. White — Quick VAT Calculator */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Outil rapide"
              title="Calculateur de TVA britannique."
              description="Visualisez comment l’ajout ou le retrait de la TVA affecte vos tarifs."
            />
            <Card variant="ivory">
              <CardContent className="flex flex-col gap-gutter-md pt-gutter-lg">
                <div className="flex flex-wrap gap-gutter-sm">
                  <Button
                    type="button"
                    variant={vatMode === "add" ? "default" : "outline"}
                    onClick={() => setVatMode("add")}
                  >
                    Ajouter la TVA
                  </Button>
                  <Button
                    type="button"
                    variant={vatMode === "remove" ? "default" : "outline"}
                    onClick={() => setVatMode("remove")}
                  >
                    Retirer la TVA
                  </Button>
                  {([20, 5, 0] as const).map((r) => (
                    <Button
                      key={r}
                      type="button"
                      variant={rate === r ? "default" : "outline"}
                      onClick={() => setRate(r)}
                    >
                      {r}%
                    </Button>
                  ))}
                </div>
                <div className="grid grid-cols-1 items-end gap-gutter-md md:grid-cols-4">
                  <FormField
                    id="vat-amount"
                    label={
                      vatMode === "add"
                        ? "Montant hors TVA (£)"
                        : "Montant TVA incluse (£)"
                    }
                  >
                    <Input
                      id="vat-amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </FormField>
                  <div className="rounded-md border border-border bg-card p-3">
                    <Metric value={`£${net.toFixed(2)}`} label="Montant HT" />
                  </div>
                  <div className="rounded-md border border-border bg-card p-3">
                    <Metric
                      value={`£${vatAmt.toFixed(2)}`}
                      label={`TVA (${rate}%)`}
                    />
                  </div>
                  <div className="rounded-md border-2 border-primary bg-card p-3">
                    <Metric
                      value={`£${gross.toFixed(2)}`}
                      label="Total TTC"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Six mistakes we fix */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Pourquoi les demandes sont retardées"
              title="Six erreurs que nous corrigeons avant l’envoi à HMRC."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {SIX_MISTAKES.map((item) => (
                <Card key={item.title} className="h-full">
                  <CardHeader>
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

        {/* 7. White — Scope */}
        <Section surface="white" divider>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            <Card>
              <CardHeader className="border-b border-border pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={ShieldCheck} framed size="sm" />
                  <CardTitle>Inclus</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2.5">
                  {[
                    "Vérification du seuil et date exacte d’enregistrement",
                    "Recommandation du régime de TVA",
                    "Demande préparée et déposée auprès de HMRC",
                    "Dossier d’identité pour les dirigeants à l’étranger",
                    "Questions de suivi HMRC gérées",
                    "Certificat et guide des prochaines étapes pour la première déclaration",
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
                    "Déclarations de TVA trimestrielles (disponibles séparément)",
                    "TVA rétroactive, pénalités ou litiges HMRC",
                    "Sociétés étrangères sans UK Ltd (voir le service dédié)",
                    "Approbation ou délai de traitement garanti par HMRC",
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
                <Separator className="my-4" />
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href="/fr/services/eori-registration-uk">
                      Besoin d’un EORI GB ? (£60)
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/fr/services/uk-vat-eori-registration-overseas-companies">
                      Société étrangère ?
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 8. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Enregistrement à la TVA : vos questions.
                </Heading>
                <Text variant="body-md" muted>
                  Des réponses claires sur les seuils, les règles pour
                  non-résidents, les numéros NI et les régimes de TVA.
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
                <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Poser votre question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 9. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Obtenez votre numéro de TVA sans approximation.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £144 forfait fixe. Nous vérifions votre date et votre régime avant
              tout envoi à HMRC.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                  S’enregistrer à la TVA · £144
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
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
