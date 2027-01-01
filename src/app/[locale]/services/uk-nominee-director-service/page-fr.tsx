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
  "https://www.sevenoakprestige.com/fr/services/uk-nominee-director-service";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_BASE = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, je souhaite une consultation concernant votre service de nominee director au Royaume-Uni."
);

const HERO_BENEFITS = [
  "Professionnels vérifiés résidant au Royaume-Uni",
  "Vérification d'identité Companies House",
  "Actionnaire prête-nom disponible",
  "Pour vendeurs Amazon, TikTok Shop & eBay",
  "Fondateurs de tous pays étudiés",
  "Vous gardez le contrôle, par écrit",
] as const;

const CONTROL_POINTS = [
  {
    title: "Votre autorité par écrit",
    description:
      "La convention confirme que vous gérez les opérations courantes — clients, fournisseurs, équipe et ventes.",
  },
  {
    title: "Règles d'approbation claires",
    description:
      "Les décisions clés que le dirigeant doit examiner d'abord (dépôts, contrats majeurs, modifications) sont listées dès le départ.",
  },
  {
    title: "Vos parts restent les vôtres",
    description:
      "Avec un actionnaire prête-nom, une déclaration de fiducie (declaration of trust) confirme que vous demeurez le bénéficiaire effectif.",
  },
  {
    title: "Transparence totale des deux côtés",
    description:
      "Le dirigeant reçoit ce dont il a besoin pour remplir ses fonctions, et vous voyez chaque dépôt officiel.",
  },
  {
    title: "Processus de sortie propre",
    description:
      "Lorsque vous n'avez plus besoin d'un prête-nom, il démissionne proprement et Companies House est mis à jour.",
  },
  {
    title: "Protection contre le risque de dirigeant de fait",
    description:
      "Un rôle réel et documenté évite les écueils juridiques d'un simple signataire de façade.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "Le rôle du prête-nom",
    typical: "« Prête-nom » uniquement, signe sur instruction",
    sevenOak: "Véritable dirigeant avec de réelles obligations",
  },
  {
    feature: "Votre propriété",
    typical: "Vendu comme un outil de confidentialité",
    sevenOak: "Correctement déclarée au registre PSC",
  },
  {
    feature: "Conseil d'abord",
    typical: "Formulaire de commande, sans questions",
    sevenOak: "Nous vous disons si vous n'en avez pas besoin",
  },
  {
    feature: "Vérification d'identité",
    typical: "Rarement mentionnée",
    sevenOak: "Effectuée pour chaque prête-nom",
  },
  {
    feature: "Banque",
    typical: "Garanties implicites",
    sevenOak: "Options évaluées d'abord ; aucune fausse promesse",
  },
  {
    feature: "Accompagnement complet",
    typical: "Prête-nom uniquement",
    sevenOak: "Création, adresses, banque & comptabilité",
  },
] as const;

const FAQS = [
  {
    q: "Qu'est-ce qu'un nominee director (dirigeant prête-nom) ?",
    a: "Une personne vérifiée résidant au Royaume-Uni, nommée dirigeante de votre société à votre demande. En droit britannique, c'est un dirigeant à part entière inscrit auprès de Companies House avec les mêmes devoirs légaux que tout autre administrateur.",
  },
  {
    q: "Un nominee director est-il légal au Royaume-Uni ?",
    a: "Oui — lorsqu'il répond à un motif commercial légitime et qu'il est mis en place en toute transparence. Le prête-nom effectue la vérification d'identité, les propriétaires réels restent inscrits au registre PSC et des contrôles AML sont menés des deux côtés.",
  },
  {
    q: "Un nominee director peut-il masquer ma propriété ?",
    a: "Non. Toute personne détenant plus de 25% des parts ou des droits de vote, ou exerçant un contrôle, doit être enregistrée comme PSC. Pour garder votre adresse personnelle hors du registre public, utilisez plutôt une adresse de service pour dirigeant à £35.",
  },
  {
    q: "La loi britannique exige-t-elle un dirigeant résidant au Royaume-Uni ?",
    a: "Non. Au moins un dirigeant doit être une personne physique, et il peut vivre n'importe où. Les fondateurs font généralement appel à un prête-nom lorsqu'une place de marché, une banque ou un partenaire demande une gestion basée au Royaume-Uni.",
  },
  {
    q: "Un prête-nom peut-il aider pour Amazon, TikTok Shop ou eBay ?",
    a: "Oui, lorsqu'une plateforme exige un dirigeant basé au Royaume-Uni. Le prête-nom est nommé en toute transparence, et vous passez toujours les propres contrôles de propriété de chaque plateforme.",
  },
  {
    q: "Combien cela coûte-t-il ?",
    a: "Des honoraires annuels fixes uniques confirmés par écrit après une courte consultation, avant tout paiement. Ils couvrent le dirigeant professionnel, la convention de prête-nom et les dépôts auprès de Companies House.",
  },
  {
    q: "Un prête-nom garantit-il l'ouverture d'un compte bancaire ?",
    a: "Aucun prestataire honnête ne peut garantir une acceptation bancaire. De nombreux prestataires de monnaie électronique acceptent les dirigeants non-résidents sans prête-nom — nous évaluons d'abord vos options bancaires.",
  },
  {
    q: "Dois-je toujours effectuer la vérification d'identité Companies House ?",
    a: "Oui, pour chaque dirigeant et PSC. Notre assistance à la vérification d'identité est de £74 par personne si nécessaire.",
  },
] as const;

