"use client";

import * as React from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Globe2,
  Handshake,
  MessageCircle,
  ShieldCheck,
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const WA_NUMBER = "447447488755";
const wa = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const B2B_WA = wa(
  "Bonjour Seven Oak Prestige, je souhaite discuter d'un accord B2B / de partenariat."
);

const WHO = [
  [
    "Fournisseurs de services aux entreprises",
    "Ajoutez des entités britanniques à votre offre sans créer d'opérations au Royaume-Uni.",
  ],
  [
    "Comptables et conseillers fiscaux",
    "Création et conformité continue pour les clients qui se développent au Royaume-Uni.",
  ],
  [
    "Consultants en immigration et relocalisation",
    "Un partenaire britannique fiable pour les clients qui s'installent ou investissent.",
  ],
  [
    "Avocats et conseillers professionnels",
    "Une prestation structurée pour les clients ayant besoin d'une société britannique en complément de vos conseils.",
  ],
  [
    "Consultants d'affaires et agences",
    "Y compris les agences e-commerce et de constitution internationale.",
  ],
  [
    "Consultants indépendants et apporteurs d'affaires",
    "Indépendants et particuliers qui orientent régulièrement des entrepreneurs.",
  ],
] as const;

const MODELS = [
  {
    n: "01",
    name: "Partenaire apporteur d'affaires",
    body: "Vous présentez le client et Seven Oak fournit directement le service convenu.",
    fit: "Idéal pour les introductions occasionnelles et les consultants indépendants.",
  },
  {
    n: "02",
    name: "Partenaire B2B / Revendeur",
    body: "Vous conservez la relation commerciale principale et achetez les services Seven Oak aux tarifs partenaires convenus.",
    fit: "Idéal pour les cabinets qui facturent leurs propres clients.",
  },
  {
    n: "03",
    name: "Marque blanche / Partenaire stratégique",
    body: "Seven Oak intervient sous votre marque ou dans le cadre d'une structure de gestion client convenue pour une coopération continue.",
    fit: "Idéal pour les volumes récurrents et la coopération à long terme.",
  },
] as const;

const SERVICES: [string, string[]][] = [
  [
    "Création",
    [
      "Création de société au Royaume-Uni",
      "Création de société pour non-résidents",
      "Création de filiale au Royaume-Uni",
    ],
  ],
  [
    "Adresses",
    [
      "Adresse de siège social",
      "Adresse de service du dirigeant",
      "Adresse commerciale virtuelle",
    ],
  ],
  [
    "Banque et immatriculations",
    [
      "Assistance bancaire professionnelle",
      "Préparation pour prestataires de paiement",
      "Immatriculation TVA et EORI",
      "Classification des codes marchandises",
    ],
  ],
  [
    "Conformité Companies House",
    [
      "Déclarations de confirmation (Confirmation Statements)",
      "Changements de nom de société",
      "Dissolution de société",
      "Changements de dirigeants et d'actionnaires",
    ],
  ],
  [
    "Comptabilité et fiscalité",
    [
      "Comptes annuels",
      "CT600 / Impôt sur les sociétés",
      "Tenue de livres et déclarations de TVA",
      "Paie et Self Assessment",
    ],
  ],
];

const WHY = [
  [
    "Votre relation client est respectée",
    "La structure d'intervention est convenue avant le début des travaux.",
  ],
  [
    "Aucun volume minimum",
    "Commencez avec un seul client et évoluez progressivement.",
  ],
  [
    "Expérience des fondateurs internationaux",
    "Conçu pour accompagner les fondateurs et entreprises basés à l'étranger au Royaume-Uni.",
  ],
  [
    "Modèles commerciaux flexibles",
    "Accords d'apport d'affaires, de revente et en marque blanche.",
  ],
  [
    "Un seul partenaire britannique, plusieurs services",
    "De la création jusqu'à la comptabilité et la conformité continues.",
  ],
  [
    "Accompagnement partenaire humain",
    "Les dossiers complexes peuvent être examinés par des conseillers expérimentés.",
  ],
] as const;

const STEPS = [
  [
    "01",
    "Parlez-nous de votre activité",
    "Indiquez avec qui vous travaillez et les services dont vos clients ont besoin.",
  ],
  [
    "02",
    "Convenez du modèle de partenariat",
    "Apport d'affaires, revente ou marque blanche — confirmé par écrit.",
  ],
  [
    "03",
    "Envoyez votre premier client",
    "Un seul dossier suffit pour commencer.",
  ],
  [
    "04",
    "Seven Oak exécute la mission",
    "Intégration, dépôts et suivi gérés selon la structure convenue.",
  ],
  [
    "05",
    "Développez la relation",
    "Ajustez l'accord à mesure que votre volume augmente.",
  ],
] as const;

