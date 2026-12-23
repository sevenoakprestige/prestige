"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Calculator,
  Check,
  FileCheck2,
  Globe2,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  ReceiptText,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { GoogleLogo } from "./GoogleLogo";
import Link from "next/link";
import { BrandIcon, Heading, Section, SectionHeader, Text } from "@/components/ds";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Textarea } from "@/components/ui/textarea";
import { GuaranteeSealSvg } from "./FatfNotice";
import {
  ACCOUNTING_TIERS,
  buildWhatsAppUrl,
  COMPARISON_ROWS,
  COUNTRY_GUIDES,
  HOME_FAQS,
  PREREQUISITE_ITEMS,
  PROCESS_STEPS,
  TWO_YEAR_TIMELINE,
} from "./home-data";

const GOOGLE_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";

/* ---------------- Guarantee + Verify ---------------- */
export function GuaranteeSection() {
  const credentials: Array<{
    icon?: typeof Building2;
    isGoogle?: boolean;
    title: string;
    detail: string;
    href?: string;
    actionLabel?: string;
  }> = [
    {
      icon: Building2,
      title: "Registered at Companies House",
      detail: "Seven Oak Prestige Ltd · No. 16903092",
      href: "https://find-and-update.company-information.service.gov.uk/company/16903092",
      actionLabel: "Verify record",
    },
    {
      icon: ShieldCheck,
      title: "ICO data-protection registered",
      detail: "Registration ZC181349",
      href: "https://ico.org.uk/ESDWebPages/Entry/ZC181349",
      actionLabel: "Check register",
    },
    {
      isGoogle: true,
      title: "Five-star Google reviews",
      detail: "Read real client feedback",
      href: GOOGLE_URL,
      actionLabel: "Read reviews",
    },
    {
      icon: MapPin,
      title: "London registered address",
      detail: "124 City Road, London EC1V 2NX",
    },
    {
      icon: BadgeCheck,
      title: "Qualified accounting partner",
      detail: "ACCA, FCCA & ATT team with professional indemnity insurance",
    },
  ];

  return (
    <Section id="guarantee" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <Card
          variant="ivory"
          className="overflow-hidden border border-border p-gutter-lg md:p-gutter-xl"
        >
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-8">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">The Seven Oak Promise</span>
                <Heading as="h2" variant="headline-lg">
                  Our money-back guarantee
                </Heading>
                <Text variant="body-md" muted prose>
                  Forming a company from another country should never feel like a
                  gamble. Every application is reviewed against our identity and
                  compliance checks before anything is filed, and you can cancel
                  with a full refund until we submit it.
                </Text>
              </div>

              <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    tag: "Full refund",
                    title: "Unable to pass our compliance checks?",
                    body: "If we cannot accept your application following our identity and compliance checks, we refund your payment in full.",
                  },
                  {
                    icon: Check,
                    tag: "Full refund",
                    title: "Changed your mind before submission?",
                    body: "If you cancel before we submit your application to Companies House, we refund your payment in full.",
                  },
                ].map((item) => (
                  <Card
                    key={item.title}
                    className="border border-border bg-card shadow-sm transition-colors duration-state-change hover:border-primary/40"
                  >
                    <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                      <div className="flex items-center justify-between gap-2">
                        <BrandIcon icon={item.icon} framed size="sm" />
                        <Badge variant="gold">{item.tag}</Badge>
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-title text-title-md text-primary">
                          {item.title}
                        </p>
                        <p className="font-body text-body-sm text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex flex-col items-start gap-gutter-sm border-t border-border pt-gutter-md">
                <Text variant="label-sm" muted className="max-w-2xl">
                  Once your application has been submitted to Companies House,
                  statutory filing fees are non-refundable. Banks and payment
                  providers make their own decisions, so account approval is not
                  covered by the formation guarantee. Renewed address services and
                  accounting work already delivered are not refundable. Your
                  statutory consumer rights remain unaffected.
                </Text>
                <Button asChild variant="outline" size="sm">
                  <Link href="/refund">
                    <span>Full guarantee terms</span>
                    <ArrowRight strokeWidth={1.75} className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-gutter-md rounded-xl border border-gold/25 bg-card p-gutter-lg text-center lg:col-span-4 lg:p-gutter-xl">
              <div className="rounded-full border border-gold/30 bg-secondary p-3 shadow-sm">
                <GuaranteeSealSvg size={156} idPrefix="main-seal" />
              </div>
              <div className="space-y-1">
                <p className="font-title text-title-md text-primary">
                  Protected before filing
                </p>
                <p className="font-body text-body-sm text-muted-foreground">
                  Reviewed by our London team before anything goes to Companies
                  House.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-gutter-md pt-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-title text-title-md text-primary">
              Don&apos;t just take our word for it
            </span>
          </div>
          <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-5">
            {credentials.map((c) => (
              <div
                key={c.title}
                className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-border bg-card p-gutter-md shadow-sm transition-colors duration-state-change hover:border-primary/40"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    {c.isGoogle ? (
                      <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-secondary"
                      >
                        <GoogleLogo className="size-4" />
                      </span>
                    ) : (
                      c.icon && <BrandIcon icon={c.icon} framed size="sm" />
                    )}
                    {c.isGoogle && (
                      <span className="font-mono text-label-sm font-semibold leading-none tabular-nums text-primary">
                        5.0 / 5
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="font-label text-label-md font-medium text-primary">
                      {c.title}
                    </p>
                    <p className="font-body text-label-sm text-muted-foreground">
                      {c.detail}
                    </p>
                  </div>
                </div>
                {c.href && c.actionLabel && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{c.actionLabel}</span>
                      <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                    </a>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- What you need + Process ---------------- */
export function WhatYouNeedSection() {
  return (
    <Section id="what-you-need" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow="Before you start"
          title="What you need to register your UK company"
          description="Prepare these details before starting your application. An adviser checks it all before anything is filed with Companies House."
        />

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-4">
          {PREREQUISITE_ITEMS.map((item) => (
            <Card key={item.step} variant="elevated">
              <CardContent className="flex h-full flex-col gap-gutter-sm p-gutter-lg">
                <span className="font-mono text-mono-md text-primary">
                  {item.step}
                </span>
                <h3 className="font-title text-title-md text-primary">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-muted-foreground">
                  {item.description}
                </p>
                {"actionHref" in item && (
                  <a
                    href={item.actionHref}
                    className="mt-auto inline-flex items-center gap-1 font-label text-label-md text-primary underline-offset-4 hover:underline"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight strokeWidth={1.75} className="size-4" />
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Identity verification band */}
        <div
          data-surface="forest"
          className="grid grid-cols-1 gap-gutter-lg rounded-lg bg-background p-gutter-xl text-foreground lg:grid-cols-[1fr_2fr]"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="eyebrow">Identity verification</span>
            <Heading as="h3" variant="headline-sm">
              Required for every director, handled discreetly end to end
            </Heading>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
            {[
              {
                t: "A legal requirement",
                d: "Since 18 November 2025, every new director must verify their identity before Companies House accepts the incorporation.",
              },
              {
                t: "Through an authorised partner",
                d: "Carried out through our authorised partner, a Companies House–registered ACSP. Each director completes one secure online session; we coordinate the rest.",
              },
              {
                t: "Clear pricing",
                d: "Included for one director with Elite. £74 for each additional director, or £0 if your directors already have a personal code.",
              },
            ].map((p) => (
              <div key={p.t} className="border-s-2 border-gold ps-gutter-sm">
                <p className="font-label text-label-md text-foreground">
                  {p.t}
                </p>
                <p className="mt-1 font-body text-body-sm text-muted-foreground">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div
          id="process"
          className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2"
        >
          <div className="flex flex-col gap-gutter-md">
            <span className="eyebrow">A clear, guided process</span>
            <Heading as="h2" variant="headline-md">
              From your idea to your UK limited company
            </Heading>
            <ol className="flex flex-col">
              {PROCESS_STEPS.map((s) => (
                <li
                  key={s.number}
                  className="flex gap-gutter-md border-b border-border py-gutter-md first:pt-0 last:border-b-0"
                >
                  <span className="font-mono text-mono-md text-primary">
                    {s.number}
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-primary">
                      {s.title}
                    </h3>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div
            data-surface="forest"
            className="flex flex-col justify-center gap-gutter-md rounded-lg bg-background p-gutter-xl text-foreground"
          >
            <span className="eyebrow">Beyond incorporation</span>
            <Heading as="h3" variant="headline-md">
              A stronger start for your UK business
            </Heading>
            <Text variant="body-sm" muted>
              We help you prepare for the practical steps after incorporation,
              including business banking applications and ongoing compliance.
              Banking and payment providers assess eligibility independently; UK
              company ownership does not itself grant immigration rights.
            </Text>
            <Text variant="body-sm" muted>
              For non-resident founders, we help prepare a credible application
              while each provider independently assesses eligibility.
            </Text>
            <div>
              <Button asChild>
                <a href="#enquiry">
                  <span>Ask about your situation</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Agent vs DIY ---------------- */
export function ComparisonSection({
  onChoosePrestige,
}: {
  onChoosePrestige: () => void;
}) {
  return (
    <Section id="agent-vs-diy" surface="ivory" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow="Agent or do it yourself?"
          title="Seven Oak or registering directly with Companies House?"
          description="You can register a company yourself. Here is what changes when we do it with you."
        />

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>What changes</TableHead>
              <TableHead>Directly with Companies House</TableHead>
              <TableHead>
                <span className="flex flex-wrap items-center gap-2">
                  <span>Seven Oak Prestige</span>
                  <Badge variant="gold">Recommended for founders abroad</Badge>
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPARISON_ROWS.map((row) => (
              <TableRow key={row.aspect}>
                <TableCell className="font-label text-primary">
                  {row.aspect}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <span className="inline-flex items-start gap-2">
                    <Minus
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    />
                    <span>{row.diy}</span>
                  </span>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-start gap-2">
                    <Check
                      strokeWidth={2}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{row.sevenOak}</span>
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Card variant="ivory">
          <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg md:flex-row md:items-center">
            <Text variant="body-sm" className="max-w-prose">
              <strong className="font-label text-primary">
                When registering directly makes sense:
              </strong>{" "}
              if you live in the UK, already have a suitable UK address and can
              verify your identity online, filing yourself can be the cheapest
              route. If you are abroad, need a London address or want an adviser
              to check everything first, we make it simpler.
            </Text>
            <div className="flex flex-wrap gap-gutter-sm">
              <Button type="button" onClick={onChoosePrestige}>
                <span>
                  Start with Prestige —{" "}
                  <span className="font-mono tabular-nums">£299</span>
                </span>
                <ArrowRight strokeWidth={1.75} />
              </Button>
              <Button variant="outline" asChild>
                <a href="#packages">Compare packages</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

/* ---------------- International ---------------- */
export function InternationalSection() {
  return (
    <Section id="international" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow="Our specialism: founders outside the UK"
          title="Based abroad or based in Britain? Your company starts here"
        />

        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          <Card variant="elevated">
            <CardContent className="flex h-full flex-col items-start gap-gutter-sm p-gutter-lg">
              <span className="eyebrow">International &amp; non-resident founders</span>
              <Heading as="h3" variant="headline-sm">
                Form your UK company without travelling
              </Heading>
              <Text variant="body-sm" muted>
                Non-resident formation is our specialism, not a sideline. We
                handle the London address, director identity verification and
                banking preparation remotely, in plain English, from your first
                question to your certificate.
              </Text>
              <Button variant="outline" className="mt-auto" asChild>
                <Link href="/services/uk-company-formation-for-non-residents">
                  <span>UK company formation for non-residents</span>
                  <ArrowRight strokeWidth={1.75} />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardContent className="flex h-full flex-col items-start gap-gutter-sm p-gutter-lg">
              <span className="eyebrow">UK-based founders</span>
              <Heading as="h3" variant="headline-sm">
                Launch with confidence, without unnecessary extras
              </Heading>
              <Text variant="body-sm" muted>
                Already have an eligible UK address? Starter provides
                incorporation and essential documentation, with optional support
                as your business grows.
              </Text>
              <Button variant="outline" className="mt-auto" asChild>
                <a href="#packages">
                  <span>Compare UK formation packages</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card variant="elevated">
          <CardContent className="grid grid-cols-1 gap-gutter-lg p-gutter-lg lg:grid-cols-2">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow inline-flex items-center gap-1.5">
                <Globe2 strokeWidth={1.75} className="size-4 text-gold" />
                Wherever you live
              </span>
              <Heading as="h3" variant="headline-sm">
                Founders from every country considered
              </Heading>
              <Text variant="body-sm" muted>
                Some providers only accept applicants from a published list of
                countries. We review every founder individually against our KYC
                and compliance checks instead. A private limited company (Ltd)
                is open to founders from every country; additional checks and
                proof of funds can apply. LLPs and companies limited by
                guarantee are not available where any member is a national or
                resident of a FATF black- or grey-list country. If we cannot
                accept you, your formation fee is refunded in full.
              </Text>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-primary">
                Guides for founders in your country
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {COUNTRY_GUIDES.map((g) => (
                  <Button key={g.href} variant="secondary" size="sm" asChild>
                    <Link href={g.href}>
                      <span>{g.label}</span>
                      <ArrowRight
                        strokeWidth={1.75}
                        className="size-3.5 text-gold"
                      />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

/* ---------------- Accounting + Timeline + Services ---------------- */
export function AccountingSection() {
  const services = [
    {
      icon: Building2,
      title: "Registered Office",
      body: (
        <>
          A UK registered office address for non-residents, with official post
          scanned and emailed. From{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £59/year
          </strong>
          .
        </>
      ),
      href: "/services/registered-office-service",
      cta: "Explore service",
    },
    {
      icon: Calculator,
      title: "UK Accounting & Tax",
      body: (
        <>
          Annual accounts, CT600, Confirmation Statement and bookkeeping for UK
          Ltd companies, including non-resident owners. Essential from{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £699/year
          </strong>
          .
        </>
      ),
      href: "/services/uk-accounting-non-residents",
      cta: "Explore service",
    },
    {
      icon: UserCheck,
      title: "Identity Verification",
      body: (
        <>
          Companies House identity verification, coordinated through our
          authorised ACSP partner.{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £74
          </strong>{" "}
          per director; included for one director with Elite.
        </>
      ),
      href: "/services/companies-house-identity-verification",
      cta: "Explore service",
    },
    {
      icon: Landmark,
      title: "Banking Readiness",
      body: "Application preparation and supporting evidence, subject to provider eligibility.",
      href: "/services/fintech-banking-guidance",
      cta: "Discuss options",
    },
    {
      icon: ReceiptText,
      title: "VAT & EORI",
      body: "Registration and compliance support for businesses with relevant obligations.",
      href: "/services/vat-registration-uk",
      cta: "Ask about requirements",
    },
    {
      icon: FileCheck2,
      title: "UK Ltd accountant costs",
      body: "Fees, what is included and how to budget for accounts and CT600.",
      href: "/blog",
      cta: "Read the guides",
    },
  ];

  return (
    <>
      <Section id="accounting" surface="ivory" divider>
        <div className="flex flex-col gap-gutter-xl">
          <SectionHeader
            eyebrow="Beyond incorporation"
            title="We form your company. We help you stay compliant"
            description="UK accounting and statutory filings for international founders and established UK companies. Fixed annual prices, no VAT added, prepared and filed by qualified UK accounting professionals, with Seven Oak as your single point of contact. Already have a UK company? You can join at any time."
          />

          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
            {ACCOUNTING_TIERS.map((tier) => (
              <Card
                key={tier.name}
                variant={tier.featured ? "selected" : "elevated"}
              >
                <CardContent className="flex h-full flex-col gap-gutter-md p-gutter-lg">
                  <Badge variant={tier.featured ? "gold" : "secondary"} className="self-start">
                    {tier.tag}
                  </Badge>
                  <h3 className="font-headline text-headline-sm text-primary">
                    {tier.name}
                  </h3>
                  <p className="flex items-baseline gap-1">
                    {"prefix" in tier && (
                      <span className="font-body text-body-sm text-muted-foreground">
                        {tier.prefix}
                      </span>
                    )}
                    <span className="font-mono text-display-md-mobile font-semibold tabular-nums text-primary">
                      {tier.price}
                    </span>
                    <span className="font-body text-body-sm text-muted-foreground">
                      {tier.unit}
                    </span>
                  </p>
                  <ul className="space-y-2">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 font-body text-body-sm"
                      >
                        <Check
                          strokeWidth={2}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto font-body text-label-sm text-muted-foreground">
                    {tier.note}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-gutter-md rounded-lg border border-border bg-card p-gutter-lg md:flex-row md:items-center">
            <Text variant="body-sm">
              Multi-currency? FreeAgent{" "}
              <span className="font-mono tabular-nums">£20/month</span> through
              Seven Oak, or keep your own Xero.
            </Text>
            <Button asChild>
              <Link href="/services/uk-accounting-non-residents">
                <span>Explore accounting and get your exact price</span>
                <ArrowRight strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="after-formation" surface="white" divider>
        <div className="flex flex-col gap-gutter-xl">
          <SectionHeader
            eyebrow="Your first two years"
            title="What happens after your company is formed"
            description="No surprises. Here are the milestones every new UK limited company meets, and where we help."
          />
          <ol className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-5">
            {TWO_YEAR_TIMELINE.map((t) => (
              <li
                key={t.step}
                className="flex flex-col gap-1.5 border-t-2 border-gold pt-gutter-sm"
              >
                <span className="font-mono text-mono-sm uppercase text-primary">
                  {t.when}
                </span>
                <h3 className="font-title text-title-md text-primary">
                  {t.title}
                </h3>
                <p className="font-body text-body-sm text-muted-foreground">
                  {t.description}
                </p>
              </li>
            ))}
          </ol>
          <div
            data-surface="forest"
            className="flex flex-col items-start justify-between gap-gutter-md rounded-lg bg-background p-gutter-lg text-foreground md:flex-row md:items-center"
          >
            <Text variant="body-sm" className="max-w-prose">
              <strong className="font-label">
                Stay on top of your filing deadlines.
              </strong>{" "}
              Essential Accounting covers your annual accounts, CT600 and
              Confirmation Statement for{" "}
              <span className="font-mono tabular-nums">£699</span> a year, with
              no VAT added.
            </Text>
            <Button asChild>
              <Link href="/services/uk-accounting-non-residents">
                <span>Explore accounting</span>
                <ArrowRight strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="services" surface="ivory" divider>
        <div className="flex flex-col gap-gutter-xl">
          <SectionHeader
            eyebrow="Business services"
            title="Everything your UK company may need next"
            description="Specialist support for founders at incorporation and for existing UK limited companies."
          />
          <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Card
                key={s.title}
                variant="elevated"
                className="flex h-full flex-col transition-colors duration-state-change hover:border-primary/40"
              >
                <CardHeader className="flex-row items-start justify-between gap-gutter-sm space-y-0">
                  <CardTitle>{s.title}</CardTitle>
                  <BrandIcon icon={s.icon} />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-gutter-md pt-gutter-sm">
                  <p className="font-body text-body-sm text-muted-foreground">
                    {s.body}
                  </p>
                  <div className="mt-auto pt-1">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="bg-card"
                    >
                      <Link href={s.href}>
                        <span>{s.cta}</span>
                        <ArrowRight strokeWidth={1.75} className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqSection() {
  return (
    <Section id="faq" surface="white" divider>
      <div className="flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col gap-gutter-sm">
            <span className="eyebrow">FAQ</span>
            <Heading as="h2" variant="headline-lg">
              Questions worth answering before you order
            </Heading>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {HOME_FAQS.map((f, i) => (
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
                "Hello Seven Oak Prestige, I have a question about UK company formation."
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
  );
}

/* ---------------- Enquiry + Closing ---------------- */
export function EnquirySection({
  defaultPackage,
}: {
  defaultPackage: string;
}) {
  const [override, setPkg] = React.useState<string | null>(null);
  const pkg = override ?? defaultPackage;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const message = `Hello Seven Oak Prestige, I would like UK company formation guidance. Ref: SOP-HOME-V24\nName: ${d.get("name")}\nCountry: ${d.get("country")}\nPackage: ${pkg}\nBusiness activity: ${d.get("activity") || "Not provided"}`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <Section id="enquiry" surface="ivory" divider>
      <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2">
        <div className="flex flex-col gap-gutter-md">
          <span className="eyebrow">Speak with Seven Oak Prestige</span>
          <Heading as="h2" variant="headline-lg">
            Tell us what you&apos;re building
          </Heading>
          <Text variant="body-md" muted prose>
            Not sure whether Starter, Prestige or Elite is right? Send a brief
            enquiry. We will explain the requirements and your next step.
          </Text>
          <div className="flex flex-wrap gap-gutter-sm pt-1">
            <Button asChild size="default">
              <a
                href={buildWhatsAppUrl(
                  "Hello Seven Oak Prestige, I would like to discuss UK company formation."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle strokeWidth={1.75} />
                <span>WhatsApp</span>
                <ArrowUpRight strokeWidth={1.75} />
              </a>
            </Button>
            <Button asChild variant="outline" size="default">
              <a href="mailto:contact@sevenoakprestige.com">
                <Mail strokeWidth={1.75} />
                <span>Email us</span>
              </a>
            </Button>
          </div>
          <Text variant="label-sm" muted>
            Do not send identity documents through this enquiry form. Secure
            onboarding is arranged separately.
          </Text>
        </div>

        <Card variant="elevated">
          <CardContent className="p-gutter-lg">
            <form onSubmit={onSubmit} className="flex flex-col gap-gutter-md">
              <Heading as="h3" variant="headline-sm">
                Request package guidance
              </Heading>
              <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                <FormField id="enq-name" label="Your name" required>
                  <Input id="enq-name" name="name" placeholder="Full name" required />
                </FormField>
                <FormField id="enq-country" label="Country of residence" required>
                  <Input id="enq-country" name="country" placeholder="Country" required />
                </FormField>
              </div>
              <FormField id="enq-package" label="Package of interest">
                <Select value={pkg} onValueChange={setPkg}>
                  <SelectTrigger id="enq-package">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Not sure — please advise">
                      Not sure — please advise
                    </SelectItem>
                    <SelectItem value="Starter — £199">Starter — £199</SelectItem>
                    <SelectItem value="Prestige — £299">Prestige — £299</SelectItem>
                    <SelectItem value="Elite — £399">Elite — £399</SelectItem>
                    <SelectItem value="UK subsidiary — £599">
                      UK subsidiary — £599
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField id="enq-activity" label="Business activity">
                <Textarea
                  id="enq-activity"
                  name="activity"
                  placeholder="A short description of your planned business"
                />
              </FormField>
              <Button type="submit">
                <span>Continue on WhatsApp</span>
                <ArrowRight strokeWidth={1.75} />
              </Button>
              <Text variant="label-sm" muted>
                Opens WhatsApp with your enquiry so you can speak to an adviser
                directly.
              </Text>
            </form>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

export function ClosingBand() {
  return (
    <Section surface="forest" divider>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-md text-center">
        <span className="eyebrow">Seven Oak Prestige Ltd</span>
        <Heading as="h2" variant="headline-lg">
          A UK company setup you can understand, and a team you can speak to
        </Heading>
        <Text variant="body-md" muted>
          Fixed formation prices from{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £199
          </strong>
          , Companies House
          filing fee included, and backed by our money-back guarantee.
        </Text>
        <div className="flex flex-wrap justify-center gap-gutter-sm">
          <Button size="lg" asChild>
            <a href="#packages">
              <span>Choose a formation package</span>
              <ArrowRight strokeWidth={1.75} />
            </a>
          </Button>
          <Button variant="gold-outline" size="lg" asChild>
            <a
              href={buildWhatsAppUrl(
                "Hello Seven Oak Prestige team, I would like to form a UK company. Ref: SOP-HOME-V38"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>
          </Button>
        </div>
        <p className="font-body text-label-sm text-muted-foreground">
          Visa · Mastercard · American Express · Apple Pay · Google Pay · Secure
          checkout by Stripe
        </p>
      </div>
    </Section>
  );
}
