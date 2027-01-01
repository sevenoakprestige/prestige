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
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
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
import { CrossBorderFlowAnimation } from "@/components/ds/TrustAnimations";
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
  HERO_BENEFITS,
  HMRC_CHECKLIST,
  HOW_IT_WORKS,
  INCLUDED_ITEMS,
  NOT_INCLUDED_ITEMS,
  OVERSEAS_VAT_FAQS,
  OVERSEAS_VAT_PAGE_URL,
  PRICING_PACKAGES,
  RULES_ONE_MINUTE,
  TYPICAL_CASES,
  VAT_VS_EORI,
  WHO_FOR,
} from "./overseas-vat-data";

const WA_BASE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I need UK VAT and/or EORI registration for my overseas company."
);

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "UK VAT & EORI Registration for Overseas Companies",
      serviceType: "NETP UK VAT and GB EORI registration",
      url: OVERSEAS_VAT_PAGE_URL,
      description:
        "UK VAT and GB EORI registration for non-UK companies (NETP) with no UK company needed. Fixed fees: VAT £499, EORI £149, bundle £599.",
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
        price: "499",
        priceCurrency: "GBP",
        url: OVERSEAS_VAT_PAGE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: OVERSEAS_VAT_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ];
}

export default function OverseasVatClient() {
  const schemas = React.useMemo(() => buildSchemas(), []);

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
              { label: "UK VAT & EORI for Overseas Companies" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  No UK company needed · NETP · VAT & GB EORI
                </span>
                <Heading as="h1" variant="display-md">
                  UK VAT & EORI registration{" "}
                  <span className="text-primary">for overseas companies.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Importing goods or selling from UK stock? Register your
                  existing company in its own name. We handle both HMRC
                  applications, follow-up questions and{" "}
                  <strong className="font-label text-foreground">
                    postponed VAT accounting
                  </strong>{" "}
                  setup.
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
                    <span>See prices and start</span>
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

              <div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rated Excellent on Google, read our reviews"
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-foreground transition-colors duration-state-change hover:border-primary/30"
                >
                  <GoogleLogo className="size-5" />
                  <span className="font-label text-label-md font-semibold">
                    Excellent
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-0.5 text-primary"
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
                    className="size-4 text-primary"
                  />
                </a>
              </div>
            </div>

            {/* White bundle card inside Forest hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow">Recommended bundle</span>
                    <Badge variant="forest">Save £49</Badge>
                  </div>
                  <CardTitle className="font-headline text-headline-sm">
                    UK VAT & EORI package
                  </CardTitle>
                  <CardDescription>
                    For companies based outside the UK
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Overseas company eligibility check",
                      "UK VAT registration",
                      "GB EORI registration (if eligible)",
                      "HMRC follow-up questions handled",
                      "Postponed VAT accounting setup guide",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-3 border-b border-border pb-2 font-body text-body-sm last:border-b-0 last:pb-0"
                      >
                        <span className="text-foreground">{item}</span>
                        <Badge variant="forest" className="shrink-0">
                          Included
                        </Badge>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="flex items-baseline justify-between">
                    <Text as="span" variant="label-md" muted>
                      Total one-off fee
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £599
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Seven Oak Prestige team, I would like the £599 UK VAT & EORI package for my overseas company."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start my registration
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Only need one? VAT £499 or EORI £149.
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£0 threshold" label="For overseas sellers in the UK" />
            <Metric value="30 days" label="To register from first UK sale" />
            <Metric value="No UK Ltd" label="Use your existing company" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Who this is for */}
        <Section id="who-for" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Who this is for"
              title="You sell goods in the UK. Your company is based abroad."
              description="Built for businesses registered in the EU, China, Türkiye, the US, the Middle East or anywhere else with no UK establishment."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {WHO_FOR.map((item, idx) => {
                const Icon = [Package, ShoppingBag, Truck, Building2][idx];
                return (
                  <Card key={item.title} className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed />
                      <CardTitle className="text-title-md">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {item.description}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Rules in one minute */}
        <Section id="rules" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="The rules in one minute"
              title="What every overseas seller should know."
              description="HMRC refers to a business with no UK establishment as a non-established taxable person (NETP)."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {RULES_ONE_MINUTE.map((rule) => (
                <Card key={rule.title} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{rule.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {rule.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — VAT vs EORI table */}
        <Section id="compare" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="VAT or EORI?"
              title="Two numbers, two different jobs."
              description="Most overseas companies that import and sell goods in the UK need both."
            />
            <CrossBorderFlowAnimation locale="en" variant="overseas" />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead className="text-primary">
                      UK VAT number
                    </TableHead>
                    <TableHead>GB EORI number</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {VAT_VS_EORI.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-mono text-mono-sm text-primary">
                        {row.vat}
                      </TableCell>
                      <TableCell className="font-mono text-mono-sm text-foreground">
                        {row.eori}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Typical cases */}
        <Section id="cases" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Typical cases"
              title="What overseas businesses usually need."
              description="Illustrative scenarios — every business is checked individually."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {TYPICAL_CASES.map((c) => (
                <Card key={c.title}>
                  <CardHeader className="gap-gutter-xs">
                    <div className="flex items-center gap-gutter-sm">
                      <BrandIcon icon={Globe2} framed size="sm" />
                      <CardTitle className="text-title-md">{c.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    <Text variant="body-sm" muted>
                      {c.setup}
                    </Text>
                    <Text variant="body-sm">
                      <strong className="font-label">Usually needs:</strong>{" "}
                      {c.need}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 7. White — Pricing packages */}
        <Section id="pricing" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Fixed fees"
              title="Choose your registration."
              description="One-off fixed fees shown upfront. Full refund if your case does not pass our compliance check."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {PRICING_PACKAGES.map((pkg) => {
                const isBundle = pkg.id === "bundle";
                return (
                  <Card
                    key={pkg.id}
                    variant={isBundle ? "selected" : "elevated"}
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
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                            {pkg.price}
                          </span>
                          <Text as="span" variant="body-sm" muted>
                            one-off
                          </Text>
                        </div>
                        <CardDescription>{pkg.summary}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="flex flex-col gap-2.5">
                          {pkg.features.map((f) => (
                            <li
                              key={f}
                              className="flex items-start gap-2 font-body text-body-sm text-foreground"
                            >
                              <Check
                                strokeWidth={1.75}
                                className="mt-0.5 size-4 shrink-0 text-primary"
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </div>
                    <CardFooter>
                      <Button
                        asChild
                        variant={isBundle ? "default" : "outline"}
                        size="lg"
                        className="w-full"
                      >
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Seven Oak Prestige team, I would like the ${pkg.title} (${pkg.price}) for my overseas company.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {pkg.cta}
                          <ArrowRight strokeWidth={1.75} />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 8. Ivory — How it works & HMRC Checklist */}
        <Section id="how-it-works" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="From payment to registration numbers."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((item) => (
                <Card key={item.step} className="h-full">
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {item.step}
                    </Badge>
                    <CardTitle className="text-title-md">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {item.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>

            <SectionHeader
              eyebrow="What to have ready"
              title="The information HMRC asks for."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {HMRC_CHECKLIST.map((item) => (
                <Card key={item.title}>
                  <CardHeader>
                    <CardTitle className="text-title-md">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {item.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 9. White — Scope */}
        <Section id="scope" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Scope"
              title="What’s included, and what isn’t."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <BrandIcon icon={ShieldCheck} framed size="sm" />
                    <CardTitle>Included</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {INCLUDED_ITEMS.map((item) => (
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
                </CardContent>
              </Card>
              <Card variant="ivory">
                <CardHeader className="border-b border-border pb-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <FileCheck2
                      strokeWidth={1.75}
                      className="size-5 text-muted-foreground"
                    />
                    <CardTitle>Not included</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {NOT_INCLUDED_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-body-sm text-muted-foreground"
                      >
                        <XCircle
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 10. Ivory — After registration */}
        <Section id="after" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="After registration"
              title="Stay compliant once you’re registered."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Quarterly VAT returns",
                  desc: "Filed on time using Making Tax Digital software.",
                },
                {
                  title: "Import VAT reconciliation",
                  desc: "Postponed VAT statements matched cleanly to your returns.",
                },
                {
                  title: "Commodity codes & duty",
                  desc: "Verified 8/10-digit UK tariff codes for your shipments.",
                  href: "/services/commodity-code-classification",
                },
                {
                  title: "Updates & deregistration",
                  desc: "Notify HMRC of changes or close your VAT number cleanly.",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader>
                      <CardTitle className="text-title-md">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {item.desc}
                      </Text>
                    </CardContent>
                  </div>
                  {item.href && (
                    <CardFooter>
                      <Button asChild variant="outline" size="sm">
                        <Link href={item.href}>
                          Learn more
                          <ArrowRight strokeWidth={1.75} />
                        </Link>
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 11. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  UK VAT and EORI for overseas companies: your questions.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on NETP rules, thresholds, Amazon FBA, Shopify
                  and postponed VAT accounting.
                </Text>
                <Text variant="body-sm" muted className="pt-2">
                  Seven Oak Prestige prepares and manages your registration
                  applications. HMRC alone decides whether to register your
                  business and how long it takes. Not tax or customs advice for
                  your specific transactions.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {OVERSEAS_VAT_FAQS.map((faq, idx) => (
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

        {/* 12. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Sell in the UK with the right numbers from day one.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              VAT £499, EORI £149, or £599 for both together. Tell us what you
              sell and where your stock is stored.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  See prices and start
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
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
