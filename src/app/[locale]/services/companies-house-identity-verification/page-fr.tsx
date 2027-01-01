"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Globe2,
  KeyRound,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Star,
  UserCheck,
  Users,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { BrandIcon, Heading, Section, SectionHeader, Text } from "@/components/ds";
import { IdentityVerifyAnimation } from "@/components/ds/TrustAnimations";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import { PaymentLogos } from "@/components/home/PaymentLogos";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  GOOGLE_REVIEWS_URL,
  IDV_BLACK_REGEX,
  IDV_CHECKOUT_URL,
  IDV_COUNTRIES,
  IDV_GREY_REGEX,
  IDV_PRICE,
  IDV_PRICE_NUM,
} from "./idv-data";

export const PRICE = IDV_PRICE;
export const CHECKOUT = IDV_CHECKOUT_URL;

const IDV_PAGE_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/companies-house-identity-verification";

const ROLES = [
  "Dirigeant",
  "PSC / propriétaire",
  "Membre de LLP",
  "Pas sûr",
] as const;

const HERO_BENEFITS = [
  "Sans application GOV.UK ni compte One Login",
  "Documents vérifiés avant de commencer",
  "Conçu pour les dirigeants vivant à l’étranger",
  "Souvent en quelques minutes, généralement sous un jour ouvrable",
  "Accompagnement d’un conseiller par WhatsApp et e-mail",
  "Passeport sans puce ? Aucun problème",
] as const;

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: FileCheck2,
    title: "Commande et pré-vérification",
    body: "Commandez en deux minutes. Nous confirmons les informations et les documents de chaque personne avant le début de la vérification, afin d’éviter toute erreur dès le départ.",
  },
  {
    step: "02",
    icon: Smartphone,
    title: "Vérifiez sur votre téléphone",
    body: "Chaque personne reçoit un e-mail de vérification sécurisé de notre partenaire ACSP. Vérifiez vos spams. Scannez votre passeport et prenez un selfie, où que vous soyez dans le monde.",
  },
  {
    step: "03",
    icon: KeyRound,
    title: "Recevez votre code",
    body: "Companies House vous envoie par e-mail votre code personnel de 11 caractères. Nous vous montrons comment le lier à chaque fonction que vous occupez et restons disponibles jusqu’à la finalisation.",
  },
] as const;

const IDV_COMPARISON_ROWS_FR = [
  {
    label: "Application ou compte One Login",
    gov: "Requis",
    typical: "Non requis",
    sevenOak: "Non requis",
  },
  {
    label: "Passeport sans puce",
    gov: "L’application lit la puce, donc échoue souvent",
    typical: "Variable",
    sevenOak: "Accepté, sans difficulté",
  },
  {
    label: "Résidence hors du Royaume-Uni",
    gov: "Possible, mais beaucoup restent bloqués",
    typical: "Souvent réservé aux résidents UK, ou plus cher",
    sevenOak: "Conçu pour les non-résidents",
  },
  {
    label: "Documents vérifiés au préalable",
    gov: "Non",
    typical: "Rarement",
    sevenOak: "Oui, avant de commencer",
  },
  {
    label: "En cas d’échec de la vérification",
    gov: "Vous devez résoudre le problème seul",
    typical: "Support par e-mail",
    sevenOak: "Un conseiller explique ce qu’il faut corriger",
  },
  {
    label: "Lier votre code à chaque fonction",
    gov: "En autonomie",
    typical: "Généralement non inclus",
    sevenOak: "Nous vous guidons, rôle par rôle",
  },
  {
    label: "Support",
    gov: "Guide en ligne",
    typical: "E-mail",
    sevenOak: "WhatsApp et e-mail",
  },
] as const;

const IDV_REVIEWS_FR = [
  {
    initials: "R",
    name: "Raphael",
    role: "Fondateur basé hors du Royaume-Uni",
    quote:
      "Je suis basé dans un autre pays et j’avais besoin d’immatriculer ma startup à Londres ; toute l’expérience a été d’une fluidité remarquable.",
  },
  {
    initials: "PP",
    name: "Pooja P.",
    role: "Première création d’entreprise",
    quote:
      "Très professionnels, disponibles sur les fuseaux horaires IST et BST. Il suffit d’un message en cas d’urgence.",
  },
  {
    initials: "SS",
    name: "Safaat S.",
    role: "Entrepreneur basé au Bangladesh",
    quote:
      "Créer une société britannique depuis l’étranger peut sembler complexe, mais leur équipe a tout rendu simple et facile à comprendre.",
  },
] as const;

