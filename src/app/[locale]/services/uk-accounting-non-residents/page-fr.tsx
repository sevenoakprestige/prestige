"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Globe,
  Info,
  Lock,
  Mail,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  BrandIcon,
  BrandLogo,
  Heading,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  buildWhatsAppUrl,
  CHECKOUT_WORKER_ENDPOINT,
} from "@/components/home/home-data";
import { cn } from "@/lib/utils";
import {
  BASE,
  BK,
  buildPlanRef,
  CATCHUP_HOURLY,
  CONTACT_EMAIL,
  DIV,
  DORMANT_FROM,
  EMP,
  FREEAGENT,
  GOOGLE_REVIEWS_URL,
  needsTeamReview,
  PAYROLL,
  PENSION,
  SA,
  SMALL,
  VATQ,
  VATREG,
  VATREG_ALONE,
  type BusinessModel,
  type CompanySize,
  type CompanyStatus,
  type FilingHistory,
  type PayPreference,
  type PaymentSchedule,
  type PlanAnswers,
  type PlanCode,
  type RouteCalculation,
  type RouteLine,
  type VatChoice,
} from "./accounting-data";

const ACCOUNTING_URL_FR =
  "https://www.sevenoakprestige.com/fr/services/uk-accounting-non-residents";

const PLAN_NAME_FR: Record<PlanCode, string> = {
  E: "Essential Accounting",
  M: "Managed Accounting",
  P: "Managed Plus",
};

const PLAN_TAGLINE_FR: Record<PlanCode, string> = {
  E: "Comptes annuels, CT600, Confirmation Statement",
  M: "Essential + tenue de livres mensuelle (25 transactions)",
  P: "Managed + 50 transactions + 1 Self Assessment",
};

const QUOTE_EXTRAS_FR = [
  {
    id: "catch-up",
    label: "Catch-up / overdue filings",
    displayLabel: "Rattrapage / dépôts en retard",
    title: "Rattrapage et déclarations en retard",
    priceLabel: `£${CATCHUP_HOURLY} par heure`,
    description:
      "Comptes annuels, déclarations CT600, Confirmation Statements ou tenue de livres en retard remis à jour. Nous estimons les heures et confirmons par écrit avant de commencer.",
  },
  {
    id: "xero",
    label: "Xero subscription",
    displayLabel: "Abonnement Xero",
    title: "Conserver votre propre abonnement Xero",
    priceLabel: "Facturé au tarif publié par Xero",
    description:
      "Vous utilisez déjà Xero ? Nous travaillons avec. Le multi-devises n'est disponible que sur les formules supérieures de Xero ; FreeAgent est donc généralement plus avantageux si vous opérez dans plusieurs devises.",
  },
] as const;

const QUOTE_LABELS_FR: Record<string, string> = {
  "Catch-up / overdue filings": "Sur devis",
  "Xero subscription": "Tarif Xero",
};

const QUOTE_DISPLAY_FR: Record<string, string> = {
  "Catch-up / overdue filings": "Rattrapage / dépôts en retard",
  "Xero subscription": "Abonnement Xero",
};

function formatGbp(amount: number): string {
  return (
    "£" +
    amount.toLocaleString("en-GB", {
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    })
  );
}

function computeRouteFr(code: PlanCode, a: PlanAnswers): RouteCalculation {
  const lines: RouteLine[] = [];
  const add = (label: string, amount: number) => lines.push({ label, amount });

  add(PLAN_NAME_FR[code], BASE[code]);
  if (a.small) {
    add("Supplément indicatif petite société (revue requise)", SMALL);
  }

  if (code === "E" && a.b > 0) {
    const rate = BK[a.b as 25 | 50 | 100];
    add(
      `Tenue de livres, jusqu'à ${a.b} transactions (£${rate} × 12)`,
      rate * 12
    );
  }
  if (code === "M" && a.b > 25) {
    const rate = BK[a.b as 50 | 100] - BK[25];
    add(
      `Complément tenue de livres jusqu'à ${a.b} transactions (£${rate} × 12)`,
      rate * 12
    );
  }
  if (code === "P" && a.b > 50) {
    const rate = BK[100] - BK[50];
    add(
      `Complément tenue de livres jusqu'à 100 transactions (£${rate} × 12)`,
      rate * 12
    );
  }

  const saPaid = code === "P" ? Math.max(0, a.sa - 1) : a.sa;
  if (code === "P" && a.sa >= 1) {
    add("Self Assessment dirigeant × 1 (inclus)", 0);
  }
  if (saPaid > 0) {
    add(`Self Assessment dirigeant × ${saPaid} (£${SA} unité)`, saPaid * SA);
  }
  if (a.vat) {
    add(`Déclarations de TVA × 4 trimestres (£${VATQ} unité)`, 4 * VATQ);
  }
  if (a.fa) {
    add(`Logiciel FreeAgent (£${FREEAGENT} × 12)`, FREEAGENT * 12);
  }
  if (a.vatReg) {
    add(`Immatriculation TVA (£${VATREG_ALONE} seule)`, VATREG);
  }
  if (a.payroll) {
    add(`Paie (PAYE), dirigeant (£${PAYROLL} × 12)`, PAYROLL * 12);
  }
  if (a.emp > 0) {
    add(
      `Paie, ${a.emp} employé${a.emp > 1 ? "s" : ""} supplémentaire${a.emp > 1 ? "s" : ""} (£${EMP * a.emp} × 12)`,
      EMP * a.emp * 12
    );
  }
  if (a.pension) {
    add(`Retraite auto-enrolment (£${PENSION} × 12)`, PENSION * 12);
  }
  if (a.div > 0) {
    add(
      `Bons de dividendes et procès-verbaux × ${a.div} (£${DIV} unité)`,
      DIV * a.div
    );
  }

  const total = lines.reduce((sum, l) => sum + l.amount, 0);
  return { code, lines, total, saPaid };
}

function compareRoutesFr(a: PlanAnswers) {
  const routes = (["E", "M", "P"] as PlanCode[]).map((code) =>
    computeRouteFr(code, a)
  );
  const best = routes.reduce(
    (min, curr) => (curr.total < min.total ? curr : min),
    routes[0]
  );
  const byCode: Record<PlanCode, RouteCalculation> = {
    E: routes[0],
    M: routes[1],
    P: routes[2],
  };
  return { routes, best, byCode };
}

function computeScheduleFr(
  a: PlanAnswers,
  r: RouteCalculation,
  payPref: PayPreference
): PaymentSchedule {
  const eligible = a.status === "new" && !a.small && !a.over;
  const monthly = eligible && payPref === "monthly";
  const oneOff = r.lines
    .filter(
      (l) =>
        l.label.startsWith("Immatriculation TVA") ||
        l.label.startsWith("Bons de dividendes")
    )
    .reduce((sum, l) => sum + l.amount, 0);
  const cents = Math.round((r.total - oneOff) * 100);
  const regularCents = Math.floor(cents / 12);
  const lastCents = cents - 11 * regularCents;
  const regular = regularCents / 100;
  const last = lastCents / 100;
  return {
    eligible,
    monthly,
    oneOff,
    regular,
    last,
    first: monthly ? regular + oneOff : r.total,
  };
}

function routeWhyFr(code: PlanCode, a: PlanAnswers): string {
  if (code === "E") {
    return a.b === 0
      ? "Vous n'avez besoin que des déclarations annuelles : Essential vous couvre au tarif le plus bas."
      : "Essential avec une option tenue de livres.";
  }
  if (code === "M") {
    return a.b <= 25
      ? "La tenue de livres mensuelle est incluse dans Managed, ce qui coûte moins cher que de l'ajouter à Essential."
      : "Managed avec un complément de tenue de livres est plus avantageux que Managed Plus car vous n'avez pas besoin du Self Assessment inclus.";
  }
  return "Managed Plus inclut déjà la tenue de livres jusqu'à 50 transactions et un Self Assessment dirigeant : c'est le total le plus bas pour vos besoins.";
}

interface DeadlineRowFr {
  label: string;
  date: Date;
  formatted: string;
  past: boolean;
}

function addMonthsUtc(d: Date, m: number): Date {
  const r = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1));
  const lastDay = new Date(
    Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)
  ).getUTCDate();
  const origLast = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)
  ).getUTCDate();
  const isEnd = d.getUTCDate() === origLast;
  r.setUTCDate(isEnd ? lastDay : Math.min(d.getUTCDate(), lastDay));
  return r;
}

function addDaysUtc(d: Date, n: number): Date {
  return new Date(d.getTime() + n * 86400000);
}

function parseUtcDate(value: string): Date | null {
  if (!value) return null;
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
}

function formatUtcDateFr(d: Date): string {
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function computeDeadlinesFr(yeValue: string, incValue: string): {
  rows: DeadlineRowFr[];
  longFirstPeriod: boolean;
} {
  const ye = parseUtcDate(yeValue);
  if (!ye) return { rows: [], longFirstPeriod: false };
  const inc = parseUtcDate(incValue);
  const today = new Date();

  const first =
    Boolean(inc) &&
    ye.getTime() - inc!.getTime() <= 18 * 31 * 86400000 &&
    ye.getTime() > inc!.getTime();

  let acc = addMonthsUtc(ye, 9);
  if (first && inc) {
    const a21 = addMonthsUtc(inc, 21);
    const a3 = addMonthsUtc(ye, 3);
    acc = a21 > a3 ? a21 : a3;
  }

  const raw: Array<[string, Date]> = [
    [
      `Comptes annuels à Companies House${first ? " (premiers comptes)" : ""}`,
      acc,
    ],
    ["Paiement de la Corporation Tax à HMRC", addDaysUtc(addMonthsUtc(ye, 9), 1)],
    ["Déclaration CT600 de Corporation Tax", addMonthsUtc(ye, 12)],
  ];

  if (inc) {
    let rev = new Date(
      Date.UTC(today.getUTCFullYear(), inc.getUTCMonth(), inc.getUTCDate())
    );
    if (addDaysUtc(rev, 14) < today) {
      rev = new Date(
        Date.UTC(today.getUTCFullYear() + 1, inc.getUTCMonth(), inc.getUTCDate())
      );
    }
    raw.push([
      "Prochain Confirmation Statement (si la date de revue correspond à l'anniversaire d'immatriculation)",
      addDaysUtc(rev, 14),
    ]);
  }

  const rows: DeadlineRowFr[] = raw.map(([label, date]) => ({
    label,
    date,
    formatted: formatUtcDateFr(date),
    past: date < today,
  }));

  const longFirstPeriod =
    Boolean(first && inc) && ye.getTime() - inc!.getTime() > 366 * 86400000;

  return { rows, longFirstPeriod };
}

/* ================= STATIC FRENCH CONTENT ================= */

const HERO_INCLUSIONS_FR = [
  {
    title: "Comptes annuels",
    subtitle: "Déposés auprès de Companies House",
    value: "Inclus",
    optional: false,
  },
  {
    title: "Déclaration d'impôt sur les sociétés (CT600)",
    subtitle: "Déposée auprès de HMRC",
    value: "Inclus",
    optional: false,
  },
  {
    title: "Confirmation Statement",
    subtitle: "Frais Companies House de £50 inclus",
    value: "Inclus",
    optional: false,
  },
  {
    title: "Suivi des échéances",
    subtitle: "Chaque date limite surveillée",
    value: "Inclus",
    optional: false,
  },
  {
    title: "Tenue de livres mensuelle",
    subtitle: undefined,
    value: "dès £89/mois",
    optional: true,
  },
  {
    title: "Déclarations de TVA",
    subtitle: undefined,
    value: "£119/trimestre",
    optional: true,
  },
  {
    title: "Logiciel FreeAgent, multi-devises",
    subtitle: "Économie potentielle de £420/an vs Xero Comprehensive",
    value: "£20/mois",
    optional: true,
    highlight: true,
  },
] as const;

const TRUST_STRIP_FR = [
  { title: "Même tarif annuel", subtitle: "Sans supplément de mensualisation" },
  {
    title: "Professionnels UK qualifiés",
    subtitle: "Travaux techniques réalisés par notre partenaire",
  },
  { title: "Onboarding à distance", subtitle: "Sous réserve d'éligibilité" },
  { title: "Non-résidents en priorité", subtitle: "Résidents UK bienvenus" },
  {
    title: "Sociétés nouvelles et existantes",
    subtitle: "Options de paiement claires",
  },
] as const;

interface PackageCardFr {
  code: PlanCode;
  stage: string;
  fit: string;
  title: string;
  price: string;
  priceSuffix: string;
  monthlyNote: string;
  subtitle: string;
  bestFor: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
  exclude: string;
  note?: string;
}

const PACKAGES_FR: PackageCardFr[] = [
  {
    code: "E",
    stage: "Démarrer",
    fit: "Pour les micro-entités éligibles",
    title: "Essential Accounting",
    price: "£699",
    priceSuffix: "/an",
    monthlyNote: "£58.25/mois × 12 pour les nouvelles sociétés éligibles",
    subtitle: "Conformité annuelle, sans tenue de livres",
    bestFor:
      "les sociétés récentes ou peu actives avec peu de transactions, lorsque vous tenez vos propres registres.",
    features: [
      "Comptes statutaires annuels",
      "Déclaration d'impôt sur les sociétés (CT600)",
      "Un confirmation statement, frais de dépôt en ligne standard inclus",
      "Coordination des échéances de conformité",
    ],
    ctaLabel: "Commencer — Essential",
    featured: false,
    exclude:
      "Tenue de livres en option dès £89/mois. Déclarations de TVA £119/trimestre. Logiciel comptable : FreeAgent £20/mois, ou votre propre Xero.",
  },
  {
    code: "M",
    stage: "Grandir",
    fit: "Pour les sociétés actives",
    title: "Managed Accounting",
    price: "£1,699",
    priceSuffix: "/an",
    monthlyNote:
      "£141.58/mois × 11 + £141.62 de dernière échéance · nouvelles sociétés éligibles uniquement",
    subtitle: "Tenue de livres mensuelle + conformité annuelle",
    bestFor:
      "les sociétés actives ayant des ventes et charges régulières, jusqu'à 25 transactions par mois.",
    features: [
      "Tout ce qui est inclus dans Essential",
      "Tenue de livres mensuelle, jusqu'à 25 transactions",
      "Mise à jour mensuelle des registres",
      "Coordination des justificatifs et questions sur les transactions",
    ],
    ctaLabel: "Commencer — Managed",
    featured: true,
    exclude:
      "Exclut les déclarations de TVA (£119/trimestre) et le logiciel : FreeAgent £20/mois, ou votre propre Xero.",
  },
  {
    code: "P",
    stage: "Évoluer",
    fit: "Pour les entreprises en croissance",
    title: "Managed Plus",
    price: "£2,199",
    priceSuffix: "/an dès",
    monthlyNote:
      "Dès £183.25/mois × 12, selon le périmètre · nouvelles sociétés éligibles uniquement",
    subtitle: "Capacité de transactions supérieure + déclaration personnelle",
    bestFor:
      "les sociétés en croissance jusqu'à 50 transactions par mois avec un dirigeant devant déposer un Self Assessment.",
    features: [
      "Tout ce qui est inclus dans Managed",
      "Tenue de livres mensuelle, jusqu'à 50 transactions au total",
      "Un Self Assessment dirigeant, le cas échéant",
      "Coordination client renforcée",
    ],
    ctaLabel: "Commencer — Managed Plus",
    featured: false,
    exclude:
      "Exclut les déclarations de TVA (£119/trimestre), le logiciel (FreeAgent £20/mois ou votre propre Xero) et le conseil fiscal transfrontalier complexe.",
    note: "Périmètre et tarif de départ indicatifs ; confirmés par notre équipe avant paiement.",
  },
];

const COMPARISON_ROWS_FR = [
  {
    feature: "Comptes annuels + CT600",
    essential: "Inclus",
    managed: "Inclus",
    plus: "Inclus",
  },
  {
    feature: "Confirmation statement",
    essential: "Inclus",
    managed: "Inclus",
    plus: "Inclus",
  },
  {
    feature: "Tenue de livres mensuelle",
    essential: "En option dès £89/mois",
    managed: "25 transactions",
    plus: "50 transactions",
  },
  {
    feature: "Self Assessment dirigeant",
    essential: "Option £200",
    managed: "Option £200",
    plus: "1 inclus",
  },
  {
    feature: "Déclarations de TVA",
    essential: "£119/trimestre",
    managed: "£119/trimestre",
    plus: "£119/trimestre",
  },
  {
    feature: "Logiciel comptable",
    essential: "FreeAgent £20/mois ou Xero",
    managed: "FreeAgent £20/mois ou Xero",
    plus: "FreeAgent £20/mois ou Xero",
  },
] as const;

const ONE_OFF_FILINGS_FR = [
  {
    title: "Comptes de société dormante",
    price: "Dès £249",
    subtitle: "Société sans activité",
    href: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai uniquement besoin de comptes de société dormante.\nNom de la société : "
    ),
  },
  {
    title: "Confirmation Statement",
    price: "£100",
    subtitle: "Dépôt annuel seul",
    href: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai uniquement besoin d'un Confirmation Statement.\nNom de la société : "
    ),
  },
  {
    title: "Self Assessment dirigeant",
    price: "£200",
    subtitle: "Par dirigeant",
    href: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai uniquement besoin d'une déclaration Self Assessment dirigeant.\nPays de résidence : "
    ),
  },
  {
    title: "Immatriculation TVA",
    price: "£144",
    subtitle: "£100 avec un forfait comptable",
    href: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai uniquement besoin d'une immatriculation à la TVA.\nNom de la société : "
    ),
  },
  {
    title: "Déclarations de TVA",
    price: "£119",
    subtitle: "Par trimestre",
    href: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai uniquement besoin de déclarations de TVA.\nNom de la société : "
    ),
  },
] as const;

