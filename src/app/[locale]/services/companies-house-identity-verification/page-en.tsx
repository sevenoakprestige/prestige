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
import { BrandIcon, Heading, Section, SectionHeader, Text } from "@/components/ds";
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
  IDV_COMPARISON_ROWS,
  IDV_COUNTRIES,
  IDV_FAQS,
  IDV_GREY_REGEX,
  IDV_PAGE_URL,
  IDV_PRICE,
  IDV_PRICE_NUM,
  IDV_REVIEWS,
} from "./idv-data";

export const PRICE = IDV_PRICE;
export const CHECKOUT = IDV_CHECKOUT_URL;

const ROLES = ["Director", "PSC / owner", "LLP member", "Not sure"] as const;

const HERO_BENEFITS = [
  "No GOV.UK app or One Login account",
  "Documents checked before you start",
  "Built for directors living abroad",
  "Often within minutes, typically one working day",
  "Adviser support by WhatsApp and email",
  "Passport without a chip? No problem",
] as const;

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: FileCheck2,
    title: "Order and pre-check",
    body: "Order in two minutes. We confirm each person’s details and documents before verification starts, so avoidable mistakes are caught early.",
  },
  {
    step: "02",
    icon: Smartphone,
    title: "Verify on your phone",
    body: "Each person receives a secure verification email from our ACSP verification partner. Check your spam folder. You scan your passport and take a selfie, from anywhere in the world.",
  },
  {
    step: "03",
    icon: KeyRound,
    title: "Receive your code",
    body: "Companies House emails your 11-character personal code. We show you how to link it to each role you hold, and stay on hand until it is done.",
  },
] as const;

const WA_GENERAL = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I need my Companies House personal code.\nRole (director / PSC / LLP member): \nCountry I live in: \nMy question: "
);
const WA_STUCK = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, my GOV.UK identity verification did not work. Can you help me get my Companies House personal code?\nCountry I live in: \nWhat went wrong: "
);
const WA_DUE_DATE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, can you check my identity verification due date?\nCompany number: \nMy role: "
);
const WA_EXISTING_CODE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I already have my Companies House personal code. Can you help me link it to my role?"
);
const WA_NO_PASSPORT = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I do not have a passport. Can you still help with my Companies House personal code?"
);
const WA_PAID = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I have just paid for identity verification."
);