const EXPERTISE = [
  "Intégration à distance pour les dirigeants et actionnaires hors du Royaume-Uni",
  "Accompagnement clair sur la vérification d'identité Companies House",
  "Options d'adresse conformes aux exigences britanniques pour les non-résidents",
  "Préparation bancaire et prestataires de paiement, avec des conseils honnêtes sur l'éligibilité",
  "Assistance claire en anglais et en français, sur plusieurs fuseaux horaires",
] as const;

const FAQS = [
  {
    q: "Dois-je disposer d'une société enregistrée pour devenir partenaire ?",
    a: "Non. Les consultants indépendants, freelances et apporteurs d'affaires sont les bienvenus.",
  },
  {
    q: "Y a-t-il un nombre minimum de clients ?",
    a: "Aucun volume minimum de clients n'est requis pour commencer. Vous pouvez démarrer avec un seul client.",
  },
  {
    q: "Comment la tarification partenaire est-elle fixée ?",
    a: "La tarification partenaire est adaptée aux services demandés, au volume prévu et au niveau d'accompagnement.",
  },
  {
    q: "Qui détient la relation client ?",
    a: "Cela est convenu avant le début de la mission. En revente et en marque blanche, vous conservez la relation commerciale principale ; en apport d'affaires, Seven Oak accompagne directement le client.",
  },
  {
    q: "Seven Oak peut-il travailler sous ma marque ?",
    a: "Oui — les accords en marque blanche et stratégiques sont structurés au cas par cas.",
  },
  {
    q: "Les clients présentés doivent-ils quand même passer des vérifications ?",
    a: "Oui. Chaque client final passe les contrôles KYC, LBC/FT (AML) et sanctions applicables.",
  },
  {
    q: "Pouvez-vous garantir un compte bancaire à mes clients ?",
    a: "Non. Nous évaluons le profil du client et préparons les dossiers, mais l'approbation revient toujours au prestataire.",
  },
  {
    q: "Travaillez-vous avec des partenaires basés hors du Royaume-Uni ?",
    a: "Oui. Le programme est conçu pour les partenaires au Royaume-Uni comme à l'international.",
  },
] as const;

const VOLUMES = [
  "Recommandations occasionnelles",
  "1–5 clients/mois",
  "6–20 clients/mois",
  "20+ clients/mois",
  "Pas encore sûr",
] as const;

const MODEL_OPTS = [
  "Apport d'affaires",
  "Revendeur B2B",
  "Marque blanche",
  "Pas sûr",
] as const;

const TYPES = [
  "Fournisseur de services aux entreprises",
  "Comptable / conseiller fiscal",
  "Consultant en immigration / relocalisation",
  "Avocat / conseiller professionnel",
  "Consultant d'affaires / agence",
  "Consultant indépendant / apporteur d'affaires",
  "Autre",
] as const;

const SERVICE_OPTS = [
  "Création de société",
  "Adresses",
  "Préparation bancaire",
  "TVA / EORI",
  "Conformité Companies House",
  "Comptabilité et fiscalité",
] as const;