const CREDENTIALS_FR = [
  {
    code: "ACCA",
    title: "Chartered Certified Accountant",
    body: "Association of Chartered Certified Accountants",
    description:
      "Expertise professionnelle en reporting financier, comptes annuels et fiscalité.",
  },
  {
    code: "FCCA",
    title: "Fellow Chartered Certified Accountant",
    body: "Association of Chartered Certified Accountants",
    description:
      "Statut de membre senior ACCA, reflétant une ancienneté et une formation continue soutenues.",
  },
  {
    code: "ACMA",
    title: "Associate Chartered Management Accountant",
    body: "Chartered Institute of Management Accountants (CIMA)",
    description:
      "Expertise en comptabilité de gestion, planification financière et performance d'entreprise.",
  },
  {
    code: "CGMA",
    title: "Chartered Global Management Accountant",
    body: "AICPA & CIMA",
    description:
      "Comptabilité de gestion et prise de décision financière stratégique dans un contexte international.",
  },
  {
    code: "ATT",
    title: "Association of Taxation Technicians",
    body: "Organisme fiscal professionnel britannique",
    description:
      "Connaissance spécialisée de la fiscalité britannique, incluant la conformité et l'application pratique des règles.",
  },
] as const;

const TRUST_PILLARS_FR = [
  {
    title: "Responsabilités claires",
    description:
      "Vos conditions d'engagement identifient précisément qui est responsable des travaux techniques et des dépôts.",
  },
  {
    title: "Qualifications confirmées par écrit",
    description:
      "Les qualifications et la couverture d'assurance responsabilité civile professionnelle sont confirmées avant engagement.",
  },
  {
    title: "Onboarding confidentiel",
    description:
      "Vos pièces d'identité et documents financiers passent par notre processus sécurisé, jamais par WhatsApp.",
  },
] as const;

const HOW_IT_WORKS_STEPS_FR = [
  {
    step: "01",
    title: "Choisissez votre forfait",
    description:
      "Construisez votre forfait en ligne et payez de manière sécurisée, ou demandez d'abord à notre équipe. Nous effectuons ensuite les vérifications d'identité et AML.",
  },
  {
    step: "02",
    title: "Autorisez et partagez",
    description:
      "Acceptez l'autorisation d'agent HMRC en ligne et transmettez vos documents de façon sécurisée. Si votre vérification d'identité Companies House n'est pas encore faite, nous vous guidons.",
  },
  {
    step: "03",
    title: "Approuvez. Nous déposons.",
    description:
      "Nous préparons vos comptes et déclarations, vous les approuvez, et nous les déposons. Vous recevez la preuve de chaque dépôt et le montant exact à payer, le cas échéant, ainsi que l'échéance.",
  },
] as const;

const SUBMITTED_FOR_YOU_FR = [
  "Comptes annuels auprès de Companies House",
  "Déclaration d'impôt sur les sociétés (CT600) auprès de HMRC",
  "Déclarations de TVA, si incluses",
  "Confirmation Statement",
  "Déclarations de paie (RTI), si incluses",
  "Self Assessment dirigeant, si inclus",
  "Réponses aux courriers HMRC et Companies House concernant vos dépôts",
] as const;

const WORKED_EXAMPLE_PROFILE_FR = [
  { label: "Dirigeant", value: "Réside à Dubaï, sans adresse au Royaume-Uni" },
  {
    label: "Activité",
    value: "Conseil, facturation de clients en USD et EUR",
  },
  { label: "Volume", value: "Environ 20 transactions bancaires par mois" },
  { label: "Banque", value: "Un compte multi-devises au Royaume-Uni" },
  { label: "Clôture", value: "31 mars" },
  {
    label: "TVA",
    value:
      "Non immatriculée : ses clients sont des entreprises hors Royaume-Uni, donc le conseil est généralement hors champ de la TVA britannique. Nous vérifions le statut TVA de chaque client, car le seuil UK peut ne pas s'appliquer à une société gérée depuis l'étranger.",
  },
] as const;

const WORKED_EXAMPLE_TIMELINE_FR = [
  {
    when: "Chaque mois",
    detail:
      "Les transactions en USD, EUR et GBP sont enregistrées et rapprochées dans FreeAgent.",
  },
  {
    when: "Après le 31 mars",
    detail:
      "Nous préparons les comptes annuels et le calcul de la Corporation Tax, puis vous les soumettons pour approbation en un clic.",
  },
  {
    when: "Avant le 31 décembre",
    detail:
      "Nous déposons les comptes auprès de Companies House pour vous (9 mois après la clôture).",
  },
  {
    when: "Avant le 1er janvier",
    detail:
      "Nous vous indiquons le montant exact de la Corporation Tax à payer et comment la régler (9 mois et 1 jour après la clôture).",
  },
  {
    when: "Avant le 31 mars",
    detail:
      "Nous déposons la déclaration CT600 auprès de HMRC pour vous (12 mois après la clôture), et votre Confirmation Statement à sa date anniversaire annuelle.",
  },
] as const;

const BOOKKEEPING_STEPS_FR = [
  {
    number: "1",
    title: "Connectez votre banque",
    description:
      "Reliez vos comptes à FreeAgent une seule fois. Les transactions remontent automatiquement lorsque votre banque prend en charge les flux.",
  },
  {
    number: "2",
    title: "Photographiez vos reçus",
    description:
      "Prenez vos reçus en photo depuis l'application mobile FreeAgent où que vous soyez, ou envoyez-les-nous par e-mail.",
  },
  {
    number: "3",
    title: "Nous faisons le reste",
    description:
      "Notre équipe catégorise, rapproche et ne vous sollicite que pour les éléments que nous ne pouvons pas identifier.",
  },
] as const;

const SWITCHING_STEPS_FR = [
  {
    step: "01",
    title: "Vous validez",
    description:
      "Choisissez votre forfait et complétez nos vérifications d'onboarding en ligne.",
  },
  {
    step: "02",
    title: "Nous contactons votre comptable actuel",
    description:
      "Nous demandons la lettre de décharge professionnelle, vos registres et vos derniers dépôts afin que rien ne soit perdu.",
  },
  {
    step: "03",
    title: "Vous acceptez une invitation HMRC",
    description:
      "Nous envoyons une demande d'autorisation d'agent que vous acceptez en ligne. Dès lors, les déclarations de votre forfait sont soumises à HMRC pour vous.",
  },
  {
    step: "04",
    title: "Vos échéances se poursuivent",
    description:
      "Nous vérifions les prochaines dates limites pour nous assurer qu'aucune obligation n'est manquée durant la transition.",
  },
] as const;

const FREEAGENT_FEATURES_FR = [
  {
    title: "Comptes bancaires en devises prises en charge",
    description:
      "GBP, EUR, USD et plus encore, avec flux bancaires automatiques lorsque votre banque les prend en charge.",
  },
  {
    title: "Factures et dépenses dans la devise de vos clients",
    description: "Facturez dans la devise utilisée par votre client.",
  },
  {
    title: "Taux de change appliqués automatiquement",
    description:
      "Les transactions en devises étrangères sont converties selon le taux de change applicable.",
  },
  {
    title: "Un seul jeu de registres en direct",
    description:
      "Votre comptable travaille dans la même comptabilité : plus aucun tableur à envoyer en fin d'exercice.",
  },
] as const;

const SOFTWARE_COMPARISON_FR = [
  {
    name: "Xero Grow",
    note: "£39/mois · sans multi-devises",
    price: "Non inclus",
    state: "excluded" as const,
  },
  {
    name: "Xero Comprehensive",
    note: "£55/mois",
    price: "£660",
    state: "neutral" as const,
  },
  {
    name: "FreeAgent, acheté en direct",
    note: "£33/mois",
    price: "£396",
    state: "neutral" as const,
  },
  {
    name: "FreeAgent via Seven Oak",
    note: "£20/mois",
    price: "£240",
    state: "winner" as const,
  },
] as const;

const QUICK_ANSWERS_FR = [
  {
    question: "Un non-résident peut-il engager un comptable britannique ?",
    answer:
      "Oui. Vous pouvez détenir et gérer une société UK Limited depuis n'importe quel pays et faire préparer ses comptes et déclarations fiscales à distance. Seven Oak Prestige gère l'onboarding et reste votre interlocuteur unique ; notre partenaire comptable britannique qualifié prépare et dépose les déclarations.",
  },
  {
    question: "Combien coûte la comptabilité d'une société UK ?",
    answer:
      "À partir de £699 par an pour une micro-entité, couvrant les comptes annuels, le CT600 et le Confirmation Statement. La tenue de livres mensuelle est incluse dans Managed (£1,699) ou ajoutée dès £89 par mois. Les déclarations de TVA sont à £119 par trimestre. Tous les prix sont fixes, sans TVA ajoutée.",
  },
  {
    question: "Quel logiciel comptable devrais-je utiliser ?",
    answer:
      "FreeAgent, si vous travaillez dans plusieurs devises. Il connecte des comptes bancaires en devises étrangères, avec flux bancaires automatiques et factures multi-devises, pour £20 par mois via Seven Oak. Xero gère aussi le multi-devises, mais uniquement sur ses formules supérieures. Déjà sur Xero ? Nous travaillons avec également.",
  },
  {
    question: "Dois-je me déplacer au Royaume-Uni ?",
    answer:
      "Non. Les vérifications d'identité, le partage de documents et les approbations se font en ligne, où que vous viviez. Vous gardez une visibilité complète sur chaque échéance, et nous vous indiquons exactement ce dont nous avons besoin et quand.",
  },
] as const;

const DEADLINES_AT_GLANCE_FR = [
  {
    num: "1",
    title: "Confirmation Statement",
    description:
      "Au moins une fois tous les 12 mois, déposé dans les 14 jours suivant la date de revue.",
  },
  {
    num: "2",
    title: "Paiement de la Corporation Tax",
    description:
      "Normalement dû 9 mois et 1 jour après la fin de votre exercice comptable.",
  },
  {
    num: "3",
    title: "Comptes annuels",
    description:
      "Premiers comptes 21 mois après l'immatriculation, puis 9 mois après chaque clôture d'exercice.",
  },
  {
    num: "4",
    title: "Déclaration CT600",
    description: "Due 12 mois après la fin de votre exercice comptable.",
  },
] as const;

const WHO_WE_HELP_FR = [
  {
    num: "01",
    title: "UK Ltd nouvellement créée",
    description:
      "Comprenez votre premier exercice comptable, vos obligations de tenue de registres et vos prochaines échéances Companies House et HMRC.",
    cta: "Discuter de ma première année",
    href: "#start",
    external: false,
  },
  {
    num: "02",
    title: "Société active, dirigeant à l'étranger",
    description:
      "Coordonnez vos comptes de fin d'exercice, votre CT600 et, si inclus dans votre forfait, la tenue de livres continue depuis l'étranger.",
    cta: "Découvrir les forfaits annuels",
    href: "#packages",
    external: false,
  },
  {
    num: "03",
    title: "Dormante, en retard ou complexe",
    description:
      "Comptes de société dormante dès £249. Déclarations en retard ? Nous confirmons ce qui peut être fait et le délai avant tout engagement. Les dossiers transfrontaliers font l'objet d'une revue individuelle.",
    cta: "Nous écrire pour vos dépôts",
    href: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, ma société UK a un dépôt en retard.\nNom de la société : \nCe qui est en retard : \nPouvez-vous me dire ce qui peut être fait et dans quel délai ?"
    ),
    external: true,
  },
] as const;

const ACCOUNTING_REVIEWS_FR = [
  {
    name: "Raphael",
    initials: "RA",
    role: "Fondateur basé hors Royaume-Uni",
    quote:
      "Je suis basé dans un autre pays et j'avais besoin d'immatriculer ma startup à Londres, et toute l'expérience a été absolument fluide.",
  },
  {
    name: "Pooja P.",
    initials: "PP",
    role: "Fondatrice pour la première fois",
    quote:
      "Très professionnels, disponibles à la fois sur les horaires IST et BST. Ils répondent rapidement par message en cas d'urgence.",
  },
  {
    name: "Safaat S.",
    initials: "SS",
    role: "Entrepreneur du Bangladesh",
    quote:
      "Créer une société britannique depuis l'étranger peut sembler complexe, mais leur équipe a tout rendu simple et facile à comprendre.",
  },
  {
    name: "Hussein E.",
    initials: "HE",
    role: "Immatriculation de société UK",
    quote:
      "L'équipe a été réactive, professionnelle et serviable tout au long du processus. Je suis très satisfait de l'expérience.",
  },
  {
    name: "Elero Store",
    initials: "ES",
    role: "Résident irakien",
    quote:
      "Ils m'ont guidé étape par étape dans le KYC, la conformité et la création de société au Royaume-Uni… ma société UK a été immatriculée avec succès.",
  },
  {
    name: "Korhan K.",
    initials: "KK",
    role: "Création de société UK",
    quote:
      "Parmi les nombreuses options disponibles pour la création de société, nous sommes extrêmement satisfaits d'avoir travaillé avec Seven Oak Prestige.",
  },
] as const;

