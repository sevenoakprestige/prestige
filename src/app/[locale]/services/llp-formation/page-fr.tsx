"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  BrandLogo,
  Heading,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { PaymentLogos } from "@/components/home/PaymentLogos";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  buildWhatsAppUrl,
  CHECKOUT_WORKER_ENDPOINT,
} from "@/components/home/home-data";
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  FATF_BLACK_LIST,
  FATF_GREY_LIST,
  GOOGLE_REVIEWS_URL,
  LLP_BANK_PRICE,
  LLP_CH_FEE,
  LLP_COUNTRIES,
  LLP_IDV_PRICE,
  LLP_PRICES,
  LLP_SA_PRICE,
  type LlpPlanId,
} from "./llp-data";

const LLP_PAGE_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/llp-formation";

const LLP_HERO_BENEFITS_FR = [
  "Frais Companies House de £100 inclus, sans TVA",
  "Membres vérifiés sans l’application GOV.UK",
  "Siège social à Londres et adresse de service avec Prestige",
  "Immatriculation habituelle sous 24 à 48 h après vérification",
  "Modèle d’accord de LLP inclus avec Prestige et Elite",
  "Deux garanties de remboursement, par écrit",
] as const;

const LLP_HERO_CARD_ITEMS_FR = [
  "LLP immatriculée auprès de Companies House",
  "Deux membres minimum, dont au moins deux membres désignés",
  "Certificat numérique et documents officiels de la LLP",
  "Vérification par un conseiller avant le dépôt",
] as const;

const LLP_KEY_FACTS_FR = [
  { value: "£199", label: "frais LLP inclus, sans TVA" },
  { value: "2+ membres", label: "personnes physiques ou sociétés" },
  { value: "24–48 h", label: "délai habituel d’immatriculation" },
] as const;

const LLP_PLANS_FR: Array<{
  id: LlpPlanId;
  name: string;
  lead: string;
  price: number;
  featured?: boolean;
  badge?: string;
  features: string[];
}> = [
  {
    id: "Starter",
    name: "Starter",
    lead: "Pour les associés disposant déjà d’un siège social au Royaume-Uni.",
    price: 199,
    features: [
      "Immatriculation de la LLP auprès de Companies House",
      "Frais officiels Companies House de £100 inclus",
      "Certificat numérique et documents de la LLP",
      "Vérification par un conseiller avant le dépôt",
      "Rappels des échéances déclaratives",
    ],
  },
  {
    id: "Prestige",
    name: "Prestige",
    lead: "Tout ce dont une LLP gérée depuis l’étranger a besoin à Londres.",
    price: 299,
    featured: true,
    badge: "Le plus choisi à l’international",
    features: [
      "Tout ce qui est inclus dans Starter",
      "Siège social à Londres, 12 mois",
      "Adresse de service pour un membre, 12 mois",
      "Modèle d’accord de LLP (fichier Word modifiable)",
      "Courrier officiel scanné et envoyé par e-mail",
    ],
  },
  {
    id: "Elite",
    name: "Elite",
    lead: "Accompagnement complet pour les associés internationaux.",
    price: 399,
    features: [
      "Tout ce qui est inclus dans Prestige",
      "Adresse commerciale virtuelle, 12 mois",
      "Vérification d’identité pour un membre",
      "Préparation bancaire adaptée aux pays des membres",
      "Dossier suivi par un conseiller dédié",
    ],
  },
];

const LLP_ELITE_BREAKDOWN_FR = [
  { label: "Immatriculation LLP, frais inclus", value: "£199" },
  { label: "Siège social à Londres, 12 mois", value: "£59" },
  { label: "Adresse de service membre, 12 mois", value: "£35" },
  { label: "Adresse commerciale virtuelle, 12 mois", value: "£150" },
  { label: "Vérification d’identité, un membre", value: "£74" },
  { label: "Préparation bancaire", value: "£300" },
  { label: "Modèle standard d’accord de LLP", value: "Inclus" },
] as const;

const LLP_RECEIVE_GROUPS_FR = [
  {
    title: "Immatriculation",
    items: [
      "LLP enregistrée auprès de Companies House",
      "Membres et membres désignés déclarés",
      "Personnes exerçant un contrôle significatif enregistrées",
      "Frais officiels de £100 réglés pour vous",
    ],
  },
  {
    title: "Documents",
    items: [
      "Certificat de constitution (incorporation)",
      "Détails d’enregistrement Companies House",
      "Code d’authentification de la société",
      "Modèle d’accord de LLP (Prestige et Elite)",
    ],
  },
  {
    title: "Adresses à Londres",
    items: [
      "Siège social (Prestige et Elite)",
      "Adresse de service pour un membre",
      "Adresse commerciale pour votre site (Elite)",
      "Courrier officiel scanné et envoyé par e-mail",
    ],
  },
  {
    title: "Après l’immatriculation",
    items: [
      "Préparation bancaire (Elite)",
      "Rappels des échéances déclaratives",
      "Comptes et déclarations fiscales sur demande",
      "Un conseiller dédié sur WhatsApp et e-mail",
    ],
  },
] as const;

const LLP_FIT_LLP_FR = [
  "Deux associés ou plus se partagent les bénéfices",
  "Vous souhaitez que chaque associé soit imposé sur sa propre part",
  "Vous exercez une activité professionnelle ou de conseil",
  "Les pays de chaque membre sont hors des listes GAFI (FATF)",
] as const;