export default function PartnersFr() {
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState("");
  const [model, setModel] = React.useState("");
  const [volume, setVolume] = React.useState("");
  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "sent" | "error"
  >("idle");

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject: `Demande de partenariat — ${company || name}`,
          message: [
            `Société : ${company || "Non renseigné"}`,
            `Type d'activité : ${type || "Non précisé"}`,
            `Modèle de partenariat : ${model || "Non précisé"}`,
            `Volume prévu : ${volume || "Non précisé"}`,
            `Services : ${selectedServices.join(", ") || "Non précisé"}`,
            "",
            message,
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[{ label: "Accueil", href: "/fr" }, { label: "Partenaires" }]}
          />

          <div className="max-w-3xl space-y-gutter-md">
            <span className="eyebrow">Programme B2B &amp; Partenaires</span>
            <Heading as="h1" variant="display-md">
              Votre partenaire d&apos;entreprise au Royaume-Uni{" "}
              <span className="text-gold">pour vos clients internationaux.</span>
            </Heading>
            <Text variant="body-lg" muted prose>
              Ajoutez la création de sociétés britanniques, les adresses à
              Londres, la préparation bancaire, les immatriculations et la
              conformité continue à votre cabinet — sans volume minimum et avec
              des conditions commerciales claires convenues à l&apos;avance.
            </Text>
            <div className="flex flex-wrap gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#apply">
                  <span>Devenir partenaire</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={B2B_WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Discuter d&apos;un accord B2B</span>
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <Metric value="0 min." label="Aucun volume minimum de clients" />
            <Metric value="Flexible" label="Apport, revente & marque blanche" />
            <Metric value="Global" label="Support clients internationaux" />
            <Metric value="1 équipe" label="De la création à la comptabilité" />
          </div>
        </Section>

        {/* 3. White — Who We Partner With */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Avec qui nous travaillons"
              title="Conçu pour les cabinets et conseillers au service des fondateurs internationaux."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {WHO.map(([title, body], idx) => {
                const Icon = [
                  Building2,
                  ShieldCheck,
                  Globe2,
                  Users,
                  Handshake,
                  CheckCircle2,
                ][idx];
                return (
                  <Card key={title} variant="ivory" className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed size="sm" />
                      <CardTitle className="text-title-md">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {body}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Partnership Models */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Modèles de partenariat"
              title="Trois façons de travailler ensemble."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {MODELS.map((m) => (
                <Card
                  key={m.n}
                  variant={m.n === "02" ? "selected" : "elevated"}
                  className="h-full"
                >
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {m.n}
                    </Badge>
                    <CardTitle>{m.name}</CardTitle>
                    <CardDescription>{m.fit}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {m.body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — Services & Why Seven Oak */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Ce que vous pouvez proposer"
              title="Une offre complète de services britanniques sous un même toit."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map(([group, items]) => (
                <Card key={group} variant="ivory" className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{group}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2 font-body text-body-sm">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map(([title, body]) => (
                <Card key={title} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Ivory — How It Works + Expertise */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Du premier échange à la prestation continue."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
              {STEPS.map(([n, title, body]) => (
                <Card key={n} className="h-full">
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {n}
                    </Badge>
                    <CardTitle className="text-title-md">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Expertise transfrontalière</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 gap-2.5 font-body text-body-sm sm:grid-cols-2">
                  {EXPERTISE.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        strokeWidth={1.75}
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 7. White — Application Form */}
        <Section id="apply" surface="white" divider>
          <div className="mx-auto flex max-w-3xl flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Demande de partenariat"
              title="Demandez à devenir partenaire Seven Oak."
              description="Partagez quelques informations sur votre cabinet et nous vous répondrons avec des options et une tarification partenaire adaptée."
            />

            <Card variant="ivory">
              <CardContent className="pt-gutter-lg">
                {status === "sent" ? (
                  <Alert>
                    <CheckCircle2 className="size-4" />
                    <AlertTitle>Demande reçue</AlertTitle>
                    <AlertDescription>
                      Merci — notre équipe partenariats vous répondra par e-mail
                      sous peu.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-gutter-md"
                  >
                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField id="p-name" label="Votre nom">
                        <Input
                          id="p-name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Nom complet"
                        />
                      </FormField>
                      <FormField id="p-company" label="Société (optionnel)">
                        <Input
                          id="p-company"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Nom du cabinet ou de l'agence"
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField id="p-email" label="E-mail professionnel">
                        <Input
                          id="p-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vous@societe.com"
                        />
                      </FormField>
                      <FormField id="p-type" label="Type d'activité">
                        <Select value={type} onValueChange={setType}>
                          <SelectTrigger id="p-type">
                            <SelectValue placeholder="Sélectionnez le type" />
                          </SelectTrigger>
                          <SelectContent>
                            {TYPES.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField id="p-model" label="Modèle souhaité">
                        <Select value={model} onValueChange={setModel}>
                          <SelectTrigger id="p-model">
                            <SelectValue placeholder="Sélectionnez le modèle" />
                          </SelectTrigger>
                          <SelectContent>
                            {MODEL_OPTS.map((m) => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                      <FormField id="p-volume" label="Volume mensuel prévu">
                        <Select value={volume} onValueChange={setVolume}>
                          <SelectTrigger id="p-volume">
                            <SelectValue placeholder="Sélectionnez le volume" />
                          </SelectTrigger>
                          <SelectContent>
                            {VOLUMES.map((v) => (
                              <SelectItem key={v} value={v}>
                                {v}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Text as="span" variant="label-sm">
                        Services souhaités
                      </Text>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {SERVICE_OPTS.map((svc) => (
                          <label
                            key={svc}
                            className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-card px-3 py-2 font-body text-body-sm"
                          >
                            <Checkbox
                              checked={selectedServices.includes(svc)}
                              onCheckedChange={() => toggleService(svc)}
                            />
                            <span>{svc}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <FormField
                      id="p-message"
                      label="Parlez-nous de vos clients"
                    >
                      <Textarea
                        id="p-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Pays de résidence de vos clients, services habituels demandés ou questions..."
                      />
                    </FormField>

                    {status === "error" && (
                      <Alert variant="destructive">
                        <AlertDescription>
                          Une erreur s&apos;est produite lors de l&apos;envoi de
                          votre demande. Veuillez réessayer ou nous écrire sur
                          WhatsApp.
                        </AlertDescription>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "loading"}
                      className="w-full sm:w-auto"
                    >
                      <span>
                        {status === "loading"
                          ? "Envoi de la demande..."
                          : "Soumettre la demande de partenariat"}
                      </span>
                      <ArrowRight strokeWidth={1.75} />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 8. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="ivory" divider />

        {/* 9. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Vos questions sur le partenariat.
                </Heading>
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
                <a href={B2B_WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Posez votre question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 10. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Travaillons ensemble</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Prêt à devenir partenaire de Seven Oak Prestige ?
            </Heading>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#apply">
                  <span>Devenir partenaire Seven Oak</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={B2B_WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Parler à notre équipe partenariats</span>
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
