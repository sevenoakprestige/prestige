"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  BrandIcon,
  BrandLogo,
  Heading,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { FilingStampAnimation } from "@/components/ds/TrustAnimations";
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
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import {
  CS_CH_FEE,
  CS_EXPRESS_PRICE,
  CS_IDV_PRICE,
  CS_PAGE_URL,
  CS_STANDARD_PRICE,
  GOOGLE_REVIEWS_URL,
} from "./cs-data";

type Speed = "standard" | "express";

type DueState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "notfound" }
  | {
      kind: "inactive";
      name: string;
      number: string;
      companyStatus: string;
    }
  | {
      kind: "active-nodue";
      name: string;
    }
  | {
      kind: "active-due";
      name: string;
      dueFormatted: string;
      days: number;
      overdue: boolean;
      strikeOff: boolean;
    };

const WA_ASK = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, je dois déposer mon Confirmation Statement.\nNom de la société : \nNuméro de société : \nMa question : "
);
const WA_OVERDUE = buildWhatsAppUrl(
  "Bonjour l'équipe Seven Oak Prestige, mon Confirmation Statement est en retard.\nNom de la société : \nNuméro de société : "
);

const HERO_BENEFITS_FR = [
  "Frais Companies House de £50 inclus",
  "Déposé sous 3 jours ouvrés, ou 1 jour ouvré en Express",
  "Pour sociétés Limited et LLP, y compris dormantes",
  "Vérification d'identité des dirigeants contrôlée",
  "Rien n'est déposé avant votre validation",
  "Confirmation et prochaine échéance par e-mail",
] as const;

const KEY_FACTS_FR = [
  {
    value: "£100",
    label: "frais de £50 inclus, sans TVA",
  },
  {
    value: "3 jours",
    label: "dépôt standard",
  },
  {
    value: "1 jour",
    label: "dépôt Express, £140",
  },
] as const;

const INCLUDED_ITEMS_FR = [
  "Frais de dépôt Companies House de £50",
  "Vérification de votre fiche au registre public",
  "Mise à jour des codes SIC, actionnaires et capital social",
  "Confirmation de l'adresse e-mail enregistrée et de l'activité licite",
  "Contrôle du statut de vérification d'identité de chaque dirigeant et PSC",
  "Dépôt de la déclaration (formulaire CS01, ou LL CS01 pour une LLP)",
  "Copie déposée et prochaine échéance envoyées par e-mail",
] as const;

const RISK_ITEMS_FR = [
  {
    bold: "Amendes pouvant atteindre £5,000",
    rest: ", et pénalité financière possible de Companies House.",
  },
  {
    bold: "Votre société peut être radiée",
    rest: " du registre de Companies House et dissoute.",
  },
  {
    bold: "Tous les actifs de la société",
    rest: ", y compris les fonds sur son compte bancaire, reviennent à la Couronne après dissolution.",
  },
  {
    bold: "Les banques peuvent geler ou fermer le compte",
    rest: " d'une société en procédure de radiation.",
  },
  {
    bold: "L'absence de dépôt est une infraction",
    rest: " imputable à la société et à ses dirigeants.",
  },
] as const;

const HOW_IT_WORKS_FR = [
  {
    step: "1",
    title: "Commandez en ligne",
    body: "Choisissez Standard ou Express et réglez en toute sécurité. Aucun compte à créer.",
  },
  {
    step: "2",
    title: "Envoyez vos codes",
    body: "Vous recevez immédiatement un court questionnaire : code d'authentification, code personnel de chaque dirigeant et changements éventuels.",
  },
  {
    step: "3",
    title: "Vérifiez et approuvez",
    body: "Nous préparons la déclaration à partir du registre en direct et vous l'envoyons pour validation.",
  },
  {
    step: "4",
    title: "Nous déposons",
    body: "Nous transmettons votre Confirmation Statement (CS01 ou LL CS01) sous 3 jours ouvrés, ou 1 jour ouvré en Express.",
  },
  {
    step: "5",
    title: "Confirmation par e-mail",
    body: "Dès l'acceptation par Companies House, nous vous envoyons la preuve de dépôt et la prochaine date d'échéance.",
  },
] as const;

const ACCOUNTING_ITEMS_FR = [
  "Comptes annuels statutaires",
  "Déclaration Corporation Tax (CT600)",
  "Confirmation Statement, frais inclus",
  "Coordination des échéances",
] as const;

