"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileCheck2,
  FileSignature,
  KeyRound,
  MessageCircle,
  PoundSterling,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { BrandIcon, Heading, Section, SectionHeader, Text } from "@/components/ds";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DISSOLUTION_PRICE_NUM,
  GOOGLE_REVIEWS_URL,
} from "./dissolution-data";

const DISSOLUTION_PAGE_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/company-dissolution";

const HERO_BENEFITS_FR = [
  "Vérification d’éligibilité avant tout dépôt",
  "Résolution du conseil et formulaire DS01 préparés",
  "Notifications sous 7 jours aux parties intéressées préparées",
  "Liste de contrôle de clôture HMRC incluse",
  "Suivi de la Gazette jusqu’à la dissolution",
  "Sociétés Ltd et LLP",
] as const;

const ELIGIBILITY_QUESTIONS_FR = [
  {
    id: "traded",
    text: "La société a-t-elle exercé une activité ou vendu des stocks au cours des 3 derniers mois ?",
  },
  {
    id: "name",
    text: "A-t-elle changé de nom au cours des 3 derniers mois ?",
  },
  {
    id: "other",
    text: "A-t-elle effectué autre chose que sa clôture au cours des 3 derniers mois (au-delà du paiement des dettes ou de la vente d’actifs) ?",
  },
  {
    id: "legal",
    text: "Fait-elle l’objet d’une procédure judiciaire ou d’une menace de liquidation ?",
  },
  {
    id: "cva",
    text: "Est-elle engagée, ou sur le point de l’être, dans un accord formel avec ses créanciers (tel qu’un CVA) ou une liquidation ?",
  },
  {
    id: "debts",
    text: "A-t-elle encore des dettes qu’elle ne peut pas payer, y compris envers HMRC ?",
  },
] as const;

const TIMELINE_STEPS_FR = [
  {
    time: "Jour 0",
    title: "Dépôt du DS01",
    body: "Nous déposons en ligne dès que les administrateurs ont signé électroniquement.",
  },
  {
    time: "7 jours",
    title: "Envoi des avis",
    body: "Copies envoyées aux actionnaires, créanciers, salariés et autres parties concernées.",
  },
  {
    time: "~2 sem.",
    title: "Premier avis à la Gazette",
    body: "Publié par Companies House, ouvrant la période d’opposition.",
  },
  {
    time: "2 mois",
    title: "Délai d’opposition",
    body: "Nous suivons la Gazette et vous alertons en cas d’opposition.",
  },
  {
    time: "~90 jours",
    title: "Société dissoute",
    body: "Un avis final confirme que la société n’existe plus.",
  },
] as const;

const CLOSING_CHECKLIST_FR = [
  "Cesser toute activité commerciale et toute vente",
  "Régler ou solder chaque créancier",
  "Procéder aux licenciements réglementaires et à la paie finale",
  "Clôturer PAYE et se radier de la TVA si applicable",
  "Régler l’impôt sur les sociétés final et déposer les comptes finaux si nécessaire",
  "Distribuer ou céder les actifs restants",
  "Clôturer le compte bancaire de la société",
  "Résilier contrats, abonnements et renouvellements de noms de domaine",
  "Conserver les registres et archives de la société en sécurité",
] as const;

const COMPARISON_ROWS_FR = [
  {
    label: "Prix affiché",
    typical: "Hors TVA ou hors frais officiels",
    sevenOak: "£199 tout compris, sans TVA",
  },
  {
    label: "Vérification d’éligibilité",
    typical: "À votre charge",
    sevenOak: "Vérifiée par nos soins avant dépôt",
  },
  {
    label: "Résolution du conseil et DS01",
    typical: "Inclus",
    sevenOak: "Inclus, signature en ligne",
  },
  {
    label: "Notifications sous 7 jours",
    typical: "Laissées à votre charge",
    sevenOak: "Préparées pour chaque partie intéressée",
  },
  {
    label: "Clôture HMRC",
    typical: "« Contactez-nous »",
    sevenOak: "Checklist incluse, comptes disponibles",
  },
  {
    label: "Suivi de la Gazette",
    typical: "Non proposé",
    sevenOak: "Suivi jusqu’à dissolution, alertes d’opposition",
  },
  {
    label: "Compte à créer",
    typical: "Souvent obligatoire",
    sevenOak: "Non",
  },
] as const;

const AFTER_ORDER_STEPS_FR = [
  {
    step: "01",
    title: "Vérification d’éligibilité",
    body: "Nous vérifions les dépôts de la société et vos réponses avant tout envoi.",
  },
  {
    step: "02",
    title: "Documents à signer en ligne",
    body: "Résolution du conseil et formulaire DS01, signés électroniquement par la majorité des administrateurs.",
  },
  {
    step: "03",
    title: "Dépôt et préparation des avis",
    body: "Nous déposons auprès de Companies House et préparons les notifications sous 7 jours pour les parties intéressées.",
  },
  {
    step: "04",
    title: "Suivi jusqu’à la clôture",
    body: "Nous surveillons The Gazette et vous confirmons la dissolution définitive de votre société.",
  },
] as const;

