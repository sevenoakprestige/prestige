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
import { GoogleLogo } from "@/components/home/GoogleLogo";
import {
  buildWhatsAppUrl,
  CHECKOUT_WORKER_ENDPOINT,
} from "@/components/home/home-data";
import { cn } from "@/lib/utils";
import {
  ACCOUNTING_FAQS,
  ACCOUNTING_REVIEWS,
  BOOKKEEPING_STEPS,
  buildPlanRef,
  CATCHUP_HOURLY,
  COMPARISON_ROWS,
  compareRoutes,
  computeDeadlines,
  computeSchedule,
  CONTACT_EMAIL,
  CREDENTIALS,
  DEADLINES_AT_GLANCE,
  DORMANT_FROM,
  EXPERT_GUIDES,
  formatGbp,
  FREEAGENT_FEATURES,
  GOOGLE_REVIEWS_URL,
  HERO_INCLUSIONS,
  HOW_IT_WORKS_STEPS,
  JSON_LD_BREADCRUMB,
  JSON_LD_FAQ,
  JSON_LD_SERVICE,
  needsTeamReview,
  OFFICIAL_GUIDANCE,
  ONE_OFF_FILINGS,
  PACKAGES,
  PLAN_NAME,
  PLAN_TAGLINE,
  QUICK_ANSWERS,
  QUOTE_EXTRAS,
  QUOTE_LABELS,
  routeWhy,
  SOFTWARE_COMPARISON,
  SUBMITTED_FOR_YOU,
  SWITCHING_STEPS,
  TRUST_PILLARS,
  TRUST_STRIP,
  VATREG_ALONE,
  WHO_WE_HELP,
  WORKED_EXAMPLE_PROFILE,
  WORKED_EXAMPLE_TIMELINE,
  type BusinessModel,
  type CompanySize,
  type CompanyStatus,
  type FilingHistory,
  type PayPreference,
  type PlanAnswers,
  type PlanCode,
  type VatChoice,
} from "./accounting-data";

const PLAN_BUILDER_STEPS = [
  "Your company",
  "Best value",
  "Extras",
  "Checkout",
] as const;

const STATUS_LABELS: Record<CompanyStatus, string> = {
  active: "Active / trading",
  new: "Newly incorporated",
  dormant: "Dormant / no activity",
  unsure: "Not sure",
};

const HISTORY_LABELS: Record<FilingHistory, string> = {
  no: "No",
  yes: "Yes",
  unsure: "Not sure",
};

const MODEL_LABELS: Record<BusinessModel, string> = {
  standard: "Services / other",
  ecom: "Ecommerce / marketplace",
  complex: "Complex international structure",
};

const BAND_LABELS: Record<string, string> = {
  "0": "No, year-end only",
  "25": "Yes, up to 25 a month",
  "50": "Yes, 26 to 50 a month",
  "100": "Yes, 51 to 100 a month",
  "101": "Yes, over 100 a month",
};

const VAT_LABELS: Record<VatChoice, string> = {
  yes: "Yes",
  no: "No",
  unsure: "Not sure",
};

const ENQUIRY_PACKAGES = [
  "Not sure yet",
  "Essential Accounting",
  "Managed Accounting",
  "Managed Plus",
  "Help me choose",
] as const;

const ENQUIRY_ACTIVITIES = [
  "Trading / active business",
  "Newly incorporated",
  "Dormant / no activity",
  "E-commerce / Amazon",
  "Overdue filings",
  "Other / not sure",
] as const;