const LLP_FIT_LTD_FR = [
  "Vous êtes fondateur unique",
  "Vous prévoyez de lever des fonds ou d’émettre des actions",
  "La nationalité ou résidence d’un membre figure sur une liste GAFI (FATF)",
  "Vous préférez que la société paie elle-même l’impôt sur les sociétés",
] as const;

const LLP_HOW_IT_WORKS_FR = [
  {
    step: "1",
    title: "Choisissez et payez",
    body: "Sélectionnez votre formule et réglez en toute sécurité. Cela prend deux minutes.",
  },
  {
    step: "2",
    title: "Contrôles et vérification",
    body: "Chaque membre complète ses vérifications d’identité et de conformité via un lien sécurisé.",
  },
  {
    step: "3",
    title: "Nous déposons",
    body: "Nous préparons et soumettons votre immatriculation. Enregistrement habituel sous 24 à 48 h après vérification.",
  },
  {
    step: "4",
    title: "Vous êtes prêt",
    body: "Votre certificat et vos documents arrivent par e-mail, avec vos prochaines échéances.",
  },
] as const;

const LLP_GUARANTEES_FR = [
  {
    title: "Nos vérifications refusent un membre ? Remboursement intégral.",
    body: "Si nous ne pouvons pas accepter votre LLP à l’issue de nos contrôles d’identité et de conformité, nous vous remboursons intégralement.",
  },
  {
    title: "Vous changez d’avis avant le dépôt ? Remboursement intégral.",
    body: "Annulez à tout moment avant la soumission de votre dossier auprès de Companies House pour obtenir un remboursement complet.",
  },
] as const;

const LLP_FAQS_FR = [
  {
    q: "Qu’est-ce qu’une LLP ?",
    a: "Une Limited Liability Partnership (LLP) est une entité juridique britannique détenue et gérée par ses membres. Elle combine la souplesse d’un partenariat et la protection d’une société : la LLP signe elle-même les contrats et détient les actifs, et la responsabilité de chaque membre est normalement limitée à son apport convenu.",
  },
  {
    q: "Combien de membres faut-il pour créer une LLP ?",
    a: "Au moins deux. Au moins deux membres doivent également être des membres désignés (designated members), responsables des dépôts auprès de Companies House. Avec deux membres, les deux sont désignés. Les membres peuvent être des personnes physiques ou des sociétés.",
  },
  {
    q: "Les membres d’une LLP peuvent-ils résider hors du Royaume-Uni ?",
    a: "Oui. Les membres peuvent vivre n’importe où et l’ensemble de la procédure se fait en ligne. Selon notre politique d’acceptation LLP, nous ne constituons pas de LLP lorsqu’un membre est ressortissant ou résident d’un pays figurant sur la liste noire ou grise du GAFI (FATF). Une société Ltd britannique peut néanmoins rester envisageable après une analyse de conformité individuelle.",
  },
  {
    q: "Combien coûte une LLP au total pour deux membres ?",
    a: "Starter est à £199, Prestige à £299 et Elite à £399, chacun incluant les frais Companies House de £100, sans TVA. Chaque membre personne physique vérifie également son identité : £74 par membre via nos services, ou £0 pour les membres disposant déjà d’un code personnel Companies House. Elite inclut une vérification ; ainsi, Elite pour deux membres sans code revient à £473.",
  },
  {
    q: "Faut-il un accord de LLP (LLP agreement) ?",
    a: "Il n’est pas obligatoire pour immatriculer la LLP, mais il est fortement recommandé. Sans accord, les règles par défaut s’appliquent (partage égal des bénéfices, par exemple). Prestige et Elite incluent un modèle standard d’accord de LLP couvrant la répartition des bénéfices, la prise de décision et l’entrée/sortie des membres, fourni au format Word modifiable après l’immatriculation. Pour des clauses sur mesure, nous établissons un devis séparé.",
  },
  {
    q: "Les membres doivent-ils vérifier leur identité ?",
    a: "Oui. Chaque membre personne physique doit effectuer la vérification Companies House et obtenir un code personnel ; les membres personnes morales sont évalués séparément. Les membres peuvent vérifier gratuitement sur GOV.UK si l’application fonctionne pour eux. Sinon, nous l’organisons via un partenaire agréé : sans application, passeport avec ou sans puce. Les codes arrivent souvent en quelques minutes et généralement sous un jour ouvré.",
  },
  {
    q: "Comment une LLP est-elle imposée ?",
    a: "Une LLP commerciale est généralement fiscalement transparente : elle ne paie pas elle-même d’impôt sur les sociétés (Corporation Tax), et chaque membre est imposé sur sa part de bénéfices selon son pays de résidence et son statut (personne physique ou société). Chaque année, la LLP dépose des comptes et une confirmation statement auprès de Companies House, ainsi qu’une déclaration de partenariat auprès de HMRC. Les membres résidant à l’étranger doivent également consulter un conseiller fiscal local.",
  },
  {
    q: "Une LLP peut-elle ouvrir un compte bancaire professionnel ?",
    a: "Oui, mais aucun établissement ne garantit l’ouverture d’un compte. Les banques traditionnelles britanniques exigent généralement des membres résidents au Royaume-Uni ; les associés à l’étranger ouvrent donc le plus souvent un compte auprès d’un établissement de monnaie électronique. Elite inclut une préparation bancaire adaptée aux pays de vos membres.",
  },
  {
    q: "Combien de temps dure l’immatriculation ?",
    a: "Généralement 24 à 48 heures une fois nos contrôles terminés et chaque membre vérifié. Votre certificat d’immatriculation vous est envoyé par e-mail.",
  },
  {
    q: "Que paierons-nous après la première année ?",
    a: "Deux types de frais. D’abord les adresses conservées : siège social £59, adresse de service £35 par membre et adresse commerciale virtuelle £150 par an, sans TVA. Ensuite, les obligations légales de la LLP : comptes annuels et confirmation statement auprès de Companies House, et déclaration de partenariat auprès de HMRC. Notre équipe comptable peut tout gérer dès £699 par an.",
  },
] as const;