const DISSOLUTION_FAQS_FR = [
  {
    q: "Comment dissoudre une société à responsabilité limitée (Ltd) au Royaume-Uni ?",
    a: "Pour une société solvable ayant cessé toute activité, vous demandez à Companies House une radiation volontaire via le formulaire DS01, signé par la majorité des administrateurs. Dans les 7 jours, vous transmettez une copie à toute personne ayant un intérêt dans la société. Companies House publie un avis dans The Gazette et, en l’absence d’opposition, la société est radiée et dissoute environ 90 jours après la demande.",
  },
  {
    q: "De quoi avez-vous besoin pour fermer la société ?",
    a: "Trois éléments. Premièrement, le code d’authentification de la société délivré par Companies House. Deuxièmement, un code personnel pour chaque administrateur, obtenu après vérification d’identité auprès de Companies House ; nous pouvons l’organiser pour £74 par personne. Troisièmement, l’accord des administrateurs et des personnes exerçant un contrôle significatif (PSC) pour fermer la société. La majorité des administrateurs signe ensuite électroniquement la demande. Pour une LLP, tous les membres désignés signent.",
  },
  {
    q: "Combien coûte la dissolution d’une société ?",
    a: "Companies House facture £13 pour un dépôt en ligne. Notre tarif est de £199 tout compris, incluant ces frais officiels, la vérification d’éligibilité, la résolution du conseil, le formulaire DS01 et les notifications aux parties intéressées. Aucune TVA n’est ajoutée.",
  },
  {
    q: "La dissolution est-elle identique à la radiation (strike-off) ?",
    a: "Dans l’usage courant, oui. La radiation volontaire (voluntary strike-off) est la procédure ; la dissolution en est le résultat. La liquidation est une procédure formelle différente, menée par un administrateur judiciaire agréé (insolvency practitioner), utilisée pour les sociétés insolvables ou dans le cadre d’une liquidation volontaire par les associés.",
  },
  {
    q: "Qui peut demander une radiation volontaire ?",
    a: "Une société qui n’a ni exercé d’activité, ni vendu de stocks, ni changé de nom, ni effectué d’autres opérations que sa clôture au cours des 3 derniers mois, et qui n’est pas concernée par une procédure judiciaire, une liquidation ou un accord formel avec ses créanciers. Utilisez le test d’éligibilité sur cette page.",
  },
  {
    q: "Qui doit être informé de la demande ?",
    a: "Dans les 7 jours suivant le dépôt, une copie doit être envoyée à chaque partie intéressée : actionnaires, créanciers, salariés, gestionnaires ou fiduciaires de fonds de pension, et tout administrateur n’ayant pas signé. Omettre cette notification constitue une infraction. Nous préparons ces avis pour vous.",
  },
  {
    q: "Combien de temps dure la procédure ?",
    a: "Companies House publie un premier avis dans The Gazette, puis la société est généralement dissoute environ 2 mois plus tard en l’absence d’opposition. Comptez environ 90 jours au total.",
  },
  {
    q: "Qu’advient-il de l’argent restant sur le compte bancaire de la société ?",
    a: "Clôturez le compte et répartissez les actifs de la société avant de déposer la demande. Tout bien appartenant encore à la société au moment de sa dissolution est transféré à la Couronne britannique, y compris les fonds présents sur le compte bancaire.",
  },
  {
    q: "Ai-je besoin de comptes finaux et d’une déclaration fiscale ?",
    a: "HMRC doit être informé et la situation finale d’impôt sur les sociétés (Corporation Tax) doit être soldée. Selon la date de cessation d’activité, des comptes finaux et une déclaration fiscale peuvent être requis. Notre partenaire comptable peut les préparer ; les comptes dormants démarrent à £249.",
  },
  {
    q: "Puis-je dissoudre une société qui a des dettes ?",
    a: "Pas par radiation volontaire si elle ne peut pas les payer. Les créanciers, y compris HMRC, peuvent faire opposition et bloquer la procédure. Une société insolvable doit passer par une procédure formelle d’insolvabilité avec un praticien agréé.",
  },
  {
    q: "Puis-je arrêter la procédure une fois lancée ?",
    a: "Oui. Les administrateurs peuvent retirer la demande avec le formulaire DS02, par exemple si la société reprend son activité. Companies House suspend également la procédure en cas d’opposition recevable.",
  },
  {
    q: "Une société dissoute peut-elle être restaurée ?",
    a: "Oui. Les créanciers et d’autres parties peuvent demander la restauration d’une société dissoute au registre, c’est pourquoi il est essentiel de la fermer correctement dès le départ.",
  },
  {
    q: "Dissolvez-vous les LLP ?",
    a: "Oui. Les LLP utilisent leur propre formulaire de radiation (LL DS01), signé par les membres désignés, selon la même procédure.",
  },
  {
    q: "Les administrateurs non-résidents peuvent-ils fermer leur société avec vous ?",
    a: "Oui. Tout se fait par e-mail et signature électronique, quel que soit le pays de résidence des administrateurs.",
  },
] as const;