type ExistingCodeAnswer = "" | "no" | "yes" | "unsure";
type YesNoAnswer = "" | "yes" | "no";

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Companies House identity verification and personal code assistance",
      serviceType: "Companies House identity verification",
      url: IDV_PAGE_URL,
      description:
        "Get your Companies House personal code without the GOV.UK app, even if your passport has no chip. Document pre-check, secure verification link and adviser support until your code arrives. Non-residents welcome.",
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
      offers: {
        "@type": "Offer",
        name: "Identity verification assistance, per person",
        price: "74",
        priceCurrency: "GBP",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to get your Companies House personal code",
      step: HOW_IT_WORKS.map((s) => ({
        "@type": "HowToStep",
        name: s.title,
        text: s.body,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: IDV_FAQS.map((faq) => ({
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
          name: "Companies House identity verification",
          item: IDV_PAGE_URL,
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
      setStatusMsg("Please answer the quick questions above first.");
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
      setStatusMsg("Please enter your email so we can send your next steps.");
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
        `Hello Seven Oak Prestige team, I would like Companies House identity verification for ${people} person(s). Country: ${selectedCountry || "-"}.`
      );
      setStatusMsg(
        <span>
          Secure checkout could not open.{" "}
          <a
            href={waFallback}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label font-medium text-primary underline underline-offset-4"
          >
            Order on WhatsApp instead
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
              Payment received, thank you.
            </CardTitle>
          </div>
          <CardDescription>
            We will email you shortly to collect each person’s name and email.
            Each person then receives a secure verification email from our ACSP
            verification partner, so please ask them to check their inbox and
            spam folder.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild size="lg" className="w-full">
            <a href={WA_PAID} target="_blank" rel="noopener noreferrer">
              <MessageCircle strokeWidth={1.75} />
              <span>Questions? WhatsApp us</span>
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
  let alertBody: React.ReactNode = "Answer the questions to see if you are ready.";

  if (existing === "yes") {
    alertVariant = "default";
    alertTitle = "You normally do not need to verify again.";
    alertBody = (
      <>
        Your code works for every company and role. Need help linking it to a
        role?{" "}
        <a
          href={WA_EXISTING_CODE}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label font-medium text-primary underline underline-offset-4"
        >
          Ask us
        </a>
        .
      </>
    );
  } else if (fatfStatus === "black") {
    alertVariant = "destructive";
    alertIcon = <AlertCircle strokeWidth={1.75} className="size-4" />;
    alertTitle = "Please contact us before ordering.";
    alertBody = (
      <>
        Applicants living in this country need an individual review.{" "}
        <a
          href={buildWhatsAppUrl(
            `Hello Seven Oak Prestige team, I need Companies House identity verification. Country I live in: ${selectedCountry}`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label font-medium underline underline-offset-4"
        >
          Message us on WhatsApp
        </a>
        .
      </>
    );
  } else if (passport === "no") {
    alertVariant = "destructive";
    alertIcon = <AlertCircle strokeWidth={1.75} className="size-4" />;
    alertTitle = "A valid passport is needed for our service.";
    alertBody = (
      <>
        National ID cards are not accepted. Applying for a passport, or have
        another document?{" "}
        <a
          href={WA_NO_PASSPORT}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label font-medium underline underline-offset-4"
        >
          Ask us what is possible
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
    alertTitle = poa === "no" ? "Almost ready." : "You are ready.";
    alertBody = (
      <>
        {poa === "no"
          ? "You can order now and send your proof of address (utility bill or bank statement dated within 3 months) when we ask for it."
          : "Order now and your verification starts as soon as we have checked your details. No chip in your passport? That is fine."}
        {existing === "unsure" &&
          " Not sure if you already have a code? We check before starting, so you never pay twice."}
        {fatfStatus === "grey" &&
          " Applicants in your country may need additional checks; we will tell you exactly what we need."}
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
          Get your personal code
        </CardTitle>
        <CardDescription>
          Check you are ready in 30 seconds, then order.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-gutter-md">
        {/* Existing code */}
        <div className="space-y-2">
          <p className="font-label text-label-sm font-medium text-primary">
            Already have a Companies House personal code?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: "no", label: "No" },
                { value: "yes", label: "Yes" },
                { value: "unsure", label: "Not sure" },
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
            Your role (tap all that apply)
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
            Do you have a valid passport? (with or without a chip)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: "yes", label: "Yes" },
                { value: "no", label: "No, only an ID card" },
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
            Proof of address dated within 3 months?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { value: "yes", label: "Yes" },
                { value: "no", label: "Not yet" },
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
        <FormField id="idv-country" label="Country where you live">
          <Select value={countryCode} onValueChange={setCountryCode}>
            <SelectTrigger id="idv-country">
              <SelectValue placeholder="Select country" />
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
          Each person receives an individual secure verification link. Do not
          enter passport numbers or personal codes here.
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
            People to verify
          </span>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="One fewer person"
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
              aria-label="One more person"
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
            £74 per person · no VAT added
          </span>
          <strong className="font-mono text-headline-sm font-bold tabular-nums text-primary">
            £{total}
          </strong>
        </div>

        {/* Email */}
        <FormField id="idv-email" label="Email for receipt and next steps" required>
          <Input
            ref={emailInputRef}
            id="idv-email"
            type="email"
            maxLength={160}
            autoComplete="email"
            placeholder="you@example.com"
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
              ? "Opening secure checkout…"
              : `Get my personal code · £${total}`}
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

        <p className="text-center font-body text-label-sm text-muted-foreground">
          Secure checkout by Stripe · Visa, Mastercard, Amex, Apple Pay, Google
          Pay
        </p>

        <Button asChild variant="outline" size="sm" className="w-full">
          <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
            <MessageCircle strokeWidth={1.75} />
            <span>Prefer to ask first? WhatsApp us</span>
            <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}

export default function CompaniesHouseVerificationPageEn() {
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
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-4">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  For directors, PSCs and LLP members · in the UK or abroad
                </span>
                <Heading as="h1" variant="display-md">
                  Companies House Identity Verification.{" "}
                  <span className="text-gold">
                    Get your personal code without the app.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Verify through an{" "}
                  <strong className="font-label text-foreground">
                    Authorised Corporate Service Provider (ACSP)
                  </strong>{" "}
                  instead of the GOV.UK app. We check your documents first, send
                  your secure verification link and stay with you until
                  Companies House emails your{" "}
                  <strong className="font-label text-foreground">
                    personal code
                  </strong>
                  .{" "}
                  <strong className="font-mono font-bold tabular-nums text-foreground">
                    £74 per person
                  </strong>
                  , no VAT added.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                      <Check strokeWidth={2.25} className="size-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rated Excellent on Google, read our reviews"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-foreground transition-colors duration-state-change hover:border-gold/60"
                >
                  <GoogleLogo className="size-5" />
                  <span className="font-label text-label-md font-semibold">
                    Excellent
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-0.5 text-gold"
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
                    Google reviews
                  </span>
                  <ArrowUpRight
                    strokeWidth={1.75}
                    className="size-4 text-gold"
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
                per person, no VAT added
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-lg text-primary sm:text-[24px]">
                No chip needed
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                in your passport, no app
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-lg text-primary sm:text-[24px]">
                Every country
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                founders welcome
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
                <span className="inline-flex items-center gap-0.5 text-gold">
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
                <span>Excellent on Google</span>
                <ArrowUpRight strokeWidth={1.75} className="size-4 text-gold" />
              </span>
            </a>
          </div>
        </Section>

        {/* How It Works */}
        <Section id="how" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="Three steps to your personal code."
            />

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
                      <Badge variant="mono">{item.step}</Badge>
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
              Your documents go only through the secure verification link, never
              by WhatsApp or email.
            </Text>
          </div>
        </Section>

        {/* Compare Your Options */}
        <Section id="compare" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Compare your options"
              title="Free, cheap or guided: choose what fits you."
              description="The GOV.UK route is free and works for many UK residents. People choose us when they live abroad, cannot use the app or have already been stuck."
            />

            <Card variant="elevated" className="overflow-hidden border border-border">
              <Table>
                <TableHeader>
                  <TableRow data-surface="forest" className="bg-background hover:bg-background">
                    <TableHead className="text-foreground">
                      What matters
                    </TableHead>
                    <TableHead className="text-foreground">
                      GOV.UK (free)
                    </TableHead>
                    <TableHead className="text-foreground">
                      Typical online provider
                    </TableHead>
                    <TableHead className="text-gold">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {IDV_COMPARISON_ROWS.map((row) => (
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
                  <span>Get my personal code · £74</span>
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
              <span className="eyebrow">Stuck on GOV.UK?</span>
              <Heading as="h2" variant="headline-md">
                Tried the app and it did not work? We take it from here.
              </Heading>
              <Text variant="body-md" muted prose>
                The most common problems we solve: the app will not accept your
                documents, your passport has no chip, your face scan keeps
                failing, your details do not match the Companies House register,
                or you have no UK documents at all.
              </Text>
              <div>
                <Button asChild size="lg">
                  <a href="#order">
                    <span>Get my personal code</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm lg:col-span-5">
              <div className="rounded-lg border border-white/15 bg-white/5 p-gutter-md">
                <p className="font-label text-label-md font-semibold text-gold">
                  No chip needed.
                </p>
                <p className="mt-1 font-body text-body-sm text-ivory/85">
                  A valid passport without a chip is fine, and there is no app.
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/5 p-gutter-md">
                <p className="font-label text-label-md font-semibold text-gold">
                  Mismatch fixed first.
                </p>
                <p className="mt-1 font-body text-body-sm text-ivory/85">
                  We compare your details with the register before you start.
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/5 p-gutter-md">
                <p className="font-label text-label-md font-semibold text-gold">
                  A real person.
                </p>
                <p className="mt-1 font-body text-body-sm text-ivory/85">
                  Message us on{" "}
                  <a
                    href={WA_STUCK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-gold underline underline-offset-4"
                  >
                    WhatsApp
                  </a>{" "}
                  and tell us what went wrong.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Who Must Verify & What You Need */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Who and what"
              title="Who must verify, and what you need."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Building2} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Directors and LLP members
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Every director and LLP member must verify. Your due date for
                    each role is on the Companies House register.{" "}
                    <a
                      href={WA_DUE_DATE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label font-medium text-primary underline underline-offset-4"
                    >
                      We can check it for you
                    </a>
                    .
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Users} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    PSCs (owners)
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Each person with significant control has a 14-day period to
                    provide their personal code. Verify early so you are ready.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={KeyRound} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    One code for everything
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    Your personal code is yours, not your company’s. Use the
                    same code for every company and role.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Globe2} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Valid passport
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    With or without a chip. We accept passports only, not
                    national ID cards.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={ShieldCheck} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Proof of address
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    A utility bill or bank statement in your name, dated within
                    the last three months.
                  </p>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                  <BrandIcon icon={Mail} framed size="sm" />
                  <h3 className="font-title text-title-md text-primary">
                    Email and phone
                  </h3>
                  <p className="font-body text-body-sm text-muted-foreground">
                    For each person, so they receive their own secure
                    verification email.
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
              eyebrow="Next steps"
              title="Forming a company, or verifying a whole team?"
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              <Card variant="elevated">
                <CardContent className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
                  <div className="space-y-2">
                    <BrandIcon icon={Building2} framed size="sm" />
                    <h3 className="font-title text-title-md text-primary">
                      Starting a UK company?
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Our Elite formation package includes identity verification
                      help for one director, a London address and banking
                      preparation.
                    </p>
                  </div>
                  <div>
                    <Button asChild variant="outline" size="sm">
                      <Link href="/">
                        <span>See Elite formation · £399</span>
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
                      Several directors or owners?
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      Add everyone in one order with the people counter, at{" "}
                      <strong className="font-mono font-bold tabular-nums text-foreground">
                        £74
                      </strong>{" "}
                      each. Complex group structures? We look at it with you
                      first.
                    </p>
                  </div>
                  <div>
                    <Button asChild variant="outline" size="sm">
                      <a href="#order">
                        <span>Order for my team</span>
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
        <Section id="reviews" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader
                eyebrow="Client reviews"
                title="What clients think about Seven Oak Prestige."
              />
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 transition-colors duration-state-change hover:border-primary/40"
              >
                <GoogleLogo className="size-5" />
                <span className="font-label text-label-md font-semibold text-primary">
                  Excellent
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-0.5 text-gold"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      strokeWidth={1.75}
                      className="size-3.5 fill-gold text-gold"
                    />
                  ))}
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {IDV_REVIEWS.map((review) => (
                <Card key={review.name} variant="elevated">
                  <CardContent className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center gap-0.5 text-gold"
                        >
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              strokeWidth={1.75}
                              className="size-4 fill-gold text-gold"
                            />
                          ))}
                        </span>
                        <GoogleLogo className="size-4" />
                      </div>
                      <p className="font-body text-body-sm leading-relaxed text-foreground">
                        “{review.quote}”
                      </p>
                    </div>
                    <div className="flex items-center gap-3 border-t border-border pt-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-sm font-semibold text-primary-foreground">
                        {review.initials}
                      </span>
                      <div>
                        <p className="font-label text-label-md font-semibold text-primary">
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

            <div>
              <Button asChild variant="outline" size="sm" className="bg-card">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GoogleLogo className="size-4" />
                  <span>Read every review on our Google Business Profile</span>
                  <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">Questions</span>
                <Heading as="h2" variant="headline-lg">
                  Identity verification: your questions answered.
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="idv-faq-0">
                {IDV_FAQS.map((faq, i) => (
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
              Get your personal code without the GOV.UK app.
            </Heading>
            <Text variant="body-md" muted>
              Document pre-check, secure verification link and an adviser until
              your code arrives.{" "}
              <strong className="font-mono font-bold tabular-nums text-foreground">
                £74 per person
              </strong>
              , no VAT added.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm">
              <Button size="lg" asChild>
                <a href="#order">
                  <span>Get my personal code</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button variant="gold-outline" size="lg" asChild>
                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask us</span>
                </a>
              </Button>
            </div>
            <p className="max-w-2xl font-body text-label-sm text-ivory/75">
              Seven Oak Prestige is not Companies House or a government body.
              Verification is carried out through an Authorised Corporate
              Service Provider registered with Companies House.
            </p>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
