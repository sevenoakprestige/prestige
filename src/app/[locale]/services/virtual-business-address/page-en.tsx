"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Globe2,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Star,
  XCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  BrandIcon,
  Heading,
  Metric,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { MailScanAnimation } from "@/components/ds/TrustAnimations";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { buildWhatsAppUrl } from "@/components/home/home-data";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const PAGE_URL =
  "https://www.sevenoakprestige.com/services/virtual-business-address";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_VBA = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like the London Virtual Business Address service (£150/year)."
);

const HERO_BENEFITS = [
  "Unlimited mail scanning and emailing",
  "Small parcels accepted",
  "Originals & bank cards sent worldwide",
  "Scanned within one working day",
  "Use on your website, invoices & contracts",
  "No VAT and no per-letter fees",
] as const;

const FAQS = [
  {
    q: "What is a virtual business address?",
    a: "A real London trading address at 124 City Road, London EC1V 2NX. We receive, scan and email your business letters so you can use a credible London address without renting an office.",
  },
  {
    q: "How much does it cost, and is VAT added?",
    a: "£150 a year, paid once for 12 months, renewing at the same price. No VAT and no per-letter scanning charges.",
  },
  {
    q: "Is there a limit on scanned letters?",
    a: "No. Scanning and emailing are unlimited for your business mail.",
  },
  {
    q: "Can I use it as my registered office?",
    a: "No — a virtual business address is for trading correspondence. For Companies House and HMRC post plus director privacy, choose the Complete London Address Bundle (£219/yr).",
  },
  {
    q: "Can I receive parcels or bank cards?",
    a: "Yes. Small parcels and original items (like bank cards) are accepted and forwarded worldwide by tracked delivery after confirming the postage cost with you.",
  },
  {
    q: "Can I visit the office in person?",
    a: "No. 124 City Road is a mail-handling address only, not a walk-in office or meeting space.",
  },
  {
    q: "Is it included in Elite formation?",
    a: "Yes. Our Elite formation package (£399) includes all three London addresses free for the first 12 months.",
  },
] as const;