const WA_CLOSE_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, je souhaite fermer ma société britannique.\nNom de la société : \nNuméro de société : \nMa question : "
);
const WA_ACCOUNTS_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, j’ai besoin de comptes finaux avant de fermer ma société.\nNuméro de société : \nA-t-elle eu une activité cette année ? "
);
const WA_INELIGIBLE_FR = buildWhatsAppUrl(
  "Bonjour l’équipe Seven Oak Prestige, ma société ne remplit peut-être pas les conditions de radiation. Pouvez-vous examiner ma situation ?\nNuméro de société : \nSituation concernée : "
);

function buildSchemasFr() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Service de dissolution de société britannique",
      serviceType: "Radiation volontaire d’une société Ltd ou LLP britannique",
      url: DISSOLUTION_PAGE_URL_FR,
      description:
        "Fermez votre société britannique (UK Ltd) correctement. Radiation volontaire à £199 tout compris, frais Companies House de £13 inclus. Vérification d’éligibilité, DS01 et notifications pris en charge.",
      areaServed: "Worldwide",
      provider: {
        "@type": "Organization",
        name: "Seven Oak Prestige",
        url: "https://www.sevenoakprestige.com/fr",
        logo: "https://www.sevenoakprestige.com/seven-oak-crest.png",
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
        name: "Dissolution de société, tout compris",
        price: "199",
        priceCurrency: "GBP",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Comment dissoudre une société Ltd au Royaume-Uni",
      step: [
        {
          "@type": "HowToStep",
          name: "Clôturer l’activité",
          text: "Cessez toute activité, réglez les questions sociales, soldez les dettes, fermez le compte bancaire et répartissez les actifs.",
        },
        {
          "@type": "HowToStep",
          name: "Demander la radiation",
          text: "Déposez le formulaire DS01 auprès de Companies House, signé par la majorité des administrateurs, et payez les frais de £13.",
        },
        {
          "@type": "HowToStep",
          name: "Notifier les parties intéressées",
          text: "Dans les 7 jours, envoyez une copie de la demande aux actionnaires, créanciers, salariés et autres parties intéressées.",
        },
        {
          "@type": "HowToStep",
          name: "Avis à la Gazette et dissolution",
          text: "Companies House publie un avis dans The Gazette ; sans opposition, la société est dissoute environ 2 mois plus tard.",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: DISSOLUTION_FAQS_FR.map((faq) => ({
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
          name: "Dissolution de société",
          item: DISSOLUTION_PAGE_URL_FR,
        },
      ],
    },
  ];
}

function normalizeCompanyNumber(value: string): string {
  const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (/^\d{1,7}$/.test(cleaned)) {
    return ("00000000" + cleaned).slice(-8);
  }
  return cleaned;
}

export default function CompanyDissolutionPageFr() {
  const schemas = React.useMemo(() => buildSchemasFr(), []);

  // Eligibility checker state
  const [answers, setAnswers] = React.useState<Record<string, "0" | "1">>({});
  const yesKeys = Object.keys(answers).filter((k) => answers[k] === "1");
  const answeredCount = Object.keys(answers).length;
  const eligibilityStatus: "" | "review" | "clear" =
    yesKeys.length > 0
      ? "review"
      : answeredCount === ELIGIBILITY_QUESTIONS_FR.length
      ? "clear"
      : "";

  // Closing checklist state
  const [checkedItems, setCheckedItems] = React.useState<Record<number, boolean>>(
    {}
  );
  const doneCount = Object.values(checkedItems).filter(Boolean).length;

  // Order / lookup state
  const [companyNumber, setCompanyNumber] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [entityType, setEntityType] = React.useState<"LTD" | "LLP">("LTD");
  const [email, setEmail] = React.useState("");
  const [lookupStatus, setLookupStatus] = React.useState<{
    tone: "default" | "gold" | "destructive";
    text: string;
  } | null>(null);
  const [lookingUp, setLookingUp] = React.useState(false);
  const [blockedReason, setBlockedReason] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitMsg, setSubmitMsg] = React.useState<React.ReactNode>(null);
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  const numInputRef = React.useRef<HTMLInputElement>(null);
  const emailInputRef = React.useRef<HTMLInputElement>(null);
  const eligAlertRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (
      params.get("order") === "success" &&
      /^cs_/.test(params.get("session_id") || "")
    ) {
      const id = window.setTimeout(() => setOrderSuccess(true), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  const isLLP = entityType === "LLP";
  const officerSingular = isLLP ? "membre désigné" : "administrateur";
  const officerPlural = isLLP ? "membres désignés" : "administrateurs";

  const handleLookup = async () => {
    const norm = normalizeCompanyNumber(companyNumber);
    setBlockedReason("");
    if (!/^[A-Z0-9]{8}$/.test(norm)) {
      setLookupStatus({
        tone: "gold",
        text: "Veuillez saisir un numéro de société à 8 caractères, par exemple 12345678.",
      });
      return;
    }
    setCompanyNumber(norm);
    setLookingUp(true);
    setLookupStatus({
      tone: "default",
      text: "Vérification au registre Companies House…",
    });

    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "csdue", number: norm }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        status?: string;
        name?: string;
        type?: string;
        companyStatus?: string;
        statusDetail?: string;
      };
      if (json.status === "notfound") {
        setLookupStatus({
          tone: "destructive",
          text: "Aucune société trouvée avec ce numéro. Veuillez le vérifier.",
        });
        return;
      }
      if (json.status !== "ok") throw new Error("Lookup failed");

      const foundName = String(json.name || "");
      setCompanyName(foundName);
      setEntityType(json.type === "llp" ? "LLP" : "LTD");

      const cs = String(json.companyStatus || "");
      const det = String(json.statusDetail || "");
      if (cs && cs !== "active") {
        setBlockedReason(
          `ma société ${foundName} apparaît comme ${cs.replace(/-/g, " ")} auprès de Companies House.`
        );
        setLookupStatus({
          tone: "destructive",
          text:
            cs === "dissolved"
              ? `${foundName} : cette société est déjà dissoute.`
              : `${foundName} : statut ${cs.replace(/-/g, " ")}. La radiation volontaire n’est pas disponible dans cet état ; contactez-nous pour conseil.`,
        });
        return;
      }

      setLookupStatus({
        tone: "default",
        text:
          det.indexOf("strike-off") > -1
            ? `${foundName} · Companies House a déjà engagé une procédure de radiation. La fermer correctement protège votre dossier.`
            : `${foundName} · active et trouvée au registre.`,
      });
    } catch {
      setLookupStatus({
        tone: "gold",
        text: "Le registre est momentanément inaccessible. Vous pouvez tout de même commander ; nous le vérifierons pour vous.",
      });
    } finally {
      setLookingUp(false);
    }
  };

  const handleCheckout = async () => {
    const trimmedNum = companyNumber.trim();
    if (!trimmedNum) {
      setSubmitMsg("Veuillez saisir votre numéro de société.");
      numInputRef.current?.focus();
      return;
    }
    if (blockedReason) {
      const wa = buildWhatsAppUrl(
        `Bonjour l’équipe Seven Oak Prestige, ${blockedReason} Numéro de société : ${trimmedNum}.`
      );
      setSubmitMsg(
        <span>
          Cette société ne peut pas être fermée par radiation volontaire dans son
          état actuel.{" "}
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label font-medium text-primary underline underline-offset-4"
          >
            Écrivez-nous pour obtenir notre avis
          </a>
          .
        </span>
      );
      return;
    }
    if (eligibilityStatus === "review") {
      const wa = buildWhatsAppUrl(
        `Bonjour l’équipe Seven Oak Prestige, ma société ne remplit peut-être pas les conditions de radiation. Pouvez-vous examiner ma situation ? Numéro de société : ${trimmedNum}.`
      );
      setSubmitMsg(
        <span>
          Vos réponses indiquent que la radiation volontaire n’est peut-être pas
          encore possible.{" "}
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label font-medium text-primary underline underline-offset-4"
          >
            Demandez-nous d’examiner votre dossier
          </a>
          .
        </span>
      );
      eligAlertRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }
    if (
      email.trim() &&
      emailInputRef.current &&
      !emailInputRef.current.checkValidity()
    ) {
      emailInputRef.current.reportValidity();
      return;
    }

    setSubmitting(true);
    setSubmitMsg(null);

    try {
      const win = window as unknown as {
        dataLayer?: Array<Record<string, unknown>>;
      };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: "begin_checkout",
        service: "dissolution",
        value: DISSOLUTION_PRICE_NUM,
        currency: "GBP",
        eligibility: eligibilityStatus || "not checked",
      });
    } catch {
      // ignore analytics errors
    }

    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: "dissolution",
          entity: entityType,
          company: companyName.trim(),
          number: trimmedNum,
          email: email.trim(),
          eligibility: eligibilityStatus,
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
        `Bonjour l’équipe Seven Oak Prestige, je souhaite fermer ma société (£199). Numéro de société : ${trimmedNum}. Nom : ${companyName.trim() || "-"}.`
      );
      setSubmitMsg(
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

  const planFeatures = [
    "Frais Companies House de £13 inclus",
    "Vérification d’éligibilité avant tout dépôt",
    "Résolution du conseil pour fermer la société",
    isLLP
      ? "Formulaire LL DS01 préparé pour signature électronique des membres désignés"
      : "Formulaire DS01 préparé pour signature électronique des administrateurs",
    "Dépôt en ligne auprès de Companies House",
    "Notifications sous 7 jours aux parties intéressées préparées",
    "Liste de contrôle de clôture HMRC (Corporation Tax, PAYE, TVA)",
    "Suivi de la Gazette et alertes en cas d’opposition",
    "Confirmation lorsque votre société est dissoute",
    "Sociétés Ltd et LLP · sans TVA",
  ];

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
        {/* Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            includeSchema={false}
            className="mb-6"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Services", href: "/fr#services" },
              { label: "Dissolution de société" },
            ]}
          />
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Dissolution de société · Radiation volontaire
                </span>
                <Heading as="h1" variant="display-md">
                  Dissolvez votre société britannique dans les règles.{" "}
                  <span className="text-white">
                    £199 tout compris, clé en main.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Fermer une société ne se résume pas à remplir un formulaire.
                  Nous vérifions qu’elle{" "}
                  <strong className="font-label text-foreground">
                    remplit les conditions de radiation
                  </strong>
                  , préparons la résolution du conseil et le{" "}
                  <strong className="font-label text-foreground">DS01</strong>,
                  le déposons auprès de Companies House, préparons les{" "}
                  <strong className="font-label text-foreground">
                    notifications à envoyer sous 7 jours
                  </strong>{" "}
                  et suivons The Gazette jusqu’à la dissolution. Les frais
                  Companies House de £13 sont inclus, sans TVA.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS_FR.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-white"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href="#plans">
                    <span>Fermer ma société</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={WA_CLOSE_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Nous contacter</span>
                  </a>
                </Button>
              </div>

              <div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Noté Excellent sur Google, lire nos avis"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-foreground transition-colors duration-state-change hover:border-white/40"
                >
                  <GoogleLogo className="size-5" />
                  <span className="font-label text-label-md font-semibold">
                    Excellent
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-0.5 text-white"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        strokeWidth={1.75}
                        className="size-3.5 fill-white text-white"
                      />
                    ))}
                  </span>
                  <span className="border-s border-white/20 ps-2.5 font-body text-label-sm text-ivory/80">
                    Avis Google
                  </span>
                  <ArrowUpRight
                    strokeWidth={1.75}
                    className="size-4 text-white"
                  />
                </a>
              </div>
            </div>

            {/* Interactive Eligibility Checker */}
            <div className="lg:col-span-5">
              <Card
                id="check"
                data-surface="white"
                className="border border-border bg-card text-foreground shadow-xl"
              >
                <CardHeader className="gap-1 pb-gutter-sm">
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Votre société peut-elle être radiée ?
                  </CardTitle>
                  <CardDescription>
                    Répondez à six questions. Cela prend 20 secondes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-0">
                  {ELIGIBILITY_QUESTIONS_FR.map((q) => {
                    const val = answers[q.id];
                    return (
                      <div
                        key={q.id}
                        className="flex flex-col justify-between gap-2 border-t border-border py-3 sm:flex-row sm:items-center sm:gap-3"
                      >
                        <p className="font-body text-body-sm font-medium text-primary">
                          {q.text}
                        </p>
                        <div className="flex shrink-0 gap-1.5">
                          <Button
                            type="button"
                            size="sm"
                            variant={val === "0" ? "default" : "outline"}
                            aria-pressed={val === "0"}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: "0" }))
                            }
                            className="h-8 rounded-full px-3"
                          >
                            Non
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant={val === "1" ? "default" : "outline"}
                            aria-pressed={val === "1"}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: "1" }))
                            }
                            className="h-8 rounded-full px-3"
                          >
                            Oui
                          </Button>
                        </div>
                      </div>
                    );
                  })}

                  <div ref={eligAlertRef} aria-live="polite" className="pt-4">
                    {eligibilityStatus === "review" ? (
                      <Alert variant="destructive">
                        <AlertCircle strokeWidth={1.75} className="size-4" />
                        <AlertTitle>
                          La radiation n’est peut-être pas encore possible.
                        </AlertTitle>
                        <AlertDescription>
                          {(yesKeys.includes("traded") ||
                            yesKeys.includes("name") ||
                            yesKeys.includes("other")) &&
                            "Une société ne peut déposer sa demande que 3 mois après sa dernière activité, changement de nom ou autre opération. "}
                          {(yesKeys.includes("debts") ||
                            yesKeys.includes("cva") ||
                            yesKeys.includes("legal")) &&
                            "Une société ayant des dettes impayées, une procédure judiciaire ou un accord formel nécessite généralement un praticien d’insolvabilité agréé. "}
                          <a
                            href={WA_INELIGIBLE_FR}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-label font-medium underline underline-offset-4"
                          >
                            Demandez-nous d’examiner votre cas
                          </a>
                          .
                        </AlertDescription>
                      </Alert>
                    ) : eligibilityStatus === "clear" ? (
                      <Alert variant="default">
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        <AlertTitle>
                          Votre société semble éligible à la radiation
                          volontaire.
                        </AlertTitle>
                        <AlertDescription>
                          Nous confirmons ce point avant le dépôt.{" "}
                          <a
                            href="#plans"
                            className="font-label font-medium text-primary underline underline-offset-4"
                          >
                            Fermer ma société pour £199
                          </a>
                          .
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <Alert variant="default">
                        <ShieldCheck strokeWidth={1.75} className="size-4" />
                        <AlertDescription>
                          {answeredCount === 0
                            ? "Répondez à toutes les questions pour voir le résultat."
                            : `${ELIGIBILITY_QUESTIONS_FR.length - answeredCount} question(s) restante(s).`}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
                £199
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                tout compris, frais inclus
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
                ~90 jours
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                de la demande à la dissolution
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
                7 jours
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                pour notifier les parties intéressées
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
                      className="size-4 fill-primary text-primary"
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

        {/* Why close it now */}
        <Section surface="white" divider>
          <div
            data-surface="forest"
            className="grid grid-cols-1 items-center gap-gutter-xl rounded-xl bg-background p-gutter-lg text-foreground md:p-gutter-xl lg:grid-cols-12"
          >
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <span className="eyebrow">Pourquoi fermer maintenant</span>
              <Heading as="h2" variant="headline-md">
                Une société inutilisée continue de vous coûter chaque année.
              </Heading>
              <Text variant="body-md" muted prose>
                Même une société dormante doit déposer des comptes et une
                déclaration de confirmation (confirmation statement) chaque
                année, et ses administrateurs restent responsables des
                échéances. La fermer proprement met fin à ces obligations.
              </Text>
              <ul className="space-y-2.5 font-body text-body-sm text-ivory/90">
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-white"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Arrêtez les frais annuels
                    </strong>{" "}
                    de dépôt des comptes et des déclarations de confirmation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-white"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Évitez amendes et pénalités
                    </strong>{" "}
                    en cas d’oubli d’une échéance sur une société inactive.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-white"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Évitez une radiation forcée
                    </strong>{" "}
                    par Companies House dans votre dossier d’administrateur.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-white"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Rien de compliqué pour vous :
                    </strong>{" "}
                    les administrateurs signent en ligne et nous gérons le reste.
                  </span>
                </li>
              </ul>
              <div className="pt-1">
                <Button asChild size="lg">
                  <a href="#plans">
                    <span>Fermer ma société · £199</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-white/25 bg-white/5 p-gutter-lg lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 py-3 text-body-sm">
                <span className="text-ivory/85">
                  Comptes dormants, chaque année
                </span>
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  dès £249
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-white/15 py-3 text-body-sm">
                <span className="text-ivory/85">
                  Confirmation statement, chaque année
                </span>
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £100
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-white/15 py-3 text-body-sm font-semibold">
                <span className="text-foreground">
                  La garder ouverte, chaque année
                </span>
                <strong className="font-mono font-bold tabular-nums text-foreground">
                  dès £349
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 pt-4 text-title-md font-semibold">
                <span className="text-white">
                  La fermer proprement, une fois
                </span>
                <strong className="font-mono font-bold tabular-nums text-white">
                  £199
                </strong>
              </div>
            </div>
          </div>
        </Section>

        {/* How to dissolve timeline */}
        <Section id="how" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment dissoudre une société Ltd"
              title="De la demande à la dissolution, en environ 90 jours."
              description="Une société solvable et sans activité peut demander une radiation volontaire via le formulaire DS01 (£13 de frais officiels), signé par la majorité des administrateurs. Notifiez les parties intéressées sous 7 jours ; sans opposition après la publication à The Gazette, la société est dissoute."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3 lg:grid-cols-5">
              {TIMELINE_STEPS_FR.map((step) => (
                <Card key={step.time} variant="elevated">
                  <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-md">
                    <Badge variant="forest" className="w-fit font-mono tabular-nums">
                      {step.time}
                    </Badge>
                    <h3 className="font-title text-title-md text-primary">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {step.body}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div
              data-surface="forest"
              className="flex flex-col items-start gap-gutter-md rounded-xl bg-background p-gutter-lg text-foreground sm:flex-row sm:items-center md:p-gutter-xl"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                <PoundSterling strokeWidth={1.75} className="size-6" />
              </span>
              <div className="space-y-1">
                <h3 className="font-headline text-headline-sm text-foreground">
                  Videz le compte bancaire avant de déposer la demande
                </h3>
                <p className="font-body text-body-sm text-ivory/85">
                  Tout ce que la société détient encore à sa dissolution, y
                  compris l’argent sur son compte bancaire, est transféré à la
                  Couronne. Payez les créanciers, versez ce qui revient aux
                  actionnaires, puis clôturez le compte.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Before you apply checklist */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Avant de déposer la demande"
              title="Votre liste de contrôle de clôture."
              description="GOV.UK exige que l’activité soit clôturée légalement avant la radiation. Cochez chaque étape au fur et à mesure."
            />

            <FilingStampAnimation locale="fr" variant="dissolution" />

            <div className="grid grid-cols-1 gap-gutter-sm md:grid-cols-3">
              {CLOSING_CHECKLIST_FR.map((label, idx) => {
                const checked = Boolean(checkedItems[idx]);
                const id = `bf-check-${idx}`;
                return (
                  <label
                    key={label}
                    htmlFor={id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-gutter-md transition-colors duration-state-change ${
                      checked
                        ? "border-primary/40 bg-secondary text-muted-foreground line-through"
                        : "border-border bg-card text-foreground hover:border-primary/40"
                    }`}
                  >
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={(val) =>
                        setCheckedItems((prev) => ({
                          ...prev,
                          [idx]: val === true,
                        }))
                      }
                      className="mt-0.5"
                    />
                    <span className="font-body text-body-sm">{label}</span>
                  </label>
                );
              })}
            </div>

            <Text variant="label-sm" muted className="font-mono tabular-nums">
              {doneCount} sur {CLOSING_CHECKLIST_FR.length} terminé(s)
              {doneCount === CLOSING_CHECKLIST_FR.length
                ? " · prêt à déposer"
                : ""}
            </Text>

            <Card variant="ivory" className="border border-dashed border-primary/40">
              <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg sm:flex-row sm:items-center">
                <p className="font-body text-body-sm text-foreground">
                  <strong className="font-label text-primary">
                    Besoin de comptes finaux ou d’une déclaration fiscale finale ?
                  </strong>{" "}
                  Notre partenaire comptable les prépare. Les comptes dormants
                  démarrent à{" "}
                  <strong className="font-mono font-bold tabular-nums text-primary">
                    £249
                  </strong>
                  , sans TVA.
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="shrink-0 bg-card"
                >
                  <a
                    href={WA_ACCOUNTS_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Demander des comptes finaux</span>
                    <ArrowRight strokeWidth={1.75} className="size-3.5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Transparent pricing & order */}
        <Section id="plans" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Tarification transparente"
              title="Un tarif unique : £199. Tout pour fermer votre société dans les règles."
              description="Les frais Companies House de £13 sont inclus. Aucun compte à créer, aucune TVA, aucun supplément pour l’essentiel."
            />

            {orderSuccess && (
              <Alert variant="default" className="border-primary/40 bg-card">
                <CheckCircle2
                  strokeWidth={1.75}
                  className="size-4 text-primary"
                />
                <AlertTitle>Merci pour votre commande.</AlertTitle>
                <AlertDescription>
                  Stripe vous envoie votre reçu par e-mail. Nous vérifions
                  l’éligibilité de votre société et vous envoyons les documents
                  pour signature électronique.
                </AlertDescription>
              </Alert>
            )}

            {/* Three things we need */}
            <Card variant="elevated" className="border-s-4 border-s-gold">
              <CardContent className="flex flex-col gap-gutter-md p-gutter-lg">
                <Heading as="h3" variant="headline-sm">
                  Trois éléments nécessaires pour fermer votre société
                </Heading>
                <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={KeyRound} framed size="sm" />
                      <p className="font-label text-label-md font-semibold text-primary">
                        Votre code d’authentification société
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Le code à 6 caractères envoyé par Companies House à votre
                      siège social. Perdu ? Dites-le-nous et nous demandons son
                      remplacement.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={ShieldCheck} framed size="sm" />
                      <p className="font-label text-label-md font-semibold text-primary">
                        Un code personnel pour chaque {officerSingular}
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Le code reçu par chaque {officerSingular} après
                      vérification d’identité auprès de Companies House. Pas
                      encore de code ?{" "}
                      <Link
                        href="/fr/services/companies-house-identity-verification"
                        className="font-label font-medium text-primary underline underline-offset-4"
                      >
                        Nous nous en chargeons, £74 par personne
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={FileSignature} framed size="sm" />
                      <p className="font-label text-label-md font-semibold text-primary">
                        Accord des {officerPlural} et des PSC
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Les {officerPlural} et les personnes exerçant un contrôle
                      significatif confirment leur accord pour fermer la
                      société. {isLLP ? "Tous les" : "La majorité des"}{" "}
                      {officerPlural} signent ensuite la demande en ligne.
                    </p>
                  </div>
                </div>
                <Text
                  variant="label-sm"
                  muted
                  className="border-t border-border pt-3"
                >
                  Jusqu’à la dissolution effective (environ 90 jours après le
                  dépôt), les échéances et obligations légales de la société
                  restent actives.
                </Text>
              </CardContent>
            </Card>

            {/* Lookup + Featured Plan Card */}
            <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-gutter-lg">
              <Card variant="elevated">
                <CardContent className="flex flex-col gap-gutter-md p-gutter-lg">
                  <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-[1fr_auto]">
                    <FormField
                      id="diss-num"
                      label="Numéro de société"
                      required
                    >
                      <Input
                        ref={numInputRef}
                        id="diss-num"
                        maxLength={10}
                        placeholder="ex. 12345678"
                        autoComplete="off"
                        value={companyNumber}
                        onChange={(e) => setCompanyNumber(e.target.value)}
                        onBlur={() => {
                          if (companyNumber.trim()) handleLookup();
                        }}
                      />
                    </FormField>
                    <div className="flex items-end">
                      <Button
                        type="button"
                        variant="default"
                        onClick={handleLookup}
                        disabled={lookingUp}
                        className="w-full sm:w-auto"
                      >
                        <Search strokeWidth={1.75} className="size-4" />
                        <span>{lookingUp ? "Recherche…" : "Rechercher"}</span>
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-[140px_1fr]">
                    <FormField id="diss-type" label="Type de société">
                      <Select
                        value={entityType}
                        onValueChange={(v) =>
                          setEntityType(v as "LTD" | "LLP")
                        }
                      >
                        <SelectTrigger id="diss-type">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="LTD">Ltd</SelectItem>
                          <SelectItem value="LLP">LLP</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>
                    <FormField id="diss-name" label="Nom de la société">
                      <Input
                        id="diss-name"
                        maxLength={160}
                        placeholder="Nom de la société"
                        autoComplete="organization"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="diss-email"
                    label="E-mail pour les documents et le reçu"
                  >
                    <Input
                      ref={emailInputRef}
                      id="diss-email"
                      type="email"
                      placeholder="vous@exemple.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormField>

                  {lookupStatus && (
                    <Alert variant={lookupStatus.tone} aria-live="polite">
                      {lookupStatus.tone === "destructive" ? (
                        <AlertCircle strokeWidth={1.75} className="size-4" />
                      ) : lookupStatus.tone === "gold" ? (
                        <AlertTriangle strokeWidth={1.75} className="size-4" />
                      ) : (
                        <CheckCircle2 strokeWidth={1.75} className="size-4" />
                      )}
                      <AlertDescription>{lookupStatus.text}</AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              <Card
                data-surface="forest"
                className="overflow-hidden border border-white/25 bg-background text-foreground shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-white/20 px-gutter-lg py-2.5">
                  <Badge variant="forest">Tarif fixe unique</Badge>
                  <span className="font-mono text-label-sm text-ivory/80">
                    Sans TVA
                  </span>
                </div>
                <CardHeader className="gap-2">
                  <CardTitle className="font-headline text-headline-md text-foreground">
                    Dissolution de société
                  </CardTitle>
                  <CardDescription className="text-ivory/80">
                    Votre société fermée proprement, du début à la fin.
                  </CardDescription>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-display-md font-bold tabular-nums text-foreground">
                      £199
                    </span>
                    <span className="font-body text-body-sm text-ivory/80">
                      tout compris
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-lg">
                  <ul className="space-y-2.5">
                    {planFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 font-body text-body-sm text-ivory/90"
                      >
                        <Check
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-white"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2">
                    <Button
                      type="button"
                      size="lg"
                      disabled={submitting}
                      onClick={handleCheckout}
                      className="w-full"
                    >
                      <span>
                        {submitting
                          ? "Ouverture du paiement sécurisé…"
                          : "Payer £199 en toute sécurité"}
                      </span>
                      {!submitting && <ArrowRight strokeWidth={1.75} />}
                    </Button>
                    {submitMsg && (
                      <div
                        data-surface="white"
                        aria-live="polite"
                        className="rounded-md bg-card px-3 py-2 text-center font-body text-label-sm text-destructive"
                      >
                        {submitMsg}
                      </div>
                    )}
                    <PaymentLogos variant="forest" locale="fr" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card variant="elevated" className="border border-dashed border-primary/40">
              <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg sm:flex-row sm:items-center">
                <p className="font-body text-body-sm text-foreground">
                  <strong className="font-label text-primary">
                    Non éligible à la radiation volontaire ?
                  </strong>{" "}
                  Si la société a encore des dettes impayables ou fait face à
                  une action en justice, elle a besoin d’un praticien
                  d’insolvabilité agréé. Expliquez-nous votre situation et nous
                  vous orienterons.
                </p>
                <Button asChild variant="outline" size="sm" className="shrink-0">
                  <a
                    href={WA_INELIGIBLE_FR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Nous consulter d’abord</span>
                    <ArrowRight strokeWidth={1.75} className="size-3.5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Why it costs £199 table */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Pourquoi £199"
              title="La différence entre déposer un formulaire et fermer une société correctement."
              description="Les services low-cost déposent le DS01 et vous laissent gérer le reste. Une erreur peut entraîner une opposition, une restauration de la société ou une infraction pour l’administrateur."
            />

            <Card
              variant="elevated"
              className="overflow-hidden border border-border"
            >
              <Table>
                <TableHeader>
                  <TableRow
                    data-surface="forest"
                    className="bg-background hover:bg-background"
                  >
                    <TableHead className="text-foreground">
                      Ce qui est pris en charge
                    </TableHead>
                    <TableHead className="text-foreground">
                      Dépôt low-cost classique
                    </TableHead>
                    <TableHead className="text-white">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS_FR.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="font-label text-label-md font-medium text-primary">
                        {row.label}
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
          </div>
        </Section>

        {/* Four steps after order */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Après votre commande"
              title="Quatre étapes gérées par notre équipe."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {AFTER_ORDER_STEPS_FR.map((item) => (
                <Card key={item.step} variant="elevated">
                  <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                    <div className="flex items-center justify-between gap-2">
                      <BrandIcon icon={FileCheck2} framed size="sm" />
                      <Badge variant="ghost" className="font-mono tabular-nums">{item.step}</Badge>
                    </div>
                    <h3 className="font-title text-title-md text-primary">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {item.body}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Reviews */}
        <ReviewsSection surface="white" divider />

        {/* FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Dissolution de société : vos questions fréquentes.
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {DISSOLUTION_FAQS_FR.map((faq, i) => (
                  <AccordionItem key={faq.q} value={`faq-${i}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={WA_CLOSE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Posez votre question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* Final CTA */}
        <Section surface="forest" divider>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-md text-center">
            <Heading as="h2" variant="headline-lg">
              Fermez votre société dans les règles.
            </Heading>
            <Text variant="body-md" muted>
              <strong className="font-mono font-bold tabular-nums text-foreground">
                £199 tout compris
              </strong>
              , frais Companies House de £13 inclus. Sans TVA. Pris en charge de
              la vérification d’éligibilité jusqu’à la dissolution.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm">
              <Button size="lg" asChild>
                <a href="#plans">
                  <span>Fermer ma société</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href={WA_CLOSE_FR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Nous contacter</span>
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