export default function NomineeDirectorPageFr() {
  const [role, setRole] = React.useState("director");
  const [companyState, setCompanyState] = React.useState("formed");
  const [country, setCountry] = React.useState("");
  const [activity, setActivity] = React.useState("");

  const consultWaUrl = buildWhatsAppUrl(
    [
      "Bonjour l'équipe Seven Oak Prestige, je souhaite une consultation nominee director.",
      `Besoin : ${role}`,
      `Société UK : ${companyState === "formed" ? "Déjà créée" : "Pas encore créée"}`,
      country ? `Pays de résidence : ${country}` : "",
      activity ? `Activité commerciale : ${activity}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Service de nominee director au Royaume-Uni",
        serviceType:
          "Services de nominee director et d'actionnaire prête-nom résidant au Royaume-Uni",
        url: PAGE_URL,
        description:
          "Services de nominee director et d'actionnaire prête-nom vérifiés résidant au Royaume-Uni avec convention écrite, vérification d'identité et déclaration PSC transparente.",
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
              { label: "Service de nominee director au Royaume-Uni" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Nominee director & actionnaire · Sociétés UK
                </span>
                <Heading as="h1" variant="display-md">
                  Services de nominee director au Royaume-Uni.{" "}
                  <span className="text-gold">
                    Un dirigeant résidant au Royaume-Uni, fait dans les règles.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Lorsqu&apos;une marketplace, une banque ou un partenaire exige
                  un dirigeant résidant au Royaume-Uni, nous nommons un
                  professionnel britannique vérifié avec vérification
                  d&apos;identité, convention de prête-nom claire et déclaration
                  PSC honnête. Honoraires annuels fixes, confirmés avant
                  paiement.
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
                  <a href={consultWaUrl} target="_blank" rel="noopener noreferrer">
                    <span>Demander une consultation</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Posez vos questions sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Consultation Card inside Forest Hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Devis sur mesure</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Demander votre consultation
                  </CardTitle>
                  <CardDescription>
                    Aucun paiement maintenant. Nous répondons avec les options
                    et des honoraires annuels fixes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      De quoi avez-vous besoin ?
                    </Text>
                    <RadioGroup
                      value={role}
                      onValueChange={setRole}
                      className="flex flex-wrap gap-gutter-md"
                    >
                      {[
                        { value: "director", label: "Nominee director" },
                        { value: "shareholder", label: "Actionnaire prête-nom" },
                        { value: "both", label: "Les deux" },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className="flex cursor-pointer items-center gap-2 font-body text-body-sm"
                        >
                          <RadioGroupItem value={opt.value} />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      Votre société UK
                    </Text>
                    <RadioGroup
                      value={companyState}
                      onValueChange={setCompanyState}
                      className="flex flex-wrap gap-gutter-md"
                    >
                      <label className="flex cursor-pointer items-center gap-2 font-body text-body-sm">
                        <RadioGroupItem value="formed" />
                        <span>Déjà créée</span>
                      </label>
                      <label className="flex cursor-pointer items-center gap-2 font-body text-body-sm">
                        <RadioGroupItem value="new" />
                        <span>Pas encore créée</span>
                      </label>
                    </RadioGroup>
                  </div>

                  <FormField id="nom-country" label="Pays de résidence">
                    <Input
                      id="nom-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="ex. ÉAU, Inde, France, Chine"
                    />
                  </FormField>

                  <FormField
                    id="nom-activity"
                    label="Quelle est votre activité ? (optionnel)"
                  >
                    <Input
                      id="nom-activity"
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                      placeholder="ex. Vendeur Amazon UK, SaaS, conseil"
                    />
                  </FormField>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={consultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Envoyer sur WhatsApp
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Strictement confidentiel · Enregistré ICO ZC181349
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="Résident UK" label="Dirigeants professionnels vérifiés" />
            <Metric value="Vérifié" label="Contrôles d'identité Companies House faits" />
            <Metric value="Transparent" label="Propriétaires réels inscrits au registre PSC" />
            <Metric
              value="5.0 / 5"
              label="Vérifié sur Google"
              sublabel="Lire les avis clients indépendants"
            />
          </div>
        </Section>

        {/* 3. White — Honest advice first */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="En avez-vous vraiment besoin ?"
              title="Un conseil honnête avant de payer pour un prête-nom."
              description="La loi britannique n'exige pas de dirigeant résidant au Royaume-Uni. Un prête-nom n'a de sens que lorsqu'une marketplace, une banque ou un partenaire demande une gestion locale."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  badge: "Probablement oui",
                  title: "Une marketplace, banque ou partenaire le demande",
                  desc: "Pour des comptes Amazon, TikTok Shop ou eBay, ou lorsqu'une banque ou un client demande expressément une supervision basée au Royaume-Uni.",
                },
                {
                  badge: "Peut-être",
                  title: "Présence UK ou gouvernance",
                  desc: "Vous souhaitez un dirigeant basé au Royaume-Uni au conseil pour la crédibilité locale. Nous vérifions si le rôle est réel.",
                },
                {
                  badge: "Probablement non",
                  title: "Confidentialité ou banque standard",
                  desc: "Protégez votre adresse personnelle avec une adresse de service à £35 — de nombreux comptes en ligne acceptent les dirigeants à l'étranger.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
                  <CardHeader className="gap-gutter-xs">
                    <Badge variant="forest" className="w-fit">
                      {item.badge}
                    </Badge>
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

        {/* 4. Ivory — You stay in control */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Vous gardez le contrôle"
              title="Votre société, votre entreprise — convenu par écrit."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {CONTROL_POINTS.map((point, idx) => {
                const Icon = [
                  FileCheck2,
                  ShieldCheck,
                  Users,
                  Globe2,
                  Building2,
                  Landmark,
                ][idx];
                return (
                  <Card key={point.title} className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed />
                      <CardTitle className="text-title-md">
                        {point.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {point.description}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 5. White — Services */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Services"
              title="Services de nominee director et d'actionnaire prête-nom."
              description="Chaque société étant différente, nous confirmons des honoraires annuels fixes uniques par écrit après consultation."
            />
            <img
              src="/assets/director-hero-1280.webp"
              srcSet="/assets/director-hero-640.webp 640w, /assets/director-hero-1280.webp 1280w"
              sizes="100vw"
              alt="Dirigeant résidant au Royaume-Uni examinant des documents de gouvernance d'entreprise à Londres"
              className="aspect-[21/9] max-h-[300px] w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <Badge variant="forest" className="w-fit">
                      Le plus demandé
                    </Badge>
                    <CardTitle>Nominee director</CardTitle>
                    <CardDescription>
                      Honoraires annuels fixes · confirmés après consultation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Dirigeant professionnel vérifié résidant au Royaume-Uni",
                        "Vérification d'identité Companies House effectuée",
                        "Nomination déposée auprès de Companies House",
                        "Convention écrite de prête-nom précisant les rôles",
                        "Revue continue des dépôts de la société",
                        "Processus de sortie propre lorsqu'il n'est plus nécessaire",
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
                      href={consultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Demander une consultation
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <CardTitle>Nominee director + actionnaire</CardTitle>
                    <CardDescription>
                      Inclut la déclaration de fiducie · sur consultation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Tout ce qui est inclus dans Nominee director",
                        "Actionnaire prête-nom détenant les parts pour votre compte",
                        "Déclaration de fiducie confirmant la propriété bénéficiaire",
                        "Documents de cession d'actions préparés dès le départ",
                        "Registre PSC maintenu exact et conforme",
                        "Disponible pour sociétés britanniques nouvelles ou existantes",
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
                    <a
                      href={consultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Demander une consultation
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 6. Ivory — Comparison table */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comparez avant de choisir"
              title="Tous les services de prête-nom ne se valent pas."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ce qui compte</TableHead>
                    <TableHead>Prestataire classique</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.typical}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        {row.sevenOak}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 7. White — Alternatives */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Souvent une meilleure option"
              title="Alternatives que nous pouvons vous recommander à la place."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "Adresse de service dirigeant",
                  desc: "Garde votre adresse personnelle hors du registre public.",
                  price: "£35/an",
                  href: "/fr/services/director-service-address",
                },
                {
                  title: "Accompagnement bancaire professionnel",
                  desc: "Évaluation d'éligibilité pour les dirigeants vivant hors du Royaume-Uni.",
                  price: "£300",
                  href: "/fr/resources/uk-business-banking-readiness-assessment",
                },
                {
                  title: "Adresse commerciale virtuelle",
                  desc: "Une adresse londonienne pour votre site web, vos factures et vos clients.",
                  price: "£150/an",
                  href: "/fr/services/virtual-business-address",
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
        <ReviewsSection surface="ivory" divider />

        {/* 8. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Nominee directors : réponses à vos questions.
                </Heading>
                <Text variant="body-md" muted>
                  Réponses claires sur la légalité, la déclaration PSC, le
                  contrôle et la banque.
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

        {/* 9. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Commencer</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Le bon dirigeant, pour les bonnes raisons.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Expliquez-nous votre besoin. Nous confirmons si un prête-nom est
              utile et vos honoraires annuels fixes avant toute signature.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={consultWaUrl} target="_blank" rel="noopener noreferrer">
                  Demander une consultation
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Posez vos questions sur WhatsApp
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
