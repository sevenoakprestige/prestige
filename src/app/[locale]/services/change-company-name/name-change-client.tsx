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
  FileSignature,
  Landmark,
  MessageCircle,
  RefreshCw,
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
import { FilingStampAnimation } from "@/components/ds/TrustAnimations";
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import { buildWhatsAppUrl } from "@/components/home/home-data";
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
  AFTER_CHANGE_ITEMS,
  COMPARISON_ROWS,
  GOOGLE_REVIEWS_URL,
  HERO_BENEFITS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_ITEMS,
  NAME_CHANGE_FAQS,
  NAME_CHANGE_PAGE_URL,
  NAME_CHANGE_PRICE,
  NAME_CHANGE_REVIEWS,
  NAME_CHANGE_RULES,
  NOT_INCLUDED_ITEMS,
  WHY_CHANGE_REASONS,
} from "./name-change-data";

const WA_CHANGE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like to change my UK company name.\nCurrent company name: \nCompany number: \nProposed new name: "
);

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "UK Company Name Change Service",
      serviceType: "Change of UK limited company name (NM01)",
      url: NAME_CHANGE_PAGE_URL,
      description:
        "Change your UK limited company name for £100, Companies House fee included. Name check, special resolution, board minutes, NM01 filing and change of name certificate.",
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
        price: String(NAME_CHANGE_PRICE),
        priceCurrency: "GBP",
        url: NAME_CHANGE_PAGE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: NAME_CHANGE_FAQS.map((f) => ({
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

export default function CompanyNameChangeClient() {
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
              { label: "Company Name Change" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Company name change · Companies House NM01
                </span>
                <Heading as="h1" variant="display-md">
                  Change your UK company name.{" "}
                  <span className="text-primary">£100, all included.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  A new name, the same company. We check availability, draft the{" "}
                  <strong className="font-label text-foreground">
                    special resolution and board minutes
                  </strong>
                  , file form{" "}
                  <strong className="font-label text-foreground">NM01</strong>{" "}
                  with Companies House, and send your new certificate. Your
                  company number stays the same.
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
                  <a href={WA_CHANGE} target="_blank" rel="noopener noreferrer">
                    <span>Change my company name</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_CHANGE} target="_blank" rel="noopener noreferrer">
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

            {/* White card inside Forest hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Fixed all-in fee</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Company name change
                  </CardTitle>
                  <CardDescription>
                    For any UK private limited company
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between rounded-md border border-border bg-secondary px-gutter-md py-3 font-mono text-mono-sm">
                    <span className="text-muted-foreground line-through">
                      OLD NAME LTD
                    </span>
                    <ArrowRight
                      strokeWidth={1.75}
                      className="size-4 text-primary"
                    />
                    <span className="font-semibold text-primary">
                      NEW NAME LTD
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2.5">
                    {INCLUDED_ITEMS.map((item) => (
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
                      £{NAME_CHANGE_PRICE}
                    </span>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={WA_CHANGE}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Change my company name
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text
                    variant="body-sm"
                    muted
                    className="text-center"
                  >
                    No VAT added · Same company number · Secure checkout
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£100 total" label="Companies House fee included" />
            <Metric value="Same number" label="Only the company name changes" />
            <Metric value="Any UK Ltd" label="Formed with us or elsewhere" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Why companies change their name */}
        <Section id="why" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Why companies change their name"
              title="The name should fit the business."
              description="Whatever sparked the change, the statutory process is straightforward when handled properly."
            />
            <FilingStampAnimation locale="en" variant="name" />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHANGE_REASONS.map((reason, idx) => {
                const Icon = [RefreshCw, FileSignature, Building2, Landmark][
                  idx
                ];
                return (
                  <Card key={reason.title} className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed />
                      <CardTitle className="text-title-md">
                        {reason.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {reason.description}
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
              title="What to know before you change your name."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {NAME_CHANGE_RULES.map((rule) => (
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

        {/* 5. White — Comparison Table */}
        <Section id="compare" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Compare"
              title="One price, nothing added at checkout."
              description="Based on typical public offers from UK online providers. Services and fees vary."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                    <TableHead>Many online providers</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        <span className="inline-flex items-center gap-2">
                          <Check strokeWidth={1.75} className="size-4 text-primary" />
                          {row.sevenOak}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.others}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — How it works */}
        <Section id="how-it-works" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="Your new name in four steps."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_STEPS.map((item) => (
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
          </div>
        </Section>

        {/* 7. White — Scope */}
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

        {/* 8. Ivory — After the change */}
        <Section id="after-change" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="After the change"
              title="Who to tell once your name changes."
              description="Your certificate is the start. Our checklist walks you through each update below."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {AFTER_CHANGE_ITEMS.map((item) => (
                <Card key={item.title} className="h-full">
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
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Text variant="body-sm" muted>
                Need a London address or a brand-new company for your rebrand?
              </Text>
              <Button asChild variant="outline" size="sm">
                <Link href="/services/registered-office-service">
                  Registered office
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/services/uk-company-formation-for-non-residents">
                  Company formation
                </Link>
              </Button>
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 10. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Changing your company name: your questions.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on fees, resolutions, form NM01 and timelines.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {NAME_CHANGE_FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_CHANGE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Ask your question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 11. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Ready for your new company name?
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £100, Companies House fee included. Tell us the name you want and
              we’ll check it before anything is filed.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WA_CHANGE} target="_blank" rel="noopener noreferrer">
                  Change my company name · £100
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_CHANGE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Message us on WhatsApp
                </a>
              </Button>
            </div>
            <Text variant="body-sm" muted>
              Companies House decides whether to accept the new name and how
              long processing takes. Read our{" "}
              <Link
                href="/refund"
                className="underline underline-offset-4 hover:text-foreground"
              >
                refund policy
              </Link>
              .
            </Text>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
