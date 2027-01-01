"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Globe2,
  MessageCircle,
  ShieldCheck,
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PAGE_URL = "https://www.sevenoakprestige.com/services/buy-shelf-company-uk";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_BASE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like to see available UK shelf companies."
);

const YEARS = [
  "2026",
  "2025",
  "2024",
  "2023",
  "2020 to 2022",
  "2015 to 2019",
  "Before 2015",
] as const;

const TYPES = ["Dormant", "VAT-registered", "VAT & EORI"] as const;

const FAQS = [
  {
    q: "What is a shelf company?",
    a: "A UK limited company incorporated in the past and kept dormant until a buyer takes it over. It keeps its company number and original incorporation date.",
  },
  {
    q: "Are shelf companies legal in the UK?",
    a: "Yes. It is a standard share transfer. The new director and owner (PSC) are filed with Companies House and both complete identity verification.",
  },
  {
    q: "How much does a UK shelf company cost?",
    a: "Pricing depends on incorporation year and whether VAT or EORI is included. Older companies cost more — send us your preferred year and type for a fixed quote.",
  },
  {
    q: "How long does the transfer take?",
    a: "Usually 1 to 2 working days once your identity and compliance checks pass.",
  },
  {
    q: "Does the company have any debts or trading history?",
    a: "No. Every company is checked for filings, charges, CCJs and tax status, and the seller confirms in writing that it has never traded.",
  },
  {
    q: "Can I change the company name?",
    a: "Yes. You keep the company number and incorporation date. Our company name change add-on is £100, Companies House fee included.",
  },
  {
    q: "Does a shelf company come with a bank account?",
    a: "No — banks re-check every new owner. We help you apply through our Banking Readiness Assessment (£300).",
  },
  {
    q: "Can I use a UK shelf company for a Saudi MISA licence?",
    a: "Yes, many Saudi founders do. We supply companies over one year old with filed accounts and can arrange apostille on request.",
  },
] as const;