const IDV_FAQS_FR = [
  {
    q: "Qu’est-ce qu’un code personnel Companies House ?",
    a: "C’est un code de 11 caractères composé de lettres et de chiffres que Companies House délivre une fois votre identité vérifiée. Il vous appartient, et non à une société, et vous utilisez le même code pour toutes vos sociétés et fonctions.",
  },
  {
    q: "Qui doit vérifier son identité ?",
    a: "Chaque dirigeant (director), personne ayant un contrôle significatif (PSC) et membre de LLP doit vérifier son identité auprès de Companies House. Les exigences pour les personnes effectuant des dépôts au nom des sociétés sont introduites séparément. Votre échéance pour chaque rôle figure sur le registre de Companies House. Envoyez-nous votre numéro de société et nous la vérifierons pour vous.",
  },
  {
    q: "Ai-je besoin de l’application GOV.UK ou d’un compte One Login ?",
    a: "Non. Vous pouvez vérifier votre identité via un prestataire de services aux entreprises autorisé (Authorised Corporate Service Provider — ACSP). Nous organisons la vérification via un ACSP enregistré auprès de Companies House, vous n’avez donc besoin ni de l’application GOV.UK ID Check ni d’un compte One Login.",
  },
  {
    q: "Mon passeport n’a pas de puce. Puis-je quand même vérifier mon identité ?",
    a: "Oui. L’application GOV.UK ID Check lit la puce de votre passeport, ce qui fait souvent échouer les passeports sans puce. Notre parcours ACSP ne nécessite pas de puce : un passeport valide sans puce ne pose aucun problème.",
  },
  {
    q: "Je vis hors du Royaume-Uni. Puis-je quand même vérifier mon identité ?",
    a: "Oui. La plupart de nos clients résident à l’étranger. Vous avez besoin d’un passeport en cours de validité et d’un justificatif de domicile. Les fondateurs de tous les pays sont les bienvenus, sous réserve de nos contrôles de conformité.",
  },
  {
    q: "De quels documents ai-je besoin ?",
    a: "Un passeport valide (les cartes nationales d’identité ne sont pas acceptées pour notre service) et un justificatif de domicile résidentiel à votre nom, datant de moins de trois mois, tel qu’une facture d’énergie ou un relevé bancaire.",
  },
  {
    q: "Combien de temps cela prend-il ?",
    a: "Souvent en quelques minutes, et généralement sous un jour ouvrable après la soumission de vos informations. Des vérifications supplémentaires ou une nouvelle tentative peuvent prendre plus de temps.",
  },
  {
    q: "Qui envoie l’e-mail de vérification ?",
    a: "Notre partenaire de vérification ACSP. Après votre commande, chaque personne reçoit un e-mail de vérification personnel et sécurisé ; demandez-leur de vérifier leur boîte de réception et leurs spams. Companies House envoie ensuite le code personnel directement par e-mail.",
  },
  {
    q: "Que faire si ma vérification échoue ou si j’ai déjà échoué sur GOV.UK ?",
    a: "Dites-nous ce qui s’est passé. Nous examinons le problème, expliquons ce qu’il faut corriger (par exemple un nom ou une date de naissance qui ne correspond pas au registre Companies House) et vous guidons pour la tentative suivante.",
  },
  {
    q: "Les dirigeants et les PSC ont-ils besoin de codes distincts ?",
    a: "Non. Un seul code personnel couvre l’ensemble de vos fonctions. Vous liez le même code à chaque rôle que vous occupez, et nous vous montrons comment procéder pour chaque société.",
  },
  {
    q: "Pourquoi payer £74 alors que GOV.UK est gratuit ?",
    a: "La voie GOV.UK est gratuite et convient très bien à de nombreux résidents britanniques. Nos clients nous choisissent lorsqu’ils vivent à l’étranger, n’ont pas de documents UK, ne peuvent pas utiliser l’application ou ont déjà été bloqués. Vous bénéficiez d’une pré-vérification des documents, d’un lien sécurisé qui évite l’application et d’un conseiller jusqu’à la réception de votre code.",
  },
  {
    q: "Est-ce la même chose que les contrôles KYC pour la création d’une société ?",
    a: "Non. La vérification d’identité légale vous permet d’obtenir votre code personnel Companies House. Nos contrôles KYC sont des vérifications distinctes de lutte contre le blanchiment que nous effectuons avant de travailler avec tout client. Vous créez une nouvelle société avec nous ? L’assistance à la vérification d’identité est incluse dans notre forfait Elite.",
  },
] as const;