const WA_ASK_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite créer une LLP britannique.\nNombre de membres : \nPays de résidence des membres : \nMa question : "
);
const WA_QUOTE_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, j’ai besoin d’un devis pour une LLP britannique comprenant une société comme membre.\nSociétés membres et leurs pays : \nMembres personnes physiques : "
);
const WA_AGREEMENT_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je crée une LLP britannique et j’aimerais de l’aide pour un accord de LLP.\nNombre de membres : "
);

function buildSchemasFr() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Création de LLP au Royaume-Uni",
      serviceType: "Immatriculation d’une Limited Liability Partnership (LLP)",
      url: LLP_PAGE_URL_FR,
      description:
        "Enregistrez une LLP britannique en ligne dès £199, frais Companies House de £100 inclus. Sans TVA. Pour les associés au Royaume-Uni et à l’étranger.",
      areaServed: "Worldwide",
      provider: {
        "@type": "Organization",
        name: "Seven Oak Prestige",
        url: "https://www.sevenoakprestige.com/fr",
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
        "@type": "AggregateOffer",
        priceCurrency: "GBP",
        lowPrice: "199",
        highPrice: "399",
        offerCount: "3",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LLP_FAQS_FR.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "https://www.sevenoakprestige.com/fr",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.sevenoakprestige.com/fr/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Création de LLP",
          item: LLP_PAGE_URL_FR,
        },
      ],
    },
  ];
}

function getFatfStatus(country: string): "black" | "grey" | "" {
  if ((FATF_BLACK_LIST as readonly string[]).includes(country)) return "black";
  if ((FATF_GREY_LIST as readonly string[]).includes(country)) return "grey";
  return "";
}

function cleanCompanyName(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+(llp|ltd\.?|limited)$/i, "");
}

