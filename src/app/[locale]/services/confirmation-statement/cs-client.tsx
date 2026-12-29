"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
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
  Heading,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { GoogleLogo } from "@/components/home/GoogleLogo";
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
  CS_ACCOUNTING_ITEMS,
  CS_CH_FEE,
  CS_CROSS_SELL,
  CS_EXPRESS_PRICE,
  CS_FAQS,
  CS_HERO_BENEFITS,
  CS_HOW_IT_WORKS,
  CS_IDV_PRICE,
  CS_INCLUDED_ITEMS,
  CS_KEY_FACTS,
  CS_PAGE_URL,
  CS_REVIEWS,
  CS_RISK_ITEMS,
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
  "Hello Seven Oak Prestige team, I need my confirmation statement filed.\nCompany name: \nCompany number: \nMy question: "
);
const WA_OVERDUE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, my confirmation statement is overdue.\nCompany name: \nCompany number: "
);

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Confirmation statement filing",
      serviceType: "Companies House confirmation statement (CS01) filing",
      url: CS_PAGE_URL,
      description:
        "We prepare and file your Companies House confirmation statement for £100, including the £50 filing fee, no VAT. Filed within 3 working days, or next working day with Express.",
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
          name: "Standard, filed within 3 working days",
          price: String(CS_STANDARD_PRICE),
          priceCurrency: "GBP",
        },
        {
          "@type": "Offer",
          name: "Express, filed within one working day",
          price: String(CS_EXPRESS_PRICE),
          priceCurrency: "GBP",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: CS_FAQS.map((item) => ({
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
          name: "Home",
          item: "https://www.sevenoakprestige.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.sevenoakprestige.com/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Confirmation statement",
          item: CS_PAGE_URL,
        },
      ],
    },
  ];
}

function normaliseCompanyNumber(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return /^\d{1,7}$/.test(clean) ? clean.padStart(8, "0") : clean;
}