const CS_FAQS_FR = [
  {
    q: "Que vous faut-il pour déposer ma déclaration ?",
    a: "Deux codes. Premièrement, le code d'authentification de votre société (6 caractères envoyé par Companies House au siège social). Deuxièmement, un code personnel pour chaque dirigeant, obtenu après vérification d'identité auprès de Companies House. Si le code d'authentification est perdu, nous en demandons un nouveau. Si un dirigeant n'a pas de code personnel, il peut vérifier son identité via notre service pour £74.",
  },
  {
    q: "Qu'est-ce qu'un Confirmation Statement ?",
    a: "C'est la vérification annuelle confirmant que les informations détenues par Companies House sur votre société sont exactes : siège social, dirigeants, bénéficiaires effectifs (PSC), actionnaires, capital social et codes d'activité (SIC). Toute société britannique (Limited ou LLP) doit en déposer un au moins tous les 12 mois, même si rien n'a changé.",
  },
  {
    q: "Quand mon Confirmation Statement est-il dû ?",
    a: "Votre période de révision dure 12 mois à compter de la constitution ou de la dernière déclaration. Vous disposez ensuite de 14 jours pour déposer. Saisissez votre numéro de société dans le vérificateur en haut de page pour voir votre échéance exacte.",
  },
  {
    q: "Que se passe-t-il en cas de retard ?",
    a: "Companies House peut infliger une pénalité financière et des amendes allant jusqu'à £5,000 s'appliquent. Le défaut de dépôt est aussi une infraction pouvant mener à la radiation et à la dissolution de la société. Les actifs d'une société dissoute, y compris sa trésorerie bancaire, reviennent à la Couronne. En cas de retard, choisissez Express pour un dépôt sous 1 jour ouvré.",
  },
  {
    q: "Une société dormante ou une LLP doit-elle en déposer un ?",
    a: "Oui. Les sociétés dormantes, sans activité et les LLP doivent toutes déposer un Confirmation Statement chaque année et régler les £50 de frais Companies House. Les LLP utilisent le formulaire LL CS01 et confirment leurs membres plutôt que dirigeants et actionnaires ; nous gérons les deux.",
  },
  {
    q: "Que faire si j'ai perdu mon code d'authentification ?",
    a: "Nous en demandons un nouveau pour vous. Companies House l'envoie par courrier à votre siège social, ce qui prend généralement environ cinq jours ouvrés.",
  },
  {
    q: "Quels éléments peuvent être mis à jour dans cette déclaration ?",
    a: "Les codes d'activité (SIC), la répartition de l'actionnariat et l'état du capital social sont mis à jour directement dans le Confirmation Statement. L'ajout ou le départ d'un dirigeant, ou un changement de siège social, nécessite un dépôt distinct : nous vous signalons ces cas avant l'envoi.",
  },
  {
    q: "Nos dirigeants doivent-ils vérifier leur identité ?",
    a: "Oui. Companies House exige désormais que chaque dirigeant et bénéficiaire effectif (PSC) ait vérifié son identité et dispose d'un code personnel. Nous vérifions le statut de chacun lors de la préparation. Ceux qui n'ont pas encore de code peuvent passer par nous pour £74, sans utiliser l'application GOV.UK.",
  },
  {
    q: "Sous quel délai la déclaration est-elle déposée ?",
    a: "Standard : sous 3 jours ouvrés après réception de vos informations complètes. Express : sous un jour ouvré. Companies House accepte généralement le dépôt le jour même, et nous vous envoyons la confirmation ainsi que la prochaine échéance.",
  },
  {
    q: "Les frais Companies House sont-ils inclus ?",
    a: "Oui. Les £50 de frais de dépôt Companies House sont inclus dans les deux tarifs, sans TVA ajoutée.",
  },
] as const;

const CROSS_SELL_FR = [
  {
    title: "Comptes annuels et fiscalité",
    body: "Comptes statutaires, Corporation Tax et dépôts HMRC par notre équipe comptable.",
    price: "À partir de £699 / an",
    href: "/fr/services/uk-accounting-non-residents",
  },
  {
    title: "Siège social à Londres",
    body: "Une adresse officielle britannique pour Companies House, avec courrier numérisé.",
    price: "£59 / an",
    href: "/fr/services/registered-office-service",
  },
  {
    title: "Vérification d'identité",
    body: "Codes personnels pour dirigeants et PSC, sans l'application GOV.UK.",
    price: "£74 par personne",
    href: "/fr/services/companies-house-identity-verification",
  },
] as const;