export default function LlpFormationPageFr() {
  const [members, setMembers] = React.useState(2);
  const [haveCodes, setHaveCodes] = React.useState(0);
  const [serviceAddressAll, setServiceAddressAll] = React.useState(false);
  const [bankingAddon, setBankingAddon] = React.useState(false);
  const [companyName, setCompanyName] = React.useState("");
  const [fatfConfirmed, setFatfConfirmed] = React.useState(false);
  const [fatfError, setFatfError] = React.useState(false);

  const [nationality, setNationality] = React.useState("");
  const [residence, setResidence] = React.useState("");

  const [loadingPlan, setLoadingPlan] = React.useState<LlpPlanId | null>(null);
  const [planStatus, setPlanStatus] = React.useState<
    Partial<Record<LlpPlanId, { message: string; waUrl?: string }>>
  >({});
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  const fatfRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id") ?? "";
    if (params.get("order") === "success" && /^cs_/.test(sessionId)) {
      const timer = window.setTimeout(() => setOrderSuccess(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const clampedHave = Math.min(haveCodes, members);

  function calculateTotal(plan: LlpPlanId) {
    const verifications = Math.max(
      0,
      members - clampedHave - (plan === "Elite" ? 1 : 0)
    );
    const includeBanking = bankingAddon && plan !== "Elite";
    const extraSa = serviceAddressAll
      ? plan === "Starter"
        ? members
        : members - 1
      : 0;
    const total =
      LLP_PRICES[plan] +
      verifications * LLP_IDV_PRICE +
      (includeBanking ? LLP_BANK_PRICE : 0) +
      extraSa * LLP_SA_PRICE;
    return { total, verifications, includeBanking, extraSa };
  }

  function updateMembers(delta: number) {
    setMembers((prev) => {
      const next = Math.min(4, Math.max(2, prev + delta));
      setHaveCodes((h) => Math.min(h, next));
      return next;
    });
  }

  function updateHaveCodes(delta: number) {
    setHaveCodes((prev) => Math.min(members, Math.max(0, prev + delta)));
  }

  async function handleBuy(plan: LlpPlanId) {
    if (!fatfConfirmed) {
      setFatfError(true);
      setPlanStatus((prev) => ({
        ...prev,
        [plan]: {
          message:
            "Veuillez cocher la confirmation sur les pays des membres au-dessus des formules.",
        },
      }));
      fatfRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const calc = calculateTotal(plan);
    setPlanStatus((prev) => ({ ...prev, [plan]: undefined }));
    setLoadingPlan(plan);

    try {
      const win = window as unknown as {
        dataLayer?: Array<Record<string, unknown>>;
      };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: "begin_checkout",
        flow: "llp",
        package: plan,
        value: calc.total,
        currency: "GBP",
        members,
      });
    } catch {
      // ignore analytics errors
    }

    const cleanedName = cleanCompanyName(companyName);

    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fatfConfirmed: true,
          from: "llp",
          entity: "LLP",
          company: cleanedName,
          plan,
          directors: members,
          idvRoute: clampedHave >= members ? "own" : "seven",
          haveCodes: clampedHave,
          extraServiceAddresses: calc.extraSa,
          accounting: false,
          banking: calc.includeBanking,
          nationality,
          residence,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { url?: string };
      if (
        res.ok &&
        typeof json.url === "string" &&
        /^https:\/\/checkout\.stripe\.com\//.test(json.url)
      ) {
        window.location.href = json.url;
        return;
      }
      throw new Error("Checkout unavailable");
    } catch {
      setLoadingPlan(null);
      setPlanStatus((prev) => ({
        ...prev,
        [plan]: {
          message: "Le paiement sécurisé n’a pas pu s’ouvrir.",
          waUrl: buildWhatsAppUrl(
            `Bonjour l’équipe Seven Oak Prestige, je souhaite la formule LLP ${plan} pour ${members} membres (£${calc.total}).${
              cleanedName ? ` Nom souhaité : ${cleanedName} LLP.` : ""
            }`
          ),
        },
      }));
    }
  }

  // FATF eligibility check result
  const eligibilityHits: Array<{
    country: string;
    list: "black" | "grey";
    role: string;
  }> = [];
  if (nationality) {
    const list = getFatfStatus(nationality);
    if (list)
      eligibilityHits.push({ country: nationality, list, role: "nationalité" });
  }
  if (residence) {
    const list = getFatfStatus(residence);
    if (list)
      eligibilityHits.push({
        country: residence,
        list,
        role: "pays de résidence",
      });
  }
  const primaryHit =
    eligibilityHits.find((h) => h.list === "black") ?? eligibilityHits[0];

  const prestigeCalc = calculateTotal("Prestige");
  const eliteCalc = calculateTotal("Elite");
  const eliteDiff = eliteCalc.total - prestigeCalc.total;
  const eliteAdds = [
    ...(clampedHave < members ? ["une vérification d’identité"] : []),
    "une adresse commerciale virtuelle",
    "la préparation bancaire",
  ];

  const schemas = React.useMemo(() => buildSchemasFr(), []);

  return (
    <main className="w-full overflow-x-clip">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* 1. Hero */}
      <Section surface="forest" id="top">
        <PageBreadcrumb
          surface="forest"
          includeSchema={false}
          className="mb-6"
          items={[
            { label: "Accueil", href: "/fr" },
            { label: "Services", href: "/fr#services" },
            { label: "Création de LLP" },
          ]}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-6">
            <Badge variant="forest">
              Création de LLP britannique · au Royaume-Uni et à l’international
            </Badge>

            <Heading as="h1" variant="display-md">
              Immatriculez une LLP au Royaume-Uni.{" "}
              <span className="text-white">Dès £199, frais inclus.</span>
            </Heading>

            <Text variant="body-lg" className="max-w-2xl text-foreground/85">
              Une Limited Liability Partnership offre à deux associés ou plus la
              souplesse d’un partenariat et la protection d’une société. Nous
              préparons et déposons votre immatriculation, vérifions l’identité
              de chaque membre et pouvons fournir une adresse à Londres,{" "}
              <strong className="font-semibold text-foreground">
                où que vivent les associés
              </strong>
              .
            </Text>

            <ul className="grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-2">
              {LLP_HERO_BENEFITS_FR.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-foreground/95"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-white"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-surface="white"
                aria-label="Noté Excellent sur Google, lire nos avis"
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-card px-4 py-2 text-sm text-foreground shadow-sm transition-shadow hover:shadow-md"
              >
                <GoogleLogo className="size-4 shrink-0" />
                <span className="font-semibold text-primary">Excellent</span>
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-3.5 fill-primary text-primary"
                      strokeWidth={1.75}
                    />
                  ))}
                </span>
                <span className="border-l border-border pl-2.5 text-muted-foreground">
                  Avis Google
                </span>
              </a>
            </div>
          </div>

          {/* Right Hero Summary Card */}
          <Card
            data-surface="white"
            className="border-border bg-card text-card-foreground shadow-lg"
          >
            <CardHeader className="pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                LLP Starter
              </span>
              <CardTitle className="font-headline text-2xl text-primary">
                Immatriculation d’une Limited Liability Partnership
              </CardTitle>
              <div className="flex items-baseline gap-2 pt-2">
                <span className="font-mono text-display-md-mobile font-semibold text-primary tabular-nums">
                  £199
                </span>
                <span className="text-sm text-muted-foreground">
                  paiement unique
                </span>
              </div>
              <CardDescription className="font-medium text-foreground">
                Incluant les £100 de frais Companies House · sans TVA
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2.5">
                {LLP_HERO_CARD_ITEMS_FR.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button asChild size="lg" className="w-full">
                <a href="#packages">
                  Créer ma LLP
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </a>
              </Button>

              <div className="space-y-1.5 pt-1 text-center text-xs text-muted-foreground">
                <p>
                  Les associés à l’étranger choisissent généralement{" "}
                  <a
                    href="#packages"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Prestige, £299
                  </a>
                  , avec adresses à Londres et modèle d’accord de LLP.
                </p>
                <p>
                  Chaque membre peut-il adhérer ?{" "}
                  <a
                    href="#eligibility"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Vérifier l’éligibilité en 10 secondes
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 2. Key Facts Strip */}
      <Section surface="ivory" className="py-6 md:py-8" aria-label="Faits clés">
        <div className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {LLP_KEY_FACTS_FR.map((fact) => (
            <div
              key={fact.value}
              className="flex flex-col items-start gap-1 px-4 py-3 first:pl-0 md:px-6"
            >
              <span className="font-mono text-title-lg font-bold text-primary tabular-nums sm:text-[26px]">
                {fact.value}
              </span>
              <span className="text-sm text-muted-foreground">{fact.label}</span>
            </div>
          ))}
          <div className="flex flex-col items-start gap-1 px-4 py-3 md:px-6">
            <span className="flex items-center gap-0.5 py-1.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-4 fill-primary text-primary"
                  strokeWidth={1.75}
                />
              ))}
            </span>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              Excellent sur Google
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </Section>

      {/* 3. Packages & Configurator */}
      <Section surface="white" id="packages">
        <SectionHeader
          eyebrow="Formules LLP"
          title="Choisissez votre formule LLP. Visualisez votre total avant de payer."
          description="Tarifs fixes, frais Companies House inclus, sans TVA. Indiquez le nombre de membres et leur mode de vérification : chaque prix se met à jour."
          className="mb-8"
        />

        {orderSuccess && (
          <Alert variant="forest" className="mb-6">
            <CheckCircle2 className="size-4 text-primary" />
            <AlertTitle>Merci pour votre commande.</AlertTitle>
            <AlertDescription>
              Stripe vous envoie votre reçu par e-mail pour confirmer le
              paiement. Nous vous transmettons ensuite le formulaire
              d’intégration et le lien sécurisé de vérification pour chaque
              membre.
            </AlertDescription>
          </Alert>
        )}

        {/* Configurator */}
        <Card className="mb-5 border-border bg-card">
          <CardContent className="grid gap-6 p-6 md:grid-cols-3">
            {/* Members stepper */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Membres personnes physiques
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Moins de membres"
                  onClick={() => updateMembers(-1)}
                  disabled={members <= 2}
                  className="size-10 rounded-full"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </Button>
                <output className="min-w-[96px] text-center font-mono text-sm font-semibold text-primary tabular-nums">
                  {members} membres
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Plus de membres"
                  onClick={() => updateMembers(1)}
                  disabled={members >= 4}
                  className="size-10 rounded-full"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Cinq membres ou plus, ou une société comme membre ?{" "}
                <a
                  href={WA_QUOTE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2"
                >
                  Demander un devis
                </a>
              </p>
            </div>

            {/* Already have personal code */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Déjà un code personnel ?
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Moins de membres avec un code"
                  onClick={() => updateHaveCodes(-1)}
                  disabled={clampedHave <= 0}
                  className="size-10 rounded-full"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </Button>
                <output className="min-w-[96px] text-center font-mono text-sm font-semibold text-primary tabular-nums">
                  {clampedHave === 0
                    ? "Aucun"
                    : clampedHave === members
                    ? `Les ${members}`
                    : `${clampedHave} sur ${members}`}
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Plus de membres avec un code"
                  onClick={() => updateHaveCodes(1)}
                  disabled={clampedHave >= members}
                  className="size-10 rounded-full"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Les membres sans code vérifient via nos services à £{LLP_IDV_PRICE}{" "}
                chacun : contrôle en ligne sécurisé, sans application GOV.UK,
                passeport avec ou sans puce. Elite en inclut un. Vous pouvez
                aussi obtenir un code gratuitement sur GOV.UK avant de
                commander.
              </p>
            </div>

            {/* Optional add-ons */}
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Options
              </p>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                <Checkbox
                  checked={serviceAddressAll}
                  onCheckedChange={(checked) =>
                    setServiceAddressAll(checked === true)
                  }
                  className="mt-0.5"
                />
                <span>
                  <span className="font-medium text-foreground">
                    Adresse de service à Londres pour chaque membre
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    +£{LLP_SA_PRICE} par membre supplémentaire · protège
                    l’adresse personnelle du registre public
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                <Checkbox
                  checked={bankingAddon}
                  onCheckedChange={(checked) =>
                    setBankingAddon(checked === true)
                  }
                  className="mt-0.5"
                />
                <span>
                  <span className="font-medium text-foreground">
                    Préparation bancaire +£{LLP_BANK_PRICE}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    Incluse dans Elite
                  </span>
                </span>
              </label>

              <Input
                id="coName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                maxLength={120}
                placeholder="Nom souhaité pour la LLP (facultatif)"
                aria-label="Nom souhaité pour la LLP (facultatif)"
              />
            </div>
          </CardContent>
        </Card>

        {/* FATF Declaration */}
        <div
          ref={fatfRef}
          className={cn(
            "mb-6 rounded-xl border p-4 transition-colors",
            fatfError
              ? "border-destructive bg-destructive/5"
              : "border-primary/30 bg-secondary/50"
          )}
        >
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <Checkbox
              id="fatfOk"
              checked={fatfConfirmed}
              onCheckedChange={(checked) => {
                setFatfConfirmed(checked === true);
                if (checked === true) {
                  setFatfError(false);
                  setPlanStatus({});
                }
              }}
              className="mt-0.5"
            />
            <span className="text-foreground">
              Je confirme qu’aucun membre de cette LLP n’est ressortissant ou
              résident d’un pays figurant sur la liste noire ou grise du GAFI
              (FATF).{" "}
              <a
                href="#eligibility"
                className="font-semibold text-primary underline underline-offset-2"
              >
                Consulter la liste
              </a>
            </span>
          </label>
        </div>

        {/* 3 Package Cards */}
        <div className="grid gap-5 lg:grid-cols-3">
          {LLP_PLANS_FR.map((plan) => {
            const calc = calculateTotal(plan.id);
            const parts: string[] = [];
            if (calc.verifications > 0)
              parts.push(`${calc.verifications} × £${LLP_IDV_PRICE} vérification`);
            if (calc.extraSa > 0)
              parts.push(
                `${calc.extraSa} × £${LLP_SA_PRICE} adresse de service`
              );
            if (calc.includeBanking) parts.push("préparation bancaire");

            const status = planStatus[plan.id];
            const isLoading = loadingPlan === plan.id;

            return (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col bg-card",
                  plan.featured
                    ? "border-2 border-primary shadow-md"
                    : "border-border"
                )}
              >
                {plan.badge && (
                  <Badge
                    variant="forest"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap border"
                  >
                    {plan.badge}
                  </Badge>
                )}

                <CardHeader className="pb-3">
                  <CardTitle className="font-headline text-2xl text-primary">
                    {plan.name}
                  </CardTitle>
                  <CardDescription>{plan.lead}</CardDescription>
                  <div className="pt-2">
                    <div className="font-mono text-display-md-mobile font-semibold text-primary tabular-nums">
                      £{plan.price}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      paiement unique · £{LLP_CH_FEE} de frais inclus · sans TVA
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-4">
                  <div className="rounded-lg bg-secondary/70 px-3.5 py-2.5 text-sm">
                    <span className="text-foreground">
                      Votre total pour {members} membres :{" "}
                    </span>
                    <strong className="font-mono font-semibold text-primary tabular-nums">
                      £{calc.total}
                    </strong>
                    {parts.length > 0 && (
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        incl. {parts.join(" + ")}
                      </span>
                    )}
                  </div>

                  <ul className="flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.id === "Prestige" && (
                    <div className="rounded-lg border border-dashed border-primary/40 bg-secondary/50 p-3 text-xs leading-relaxed text-foreground">
                      <strong className="text-primary">
                        {eliteDiff > 0
                          ? `Passez à Elite pour £${eliteDiff} de plus.`
                          : `Elite coûte £${-eliteDiff} de moins avec davantage de services inclus.`}
                      </strong>{" "}
                      Elite ajoute {eliteAdds.slice(0, -1).join(", ")} et{" "}
                      {eliteAdds[eliteAdds.length - 1]}.
                      <button
                        type="button"
                        onClick={() => void handleBuy("Elite")}
                        className="mt-1.5 block font-semibold text-primary underline underline-offset-2"
                      >
                        Choisir Elite · £{eliteCalc.total} →
                      </button>
                    </div>
                  )}

                  <Button
                    type="button"
                    size="lg"
                    variant={plan.featured ? "default" : "outline"}
                    disabled={isLoading}
                    onClick={() => void handleBuy(plan.id)}
                    className="w-full"
                  >
                    {isLoading
                      ? "Ouverture du paiement sécurisé…"
                      : `Choisir ${plan.name} · £${calc.total}`}
                    {!isLoading && (
                      <ArrowRight className="size-4" strokeWidth={1.75} />
                    )}
                  </Button>

                  {status && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {status.message}{" "}
                      {status.waUrl && (
                        <a
                          href={status.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          Commander sur WhatsApp à la place
                        </a>
                      )}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <PaymentLogos variant="light" locale="fr" className="mt-6" />

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Après la première année : siège social £59, adresse de service £35 par
          membre, adresse commerciale virtuelle £150 par an. Adresses de service
          supplémentaires à £35/an chacune.{" "}
          <a
            href={WA_ASK_FR}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Une question ? Écrivez-nous
          </a>
        </p>
      </Section>

      {/* 4. Elite Value Breakdown */}
      <Section surface="ivory">
        <div
          data-surface="forest"
          className="grid items-center gap-8 rounded-2xl bg-background p-8 text-foreground lg:grid-cols-2 lg:p-10"
        >
          <div className="space-y-4">
            <Badge variant="forest">
              Pourquoi la majorité choisit Elite à l’international
            </Badge>
            <Heading as="h2" variant="headline-lg">
              Elite : £817 de services pour £399.
            </Heading>
            <Text className="text-foreground/85">
              Achetés séparément à nos tarifs standards, les services inclus
              dans Elite représenteraient £817, avant même le modèle d’accord de
              LLP. Choisir Elite vous fait économiser £418 la première année,
              avec un seul conseiller dédié.
            </Text>
            <p className="text-sm leading-relaxed text-foreground/85">
              <strong className="font-semibold text-white">
                Ce que couvre la préparation bancaire :
              </strong>{" "}
              identifier les banques ou prestataires de paiement acceptant des
              associés issus des pays de vos membres, préparer les documents de
              votre LLP pour le dossier, et vous accompagner jusqu’au dépôt. La
              décision d’ouverture appartient toujours à l’établissement.
            </p>
            <div className="pt-1">
              <Button asChild size="lg">
                <a href="#packages">
                  Choisir Elite
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-white/25 bg-foreground/5 p-6">
            <ul className="divide-y divide-foreground/15 text-sm">
              {LLP_ELITE_BREAKDOWN_FR.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-2.5 first:pt-0"
                >
                  <span className="text-foreground/90">{row.label}</span>
                  <span className="font-mono font-semibold text-foreground tabular-nums">
                    {row.value}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 py-2.5 font-semibold">
                <span className="text-foreground">Achetés séparément</span>
                <span className="font-mono text-foreground tabular-nums">
                  £817
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 pt-3 font-semibold text-white">
                <span>Formule Elite</span>
                <span className="font-mono text-lg tabular-nums">£399</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 5. FATF Eligibility Checker */}
      <Section surface="white" id="eligibility">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="space-y-4">
            <SectionHeader
              eyebrow="Qui peut être membre"
              title="Vos associés peuvent-ils former une LLP britannique ?"
              className="mb-0"
            />
            <Text className="text-muted-foreground">
              La plupart le peuvent. Les membres peuvent être des personnes
              physiques ou des sociétés et résider n’importe où. Selon notre
              politique d’acceptation LLP,{" "}
              <strong className="font-semibold text-foreground">
                nous ne constituons pas de LLP si un membre est ressortissant ou
                résident d’un pays figurant sur la liste noire ou grise du GAFI
                (FATF).
              </strong>{" "}
              Dans ces cas, une société Ltd britannique reste souvent possible
              après une analyse de conformité individuelle.
            </Text>
            <Text className="text-muted-foreground">
              Vérifiez chaque membre à tour de rôle. Les binationaux doivent
              vérifier chacune de leurs nationalités.
            </Text>

            <Accordion type="single" collapsible className="pt-1">
              <AccordionItem value="fatf-lists">
                <AccordionTrigger className="text-sm font-semibold text-primary">
                  Voir les listes GAFI / FATF (mises à jour le 30 octobre 2026)
                </AccordionTrigger>
                <AccordionContent className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    <strong className="font-semibold text-foreground">
                      Liste noire :
                    </strong>{" "}
                    North Korea (DPRK), Iran, Myanmar.
                  </p>
                  <p>
                    <strong className="font-semibold text-foreground">
                      Liste grise :
                    </strong>{" "}
                    {FATF_GREY_LIST.join(", ")}.
                  </p>
                  <p>
                    Le GAFI révise ces listes en février, juin et octobre ; nous
                    appliquons la version en vigueur lors de votre commande.
                    Chaque membre est également contrôlé au regard des sanctions
                    britanniques.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <Card className="border-border bg-card shadow-sm">
            <CardContent className="space-y-4 p-6">
              <div className="space-y-1.5">
                <label
                  htmlFor="nat"
                  className="text-sm font-semibold text-primary"
                >
                  Nationalité du membre
                </label>
                <Select value={nationality} onValueChange={setNationality}>
                  <SelectTrigger id="nat">
                    <SelectValue placeholder="Choisir la nationalité" />
                  </SelectTrigger>
                  <SelectContent>
                    {LLP_COUNTRIES.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ctry"
                  className="text-sm font-semibold text-primary"
                >
                  Pays de résidence du membre
                </label>
                <Select value={residence} onValueChange={setResidence}>
                  <SelectTrigger id="ctry">
                    <SelectValue placeholder="Choisir le pays de résidence" />
                  </SelectTrigger>
                  <SelectContent>
                    {LLP_COUNTRIES.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div aria-live="polite">
                {!nationality && !residence ? (
                  <div className="rounded-lg bg-secondary/60 p-3.5 text-sm text-muted-foreground">
                    Sélectionnez une nationalité et un pays pour afficher le
                    résultat.
                  </div>
                ) : primaryHit ? (
                  <Alert variant="destructive">
                    <AlertDescription>
                      {primaryHit.list === "black" ? (
                        <>
                          <strong>
                            {primaryHit.country} ({primaryHit.role}) figure sur
                            la liste noire du GAFI.
                          </strong>{" "}
                          Nous ne sommes pas en mesure d’intégrer ce membre.
                        </>
                      ) : (
                        <>
                          <strong>
                            {primaryHit.country} ({primaryHit.role}) figure sur
                            la liste grise du GAFI.
                          </strong>{" "}
                          Nous ne pouvons pas créer de LLP avec ce membre, mais
                          une société Ltd britannique peut rester envisageable
                          après vérifications complémentaires.{" "}
                          <a
                            href={buildWhatsAppUrl(
                              `Bonjour l’équipe Seven Oak Prestige, un associé a la nationalité ${
                                nationality || "-"
                              } et réside en/au ${
                                residence || "-"
                              }. Quelle structure britannique pouvons-nous créer ?`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline underline-offset-2"
                          >
                            Demander les options
                          </a>
                          .
                        </>
                      )}
                    </AlertDescription>
                  </Alert>
                ) : !nationality || !residence ? (
                  <div className="rounded-lg bg-secondary/60 p-3.5 text-sm text-muted-foreground">
                    {nationality
                      ? "Choisissez maintenant le pays de résidence du membre."
                      : "Choisissez maintenant la nationalité du membre."}
                  </div>
                ) : (
                  <Alert variant="forest">
                    <CheckCircle2 className="size-4 text-primary" />
                    <AlertDescription>
                      <strong>Ce membre peut rejoindre une LLP britannique</strong>
                      , sous réserve de nos contrôles d’identité et de
                      conformité. Vérifiez chaque autre membre de la même façon,
                      puis{" "}
                      <a
                        href="#packages"
                        className="font-semibold underline underline-offset-2"
                      >
                        choisissez votre formule
                      </a>
                      .
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 6. IDV Banner */}
      <Section surface="ivory" className="py-10 md:py-12">
        <Card className="border-border border-l-4 border-l-gold bg-card">
          <CardContent className="flex flex-col items-start gap-6 p-6 md:flex-row md:items-center">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="size-7" strokeWidth={1.75} />
            </div>
            <div className="flex-1 space-y-1.5">
              <h3 className="font-headline text-xl font-semibold text-primary">
                Vérification d’identité sans l’application GOV.UK.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Chaque membre personne physique d’une LLP a besoin d’un code
                personnel Companies House. Il est possible de vérifier
                gratuitement sur GOV.UK si l’application fonctionne pour vous.
                Sinon, nous l’organisons via un partenaire agréé : un lien
                sécurisé, un passeport (avec ou sans puce) et un selfie, depuis
                n’importe quel pays. Les codes arrivent souvent en quelques
                minutes et généralement sous un jour ouvré.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/fr/services/companies-house-identity-verification">
                Comment ça fonctionne
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </Section>

      {/* 7. What you receive */}
      <Section surface="white">
        <SectionHeader
          eyebrow="Ce que vous recevez"
          title="Tout ce dont votre LLP a besoin pour démarrer."
          className="mb-8"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LLP_RECEIVE_GROUPS_FR.map((group) => (
            <Card key={group.title} className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-headline text-lg text-primary">
                  {group.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm text-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8. LLP vs Ltd */}
      <Section surface="ivory">
        <SectionHeader
          eyebrow="LLP ou société Ltd ?"
          title="La LLP est-elle la bonne structure pour vous ?"
          className="mb-8"
        />
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-headline text-xl text-primary">
                Choisissez une LLP si…
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-foreground">
                {LLP_FIT_LLP_FR.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-headline text-xl text-primary">
                Choisissez une société Ltd si…
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="list-disc space-y-2 pl-5 text-sm text-foreground">
                {LLP_FIT_LTD_FR.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href="/fr/services/uk-company-formation-for-non-residents"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Voir les formules société Ltd
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </Link>
            </CardContent>
          </Card>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Vous hésitez encore ? Consultez notre guide :{" "}
          <Link
            href="/fr/blog/uk-ltd-vs-llc-vs-llp-non-residents"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            UK Ltd vs LLC vs LLP pour les non-résidents
          </Link>
          .
        </p>
      </Section>

      {/* 9. How it works */}
      <Section surface="white" id="how">
        <SectionHeader
          eyebrow="Comment ça marche"
          title="De la commande à la LLP enregistrée, 100 % en ligne."
          className="mb-8"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LLP_HOW_IT_WORKS_FR.map((item) => (
            <Card key={item.step} className="border-border bg-card">
              <CardContent className="space-y-2 p-5">
                <span className="font-mono text-2xl font-semibold text-primary tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-headline text-lg font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 10. Order with confidence */}
      <Section surface="ivory">
        <SectionHeader
          eyebrow="Commandez en toute sérénité"
          title="Deux garanties de remboursement, par écrit."
          className="mb-8"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {LLP_GUARANTEES_FR.map((item) => (
            <Card
              key={item.title}
              className="border-border border-l-4 border-l-gold bg-card"
            >
              <CardContent className="space-y-2 p-6">
                <h3 className="font-headline text-lg font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-5 border-border bg-card">
          <CardHeader className="pb-3">
            <CardTitle className="font-headline text-lg text-primary">
              À noter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground">
              <li>
                Prestige et Elite incluent un modèle standard d’accord de LLP,
                envoyé par e-mail au format Word modifiable après
                l’immatriculation. Cet accord n’est pas une obligation légale,
                mais il est recommandé. Les accords sur mesure et les commandes
                Starter font l’objet d’un devis séparé.{" "}
                <a
                  href={WA_AGREEMENT_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2"
                >
                  Nous demander
                </a>
                .
              </li>
              <li>
                Une fois l’immatriculation déposée, les frais Companies House de
                £100 ne sont pas remboursables.
              </li>
              <li>
                Les banques et prestataires de paiement décident de manière
                indépendante ; aucune ouverture de compte ne peut être garantie.
              </li>
              <li>
                Nous acceptons uniquement les passeports pour les vérifications
                d’identité, accompagnés d’un justificatif de domicile de moins
                de trois mois.
              </li>
              <li>Vos droits légaux de consommateur restent inchangés.</li>
            </ol>
          </CardContent>
        </Card>
      </Section>

      {/* 11. Reviews */}
      <ReviewsSection surface="white" divider />

      {/* 12. FAQ */}
      <Section id="faq" surface="ivory" divider>
        <div className="flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">FAQ</span>
              <Heading as="h2" variant="headline-lg">
                Création de LLP : vos questions fréquentes.
              </Heading>
            </div>
            <Accordion type="single" collapsible defaultValue="faq-0">
              {LLP_FAQS_FR.map((item, idx) => (
                <AccordionItem key={item.q} value={`faq-${idx}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="flex justify-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={WA_ASK_FR} target="_blank" rel="noopener noreferrer">
                <MessageCircle strokeWidth={1.75} />
                <span>Posez votre question</span>
                <ArrowRight strokeWidth={1.75} />
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* 13. Closing CTA */}
      <Section surface="forest">
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center">
          <BrandLogo variant="gold-mark" size={52} wordmark="" />
          <Heading as="h2" variant="headline-lg">
            Immatriculez votre LLP britannique avec une équipe qui s’occupe de
            tout.
          </Heading>
          <Text className="text-foreground/85">
            Dès £199, frais Companies House inclus, sans TVA. Pour les associés
            au Royaume-Uni et à l’étranger.
          </Text>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#packages">
                Créer ma LLP
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={WA_ASK_FR} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" strokeWidth={1.75} />
                Nous contacter
              </a>
            </Button>
          </div>
          <p className="text-xs text-foreground/70">
            Seven Oak Prestige Ltd est une société britannique immatriculée en
            Angleterre et au Pays de Galles, n° 16903092. Nous ne sommes ni
            Companies House ni un organisme gouvernemental.
          </p>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