function formatDueDate(isoDate: string): string {
  try {
    return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
}

export default function ConfirmationStatementClient() {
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

  const directorPluralLower = isLlp ? "members" : "directors";
  const directorSingularLower = isLlp ? "member" : "director";
  const directorPluralCap = isLlp ? "Members" : "Directors";

  const totalNote =
    `${speed === "express" ? "Express" : "Standard"}` +
    (idvCount > 0
      ? ` + ${idvCount} identity verification${idvCount > 1 ? "s" : ""}`
      : "") +
    ` · £${CS_CH_FEE} Companies House fee included`;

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
          "Please enter an 8-character company number, for example 16903092 or SC123456.",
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
        dueFormatted: formatDueDate(json.due),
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
          "The register could not be reached just now. Order anyway and we check your due date for you.",
      });
    }
  }

  async function handleCheckout() {
    const trimmedName = coName.trim();
    if (!trimmedName) {
      setCoNameError("Please enter your company name.");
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
          `Hello Seven Oak Prestige team, I would like my confirmation statement filed (${speed}, £${totalPrice}). Company: ${trimmedName}${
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
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: "Confirmation Statement" },
          ]}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-6">
            <Badge variant="gold">
              Companies House confirmation statement (CS01)
            </Badge>

            <Heading as="h1" variant="display-md">
              Confirmation statement filing service.{" "}
              <span className="text-gold">Filed for you. Just £100.</span>
            </Heading>

            <Text
              variant="body-lg"
              className="max-w-2xl text-foreground/85"
            >
              For UK and international business owners. We check your
              company’s details, prepare your confirmation statement and file
              it at Companies House for you. The £50 filing fee is included and
              no VAT is added. Standard filing within 3 working days, or{" "}
              <strong className="font-semibold text-foreground">
                within one working day with Express
              </strong>
              .
            </Text>

            <ul className="grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-2">
              {CS_HERO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-foreground/95"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    strokeWidth={2}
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
                aria-label="Rated Excellent on Google, read our reviews"
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-card px-4 py-2 text-sm text-foreground shadow-sm transition-shadow hover:shadow-md"
              >
                <GoogleLogo className="size-4 shrink-0" />
                <span className="font-semibold text-primary">Excellent</span>
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-3.5 fill-gold text-gold"
                      strokeWidth={1.5}
                    />
                  ))}
                </span>
                <span className="border-l border-border pl-2.5 text-muted-foreground">
                  Google reviews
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
                Free deadline check
              </span>
              <CardTitle className="font-headline text-2xl text-primary">
                When is your confirmation statement due?
              </CardTitle>
              <CardDescription>
                Enter your company number to check straight from the Companies
                House register.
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
                  placeholder="e.g. 16903092"
                  aria-label="Enter your company number"
                  className="font-mono uppercase tracking-wide"
                />
                <Button
                  type="button"
                  onClick={() => void handleDeadlineCheck()}
                  disabled={dueState.kind === "loading"}
                  className="shrink-0"
                >
                  <Search className="size-4" strokeWidth={1.75} />
                  Check
                </Button>
              </div>

              <div aria-live="polite" className="min-h-[3.5rem] text-sm">
                {dueState.kind === "idle" && (
                  <p className="text-muted-foreground">
                    Your due date comes straight from the Companies House
                    register.
                  </p>
                )}

                {dueState.kind === "loading" && (
                  <p className="text-muted-foreground">
                    Checking the Companies House register…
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
                      No company found with that number. Please check it and try
                      again.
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
                          ? "This company is dissolved"
                          : `Status: ${dueState.companyStatus.replace(/-/g, " ")}`}
                      </p>
                      <p>
                        A confirmation statement cannot be filed in the usual
                        way.{" "}
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Seven Oak Prestige team, my company ${dueState.name} (${dueState.number}) shows as ${dueState.companyStatus.replace(/-/g, " ")} at Companies House. What can be done?`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-primary underline underline-offset-4"
                        >
                          Message us and we will advise you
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
                      Companies House does not show a confirmation statement due
                      for this company. Ask us if you are unsure.
                    </p>
                  </div>
                )}

                {dueState.kind === "active-due" && (
                  <div className="rounded-lg border border-gold/60 bg-secondary/60 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {dueState.name}
                    </p>
                    <p className="mt-1 font-mono text-title-lg font-semibold text-primary tabular-nums">
                      Due by {dueState.dueFormatted}
                    </p>
                    {dueState.strikeOff ? (
                      <p className="mt-1 font-medium text-destructive">
                        Companies House has proposed striking this company off.
                        File now with Express.
                      </p>
                    ) : dueState.overdue ? (
                      <p className="mt-1 font-medium text-destructive">
                        Overdue. File now to protect your company.
                      </p>
                    ) : dueState.days <= 7 ? (
                      <p className="mt-1 font-medium text-destructive">
                        Due in {dueState.days} day
                        {dueState.days === 1 ? "" : "s"}. Express recommended.
                      </p>
                    ) : (
                      <p className="mt-1 text-muted-foreground">
                        Due in {dueState.days} days.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {showDueCta && (
                <Button asChild size="lg" className="w-full">
                  <a href="#order">
                    {ctaIsExpress
                      ? `File it with Express · £${CS_EXPRESS_PRICE}`
                      : `File my statement · £${CS_STANDARD_PRICE}`}
                    <ArrowRight className="size-4" strokeWidth={1.75} />
                  </a>
                </Button>
              )}

              <div className="space-y-1.5 pt-1 text-center text-xs text-muted-foreground">
                <p>
                  You will need your{" "}
                  <a
                    href="#need"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    authentication code and {directorPluralLower}’ personal
                    codes
                  </a>
                  .
                </p>
                <p>
                  Overdue or due this week?{" "}
                  <button
                    type="button"
                    onClick={() => pickSpeedAndScroll("express")}
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Express, filed within one working day
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 2. Key Facts Strip */}
      <Section surface="ivory" className="py-6 md:py-8" aria-label="Key facts">
        <div className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {CS_KEY_FACTS.map((fact) => (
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
                  className="size-4 fill-gold text-gold"
                  strokeWidth={1.5}
                />
              ))}
            </span>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              Excellent on Google
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </Section>

      {/* 3. Prices & Order Form */}
      <Section surface="white" id="order">
        <SectionHeader
          eyebrow="Prices"
          title="Choose how fast you need it filed."
          description="Both prices include the £50 Companies House fee. No VAT added, no hidden extras."
          className="mb-8"
        />

        {orderSuccess && (
          <Alert variant="forest" className="mb-6">
            <CheckCircle2 className="size-4 text-primary" />
            <AlertTitle>Thank you for your order.</AlertTitle>
            <AlertDescription>
              Stripe emails your payment receipt. Your questionnaire is on its
              way to your inbox.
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
              <div className="font-mono text-3xl font-semibold text-primary tabular-nums">
                £{CS_STANDARD_PRICE}
              </div>
              <p className="text-sm text-muted-foreground">
                Filed within 3 working days of receiving your information.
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
              className="absolute -top-2.5 right-5 border border-gold/40"
            >
              Due soon or overdue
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
              <div className="font-mono text-3xl font-semibold text-primary tabular-nums">
                £{CS_EXPRESS_PRICE}
              </div>
              <p className="text-sm text-muted-foreground">
                Filed within one working day of receiving your information.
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
              Two things we need to file your statement
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-3.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-gold">
                1
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold text-primary">
                  Your company authentication code
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  The 6-character code Companies House sent to your registered
                  office when the company was formed. Lost it? We request a new
                  one for you; it arrives by post in about 5 working days.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-gold">
                2
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold text-primary">
                  A personal code for each {directorSingularLower}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  The 11-character code each {directorSingularLower} receives
                  after verifying their identity with Companies House. No code
                  yet? Add verification below, £{CS_IDV_PRICE} per person, no
                  GOV.UK app needed.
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
              label="Company name"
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
                placeholder="Your company name"
              />
            </FormField>

            <FormField
              id="coNum"
              label="Company number"
              hint="Optional. Speeds things up."
            >
              <Input
                id="coNum"
                value={coNum}
                onChange={(e) => setCoNum(e.target.value)}
                maxLength={10}
                autoComplete="off"
                placeholder="e.g. 16903092"
                className="font-mono uppercase"
              />
            </FormField>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">
                {directorPluralCap} without a personal code
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Fewer people"
                  onClick={() => setIdvCount((c) => Math.max(0, c - 1))}
                  disabled={idvCount === 0}
                  className="size-10 rounded-full"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </Button>
                <output
                  id="idvQ"
                  className="min-w-[96px] text-center font-mono text-sm font-semibold text-primary tabular-nums"
                >
                  {idvCount === 0
                    ? "None"
                    : idvCount === 1
                    ? "1 person"
                    : `${idvCount} people`}
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="More people"
                  onClick={() => setIdvCount((c) => Math.min(6, c + 1))}
                  disabled={idvCount === 6}
                  className="size-10 rounded-full"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                £{CS_IDV_PRICE} each, no GOV.UK app. Not sure? Leave at None; we
                check for you.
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
              Your total
            </span>
            <div className="font-mono text-display-md-mobile font-semibold text-foreground tabular-nums">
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
              ? "Opening secure checkout…"
              : `Pay securely · £${totalPrice}`}
            {!payLoading && <ArrowRight className="size-4" strokeWidth={1.75} />}
          </Button>
        </div>

        {payFallbackUrl && (
          <Alert variant="destructive" className="mt-4">
            <AlertDescription>
              Secure checkout could not open.{" "}
              <a
                href={payFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                Order on WhatsApp instead
              </a>
              .
            </AlertDescription>
          </Alert>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 font-medium text-foreground">
            <Lock className="size-3.5 text-primary" strokeWidth={1.75} />
            Secure checkout by Stripe
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 font-medium text-foreground">
            <CreditCard className="size-3.5 text-primary" strokeWidth={1.75} />
            Visa · Mastercard · Amex · Apple Pay · Google Pay
          </span>
        </div>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          After payment we email a short questionnaire. Nothing is filed until
          you approve it.{" "}
          <a
            href={WA_ASK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Questions? Ask us
          </a>
        </p>
      </Section>

      {/* 4. What it is */}
      <Section surface="ivory" id="what">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="space-y-5">
            <SectionHeader
              eyebrow="What it is"
              title="What is a confirmation statement?"
              className="mb-0"
            />
            <Text className="text-muted-foreground">
              A confirmation statement is the yearly filing in which you confirm
              that the details Companies House holds about your company are
              correct. Every UK limited company and LLP must file one at least
              once every 12 months,{" "}
              <strong className="font-semibold text-foreground">
                even if nothing has changed
              </strong>{" "}
              and even if the company is dormant.
            </Text>
            <Text className="text-muted-foreground">
              It replaced the annual return in 2016. It covers your registered
              office, directors, people with significant control, shareholders,
              share capital and business activity, and it now also confirms your
              registered email address and that the company’s activities are
              lawful.
            </Text>
            <Text className="text-foreground">
              <strong className="font-semibold">Deadline:</strong> 14 days after
              the end of your 12-month review period.
            </Text>

            <Alert variant="destructive" id="risk" className="mt-4">
              <AlertTriangle className="size-4" />
              <AlertTitle className="font-headline text-lg">
                What happens if it is not filed?
              </AlertTitle>
              <AlertDescription className="space-y-3 pt-1">
                <p>Missing the deadline is more serious than many owners realise:</p>
                <ul className="list-disc space-y-1.5 pl-5 text-sm">
                  {CS_RISK_ITEMS.map((item) => (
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
                    Overdue? Choose Express, filed within one working day
                    <ArrowRight className="size-3.5" strokeWidth={1.75} />
                  </button>
                </p>
              </AlertDescription>
            </Alert>
          </div>

          <Card className="border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                What our £{CS_STANDARD_PRICE} includes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {CS_INCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      strokeWidth={2}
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
          eyebrow="How it works"
          title="From order to filed in five steps. About five minutes of your time."
          className="mb-8"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CS_HOW_IT_WORKS.map((item) => (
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

      {/* 6. Complete annual compliance */}
      <Section surface="ivory" className="pb-6 md:pb-8">
        <div
          data-surface="forest"
          className="grid items-center gap-8 rounded-2xl bg-background p-8 text-foreground lg:grid-cols-2 lg:p-10"
        >
          <div className="space-y-4">
            <Badge variant="gold">Complete annual compliance</Badge>
            <Heading as="h2" variant="headline-lg">
              Need your accounts done too?
            </Heading>
            <Text className="text-foreground/85">
              Our Essential accounting plan covers your annual accounts,
              Corporation Tax return and one confirmation statement each year,
              Companies House fee included. One team, every deadline handled.
            </Text>
            <div className="pt-1">
              <Button asChild size="lg">
                <Link href="/services/uk-accounting-non-residents">
                  See accounting plans
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-gold/35 bg-foreground/5 p-6">
            <ul className="divide-y divide-foreground/15 text-sm">
              {CS_ACCOUNTING_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0"
                >
                  <span className="text-foreground/90">{item}</span>
                  <Check className="size-4 shrink-0 text-primary" strokeWidth={2} />
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 pt-3 font-semibold">
                <span className="text-gold">Essential plan</span>
                <span className="font-mono text-base text-gold tabular-nums">
                  from £699 a year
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
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-gold">
              <ShieldCheck className="size-7" strokeWidth={1.75} />
            </div>
            <div className="flex-1 space-y-1.5">
              <h3 className="font-headline text-xl font-semibold text-primary">
                Directors without a personal code? We sort that too.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Companies House now expects every director and person with
                significant control to have verified their identity. If anyone
                is missing a personal code, they can verify through us: a secure
                link, a passport with or without a chip, and a selfie. Codes
                often arrive within minutes, typically within one working day.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/services/companies-house-identity-verification">
                How it works
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </Section>

      {/* 8. Reviews */}
      <Section surface="ivory" id="reviews">
        <SectionHeader
          eyebrow="Client reviews · Verified on Google"
          title="What clients think about Seven Oak Prestige."
          className="mb-8"
        />

        <div className="mb-6 flex items-center gap-3.5">
          <div className="flex size-11 items-center justify-center rounded-full border border-border bg-card shadow-sm">
            <GoogleLogo className="size-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-primary">Excellent</span>
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-gold text-gold"
                    strokeWidth={1.5}
                  />
                ))}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Verified client reviews on Google
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {CS_REVIEWS.map((review) => (
            <Card key={review.name} className="flex flex-col border-border bg-card">
              <CardContent className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-3.5 fill-gold text-gold"
                        strokeWidth={1.5}
                      />
                    ))}
                  </span>
                  <GoogleLogo className="size-4 shrink-0" />
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                  “{review.quote}”
                </blockquote>
                <div className="border-t border-border pt-3">
                  <p className="font-semibold text-primary">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-sm">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Read every review on our Google Business Profile
            <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </a>
        </p>
      </Section>

      {/* 9. FAQ */}
      <Section id="faq" surface="white" divider>
        <div className="flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">FAQ</span>
              <Heading as="h2" variant="headline-lg">
                Confirmation statement: your questions answered.
              </Heading>
              <p className="pt-2 text-sm text-muted-foreground">
                Lost your authentication code? Read our guide:{" "}
                <Link
                  href="/blog/companies-house-authentication-code-lost-request"
                  className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  how to request a new Companies House authentication code
                </Link>
                .
              </p>
            </div>
            <Accordion type="single" collapsible defaultValue="faq-0">
              {CS_FAQS.map((item, idx) => (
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
                <span>Ask your question</span>
                <ArrowRight strokeWidth={1.75} />
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* 10. Cross-sell */}
      <Section surface="ivory">
        <SectionHeader
          eyebrow="Stay compliant all year"
          title="Other filings your company needs."
          className="mb-8"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CS_CROSS_SELL.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group block rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <h3 className="font-serif text-lg font-semibold text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-sm font-semibold text-primary">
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
          <BrandIcon icon={ShieldCheck} framed size="lg" />
          <Heading as="h2" variant="headline-lg">
            Get your confirmation statement filed, correctly and on time.
          </Heading>
          <Text className="text-foreground/85">
            £100 including the £50 Companies House fee, no VAT. Express filing
            within one working day for £140.
          </Text>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#order">
                File my statement
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={WA_OVERDUE} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" strokeWidth={1.75} />
                Overdue? Message us
              </a>
            </Button>
          </div>
          <p className="text-xs text-foreground/70">
            Seven Oak Prestige Ltd is a UK company registered in England and
            Wales, No. 16903092. We are not Companies House or a government body.
          </p>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
