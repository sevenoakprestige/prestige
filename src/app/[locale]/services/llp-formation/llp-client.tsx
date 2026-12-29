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
  LLP_ELITE_BREAKDOWN,
  LLP_FAQS,
  LLP_FIT_LLP,
  LLP_FIT_LTD,
  LLP_GUARANTEES,
  LLP_HERO_BENEFITS,
  LLP_HERO_CARD_ITEMS,
  LLP_HOW_IT_WORKS,
  LLP_IDV_PRICE,
  LLP_KEY_FACTS,
  LLP_PAGE_URL,
  LLP_PLANS,
  LLP_PRICES,
  LLP_RECEIVE_GROUPS,
  LLP_REVIEWS,
  LLP_SA_PRICE,
  type LlpPlanId,
} from "./llp-data";

const WA_ASK = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like to form a UK LLP.\nNumber of members: \nCountries where the members live: \nMy question: "
);
const WA_QUOTE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I need a quote for a UK LLP with a company as a member.\nMember companies and their countries: \nIndividual members: "
);
const WA_AGREEMENT = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I am forming a UK LLP and would like help with an LLP agreement.\nNumber of members: "
);

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "UK LLP formation",
      serviceType: "Limited liability partnership registration",
      url: LLP_PAGE_URL,
      description:
        "Register a UK limited liability partnership online from £199, including the £100 Companies House fee. No VAT added. For partners in the UK and abroad.",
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
      mainEntity: LLP_FAQS.map((item) => ({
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
          name: "LLP formation",
          item: LLP_PAGE_URL,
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

export default function LlpFormationClient() {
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
            "Please tick the members’ countries confirmation above the packages.",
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
          message: "Secure checkout could not open.",
          waUrl: buildWhatsAppUrl(
            `Hello Seven Oak Prestige team, I would like the LLP ${plan} package for ${members} members (£${calc.total}).${
              cleanedName ? ` Proposed name: ${cleanedName} LLP.` : ""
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
      eligibilityHits.push({ country: nationality, list, role: "nationality" });
  }
  if (residence) {
    const list = getFatfStatus(residence);
    if (list)
      eligibilityHits.push({
        country: residence,
        list,
        role: "country of residence",
      });
  }
  const primaryHit =
    eligibilityHits.find((h) => h.list === "black") ?? eligibilityHits[0];

  const prestigeCalc = calculateTotal("Prestige");
  const eliteCalc = calculateTotal("Elite");
  const eliteDiff = eliteCalc.total - prestigeCalc.total;
  const eliteAdds = [
    ...(clampedHave < members ? ["one identity verification"] : []),
    "a virtual business address",
    "banking readiness",
  ];

  const schemas = React.useMemo(() => buildSchemas(), []);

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
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: "LLP Formation" },
          ]}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-6">
            <Badge variant="gold">
              UK LLP formation · for partners in the UK and abroad
            </Badge>

            <Heading as="h1" variant="display-md">
              Register a UK LLP online.{" "}
              <span className="text-gold">From £199, fee included.</span>
            </Heading>

            <Text variant="body-lg" className="max-w-2xl text-foreground/85">
              A limited liability partnership gives two or more partners the
              flexibility of a partnership with the protection of a company. We
              prepare and file your registration, verify each member’s identity
              and can give your LLP a London address,{" "}
              <strong className="font-semibold text-foreground">
                wherever the partners live
              </strong>
              .
            </Text>

            <ul className="grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-2">
              {LLP_HERO_BENEFITS.map((benefit) => (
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
                Limited liability partnership registration
              </CardTitle>
              <div className="flex items-baseline gap-2 pt-2">
                <span className="font-mono text-display-md-mobile font-semibold text-primary tabular-nums">
                  £199
                </span>
                <span className="text-sm text-muted-foreground">one-off</span>
              </div>
              <CardDescription className="font-medium text-foreground">
                Including the £100 Companies House fee · no VAT
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2.5">
                {LLP_HERO_CARD_ITEMS.map((item) => (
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

              <Button asChild size="lg" className="w-full">
                <a href="#packages">
                  Start my LLP
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </a>
              </Button>

              <div className="space-y-1.5 pt-1 text-center text-xs text-muted-foreground">
                <p>
                  Partners abroad usually choose{" "}
                  <a
                    href="#packages"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Prestige, £299
                  </a>
                  , with London addresses and a draft LLP agreement.
                </p>
                <p>
                  Can every member join?{" "}
                  <a
                    href="#eligibility"
                    className="font-semibold text-primary underline underline-offset-2"
                  >
                    Check eligibility in 10 seconds
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 2. Key Facts Strip */}
      <Section surface="ivory" className="py-6 md:py-8" aria-label="Key facts">
        <div className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {LLP_KEY_FACTS.map((fact) => (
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

      {/* 3. Packages & Configurator */}
      <Section surface="white" id="packages">
        <SectionHeader
          eyebrow="LLP packages"
          title="Choose your LLP package. See your total before you pay."
          description="Fixed prices, Companies House fee included, no VAT added. Set your number of members and how they verify, and every price updates."
          className="mb-8"
        />

        {orderSuccess && (
          <Alert variant="forest" className="mb-6">
            <CheckCircle2 className="size-4 text-primary" />
            <AlertTitle>Thank you for your order.</AlertTitle>
            <AlertDescription>
              Stripe emails your payment receipt, which confirms your payment.
              We then email your onboarding form and each member’s secure
              verification link.
            </AlertDescription>
          </Alert>
        )}

        {/* Configurator */}
        <Card className="mb-5 border-border bg-card">
          <CardContent className="grid gap-6 p-6 md:grid-cols-3">
            {/* Members stepper */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Individual members
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Fewer members"
                  onClick={() => updateMembers(-1)}
                  disabled={members <= 2}
                  className="size-10 rounded-full"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </Button>
                <output className="min-w-[96px] text-center font-mono text-sm font-semibold text-primary tabular-nums">
                  {members} members
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="More members"
                  onClick={() => updateMembers(1)}
                  disabled={members >= 4}
                  className="size-10 rounded-full"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Five or more, or a company as a member?{" "}
                <a
                  href={WA_QUOTE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2"
                >
                  Get a quote
                </a>
              </p>
            </div>

            {/* Already have personal code */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Already have a personal code?
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Fewer members with a code"
                  onClick={() => updateHaveCodes(-1)}
                  disabled={clampedHave <= 0}
                  className="size-10 rounded-full"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </Button>
                <output className="min-w-[96px] text-center font-mono text-sm font-semibold text-primary tabular-nums">
                  {clampedHave === 0
                    ? "None"
                    : clampedHave === members
                    ? `All ${members}`
                    : `${clampedHave} of ${members}`}
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="More members with a code"
                  onClick={() => updateHaveCodes(1)}
                  disabled={clampedHave >= members}
                  className="size-10 rounded-full"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Members without a code verify through us at £{LLP_IDV_PRICE}{" "}
                each: secure online check, no GOV.UK app, passports with or
                without a chip. Elite includes one. Members can also get a code
                free on GOV.UK before ordering.
              </p>
            </div>

            {/* Optional add-ons */}
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Optional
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
                    London service address for every member
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    +£{LLP_SA_PRICE} per extra member · keeps home addresses off
                    the public register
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
                    Banking readiness +£{LLP_BANK_PRICE}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    Included in Elite
                  </span>
                </span>
              </label>

              <Input
                id="coName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                maxLength={120}
                placeholder="Proposed LLP name (optional)"
                aria-label="Proposed LLP name (optional)"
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
              : "border-gold/60 bg-secondary/50"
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
              I confirm that no member of this LLP is a national of, or lives
              in, a country on the FATF black or grey list.{" "}
              <a
                href="#eligibility"
                className="font-semibold text-primary underline underline-offset-2"
              >
                Check the list
              </a>
            </span>
          </label>
        </div>

        {/* 3 Package Cards */}
        <div className="grid gap-5 lg:grid-cols-3">
          {LLP_PLANS.map((plan) => {
            const calc = calculateTotal(plan.id);
            const parts: string[] = [];
            if (calc.verifications > 0)
              parts.push(`${calc.verifications} × £${LLP_IDV_PRICE} verification`);
            if (calc.extraSa > 0)
              parts.push(`${calc.extraSa} × £${LLP_SA_PRICE} service address`);
            if (calc.includeBanking) parts.push("banking readiness");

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
                    className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap border border-gold/40"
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
                      one-off · £{LLP_CH_FEE} fee included · no VAT
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-4">
                  <div className="rounded-lg bg-secondary/70 px-3.5 py-2.5 text-sm">
                    <span className="text-foreground">
                      Your total for {members} members:{" "}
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
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.id === "Prestige" && (
                    <div className="rounded-lg border border-dashed border-gold bg-secondary/50 p-3 text-xs leading-relaxed text-foreground">
                      <strong className="text-primary">
                        {eliteDiff > 0
                          ? `Upgrade to Elite for £${eliteDiff} more.`
                          : `Elite is £${-eliteDiff} less than this, with more included.`}
                      </strong>{" "}
                      Elite adds {eliteAdds.slice(0, -1).join(", ")} and{" "}
                      {eliteAdds[eliteAdds.length - 1]}.
                      <button
                        type="button"
                        onClick={() => void handleBuy("Elite")}
                        className="mt-1.5 block font-semibold text-primary underline underline-offset-2"
                      >
                        Choose Elite · £{eliteCalc.total} →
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
                      ? "Opening secure checkout…"
                      : `Choose ${plan.name} · £${calc.total}`}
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
                          Order on WhatsApp instead
                        </a>
                      )}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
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
          After year one: registered office £59, service address £35 per member,
          virtual business address £150 a year. Extra member service addresses
          £35 a year each.{" "}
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

      {/* 4. Elite Value Breakdown */}
      <Section surface="ivory">
        <div
          data-surface="forest"
          className="grid items-center gap-8 rounded-2xl bg-background p-8 text-foreground lg:grid-cols-2 lg:p-10"
        >
          <div className="space-y-4">
            <Badge variant="gold">Why most partners abroad choose Elite</Badge>
            <Heading as="h2" variant="headline-lg">
              Elite: £817 of services for £399.
            </Heading>
            <Text className="text-foreground/85">
              Bought one by one at our standard prices, the services in Elite
              would cost £817, before the draft LLP agreement. Choosing Elite
              saves £418 in your first year, and you deal with one adviser for
              everything.
            </Text>
            <p className="text-sm leading-relaxed text-foreground/85">
              <strong className="font-semibold text-gold">
                What banking readiness covers:
              </strong>{" "}
              which banks or payment providers accept partners from your
              members’ countries, preparing your LLP documents for the
              application, and support until you submit it. Approval is always
              the provider’s own decision.
            </p>
            <div className="pt-1">
              <Button asChild size="lg">
                <a href="#packages">
                  Choose Elite
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-gold/35 bg-foreground/5 p-6">
            <ul className="divide-y divide-foreground/15 text-sm">
              {LLP_ELITE_BREAKDOWN.map((row) => (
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
                <span className="text-foreground">Bought separately</span>
                <span className="font-mono text-foreground tabular-nums">
                  £817
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 pt-3 font-semibold text-gold">
                <span>Elite package</span>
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
              eyebrow="Who can be a member"
              title="Can your partners form a UK LLP?"
              className="mb-0"
            />
            <Text className="text-muted-foreground">
              Most can. Members can be individuals or companies and can live
              anywhere. Under our LLP acceptance policy,{" "}
              <strong className="font-semibold text-foreground">
                we do not form an LLP if any member is a national of, or lives
                in, a country on the FATF black or grey list.
              </strong>{" "}
              For those founders, a UK limited company is often still possible
              after an individual compliance assessment.
            </Text>
            <Text className="text-muted-foreground">
              Check each member in turn. Dual nationals should check every
              nationality.
            </Text>

            <Accordion type="single" collapsible className="pt-1">
              <AccordionItem value="fatf-lists">
                <AccordionTrigger className="text-sm font-semibold text-primary">
                  See the FATF lists (updated 30 October 2026)
                </AccordionTrigger>
                <AccordionContent className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    <strong className="font-semibold text-foreground">
                      Black list:
                    </strong>{" "}
                    North Korea (DPRK), Iran, Myanmar.
                  </p>
                  <p>
                    <strong className="font-semibold text-foreground">
                      Grey list:
                    </strong>{" "}
                    {FATF_GREY_LIST.join(", ")}.
                  </p>
                  <p>
                    The FATF reviews these lists in February, June and October;
                    we apply the version in force when you order. Every member
                    is also screened against UK sanctions rules.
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
                  Member’s nationality
                </label>
                <Select value={nationality} onValueChange={setNationality}>
                  <SelectTrigger id="nat">
                    <SelectValue placeholder="Choose nationality" />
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
                  Country where the member lives
                </label>
                <Select value={residence} onValueChange={setResidence}>
                  <SelectTrigger id="ctry">
                    <SelectValue placeholder="Choose country of residence" />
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
                    Choose a nationality and a country to see the result.
                  </div>
                ) : primaryHit ? (
                  <Alert variant="destructive">
                    <AlertDescription>
                      {primaryHit.list === "black" ? (
                        <>
                          <strong>
                            {primaryHit.country} ({primaryHit.role}) is on the
                            FATF black list.
                          </strong>{" "}
                          We are unable to onboard this member.
                        </>
                      ) : (
                        <>
                          <strong>
                            {primaryHit.country} ({primaryHit.role}) is on the
                            FATF grey list.
                          </strong>{" "}
                          We cannot form an LLP with this member, but a UK
                          limited company may still be possible with additional
                          checks.{" "}
                          <a
                            href={buildWhatsAppUrl(
                              `Hello Seven Oak Prestige team, one partner is a national of ${
                                nationality || "-"
                              } and lives in ${
                                residence || "-"
                              }. Which UK structure can we form?`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline underline-offset-2"
                          >
                            Ask us about the options
                          </a>
                          .
                        </>
                      )}
                    </AlertDescription>
                  </Alert>
                ) : !nationality || !residence ? (
                  <div className="rounded-lg bg-secondary/60 p-3.5 text-sm text-muted-foreground">
                    {nationality
                      ? "Now choose the country where the member lives."
                      : "Now choose the member’s nationality."}
                  </div>
                ) : (
                  <Alert variant="forest">
                    <CheckCircle2 className="size-4 text-primary" />
                    <AlertDescription>
                      <strong>This member can join a UK LLP</strong>, subject to
                      our identity and compliance checks. Check each other
                      member the same way, then{" "}
                      <a
                        href="#packages"
                        className="font-semibold underline underline-offset-2"
                      >
                        choose your package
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
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-gold">
              <ShieldCheck className="size-7" strokeWidth={1.75} />
            </div>
            <div className="flex-1 space-y-1.5">
              <h3 className="font-headline text-xl font-semibold text-primary">
                Identity verification without the GOV.UK app.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Every individual LLP member needs a Companies House personal
                code. Members can verify free on GOV.UK if the app works for
                them. If it doesn’t, we arrange it through an authorised
                partner: a secure link, a passport (with or without a chip) and
                a selfie, from any country. Codes often arrive within minutes
                and typically within one working day.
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

      {/* 7. What you receive */}
      <Section surface="white">
        <SectionHeader
          eyebrow="What you receive"
          title="Everything your LLP needs to start trading."
          className="mb-8"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LLP_RECEIVE_GROUPS.map((group) => (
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
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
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
          eyebrow="LLP or limited company?"
          title="Is an LLP the right structure for you?"
          className="mb-8"
        />
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-headline text-xl text-primary">
                Choose an LLP if…
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-foreground">
                {LLP_FIT_LLP.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-headline text-xl text-primary">
                Choose a limited company if…
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="list-disc space-y-2 pl-5 text-sm text-foreground">
                {LLP_FIT_LTD.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href="/services/uk-company-formation-for-non-residents"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
              >
                See limited company packages
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </Link>
            </CardContent>
          </Card>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Still deciding? Read our guide:{" "}
          <Link
            href="/blog/uk-ltd-vs-llc-vs-llp-non-residents"
            className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80"
          >
            UK Ltd vs LLC vs LLP for non-residents
          </Link>
          .
        </p>
      </Section>

      {/* 9. How it works */}
      <Section surface="white" id="how">
        <SectionHeader
          eyebrow="How it works"
          title="From order to registered LLP, fully online."
          className="mb-8"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LLP_HOW_IT_WORKS.map((item) => (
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
          eyebrow="Order with confidence"
          title="Two refund promises, in writing."
          className="mb-8"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {LLP_GUARANTEES.map((item) => (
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
              Please note
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground">
              <li>
                Prestige and Elite include a standard draft LLP agreement,
                emailed as an editable Word document once your LLP is
                registered. An LLP agreement is not a legal requirement, but we
                recommend one. Bespoke agreements and Starter orders are quoted
                separately.{" "}
                <a
                  href={WA_AGREEMENT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2"
                >
                  Ask us
                </a>
                .
              </li>
              <li>
                Once your registration is filed, the £100 Companies House fee is
                non-refundable.
              </li>
              <li>
                Banks and payment providers make their own decisions; no account
                can be guaranteed.
              </li>
              <li>
                We accept passports only for identity checks, with proof of
                address dated within the last three months.
              </li>
              <li>Your statutory consumer rights are unaffected.</li>
            </ol>
          </CardContent>
        </Card>
      </Section>

      {/* 11. Reviews */}
      <Section surface="white" id="reviews">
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
          {LLP_REVIEWS.map((review) => (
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

      {/* 12. FAQ */}
      <Section id="faq" surface="ivory" divider>
        <div className="flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">FAQ</span>
              <Heading as="h2" variant="headline-lg">
                LLP formation: your questions answered.
              </Heading>
            </div>
            <Accordion type="single" collapsible defaultValue="faq-0">
              {LLP_FAQS.map((item, idx) => (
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

      {/* 13. Closing CTA */}
      <Section surface="forest">
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center">
          <BrandLogo variant="gold-mark" size={52} wordmark="" />
          <Heading as="h2" variant="headline-lg">
            Register your UK LLP with a team that handles everything.
          </Heading>
          <Text className="text-foreground/85">
            From £199, Companies House fee included, no VAT added. For partners
            in the UK and abroad.
          </Text>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#packages">
                Start my LLP
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={WA_ASK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" strokeWidth={1.75} />
                Ask us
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