export default function AccountingPageEn() {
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
  const [enqPkg, setEnqPkg] = React.useState<string>("Not sure yet");
  const [enqCompany, setEnqCompany] = React.useState("");
  const [enqCountry, setEnqCountry] = React.useState("");
  const [enqActivity, setEnqActivity] = React.useState<string>(
    "Trading / active business"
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

  const cmp = React.useMemo(() => compareRoutes(answers), [answers]);
  const activeRouteCode: PlanCode = chosenRoute
    ? chosenRoute
    : prefPlan
      ? prefPlan
      : cmp.best.code;
  const activeRoute = cmp.byCode[activeRouteCode];
  const activeSchedule = React.useMemo(
    () =>
      computeSchedule(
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
        ? "Essential + add-ons"
        : PLAN_NAME[activeRoute.code];
    return [
      `Plan: ${planLabel}`,
      ...activeRoute.lines.map(
        (l) => `· ${l.label}: ${l.amount ? formatGbp(l.amount) : "Included"}`
      ),
      `Yearly total: ${formatGbp(activeRoute.total)}`,
      `Priced separately: ${
        quotes
          .map((q) => `${q} (${QUOTE_LABELS[q] || "on request"})`)
          .join(", ") || "None"
      }`,
      `Company status: ${answers.status}`,
      `Filing history: ${answers.history}`,
      `Business model: ${answers.model}`,
      `Company size: ${answers.small ? "Review required" : "Likely micro-entity"}`,
      `Transactions/month: ${answers.over ? "Over 100" : answers.b || "Year-end only"}`,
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
      "Hello Seven Oak Prestige, I have a question about UK accounting.",
      `Reference: ${planRef}`,
      ...(step > 0 ? planSummaryText : []),
      "My question:",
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
      setPayStatus("Please enter a valid email address for your receipt.");
      document.getElementById("af-email")?.focus();
      return;
    }
    if (!confirmTerms) {
      setPayStatus(
        "Please confirm that you understand the 12-month engagement terms."
      );
      document.getElementById("af-confirm")?.focus();
      return;
    }

    setPayStatus("");

    if (teamReviewRequired || !CHECKOUT_WORKER_ENDPOINT) {
      const msg = [
        "Hello Seven Oak Prestige team, I would like to start an accounting plan.",
        `Reference: ${planRef}`,
        ...planSummaryText,
        `Payment preference: ${
          activeSchedule.monthly
            ? `12 instalments; 11 × ${formatGbp(activeSchedule.regular)} + final ${formatGbp(activeSchedule.last)}; one-off extras ${formatGbp(activeSchedule.oneOff)}`
            : "Annual upfront"
        }`,
        `Estimated first payment: ${formatGbp(activeSchedule.first)}`,
        `Email: ${trimmedEmail}`,
        "Please confirm eligibility, scope and payment terms.",
      ].join("\n");
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      return;
    }

    setPayBusy(true);
    setPayStatus("Opening secure Stripe checkout…");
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
        "Secure checkout could not open. Please try again, or ask our client team on WhatsApp."
      );
    }
  };

  /* ---------------- Deadline Finder Logic ---------------- */
  const deadlineResult = React.useMemo(() => {
    if (!dfSubmitted || !dfYe) return { rows: [], longFirstPeriod: false };
    return computeDeadlines(dfYe, dfInc);
  }, [dfSubmitted, dfYe, dfInc]);

  const handleDeadlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dfYe) {
      setDfError("Please enter your financial year-end.");
      setDfSubmitted(false);
      return;
    }
    setDfError("");
    setDfSubmitted(true);
  };

  /* ---------------- Enquiry Form Logic ---------------- */
  const buildEnquiry = () => {
    if (!enqCountry.trim()) {
      setEnqError("Please enter the country you live in.");
      document.getElementById("enq-country")?.focus();
      return null;
    }
    setEnqError("");
    return {
      packageName: enqPkg,
      message: [
        "Hello Seven Oak Prestige,",
        "I would like to enquire about UK limited company accounting for non-residents.",
        "Reference: SOP-ACC-NR-V11",
        `Package: ${enqPkg}`,
        `Company: ${enqCompany.trim() || "Not provided"}`,
        `Country of residence: ${enqCountry.trim()}`,
        `Company activity: ${enqActivity}`,
        `Additional information: ${enqNote.trim() || "None"}`,
        "Please advise the next steps.",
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
      `UK Accounting Enquiry | ${enquiry.packageName}`
    )}&body=${encodeURIComponent(enquiry.message)}`;
  };

  const payButtonLabel = teamReviewRequired
    ? activeSchedule.monthly
      ? "Request my instalment plan"
      : "Request my reviewed quote"
    : `Pay ${formatGbp(activeRoute.total)} securely`;

  const payMetaText = teamReviewRequired
    ? "Our client team confirms eligibility and sends your payment schedule"
    : "Secure card checkout by Stripe · your exact plan is carried to checkout";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SERVICE) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_BREADCRUMB) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_FAQ) }}
      />

      <main>
        {/* 1. HERO (Forest Surface) */}
        <Section surface="forest" className="relative overflow-hidden pt-12 pb-16 md:py-20">
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.22fr_0.82fr]">
            <div className="flex flex-col gap-gutter-md">
              <span className="eyebrow text-gold">
                Built for directors outside the UK · UK residents welcome
              </span>
              <Heading as="h1" variant="display-lg" className="text-foreground">
                UK Limited Company Accounting for Non-Residents
              </Heading>
              <p className="font-headline text-title-lg leading-snug text-gold md:text-headline-sm">
                You run your business. We prepare and file your UK accounts and
                tax returns.
              </p>
              <Text
                variant="body-lg"
                className="max-w-2xl text-foreground/90"
              >
                Qualified UK accounting professionals, fixed annual pricing and
                Seven Oak Prestige as your single point of contact, wherever you
                live. From{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £699
                </strong>{" "}
                a year, with{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  12 × £58.25
                </strong>{" "}
                instalments for eligible new companies. Company not trading?
                Dormant accounts from{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £249
                </strong>
                .
              </Text>

              <div className="flex flex-col gap-1 border-l-2 border-gold pl-4">
                <p className="font-label text-label-md tracking-wide text-gold">
                  ACCA-qualified accounting expertise · FCCA · ACMA · CGMA · ATT
                </p>
                <a
                  href="#professional-standards"
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-foreground underline underline-offset-4 transition-colors hover:text-gold"
                >
                  <span>Qualifications &amp; insurance explained</span>
                  <ArrowRight strokeWidth={1.75} className="size-3.5" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="border-gold/50 bg-background/40 px-3 py-1.5 font-body text-body-sm font-medium text-foreground"
                >
                  <Globe strokeWidth={1.75} className="mr-1.5 size-3.5 text-gold" />
                  Remote onboarding · worldwide
                </Badge>
                <Badge
                  variant="outline"
                  className="border-gold/50 bg-background/40 px-3 py-1.5 font-body text-body-sm font-medium text-foreground"
                >
                  <Building2
                    strokeWidth={1.75}
                    className="mr-1.5 size-3.5 text-gold"
                  />
                  New and existing UK companies
                </Badge>
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg">
                  <a href="#plan-builder">
                    <span>Find my best-value accounting plan</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-foreground/35 bg-transparent text-foreground hover:border-foreground hover:bg-foreground/10 hover:text-foreground"
                >
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Seven Oak Prestige team, I have a question about UK accounting for my company.\nCountry I live in: \nMy question: "
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask us</span>
                  </a>
                </Button>
              </div>

              <div className="space-y-1.5 font-body text-body-sm text-foreground/85">
                <p>
                  Prefer email?{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                      "UK accounting enquiry"
                    )}&body=${encodeURIComponent(
                      "Hello Seven Oak Prestige team,\n\nCountry I live in:\nCompany name (if incorporated):\nMy question:\n"
                    )}`}
                    className="font-medium text-gold underline underline-offset-4 hover:text-foreground"
                  >
                    Write to our accounting team
                  </a>
                </p>
                <p>
                  Switching accountant?{" "}
                  <a
                    href="#switching"
                    className="font-medium text-gold underline underline-offset-4 hover:text-foreground"
                  >
                    We handle the handover
                  </a>
                </p>
                <p>
                  Filing overdue?{" "}
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Seven Oak Prestige team, my UK company has an overdue filing.\nCompany name: \nWhat is overdue: \nCan you tell me what can be done and how quickly?"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gold underline underline-offset-4 hover:text-foreground"
                  >
                    Message us now
                  </a>{" "}
                  — we confirm what can be done and the turnaround before you
                  commit.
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
                  <span className="inline-flex items-center gap-0.5 text-gold">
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
                    Google reviews
                  </span>
                </a>
              </div>

              <p className="font-body text-body-sm text-foreground/75">
                Subject to suitability and AML/KYC checks · General guidance,
                not individual tax advice
              </p>
            </div>

            {/* Right: Essential Accounting Summary Card (explicit white surface) */}
            <div data-surface="white" className="w-full">
              <Card
                variant="elevated"
                className="overflow-hidden border-t-4 border-t-gold bg-card text-foreground shadow-elevated"
              >
                <CardHeader className="border-b border-border pb-4">
                  <span className="eyebrow">
                    Your annual compliance, taken care of
                  </span>
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Essential Accounting
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-5 pt-5">
                  <ul className="divide-y divide-border">
                    {HERO_INCLUSIONS.map((item) => (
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
                              strokeWidth={2.25}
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
                        /year
                      </span>
                    </div>
                    <p className="mt-1 font-body text-label-sm text-muted-foreground">
                      New companies:{" "}
                      <span className="font-mono font-semibold tabular-nums text-foreground">
                        12 × £58.25
                      </span>{" "}
                      · same total
                    </p>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a href="#plan-builder">
                      <span>Build my accounting package</span>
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
          className="border-gold/25 py-6 md:py-7"
        >
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {TRUST_STRIP.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-0.5 text-center lg:border-r lg:border-gold/25 lg:px-3 lg:last:border-r-0"
              >
                <span className="font-headline text-title-md text-gold">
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
              <span className="eyebrow">Transparent accounting packages</span>
              <Heading as="h2" variant="headline-lg">
                UK Limited Company Accounting Packages for Non-Residents
              </Heading>
              <Text variant="body-md" muted>
                From straightforward annual filings to monthly bookkeeping. All
                prices below are annual package prices for micro-entities,
                subject to suitability and onboarding acceptance.{" "}
                <a
                  href="#plan-builder"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Not sure which works out cheaper? Build your accounting
                  package.
                </a>{" "}
                <Link
                  href="/blog/uk-ltd-accounting-cost"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Understand UK accountant fees.
                </Link>
              </Text>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-gutter-lg pt-3 lg:grid-cols-3">
              {PACKAGES.map((pkg) => (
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
                      <Badge className="bg-primary px-3.5 py-1 font-label text-label-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-sm">
                        Recommended for active companies
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="gap-2 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="font-label text-label-sm uppercase tracking-wider text-primary"
                      >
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
                      <strong className="text-foreground">Best for:</strong>{" "}
                      {pkg.bestFor}
                    </div>

                    <ul className="flex-1 space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                        >
                          <Check
                            strokeWidth={2}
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
              Eligible newly incorporated companies may pay in 12 instalments at
              the same annual price, subject to approval. Existing companies pay
              annually upfront. This is a fixed-term service, not a
              cancel-anytime subscription. One-off extras are payable upfront;
              recurring services are subject to confirmed scope.
            </Text>

            {/* Comparison Table */}
            <Card variant="elevated" className="overflow-hidden bg-card">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                      <TableHead className="font-headline text-title-md text-primary">
                        What&apos;s included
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
                    {COMPARISON_ROWS.map((row) => (
                      <TableRow key={row.feature}>
                        <TableCell className="font-body text-body-sm font-semibold text-foreground">
                          {row.feature}
                        </TableCell>
                        <TableCell className="text-center font-body text-body-sm text-muted-foreground">
                          {row.essential === "Included" ? (
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <Check strokeWidth={2.25} className="size-4" />
                              Included
                            </span>
                          ) : (
                            row.essential
                          )}
                        </TableCell>
                        <TableCell className="text-center font-body text-body-sm text-muted-foreground">
                          {row.managed === "Included" ? (
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <Check strokeWidth={2.25} className="size-4" />
                              Included
                            </span>
                          ) : (
                            row.managed
                          )}
                        </TableCell>
                        <TableCell className="text-center font-body text-body-sm text-muted-foreground">
                          {row.plus === "Included" ? (
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <Check strokeWidth={2.25} className="size-4" />
                              Included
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
                  Only need one filing?
                </Heading>
                <Text variant="body-sm" muted className="mt-1">
                  Fixed prices, no VAT added. Select one and we confirm scope
                  before you pay.
                </Text>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {ONE_OFF_FILINGS.map((item) => (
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
                Add-ons to any plan: bookkeeping{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £89
                </strong>
                /month (up to 25 transactions),{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £119
                </strong>
                /month (up to 50) or{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £159
                </strong>
                /month (up to 100); small companies not eligible for
                micro-entity accounts{" "}
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  +£300
                </strong>{" "}
                a year. Bookkeeping and VAT services run for 12 months; if
                transactions exceed your band in a month, the next band applies
                for that month. Eligibility, records and scope are reviewed
                before engagement.
              </Text>
            </div>
          </div>
        </Section>

        {/* 4. INTERACTIVE 4-STEP PLAN BUILDER */}
        <Section id="plan-builder" surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Find your best-value plan · 60 seconds"
              title="Tell us about your company. We'll show you the estimated best-value option."
              description="We compare every route — Essential with add-ons, Managed and Managed Plus — and show you an estimate of what you save. Pay securely online, or ask our client team first."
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
                            idx <= step ? "bg-gold" : "bg-border"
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
                          variant="secondary"
                          className="mb-2 font-label text-label-sm text-primary"
                        >
                          Step 1 of 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Tell us about your UK company
                        </Heading>
                        {prefPlan && (
                          <Alert className="mt-3 border-gold/50 bg-secondary/50">
                            <Info strokeWidth={1.75} className="size-4 text-primary" />
                            <AlertDescription className="text-body-sm text-foreground">
                              You picked{" "}
                              <strong>{PLAN_NAME[prefPlan]}</strong>. Answer a
                              few quick questions to see your exact yearly
                              price, and whether another plan saves you money.
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          What best describes your UK company?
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
                          Are any filings overdue?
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
                          How does your company trade?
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
                            Is your company eligible for micro-entity accounts?
                          </Label>
                          <p className="font-body text-label-sm text-muted-foreground">
                            Eligibility depends on statutory size and other
                            criteria. We confirm your company size at
                            onboarding.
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
                            <span>Confirmed micro-entity / likely eligible</span>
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
                              Unsure or not a micro-entity — review required
                            </span>
                          </label>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2.5">
                        <div>
                          <Label className="font-body text-body-sm font-semibold text-primary">
                            Do you want us to keep your books every month?
                          </Label>
                          <p className="font-body text-label-sm text-muted-foreground">
                            Transactions are lines on your bank, card or
                            payment-platform statements: sales, payments,
                            expenses and fees.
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
                          Do you need us to file your VAT Returns?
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
                          How many directors want us to file their UK Self
                          Assessment?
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
                            { v: "0", l: "None" },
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
                          <span>Show my best-value plan</span>
                          <ArrowRight strokeWidth={1.75} />
                        </Button>
                        <button
                          type="button"
                          onClick={openBuilderWhatsApp}
                          className="inline-flex items-center gap-1.5 self-start font-body text-body-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                        >
                          <MessageCircle strokeWidth={1.75} className="size-4" />
                          <span>Prefer to talk first? Ask our client team</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Best Value Comparison */}
                  {step === 1 && (
                    <div className="flex flex-col gap-5">
                      <div>
                        <Badge
                          variant="secondary"
                          className="mb-2 font-label text-label-sm text-primary"
                        >
                          Step 2 of 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Your best-value plan
                        </Heading>
                        <Text variant="body-sm" muted className="mt-1">
                          Yearly totals for everything you told us you need.
                          Fixed prices, with no VAT added.
                        </Text>
                      </div>

                      {status === "dormant" && (
                        <Alert className="border-gold bg-secondary/50">
                          <AlertTriangle
                            strokeWidth={1.75}
                            className="size-4 text-primary"
                          />
                          <AlertDescription className="flex flex-col gap-3 text-body-sm text-foreground">
                            <span>
                              <strong>Dormant company?</strong> A genuinely
                              dormant company usually needs our separate dormant
                              accounts service, from{" "}
                              <strong className="font-mono tabular-nums">
                                £{DORMANT_FROM}
                              </strong>{" "}
                              a year, rather than these plans.
                            </span>
                            <Button asChild size="sm" className="w-fit">
                              <a
                                href={buildWhatsAppUrl(
                                  "Hello Seven Oak Prestige, my UK company is dormant. Please advise on dormant accounts (from £249). Ref: SOP-ACC-DORMANT"
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Ask about dormant accounts
                              </a>
                            </Button>
                          </AlertDescription>
                        </Alert>
                      )}

                      {status !== "dormant" && answers.over && (
                        <Alert className="border-gold bg-secondary/50">
                          <AlertTriangle
                            strokeWidth={1.75}
                            className="size-4 text-primary"
                          />
                          <AlertDescription className="flex flex-col gap-3 text-body-sm text-foreground">
                            <span>
                              <strong>Over 100 transactions a month?</strong> We
                              tailor bookkeeping above 100 transactions. The
                              prices below are for up to 100, so please speak to
                              our client team before paying.
                            </span>
                            <Button
                              size="sm"
                              className="w-fit"
                              onClick={openBuilderWhatsApp}
                            >
                              Get a tailored price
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
                              Your overdue periods are priced separately. You
                              can add <strong>catch-up filings</strong> to your
                              quote at the next step.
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
                              Company size requires review. The{" "}
                              <strong className="font-mono tabular-nums">
                                £300
                              </strong>{" "}
                              supplement is indicative.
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
                                      ? "border-2 border-gold"
                                      : "border-border hover:border-primary/40"
                                )}
                              >
                                {isBest && (
                                  <div>
                                    <Badge className="bg-primary font-label text-label-sm uppercase tracking-wider text-primary-foreground">
                                      <Sparkles
                                        strokeWidth={1.75}
                                        className="mr-1 size-3 text-gold"
                                      />
                                      Best value for you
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
                                          ? "Essential + add-ons"
                                          : PLAN_NAME[r.code]}
                                      </p>
                                      <p className="font-body text-label-sm text-muted-foreground">
                                        {PLAN_TAGLINE[r.code]}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="pl-7 text-left sm:pl-0 sm:text-right">
                                    <p className="font-mono text-headline-sm font-semibold tabular-nums text-primary">
                                      {formatGbp(r.total)}
                                    </p>
                                    <p className="font-body text-label-sm text-muted-foreground">
                                      a year · about{" "}
                                      <span className="font-mono tabular-nums">
                                        {formatGbp(r.total / 12)}
                                      </span>
                                      /mo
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
                                          : "Included"}
                                      </span>
                                    </li>
                                  ))}
                                </ul>

                                {isBest ? (
                                  <div className="space-y-1.5">
                                    <p className="font-body text-body-sm text-foreground">
                                      {routeWhy(r.code, answers)}
                                    </p>
                                    <Badge
                                      variant="secondary"
                                      className="font-body text-label-sm font-semibold text-primary"
                                    >
                                      <Check
                                        strokeWidth={2.25}
                                        className="mr-1 size-3.5"
                                      />
                                      {r.code !== "E" && saveVsSep > 0
                                        ? `You save ${formatGbp(saveVsSep)} a year vs adding services separately`
                                        : `Lowest price for your needs — ${formatGbp(second.total - r.total)} less than the next option`}
                                    </Badge>
                                  </div>
                                ) : (
                                  <p className="font-body text-label-sm font-medium text-muted-foreground">
                                    <span className="font-mono tabular-nums">
                                      {formatGbp(diff)}
                                    </span>{" "}
                                    a year more than the best-value plan
                                    {r.code === "M" && answers.b === 0
                                      ? " (adds monthly bookkeeping)"
                                      : r.code === "P" &&
                                          answers.b === 0 &&
                                          answers.sa === 0
                                        ? " (adds bookkeeping and a Self Assessment you did not ask for)"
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
                          Back
                        </Button>
                        <Button
                          size="lg"
                          className="flex-1"
                          onClick={() => handleStepChange(2)}
                        >
                          <span>Continue with this plan</span>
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
                          variant="secondary"
                          className="mb-2 font-label text-label-sm text-primary"
                        >
                          Step 3 of 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Anything else your company needs?
                        </Heading>
                        <Text variant="body-sm" muted className="mt-1">
                          Optional. Nothing is added unless you tick it.
                        </Text>
                      </div>

                      <div className="space-y-3">
                        <p className="font-body text-body-sm font-semibold text-primary">
                          Fixed-price extras{" "}
                          <span className="font-normal text-muted-foreground">
                            — added to today&apos;s total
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
                                Payroll and director salary (PAYE)
                              </Label>
                              <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                £39 a month · £468 a year
                              </p>
                              <p className="font-body text-label-sm text-muted-foreground">
                                Monthly payslip and HMRC RTI submission for the
                                director, if you pay yourself a salary.
                              </p>
                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Label
                                  htmlFor="af-emp"
                                  className="text-label-sm text-foreground"
                                >
                                  Additional employees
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
                                    className="h-9 w-48 bg-card"
                                  >
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="0">None</SelectItem>
                                    <SelectItem value="1">
                                      1 (+£10/month)
                                    </SelectItem>
                                    <SelectItem value="2">
                                      2 (+£20/month)
                                    </SelectItem>
                                    <SelectItem value="3">
                                      3 (+£30/month)
                                    </SelectItem>
                                    <SelectItem value="4">
                                      4 (+£40/month)
                                    </SelectItem>
                                    <SelectItem value="5">
                                      5 (+£50/month)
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
                                  Auto-enrolment pension submission (+£16/month)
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
                                Dividend vouchers and board minutes
                              </Label>
                              <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                £39 per dividend declaration
                              </p>
                              <p className="font-body text-label-sm text-muted-foreground">
                                Correct paperwork each time you pay dividends,
                                for up to three shareholders.
                              </p>
                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Label
                                  htmlFor="af-divq"
                                  className="text-label-sm text-foreground"
                                >
                                  Declarations a year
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
                                    className="h-9 w-40 bg-card"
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
                                    VAT registration
                                  </Label>
                                  {vatAsk === "unsure" && (
                                    <Badge className="bg-primary font-label text-[10px] uppercase text-primary-foreground">
                                      Recommended for you
                                    </Badge>
                                  )}
                                </div>
                                <p className="flex flex-wrap items-center gap-2 font-mono text-label-sm font-semibold tabular-nums text-primary">
                                  <s className="text-muted-foreground">
                                    £{VATREG_ALONE}
                                  </s>
                                  <span>£100 with your accounting plan</span>
                                  <Badge
                                    variant="secondary"
                                    className="font-label text-[10px] text-primary"
                                  >
                                    Save £44
                                  </Badge>
                                </p>
                                <p className="font-body text-label-sm text-muted-foreground">
                                  We register your company for VAT with HMRC
                                  where it is required or appropriate, and set
                                  up your VAT Returns from day one.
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
                              : "border-gold/70"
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
                                  FreeAgent accounting software
                                </Label>
                                {answers.b > 0 && (
                                  <Badge className="bg-primary font-label text-[10px] uppercase text-primary-foreground">
                                    Recommended for you
                                  </Badge>
                                )}
                              </div>
                              <p className="font-mono text-label-sm font-semibold tabular-nums text-primary">
                                £20 a month · £240 a year
                              </p>
                              <p className="font-body text-label-sm text-muted-foreground">
                                Our recommended software for founders abroad.
                                Connect your supported foreign currency bank
                                accounts (GBP, USD, EUR, AED and more), with
                                automatic bank feeds and multi-currency invoices
                                and bills, so your bookkeeping is faster and
                                more accurate.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-1">
                        <p className="font-body text-body-sm font-semibold text-primary">
                          Priced separately{" "}
                          <span className="font-normal text-muted-foreground">
                            — not charged today
                          </span>
                        </p>
                        {QUOTE_EXTRAS.map((extra) => {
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
                                      <Badge className="bg-primary font-label text-[10px] uppercase text-primary-foreground">
                                        Recommended for you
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
                          Back
                        </Button>
                        <Button
                          size="lg"
                          className="flex-1"
                          onClick={() => handleStepChange(3)}
                        >
                          <span>Review payment options</span>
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
                          variant="secondary"
                          className="mb-2 font-label text-label-sm text-primary"
                        >
                          Step 4 of 4
                        </Badge>
                        <Heading as="h3" variant="headline-sm">
                          Review your plan
                        </Heading>
                        <Text variant="body-sm" muted className="mt-1">
                          Pay annually by secure card checkout, or choose 12
                          instalments if your new company is eligible.
                          Onboarding starts with AML/KYC checks and your
                          engagement letter.
                        </Text>
                      </div>

                      <div className="space-y-2.5">
                        <Label className="font-body text-body-sm font-semibold text-primary">
                          How would you like to pay?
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
                            <span>Annual upfront</span>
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
                              <span>12 monthly instalments</span>
                            </label>
                          )}
                        </RadioGroup>
                        <p className="font-body text-label-sm text-muted-foreground">
                          {activeSchedule.eligible
                            ? "Same annual cost. Subject to approval; one-off extras upfront."
                            : "Annual upfront or tailored quote after review."}
                        </p>
                      </div>

                      <FormField
                        id="af-email"
                        label="Email for your receipt and onboarding"
                      >
                        <Input
                          id="af-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="bg-card"
                        />
                      </FormField>

                      <div className="rounded-lg border border-border bg-secondary/40 p-3.5 font-body text-label-sm text-muted-foreground">
                        <strong className="text-foreground">
                          Your answers:
                        </strong>{" "}
                        {STATUS_LABELS[status]} · Overdue filings:{" "}
                        {HISTORY_LABELS[history]} ·{" "}
                        {size === "small"
                          ? "Review required"
                          : "Likely micro-entity"}{" "}
                        · Bookkeeping: {BAND_LABELS[bandRaw]} · VAT:{" "}
                        {VAT_LABELS[vatAsk]} · Self Assessment: {saCount}.{" "}
                        <button
                          type="button"
                          onClick={() => handleStepChange(0)}
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          Change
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
                          I understand this is a 12-month engagement, subject to
                          our acceptance checks and engagement terms.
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
                        <Alert className="border-gold/60 bg-secondary/40">
                          <AlertDescription className="text-center text-body-sm font-medium text-primary">
                            {payStatus}
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="flex items-center gap-3 text-label-sm uppercase tracking-widest text-muted-foreground">
                        <Separator className="flex-1" />
                        <span>or</span>
                        <Separator className="flex-1" />
                      </div>

                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-card"
                        onClick={openBuilderWhatsApp}
                      >
                        <MessageCircle strokeWidth={1.75} />
                        <span>Ask our client team first</span>
                      </Button>

                      <p className="font-body text-label-sm text-muted-foreground">
                        This is a 12-month engagement. Work begins after AML/KYC
                        checks and professional acceptance; if we cannot accept
                        your company, you receive a full refund. Never send
                        identity documents over WhatsApp.
                      </p>

                      <div className="rounded-lg border border-border bg-secondary/30 p-4">
                        <p className="font-headline text-title-md text-primary">
                          What happens next?
                        </p>
                        <ol className="mt-2 list-decimal space-y-1 pl-5 font-body text-body-sm text-muted-foreground">
                          <li>
                            Receive your receipt or reviewed quotation and
                            onboarding instructions.
                          </li>
                          <li>
                            Complete secure compliance checks and confirm
                            engagement terms.
                          </li>
                          <li>
                            Provide records and authorisations; approve filings
                            when required.
                          </li>
                        </ol>
                      </div>

                      <div>
                        <Button
                          variant="outline"
                          onClick={() => handleStepChange(2)}
                        >
                          Back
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
                  <span className="eyebrow">Your yearly plan</span>
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    {activeRoute.code === "E" && answers.b > 0
                      ? "Essential + add-ons"
                      : PLAN_NAME[activeRoute.code]}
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
                          {line.amount ? formatGbp(line.amount) : "Included"}
                        </span>
                      </div>
                    ))}
                    {quotes.map((q) => (
                      <div
                        key={q}
                        className="flex items-start justify-between gap-3 font-body text-body-sm"
                      >
                        <span className="text-muted-foreground">{q}</span>
                        <span className="shrink-0 font-mono text-label-sm font-medium text-muted-foreground">
                          {QUOTE_LABELS[q] || "On request"}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex items-end justify-between gap-3">
                    <span className="font-body text-body-sm font-semibold text-foreground">
                      Estimated first payment
                    </span>
                    <span className="font-mono text-display-md-mobile font-semibold leading-none tabular-nums text-primary">
                      {formatGbp(activeSchedule.first)}
                    </span>
                  </div>

                  <p className="text-right font-body text-label-sm text-muted-foreground">
                    Annual estimate{" "}
                    <span className="font-mono font-semibold tabular-nums text-foreground">
                      {formatGbp(activeRoute.total)}
                    </span>
                    {activeSchedule.monthly
                      ? ` · 11 × ${formatGbp(activeSchedule.regular)} + final ${formatGbp(activeSchedule.last)}${
                          activeSchedule.oneOff
                            ? ` · one-off extras ${formatGbp(activeSchedule.oneOff)}`
                            : ""
                        }`
                      : " · annual upfront"}
                  </p>

                  {step > 0 &&
                    activeRoute.code !== "E" &&
                    saveVsSeparate > 0 && (
                      <div className="rounded-lg bg-primary px-3 py-2 text-center font-body text-body-sm font-semibold text-primary-foreground">
                        You save {formatGbp(saveVsSeparate)} a year vs adding
                        services separately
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

                  <div className="flex items-start gap-3 rounded-lg border border-gold/40 bg-secondary/40 p-3.5">
                    <ShieldCheck
                      strokeWidth={1.75}
                      className="mt-0.5 size-5 shrink-0 text-gold"
                    />
                    <div className="font-body text-label-sm">
                      <p className="font-semibold text-primary">
                        Money-back guarantee
                      </p>
                      <p className="mt-0.5 text-muted-foreground">
                        Full refund if we cannot accept your company after our
                        AML/KYC review, or if you cancel before work begins.
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full bg-card"
                    onClick={openBuilderWhatsApp}
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask our client team</span>
                  </Button>

                  <p className="font-body text-label-sm text-muted-foreground">
                    Annual upfront for existing companies. Eligible new
                    companies can choose 12 instalments with no surcharge at step
                    4. Estimates only; scope and terms confirmed before payment.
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
              <span className="eyebrow text-gold">
                Professional qualifications &amp; accountability
              </span>
              <Heading as="h2" variant="headline-lg" className="text-foreground">
                Qualified UK accountants. Specialist tax expertise. One point of
                contact.
              </Heading>
              <Text variant="body-md" className="text-foreground/85">
                You do not need to understand British professional acronyms to
                choose your accountant with confidence. Here is what our
                accounting partner&apos;s reported credentials mean for your
                business.
              </Text>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.code}
                  className="flex flex-col gap-3 rounded-xl border border-gold/30 bg-background p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-headline-sm font-semibold tabular-nums text-gold">
                      {cred.code}
                    </span>
                    <Award strokeWidth={1.75} className="size-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-headline text-title-lg text-foreground">
                      {cred.title}
                    </h3>
                    <p className="mt-0.5 font-label text-label-sm text-gold/90">
                      {cred.body}
                    </p>
                  </div>
                  <p className="font-body text-body-sm text-foreground/80">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-gutter-md border-t border-gold/25 pt-6 md:grid-cols-2">
              <div className="space-y-1.5">
                <p className="font-headline text-title-lg text-foreground">
                  ACCA and FCCA: what is the difference?
                </p>
                <p className="font-body text-body-sm text-foreground/80">
                  FCCA is fellowship within ACCA, not a separate or superior
                  accounting qualification. CIMA and ATT bring complementary
                  management accounting and UK tax expertise.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck
                  strokeWidth={1.75}
                  className="mt-0.5 size-6 shrink-0 text-gold"
                />
                <div className="space-y-1">
                  <p className="font-headline text-title-lg text-foreground">
                    Professional Indemnity Insurance
                  </p>
                  <p className="font-body text-body-sm text-foreground/80">
                    Our accounting partner reports holding professional
                    indemnity insurance for its relevant services. Applicable
                    cover and professional credentials are confirmed before
                    engagement.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-gold/25 bg-background/70 p-5"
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

            <div className="flex flex-col items-start justify-between gap-4 border-t border-gold/25 pt-6 sm:flex-row sm:items-center">
              <p className="max-w-xl font-body text-body-md text-foreground/90">
                Seven Oak Prestige remains your dedicated point of contact,
                coordinating your accounting engagement wherever you live.
              </p>
              <Button asChild size="lg" className="shrink-0">
                <a href="#plan-builder">
                  <span>Build my accounting package</span>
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
              eyebrow="How it works"
              title="You review and approve. We file for you."
              description="You don’t need to learn HMRC or Companies House systems. Our accounting partner becomes your authorised HMRC agent, then prepares and submits the returns in your plan, in your company’s name, on time."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <Card key={item.step} variant="elevated" className="bg-card">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <span className="font-mono text-title-lg font-semibold tabular-nums text-gold">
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
                  <span className="eyebrow">Submitted by us, for you</span>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SUBMITTED_FOR_YOU.map((item) => (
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
                    Your part: provide your records, answer occasional questions
                    and approve your accounts. We handle the filings in your
                    plan and tell you exactly what tax to pay and when.
                  </Text>
                  <Button asChild size="lg" className="w-full sm:w-fit">
                    <a href="#plan-builder">
                      <span>Hand over my filings</span>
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
                  alt="Illustrative photo of a founder working on a laptop"
                  width={320}
                  height={240}
                  className="h-48 w-full object-cover"
                />
                <figcaption className="p-3">
                  <p className="font-body text-body-sm font-semibold text-primary">
                    Founder based in Dubai
                  </p>
                  <p className="font-body text-label-sm text-muted-foreground">
                    Consulting · GBP, USD and EUR
                  </p>
                </figcaption>
              </figure>
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">A worked example</span>
                <Heading as="h2" variant="headline-lg">
                  A founder in Dubai, a UK Ltd, clients paying in USD and EUR.
                </Heading>
                <Text variant="body-md" muted prose>
                  Here is exactly what we would do for a typical non-resident
                  client, what it costs and when each filing happens. Your own
                  plan is built the same way.
                </Text>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-[1fr_1.05fr_1.2fr]">
              {/* Profile */}
              <Card variant="elevated" className="bg-card">
                <CardHeader className="pb-3">
                  <span className="eyebrow">The company</span>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="divide-y divide-border">
                    {WORKED_EXAMPLE_PROFILE.map((item) => (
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
                className="flex flex-col gap-4 rounded-xl border border-gold/30 bg-background p-6 text-foreground shadow-elevated"
              >
                <span className="eyebrow text-gold">
                  The plan we would recommend
                </span>
                <div className="space-y-3 border-b border-gold/25 pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-body text-body-sm font-semibold text-foreground">
                        Managed Accounting
                      </p>
                      <p className="font-body text-label-sm text-foreground/75">
                        Bookkeeping up to 25 transactions/mo, accounts, CT600,
                        Confirmation Statement
                      </p>
                    </div>
                    <span className="font-mono text-title-md font-semibold tabular-nums text-foreground">
                      £1,699
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-body text-body-sm font-semibold text-foreground">
                        FreeAgent multi-currency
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
                      Total for the year
                    </p>
                    <p className="font-body text-label-sm text-foreground/75">
                      No VAT added
                    </p>
                  </div>
                  <span className="font-mono text-headline-md font-semibold tabular-nums text-gold">
                    £1,939
                  </span>
                </div>
                <p className="font-body text-body-sm text-foreground/85">
                  Why not Essential plus bookkeeping? At 20 transactions a month
                  that route costs{" "}
                  <strong className="font-mono tabular-nums">£1,767</strong>{" "}
                  before software, and Managed already includes the same
                  bookkeeping for less.
                </p>
              </div>

              {/* Timeline */}
              <Card variant="elevated" className="bg-card">
                <CardHeader className="pb-3">
                  <span className="eyebrow">What happens, and when</span>
                </CardHeader>
                <CardContent className="pt-0">
                  <ol className="relative space-y-4 border-l-2 border-gold/50 pl-5">
                    {WORKED_EXAMPLE_TIMELINE.map((item) => (
                      <li key={item.when} className="relative">
                        <span className="absolute -left-[25px] top-1 size-2.5 rounded-full bg-gold" />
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
              Illustrative example, not tax advice. First-year accounts and
              periods longer than 12 months follow different deadlines; your own
              dates are confirmed at onboarding.
            </Text>

            {/* Bookkeeping Made Light */}
            <Card variant="elevated" className="bg-card">
              <CardContent className="grid grid-cols-1 items-center gap-gutter-lg p-6 lg:grid-cols-[0.85fr_1.8fr_auto]">
                <div>
                  <span className="eyebrow">Bookkeeping, made light</span>
                  <Heading as="h3" variant="headline-sm" className="mt-1">
                    Your part takes minutes a month.
                  </Heading>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {BOOKKEEPING_STEPS.map((s) => (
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
                    <span>Get my exact price</span>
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
              <span className="eyebrow">Switching accountant</span>
              <Heading as="h2" variant="headline-lg">
                Switching accountant? We handle the handover.
              </Heading>
              <Text variant="body-md" muted>
                Moving your UK company to us does not mean starting again or
                missing a deadline. You approve the move; we deal with your
                previous accountant, HMRC and Companies House.
              </Text>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg">
                  <a href="#plan-builder">
                    <span>Price my switch</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-card">
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Seven Oak Prestige team, I already have a UK limited company and would like to switch accountant.\nCompany name: \nCurrent year-end: "
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask us</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {SWITCHING_STEPS.map((item) => (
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
                Accounting software for international companies
              </span>
              <Heading as="h2" variant="headline-lg">
                FreeAgent multi-currency for £20 a month. Potential saving of
                £420 a year vs Xero Comprehensive.
              </Heading>
              <Text variant="body-md" muted>
                Most companies run from abroad earn, spend or bank in more than
                one currency. FreeAgent includes multi-currency on every plan.
                Xero Comprehensive is its lowest-priced UK plan supporting
                multi-currency, at{" "}
                <strong className="font-mono tabular-nums text-foreground">
                  £55
                </strong>{" "}
                a month at the reference standard rate. Through Seven Oak,
                FreeAgent costs{" "}
                <strong className="font-mono tabular-nums text-foreground">
                  £20
                </strong>{" "}
                a month and is linked to your accounting team from the start.
              </Text>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FREEAGENT_FEATURES.map((feat) => (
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
                    <span>Get my price with FreeAgent</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <span className="font-body text-body-sm text-muted-foreground">
                  Already on Xero? We work with it at Xero&apos;s published
                  price.
                </span>
              </div>
            </div>

            <Card variant="elevated" className="bg-card">
              <CardHeader className="pb-3">
                <span className="eyebrow">
                  Software cost with multi-currency, per year
                </span>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0">
                {SOFTWARE_COMPARISON.map((row) =>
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
                      <span className="font-mono text-title-lg font-semibold tabular-nums text-gold">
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

                <div className="mt-1 rounded-lg border border-dashed border-gold bg-secondary/50 p-3.5 text-center">
                  <p className="font-headline text-title-md text-primary">
                    Potential saving of £420 a year
                  </p>
                  <p className="font-body text-label-sm text-muted-foreground">
                    compared with Xero Comprehensive
                  </p>
                </div>

                <p className="font-body text-label-sm text-muted-foreground">
                  Published prices excluding VAT and introductory offers,
                  reference rates, subject to reconfirmation:{" "}
                  <a
                    href="https://www.xero.com/uk/plans/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    Xero UK plans
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://www.freeagent.com/features/competitors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    FreeAgent pricing
                  </a>
                  . Software prices can change.
                </p>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 10. QUICK ANSWERS & DEADLINES AT A GLANCE */}
        <Section id="quick-answers" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Quick answers"
              title="UK company accounting from abroad, explained simply."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {QUICK_ANSWERS.map((qa) => (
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
                <span className="eyebrow text-gold">Deadlines at a glance</span>
                <Heading as="h3" variant="headline-sm" className="text-foreground">
                  The four dates every UK limited company must meet
                </Heading>
                <p className="font-body text-body-sm text-foreground/80">
                  Living outside the UK does not change these deadlines. Missing
                  them leads to automatic penalties.
                </p>
                <p className="font-body text-body-sm text-foreground/85">
                  <strong>Late accounts are costly:</strong> Companies House
                  penalties for a private company run from{" "}
                  <span className="font-mono font-semibold tabular-nums text-gold">
                    £150 to £1,500
                  </span>
                  , and double if accounts are late two years in a row.{" "}
                  <a
                    href="https://www.gov.uk/annual-accounts/penalties-for-late-filing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gold underline underline-offset-4"
                  >
                    Source: GOV.UK
                    <ExternalLink strokeWidth={1.75} className="size-3" />
                  </a>
                </p>
                <div className="pt-2">
                  <Button asChild size="lg">
                    <a href="#plan-builder">
                      <span>Never miss a deadline: get my price</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </div>

              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DEADLINES_AT_GLANCE.map((item) => (
                  <li
                    key={item.num}
                    className="flex flex-col gap-2 rounded-xl border border-gold/25 bg-background/70 p-5"
                  >
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-gold font-mono text-label-md font-semibold tabular-nums text-primary-foreground">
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
              <span className="eyebrow">Free tool</span>
              <Heading as="h2" variant="headline-lg">
                Find your company’s filing deadlines.
              </Heading>
              <Text variant="body-md" muted>
                Enter your company’s financial year-end to see when your
                accounts, Corporation Tax payment and CT600 are due. Add your
                incorporation date for your first accounts and Confirmation
                Statement.
              </Text>
              <Text variant="body-sm" muted>
                Estimated filing deadlines only — not verified against official
                company or HMRC records. For companies paying Corporation Tax at
                the normal due date (not quarterly instalments).
              </Text>
            </div>

            <Card variant="elevated" className="bg-card">
              <CardContent className="p-6">
                <form
                  onSubmit={handleDeadlineSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField id="df-ye" label="Financial year-end">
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
                      label="Incorporation date (optional)"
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
                    <span>Show my deadlines</span>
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
                              row.past ? "text-muted-foreground" : "text-primary"
                            )}
                          >
                            {row.formatted}
                            {row.past ? " · passed" : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {deadlineResult.longFirstPeriod && (
                      <Alert className="border-gold/50 bg-secondary/40">
                        <Info
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        <AlertDescription className="text-body-sm text-foreground">
                          Your first period is longer than 12 months, so there
                          are two Corporation Tax periods. We confirm both sets
                          of dates at onboarding.
                        </AlertDescription>
                      </Alert>
                    )}
                    <Button asChild variant="outline" className="bg-card">
                      <a href="#plan-builder">
                        <span>Let us track every one of these for you</span>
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
              <span className="eyebrow">Built for founders abroad</span>
              <Heading as="h2" variant="headline-lg">
                Already own a UK Ltd? Start with your company’s situation.
              </Heading>
              <Text variant="body-md" muted>
                Whether you run your UK Ltd from India, France, the UAE or
                anywhere else, your UK filing obligations stay the same. Tell us
                where your company stands and we will identify the right scope.{" "}
                <Link
                  href="/blog/do-i-need-accountant-uk-company-non-resident"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Which UK filings apply when you live abroad?
                </Link>
              </Text>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {WHO_WE_HELP.map((item) => (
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
              A dormant company is not necessarily eligible for an
              active-company package. Tax residence, VAT and personal tax
              questions may require separate advice.
            </Text>
          </div>
        </Section>

        {/* 13. GOOGLE REVIEWS */}
        <Section id="reviews" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Client reviews"
              title="What clients think about Seven Oak Prestige."
              description="Google reviews from founders in the UK and abroad, in their own words."
              actions={
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Scroll reviews left"
                    onClick={() => scrollReviews("prev")}
                    className="shrink-0 bg-card"
                  >
                    <ChevronLeft strokeWidth={1.75} className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Scroll reviews right"
                    onClick={() => scrollReviews("next")}
                    className="shrink-0 bg-card"
                  >
                    <ChevronRight strokeWidth={1.75} className="size-4" />
                  </Button>
                </div>
              }
            />

            <div
              ref={reviewsScrollRef}
              aria-label="Google client reviews"
              tabIndex={0}
              className="flex snap-x snap-mandatory gap-gutter-md overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {ACCOUNTING_REVIEWS.map((review) => (
                <Card
                  key={review.name}
                  variant="elevated"
                  className="flex w-[86%] shrink-0 snap-start flex-col bg-card sm:w-[64%] md:w-[46%] lg:w-[34%]"
                >
                  <CardContent className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-gold">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            strokeWidth={1.75}
                            className="size-4 fill-gold text-gold"
                          />
                        ))}
                      </div>
                      <GoogleLogo className="size-4" />
                    </div>
                    <blockquote className="flex-1 font-body text-body-sm text-foreground">
                      “{review.quote}”
                    </blockquote>
                    <div className="flex items-center gap-3 border-t border-border pt-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-label text-label-sm font-semibold text-primary">
                        {review.initials}
                      </span>
                      <div>
                        <p className="font-body text-body-sm font-semibold text-foreground">
                          {review.name}
                        </p>
                        <p className="font-body text-label-sm text-muted-foreground">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="flex items-center gap-3">
                <GoogleLogo className="size-5" />
                <span className="font-mono text-title-md font-semibold tabular-nums text-primary">
                  5.0/5
                </span>
                <span className="font-body text-body-sm text-muted-foreground">
                  Excerpts from verified Google reviews
                </span>
              </div>
              <Button asChild variant="outline" size="sm" className="bg-card">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Read every review on Google</span>
                  <ExternalLink strokeWidth={1.75} className="size-3.5" />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 14. FAQ — MANDATORY STANDARD (AGENTS.md #8) */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Your questions about UK Ltd accounting, answered.
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {ACCOUNTING_FAQS.map((f, i) => (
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
                    "Hello Seven Oak Prestige, I have a question about UK accounting for my company."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask your question</span>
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
              eyebrow="Expert guidance"
              title="Still exploring your UK accounting obligations?"
              description="Two practical guides, plus the official UK guidance."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {EXPERT_GUIDES.map((guide) => (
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
              <p className="eyebrow">Official UK guidance</p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {OFFICIAL_GUIDANCE.map((item) => (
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
                <span className="eyebrow">Start with Seven Oak</span>
                <Heading as="h2" variant="headline-lg">
                  Get a UK Ltd accounting quote tailored to your situation.
                </Heading>
                <Text variant="body-md" muted>
                  Share a few details to start your enquiry. We will review your
                  requirements, confirm the appropriate service scope and
                  explain the AML/KYC checks required before work begins.
                </Text>
                <ul className="space-y-2.5 pt-2">
                  {[
                    "Partner credentials confirmed before engagement",
                    "AML/KYC before work starts",
                    "Support wherever you live",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 font-body text-body-sm font-medium text-primary"
                    >
                      <BadgeCheck strokeWidth={1.75} className="size-4 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-label-sm text-muted-foreground">
                  Hourly catch-up rate where applicable: £{CATCHUP_HOURLY}/hour
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <FormField id="enq-pkg" label="Package of interest">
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
                  label="UK company name (optional)"
                >
                  <Input
                    id="enq-company"
                    placeholder="Your UK limited company"
                    value={enqCompany}
                    onChange={(e) => setEnqCompany(e.target.value)}
                    className="bg-card"
                  />
                </FormField>

                <FormField
                  id="enq-country"
                  label="Where do you live?"
                  error={enqError}
                >
                  <Input
                    id="enq-country"
                    placeholder="e.g. India, France, UAE"
                    value={enqCountry}
                    onChange={(e) => {
                      setEnqCountry(e.target.value);
                      if (enqError) setEnqError("");
                    }}
                    className="bg-card"
                  />
                </FormField>

                <FormField id="enq-activity" label="What does your company do?">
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

                <FormField id="enq-note" label="Anything else? (optional)">
                  <Textarea
                    id="enq-note"
                    rows={3}
                    placeholder="For example: 20 transactions per month, VAT registered, year-end due soon"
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
                  <span>Continue Your Enquiry on WhatsApp</span>
                  <ArrowRight strokeWidth={1.75} />
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-card"
                  onClick={handleEnquiryEmail}
                >
                  <Mail strokeWidth={1.75} />
                  <span>Prefer email? Open a prepared enquiry</span>
                </Button>

                <div className="space-y-1 font-body text-label-sm text-muted-foreground">
                  <p>
                    Your details are prepared on your device. Nothing is sent
                    until you choose Send in WhatsApp or your email application.
                  </p>
                  <p>
                    Please do not include passport numbers, identity documents
                    or sensitive financial records in this enquiry. Secure
                    AML/KYC instructions follow separately.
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
            <span className="eyebrow text-gold">Ready when you are</span>
            <Heading as="h2" variant="headline-lg" className="text-foreground">
              You run the business. We’ll help keep the UK accounting organised.
            </Heading>
            <Text variant="body-md" className="text-foreground/85">
              Choose a package or tell us about your company. We will confirm
              suitability, complete AML/KYC checks and explain the next steps
              before accounting work begins.
            </Text>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button asChild size="lg">
                <a href="#plan-builder">
                  <span>Get My Price in 60 Seconds</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-foreground/35 bg-transparent text-foreground hover:border-foreground hover:bg-foreground/10 hover:text-foreground"
              >
                <a href="#start">
                  <span>Ask a Question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* Legal Disclaimer */}
        <Section surface="ivory" divider className="py-8 md:py-8">
          <Text variant="body-sm" muted className="mx-auto max-w-4xl text-center">
            <strong>Important:</strong> Package prices are based on eligible
            micro-entities and the stated service scope. VAT Returns, payroll,
            dividend paperwork and catch-up work are available as priced extras.
            Software (FreeAgent £20/month through us, or Xero at its published
            price), group accounts and complex international tax advice are not
            included unless expressly agreed. All services are subject to
            eligibility, identity and AML/KYC checks, professional acceptance
            and written engagement terms. Directors remain responsible for their
            statutory obligations.
          </Text>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