export default function VirtualBusinessAddressPageEn() {
  const [lettersPerMonth, setLettersPerMonth] = React.useState(10);
  const typicalTotal = 96 + Math.round(lettersPerMonth * 12 * 0.5);

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "London Virtual Business Address",
        serviceType: "Virtual business address with unlimited mail scanning",
        url: PAGE_URL,
        description:
          "London EC1V virtual business address for £150 a year, no VAT. Unlimited mail scanning and emailing, parcels accepted, worldwide forwarding.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
        },
        offers: {
          "@type": "Offer",
          price: "150",
          priceCurrency: "GBP",
          url: PAGE_URL,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-background">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/#services" },
              { label: "Virtual Business Address" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Virtual business address · London EC1V
                </span>
                <Heading as="h1" variant="display-md">
                  London Virtual Business Address.{" "}
                  <span className="text-gold">
                    Your mail, scanned and in your inbox.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Give your business a real address at 124 City Road, London
                  EC1V 2NX for £150 a year. Every letter is scanned and emailed
                  within one working day — no per-item charges, no VAT added.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href="#pricing">
                    <span>Get my London address</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Address Preview Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Your London business address</span>
                  <CardTitle className="font-headline text-headline-sm">
                    124 City Road, EC1V 2NX
                  </CardTitle>
                  <CardDescription>
                    Unlimited mail scanning & emailing
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="rounded-md border border-border bg-secondary p-gutter-md font-mono text-mono-sm">
                    <p className="font-semibold text-primary">
                      Your Company Ltd
                    </p>
                    <p>124 City Road</p>
                    <p>London EC1V 2NX</p>
                    <p>United Kingdom</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Text as="span" variant="label-md" muted>
                      Annual fee (no VAT)
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £150
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                      Get my London address
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£150/yr" label="No VAT added" />
            <Metric value="Unlimited" label="Business letters scanned" />
            <Metric value="EC1V 2NX" label="City of London fringe" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — True cost calculator */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="The true annual cost"
              title="Per-letter fees add up. Ours don’t exist."
              description="Many providers advertise a low fee then charge 50p per scanned item plus VAT. Compare for your monthly mail volume."
            />
            <Card variant="ivory">
              <CardContent className="grid grid-cols-1 items-end gap-gutter-md pt-gutter-lg md:grid-cols-3">
                <FormField
                  id="letters-month"
                  label="Letters you receive each month"
                >
                  <Input
                    id="letters-month"
                    type="number"
                    min={0}
                    max={500}
                    value={lettersPerMonth}
                    onChange={(e) =>
                      setLettersPerMonth(Math.max(0, Number(e.target.value) || 0))
                    }
                  />
                </FormField>
                <div className="rounded-md border border-border bg-card p-gutter-md">
                  <Metric
                    value={`£${typicalTotal}`}
                    label="Typical provider (before VAT)"
                    sublabel="£96 base + 50p per scanned letter"
                  />
                </div>
                <div className="rounded-md border-2 border-primary bg-card p-gutter-md">
                  <Metric
                    value="£150"
                    label="Seven Oak Prestige (no VAT)"
                    sublabel="Unlimited scanning included"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 4. Ivory — Pricing */}
        <Section id="pricing" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Simple annual pricing"
              title="One price for the year. No VAT, no per-letter fees."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <CardTitle>Virtual Business Address</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £150/year
                    </span>
                    <CardDescription>
                      For trading correspondence and your public address.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "124 City Road, London EC1V 2NX",
                        "Unlimited mail scanning and emailing",
                        "Small parcels accepted",
                        "Originals & bank cards sent worldwide",
                        "Use on your website, invoices & contracts",
                      ].map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 font-body text-body-sm"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                      Get Virtual Address · £150
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <Badge variant="forest" className="w-fit">
                      Best value · Save £25
                    </Badge>
                    <CardTitle>Complete London Address Bundle</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £219/year
                    </span>
                    <CardDescription>
                      All three London addresses for one UK Ltd (incl. 1 director).
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Registered office (Companies House & HMRC)",
                        "Director service address for 1 director",
                        "Virtual business address (unlimited scans)",
                        "Small parcels received & forwarded worldwide",
                        "One annual payment, one point of contact",
                      ].map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 font-body text-body-sm"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Seven Oak Prestige team, I would like the Complete London Address Bundle (£219/year)."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Complete Bundle · £219
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 5. White — Use it for / Not included + Who it is for */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Clear rules, no surprises"
              title="What your London business address is for."
            />
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
                <img
                  src="/assets/address-virtual-1280.webp"
                  srcSet="/assets/address-virtual-640.webp 640w, /assets/address-virtual-1280.webp 1280w"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  alt="Modern London business address interior at 124 City Road, EC1V 2NX"
                  className="h-full min-h-[260px] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-5">
                <MailScanAnimation locale="en" mode="business" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>Use it for</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Your website and email signature",
                      "Invoices, quotes and contracts",
                      "Letterheads and business cards",
                      "Supplier and customer correspondence",
                      "Receiving small parcels",
                    ].map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 font-body text-body-sm"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card variant="ivory">
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>Not included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Your company’s registered office",
                      "Directors’ service address",
                      "A residential or personal address",
                      "Walk-in visits, meetings or office space",
                      "Automatic bank or Google Business verification",
                    ].map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 font-body text-body-sm text-muted-foreground"
                      >
                        <XCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Globe2,
                  title: "Founders abroad",
                  desc: "Run your UK company from anywhere and read mail the day it is scanned.",
                },
                {
                  icon: Home,
                  title: "Home-based founders",
                  desc: "Keep your home private while presenting a credible London address.",
                },
                {
                  icon: ShoppingBag,
                  title: "E-commerce sellers",
                  desc: "A UK address for your store, returns mail and marketplace profiles.",
                },
                {
                  icon: Briefcase,
                  title: "Consultants & agencies",
                  desc: "An EC1V address on proposals and contracts without renting office space.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
                  <CardHeader className="gap-gutter-sm">
                    <BrandIcon icon={item.icon} framed size="sm" />
                    <CardTitle className="text-title-md">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {item.desc}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="ivory" divider />

        {/* 6. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Virtual business address: your questions answered.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on unlimited scanning, parcels, forwarding and
                  renewals.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Ask your question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 7. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Your London address, ready today.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £150 a year, every letter scanned and emailed, no VAT added.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Get my London address
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_VBA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Ask us on WhatsApp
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