export default function BuyShelfCompanyPageEn() {
  const [year, setYear] = React.useState<string>("2024");
  const [type, setType] = React.useState<string>("Dormant");

  const quoteWaUrl = buildWhatsAppUrl(
    `Hello Seven Oak Prestige team, I would like a quote for a UK shelf company.\nPreferred year: ${year}\nType: ${type}`
  );

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "UK Shelf Companies for Sale",
        serviceType: "Ready-made dormant, VAT and EORI UK limited companies",
        url: PAGE_URL,
        description:
          "Buy a never-traded UK shelf company: aged dormant, VAT-registered, or VAT & EORI ready. Checked before transfer with a London registered office included.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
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
              { label: "Buy a UK Shelf Company" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">Ready-made UK companies</span>
                <Heading as="h1" variant="display-md">
                  UK shelf companies for sale.{" "}
                  <span className="text-gold">Aged, VAT and EORI ready.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  An established company, transferred into your name. Never
                  traded, fully checked before transfer, and supplied with a
                  London registered office for 12 months.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {[
                  "Never traded, filings up to date",
                  "Checked for charges and CCJs",
                  "VAT and EORI options available",
                  "London registered office included",
                  "MISA licence friendly (1+ yr old)",
                  "No UK visit needed",
                ].map((item) => (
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
                  <a href={quoteWaUrl} target="_blank" rel="noopener noreferrer">
                    <span>Choose your company</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Message us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Year/Type Selector Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Request availability</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Which incorporation year do you need?
                  </CardTitle>
                  <CardDescription>
                    We reply with available companies and an exact fixed price.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      Incorporation year
                    </Text>
                    <RadioGroup
                      value={year}
                      onValueChange={setYear}
                      className="grid grid-cols-2 gap-2"
                    >
                      {YEARS.map((y) => (
                        <label
                          key={y}
                          className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 font-mono text-mono-sm"
                        >
                          <RadioGroupItem value={y} />
                          <span>{y}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      Company type
                    </Text>
                    <RadioGroup
                      value={type}
                      onValueChange={setType}
                      className="flex flex-wrap gap-gutter-md"
                    >
                      {TYPES.map((t) => (
                        <label
                          key={t}
                          className="flex cursor-pointer items-center gap-2 font-body text-body-sm"
                        >
                          <RadioGroupItem value={t} />
                          <span>{t}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <Separator />

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={quoteWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      See available {year} companies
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
            <Metric value="Tailored" label="Quoted by year and type" />
            <Metric value="Never traded" label="Checked before transfer" />
            <Metric value="Worldwide" label="Buy remotely from abroad" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Three packages */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Packages"
              title="Three ways to start with an established company."
              description="Every company is never-traded, checked before transfer and includes a London registered office for 12 months."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {[
                {
                  title: "Dormant aged company",
                  badge: null as string | null,
                  features: [
                    "Never traded, dormant accounts filed",
                    "Share transfer and new director appointed",
                    "London registered office for 12 months",
                    "Digital document pack",
                  ],
                },
                {
                  title: "VAT-registered company",
                  badge: "Most requested",
                  features: [
                    "Everything in Dormant",
                    "Active UK VAT number",
                    "HMRC notified of new owner and director",
                    "Corporation Tax reference (UTR)",
                  ],
                },
                {
                  title: "VAT & EORI company",
                  badge: null as string | null,
                  features: [
                    "Everything in VAT-registered",
                    "Active GB EORI number",
                    "Ready for customs declarations",
                    "Guidance for your freight forwarder",
                  ],
                },
              ].map((pkg) => (
                <Card
                  key={pkg.title}
                  variant={pkg.badge ? "selected" : "elevated"}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                      {pkg.badge && (
                        <Badge variant="forest" className="w-fit">
                          {pkg.badge}
                        </Badge>
                      )}
                      <CardTitle>{pkg.title}</CardTitle>
                      <Text as="span" variant="mono-md" className="text-primary">
                        Price on request
                      </Text>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2.5">
                        {pkg.features.map((f) => (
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
                    <Button
                      asChild
                      variant={pkg.badge ? "default" : "outline"}
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Seven Oak Prestige team, I would like a quote for a ${pkg.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Request a quote
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Shelf vs New + MISA */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Shelf company or new company?</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Feature</TableHead>
                      <TableHead className="text-primary">Shelf</TableHead>
                      <TableHead>New</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      ["Incorporation date", "Years in the past", "Today"],
                      ["Company number", "Already issued", "After filing"],
                      ["VAT number", "Available", "Apply after"],
                      ["GB EORI number", "Available", "Apply after"],
                      ["Trading history", "None", "None"],
                    ].map(([f, s, n]) => (
                      <TableRow key={f}>
                        <TableCell className="font-label text-label-sm">
                          {f}
                        </TableCell>
                        <TableCell className="font-label text-label-sm text-primary">
                          {s}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {n}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={Globe2} framed size="sm" />
                  <CardTitle>Saudi Arabia · MISA licence</CardTitle>
                </div>
                <CardDescription>
                  Many Saudi founders buy an older UK company for a MISA
                  investment licence.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <ul className="flex flex-col gap-2.5">
                  {[
                    "More than 1 year old with accounts already filed",
                    "Certificate, articles, registers and share certificate included",
                    "Apostille available on request for embassy legalisation",
                    "Tell us if your adviser needs audited accounts",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-body-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. White — Scope & Post-transfer costs */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Scope & ongoing costs"
              title="What’s included, and what isn’t."
            />
            <img
              src="/assets/shelf-hero-1280.webp"
              srcSet="/assets/shelf-hero-640.webp 640w, /assets/shelf-hero-1280.webp 1280w"
              sizes="100vw"
              alt="Ready-made UK shelf company documents and corporate office setting in London"
              className="aspect-[21/9] max-h-[300px] w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <BrandIcon icon={ShieldCheck} framed size="sm" />
                    <CardTitle>Included in every company</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Checks before transfer: filings, charges, CCJs and tax status",
                      "Stock transfer form, updated register and share certificate",
                      "New director appointed & PSC filed at Companies House",
                      "Seller’s written confirmation it has never traded",
                      "London registered office for 12 months",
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
                  <div className="flex items-center gap-gutter-sm">
                    <FileCheck2 className="size-5 text-muted-foreground" />
                    <CardTitle>Not included</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Bank account (banks re-check every new owner)",
                      "Identity verification (£74 per person)",
                      "Apostille or legalised documents (quoted separately)",
                      "Company name change (£100 add-on)",
                      "Ongoing accounts: dormant £249/yr, trading £699/yr, VAT £119/qtr",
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
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 6. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  UK shelf companies: your questions.
                </Heading>
                <Text variant="body-md" muted>
                  Answers on legality, transfers, Stamp Duty, MISA and banking.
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
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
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
              Start with a company that already has a history on the register.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Tell us the year and type you need. We reply with available
              companies and an exact fixed price.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={quoteWaUrl} target="_blank" rel="noopener noreferrer">
                  Choose your company
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Message us on WhatsApp
                </a>
              </Button>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-2 font-body text-body-sm text-ivory/80 hover:text-foreground"
            >
              <GoogleLogo className="size-4" />
              <span className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </span>
              <span>Verified client reviews on Google</span>
              <ArrowUpRight className="size-4 text-primary" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