const WA_GENERAL = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, j’ai besoin de mon code personnel Companies House.\nRôle (dirigeant / PSC / membre de LLP) : \nPays de résidence : \nMa question : "
);
const WA_STUCK = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, ma vérification d’identité GOV.UK n’a pas fonctionné. Pouvez-vous m’aider à obtenir mon code personnel Companies House ?\nPays de résidence : \nCe qui n’a pas fonctionné : "
);
const WA_DUE_DATE = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, pouvez-vous vérifier la date limite de ma vérification d’identité ?\nNuméro de société : \nMon rôle : "
);
const WA_EXISTING_CODE = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, j’ai déjà mon code personnel Companies House. Pouvez-vous m’aider à le lier à mon rôle ?"
);
const WA_NO_PASSPORT = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je n’ai pas de passeport. Pouvez-vous quand même m’aider pour mon code personnel Companies House ?"
);
const WA_PAID = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je viens de régler la vérification d’identité."
);

type ExistingCodeAnswer = "" | "no" | "yes" | "unsure";
type YesNoAnswer = "" | "yes" | "no";

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Vérification d’identité Companies House et assistance au code personnel",
      serviceType: "Companies House identity verification",
      url: IDV_PAGE_URL_FR,
      description:
        "Obtenez votre code personnel Companies House sans l’application GOV.UK, même si votre passeport n’a pas de puce. Pré-vérification des documents, lien sécurisé et accompagnement d’un conseiller jusqu’à réception du code. Non-résidents bienvenus.",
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
        "@type": "Offer",
        name: "Assistance à la vérification d’identité, par personne",
        price: "74",
        priceCurrency: "GBP",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Comment obtenir votre code personnel Companies House",
      step: HOW_IT_WORKS.map((s) => ({
        "@type": "HowToStep",
        name: s.title,
        text: s.body,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: IDV_FAQS_FR.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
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
          name: "Vérification d’identité Companies House",
          item: IDV_PAGE_URL_FR,
        },
      ],
    },
  ];
}