const ACCOUNTING_FAQS_FR = [
  {
    question: "Dois-je déposer quoi que ce soit moi-même auprès de HMRC ou Companies House ?",
    answer:
      "En général, non. Nous vous envoyons une demande d'autorisation d'agent HMRC ; une fois acceptée en ligne, nous préparons et déposons vos déclarations au nom de votre société : comptes annuels, CT600, déclarations de TVA, Confirmation Statement et, le cas échéant, paie et Self Assessment. Vous approuvez vos comptes avant le dépôt et recevez confirmation de chaque soumission. Deux éléments restent à votre charge : le paiement de l'impôt lui-même (nous vous indiquons le montant exact et la procédure) et votre vérification d'identité Companies House en tant que dirigeant, pour laquelle nous vous guidons.",
  },
  {
    question: "Puis-je engager un comptable britannique si je vis hors du Royaume-Uni ?",
    answer:
      "Oui. Si vous détenez ou dirigez une société UK Limited depuis l'étranger, vous pouvez organiser ses comptes britanniques et sa conformité fiscale à distance. Seven Oak coordonne l'onboarding, la collecte des documents et la communication avec notre partenaire comptable britannique. Nous examinons l'activité de la société, son historique de dépôts et les exigences de vérification d'identité avant d'accepter un mandat.",
  },
  {
    question: "Que faire si ma société UK est dormante ?",
    answer:
      "Si votre UK Ltd est réellement dormante, elle peut nécessiter un service différent d'une société commerciale active. Les sociétés dormantes doivent généralement déposer des comptes à Companies House et un confirmation statement ; les exigences HMRC dépendent du statut fiscal de la société et des avis reçus. L'accompagnement pour comptes dormants est proposé séparément dès £249, sous réserve d'éligibilité et de périmètre.",
  },
  {
    question:
      "Que se passe-t-il si mes comptes Companies House ou ma CT600 sont déjà en retard ?",
    answer:
      "Nous pouvons évaluer les comptes Companies House, confirmation statements et déclarations HMRC en retard pour une UK Ltd existante, y compris gérée depuis l'étranger. Envoyez votre numéro de société et les périodes concernées afin que nous identifiions ce qui manque et vous fournissions un devis de rattrapage séparé. Les pénalités de retard, intérêts et reconstructions complexes ne sont pas inclus dans les forfaits annuels standard.",
  },
  {
    question: "Pourquoi recommandez-vous FreeAgent plutôt que Xero ?",
    answer:
      "FreeAgent inclut le multi-devises dans chaque forfait : comptes bancaires, factures et dépenses en devises étrangères, avec conversion automatique des taux de change. Xero n'inclut le multi-devises que dans son forfait Comprehensive, à £55 par mois hors TVA. Via Seven Oak, FreeAgent coûte £20 par mois, soit environ £420 d'économie par an par rapport à Xero Comprehensive. Si vous utilisez déjà Xero, nous travaillons avec au tarif publié par Xero.",
  },
  {
    question: "Qu'est-ce qui est inclus dans Managed Plus ?",
    answer:
      "Managed Plus inclut les services de Managed, la tenue de livres jusqu'à 50 transactions par mois et une déclaration Self Assessment dirigeant le cas échéant, selon le forfait approuvé. Il ne couvre pas automatiquement les dirigeants supplémentaires, les déclarations fiscales personnelles à l'étranger ni le conseil fiscal transfrontalier spécialisé. Nous confirmons l'éligibilité et le périmètre avant engagement.",
  },
  {
    question: "Qu'est-ce qui compte comme une transaction en tenue de livres ?",
    answer:
      "En tenue de livres, une transaction correspond généralement à un élément enregistrable tel qu'un encaissement client, un paiement fournisseur, une dépense ou des frais bancaires. Les versements e-commerce peuvent regrouper plusieurs ventes, remboursements et frais sous-jacents : un seul virement bancaire ne correspond donc pas nécessairement à une seule transaction comptable. Nous confirmons la méthode de comptage et les documents sources de votre plateforme avant validation du forfait.",
  },
  {
    question: "Qu'est-ce qui est inclus dans le forfait Essential Accounting ?",
    answer:
      "Essential Accounting est conçu pour une micro-entité éligible et couvre les comptes statutaires annuels, la déclaration d'impôt sur les sociétés CT600 et un confirmation statement annuel, incluant ses frais de dépôt en ligne standard auprès de Companies House, dans le périmètre convenu. La tenue de livres peut être ajoutée dès £89/mois, les déclarations de TVA à £119/trimestre et un Self Assessment dirigeant à £200. Le logiciel comptable est séparé : FreeAgent est disponible via nous à £20/mois, ou vous pouvez conserver votre propre abonnement Xero.",
  },
  {
    question: "Qu'est-ce qui est inclus dans Managed Accounting ?",
    answer:
      "Managed Accounting inclut les services d'Essential et la tenue de livres jusqu'à 25 transactions par mois, comme indiqué dans le forfait approuvé. Il convient aux sociétés ayant besoin d'un suivi continu de leurs registres toute l'année plutôt qu'uniquement en fin d'exercice. Le comptage des transactions, la transmission des pièces et tout travail hors forfait sont convenus avant l'onboarding.",
  },
  {
    question: "Les déclarations de TVA sont-elles incluses dans vos forfaits ?",
    answer:
      "L'immatriculation à la TVA et les déclarations trimestrielles de TVA sont distinctes des forfaits comptables annuels. Notre service de déclaration de TVA est à £119 par trimestre et peut être ajouté à tout forfait, selon le périmètre ; l'immatriculation à la TVA est à £100 lorsqu'elle est ajoutée à un forfait comptable (£144 seule). La nécessité de s'immatriculer à la TVA dépend de vos prestations, de votre chiffre d'affaires, du lieu des biens et des règles UK applicables.",
  },
  {
    question:
      "Vos prix annuels incluent-ils les frais de Confirmation Statement de Companies House ?",
    answer:
      "Oui. Les forfaits annuels incluent un dépôt standard de confirmation statement et ses frais officiels en ligne Companies House dans le périmètre convenu. Le confirmation statement est distinct des comptes annuels et confirme les informations clés de la société ; les modifications de registres ou dépôts exceptionnels peuvent nécessiter une assistance séparée.",
  },
  {
    question: "Que se passe-t-il si je dépasse la limite de transactions mensuelles ?",
    answer:
      "Si vous prévoyez de dépasser l'allocation mensuelle de votre forfait, informez-nous avant l'onboarding. Nous examinerons vos écritures bancaires, factures, processeurs de paiement et rapports de marketplaces afin d'estimer le volume réel. Tout travail supplémentaire ou changement de forfait vous sera expliqué et validé avant toute facturation additionnelle.",
  },
  {
    question:
      "Dois-je avoir un dirigeant résident au Royaume-Uni ou voyager au UK pour utiliser votre service ?",
    answer:
      "Vous n'avez généralement pas besoin de nommer un dirigeant résident au Royaume-Uni ni de vous déplacer simplement pour gérer la comptabilité d'une UK Ltd existante. Vous pouvez fournir les documents et compléter l'onboarding à distance, sous réserve des vérifications d'identité et de la nature de l'activité. Cela ne détermine pas si la société a des obligations distinctes de résidence fiscale au Royaume-Uni ou à l'étranger.",
  },
  {
    question: "Pouvez-vous reprendre le dossier auprès de mon comptable UK actuel ?",
    answer:
      "Oui, nous pouvons généralement étudier la reprise comptable d'une UK Ltd existante, même si un autre prestataire l'a créée. Nous demanderons les comptes précédents, dépôts CT600, registres comptables, autorisations et, si applicable, les éléments de passation professionnelle. Toute période en retard ou incomplète est évaluée séparément afin que le forfait courant démarre sur des bases saines.",
  },
  {
    question: "Quels documents sont nécessaires pour démarrer ?",
    answer:
      "Pour une UK Ltd existante, nous commençons généralement par le numéro de société, les coordonnées des dirigeants et bénéficiaires effectifs, les derniers comptes et déclarations fiscales, les relevés bancaires et les justificatifs de ventes ou dépenses. Les activités e-commerce peuvent également nécessiter les exports de processeurs de paiement et marketplaces. Nous fournissons une liste de documents sécurisée et adaptée après l'examen initial.",
  },
] as const;

const EXPERT_GUIDES_FR = [
  {
    title: "Combien coûte un comptable pour une société UK Limited ?",
    description: "Honoraires, comptes annuels, CT600 et tenue de livres.",
    cta: "Lire le guide des tarifs",
    href: "/fr/blog/uk-ltd-accounting-cost",
  },
  {
    title: "Ai-je besoin d'un comptable si je vis à l'étranger ?",
    description: "Vos obligations au Royaume-Uni et quand un accompagnement est utile.",
    cta: "Lire le guide non-résident",
    href: "/fr/blog/do-i-need-accountant-uk-company-non-resident",
  },
] as const;

const OFFICIAL_GUIDANCE_FR = [
  {
    title: "Comptes annuels d'une société UK",
    href: "https://www.gov.uk/annual-accounts",
  },
  {
    title: "Déclarations Corporation Tax",
    href: "https://www.gov.uk/company-tax-returns",
  },
  {
    title: "Gérer une société UK Limited",
    href: "https://www.gov.uk/running-a-limited-company",
  },
] as const;

const JSON_LD_SERVICE_FR = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Comptabilité de Société UK Limited pour Non-Résidents",
  serviceType: "Comptabilité de société UK Limited et coordination de conformité fiscale",
  url: ACCOUNTING_URL_FR,
  provider: {
    "@type": "Organization",
    name: "Seven Oak Prestige Ltd",
    url: "https://www.sevenoakprestige.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "124 City Road",
      addressLocality: "London",
      postalCode: "EC1V 2NX",
      addressCountry: "GB",
    },
  },
  areaServed: { "@type": "Place", name: "Monde entier" },
  audience: {
    "@type": "Audience",
    audienceType: "Propriétaires et dirigeants non-résidents de sociétés UK Limited",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Essential Accounting",
      price: "699",
      priceCurrency: "GBP",
      url: `${ACCOUNTING_URL_FR}#packages`,
      description: "Forfait de conformité annuelle ; éligibilité et périmètre applicables",
    },
    {
      "@type": "Offer",
      name: "Managed Accounting",
      price: "1699",
      priceCurrency: "GBP",
      url: `${ACCOUNTING_URL_FR}#packages`,
      description: "Forfait comptabilité annuelle et tenue de livres mensuelle ; périmètre applicable",
    },
    {
      "@type": "Offer",
      name: "Managed Plus",
      price: "2199",
      priceCurrency: "GBP",
      url: `${ACCOUNTING_URL_FR}#packages`,
      description: "Prix de départ ; les honoraires finaux dépendent du périmètre",
    },
    {
      "@type": "Offer",
      name: "Option tenue de livres, jusqu'à 25 transactions par mois",
      price: "89",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "89",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "Option tenue de livres, jusqu'à 50 transactions par mois",
      price: "119",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "119",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "Option tenue de livres, jusqu'à 100 transactions par mois",
      price: "159",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "159",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "Déclaration de TVA",
      price: "119",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "119",
        priceCurrency: "GBP",
        unitText: "quarter",
      },
    },
    {
      "@type": "Offer",
      name: "Self Assessment dirigeant",
      price: "200",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "Immatriculation TVA avec un forfait comptable",
      price: "100",
      priceCurrency: "GBP",
    },
    {
      "@type": "Offer",
      name: "Paie, dirigeant",
      price: "39",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "39",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
    {
      "@type": "Offer",
      name: "Logiciel comptable FreeAgent",
      price: "20",
      priceCurrency: "GBP",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "20",
        priceCurrency: "GBP",
        unitText: "month",
      },
    },
  ],
  description:
    "Comptabilité à prix fixe pour sociétés UK Limited détenues par des non-résidents : comptes annuels, déclaration CT600, Confirmation Statement, tenue de livres, déclarations de TVA, Self Assessment dirigeant et paie, assurés à distance par un partenaire comptable britannique qualifié.",
};

const JSON_LD_BREADCRUMB_FR = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: "https://www.sevenoakprestige.com/fr/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Comptabilité pour Non-Résidents",
      item: ACCOUNTING_URL_FR,
    },
  ],
};

const JSON_LD_FAQ_FR = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ACCOUNTING_FAQS_FR.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const PLAN_BUILDER_STEPS = [
  "Votre société",
  "Meilleur choix",
  "Options",
  "Paiement",
] as const;

const STATUS_LABELS: Record<CompanyStatus, string> = {
  active: "Active / en activité",
  new: "Nouvellement immatriculée",
  dormant: "Dormante / sans activité",
  unsure: "Je ne sais pas",
};

const HISTORY_LABELS: Record<FilingHistory, string> = {
  no: "Non",
  yes: "Oui",
  unsure: "Je ne sais pas",
};

const MODEL_LABELS: Record<BusinessModel, string> = {
  standard: "Services / autre",
  ecom: "E-commerce / marketplace",
  complex: "Structure internationale complexe",
};

const BAND_LABELS: Record<string, string> = {
  "0": "Non, clôture annuelle seule",
  "25": "Oui, jusqu'à 25 par mois",
  "50": "Oui, 26 à 50 par mois",
  "100": "Oui, 51 à 100 par mois",
  "101": "Oui, plus de 100 par mois",
};

const VAT_LABELS: Record<VatChoice, string> = {
  yes: "Oui",
  no: "Non",
  unsure: "Je ne sais pas",
};

const ENQUIRY_PACKAGES = [
  "Pas encore sûr",
  "Essential Accounting",
  "Managed Accounting",
  "Managed Plus",
  "Aidez-moi à choisir",
] as const;

const ENQUIRY_ACTIVITIES = [
  "Société active / commerciale",
  "Nouvellement immatriculée",
  "Dormante / sans activité",
  "E-commerce / Amazon",
  "Déclarations en retard",
  "Autre / pas sûr",
] as const;

