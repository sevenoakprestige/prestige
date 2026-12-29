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
  AFTER_ORDER_STEPS,
  CLOSING_CHECKLIST,
  COMPARISON_ROWS,
  DISSOLUTION_FAQS,
  DISSOLUTION_PAGE_URL,
  DISSOLUTION_PRICE_NUM,
  DISSOLUTION_REVIEWS,
  ELIGIBILITY_QUESTIONS,
  GOOGLE_REVIEWS_URL,
  TIMELINE_STEPS,
} from "./dissolution-data";

const HERO_BENEFITS = [
  "Eligibility review before anything is filed",
  "Board resolution and DS01 prepared",
  "7-day notices to interested parties prepared",
  "HMRC closure checklist included",
  "Gazette tracking until dissolution",
  "Limited companies and LLPs",
] as const;

const WA_CLOSE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like to close my UK company.\nCompany name: \nCompany number: \nMy question: "
);
const WA_ACCOUNTS = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I need final accounts before closing my company.\nCompany number: \nHas it traded this year? "
);
const WA_INELIGIBLE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, my company may not qualify for strike-off. Can you review my situation?\nCompany number: \nWhat applies: "
);

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Company Dissolution Service",
      serviceType: "Voluntary strike-off of a UK company or LLP",
      url: DISSOLUTION_PAGE_URL,
      description:
        "Close your UK limited company properly. Voluntary strike-off for £199 all-in, including the £13 Companies House fee. Eligibility review, DS01 and notices handled.",
      areaServed: "Worldwide",
      provider: {
        "@type": "Organization",
        name: "Seven Oak Prestige",
        url: "https://www.sevenoakprestige.com/",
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
        name: "Company dissolution, all-in",
        price: "199",
        priceCurrency: "GBP",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to dissolve a limited company in the UK",
      step: [
        {
          "@type": "HowToStep",
          name: "Close the business down",
          text: "Stop trading, deal with employees, settle debts, close the bank account and deal with assets.",
        },
        {
          "@type": "HowToStep",
          name: "Apply to strike off",
          text: "File form DS01 with Companies House, signed by a majority of the directors, and pay the £13 fee.",
        },
        {
          "@type": "HowToStep",
          name: "Notify interested parties",
          text: "Within 7 days, send a copy of the application to shareholders, creditors, employees and others with an interest.",
        },
        {
          "@type": "HowToStep",
          name: "Gazette notice and dissolution",
          text: "Companies House publishes a notice in The Gazette; if there are no objections, the company is dissolved about 2 months later.",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: DISSOLUTION_FAQS.map((faq) => ({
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
          name: "Additional services",
          item: "https://www.sevenoakprestige.com/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Company dissolution",
          item: DISSOLUTION_PAGE_URL,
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

export default function CompanyDissolutionClient() {
  const schemas = React.useMemo(() => buildSchemas(), []);

  // Eligibility checker state
  const [answers, setAnswers] = React.useState<Record<string, "0" | "1">>({});
  const yesKeys = Object.keys(answers).filter((k) => answers[k] === "1");
  const answeredCount = Object.keys(answers).length;
  const eligibilityStatus: "" | "review" | "clear" =
    yesKeys.length > 0
      ? "review"
      : answeredCount === ELIGIBILITY_QUESTIONS.length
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
  const officerSingular = isLLP ? "designated member" : "director";
  const officerPlural = isLLP ? "designated members" : "directors";

  const handleLookup = async () => {
    const norm = normalizeCompanyNumber(companyNumber);
    setBlockedReason("");
    if (!/^[A-Z0-9]{8}$/.test(norm)) {
      setLookupStatus({
        tone: "gold",
        text: "Please enter an 8-character company number, for example 12345678.",
      });
      return;
    }
    setCompanyNumber(norm);
    setLookingUp(true);
    setLookupStatus({
      tone: "default",
      text: "Checking the Companies House register…",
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
          text: "No company found with that number. Please check it.",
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
          `my company ${foundName} shows as ${cs.replace(/-/g, " ")} at Companies House.`
        );
        setLookupStatus({
          tone: "destructive",
          text:
            cs === "dissolved"
              ? `${foundName}: this company is already dissolved.`
              : `${foundName}: status ${cs.replace(/-/g, " ")}. Strike-off is not available in this state; message us for advice.`,
        });
        return;
      }

      setLookupStatus({
        tone: "default",
        text:
          det.indexOf("strike-off") > -1
            ? `${foundName} · Companies House has already proposed striking it off. Closing it properly protects your record.`
            : `${foundName} · active and found on the register.`,
      });
    } catch {
      setLookupStatus({
        tone: "gold",
        text: "The register could not be reached just now. You can still order; we check it for you.",
      });
    } finally {
      setLookingUp(false);
    }
  };

  const handleCheckout = async () => {
    const trimmedNum = companyNumber.trim();
    if (!trimmedNum) {
      setSubmitMsg("Please enter your company number.");
      numInputRef.current?.focus();
      return;
    }
    if (blockedReason) {
      const wa = buildWhatsAppUrl(
        `Hello Seven Oak Prestige team, ${blockedReason} Company number: ${trimmedNum}.`
      );
      setSubmitMsg(
        <span>
          This company cannot be closed by strike-off in its current state.{" "}
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label font-medium text-primary underline underline-offset-4"
          >
            Message us and we will advise you
          </a>
          .
        </span>
      );
      return;
    }
    if (eligibilityStatus === "review") {
      const wa = buildWhatsAppUrl(
        `Hello Seven Oak Prestige team, my company may not qualify for strike-off. Can you review my situation? Company number: ${trimmedNum}.`
      );
      setSubmitMsg(
        <span>
          Your eligibility answers show strike-off may not be possible yet.{" "}
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label font-medium text-primary underline underline-offset-4"
          >
            Ask us to review your case first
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
        `Hello Seven Oak Prestige team, I would like to close my company (£199). Company number: ${trimmedNum}. Company name: ${companyName.trim() || "-"}.`
      );
      setSubmitMsg(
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

  const planFeatures = [
    "£13 Companies House fee included",
    "Eligibility review before anything is filed",
    "Board resolution to close the company",
    isLLP
      ? "LL DS01 prepared for designated members’ e-signature"
      : "DS01 prepared for directors’ e-signature",
    "Online filing with Companies House",
    "7-day notices to interested parties prepared",
    "HMRC closure checklist (Corporation Tax, PAYE, VAT)",
    "Gazette tracking and objection alerts",
    "Confirmation when your company is dissolved",
    "Limited companies and LLPs · no VAT",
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
              { label: "Home", href: "/" },
              { label: "Services", href: "/#services" },
              { label: "Company Dissolution" },
            ]}
          />
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Company dissolution · Voluntary strike-off
                </span>
                <Heading as="h1" variant="display-md">
                  Dissolve your UK company properly.{" "}
                  <span className="text-gold">£199 all-in, done for you.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Closing a company is more than filing a form. We check it{" "}
                  <strong className="font-label text-foreground">
                    qualifies for strike-off
                  </strong>
                  , prepare the board resolution and{" "}
                  <strong className="font-label text-foreground">DS01</strong>,
                  file it with Companies House, prepare the{" "}
                  <strong className="font-label text-foreground">
                    notices you must send within 7 days
                  </strong>{" "}
                  and track The Gazette until your company is dissolved. The £13
                  Companies House fee is included and no VAT is added.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href="#plans">
                    <span>Close my company</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="gold-outline" size="lg">
                  <a href={WA_CLOSE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask us</span>
                  </a>
                </Button>
              </div>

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

            {/* Interactive Eligibility Checker */}
            <div className="lg:col-span-5">
              <Card
                id="check"
                data-surface="white"
                className="border border-border bg-card text-foreground shadow-xl"
              >
                <CardHeader className="gap-1 pb-gutter-sm">
                  <CardTitle className="font-headline text-headline-sm text-primary">
                    Can your company be struck off?
                  </CardTitle>
                  <CardDescription>
                    Answer six questions. It takes 20 seconds.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-0">
                  {ELIGIBILITY_QUESTIONS.map((q) => {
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
                            No
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant={val === "1" ? "destructive" : "outline"}
                            aria-pressed={val === "1"}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: "1" }))
                            }
                            className="h-8 rounded-full px-3"
                          >
                            Yes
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
                          Strike-off may not be possible yet.
                        </AlertTitle>
                        <AlertDescription>
                          {(yesKeys.includes("traded") ||
                            yesKeys.includes("name") ||
                            yesKeys.includes("other")) &&
                            "A company can only apply 3 months after it last traded, changed its name or did other business. "}
                          {(yesKeys.includes("debts") ||
                            yesKeys.includes("cva") ||
                            yesKeys.includes("legal")) &&
                            "A company with unpaid debts, legal proceedings or a formal arrangement usually needs a licensed insolvency practitioner instead. "}
                          <a
                            href={WA_INELIGIBLE}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-label font-medium underline underline-offset-4"
                          >
                            Ask us to review your case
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
                          Your company looks eligible for voluntary strike-off.
                        </AlertTitle>
                        <AlertDescription>
                          We confirm this in our review before filing.{" "}
                          <a
                            href="#plans"
                            className="font-label font-medium text-primary underline underline-offset-4"
                          >
                            Close my company for £199
                          </a>
                          .
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <Alert variant="default">
                        <ShieldCheck strokeWidth={1.75} className="size-4" />
                        <AlertDescription>
                          {answeredCount === 0
                            ? "Answer every question to see your result."
                            : `${ELIGIBILITY_QUESTIONS.length - answeredCount} more to answer.`}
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
                all-in, fee included
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
                ~90 days
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                from application to dissolution
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-title-lg font-bold tabular-nums text-primary sm:text-[26px]">
                7 days
              </span>
              <span className="font-body text-body-sm text-muted-foreground">
                to notify interested parties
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

        {/* Why close it now */}
        <Section surface="white" divider>
          <div
            data-surface="forest"
            className="grid grid-cols-1 items-center gap-gutter-xl rounded-xl bg-background p-gutter-lg text-foreground md:p-gutter-xl lg:grid-cols-12"
          >
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <span className="eyebrow">Why close it now</span>
              <Heading as="h2" variant="headline-md">
                A company you no longer use still costs you every year.
              </Heading>
              <Text variant="body-md" muted prose>
                Even a dormant company must file accounts and a confirmation
                statement every year, and its directors stay responsible for
                every deadline. Closing it properly ends that for good.
              </Text>
              <ul className="space-y-2.5 font-body text-body-sm text-ivory/90">
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={2}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Stop the yearly filing costs
                    </strong>{" "}
                    for accounts and confirmation statements.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={2}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Avoid fines and penalties
                    </strong>{" "}
                    for filings missed on a company you have forgotten about.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={2}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Avoid a forced strike-off
                    </strong>{" "}
                    by Companies House on your record as a director.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={2}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  <span>
                    <strong className="font-label text-foreground">
                      Nothing complicated for you:
                    </strong>{" "}
                    the directors sign online and we handle the rest.
                  </span>
                </li>
              </ul>
              <div className="pt-1">
                <Button asChild size="lg">
                  <a href="#plans">
                    <span>Close my company · £199</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-gold/35 bg-white/5 p-gutter-lg lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 py-3 text-body-sm">
                <span className="text-ivory/85">
                  Dormant accounts, every year
                </span>
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  from £249
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-white/15 py-3 text-body-sm">
                <span className="text-ivory/85">
                  Confirmation statement, every year
                </span>
                <strong className="font-mono font-semibold tabular-nums text-foreground">
                  £100
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-white/15 py-3 text-body-sm font-semibold">
                <span className="text-foreground">
                  Keeping it open, each year
                </span>
                <strong className="font-mono font-bold tabular-nums text-foreground">
                  from £349
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 pt-4 text-title-md font-semibold">
                <span className="text-gold">Closing it properly, once</span>
                <strong className="font-mono font-bold tabular-nums text-gold">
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
              eyebrow="How to dissolve a limited company"
              title="From application to dissolved, in about 90 days."
              description="A solvent company that has stopped trading can apply to Companies House for voluntary strike-off. The application is form DS01, signed by a majority of the directors, with a £13 fee. Within 7 days a copy must go to everyone with an interest in the company. Companies House then publishes a notice in The Gazette and, if nobody objects, the company is dissolved."
            />

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3 lg:grid-cols-5">
              {TIMELINE_STEPS.map((step) => (
                <Card key={step.time} variant="elevated">
                  <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-md">
                    <Badge variant="gold" className="w-fit font-mono tabular-nums">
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
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-white/10 text-gold">
                <PoundSterling strokeWidth={1.75} className="size-6" />
              </span>
              <div className="space-y-1">
                <h3 className="font-headline text-headline-sm text-foreground">
                  Empty the bank account before you apply
                </h3>
                <p className="font-body text-body-sm text-ivory/85">
                  Anything the company still owns when it is dissolved,
                  including cash in its bank account, passes to the Crown. Pay
                  creditors, take out what belongs to the shareholders, then
                  close the account.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Before you apply checklist */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Before you apply"
              title="Your closing-down checklist."
              description="GOV.UK requires the business to be closed down legally before strike-off. Tick each step as you complete it."
            />

            <div className="grid grid-cols-1 gap-gutter-sm md:grid-cols-3">
              {CLOSING_CHECKLIST.map((label, idx) => {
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
              {doneCount} of {CLOSING_CHECKLIST.length} done
              {doneCount === CLOSING_CHECKLIST.length
                ? " · ready to apply"
                : ""}
            </Text>

            <Card variant="ivory" className="border border-dashed border-gold">
              <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg sm:flex-row sm:items-center">
                <p className="font-body text-body-sm text-foreground">
                  <strong className="font-label text-primary">
                    Need final accounts or a final tax return?
                  </strong>{" "}
                  Our accounting partner prepares them. Dormant accounts start
                  from{" "}
                  <strong className="font-mono font-bold tabular-nums text-primary">
                    £249
                  </strong>
                  , no VAT.
                </p>
                <Button asChild variant="outline" size="sm" className="shrink-0 bg-card">
                  <a
                    href={WA_ACCOUNTS}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Ask about final accounts</span>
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
              eyebrow="Transparent pricing"
              title="One price: £199. Everything to close your company properly."
              description="The £13 Companies House fee is included. No account to create, no VAT, no extras for the essentials."
            />

            {orderSuccess && (
              <Alert variant="default" className="border-primary/40 bg-card">
                <CheckCircle2
                  strokeWidth={1.75}
                  className="size-4 text-primary"
                />
                <AlertTitle>Thank you for your order.</AlertTitle>
                <AlertDescription>
                  Stripe emails your payment receipt. We review your company’s
                  eligibility and email the documents for e-signature.
                </AlertDescription>
              </Alert>
            )}

            {/* Three things we need */}
            <Card variant="elevated" className="border-s-4 border-s-gold">
              <CardContent className="flex flex-col gap-gutter-md p-gutter-lg">
                <Heading as="h3" variant="headline-sm">
                  Three things we need to close your company
                </Heading>
                <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={KeyRound} framed size="sm" />
                      <p className="font-label text-label-md font-semibold text-primary">
                        Your company authentication code
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-muted-foreground">
                      The 6-character code Companies House sent to your
                      registered office. Lost it? Tell us and we arrange a
                      replacement.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={ShieldCheck} framed size="sm" />
                      <p className="font-label text-label-md font-semibold text-primary">
                        A personal code for each {officerSingular}
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-muted-foreground">
                      The code each {officerSingular} receives after verifying
                      their identity with Companies House. No code yet?{" "}
                      <Link
                        href="/services/companies-house-identity-verification"
                        className="font-label font-medium text-primary underline underline-offset-4"
                      >
                        We arrange it, £74 per person
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BrandIcon icon={FileSignature} framed size="sm" />
                      <p className="font-label text-label-md font-semibold text-primary">
                        Approval from {officerPlural} and PSCs
                      </p>
                    </div>
                    <p className="font-body text-body-sm text-muted-foreground">
                      The {officerPlural} and people with significant control
                      confirm they agree to close the company.{" "}
                      {isLLP ? "All the" : "A majority of the"} {officerPlural}{" "}
                      then e-sign the application.
                    </p>
                  </div>
                </div>
                <Text variant="label-sm" muted className="border-t border-border pt-3">
                  Until the company is dissolved, about 90 days after filing,
                  its filing deadlines and legal obligations continue.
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
                      label="Company number"
                      required
                    >
                      <Input
                        ref={numInputRef}
                        id="diss-num"
                        maxLength={10}
                        placeholder="e.g. 12345678"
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
                        <span>{lookingUp ? "Finding…" : "Find"}</span>
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-[140px_1fr]">
                    <FormField id="diss-type" label="Company type">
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
                    <FormField id="diss-name" label="Company name">
                      <Input
                        id="diss-name"
                        maxLength={160}
                        placeholder="Company name"
                        autoComplete="organization"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="diss-email"
                    label="Email for documents and receipt"
                  >
                    <Input
                      ref={emailInputRef}
                      id="diss-email"
                      type="email"
                      placeholder="you@example.com"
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
                className="overflow-hidden border border-gold/30 bg-background text-foreground shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-gold/30 px-gutter-lg py-2.5">
                  <Badge variant="gold">One fixed price</Badge>
                  <span className="font-mono text-label-sm text-ivory/80">
                    No VAT added
                  </span>
                </div>
                <CardHeader className="gap-2">
                  <CardTitle className="font-headline text-headline-md text-foreground">
                    Company dissolution
                  </CardTitle>
                  <CardDescription className="text-ivory/80">
                    Your company closed properly, start to finish.
                  </CardDescription>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-display-md font-bold tabular-nums text-foreground">
                      £199
                    </span>
                    <span className="font-body text-body-sm text-ivory/80">
                      all-in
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
                          strokeWidth={2}
                          className="mt-0.5 size-4 shrink-0 text-primary"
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
                          ? "Opening secure checkout…"
                          : "Pay £199 securely"}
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
                    <p className="text-center font-body text-label-sm text-ivory/75">
                      Secure card checkout by Stripe · no VAT added
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card variant="elevated" className="border border-dashed border-gold">
              <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg sm:flex-row sm:items-center">
                <p className="font-body text-body-sm text-foreground">
                  <strong className="font-label text-primary">
                    Not eligible for strike-off?
                  </strong>{" "}
                  If the company still has debts it cannot pay or is facing
                  legal action, it needs a licensed insolvency practitioner.
                  Tell us your situation and we will point you in the right
                  direction.
                </p>
                <Button asChild variant="outline" size="sm" className="shrink-0">
                  <a
                    href={WA_INELIGIBLE}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Ask us first</span>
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
              eyebrow="Why it costs £199"
              title="The difference between filing a form and closing a company properly."
              description="Cheaper services file the DS01 and leave the rest to you. A mistake here can lead to an objection, a restored company, or a director committing an offence."
            />

            <Card variant="elevated" className="overflow-hidden border border-border">
              <Table>
                <TableHeader>
                  <TableRow
                    data-surface="forest"
                    className="bg-background hover:bg-background"
                  >
                    <TableHead className="text-foreground">
                      What is handled
                    </TableHead>
                    <TableHead className="text-foreground">
                      Typical low-cost filing
                    </TableHead>
                    <TableHead className="text-gold">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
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
              eyebrow="What we do after you order"
              title="Four steps, handled by our team."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {AFTER_ORDER_STEPS.map((item) => (
                <Card key={item.step} variant="elevated">
                  <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                    <div className="flex items-center justify-between gap-2">
                      <BrandIcon icon={FileCheck2} framed size="sm" />
                      <Badge variant="mono">{item.step}</Badge>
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
        <Section id="reviews" surface="white" divider>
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
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-secondary px-4 py-2 transition-colors duration-state-change hover:border-primary/40"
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
              {DISSOLUTION_REVIEWS.map((review) => (
                <Card key={review.name} variant="ivory">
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
              <Button asChild variant="outline" size="sm">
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
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Dissolving a company: your questions answered.
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="diss-faq-0">
                {DISSOLUTION_FAQS.map((faq, i) => (
                  <AccordionItem key={faq.q} value={`diss-faq-${i}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_CLOSE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask your question</span>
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
              Close your company the right way.
            </Heading>
            <Text variant="body-md" muted>
              <strong className="font-mono font-bold tabular-nums text-foreground">
                £199 all-in
              </strong>
              , including the £13 Companies House fee. No VAT added. Handled
              from eligibility to dissolution.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm">
              <Button size="lg" asChild>
                <a href="#plans">
                  <span>Close my company</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button variant="gold-outline" size="lg" asChild>
                <a href={WA_CLOSE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask us</span>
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