function IdentityVerificationOrderCard() {
  const [existing, setExisting] = React.useState<ExistingCodeAnswer>("");
  const [roles, setRoles] = React.useState<string[]>([]);
  const [passport, setPassport] = React.useState<YesNoAnswer>("");
  const [poa, setPoa] = React.useState<YesNoAnswer>("");
  const [countryCode, setCountryCode] = React.useState<string>("");
  const [people, setPeople] = React.useState<number>(1);
  const [email, setEmail] = React.useState<string>("");
  const [submitting, setSubmitting] = React.useState<boolean>(false);
  const [statusMsg, setStatusMsg] = React.useState<React.ReactNode>(null);
  const [orderSuccess, setOrderSuccess] = React.useState<boolean>(false);
  const emailInputRef = React.useRef<HTMLInputElement>(null);
  const statusAlertRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("order") === "success") {
      const id = window.setTimeout(() => setOrderSuccess(true), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  const selectedCountry =
    IDV_COUNTRIES.find((c) => c.code === countryCode)?.name ?? "";

  const fatfStatus: "black" | "grey" | "clear" = IDV_BLACK_REGEX.test(
    selectedCountry
  )
    ? "black"
    : IDV_GREY_REGEX.test(selectedCountry)
    ? "grey"
    : "clear";

  const isStopped =
    existing === "yes" || fatfStatus === "black" || passport === "no";
  const isIncomplete = !existing || !passport || !poa || !countryCode;
  const isNotReady = isStopped || isIncomplete;
  const total = IDV_PRICE_NUM * people;

  const toggleRole = (role: string) => {
    setRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = async () => {
    if (isStopped) return;
    if (isNotReady) {
      setStatusMsg("Veuillez d’abord répondre aux courtes questions ci-dessus.");
      statusAlertRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }
    const trimmedEmail = email.trim();
    if (
      !trimmedEmail ||
      (emailInputRef.current && !emailInputRef.current.checkValidity())
    ) {
      setStatusMsg(
        "Veuillez saisir votre adresse e-mail afin que nous puissions vous envoyer les prochaines étapes."
      );
      emailInputRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setStatusMsg(null);

    try {
      const win = window as unknown as {
        dataLayer?: Array<Record<string, unknown>>;
      };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: "begin_checkout",
        service: "companies_house_idv",
        value: total,
        currency: "GBP",
        people,
      });
    } catch {
      // ignore analytics errors
    }

    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: "idv",
          people,
          roles: roles.join(", "),
          passport,
          proofAddress: poa,
          country: selectedCountry,
          countryCode,
          fatfStatus,
          email: trimmedEmail,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { url?: string };
      if (
        res.ok &&
        json.url &&
        /^https:\/\/checkout\.stripe\.com\//.test(json.url)
      ) {
        window.location.href = json.url;
        return;
      }
      throw new Error("Checkout URL unavailable");
    } catch {
      setSubmitting(false);
      const waFallback = buildWhatsAppUrl(
        `Bonjour l’équipe Seven Oak Prestige, je souhaite une vérification d’identité Companies House pour ${people} personne(s). Pays : ${selectedCountry || "-"}.`
      );
      setStatusMsg(
        <span>
          Le paiement sécurisé n’a pas pu s’ouvrir.{" "}
          <a
            href={waFallback}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label font-medium text-primary underline underline-offset-4"
          >
            Commander sur WhatsApp à la place
          </a>
          .
        </span>
      );
    }
  };

  if (orderSuccess) {
    return (
      <Card
        id="order"
        data-surface="white"
        className="border border-border bg-card text-foreground shadow-xl"
      >
        <CardHeader className="gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <BrandIcon icon={CheckCircle2} framed size="md" />
            <CardTitle className="font-headline text-headline-sm text-primary">
              Paiement reçu, merci.
            </CardTitle>
          </div>
          <CardDescription>
            Nous vous enverrons un e-mail prochainement pour recueillir le nom et
            l’adresse e-mail de chaque personne. Chaque personne recevra ensuite
            un e-mail de vérification sécurisé de notre partenaire ACSP : merci
            de leur demander de vérifier leur boîte de réception et leurs spams.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild size="lg" className="w-full">
            <a href={WA_PAID} target="_blank" rel="noopener noreferrer">
              <MessageCircle strokeWidth={1.75} />
              <span>Des questions ? Contactez-nous sur WhatsApp</span>
              <ArrowRight strokeWidth={1.75} />
            </a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  let alertVariant: "default" | "gold" | "destructive" = "default";
  let alertIcon: React.ReactNode = (
    <CheckCircle2 strokeWidth={1.75} className="size-4 text-primary" />
  );
  let alertTitle: string | null = null;
  let alertBody: React.ReactNode =
    "Répondez aux questions pour vérifier si vous êtes prêt.";

  if (existing === "yes") {
    alertVariant = "default";
    alertTitle = "Vous n’avez normalement pas besoin de revérifier.";
    alertBody = (
      <>
        Votre code est valable pour toutes vos sociétés et fonctions. Besoin
        d’aide pour le lier à un rôle ?{" "}
        <a
          href={WA_EXISTING_CODE}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label font-medium text-primary underline underline-offset-4"
        >
          Demandez-nous
        </a>
        .
      </>
    );
  } else if (fatfStatus === "black") {
    alertVariant = "destructive";
    alertIcon = <AlertCircle strokeWidth={1.75} className="size-4" />;
    alertTitle = "Veuillez nous contacter avant de commander.";
    alertBody = (
      <>
        Les demandeurs résidant dans ce pays nécessitent un examen individuel.{" "}
        <a
          href={buildWhatsAppUrl(
            `Bonjour l’équipe Seven Oak Prestige, j’ai besoin d’une vérification d’identité Companies House. Pays de résidence : ${selectedCountry}`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label font-medium underline underline-offset-4"
        >
          Écrivez-nous sur WhatsApp
        </a>
        .
      </>
    );
  } else if (passport === "no") {
    alertVariant = "destructive";
    alertIcon = <AlertCircle strokeWidth={1.75} className="size-4" />;
    alertTitle = "Un passeport valide est requis pour notre service.";
    alertBody = (
      <>
        Les cartes nationales d’identité ne sont pas acceptées. Vous demandez un
        passeport ou disposez d’un autre document ?{" "}
        <a
          href={WA_NO_PASSPORT}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label font-medium underline underline-offset-4"
        >
          Demandez-nous ce qui est possible
        </a>
        .
      </>
    );
  } else if (!isIncomplete) {
    const needsWarning =
      poa === "no" || fatfStatus === "grey" || existing === "unsure";
    alertVariant = needsWarning ? "gold" : "default";
    alertIcon = needsWarning ? (
      <AlertTriangle strokeWidth={1.75} className="size-4" />
    ) : (
      <CheckCircle2 strokeWidth={1.75} className="size-4 text-primary" />
    );
    alertTitle = poa === "no" ? "Presque prêt." : "Vous êtes prêt.";
    alertBody = (
      <>
        {poa === "no"
          ? "Vous pouvez commander maintenant et envoyer votre justificatif de domicile (facture d’énergie ou relevé bancaire datant de moins de 3 mois) lorsque nous vous le demanderons."
          : "Commandez maintenant : votre vérification démarre dès que nous avons contrôlé vos informations. Passeport sans puce ? Aucun problème."}
        {existing === "unsure" &&
          " Pas sûr d’avoir déjà un code ? Nous vérifions avant de démarrer pour que vous ne payiez jamais deux fois."}
        {fatfStatus === "grey" &&
          " Les demandeurs de votre pays peuvent nécessiter des contrôles supplémentaires ; nous vous indiquerons exactement ce qu’il nous faut."}
      </>
    );
  }

  return (
    <Card
      id="order"
      data-surface="white"
      className="border border-border bg-card text-foreground shadow-xl"
    >
      <CardHeader className="gap-1 pb-gutter-sm">
        <CardTitle className="font-headline text-headline-sm text-primary">
          Obtenez votre code personnel
        </CardTitle>
        <CardDescription>
          Vérifiez votre éligibilité en 30 secondes, puis commandez.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-gutter-md">
        {/* Existing code */}
        <div className="space-y-2">
          <p className="font-label text-label-sm font-medium text-primary">
            Avez-vous déjà un code personnel Companies House ?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: "no", label: "Non" },
                { value: "yes", label: "Oui" },
                { value: "unsure", label: "Pas sûr" },
              ] as const
            ).map((opt) => (
              <Button
                key={opt.value}
                type="button"
                size="sm"
                variant={existing === opt.value ? "default" : "outline"}
                aria-pressed={existing === opt.value}
                onClick={() => setExisting(opt.value)}
                className="rounded-full"
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Roles */}
        <div className="space-y-2">
          <p className="font-label text-label-sm font-medium text-primary">
            Votre rôle (sélectionnez tout ce qui s’applique)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ROLES.map((role) => {
              const active = roles.includes(role);
              return (
                <Button
                  key={role}
                  type="button"
                  size="sm"
                  variant={active ? "default" : "outline"}
                  aria-pressed={active}
                  onClick={() => toggleRole(role)}
                  className="rounded-full"
                >
                  {role}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Passport */}
        <div className="space-y-2">
          <p className="font-label text-label-sm font-medium text-primary">
            Avez-vous un passeport valide ? (avec ou sans puce)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: "yes", label: "Oui" },
                { value: "no", label: "Non, uniquement une carte d’identité" },
              ] as const
            ).map((opt) => (
              <Button
                key={opt.value}
                type="button"
                size="sm"
                variant={passport === opt.value ? "default" : "outline"}
                aria-pressed={passport === opt.value}
                onClick={() => setPassport(opt.value)}
                className="rounded-full"
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Proof of address */}
        <div className="space-y-2">
          <p className="font-label text-label-sm font-medium text-primary">
            Justificatif de domicile datant de moins de 3 mois ?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: "yes", label: "Oui" },
                { value: "no", label: "Pas encore" },
              ] as const
            ).map((opt) => (
              <Button
                key={opt.value}
                type="button"
                size="sm"
                variant={poa === opt.value ? "default" : "outline"}
                aria-pressed={poa === opt.value}
                onClick={() => setPoa(opt.value)}
                className="rounded-full"
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Country select */}
        <FormField id="idv-country" label="Pays de résidence">
          <Select value={countryCode} onValueChange={setCountryCode}>
            <SelectTrigger id="idv-country">
              <SelectValue placeholder="Sélectionner un pays" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {IDV_COUNTRIES.map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <Text variant="label-sm" muted>
          Chaque personne reçoit un lien de vérification individuel et sécurisé.
          Ne saisissez pas de numéros de passeport ni de codes personnels ici.
        </Text>

        {/* Live readiness status */}
        <div ref={statusAlertRef} aria-live="polite">
          <Alert variant={alertVariant}>
            {alertIcon}
            {alertTitle && <AlertTitle>{alertTitle}</AlertTitle>}
            <AlertDescription>{alertBody}</AlertDescription>
          </Alert>
        </div>

        <Separator />

        {/* People stepper */}
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md font-medium text-primary">
            Personnes à vérifier
          </span>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Une personne en moins"
              disabled={people <= 1}
              onClick={() => setPeople((n) => Math.max(1, n - 1))}
              className="size-8"
            >
              <Minus strokeWidth={1.75} className="size-4" />
            </Button>
            <output className="min-w-7 text-center font-mono text-title-md font-semibold tabular-nums text-primary">
              {people}
            </output>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Une personne en plus"
              disabled={people >= 8}
              onClick={() => setPeople((n) => Math.min(8, n + 1))}
              className="size-8"
            >
              <Plus strokeWidth={1.75} className="size-4" />
            </Button>
          </div>
        </div>

        {/* Total */}
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <span className="font-body text-label-sm text-muted-foreground">
            £74 par personne · sans TVA ajoutée
          </span>
          <strong className="font-mono text-headline-sm font-bold tabular-nums text-primary">
            £{total}
          </strong>
        </div>

        {/* Email */}
        <FormField
          id="idv-email"
          label="E-mail pour le reçu et les prochaines étapes"
          required
        >
          <Input
            ref={emailInputRef}
            id="idv-email"
            type="email"
            maxLength={160}
            autoComplete="email"
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>

        <Button
          type="button"
          size="lg"
          disabled={isStopped || submitting}
          onClick={handleSubmit}
          className="w-full"
        >
          <span>
            {submitting
              ? "Ouverture du paiement sécurisé…"
              : `Obtenir mon code personnel · £${total}`}
          </span>
          {!submitting && <ArrowRight strokeWidth={1.75} />}
        </Button>

        {statusMsg && (
          <div
            aria-live="polite"
            className="text-center font-body text-label-sm text-destructive"
          >
            {statusMsg}
          </div>
        )}

        <PaymentLogos variant="light" locale="fr" />

        <Button asChild variant="outline" size="sm" className="w-full">
          <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
            <MessageCircle strokeWidth={1.75} />
            <span>Préférez demander d’abord ? WhatsApp</span>
            <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}

export default function CompaniesHouseVerificationPageFr() {
  const schemas = React.useMemo(() => buildSchemas(), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main>
        {/* Hero Section */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Services", href: "/fr#services" },
              { label: "Vérification d’identité Companies House" },
            ]}
          />
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-4">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Pour dirigeants, PSC et membres de LLP · au UK ou à l’étranger
                </span>
                <Heading as="h1" variant="display-md">
                  Vérification d’identité Companies House.{" "}
                  <span className="text-primary">
                    Obtenez votre code personnel sans l’application.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Vérifiez via un{" "}
                  <strong className="font-label text-foreground">
                    Authorised Corporate Service Provider (ACSP)
                  </strong>{" "}
                  au lieu de l’application GOV.UK. Nous vérifions d’abord vos
                  documents, envoyons votre lien sécurisé et restons à vos côtés
                  jusqu’à ce que Companies House vous envoie votre{" "}
                  <strong className="font-label text-foreground">
                    code personnel
                  </strong>
                  .{" "}
                  <strong className="font-mono font-bold tabular-nums text-foreground">
                    £74 par personne
                  </strong>
                  , sans TVA ajoutée.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Noté Excellent sur Google, lire nos avis"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-foreground transition-colors duration-state-change hover:border-primary/30"
                >
                  <GoogleLogo className="size-5" />
                  <span className="font-label text-label-md font-semibold">
                    Excellent
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-0.5 text-primary"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        strokeWidth={1.75}
                        className="size-3.5 fill-gold text-gold"
                      />
                    ))}
                  </span>
                  <span className="border-s border-white/20 ps-2.5 font-body text-label-sm text-ivory/80">
                    Avis Google
                  </span>
                  <ArrowUpRight
                    strokeWidth={1.75}
                    className="size-4 text-primary"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <IdentityVerificationOrderCard />
            </div>
          </div>
        </Section>

        {/* Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
                £74
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                par personne, sans TVA ajoutée
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-lg text-primary sm:text-[24px]">
                Sans puce requise
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                sur votre passeport, sans appli
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-lg text-primary sm:text-[24px]">
                Tous les pays
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                fondateurs bienvenus
              </span>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1"
            >
              <span className="inline-flex items-center gap-2">
                <GoogleLogo className="size-5" />
                <span className="inline-flex items-center gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      strokeWidth={1.75}
                      className="size-4 fill-gold text-gold"
                    />
                  ))}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-body text-body-sm text-primary underline-offset-4 group-hover:underline">
                <span>Excellent sur Google</span>
                <ArrowUpRight strokeWidth={1.75} className="size-4 text-primary" />
              </span>
            </a>
          </div>
        </Section>

        {/* How It Works */}
        <Section id="how" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Trois étapes vers votre code personnel."
            />
            <IdentityVerifyAnimation locale="fr" />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => (
                <Card
                  key={item.step}
                  variant="elevated"
                  className="flex h-full flex-col border border-border"
                >
                  <CardContent className="flex flex-col gap-gutter-md p-gutter-lg">
                    <div className="flex items-center justify-between gap-2">
                      <BrandIcon icon={item.icon} framed size="md" />
                      <Badge variant="ghost" className="font-mono tabular-nums">{item.step}</Badge>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-title text-title-md text-primary">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Text variant="body-sm" muted>
              Vos documents transitent uniquement par le lien de vérification
              sécurisé, jamais par WhatsApp ni par e-mail.
            </Text>
          </div>
        </Section>

        {/* Compare Your Options */}
        <Section id="compare" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comparez vos options"
              title="Gratuit, simple ou accompagné : choisissez ce qui vous convient."
              description="La voie GOV.UK est gratuite et convient à de nombreux résidents britanniques. Nos clients nous choisissent lorsqu’ils vivent à l’étranger, ne peuvent pas utiliser l’application ou ont déjà été bloqués."
            />

            <Card variant="elevated" className="overflow-hidden border border-border">
              <Table>
                <TableHeader>
                  <TableRow data-surface="forest" className="bg-background hover:bg-background">
                    <TableHead className="text-foreground">
                      Ce qui compte
                    </TableHead>
                    <TableHead className="text-foreground">
                      GOV.UK (gratuit)
                    </TableHead>
                    <TableHead className="text-foreground">
                      Prestataire en ligne classique
                    </TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {IDV_COMPARISON_ROWS_FR.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="font-label text-label-md font-medium text-primary">
                        {row.label}
                      </TableCell>
                      <TableCell className="font-body text-body-sm text-muted-foreground">
                        {row.gov}
                      </TableCell>
                      <TableCell className="font-body text-body-sm text-muted-foreground">
                        {row.typical}
                      </TableCell>
                      <TableCell className="font-label text-body-sm font-semibold text-primary">
                        {row.sevenOak}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <div>
              <Button asChild size="lg">
                <a href="#order">
                  <span>Obtenir mon code personnel · £74</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* Stuck on GOV.UK? */}
        <Section surface="white" divider>
          <div
            data-surface="forest"
            className="grid grid-cols-1 items-center gap-gutter-xl rounded-xl bg-background p-gutter-lg text-foreground md:p-gutter-xl lg:grid-cols-12"
          >
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <span className="eyebrow">Bloqué sur GOV.UK ?</span>
              <Heading as="h2" variant="headline-md">
                Vous avez essayé l’application sans succès ? Nous prenons le relais.
              </Heading>
              <Text variant="body-md" muted prose>
                Nous résolvons les documents rejetés, passeports sans puce,
                échecs de reconnaissance faciale, incohérences au registre et
                demandes sans pièce d’identité UK.
              </Text>
              <div>
                <Button asChild size="lg">
                  <a href="#order">
                    <span>Obtenir mon code personnel</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm lg:col-span-5">
              <div className="rounded-lg border border-white/15 bg-white/5 p-gutter-md">
                <p className="font-label text-label-md font-semibold text-primary">
                  Sans puce requise.
                </p>
                <p className="mt-1 font-body text-body-sm text-ivory/85">
                  Un passeport valide sans puce est accepté, et aucune application n’est nécessaire.
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/5 p-gutter-md">
                <p className="font-label text-label-md font-semibold text-primary">
                  Incohérences corrigées avant.
                </p>
                <p className="mt-1 font-body text-body-sm text-ivory/85">
                  Nous comparons vos informations avec le registre avant de commencer.
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/5 p-gutter-md">
                <p className="font-label text-label-md font-semibold text-primary">
                  Une vraie personne.
                </p>
                <p className="mt-1 font-body text-body-sm text-ivory/85">
                  Écrivez-nous sur{" "}
                  <a
                    href={WA_STUCK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-primary underline underline-offset-4"
                  >
                    WhatsApp
                  </a>{" "}
                  et expliquez-nous ce qui n’a pas fonctionné.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Who Must Verify & What You Need */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Qui et quoi"
              title="Qui doit vérifier son identité, et ce dont vous avez besoin."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Building2} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Dirigeants et membres de LLP
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Chaque dirigeant et membre de LLP doit vérifier son identité.
                    Votre échéance pour chaque rôle figure sur le registre Companies
                    House.{" "}
                    <a
                      href={WA_DUE_DATE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label font-medium text-primary underline underline-offset-4"
                    >
                      Nous pouvons la vérifier pour vous
                    </a>
                    .
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Users} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    PSC (propriétaires)
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Chaque personne ayant un contrôle significatif dispose d’un
                    délai de 14 jours pour fournir son code personnel. Vérifiez
                    tôt pour être prêt.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={KeyRound} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Un seul code pour tout
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Votre code personnel vous appartient, et non à votre société.
                    Utilisez le même code pour chaque société et fonction.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Globe2} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Passeport valide
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Avec ou sans puce. Nous acceptons uniquement les passeports,
                    pas les cartes nationales d’identité.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={ShieldCheck} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Justificatif de domicile
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Une facture d’énergie ou un relevé bancaire à votre nom,
                    datant de moins de trois mois.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Mail} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    E-mail et téléphone
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Pour chaque personne, afin qu’elle reçoive son propre e-mail
                    de vérification sécurisé.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Next Steps */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Prochaines étapes"
              title="Vous créez une société ou vérifiez toute une équipe ?"
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              <Card variant="elevated">
                <CardContent className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
                  <div className="space-y-2">
                    <BrandIcon icon={Building2} framed size="sm" />
                    <h3 className="font-title text-title-md text-primary">
                      Vous créez une société au Royaume-Uni ?
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Notre forfait de création Elite inclut l’aide à la
                      vérification d’identité pour un dirigeant, une adresse à
                      Londres et la préparation bancaire.
                    </p>
                  </div>
                  <div>
                    <Button asChild variant="outline" size="sm">
                      <Link href="/fr">
                        <span>Voir le forfait Elite · £399</span>
                        <ArrowRight strokeWidth={1.75} className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
                  <div className="space-y-2">
                    <BrandIcon icon={UserCheck} framed size="sm" />
                    <h3 className="font-title text-title-md text-primary">
                      Plusieurs dirigeants ou propriétaires ?
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Ajoutez tout le monde dans une seule commande avec le
                      compteur de personnes, à{" "}
                      <strong className="font-mono font-bold tabular-nums text-foreground">
                        £74
                      </strong>{" "}
                      chacune. Structures de groupe complexes ? Nous l’étudions
                      avec vous d’abord.
                    </p>
                  </div>
                  <div>
                    <Button asChild variant="outline" size="sm">
                      <a href="#order">
                        <span>Commander pour mon équipe</span>
                        <ArrowRight strokeWidth={1.75} className="size-3.5" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Reviews */}
        <ReviewsSection surface="ivory" divider />

        {/* FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">Questions</span>
                <Heading as="h2" variant="headline-lg">
                  Vérification d’identité : vos questions, nos réponses.
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="idv-faq-0">
                {IDV_FAQS_FR.map((faq, i) => (
                  <AccordionItem key={faq.q} value={`idv-faq-${i}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </Section>

        {/* Final CTA */}
        <Section surface="forest" divider>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-md text-center">
            <Heading as="h2" variant="headline-lg">
              Obtenez votre code personnel sans l’application GOV.UK.
            </Heading>
            <Text variant="body-md" muted>
              Pré-vérification des documents, lien sécurisé et un conseiller
              jusqu’à réception de votre code.{" "}
              <strong className="font-mono font-bold tabular-nums text-foreground">
                £74 par personne
              </strong>
              , sans TVA ajoutée.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm">
              <Button size="lg" asChild>
                <a href="#order">
                  <span>Obtenir mon code personnel</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Nous demander</span>
                </a>
              </Button>
            </div>
            <p className="max-w-2xl font-body text-label-sm text-ivory/75">
              Seven Oak Prestige n’est pas Companies House ni un organisme
              gouvernemental. La vérification est effectuée par un Authorised
              Corporate Service Provider enregistré auprès de Companies House.
            </p>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