export default function AccountingPageFr() {
  /* ---------------- Plan Builder State ---------------- */
  const builderRef = React.useRef<HTMLDivElement | null>(null);
  const reviewsScrollRef = React.useRef<HTMLDivElement | null>(null);
  const scrollReviews = (direction: "prev" | "next") => {
    const el = reviewsScrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 300);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };
  const [step, setStep] = React.useState(0);
  const [prefPlan, setPrefPlan] = React.useState<PlanCode | null>(null);
  const [chosenRoute, setChosenRoute] = React.useState<PlanCode | null>(null);

  const [status, setStatus] = React.useState<CompanyStatus>("active");
  const [history, setHistory] = React.useState<FilingHistory>("no");
  const [model, setModel] = React.useState<BusinessModel>("standard");
  const [size, setSize] = React.useState<CompanySize>("micro");
  const [bandRaw, setBandRaw] = React.useState<string>("0");
  const [vatAsk, setVatAsk] = React.useState<VatChoice>("no");
  const [saCount, setSaCount] = React.useState<string>("0");

  const [payroll, setPayroll] = React.useState(false);
  const [empCount, setEmpCount] = React.useState("0");
  const [pension, setPension] = React.useState(false);
  const [divEnabled, setDivEnabled] = React.useState(false);
  const [divQty, setDivQty] = React.useState("1");
  const [vatReg, setVatReg] = React.useState(false);
  const [freeagent, setFreeagent] = React.useState(false);
  const [quotes, setQuotes] = React.useState<string[]>([]);

  const [payPref, setPayPref] = React.useState<PayPreference>("annual");
  const [email, setEmail] = React.useState("");
  const [confirmTerms, setConfirmTerms] = React.useState(false);
  const [payBusy, setPayBusy] = React.useState(false);
  const [payStatus, setPayStatus] = React.useState("");

  /* ---------------- Deadline Finder State ---------------- */
  const [dfYe, setDfYe] = React.useState("");
  const [dfInc, setDfInc] = React.useState("");
  const [dfSubmitted, setDfSubmitted] = React.useState(false);
  const [dfError, setDfError] = React.useState("");

  /* ---------------- Enquiry Form State ---------------- */
  const [enqPkg, setEnqPkg] = React.useState<string>("Pas encore sûr");
  const [enqCompany, setEnqCompany] = React.useState("");
  const [enqCountry, setEnqCountry] = React.useState("");
  const [enqActivity, setEnqActivity] = React.useState<string>(
    "Société active / commerciale"
  );
  const [enqNote, setEnqNote] = React.useState("");
  const [enqError, setEnqError] = React.useState("");

  /* ---------------- Derived Plan Calculations ---------------- */
  const bandNum = Number(bandRaw) || 0;
  const clampedBand: 0 | 25 | 50 | 100 =
    bandNum >= 100 ? 100 : bandNum >= 50 ? 50 : bandNum >= 25 ? 25 : 0;

  const answers: PlanAnswers = React.useMemo(
    () => ({
      status,
      history,
      model,
      small: size === "small",
      band: bandNum,
      b: clampedBand,
      over: bandNum > 100,
      vat: vatAsk === "yes",
      vatAsk,
      sa: Number(saCount) || 0,
      payroll,
      emp: payroll ? Number(empCount) || 0 : 0,
      pension: payroll && pension,
      div: divEnabled ? Number(divQty) || 1 : 0,
      vatReg: vatReg && vatAsk !== "yes",
      fa: freeagent,
    }),
    [
      status,
      history,
      model,
      size,
      bandNum,
      clampedBand,
      vatAsk,
      saCount,
      payroll,
      empCount,
      pension,
      divEnabled,
      divQty,
      vatReg,
      freeagent,
    ]
  );

  const cmp = React.useMemo(() => compareRoutesFr(answers), [answers]);
  const activeRouteCode: PlanCode = chosenRoute
    ? chosenRoute
    : prefPlan
      ? prefPlan
      : cmp.best.code;
  const activeRoute = cmp.byCode[activeRouteCode];
  const activeSchedule = React.useMemo(
    () =>
      computeScheduleFr(
        answers,
        activeRoute,
        payPref === "monthly" &&
          status === "new" &&
          size !== "small" &&
          bandNum <= 100
          ? "monthly"
          : "annual"
      ),
    [answers, activeRoute, payPref, status, size, bandNum]
  );

  const teamReviewRequired =
    activeSchedule.monthly || needsTeamReview(answers, activeRoute, quotes);
  const saveVsSeparate = cmp.byCode.E.total - activeRoute.total;
  const planRef = buildPlanRef(answers, activeRoute, quotes);

  const planSummaryText = React.useMemo(() => {
    const planLabel =
      activeRoute.code === "E" && answers.b > 0
        ? "Essential + options"
        : PLAN_NAME_FR[activeRoute.code];
    return [
      `Forfait : ${planLabel}`,
      ...activeRoute.lines.map(
        (l) => `· ${l.label} : ${l.amount ? formatGbp(l.amount) : "Inclus"}`
      ),
      `Total annuel : ${formatGbp(activeRoute.total)}`,
      `Tarifié séparément : ${
        quotes
          .map(
            (q) =>
              `${QUOTE_DISPLAY_FR[q] || q} (${QUOTE_LABELS_FR[q] || "sur devis"})`
          )
          .join(", ") || "Aucun"
      }`,
      `Statut société : ${STATUS_LABELS[answers.status]}`,
      `Historique dépôts : ${HISTORY_LABELS[answers.history]}`,
      `Modèle économique : ${MODEL_LABELS[answers.model]}`,
      `Taille société : ${answers.small ? "Revue requise" : "Probablement micro-entité"}`,
      `Transactions/mois : ${answers.over ? "Plus de 100" : answers.b || "Clôture annuelle seule"}`,
    ];
  }, [activeRoute, answers, quotes]);

  const scrollToBuilderTop = () => {
    builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectPackageCard = (code: PlanCode) => {
    setPrefPlan(code);
    setChosenRoute(null);
    setStep(0);
    setPayStatus("");
    const el = document.getElementById("plan-builder");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleStepChange = (next: number) => {
    if (step === 0 && next === 1) {
      setChosenRoute(prefPlan ?? cmp.best.code);
    }
    setStep(Math.max(0, Math.min(3, next)));
    setPayStatus("");
    scrollToBuilderTop();
  };

  const toggleQuote = (label: string, checked: boolean) => {
    setQuotes((prev) =>
      checked
        ? prev.includes(label)
          ? prev
          : [...prev, label]
        : prev.filter((item) => item !== label)
    );
  };

  const openBuilderWhatsApp = () => {
    const lines = [
      "Bonjour Seven Oak Prestige, j'ai une question concernant la comptabilité UK.",
      `Référence : ${planRef}`,
      ...(step > 0 ? planSummaryText : []),
      "Ma question :",
    ];
    window.open(
      buildWhatsAppUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCheckout = async () => {
    if (step !== 3) {
      handleStepChange(3);
      return;
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setPayStatus("Veuillez saisir une adresse e-mail valide pour votre reçu.");
      document.getElementById("af-email")?.focus();
      return;
    }
    if (!confirmTerms) {
      setPayStatus(
        "Veuillez confirmer que vous comprenez les conditions d'engagement de 12 mois."
      );
      document.getElementById("af-confirm")?.focus();
      return;
    }

    setPayStatus("");

    if (teamReviewRequired || !CHECKOUT_WORKER_ENDPOINT) {
      const msg = [
        "Bonjour l'équipe Seven Oak Prestige, je souhaite démarrer un forfait comptable.",
        `Référence : ${planRef}`,
        ...planSummaryText,
        `Préférence de paiement : ${
          activeSchedule.monthly
            ? `12 mensualités ; 11 × ${formatGbp(activeSchedule.regular)} + dernière ${formatGbp(activeSchedule.last)} ; options ponctuelles ${formatGbp(activeSchedule.oneOff)}`
            : "Paiement annuel"
        }`,
        `Premier paiement estimé : ${formatGbp(activeSchedule.first)}`,
        `E-mail : ${trimmedEmail}`,
        "Merci de confirmer l'éligibilité, le périmètre et les conditions de paiement.",
      ].join("\n");
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      return;
    }

    setPayBusy(true);
    setPayStatus("Ouverture du paiement sécurisé Stripe…");
    try {
      const res = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: "accounting",
          route: activeRoute.code,
          band: answers.b,
          small: answers.small,
          sa: answers.sa,
          vat: answers.vat,
          payroll: answers.payroll,
          employees: answers.emp,
          pension: answers.pension,
          dividends: answers.div,
          vatReg: answers.vatReg,
          freeagent: answers.fa,
          quotes,
          email: trimmedEmail,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        const parsed = new URL(data.url);
        if (
          parsed.protocol !== "https:" ||
          parsed.hostname !== "checkout.stripe.com"
        ) {
          throw new Error("Unexpected checkout URL");
        }
        window.location.assign(parsed.href);
        return;
      }
      throw new Error(data.error || "checkout");
    } catch {
      setPayBusy(false);
      setPayStatus(
        "Le paiement sécurisé n'a pas pu s'ouvrir. Veuillez réessayer ou contacter notre équipe sur WhatsApp."
      );
    }
  };

  /* ---------------- Deadline Finder Logic ---------------- */
  const deadlineResult = React.useMemo(() => {
    if (!dfSubmitted || !dfYe) return { rows: [], longFirstPeriod: false };
    return computeDeadlinesFr(dfYe, dfInc);
  }, [dfSubmitted, dfYe, dfInc]);

  const handleDeadlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dfYe) {
      setDfError("Veuillez saisir votre date de clôture d'exercice.");
      setDfSubmitted(false);
      return;
    }
    setDfError("");
    setDfSubmitted(true);
  };

  /* ---------------- Enquiry Form Logic ---------------- */
  const buildEnquiry = () => {
    if (!enqCountry.trim()) {
      setEnqError("Veuillez indiquer votre pays de résidence.");
      document.getElementById("enq-country")?.focus();
      return null;
    }
    setEnqError("");
    return {
      packageName: enqPkg,
      message: [
        "Bonjour Seven Oak Prestige,",
        "Je souhaite me renseigner sur la comptabilité de société UK Limited pour non-résidents.",
        "Référence : SOP-ACC-NR-V11",
        `Forfait : ${enqPkg}`,
        `Société : ${enqCompany.trim() || "Non renseigné"}`,
        `Pays de résidence : ${enqCountry.trim()}`,
        `Activité de la société : ${enqActivity}`,
        `Informations complémentaires : ${enqNote.trim() || "Aucune"}`,
        "Merci de m'indiquer les prochaines étapes.",
      ].join("\n"),
    };
  };

  const handleEnquiryWhatsApp = () => {
    const enquiry = buildEnquiry();
    if (!enquiry) return;
    window.open(
      buildWhatsAppUrl(enquiry.message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleEnquiryEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    const enquiry = buildEnquiry();
    if (!enquiry) return;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Demande Comptabilité UK | ${enquiry.packageName}`
    )}&body=${encodeURIComponent(enquiry.message)}`;
  };

  const payButtonLabel = teamReviewRequired
    ? activeSchedule.monthly
      ? "Demander mon échéancier mensuel"
      : "Demander mon devis vérifié"
    : `Payer ${formatGbp(activeRoute.total)} de manière sécurisée`;

  const payMetaText = teamReviewRequired
    ? "Notre équipe confirme votre éligibilité et vous envoie votre échéancier"
    : "Paiement sécurisé par carte via Stripe · votre forfait exact est transmis";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SERVICE_FR) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD_BREADCRUMB_FR),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_FAQ_FR) }}
      />

      <main>
        {/* 1. HERO (Forest Surface) */}
        <Section
          surface="forest"
          className="relative overflow-hidden pt-12 pb-16 md:py-20"
        >
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Accueil", href: "/fr" },
              { label: "Services", href: "/fr#services" },
              { label: "Comptabilité UK non-résidents" },
            ]}
          />
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.22fr_0.82fr]">
            <div className="flex flex-col gap-gutter-md">
              <span className="eyebrow">
                Conçu pour les dirigeants hors UK · Résidents UK bienvenus
              </span>
              <Heading as="h1" variant="display-lg" className="text-foreground">
                Comptabilité de Société UK Limited pour Non-Résidents
              </Heading>
              <p className="font-headline text-title-lg leading-snug text-primary md:text-headline-sm">
                Vous gérez votre activité. Nous préparons et déposons vos
                comptes et déclarations fiscales au Royaume-Uni.
              </p>
              <Text
                variant="body-lg"
                className="max-w-2xl text-foreground/90"
              >
                Des professionnels comptables britanniques qualifiés, des tarifs
                annuels fixes et Seven Oak Prestige comme interlocuteur unique,
                où que vous viviez. Dès{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £699
                </strong>{" "}
                par an, avec{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  12 × £58.25
                </strong>{" "}
                mensualités pour les nouvelles sociétés éligibles. Société sans
                activité ? Comptes dormants dès{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £249
                </strong>
                .
              </Text>

              <div className="flex flex-col gap-1 border-l-2 border-primary pl-4">
                <p className="font-label text-label-md tracking-wide text-primary">
                  Expertise comptable qualifiée ACCA · FCCA · ACMA · CGMA · ATT
                </p>
                <a
                  href="#professional-standards"
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-foreground underline underline-offset-4 transition-colors hover:text-white"
                >
                  <span>Qualifications et assurance expliquées</span>
                  <ArrowRight strokeWidth={1.75} className="size-3.5" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="ghost">
                  <Globe
                    strokeWidth={1.75}
                    className="size-3.5 text-white"
                  />
                  Onboarding à distance · monde entier
                </Badge>
                <Badge variant="ghost">
                  <Building2
                    strokeWidth={1.75}
                    className="size-3.5 text-white"
                  />
                  Sociétés UK nouvelles et existantes
                </Badge>
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg">
                  <a href="#plan-builder">
                    <span>Trouver mon forfait le plus avantageux</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  
                >
                  <a
                    href={buildWhatsAppUrl(
                      "Bonjour l'équipe Seven Oak Prestige, j'ai une question sur la comptabilité UK pour ma société.\nMon pays de résidence : \nMa question : "
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Nous poser une question</span>
                  </a>
                </Button>
              </div>

              <div className="space-y-1.5 font-body text-body-sm text-foreground/85">
                <p>
                  Vous préférez l&apos;e-mail ?{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                      "Demande comptabilité UK"
                    )}&body=${encodeURIComponent(
                      "Bonjour l'équipe Seven Oak Prestige,\n\nPays de résidence :\nNom de la société (si immatriculée) :\nMa question :\n"
                    )}`}
                    className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Écrire à notre équipe comptable
                  </a>
                </p>
                <p>
                  Vous changez de comptable ?{" "}
                  <a
                    href="#switching"
                    className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Nous gérons la passation
                  </a>
                </p>
                <p>
                  Déclaration en retard ?{" "}
                  <a
                    href={buildWhatsAppUrl(
                      "Bonjour l'équipe Seven Oak Prestige, ma société UK a un dépôt en retard.\nNom de la société : \nCe qui est en retard : \nPouvez-vous me dire ce qui peut être fait et dans quel délai ?"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Écrivez-nous maintenant
                  </a>{" "}
                  — nous confirmons ce qui peut être fait et le délai avant tout
                  engagement.
                </p>
              </div>

              <div className="pt-1">
                <a
                  data-surface="white"
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-foreground shadow-sm transition-colors hover:border-primary/40"
                >
                  <GoogleLogo className="size-4 shrink-0" />
                  <span className="font-body text-body-sm font-semibold text-primary">
                    Excellent
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        strokeWidth={1.75}
                        className="size-3.5 fill-gold text-gold"
                      />
                    ))}
                  </span>
                  <span className="font-mono text-mono-sm font-semibold tabular-nums text-primary">
                    5.0/5
                  </span>
                  <span className="border-l border-border pl-2.5 font-body text-body-sm text-muted-foreground">
                    Avis Google
                  </span>
                </a>
              </div>

              <p className="font-body text-body-sm text-foreground/75">
                Sous réserve d&apos;éligibilité et des vérifications AML/KYC ·
                Informations générales, ne constitue pas un conseil fiscal
                individuel
              </p>
            </div>

            {/* Right: Essential Accounting Summary Card (explicit white surface) */}
            <div data-surface="white" className="w-full">
              <Card
                variant="elevated"
                className="overflow-hidden border border-border bg-card text-foreground shadow-elevated"
              >
                <CardHeader className="border-b border-border pb-4">
                  <span className="eyebrow">
                    Votre conformité annuelle, prise en charge
                  </span>
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Essential Accounting
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-5 pt-5">
                  <ul className="divide-y divide-border">
                    {HERO_INCLUSIONS_FR.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start justify-between gap-4 py-2.5"
                      >
                        <div className="min-w-0">
                          <p
                            className={cn(
                              "font-body text-body-sm",
                              item.optional
                                ? "font-medium text-muted-foreground"
                                : "font-semibold text-foreground"
                            )}
                          >
                            {item.title}
                          </p>
                          {item.subtitle && (
                            <p
                              className={cn(
                                "font-body text-label-sm",
                                "highlight" in item && item.highlight
                                  ? "font-medium text-primary"
                                  : "text-muted-foreground"
                              )}
                            >
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                        <span
                          className={cn(
                            "shrink-0 whitespace-nowrap font-mono text-mono-sm font-semibold tabular-nums",
                            item.optional
                              ? "text-foreground"
                              : "inline-flex items-center gap-1 text-primary"
                          )}
                        >
                          {!item.optional && (
                            <Check
                              strokeWidth={1.75}
                              className="size-3.5 text-primary"
                            />
                          )}
                          {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-lg border border-border bg-secondary/50 p-4">
                    <p className="font-label text-label-sm uppercase tracking-wider text-muted-foreground">
                      Essential Accounting
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                      <span className="font-mono text-display-md-mobile font-semibold tabular-nums text-primary">
                        £699
                      </span>
                      <span className="font-body text-body-sm text-muted-foreground">
                        /an
                      </span>
                    </div>
                    <p className="mt-1 font-body text-label-sm text-muted-foreground">
                      Nouvelles sociétés :{" "}
                      <span className="font-mono font-semibold tabular-nums text-foreground">
                        12 × £58.25
                      </span>{" "}
                      · même total
                    </p>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a href="#plan-builder">
                      <span>Composer mon forfait comptable</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. TRUST STRIP */}
        <Section
          surface="forest"
          divider
          className="border-white/20 py-6 md:py-7"
        >
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {TRUST_STRIP_FR.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-0.5 text-center lg:border-r lg:border-white/20 lg:px-3 lg:last:border-r-0"
              >
                <span className="font-headline text-title-md text-primary">
                  {item.title}
                </span>
                <span className="font-body text-label-sm text-foreground/80">
                  {item.subtitle}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* 3. PACKAGES & COMPARISON TABLE */}
        <Section id="packages" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex max-w-3xl flex-col gap-gutter-sm">
              <span className="eyebrow">Forfaits comptables transparents</span>
              <Heading as="h2" variant="headline-lg">
                Forfaits Comptables UK Limited pour Non-Résidents
              </Heading>
              <Text variant="body-md" muted>
                Des dépôts annuels simples à la tenue de livres mensuelle. Tous
                les prix ci-dessous sont des tarifs annuels pour micro-entités,
                sous réserve d&apos;éligibilité et d&apos;acceptation à
                l&apos;onboarding.{" "}
                <a
                  href="#plan-builder"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Vous ne savez pas lequel est le moins cher ? Composez votre
                  forfait comptable.
                </a>{" "}
                <Link
                  href="/fr/blog/uk-ltd-accounting-cost"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Comprendre les honoraires comptables UK.
                </Link>
              </Text>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-gutter-lg pt-3 lg:grid-cols-3">
              {PACKAGES_FR.map((pkg) => (
                <Card
                  key={pkg.code}
                  variant="elevated"
                  className={cn(
                    "relative flex h-full flex-col bg-card",
                    pkg.featured &&
                      "border-2 border-primary shadow-elevated lg:-translate-y-2"
                  )}
                >
                  {pkg.featured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <Badge variant="forest" className="px-3.5 py-1 font-label text-label-sm font-semibold uppercase tracking-wider shadow-sm">
                        Recommandé pour les sociétés actives
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="gap-2 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="ghost"
                        className="font-label text-label-sm uppercase tracking-wider">
                        {pkg.stage}
                      </Badge>
                      <span className="font-body text-label-sm text-muted-foreground">
                        {pkg.fit}
                      </span>
                    </div>
                    <CardTitle className="pt-1 font-headline text-headline-sm text-primary">
                      {pkg.title}
                    </CardTitle>
                    <div className="flex flex-wrap items-baseline gap-1.5 pt-1">
                      <span className="font-mono text-display-md-mobile font-semibold tabular-nums text-primary md:text-display-md">
                        {pkg.price}
                      </span>
                      <span className="font-body text-body-sm text-muted-foreground">
                        {pkg.priceSuffix}
                      </span>
                    </div>
                    <p className="font-body text-label-sm font-medium text-primary/90">
                      {pkg.monthlyNote}
                    </p>
                    <p className="font-body text-body-sm font-medium text-foreground">
                      {pkg.subtitle}
                    </p>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-4 pt-0">
                    <div className="rounded-md border border-border bg-secondary/40 p-3 font-body text-body-sm text-muted-foreground">
                      <strong className="text-foreground">Idéal pour :</strong>{" "}
                      {pkg.bestFor}
                    </div>

                    <ul className="flex-1 space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                        >
                          <Check
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-col gap-3 pt-2">
                      <Button
                        size="lg"
                        variant={pkg.featured ? "default" : "outline"}
                        className="w-full"
                        onClick={() => handleSelectPackageCard(pkg.code)}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowRight strokeWidth={1.75} />
                      </Button>
                      <p className="font-body text-label-sm text-muted-foreground">
                        {pkg.exclude}
                      </p>
                      {pkg.note && (
                        <p className="font-body text-label-sm italic text-muted-foreground">
                          {pkg.note}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Text variant="body-sm" muted>
              Les nouvelles sociétés éligibles peuvent régler en 12 mensualités
              au même tarif annuel, sous réserve d&apos;approbation. Les
              sociétés existantes paient annuellement à l&apos;avance. Il
              s&apos;agit d&apos;un service à durée fixe et non d&apos;un
              abonnement résiliable à tout moment. Les options ponctuelles sont
              payables d&apos;avance ; les services récurrents dépendent du
              périmètre confirmé.
            </Text>

            {/* Comparison Table */}
            <Card variant="elevated" className="overflow-hidden bg-card">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                      <TableHead className="font-headline text-title-md text-primary">
                        Ce qui est inclus
                      </TableHead>
                      <TableHead className="text-center font-headline text-title-md text-primary">
                        Essential
                      </TableHead>
                      <TableHead className="text-center font-headline text-title-md text-primary">
                        Managed
                      </TableHead>
                      <TableHead className="text-center font-headline text-title-md text-primary">
                        Managed Plus
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {COMPARISON_ROWS_FR.map((row) => (
                      <TableRow key={row.feature}>
                        <TableCell className="font-body text-body-sm font-semibold text-foreground">
                          {row.feature}
                        </TableCell>
                        <TableCell className="text-center font-body text-body-sm text-muted-foreground">
                          {row.essential === "Inclus" ? (
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <Check strokeWidth={1.75} className="size-4" />
                              Inclus
                            </span>
                          ) : (
                            row.essential
                          )}
                        </TableCell>
                        <TableCell className="text-center font-body text-body-sm text-muted-foreground">
                          {row.managed === "Inclus" ? (
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <Check strokeWidth={1.75} className="size-4" />
                              Inclus
                            </span>
                          ) : (
                            row.managed
                          )}
                        </TableCell>
                        <TableCell className="text-center font-body text-body-sm text-muted-foreground">
                          {row.plus === "Inclus" ? (
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <Check strokeWidth={1.75} className="size-4" />
                              Inclus
                            </span>
                          ) : (
                            row.plus
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>

            {/* One-off filings strip */}
            <div className="flex flex-col gap-4 pt-2">
              <div>
                <Heading as="h3" variant="headline-sm">
                  Besoin d&apos;un seul dépôt ?
                </Heading>
                <Text variant="body-sm" muted className="mt-1">
                  Prix fixes, sans TVA ajoutée. Sélectionnez une prestation et
                  nous confirmons le périmètre avant paiement.
                </Text>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {ONE_OFF_FILINGS_FR.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-2 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary"
                  >
                    <span className="font-body text-body-sm font-semibold text-foreground group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                      {item.price}
                    </span>
                    <span className="font-body text-label-sm text-muted-foreground">
                      {item.subtitle}
                    </span>
                  </a>
                ))}
              </div>
              <Text variant="body-sm" muted>
                Options pour tout forfait : tenue de livres{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £89
                </strong>
                /mois (jusqu&apos;à 25 transactions),{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £119
                </strong>
                /mois (jusqu&apos;à 50) ou{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £159
                </strong>
                /mois (jusqu&apos;à 100) ; petites sociétés non éligibles aux
                comptes micro-entité{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  +£300
                </strong>{" "}
                par an. Les services de tenue de livres et de TVA durent 12
                mois ; si les transactions dépassent votre tranche sur un mois,
                la tranche supérieure s&apos;applique pour ce mois.
                L&apos;éligibilité, les registres et le périmètre sont vérifiés
                avant engagement.
              </Text>
            </div>
          </div>
        </Section>

        {/* 4. INTERACTIVE 4-STEP PLAN BUILDER */}
        <Section id="plan-builder" surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Trouvez votre forfait idéal · 60 secondes"
              title="Parlez-nous de votre société. Nous vous indiquons l'option estimée la plus avantageuse."
              description="Nous comparons chaque formule — Essential avec options, Managed et Managed Plus — et estimons vos économies. Payez en ligne en toute sécurité ou demandez d'abord à notre équipe."
            />

            <div
              ref={builderRef}
              className="grid scroll-mt-24 grid-cols-1 items-start gap-gutter-lg lg:grid-cols-[minmax(0,1.45fr)_minmax(310px,0.85fr)]"
            >
              {/* Left: 4-Step Wizard Card */}
              <Card variant="elevated" className="bg-card">
                <CardContent className="p-6 md:p-8">
                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="grid grid-cols-4 gap-2">
                      {PLAN_BUILDER_STEPS.map((_, idx) => (
                        <div
                          key={idx}
                          className={cn(
                            "h-1.5 rounded-full transition-colors",
                            idx <= step ? "bg-primary" : "bg-border"
                          )}
                        />
                      ))}
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {PLAN_BUILDER_STEPS.map((label, idx) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() => handleStepChange(idx)}
                          className={cn(
                            "text-left font-label text-label-sm uppercase tracking-wider transition-colors",
                            idx <= step
                              ? "font-semibold text-primary"
                              : "text-muted-foreground"
                          )}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* STEP 1: Your Company */}
                  {step === 0 && (
                    <div className="flex flex-col gap-6">
                      <div>
                        <Badge
                          variant="ghost"
                          className="mb-2 font-label text-label-sm">
                          Étape 1 sur 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Parlez-nous de votre société UK
                        </Heading>
                        {prefPlan && (
                          <Alert className="mt-3 border-primary/30 bg-secondary/50">
                            <Info
                              strokeWidth={1.75}
                              className="size-4 text-primary"
                            />
                            <AlertDescription className="text-body-sm text-foreground">
                              Vous avez choisi{" "}
                              <strong>{PLAN_NAME_FR[prefPlan]}</strong>.
                              Répondez à quelques questions rapides pour voir
                              votre tarif annuel exact et vérifier si un autre
                              forfait vous fait économiser davantage.
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          Quelle description correspond le mieux à votre société
                          UK ?
                        </Label>
                        <RadioGroup
                          value={status}
                          onValueChange={(v) => {
                            setStatus(v as CompanyStatus);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          {(
                            ["active", "new", "dormant", "unsure"] as const
                          ).map((val) => (
                            <label
                              key={val}
                              className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                status === val
                                  ? "border-2 border-primary text-primary"
                                  : "border-border text-foreground hover:border-primary/40"
                              )}
                            >
                              <RadioGroupItem value={val} />
                              <span>{STATUS_LABELS[val]}</span>
                            </label>
                          ))}
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          Avez-vous des déclarations en retard ?
                        </Label>
                        <RadioGroup
                          value={history}
                          onValueChange={(v) => {
                            setHistory(v as FilingHistory);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                        >
                          {(["no", "yes", "unsure"] as const).map((val) => (
                            <label
                              key={val}
                              className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                history === val
                                  ? "border-2 border-primary text-primary"
                                  : "border-border text-foreground hover:border-primary/40"
                              )}
                            >
                              <RadioGroupItem value={val} />
                              <span>{HISTORY_LABELS[val]}</span>
                            </label>
                          ))}
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          Quelle est l&apos;activité de votre société ?
                        </Label>
                        <RadioGroup
                          value={model}
                          onValueChange={(v) => {
                            setModel(v as BusinessModel);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          {(["standard", "ecom", "complex"] as const).map(
                            (val) => (
                              <label
                                key={val}
                                className={cn(
                                  "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                  model === val
                                    ? "border-2 border-primary text-primary"
                                    : "border-border text-foreground hover:border-primary/40"
                                )}
                              >
                                <RadioGroupItem value={val} />
                                <span>{MODEL_LABELS[val]}</span>
                              </label>
                            )
                          )}
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <div>
                          <Label className="font-body text-body-sm font-semibold text-primary">
                            Votre société est-elle éligible aux comptes
                            micro-entité ?
                          </Label>
                          <p className="font-body text-label-sm text-muted-foreground">
                            L&apos;éligibilité dépend des seuils légaux et
                            d&apos;autres critères. Nous confirmons la taille de
                            votre société lors de l&apos;onboarding.
                          </p>
                        </div>
                        <RadioGroup
                          value={size}
                          onValueChange={(v) => {
                            setSize(v as CompanySize);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          <label
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                              size === "micro"
                                ? "border-2 border-primary text-primary"
                                : "border-border text-foreground hover:border-primary/40"
                            )}
                          >
                            <RadioGroupItem value="micro" />
                            <span>
                              Micro-entité confirmée / probablement éligible
                            </span>
                          </label>
                          <label
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                              size === "small"
                                ? "border-2 border-primary text-primary"
                                : "border-border text-foreground hover:border-primary/40"
                            )}
                          >
                            <RadioGroupItem value="small" />
                            <span>
                              Incertain ou non micro-entité — revue requise
                            </span>
                          </label>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <div>
                          <Label className="font-body text-body-sm font-semibold text-primary">
                            Souhaitez-vous que nous tenions votre comptabilité
                            chaque mois ?
                          </Label>
                          <p className="font-body text-label-sm text-muted-foreground">
                            Les transactions correspondent aux lignes de vos
                            relevés bancaires, cartes ou plateformes de paiement
                            : ventes, paiements, dépenses et frais.
                          </p>
                        </div>
                        <RadioGroup
                          value={bandRaw}
                          onValueChange={(v) => {
                            setBandRaw(v);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          {Object.entries(BAND_LABELS).map(([val, label]) => (
                            <label
                              key={val}
                              className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                bandRaw === val
                                  ? "border-2 border-primary text-primary"
                                  : "border-border text-foreground hover:border-primary/40"
                              )}
                            >
                              <RadioGroupItem value={val} />
                              <span>{label}</span>
                            </label>
                          ))}
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          Devez-vous nous confier vos déclarations de TVA ?
                        </Label>
                        <RadioGroup
                          value={vatAsk}
                          onValueChange={(v) => {
                            setVatAsk(v as VatChoice);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                        >
                          {(["yes", "no", "unsure"] as const).map((val) => (
                            <label
                              key={val}
                              className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                vatAsk === val
                                  ? "border-2 border-primary text-primary"
                                  : "border-border text-foreground hover:border-primary/40"
                              )}
                            >
                              <RadioGroupItem value={val} />
                              <span>{VAT_LABELS[val]}</span>
                            </label>
                          ))}
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          Combien de dirigeants souhaitent déposer leur Self
                          Assessment UK ?
                        </Label>
                        <RadioGroup
                          value={saCount}
                          onValueChange={(v) => {
                            setSaCount(v);
                            setChosenRoute(null);
                          }}
                          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                        >
                          {[
                            { v: "0", l: "Aucun" },
                            { v: "1", l: "1" },
                            { v: "2", l: "2" },
                            { v: "3", l: "3" },
                          ].map((opt) => (
                            <label
                              key={opt.v}
                              className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                saCount === opt.v
                                  ? "border-2 border-primary text-primary"
                                  : "border-border text-foreground hover:border-primary/40"
                              )}
                            >
                              <RadioGroupItem value={opt.v} />
                              <span className="font-mono tabular-nums">
                                {opt.l}
                              </span>
                            </label>
                          ))}
                        </RadioGroup>
                      </div>

                      <div className="flex flex-col gap-3 pt-2">
                        <Button
                          size="lg"
                          className="w-full"
                          onClick={() => handleStepChange(1)}
                        >
                          <span>Voir mon forfait le plus avantageux</span>
                          <ArrowRight strokeWidth={1.75} />
                        </Button>
                        <button
                          type="button"
                          onClick={openBuilderWhatsApp}
                          className="inline-flex items-center gap-1.5 self-start font-body text-body-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                        >
                          <MessageCircle strokeWidth={1.75} className="size-4" />
                          <span>
                            Vous préférez en parler d&apos;abord ? Écrire à
                            notre équipe
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Best Value Comparison */}
                  {step === 1 && (
                    <div className="flex flex-col gap-5">
                      <div>
                        <Badge
                          variant="ghost"
                          className="mb-2 font-label text-label-sm">
                          Étape 2 sur 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Votre forfait le plus avantageux
                        </Heading>
                        <Text variant="body-sm" muted className="mt-1">
                          Totaux annuels pour tout ce que vous nous avez
                          indiqué. Prix fixes, sans TVA ajoutée.
                        </Text>
                      </div>

                      {status === "dormant" && (
                        <Alert className="border-primary/30 bg-secondary/50">
                          <AlertTriangle
                            strokeWidth={1.75}
                            className="size-4 text-primary"
                          />
                          <AlertDescription className="flex flex-col gap-3 text-body-sm text-foreground">
                            <span>
                              <strong>Société dormante ?</strong> Une société
                              réellement dormante a généralement besoin de notre
                              service dédié aux comptes dormants, dès{" "}
                              <strong className="font-mono tabular-nums">
                                £{DORMANT_FROM}
                              </strong>{" "}
                              par an, plutôt que de ces forfaits.
                            </span>
                            <Button asChild size="sm" className="w-fit">
                              <a
                                href={buildWhatsAppUrl(
                                  "Bonjour Seven Oak Prestige, ma société UK est dormante. Merci de me conseiller sur les comptes dormants (dès £249). Réf : SOP-ACC-DORMANT"
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Demander pour les comptes dormants
                              </a>
                            </Button>
                          </AlertDescription>
                        </Alert>
                      )}

                      {status !== "dormant" && answers.over && (
                        <Alert className="border-primary/30 bg-secondary/50">
                          <AlertTriangle
                            strokeWidth={1.75}
                            className="size-4 text-primary"
                          />
                          <AlertDescription className="flex flex-col gap-3 text-body-sm text-foreground">
                            <span>
                              <strong>Plus de 100 transactions par mois ?</strong>{" "}
                              Nous adaptons la tenue de livres au-delà de 100
                              transactions. Les tarifs ci-dessous couvrent
                              jusqu&apos;à 100 : merci de contacter notre équipe
                              avant de payer.
                            </span>
                            <Button
                              size="sm"
                              className="w-fit"
                              onClick={openBuilderWhatsApp}
                            >
                              Obtenir un tarif sur mesure
                            </Button>
                          </AlertDescription>
                        </Alert>
                      )}

                      {status !== "dormant" &&
                        !answers.over &&
                        history !== "no" && (
                          <Alert className="border-border bg-secondary/40">
                            <Info
                              strokeWidth={1.75}
                              className="size-4 text-primary"
                            />
                            <AlertDescription className="text-body-sm text-foreground">
                              Vos périodes en retard sont tarifiées séparément.
                              Vous pouvez ajouter les{" "}
                              <strong>déclarations de rattrapage</strong> à
                              votre devis à l&apos;étape suivante.
                            </AlertDescription>
                          </Alert>
                        )}

                      {status !== "dormant" &&
                        !answers.over &&
                        history === "no" &&
                        answers.small && (
                          <Alert className="border-border bg-secondary/40">
                            <Info
                              strokeWidth={1.75}
                              className="size-4 text-primary"
                            />
                            <AlertDescription className="text-body-sm text-foreground">
                              La taille de la société nécessite une revue. Le
                              supplément de{" "}
                              <strong className="font-mono tabular-nums">
                                £300
                              </strong>{" "}
                              est indicatif.
                            </AlertDescription>
                          </Alert>
                        )}

                      <RadioGroup
                        value={activeRouteCode}
                        onValueChange={(v) => setChosenRoute(v as PlanCode)}
                        className="flex flex-col gap-3"
                      >
                        {cmp.routes
                          .slice()
                          .sort((a, b) => a.total - b.total)
                          .map((r) => {
                            const isBest = r.code === cmp.best.code;
                            const diff = r.total - cmp.best.total;
                            const saveVsSep = cmp.byCode.E.total - r.total;
                            const second = cmp.routes
                              .filter((x) => x.code !== r.code)
                              .sort((a, b) => a.total - b.total)[0];
                            const selected = r.code === activeRouteCode;

                            return (
                              <label
                                key={r.code}
                                className={cn(
                                  "flex cursor-pointer flex-col gap-3 rounded-xl border bg-card p-5 transition-colors",
                                  selected
                                    ? "border-2 border-primary shadow-sm"
                                    : isBest
                                      ? "border-2 border-primary"
                                      : "border-border hover:border-primary/40"
                                )}
                              >
                                {isBest && (
                                  <div>
                                    <Badge variant="forest" className="font-label text-label-sm uppercase tracking-wider">
                                      <Sparkles
                                        strokeWidth={1.75}
                                        className="mr-1 size-3 text-primary"
                                      />
                                      Meilleur rapport qualité-prix
                                    </Badge>
                                  </div>
                                )}

                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                  <div className="flex items-start gap-3">
                                    <RadioGroupItem
                                      value={r.code}
                                      className="mt-1"
                                    />
                                    <div>
                                      <p className="font-headline text-title-lg text-primary">
                                        {r.code === "E" &&
                                        r.lines.length > 1 &&
                                        answers.b > 0
                                          ? "Essential + options"
                                          : PLAN_NAME_FR[r.code]}
                                      </p>
                                      <p className="font-body text-label-sm text-muted-foreground">
                                        {PLAN_TAGLINE_FR[r.code]}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="pl-7 text-left sm:pl-0 sm:text-right">
                                    <p className="font-mono text-headline-sm font-semibold tabular-nums text-primary">
                                      {formatGbp(r.total)}
                                    </p>
                                    <p className="font-body text-label-sm text-muted-foreground">
                                      par an · environ{" "}
                                      <span className="font-mono tabular-nums">
                                        {formatGbp(r.total / 12)}
                                      </span>
                                      /mois
                                    </p>
                                  </div>
                                </div>

                                <ul className="space-y-1.5 border-t border-border pt-3 text-body-sm">
                                  {r.lines.map((line) => (
                                    <li
                                      key={line.label}
                                      className="flex justify-between gap-3"
                                    >
                                      <span className="text-muted-foreground">
                                        {line.label}
                                      </span>
                                      <span className="shrink-0 font-mono font-semibold tabular-nums text-foreground">
                                        {line.amount
                                          ? formatGbp(line.amount)
                                          : "Inclus"}
                                      </span>
                                    </li>
                                  ))}
                                </ul>

                                {isBest ? (
                                  <div className="space-y-1.5">
                                    <p className="font-body text-body-sm text-foreground">
                                      {routeWhyFr(r.code, answers)}
                                    </p>
                                    <Badge
                                      variant="ghost"
                                      className="font-body text-label-sm font-semibold">
                                      <Check
                                        strokeWidth={1.75}
                                        className="mr-1 size-3.5"
                                      />
                                      {r.code !== "E" && saveVsSep > 0
                                        ? `Vous économisez ${formatGbp(saveVsSep)} par an vs services ajoutés séparément`
                                        : `Tarif le plus bas pour vos besoins — ${formatGbp(second.total - r.total)} de moins que l'option suivante`}
                                    </Badge>
                                  </div>
                                ) : (
                                  <p className="font-body text-label-sm font-medium text-muted-foreground">
                                    <span className="font-mono tabular-nums">
                                      {formatGbp(diff)}
                                    </span>{" "}
                                    par an de plus que le forfait le plus
                                    avantageux
                                    {r.code === "M" && answers.b === 0
                                      ? " (ajoute la tenue de livres mensuelle)"
                                      : r.code === "P" &&
                                          answers.b === 0 &&
                                          answers.sa === 0
                                        ? " (ajoute tenue de livres et un Self Assessment non demandés)"
                                        : ""}
                                  </p>
                                )}
                              </label>
                            );
                          })}
                      </RadioGroup>

                      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => handleStepChange(0)}
                        >
                          Retour
                        </Button>
                        <Button
                          size="lg"
                          className="flex-1"
                          onClick={() => handleStepChange(2)}
                        >
                          <span>Continuer avec ce forfait</span>
                          <ArrowRight strokeWidth={1.75} />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Optional Extras */}
                  {step === 2 && (
                    <div className="flex flex-col gap-5">
                      <div>
                        <Badge
                          variant="ghost"
                          className="mb-2 font-label text-label-sm">
                          Étape 3 sur 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Votre société a-t-elle besoin d&apos;autre chose ?
                        </Heading>
                        <Text variant="body-sm" muted className="mt-1">
                          Facultatif. Rien n&apos;est ajouté tant que vous ne
                          cochez pas la case.
                        </Text>
                      </div>

                      <div className="space-y-3">
                        <p className="font-body text-body-sm font-semibold text-primary">
                          Options à prix fixe{" "}
                          <span className="font-normal text-muted-foreground">
                            — ajoutées au total du jour
                          </span>
                        </p>

                        {/* Payroll */}
                        <div
                          className={cn(
                            "rounded-lg border bg-card p-4 transition-colors",
                            payroll ? "border-2 border-primary" : "border-border"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id="af-payroll"
                              checked={payroll}
                              onCheckedChange={(c) => setPayroll(Boolean(c))}
                              className="mt-1"
                            />
                            <div className="flex-1 space-y-2">
                              <Label
                                htmlFor="af-payroll"
                                className="cursor-pointer font-body text-body-sm font-semibold text-foreground"
                              >
                                Paie et salaire dirigeant (PAYE)
                              </Label>
                              <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                £39 par mois · £468 par an
                              </p>
                              <p className="font-body text-label-sm text-muted-foreground">
                                Bulletin de paie mensuel et déclaration HMRC RTI
                                pour le dirigeant, si vous vous versez un
                                salaire.
                              </p>
                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Label
                                  htmlFor="af-emp"
                                  className="text-label-sm text-foreground"
                                >
                                  Employés supplémentaires
                                </Label>
                                <Select
                                  value={empCount}
                                  onValueChange={(v) => {
                                    setEmpCount(v);
                                    setPayroll(true);
                                  }}
                                >
                                  <SelectTrigger
                                    id="af-emp"
                                    className="w-48"
                                  >
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="0">Aucun</SelectItem>
                                    <SelectItem value="1">
                                      1 (+£10/mois)
                                    </SelectItem>
                                    <SelectItem value="2">
                                      2 (+£20/mois)
                                    </SelectItem>
                                    <SelectItem value="3">
                                      3 (+£30/mois)
                                    </SelectItem>
                                    <SelectItem value="4">
                                      4 (+£40/mois)
                                    </SelectItem>
                                    <SelectItem value="5">
                                      5 (+£50/mois)
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <label className="flex cursor-pointer items-center gap-2 pt-1 font-body text-label-sm text-foreground">
                                <Checkbox
                                  checked={pension}
                                  onCheckedChange={(c) => {
                                    const next = Boolean(c);
                                    setPension(next);
                                    if (next) setPayroll(true);
                                  }}
                                />
                                <span>
                                  Déclaration retraite auto-enrolment
                                  (+£16/mois)
                                </span>
                              </label>
                            </div>
                          </div>
                        </div>

                        {/* Dividend vouchers */}
                        <div
                          className={cn(
                            "rounded-lg border bg-card p-4 transition-colors",
                            divEnabled
                              ? "border-2 border-primary"
                              : "border-border"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id="af-div"
                              checked={divEnabled}
                              onCheckedChange={(c) => setDivEnabled(Boolean(c))}
                              className="mt-1"
                            />
                            <div className="flex-1 space-y-2">
                              <Label
                                htmlFor="af-div"
                                className="cursor-pointer font-body text-body-sm font-semibold text-foreground"
                              >
                                Bons de dividendes et procès-verbaux
                              </Label>
                              <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                £39 par déclaration de dividendes
                              </p>
                              <p className="font-body text-label-sm text-muted-foreground">
                                Documents conformes à chaque versement de
                                dividendes, jusqu&apos;à trois associés.
                              </p>
                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Label
                                  htmlFor="af-divq"
                                  className="text-label-sm text-foreground"
                                >
                                  Déclarations par an
                                </Label>
                                <Select
                                  value={divQty}
                                  onValueChange={(v) => {
                                    setDivQty(v);
                                    setDivEnabled(true);
                                  }}
                                >
                                  <SelectTrigger
                                    id="af-divq"
                                    className="w-40"
                                  >
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="1">1 — £39</SelectItem>
                                    <SelectItem value="2">2 — £78</SelectItem>
                                    <SelectItem value="3">3 — £117</SelectItem>
                                    <SelectItem value="4">4 — £156</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* VAT registration */}
                        {vatAsk !== "yes" && (
                          <div
                            className={cn(
                              "rounded-lg border bg-card p-4 transition-colors",
                              vatReg
                                ? "border-2 border-primary"
                                : "border-border"
                            )}
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox
                                id="af-vatreg"
                                checked={vatReg}
                                onCheckedChange={(c) => setVatReg(Boolean(c))}
                                className="mt-1"
                              />
                              <div className="flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Label
                                    htmlFor="af-vatreg"
                                    className="cursor-pointer font-body text-body-sm font-semibold text-foreground"
                                  >
                                    Immatriculation TVA
                                  </Label>
                                  {vatAsk === "unsure" && (
                                    <Badge variant="forest" className="font-label text-[10px] uppercase">
                                      Recommandé pour vous
                                    </Badge>
                                  )}
                                </div>
                                <p className="flex flex-wrap items-center gap-2 font-mono text-label-sm font-semibold tabular-nums text-primary">
                                  <s className="text-muted-foreground">
                                    £{VATREG_ALONE}
                                  </s>
                                  <span>£100 avec votre forfait comptable</span>
                                  <Badge
                                    variant="ghost"
                                    className="font-label text-[10px]">
                                    Économisez £44
                                  </Badge>
                                </p>
                                <p className="font-body text-label-sm text-muted-foreground">
                                  Nous immatriculons votre société à la TVA
                                  auprès de HMRC lorsque nécessaire ou approprié
                                  et configurons vos déclarations dès le premier
                                  jour.
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* FreeAgent */}
                        <div
                          className={cn(
                            "rounded-lg border bg-card p-4 transition-colors",
                            freeagent
                              ? "border-2 border-primary"
                              : "border-primary/40"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id="af-fa"
                              checked={freeagent}
                              onCheckedChange={(c) => setFreeagent(Boolean(c))}
                              className="mt-1"
                            />
                            <div className="flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <Label
                                  htmlFor="af-fa"
                                  className="cursor-pointer font-body text-body-sm font-semibold text-foreground"
                                >
                                  Logiciel comptable FreeAgent
                                </Label>
                                {answers.b > 0 && (
                                  <Badge variant="forest" className="font-label text-[10px] uppercase">
                                    Recommandé pour vous
                                  </Badge>
                                )}
                              </div>
                              <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                £20 par mois · £240 par an
                              </p>
                              <p className="font-body text-label-sm text-muted-foreground">
                                Notre logiciel recommandé pour les fondateurs à
                                l&apos;étranger. Connectez vos comptes bancaires
                                en devises étrangères prises en charge (GBP,
                                USD, EUR, AED et plus), avec flux bancaires
                                automatiques et factures multi-devises pour une
                                comptabilité plus rapide et précise.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-1">
                        <p className="font-body text-body-sm font-semibold text-primary">
                          Tarifié séparément{" "}
                          <span className="font-normal text-muted-foreground">
                            — non facturé aujourd&apos;hui
                          </span>
                        </p>
                        {QUOTE_EXTRAS_FR.map((extra) => {
                          const isChecked = quotes.includes(extra.label);
                          return (
                            <label
                              key={extra.id}
                              className={cn(
                                "flex cursor-pointer items-start gap-3 rounded-lg border bg-card p-4 transition-colors",
                                isChecked
                                  ? "border-2 border-primary"
                                  : "border-border hover:border-primary/40"
                              )}
                            >
                              <Checkbox
                                checked={isChecked}
                                onCheckedChange={(c) =>
                                  toggleQuote(extra.label, Boolean(c))
                                }
                                className="mt-1"
                              />
                              <div className="flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-body text-body-sm font-semibold text-foreground">
                                    {extra.title}
                                  </span>
                                  {extra.id === "catch-up" &&
                                    history !== "no" && (
                                      <Badge variant="forest" className="font-label text-[10px] uppercase">
                                        Recommandé pour vous
                                      </Badge>
                                    )}
                                </div>
                                <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                  {extra.priceLabel}
                                </p>
                                <p className="font-body text-label-sm text-muted-foreground">
                                  {extra.description}
                                </p>
                              </div>
                            </label>
                          );
                        })}
                      </div>

                      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => handleStepChange(1)}
                        >
                          Retour
                        </Button>
                        <Button
                          size="lg"
                          className="flex-1"
                          onClick={() => handleStepChange(3)}
                        >
                          <span>Vérifier les options de paiement</span>
                          <ArrowRight strokeWidth={1.75} />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Review & Checkout */}
                  {step === 3 && (
                    <div className="flex flex-col gap-5">
                      <div>
                        <Badge
                          variant="ghost"
                          className="mb-2 font-label text-label-sm">
                          Étape 4 sur 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Vérifiez votre forfait
                        </Heading>
                        <Text variant="body-sm" muted className="mt-1">
                          Payez annuellement par carte de manière sécurisée, ou
                          choisissez 12 mensualités si votre nouvelle société
                          est éligible. L&apos;onboarding débute avec les
                          vérifications AML/KYC et votre lettre de mission.
                        </Text>
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          Comment souhaitez-vous payer ?
                        </Label>
                        <RadioGroup
                          value={activeSchedule.monthly ? "monthly" : "annual"}
                          onValueChange={(v) => setPayPref(v as PayPreference)}
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        >
                          <label
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                              !activeSchedule.monthly
                                ? "border-2 border-primary text-primary"
                                : "border-border text-foreground"
                            )}
                          >
                            <RadioGroupItem value="annual" />
                            <span>Paiement annuel</span>
                          </label>
                          {activeSchedule.eligible && (
                            <label
                              className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3.5 text-body-sm font-medium transition-colors",
                                activeSchedule.monthly
                                  ? "border-2 border-primary text-primary"
                                  : "border-border text-foreground"
                              )}
                            >
                              <RadioGroupItem value="monthly" />
                              <span>12 mensualités</span>
                            </label>
                          )}
                        </RadioGroup>
                        <p className="font-body text-label-sm text-muted-foreground">
                          {activeSchedule.eligible
                            ? "Même coût annuel. Sous réserve d'approbation ; options ponctuelles d'avance."
                            : "Paiement annuel ou devis personnalisé après revue."}
                        </p>
                      </div>

                      <FormField
                        id="af-email"
                        label="E-mail pour votre reçu et l'onboarding"
                      >
                        <Input
                          id="af-email"
                          type="email"
                          autoComplete="email"
                          placeholder="vous@exemple.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="bg-card"
                        />
                      </FormField>

                      <div className="rounded-lg border border-border bg-secondary/40 p-3.5 font-body text-label-sm text-muted-foreground">
                        <strong className="text-foreground">
                          Vos réponses :
                        </strong>{" "}
                        {STATUS_LABELS[status]} · Déclarations en retard :{" "}
                        {HISTORY_LABELS[history]} ·{" "}
                        {size === "small"
                          ? "Revue requise"
                          : "Probablement micro-entité"}{" "}
                        · Tenue de livres : {BAND_LABELS[bandRaw]} · TVA :{" "}
                        {VAT_LABELS[vatAsk]} · Self Assessment : {saCount}.{" "}
                        <button
                          type="button"
                          onClick={() => handleStepChange(0)}
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          Modifier
                        </button>
                      </div>

                      <label className="flex cursor-pointer items-start gap-3 font-body text-body-sm text-foreground">
                        <Checkbox
                          id="af-confirm"
                          checked={confirmTerms}
                          onCheckedChange={(c) => setConfirmTerms(Boolean(c))}
                          className="mt-0.5"
                        />
                        <span>
                          Je comprends qu&apos;il s&apos;agit d&apos;un
                          engagement de 12 mois, sous réserve de nos
                          vérifications d&apos;acceptation et conditions de
                          mission.
                        </span>
                      </label>

                      <Button
                        size="lg"
                        className="w-full"
                        disabled={payBusy}
                        onClick={handleCheckout}
                      >
                        <Lock strokeWidth={1.75} className="size-4" />
                        <span>{payButtonLabel}</span>
                      </Button>

                      <p className="text-center font-body text-label-sm text-muted-foreground">
                        {payMetaText}
                      </p>

                      {payStatus && (
                        <Alert className="border-primary/30 bg-secondary/40">
                          <AlertDescription className="text-center text-body-sm font-medium text-primary">
                            {payStatus}
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="flex items-center gap-3 text-label-sm uppercase tracking-widest text-muted-foreground">
                        <Separator className="flex-1" />
                        <span>ou</span>
                        <Separator className="flex-1" />
                      </div>

                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-card"
                        onClick={openBuilderWhatsApp}
                      >
                        <MessageCircle strokeWidth={1.75} />
                        <span>Demander d&apos;abord à notre équipe</span>
                      </Button>

                      <p className="font-body text-label-sm text-muted-foreground">
                        Il s&apos;agit d&apos;un engagement de 12 mois. Les
                        travaux commencent après les vérifications AML/KYC et
                        l&apos;acceptation professionnelle ; si nous ne pouvons
                        pas accepter votre société, vous recevez un
                        remboursement intégral. N&apos;envoyez jamais de pièces
                        d&apos;identité sur WhatsApp.
                      </p>

                      <div className="rounded-lg border border-border bg-secondary/30 p-4">
                        <p className="font-headline text-title-md text-primary">
                          Que se passe-t-il ensuite ?
                        </p>
                        <ol className="mt-2 list-decimal space-y-1 pl-5 font-body text-body-sm text-muted-foreground">
                          <li>
                            Recevez votre reçu ou devis vérifié ainsi que les
                            instructions d&apos;onboarding.
                          </li>
                          <li>
                            Complétez les vérifications de conformité sécurisées
                            et confirmez les conditions de mission.
                          </li>
                          <li>
                            Transmettez vos documents et autorisations ;
                            approuvez les dépôts lorsque nécessaire.
                          </li>
                        </ol>
                      </div>

                      <div>
                        <Button
                          variant="outline"
                          onClick={() => handleStepChange(2)}
                        >
                          Retour
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Right: Sticky Live Summary Card */}
              <Card
                variant="elevated"
                className="bg-card lg:sticky lg:top-24"
              >
                <CardHeader className="border-b border-border pb-4">
                  <span className="eyebrow">Votre forfait annuel</span>
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    {activeRoute.code === "E" && answers.b > 0
                      ? "Essential + options"
                      : PLAN_NAME_FR[activeRoute.code]}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 pt-5">
                  <div className="space-y-2">
                    {activeRoute.lines.map((line) => (
                      <div
                        key={line.label}
                        className="flex items-start justify-between gap-3 font-body text-body-sm"
                      >
                        <span className="text-muted-foreground">
                          {line.label}
                        </span>
                        <span className="shrink-0 font-mono font-semibold tabular-nums text-foreground">
                          {line.amount ? formatGbp(line.amount) : "Inclus"}
                        </span>
                      </div>
                    ))}
                    {quotes.map((q) => (
                      <div
                        key={q}
                        className="flex items-start justify-between gap-3 font-body text-body-sm"
                      >
                        <span className="text-muted-foreground">
                          {QUOTE_DISPLAY_FR[q] || q}
                        </span>
                        <span className="shrink-0 font-mono text-label-sm font-medium text-muted-foreground">
                          {QUOTE_LABELS_FR[q] || "Sur devis"}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex items-end justify-between gap-3">
                    <span className="font-body text-body-sm font-semibold text-foreground">
                      Premier paiement estimé
                    </span>
                    <span className="font-mono text-display-md-mobile font-semibold leading-none tabular-nums text-primary">
                      {formatGbp(activeSchedule.first)}
                    </span>
                  </div>

                  <p className="text-right font-body text-label-sm text-muted-foreground">
                    Estimation annuelle{" "}
                    <span className="font-mono font-semibold tabular-nums text-foreground">
                      {formatGbp(activeRoute.total)}
                    </span>
                    {activeSchedule.monthly
                      ? ` · 11 × ${formatGbp(activeSchedule.regular)} + dernière ${formatGbp(activeSchedule.last)}${
                          activeSchedule.oneOff
                            ? ` · options ponctuelles ${formatGbp(activeSchedule.oneOff)}`
                            : ""
                        }`
                      : " · paiement annuel"}
                  </p>

                  {step > 0 &&
                    activeRoute.code !== "E" &&
                    saveVsSeparate > 0 && (
                      <div className="rounded-lg bg-primary px-3 py-2 text-center font-body text-body-sm font-semibold text-primary-foreground">
                        Vous économisez {formatGbp(saveVsSeparate)} par an vs
                        services ajoutés séparément
                      </div>
                    )}

                  <Button
                    size="lg"
                    className="w-full"
                    disabled={payBusy}
                    onClick={handleCheckout}
                  >
                    <Lock strokeWidth={1.75} className="size-4" />
                    <span>{payButtonLabel}</span>
                  </Button>

                  <p className="text-center font-body text-label-sm text-muted-foreground">
                    {payMetaText}
                  </p>

                  <div className="flex items-start gap-3 rounded-lg border border-border bg-secondary/40 p-3.5">
                    <ShieldCheck
                      strokeWidth={1.75}
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    <div className="font-body text-label-sm">
                      <p className="font-semibold text-primary">
                        Garantie satisfait ou remboursé
                      </p>
                      <p className="mt-0.5 text-muted-foreground">
                        Remboursement intégral si nous ne pouvons pas accepter
                        votre société après notre revue AML/KYC, ou si vous
                        annulez avant le début des travaux.
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full bg-card"
                    onClick={openBuilderWhatsApp}
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Contacter notre équipe</span>
                  </Button>

                  <p className="font-body text-label-sm text-muted-foreground">
                    Paiement annuel d&apos;avance pour les sociétés existantes.
                    Les nouvelles sociétés éligibles peuvent choisir 12
                    mensualités sans surcoût à l&apos;étape 4. Estimations
                    uniquement ; périmètre et conditions confirmés avant
                    paiement.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 5. PROFESSIONAL STANDARDS (Forest Surface) */}
        <Section id="professional-standards" surface="forest" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex max-w-3xl flex-col gap-gutter-sm">
              <span className="eyebrow">
                Qualifications professionnelles &amp; responsabilité
              </span>
              <Heading
                as="h2"
                variant="headline-lg"
                className="text-foreground"
              >
                Comptables britanniques qualifiés. Expertise fiscale
                spécialisée. Un seul interlocuteur.
              </Heading>
              <Text variant="body-md" className="text-foreground/85">
                Vous n&apos;avez pas besoin de maîtriser les acronymes
                professionnels britanniques pour choisir votre comptable en
                toute confiance. Voici ce que signifient les qualifications
                déclarées de notre partenaire comptable pour votre entreprise.
              </Text>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
              {CREDENTIALS_FR.map((cred) => (
                <div
                  key={cred.code}
                  className="flex flex-col gap-3 rounded-xl border border-white/25 bg-background p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-headline-sm font-semibold tabular-nums text-primary">
                      {cred.code}
                    </span>
                    <Award strokeWidth={1.75} className="size-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-headline text-title-lg text-foreground">
                      {cred.title}
                    </h3>
                    <p className="mt-0.5 font-label text-label-sm text-white/85">
                      {cred.body}
                    </p>
                  </div>
                  <p className="font-body text-body-sm text-foreground/80">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-gutter-md border-t border-white/20 pt-6 md:grid-cols-2">
              <div className="space-y-1.5">
                <p className="font-headline text-title-lg text-foreground">
                  ACCA et FCCA : quelle est la différence ?
                </p>
                <p className="font-body text-body-sm text-foreground/80">
                  FCCA est le statut de membre senior (fellowship) au sein de
                  l&apos;ACCA, et non une qualification distincte ou supérieure.
                  CIMA et ATT apportent des compétences complémentaires en
                  comptabilité de gestion et fiscalité britannique.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck
                  strokeWidth={1.75}
                  className="mt-0.5 size-6 shrink-0 text-primary"
                />
                <div className="space-y-1">
                  <p className="font-headline text-title-lg text-foreground">
                    Assurance Responsabilité Civile Professionnelle
                  </p>
                  <p className="font-body text-body-sm text-foreground/80">
                    Notre partenaire comptable déclare détenir une assurance
                    responsabilité civile professionnelle pour ses services
                    concernés. La couverture applicable et les qualifications
                    sont confirmées avant engagement.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {TRUST_PILLARS_FR.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-white/20 bg-background/70 p-5"
                >
                  <h3 className="font-headline text-title-md text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 font-body text-body-sm text-foreground/80">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center">
              <p className="max-w-xl font-body text-body-md text-foreground/90">
                Seven Oak Prestige reste votre interlocuteur dédié, coordonnant
                votre suivi comptable où que vous viviez.
              </p>
              <Button asChild size="lg" className="shrink-0">
                <a href="#plan-builder">
                  <span>Composer mon forfait comptable</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 6. HOW IT WORKS */}
        <Section id="we-file" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Comment ça marche"
              title="Vous vérifiez et approuvez. Nous déposons pour vous."
              description="Notre partenaire devient votre agent HMRC autorisé, prépare vos déclarations et les dépose à temps au nom de votre société."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {HOW_IT_WORKS_STEPS_FR.map((item) => (
                <Card key={item.step} variant="elevated" className="bg-card">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                      {item.step}
                    </span>
                    <Heading as="h3" variant="headline-sm">
                      {item.title}
                    </Heading>
                    <Text variant="body-sm" muted>
                      {item.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card variant="elevated" className="bg-secondary/40">
              <CardContent className="grid grid-cols-1 gap-gutter-lg p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
                <div>
                  <span className="eyebrow">Déposé par nos soins, pour vous</span>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SUBMITTED_FOR_YOU_FR.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                      >
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-5">
                  <Text variant="body-sm" muted>
                    Votre rôle : fournir vos documents, répondre aux questions
                    ponctuelles et approuver vos comptes. Nous gérons les dépôts
                    inclus dans votre forfait et vous indiquons exactement quel
                    impôt payer et quand.
                  </Text>
                  <Button asChild size="lg" className="w-full sm:w-fit">
                    <a href="#plan-builder">
                      <span>Confier mes déclarations</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 7. WORKED EXAMPLE */}
        <Section id="example" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 items-center gap-gutter-lg md:grid-cols-[240px_1fr]">
              <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <Image
                  src="/assets/accounting-founders-640.webp"
                  alt="Photo illustrative d'un fondateur travaillant sur un ordinateur portable"
                  width={320}
                  height={240}
                  className="h-48 w-full object-cover"
                />
                <figcaption className="p-3">
                  <p className="font-body text-body-sm font-semibold text-primary">
                    Fondateur basé à Dubaï
                  </p>
                  <p className="font-body text-label-sm text-muted-foreground">
                    Conseil · GBP, USD et EUR
                  </p>
                </figcaption>
              </figure>
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">Exemple concret</span>
                <Heading as="h2" variant="headline-lg">
                  Un fondateur à Dubaï, une UK Ltd, des clients payant en USD et
                  EUR.
                </Heading>
                <Text variant="body-md" muted prose>
                  Voici exactement ce que nous ferions pour un client
                  non-résident typique, combien cela coûte et quand chaque dépôt
                  a lieu. Votre propre forfait est construit de la même façon.
                </Text>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-[1fr_1.05fr_1.2fr]">
              {/* Profile */}
              <Card variant="elevated" className="bg-card">
                <CardHeader className="pb-3">
                  <span className="eyebrow">La société</span>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="divide-y divide-border">
                    {WORKED_EXAMPLE_PROFILE_FR.map((item) => (
                      <li key={item.label} className="py-2.5">
                        <p className="font-label text-label-sm uppercase tracking-wider text-primary">
                          {item.label}
                        </p>
                        <p className="mt-0.5 font-body text-body-sm text-muted-foreground">
                          {item.value}
                        </p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Recommended Plan (Forest card) */}
              <div
                data-surface="forest"
                className="flex flex-col gap-4 rounded-xl border border-white/25 bg-background p-6 text-foreground shadow-elevated"
              >
                <span className="eyebrow">
                  Le forfait que nous recommanderions
                </span>
                <div className="space-y-3 border-b border-white/20 pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-body text-body-sm font-semibold text-foreground">
                        Managed Accounting
                      </p>
                      <p className="font-body text-label-sm text-foreground/75">
                        Tenue de livres jusqu&apos;à 25 transactions/mois,
                        comptes, CT600, Confirmation Statement
                      </p>
                    </div>
                    <span className="font-mono text-title-md font-semibold tabular-nums text-foreground">
                      £1,699
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-body text-body-sm font-semibold text-foreground">
                        FreeAgent multi-devises
                      </p>
                      <p className="font-body text-label-sm text-foreground/75">
                        12 × £20
                      </p>
                    </div>
                    <span className="font-mono text-title-md font-semibold tabular-nums text-foreground">
                      £240
                    </span>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-body text-body-sm font-semibold text-foreground">
                      Total pour l&apos;année
                    </p>
                    <p className="font-body text-label-sm text-foreground/75">
                      Sans TVA ajoutée
                    </p>
                  </div>
                  <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                    £1,939
                  </span>
                </div>
                <p className="font-body text-body-sm text-foreground/85">
                  Pourquoi pas Essential plus tenue de livres ? Avec 20
                  transactions par mois, cette option coûte{" "}
                  <strong className="font-mono tabular-nums">£1,767</strong>{" "}
                  hors logiciel, tandis que Managed inclut déjà la même tenue de
                  livres pour moins cher.
                </p>
              </div>

              {/* Timeline */}
              <Card variant="elevated" className="bg-card">
                <CardHeader className="pb-3">
                  <span className="eyebrow">Ce qui se passe, et quand</span>
                </CardHeader>
                <CardContent className="pt-0">
                  <ol className="relative space-y-4 border-l-2 border-primary/30 pl-5">
                    {WORKED_EXAMPLE_TIMELINE_FR.map((item) => (
                      <li key={item.when} className="relative">
                        <span className="absolute -left-[25px] top-1 size-2.5 rounded-full bg-primary" />
                        <p className="font-body text-body-sm font-semibold text-primary">
                          {item.when}
                        </p>
                        <p className="font-body text-body-sm text-muted-foreground">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>

            <Text variant="body-sm" muted>
              Exemple illustratif, ne constitue pas un conseil fiscal. Les
              premiers comptes et les exercices supérieurs à 12 mois suivent des
              échéances différentes ; vos dates exactes sont confirmées lors de
              l&apos;onboarding.
            </Text>

            {/* Bookkeeping Made Light */}
            <Card variant="elevated" className="bg-card">
              <CardContent className="grid grid-cols-1 items-center gap-gutter-lg p-6 lg:grid-cols-[0.85fr_1.8fr_auto]">
                <div>
                  <span className="eyebrow">Tenue de livres simplifiée</span>
                  <Heading as="h3" variant="headline-sm" className="mt-1">
                    Votre part ne prend que quelques minutes par mois.
                  </Heading>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {BOOKKEEPING_STEPS_FR.map((s) => (
                    <div key={s.number} className="space-y-1">
                      <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary font-mono text-label-md font-semibold tabular-nums text-primary-foreground">
                        {s.number}
                      </span>
                      <p className="font-body text-body-sm font-semibold text-foreground">
                        {s.title}
                      </p>
                      <p className="font-body text-label-sm text-muted-foreground">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
                <Button asChild size="lg" className="w-full lg:w-auto">
                  <a href="#plan-builder">
                    <span>Obtenir mon tarif exact</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 8. SWITCHING ACCOUNTANT */}
        <Section id="switching" surface="white" divider>
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col gap-gutter-md">
              <span className="eyebrow">Changement de comptable</span>
              <Heading as="h2" variant="headline-lg">
                Vous changez de comptable ? Nous gérons la passation.
              </Heading>
              <Text variant="body-md" muted>
                Transférer votre société UK chez nous ne signifie pas repartir à
                zéro ni manquer une échéance. Vous approuvez le transfert ; nous
                nous occupons de votre ancien comptable, de HMRC et de Companies
                House.
              </Text>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg">
                  <a href="#plan-builder">
                    <span>Estimer mon transfert</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-card">
                  <a
                    href={buildWhatsAppUrl(
                      "Bonjour l'équipe Seven Oak Prestige, j'ai déjà une société UK Limited et je souhaite changer de comptable.\nNom de la société : \nDate de clôture actuelle : "
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Nous demander</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {SWITCHING_STEPS_FR.map((item) => (
                <Card key={item.step} variant="elevated" className="bg-card">
                  <CardContent className="flex flex-col gap-2 p-5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={RefreshCw} size="sm" framed />
                      <span className="font-mono text-label-md font-semibold tabular-nums text-primary">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-md text-primary">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 9. FREEAGENT COMPARISON */}
        <Section id="freeagent" surface="ivory" divider>
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col gap-gutter-md">
              <span className="eyebrow">
                Logiciel comptable pour sociétés internationales
              </span>
              <Heading as="h2" variant="headline-lg">
                FreeAgent multi-devises pour £20 par mois. Économie potentielle
                de £420 par an vs Xero Comprehensive.
              </Heading>
              <Text variant="body-md" muted>
                La plupart des sociétés gérées depuis l&apos;étranger
                encaissent, dépensent ou détiennent des comptes dans plusieurs
                devises. FreeAgent inclut le multi-devises dans chaque forfait.
                Xero Comprehensive est la formule UK la moins chère de Xero avec
                multi-devises, à{" "}
                <strong className="font-mono tabular-nums text-foreground">
                  £55
                </strong>{" "}
                par mois au tarif standard de référence. Via Seven Oak,
                FreeAgent coûte{" "}
                <strong className="font-mono tabular-nums text-foreground">
                  £20
                </strong>{" "}
                par mois et est relié à votre équipe comptable dès le départ.
              </Text>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FREEAGENT_FEATURES_FR.map((feat) => (
                  <div key={feat.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      strokeWidth={1.75}
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    <div>
                      <p className="font-body text-body-sm font-semibold text-foreground">
                        {feat.title}
                      </p>
                      <p className="font-body text-label-sm text-muted-foreground">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button asChild size="lg">
                  <a href="#plan-builder">
                    <span>Obtenir mon tarif avec FreeAgent</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <span className="font-body text-body-sm text-muted-foreground">
                  Déjà sur Xero ? Nous travaillons avec au tarif publié par
                  Xero.
                </span>
              </div>
            </div>

            <Card variant="elevated" className="bg-card">
              <CardHeader className="pb-3">
                <span className="eyebrow">
                  Coût logiciel avec multi-devises, par an
                </span>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0">
                {SOFTWARE_COMPARISON_FR.map((row) =>
                  row.state === "winner" ? (
                    <div
                      key={row.name}
                      data-surface="forest"
                      className="flex items-center justify-between gap-3 rounded-lg bg-background p-4 text-foreground"
                    >
                      <div>
                        <p className="font-body text-body-sm font-semibold text-foreground">
                          {row.name}
                        </p>
                        <p className="font-body text-label-sm text-foreground/80">
                          {row.note}
                        </p>
                      </div>
                      <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                        {row.price}
                      </span>
                    </div>
                  ) : (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-3 border-b border-border py-2.5"
                    >
                      <div>
                        <p className="font-body text-body-sm font-medium text-foreground">
                          {row.name}
                        </p>
                        <p className="font-body text-label-sm text-muted-foreground">
                          {row.note}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "font-mono text-body-sm font-semibold tabular-nums",
                          row.state === "excluded"
                            ? "text-muted-foreground"
                            : "text-foreground"
                        )}
                      >
                        {row.price}
                      </span>
                    </div>
                  )
                )}

                <div className="mt-1 rounded-lg border border-dashed border-primary/40 bg-secondary/50 p-3.5 text-center">
                  <p className="font-headline text-title-md text-primary">
                    Économie potentielle de £420 par an
                  </p>
                  <p className="font-body text-label-sm text-muted-foreground">
                    comparé à Xero Comprehensive
                  </p>
                </div>

                <p className="font-body text-label-sm text-muted-foreground">
                  Prix publiés hors TVA et offres de lancement, tarifs de
                  référence sous réserve de reconfirmation :{" "}
                  <a
                    href="https://www.xero.com/uk/plans/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    Tarifs Xero UK
                  </a>{" "}
                  et{" "}
                  <a
                    href="https://www.freeagent.com/features/competitors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    Tarifs FreeAgent
                  </a>
                  . Les tarifs logiciels peuvent évoluer.
                </p>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 10. QUICK ANSWERS & DEADLINES AT A GLANCE */}
        <Section id="quick-answers" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Réponses rapides"
              title="La comptabilité UK depuis l'étranger, expliquée simplement."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {QUICK_ANSWERS_FR.map((qa) => (
                <Card key={qa.question} variant="elevated" className="bg-card">
                  <CardContent className="space-y-2 p-6">
                    <h3 className="font-headline text-title-lg text-primary">
                      {qa.question}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {qa.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Deadlines at a Glance (Forest Band Card) */}
            <div
              data-surface="forest"
              className="grid grid-cols-1 gap-gutter-lg rounded-2xl bg-background p-6 text-foreground md:p-8 lg:grid-cols-[0.85fr_1.35fr]"
            >
              <div className="flex flex-col gap-3">
                <span className="eyebrow">
                  Échéances en un coup d&apos;œil
                </span>
                <Heading
                  as="h3"
                  variant="headline-sm"
                  className="text-foreground"
                >
                  Les quatre dates que toute société UK Limited doit respecter
                </Heading>
                <p className="font-body text-body-sm text-foreground/80">
                  Vivre hors du Royaume-Uni ne modifie pas ces échéances. Les
                  manquer entraîne des pénalités automatiques.
                </p>
                <p className="font-body text-body-sm text-foreground/85">
                  <strong>Les retards coûtent cher :</strong> les pénalités
                  Companies House pour une société privée vont de{" "}
                  <span className="font-mono font-semibold tabular-nums text-primary">
                    £150 à £1,500
                  </span>
                  , et doublent en cas de retard deux années consécutives.{" "}
                  <a
                    href="https://www.gov.uk/annual-accounts/penalties-for-late-filing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary underline underline-offset-4"
                  >
                    Source : GOV.UK
                    <ExternalLink strokeWidth={1.75} className="size-3" />
                  </a>
                </p>
                <div className="pt-2">
                  <Button asChild size="lg">
                    <a href="#plan-builder">
                      <span>Ne manquez plus aucune date : voir mon tarif</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </div>

              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DEADLINES_AT_GLANCE_FR.map((item) => (
                  <li
                    key={item.num}
                    className="flex flex-col gap-2 rounded-xl border border-white/20 bg-background/70 p-5"
                  >
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary font-mono text-label-md font-semibold tabular-nums text-primary-foreground">
                      {item.num}
                    </span>
                    <p className="font-headline text-title-md text-foreground">
                      {item.title}
                    </p>
                    <p className="font-body text-body-sm text-foreground/80">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        {/* 11. FREE DEADLINE FINDER */}
        <Section id="deadline-finder" surface="ivory" divider>
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">Outil gratuit</span>
              <Heading as="h2" variant="headline-lg">
                Trouvez les échéances de dépôt de votre société.
              </Heading>
              <Text variant="body-md" muted>
                Saisissez la date de clôture d&apos;exercice de votre société
                pour voir quand vos comptes, le paiement de la Corporation Tax
                et la CT600 sont dus. Ajoutez votre date d&apos;immatriculation
                pour les premiers comptes et le Confirmation Statement.
              </Text>
              <Text variant="body-sm" muted>
                Échéances estimées uniquement — non vérifiées auprès des
                registres officiels Companies House ou HMRC. Pour les sociétés
                payant la Corporation Tax à l&apos;échéance normale (hors
                acomptes trimestriels).
              </Text>
            </div>

            <Card variant="elevated" className="bg-card">
              <CardContent className="p-6">
                <form
                  onSubmit={handleDeadlineSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField id="df-ye" label="Date de clôture d'exercice">
                      <Input
                        id="df-ye"
                        type="date"
                        value={dfYe}
                        onChange={(e) => setDfYe(e.target.value)}
                        className="bg-card"
                      />
                    </FormField>
                    <FormField
                      id="df-inc"
                      label="Date d'immatriculation (facultatif)"
                    >
                      <Input
                        id="df-inc"
                        type="date"
                        value={dfInc}
                        onChange={(e) => setDfInc(e.target.value)}
                        className="bg-card"
                      />
                    </FormField>
                  </div>

                  {dfError && (
                    <p className="font-body text-body-sm font-medium text-destructive">
                      {dfError}
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full sm:w-fit">
                    <Calendar strokeWidth={1.75} />
                    <span>Afficher mes échéances</span>
                    <ArrowRight strokeWidth={1.75} />
                  </Button>
                </form>

                {dfSubmitted && deadlineResult.rows.length > 0 && (
                  <div className="mt-5 space-y-3 border-t border-border pt-5">
                    <ul className="space-y-2.5">
                      {deadlineResult.rows.map((row) => (
                        <li
                          key={row.label}
                          className="flex flex-col justify-between gap-1 rounded-lg border border-border bg-secondary/40 px-4 py-3 sm:flex-row sm:items-center"
                        >
                          <span className="font-body text-body-sm text-foreground">
                            {row.label}
                          </span>
                          <span
                            className={cn(
                              "shrink-0 font-mono text-body-sm font-semibold tabular-nums",
                              row.past
                                ? "text-muted-foreground"
                                : "text-primary"
                            )}
                          >
                            {row.formatted}
                            {row.past ? " · dépassée" : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {deadlineResult.longFirstPeriod && (
                      <Alert className="border-primary/30 bg-secondary/40">
                        <Info
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        <AlertDescription className="text-body-sm text-foreground">
                          Votre premier exercice dépasse 12 mois, il y a donc
                          deux périodes de Corporation Tax. Nous confirmons les
                          deux jeux de dates lors de l&apos;onboarding.
                        </AlertDescription>
                      </Alert>
                    )}
                    <Button asChild variant="outline" className="bg-card">
                      <a href="#plan-builder">
                        <span>Laissez-nous suivre chaque échéance pour vous</span>
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 12. WHO WE HELP */}
        <Section id="who-we-help" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex max-w-3xl flex-col gap-gutter-sm">
              <span className="eyebrow">Conçu pour les fondateurs à l&apos;étranger</span>
              <Heading as="h2" variant="headline-lg">
                Vous possédez déjà une UK Ltd ? Partez de votre situation.
              </Heading>
              <Text variant="body-md" muted>
                Que vous gériez votre UK Ltd depuis la France, l&apos;Inde, les
                Émirats arabes unis ou ailleurs, vos obligations de dépôt au
                Royaume-Uni restent identiques. Dites-nous où en est votre
                société et nous identifierons le bon périmètre.{" "}
                <Link
                  href="/fr/blog/do-i-need-accountant-uk-company-non-resident"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Quels dépôts UK s&apos;appliquent quand vous vivez à
                  l&apos;étranger ?
                </Link>
              </Text>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {WHO_WE_HELP_FR.map((item) => (
                <Card
                  key={item.num}
                  variant="elevated"
                  className="flex h-full flex-col bg-card"
                >
                  <CardHeader className="pb-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-secondary font-mono text-label-lg font-semibold tabular-nums text-primary">
                      {item.num}
                    </span>
                    <CardTitle className="pt-3 font-headline text-headline-sm text-primary">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-4 pt-0">
                    <Text variant="body-sm" muted className="flex-1">
                      {item.description}
                    </Text>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-fit bg-card"
                    >
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{item.cta}</span>
                          <ArrowRight strokeWidth={1.75} className="size-3.5" />
                        </a>
                      ) : (
                        <a href={item.href}>
                          <span>{item.cta}</span>
                          <ArrowRight strokeWidth={1.75} className="size-3.5" />
                        </a>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Text variant="body-sm" muted>
              Une société dormante n&apos;est pas nécessairement éligible à un
              forfait pour société active. Les questions de résidence fiscale,
              de TVA et d&apos;imposition personnelle peuvent nécessiter un
              conseil distinct.
            </Text>
          </div>
        </Section>

        {/* 13. GOOGLE REVIEWS (standard ReviewsSection) */}
        <ReviewsSection surface="ivory" divider />

        {/* 14. FAQ — MANDATORY STANDARD (AGENTS.md #8) */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Vos questions sur la comptabilité UK Ltd, répondues.
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {ACCOUNTING_FAQS_FR.map((f, i) => (
                  <AccordionItem key={f.question} value={`faq-${i}`}>
                    <AccordionTrigger>{f.question}</AccordionTrigger>
                    <AccordionContent>{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={buildWhatsAppUrl(
                    "Bonjour Seven Oak Prestige, j'ai une question concernant la comptabilité UK pour ma société."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Poser votre question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 15. EXPERT GUIDANCE & OFFICIAL RESOURCES */}
        <Section id="accounting-guides" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Guides d'experts"
              title="Vous explorez encore vos obligations comptables UK ?"
              description="Deux guides pratiques, ainsi que les ressources officielles britanniques."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {EXPERT_GUIDES_FR.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={FileText} size="sm" framed />
                      <span className="eyebrow">Guide</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-primary group-hover:underline">
                      {guide.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {guide.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-body text-body-sm font-semibold text-primary">
                    <span>{guide.cta}</span>
                    <ArrowRight strokeWidth={1.75} className="size-4" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <p className="eyebrow">Ressources officielles britanniques</p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {OFFICIAL_GUIDANCE_FR.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-5 py-4 font-body text-body-sm font-semibold text-primary transition-colors hover:border-primary"
                  >
                    <span>{item.title}</span>
                    <ExternalLink strokeWidth={1.75} className="size-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 16. ENQUIRY PANEL */}
        <Section id="start" surface="white" divider>
          <Card variant="elevated" className="bg-card">
            <CardContent className="grid grid-cols-1 gap-gutter-xl p-6 md:p-10 lg:grid-cols-2">
              <div className="flex flex-col gap-gutter-md">
                <span className="eyebrow">Démarrer avec Seven Oak</span>
                <Heading as="h2" variant="headline-lg">
                  Obtenez un devis comptable UK Ltd adapté à votre situation.
                </Heading>
                <Text variant="body-md" muted>
                  Partagez quelques détails pour démarrer votre demande. Nous
                  examinerons vos besoins, confirmerons le périmètre adapté et
                  vous expliquerons les vérifications AML/KYC requises avant le
                  début des travaux.
                </Text>
                <ul className="space-y-2.5 pt-2">
                  {[
                    "Qualifications du partenaire confirmées avant engagement",
                    "AML/KYC avant le début des travaux",
                    "Support où que vous viviez",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 font-body text-body-sm font-medium text-primary"
                    >
                      <BadgeCheck
                        strokeWidth={1.75}
                        className="size-4 text-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-label-sm text-muted-foreground">
                  Tarif horaire de rattrapage le cas échéant : £{CATCHUP_HOURLY}
                  /heure
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <FormField id="enq-pkg" label="Forfait souhaité">
                  <Select value={enqPkg} onValueChange={setEnqPkg}>
                    <SelectTrigger id="enq-pkg" className="bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ENQUIRY_PACKAGES.map((pkg) => (
                        <SelectItem key={pkg} value={pkg}>
                          {pkg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField
                  id="enq-company"
                  label="Nom de la société UK (facultatif)"
                >
                  <Input
                    id="enq-company"
                    placeholder="Votre société UK Limited"
                    value={enqCompany}
                    onChange={(e) => setEnqCompany(e.target.value)}
                    className="bg-card"
                  />
                </FormField>

                <FormField
                  id="enq-country"
                  label="Où vivez-vous ?"
                  error={enqError}
                >
                  <Input
                    id="enq-country"
                    placeholder="ex. France, Émirats arabes unis, Inde"
                    value={enqCountry}
                    onChange={(e) => {
                      setEnqCountry(e.target.value);
                      if (enqError) setEnqError("");
                    }}
                    className="bg-card"
                  />
                </FormField>

                <FormField
                  id="enq-activity"
                  label="Quelle est l'activité de votre société ?"
                >
                  <Select value={enqActivity} onValueChange={setEnqActivity}>
                    <SelectTrigger id="enq-activity" className="bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ENQUIRY_ACTIVITIES.map((act) => (
                        <SelectItem key={act} value={act}>
                          {act}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField id="enq-note" label="Autre chose ? (facultatif)">
                  <Textarea
                    id="enq-note"
                    rows={3}
                    placeholder="Par exemple : 20 transactions par mois, immatriculée TVA, clôture proche"
                    value={enqNote}
                    onChange={(e) => setEnqNote(e.target.value)}
                    className="bg-card"
                  />
                </FormField>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleEnquiryWhatsApp}
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Poursuivre votre demande sur WhatsApp</span>
                  <ArrowRight strokeWidth={1.75} />
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-card"
                  onClick={handleEnquiryEmail}
                >
                  <Mail strokeWidth={1.75} />
                  <span>Vous préférez l&apos;e-mail ? Ouvrir un brouillon</span>
                </Button>

                <div className="space-y-1 font-body text-label-sm text-muted-foreground">
                  <p>
                    Vos informations sont préparées sur votre appareil. Rien
                    n&apos;est envoyé tant que vous ne cliquez pas sur Envoyer
                    dans WhatsApp ou votre messagerie.
                  </p>
                  <p>
                    Merci de ne pas inclure de numéros de passeport, pièces
                    d&apos;identité ou relevés financiers sensibles dans ce
                    formulaire. Les instructions AML/KYC sécurisées suivent
                    séparément.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* 17. CLOSING CTA (Forest Surface with Seven Oak Gold Mark) */}
        <Section surface="forest" divider className="text-center">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-md">
            <BrandLogo variant="gold-mark" size={52} wordmark="" />
            <span className="eyebrow">Prêt quand vous l&apos;êtes</span>
            <Heading as="h2" variant="headline-lg" className="text-foreground">
              Vous gérez l&apos;activité. Nous gardons votre comptabilité UK
              organisée.
            </Heading>
            <Text variant="body-md" className="text-foreground/85">
              Choisissez un forfait ou parlez-nous de votre société. Nous
              confirmerons l&apos;éligibilité, effectuerons les vérifications
              AML/KYC et vous expliquerons les prochaines étapes avant le début
              des travaux comptables.
            </Text>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button asChild size="lg">
                <a href="#plan-builder">
                  <span>Obtenir mon tarif en 60 secondes</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                
              >
                <a href="#start">
                  <span>Poser une question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* Legal Disclaimer */}
        <Section surface="ivory" divider className="py-8 md:py-8">
          <Text
            variant="body-sm"
            muted
            className="mx-auto max-w-4xl text-center"
          >
            <strong>Important :</strong> Les tarifs des forfaits reposent sur
            des micro-entités éligibles et le périmètre de service indiqué. Les
            déclarations de TVA, la paie, les documents de dividendes et les
            travaux de rattrapage sont disponibles en options tarifées. Le
            logiciel (FreeAgent £20/mois via nous, ou Xero à son tarif publié),
            les comptes de groupe et le conseil fiscal international complexe ne
            sont pas inclus sauf accord exprès. Tous les services sont soumis à
            l&apos;éligibilité, aux vérifications d&apos;identité et AML/KYC, à
            l&apos;acceptation professionnelle et à une lettre de mission
            écrite. Les dirigeants demeurent responsables de leurs obligations
            légales.
          </Text>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