function buildSchemas() {
  const frUrl = CS_PAGE_URL.replace("/services/", "/fr/services/");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Dépôt du Confirmation Statement (CS01)",
      serviceType: "Dépôt Confirmation Statement (CS01) Companies House",
      url: frUrl,
      description:
        "Nous préparons et déposons votre Confirmation Statement Companies House pour £100, frais de £50 inclus, sans TVA. Déposé sous 3 jours ouvrés, ou le jour ouvré suivant en Express.",
      areaServed: "Worldwide",
      provider: {
        "@type": "Organization",
        name: "Seven Oak Prestige",
        url: "https://www.sevenoakprestige.com/",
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
      offers: [
        {
          "@type": "Offer",
          name: "Standard, déposé sous 3 jours ouvrés",
          price: String(CS_STANDARD_PRICE),
          priceCurrency: "GBP",
        },
        {
          "@type": "Offer",
          name: "Express, déposé sous un jour ouvré",
          price: String(CS_EXPRESS_PRICE),
          priceCurrency: "GBP",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: CS_FAQS_FR.map((item) => ({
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
          item: "https://www.sevenoakprestige.com/fr/#services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Confirmation Statement",
          item: frUrl,
        },
      ],
    },
  ];
}

function normaliseCompanyNumber(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return /^\d{1,7}$/.test(clean) ? clean.padStart(8, "0") : clean;
}

function formatDueDateFr(isoDate: string): string {
  try {
    return new Date(`${isoDate}T00:00:00`).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
}

export default function ConfirmationStatementPageFr() {
  const [speed, setSpeed] = React.useState<Speed>("standard");
  const [isLlp, setIsLlp] = React.useState(false);
  const [idvCount, setIdvCount] = React.useState(0);

  const [lookupInput, setLookupInput] = React.useState("");
  const [dueState, setDueState] = React.useState<DueState>({ kind: "idle" });

  const [coName, setCoName] = React.useState("");
  const [coNum, setCoNum] = React.useState("");
  const [coNameError, setCoNameError] = React.useState("");

  const [payLoading, setPayLoading] = React.useState(false);
  const [payFallbackUrl, setPayFallbackUrl] = React.useState<string | null>(
    null
  );
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  const coNameInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id") ?? "";
    if (params.get("order") === "success" && /^cs_/.test(sessionId)) {
      const timer = window.setTimeout(() => setOrderSuccess(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const basePrice = speed === "express" ? CS_EXPRESS_PRICE : CS_STANDARD_PRICE;
  const totalPrice = basePrice + idvCount * CS_IDV_PRICE;

  const directorPluralLower = isLlp ? "membres" : "dirigeants";
  const directorSingularLower = isLlp ? "membre" : "dirigeant";
  const directorPluralCap = isLlp ? "Membres" : "Dirigeants";

  const totalNote =
    `${speed === "express" ? "Express" : "Standard"}` +
    (idvCount > 0
      ? ` + ${idvCount} vérification${idvCount > 1 ? "s" : ""} d'identité`
      : "") +
    ` · £${CS_CH_FEE} de frais Companies House inclus`;

  function pickSpeedAndScroll(nextSpeed: Speed) {
    setSpeed(nextSpeed);
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleDeadlineCheck() {
    const norm = normaliseCompanyNumber(lookupInput);
    if (!/^[A-Z0-9]{8}$/.test(norm)) {
      setDueState({
        kind: "error",
        message:
          "Veuillez saisir un numéro de société à 8 caractères, par exemple 16903092 ou SC123456.",
      });
      return;
    }

    setDueState({ kind: "loading" });

    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "csdue", number: norm }),
      });
      const json = (await res.json()) as {
        status?: string;
        name?: string;
        type?: string;
        companyStatus?: string;
        statusDetail?: string;
        due?: string;
        overdue?: boolean;
      };

      if (json.status === "notfound") {
        setDueState({ kind: "notfound" });
        return;
      }
      if (json.status !== "ok") {
        throw new Error("Unexpected response");
      }

      const name = String(json.name ?? "");
      setIsLlp(json.type === "llp");
      setCoName(name);
      setCoNum(norm);
      setCoNameError("");

      const companyStatus = String(json.companyStatus ?? "");
      const statusDetail = String(json.statusDetail ?? "");

      if (companyStatus && companyStatus !== "active") {
        setDueState({
          kind: "inactive",
          name,
          number: norm,
          companyStatus,
        });
        return;
      }

      if (!json.due) {
        setDueState({ kind: "active-nodue", name });
        return;
      }

      const today = new Date(new Date().toDateString());
      const dueDate = new Date(`${json.due}T00:00:00`);
      const days = Math.round((dueDate.getTime() - today.getTime()) / 864e5);
      const strikeOff = statusDetail.includes("strike-off");
      const overdue = Boolean(json.overdue) || days < 0;

      setDueState({
        kind: "active-due",
        name,
        dueFormatted: formatDueDateFr(json.due),
        days,
        overdue,
        strikeOff,
      });

      if (overdue || days <= 7 || strikeOff) {
        setSpeed("express");
      } else {
        setSpeed("standard");
      }
    } catch {
      setDueState({
        kind: "error",
        message:
          "Le registre est temporairement inaccessible. Vous pouvez commander malgré tout et nous vérifierons votre échéance.",
      });
    }
  }

  async function handleCheckout() {
    const trimmedName = coName.trim();
    if (!trimmedName) {
      setCoNameError("Veuillez saisir le nom de votre société.");
      coNameInputRef.current?.focus();
      return;
    }
    setCoNameError("");
    setPayFallbackUrl(null);
    setPayLoading(true);

    const normNum = normaliseCompanyNumber(coNum);

    try {
      const win = window as unknown as {
        dataLayer?: Array<Record<string, unknown>>;
      };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: "begin_checkout",
        flow: "confirmation_statement",
        speed,
        value: totalPrice,
        currency: "GBP",
      });
    } catch {
      // ignore analytics errors
    }

    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: "cs",
          speed,
          company: trimmedName,
          number: normNum,
          idv: idvCount,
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
      setPayLoading(false);
      setPayFallbackUrl(
        buildWhatsAppUrl(
          `Bonjour l'équipe Seven Oak Prestige, je souhaite déposer mon Confirmation Statement (${speed}, £${totalPrice}). Société : ${trimmedName}${
            normNum ? ` (${normNum})` : ""
          }.`
        )
      );
    }
  }

  const schemas = React.useMemo(() => buildSchemas(), []);

  const showDueCta = dueState.kind !== "inactive";
  const ctaIsExpress =
    dueState.kind === "active-due" &&
    (dueState.overdue || dueState.days <= 7 || dueState.strikeOff);

  return (
    <main className="w-full overflow-x-clip">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* 1. Hero + Free Deadline Check */}
      <Section surface="forest" id="top">
        <PageBreadcrumb
          surface="forest"
          includeSchema={false}
          className="mb-6"
          items={[
            { label: "Accueil", href: "/fr" },
            { label: "Services", href: "/fr/#services" },
            { label: "Confirmation Statement" },
          ]}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-6">
            <Badge variant="forest">
              Confirmation Statement Companies House (CS01)
            </Badge>

            <Heading as="h1" variant="display-md">
              Dépôt de votre Confirmation Statement.{" "}
              <span className="text-white">Géré pour vous. Seulement £100.</span>
            </Heading>

            <Text variant="body-lg" className="max-w-2xl text-foreground/85">
              Pour les dirigeants résidents et non-résidents. Nous vérifions les
              données de votre société, préparons votre déclaration annuelle et
              la déposons auprès de Companies House. Les £50 de frais officiels
              sont inclus et aucune TVA n&apos;est ajoutée. Dépôt standard sous
              3 jours ouvrés, ou{" "}
              <strong className="font-semibold text-foreground">
                sous un jour ouvré avec Express
              </strong>
              .
            </Text>

            <ul className="grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-2">
              {HERO_BENEFITS_FR.map((benefit) => (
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

          {/* Right: Free Deadline Check Card */}
          <Card
            data-surface="white"
            className="border-border bg-card text-card-foreground shadow-lg"
          >
            <CardHeader className="pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Vérification gratuite
              </span>
              <CardTitle className="font-headline text-2xl text-primary">
                Quelle est votre échéance de dépôt ?
              </CardTitle>
              <CardDescription>
                Saisissez votre numéro de société pour interroger directement le
                registre Companies House.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  id="cn"
                  value={lookupInput}
                  onChange={(e) => setLookupInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      void handleDeadlineCheck();
                    }
                  }}
                  inputMode="text"
                  autoComplete="off"
                  maxLength={10}
                  placeholder="ex. 16903092"
                  aria-label="Saisissez votre numéro de société"
                  className="font-mono uppercase tracking-wide tabular-nums"
                />
                <Button
                  type="button"
                  onClick={() => void handleDeadlineCheck()}
                  disabled={dueState.kind === "loading"}
                  className="shrink-0"
                >
                  <Search className="size-4" strokeWidth={1.75} />
                  Vérifier
                </Button>
              </div>

              <div aria-live="polite" className="min-h-[3.5rem] text-sm">
                {dueState.kind === "idle" && (
                  <p className="text-muted-foreground">
                    Votre date limite provient directement du registre officiel
                    Companies House.
                  </p>
                )}

                {dueState.kind === "loading" && (
                  <p className="text-muted-foreground">
                    Consultation du registre Companies House…
                  </p>
                )}

                {dueState.kind === "error" && (
                  <Alert variant="destructive">
                    <AlertDescription>{dueState.message}</AlertDescription>
                  </Alert>
                )}

                {dueState.kind === "notfound" && (
                  <Alert variant="destructive">
                    <AlertDescription>
                      Aucune société trouvée avec ce numéro. Vérifiez-le et
                      réessayez.
                    </AlertDescription>
                  </Alert>
                )}

                {dueState.kind === "inactive" && (
                  <Alert variant="gold">
                    <AlertTitle className="text-primary">
                      {dueState.name}
                    </AlertTitle>
                    <AlertDescription className="space-y-1">
                      <p className="font-semibold text-foreground">
                        {dueState.companyStatus === "dissolved"
                          ? "Cette société est dissoute"
                          : `Statut : ${dueState.companyStatus.replace(/-/g, " ")}`}
                      </p>
                      <p>
                        Un Confirmation Statement ne peut pas être déposé de
                        manière habituelle.{" "}
                        <a
                          href={buildWhatsAppUrl(
                            `Bonjour l'équipe Seven Oak Prestige, ma société ${dueState.name} (${dueState.number}) apparaît comme ${dueState.companyStatus.replace(/-/g, " ")} sur Companies House. Que peut-on faire ?`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-primary underline underline-offset-4"
                        >
                          Écrivez-nous pour être conseillé
                        </a>
                        .
                      </p>
                    </AlertDescription>
                  </Alert>
                )}

                {dueState.kind === "active-nodue" && (
                  <div className="rounded-lg border border-border bg-secondary/60 p-3">
                    <p className="font-semibold text-primary">
                      {dueState.name}
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      Companies House n&apos;affiche aucune échéance de
                      Confirmation Statement pour cette société. Contactez-nous
                      en cas de doute.
                    </p>
                  </div>
                )}

                {dueState.kind === "active-due" && (
                  <div className="rounded-lg border border-primary/30 bg-secondary/60 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {dueState.name}
                    </p>
                    <p className="mt-1 font-mono text-title-lg font-semibold tabular-nums text-primary">
                      Échéance le {dueState.dueFormatted}
                    </p>
                    {dueState.strikeOff ? (
                      <p className="mt-1 font-medium text-destructive">
                        Companies House a proposé la radiation de cette société.
                        Déposez immédiatement avec Express.
                      </p>
                    ) : dueState.overdue ? (
                      <p className="mt-1 font-medium text-destructive">
                        En retard. Déposez maintenant pour protéger votre
                        société.
                      </p>
                    ) : dueState.days <= 7 ? (
                      <p className="mt-1 font-medium text-destructive">
                        Échéance dans {dueState.days} jour
                        {dueState.days === 1 ? "" : "s"}. Express recommandé.
                      </p>
                    ) : (
                      <p className="mt-1 text-muted-foreground">
                        Échéance dans {dueState.days} jours.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {showDueCta && (
                <Button asChild size="lg" className="w-full">
                  <a href="#order">
                    {ctaIsExpress
                      ? `Déposer en Express · £${CS_EXPRESS_PRICE}`
                      : `Déposer ma déclaration · £${CS_STANDARD_PRICE}`}
                    <ArrowRight className="size-4" strokeWidth={1.75} />
                  </a>
                </Button>
              )}

              <div className="space-y-1.5 pt-1 text-center text-xs text-muted-foreground">
                <p>
                  Il vous faudra votre{" "}
                  <a
                    href="#need"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    code d&apos;authentification et les codes personnels des{" "}
                    {directorPluralLower}
                  </a>
                  .
                </p>
                <p>
                  En retard ou échéance cette semaine ?{" "}
                  <button
                    type="button"
                    onClick={() => pickSpeedAndScroll("express")}
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Express, déposé sous un jour ouvré
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 2. Key Facts Strip */}
      <Section surface="ivory" className="py-6 md:py-8" aria-label="Chiffres clés">
        <div className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {KEY_FACTS_FR.map((fact) => (
            <div
              key={fact.value}
              className="flex flex-col items-start gap-1 px-4 py-3 first:pl-0 md:px-6"
            >
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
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
              <ArrowRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </Section>

      {/* 3. Prices & Order Form */}
      <Section surface="white" id="order">
        <SectionHeader
          eyebrow="Tarifs"
          title="Choisissez le délai de dépôt souhaité."
          description="Les deux tarifs incluent les £50 de frais Companies House. Sans TVA ajoutée, sans frais cachés."
          className="mb-8"
        />

        <FilingStampAnimation locale="fr" variant="cs" className="mb-8" />

        {orderSuccess && (
          <Alert variant="forest" className="mb-6">
            <CheckCircle2 className="size-4 text-primary" />
            <AlertTitle>Merci pour votre commande.</AlertTitle>
            <AlertDescription>
              Stripe vous envoie votre reçu par e-mail. Votre questionnaire est
              en route vers votre boîte de réception.
            </AlertDescription>
          </Alert>
        )}

        <RadioGroup
          value={speed}
          onValueChange={(value) => setSpeed(value as Speed)}
          className="mb-6 grid gap-4 md:grid-cols-2"
        >
          <label
            htmlFor="speed-standard"
            className={cn(
              "relative flex cursor-pointer items-start gap-4 rounded-xl border bg-card p-6 transition-colors",
              speed === "standard"
                ? "border-2 border-primary shadow-sm"
                : "border-border hover:border-primary/50"
            )}
          >
            <RadioGroupItem
              id="speed-standard"
              value="standard"
              className="mt-1"
            />
            <div className="space-y-1">
              <div className="font-headline text-xl font-semibold text-primary">
                Standard
              </div>
              <div className="font-mono text-3xl font-semibold tabular-nums text-primary">
                £{CS_STANDARD_PRICE}
              </div>
              <p className="text-sm text-muted-foreground">
                Déposé sous 3 jours ouvrés après réception de vos informations.
              </p>
            </div>
          </label>

          <label
            htmlFor="speed-express"
            className={cn(
              "relative flex cursor-pointer items-start gap-4 rounded-xl border bg-card p-6 transition-colors",
              speed === "express"
                ? "border-2 border-primary shadow-sm"
                : "border-border hover:border-primary/50"
            )}
          >
            <Badge
              variant="forest"
              className="absolute -top-2.5 right-5"
            >
              Urgent ou en retard
            </Badge>
            <RadioGroupItem
              id="speed-express"
              value="express"
              className="mt-1"
            />
            <div className="space-y-1">
              <div className="font-headline text-xl font-semibold text-primary">
                Express
              </div>
              <div className="font-mono text-3xl font-semibold tabular-nums text-primary">
                £{CS_EXPRESS_PRICE}
              </div>
              <p className="text-sm text-muted-foreground">
                Déposé sous un jour ouvré après réception de vos informations.
              </p>
            </div>
          </label>
        </RadioGroup>

        {/* Two things we need */}
        <Card
          id="need"
          className="mb-6 border-border border-l-4 border-l-gold bg-card"
        >
          <CardHeader className="pb-4">
            <CardTitle className="font-headline text-xl text-primary">
              Les deux éléments nécessaires au dépôt
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-3.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-white">
                1
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold text-primary">
                  Votre code d&apos;authentification
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Le code à 6 caractères envoyé par Companies House à votre
                  siège social lors de la création. Perdu ? Nous en demandons un
                  nouveau ; il arrive par courrier en environ 5 jours ouvrés.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-white">
                2
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold text-primary">
                  Un code personnel pour chaque {directorSingularLower}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Le code à 11 caractères attribué à chaque{" "}
                  {directorSingularLower} après vérification d&apos;identité
                  auprès de Companies House. Pas encore de code ? Ajoutez la
                  vérification ci-dessous, £{CS_IDV_PRICE} par personne, sans
                  l&apos;application GOV.UK.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Fields */}
        <Card className="border-border bg-card">
          <CardContent className="grid gap-5 p-6 md:grid-cols-3">
            <FormField
              id="coName"
              label="Nom de la société"
              error={coNameError || undefined}
            >
              <Input
                ref={coNameInputRef}
                id="coName"
                value={coName}
                onChange={(e) => {
                  setCoName(e.target.value);
                  if (coNameError) setCoNameError("");
                }}
                maxLength={160}
                autoComplete="organization"
                placeholder="Nom de votre société"
              />
            </FormField>

            <FormField
              id="coNum"
              label="Numéro de société"
              hint="Facultatif. Accélère le traitement."
            >
              <Input
                id="coNum"
                value={coNum}
                onChange={(e) => setCoNum(e.target.value)}
                maxLength={10}
                autoComplete="off"
                placeholder="ex. 16903092"
                className="font-mono uppercase tabular-nums"
              />
            </FormField>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">
                {directorPluralCap} sans code personnel
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Moins de personnes"
                  onClick={() => setIdvCount((c) => Math.max(0, c - 1))}
                  disabled={idvCount === 0}
                  className="size-10 rounded-full"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </Button>
                <output
                  id="idvQ"
                  className="min-w-[96px] text-center font-mono text-sm font-semibold tabular-nums text-primary"
                >
                  {idvCount === 0
                    ? "Aucun"
                    : idvCount === 1
                    ? "1 personne"
                    : `${idvCount} personnes`}
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Plus de personnes"
                  onClick={() => setIdvCount((c) => Math.min(6, c + 1))}
                  disabled={idvCount === 6}
                  className="size-10 rounded-full"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                £{CS_IDV_PRICE} chacun, sans l&apos;app GOV.UK. Un doute ?
                Laissez sur Aucun, nous vérifions pour vous.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Forest Green Paybar */}
        <div
          data-surface="forest"
          className="mt-5 flex flex-col justify-between gap-5 rounded-xl bg-background p-6 text-foreground sm:flex-row sm:items-center"
        >
          <div className="space-y-1">
            <span className="text-xs font-medium uppercase tracking-wider text-foreground/75">
              Votre total
            </span>
            <div className="font-mono text-display-md-mobile font-semibold tabular-nums text-foreground">
              £{totalPrice}
            </div>
            <p className="text-sm text-foreground/85">{totalNote}</p>
          </div>
          <Button
            type="button"
            size="lg"
            onClick={() => void handleCheckout()}
            disabled={payLoading}
            className="min-w-[240px]"
          >
            {payLoading
              ? "Ouverture du paiement sécurisé…"
              : `Payer en ligne · £${totalPrice}`}
            {!payLoading && <ArrowRight className="size-4" strokeWidth={1.75} />}
          </Button>
        </div>

        {payFallbackUrl && (
          <Alert variant="destructive" className="mt-4">
            <AlertDescription>
              Le paiement sécurisé n&apos;a pas pu s&apos;ouvrir.{" "}
              <a
                href={payFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                Commander sur WhatsApp
              </a>
              .
            </AlertDescription>
          </Alert>
        )}

        <PaymentLogos variant="light" locale="fr" className="mt-5" />

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Après le paiement, nous vous envoyons un court questionnaire. Rien
          n&apos;est déposé avant votre validation.{" "}
          <a
            href={WA_ASK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Des questions ? Écrivez-nous
          </a>
        </p>
      </Section>

      {/* 4. What it is */}
      <Section surface="ivory" id="what">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="space-y-5">
            <SectionHeader
              eyebrow="En quoi ça consiste"
              title="Qu'est-ce qu'un Confirmation Statement ?"
              className="mb-0"
            />
            <Text className="text-muted-foreground">
              Le Confirmation Statement est la déclaration annuelle confirmant
              que les informations enregistrées par Companies House sur votre
              société sont exactes. Toute société britannique (Limited ou LLP)
              doit en déposer un au moins tous les 12 mois,{" "}
              <strong className="font-semibold text-foreground">
                même si rien n&apos;a changé
              </strong>{" "}
              et même si la société est dormante.
            </Text>
            <Text className="text-muted-foreground">
              Il a remplacé l&apos;annual return en 2016. Il couvre votre siège
              social, vos dirigeants, vos bénéficiaires effectifs (PSC), vos
              actionnaires, votre capital social et votre activité, et confirme
              également votre adresse e-mail enregistrée et le caractère licite
              des activités.
            </Text>
            <Text className="text-foreground">
              <strong className="font-semibold">Échéance :</strong> 14 jours
              après la fin de votre période de révision de 12 mois.
            </Text>

            <Alert variant="destructive" id="risk" className="mt-4">
              <AlertTriangle className="size-4" />
              <AlertTitle className="font-headline text-lg">
                Que se passe-t-il en cas de non-dépôt ?
              </AlertTitle>
              <AlertDescription className="space-y-3 pt-1">
                <p>
                  Manquer la date limite est plus grave que ne le pensent de
                  nombreux dirigeants :
                </p>
                <ul className="list-disc space-y-1.5 pl-5 text-sm">
                  {RISK_ITEMS_FR.map((item) => (
                    <li key={item.bold}>
                      <strong className="font-semibold">{item.bold}</strong>
                      {item.rest}
                    </li>
                  ))}
                </ul>
                <p className="pt-1">
                  <button
                    type="button"
                    onClick={() => pickSpeedAndScroll("express")}
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"
                  >
                    En retard ? Choisissez Express, déposé sous un jour ouvré
                    <ArrowRight className="size-3.5" strokeWidth={1.75} />
                  </button>
                </p>
              </AlertDescription>
            </Alert>
          </div>

          <Card className="border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                Ce que comprennent nos £{CS_STANDARD_PRICE}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {INCLUDED_ITEMS_FR.map((item) => (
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
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 5. How it works */}
      <Section surface="white" id="how">
        <SectionHeader
          eyebrow="Comment ça marche"
          title="De la commande au dépôt en cinq étapes. Environ cinq minutes de votre temps."
          className="mb-8"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_FR.map((item) => (
            <Card key={item.step} className="border-border bg-card">
              <CardContent className="space-y-2 p-5">
                <span className="font-mono text-2xl font-semibold tabular-nums text-primary">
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

      {/* 6. Complete annual compliance */}
      <Section surface="ivory" className="pb-6 md:pb-8">
        <div
          data-surface="forest"
          className="grid items-center gap-8 rounded-2xl bg-background p-8 text-foreground lg:grid-cols-2 lg:p-10"
        >
          <div className="space-y-4">
            <Badge variant="forest">Conformité annuelle complète</Badge>
            <Heading as="h2" variant="headline-lg">
              Besoin de vos comptes annuels également ?
            </Heading>
            <Text className="text-foreground/85">
              Notre forfait comptable Essential couvre vos comptes annuels, la
              déclaration Corporation Tax et un Confirmation Statement par an,
              frais Companies House inclus. Une seule équipe pour toutes vos
              échéances.
            </Text>
            <div className="pt-1">
              <Button asChild size="lg">
                <Link href="/fr/services/uk-accounting-non-residents">
                  Voir les forfaits comptables
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-primary/30/35 bg-foreground/5 p-6">
            <ul className="divide-y divide-foreground/15 text-sm">
              {ACCOUNTING_ITEMS_FR.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0"
                >
                  <span className="text-foreground/90">{item}</span>
                  <Check
                    className="size-4 shrink-0 text-white"
                    strokeWidth={1.75}
                  />
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 pt-3 font-semibold">
                <span className="text-white">Forfait Essential</span>
                <span className="font-mono text-base tabular-nums text-white">
                  dès £699 / an
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 7. IDV Banner */}
      <Section surface="white" className="py-10 md:py-12">
        <Card className="border-border border-l-4 border-l-gold bg-card">
          <CardContent className="flex flex-col items-start gap-6 p-6 md:flex-row md:items-center">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="size-7" strokeWidth={1.75} />
            </div>
            <div className="flex-1 space-y-1.5">
              <h3 className="font-headline text-xl font-semibold text-primary">
                Dirigeants sans code personnel ? Nous nous en occupons.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Companies House attend désormais de chaque dirigeant et
                bénéficiaire effectif qu&apos;il ait vérifié son identité. Si
                une personne n&apos;a pas encore de code personnel, elle peut
                vérifier son identité via notre service : un lien sécurisé, un
                passeport avec ou sans puce, et un selfie. Les codes arrivent
                souvent en quelques minutes, généralement sous un jour ouvré.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/fr/services/companies-house-identity-verification">
                Comment ça marche
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </Section>

      {/* 8. Reviews */}
      <ReviewsSection surface="ivory" divider />

      {/* 9. FAQ */}
      <Section id="faq" surface="white" divider>
        <div className="flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">FAQ</span>
              <Heading as="h2" variant="headline-lg">
                Confirmation Statement : vos questions fréquentes.
              </Heading>
              <p className="pt-2 text-sm text-muted-foreground">
                Code d&apos;authentification perdu ? Consultez notre guide :{" "}
                <Link
                  href="/fr/blog/companies-house-authentication-code-lost-request"
                  className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  comment demander un nouveau code d&apos;authentification
                  Companies House
                </Link>
                .
              </p>
            </div>
            <Accordion type="single" collapsible defaultValue="faq-0">
              {CS_FAQS_FR.map((item, idx) => (
                <AccordionItem key={item.q} value={`faq-${idx}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="flex justify-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={WA_ASK} target="_blank" rel="noopener noreferrer">
                <MessageCircle strokeWidth={1.75} />
                <span>Poser votre question</span>
                <ArrowRight strokeWidth={1.75} />
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* 10. Cross-sell */}
      <Section surface="ivory">
        <SectionHeader
          eyebrow="Rester en règle toute l'année"
          title="Autres obligations de votre société."
          className="mb-8"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CROSS_SELL_FR.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <h3 className="font-serif text-lg font-semibold text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-sm font-semibold tabular-nums text-primary">
                {item.price}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 11. Closing CTA */}
      <Section surface="forest">
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center">
          <BrandLogo variant="gold-mark" size={48} wordmark="" />
          <Heading as="h2" variant="headline-lg">
            Déposez votre Confirmation Statement correctement et à temps.
          </Heading>
          <Text className="text-foreground/85">
            £100 incluant les £50 de frais Companies House, sans TVA. Dépôt
            Express sous un jour ouvré pour £140.
          </Text>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#order">
                Déposer ma déclaration
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={WA_OVERDUE} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" strokeWidth={1.75} />
                En retard ? Écrivez-nous
              </a>
            </Button>
          </div>
          <p className="text-xs text-foreground/70">
            Seven Oak Prestige Ltd est une société britannique enregistrée en
            Angleterre et au Pays de Galles, n° 16903092. Nous ne sommes pas
            Companies House ni un organisme gouvernemental.
          </p>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
