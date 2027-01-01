"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  LockKeyhole,
  Mail,
  MessageCircle,
  ShieldCheck,
  UserRound,
  X,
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

export interface DirectorServiceAddressContent {
  lang: "en" | "fr";
  url: string;
  stripeUrl: string;
  emailHref: string;
  whatsappHref: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  breadcrumbCurrent: string;
  servicesHref: string;
  homeHref: string;
  termsHref: string;
  refundHref: string;
  registeredOfficeHref: string;
  virtualAddressHref: string;
  directorAddressHref: string;
  formationHref: string;
  idvHref: string;
  blogPrefix: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  lead: string;
  priceAmount: string;
  priceSuffix: string;
  priceNote: string;
  ctaOrder: string;
  ctaWhatsApp: string;
  ctaEmail: string;
  orderDisclaimer: string;
  termsBefore: string;
  termsLink: string;
  termsMid: string;
  refundLink: string;
  termsAfter: string;
  roleCardEyebrow: string;
  roleCardTitle: string;
  roleCardSub: string;
  roleCompareCta: string;
  diagramTitle: string;
  diagramSub: string;
  diagramPublicLabel: string;
  diagramPublicTitle: string;
  diagramPublicDesc: string;
  diagramPrivateLabel: string;
  diagramPrivateTitle: string;
  diagramPrivateDesc: string;
  diagramFootnote: string;
  photoAlt: string;
  photoCaption: string;
  practicalEyebrow: string;
  practicalTitle: string;
  practicalChecks: { title: string; text: string }[];
  guidanceTitle: string;
  guidanceLinks: { label: string; href: string }[];
  scopeEyebrow: string;
  scopeTitle: string;
  scopeIntro: string;
  includedTitle: string;
  receives: { title: string; text: string }[];
  excludedTitle: string;
  excludes: string[];
  excludedNote: string;
  useCasesEyebrow: string;
  useCasesTitle: string;
  useCases: { title: string; text: string }[];
  stepsEyebrow: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  compareEyebrow: string;
  compareTitle: string;
  compareHeaders: {
    distinction: string;
    ro: string;
    vba: string;
    dsa: string;
  };
  compareRows: {
    label: string;
    ro: string;
    vba: string;
    dsa: string;
    mono?: boolean;
  }[];
  compareSpanLabel: string;
  compareSpanText: string;
  compareFootnote: string;
  faqTitle: string;
  faqCta: string;
  faqs: { q: string; a: string }[];
  relatedEyebrow: string;
  relatedTitle: string;
  relatedCards: {
    title: string;
    body: string;
    cta: string;
    href: string;
  }[];
  relatedLinksLabel: string;
  relatedLinks: { label: string; href: string }[];
  closingEyebrow: string;
  closingTitle: string;
  closingBody: string;
  closingSecurityNote: string;
  jsonLd: Record<string, unknown>;
}

export function DirectorServiceAddressView({
  content: c,
}: {
  content: DirectorServiceAddressContent;
}) {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(c.jsonLd) }}
      />

      <main id="main-content">
        {/* 1. Forest Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: c.breadcrumbHome, href: c.homeHref },
              { label: c.breadcrumbServices, href: c.servicesHref },
              { label: c.breadcrumbCurrent },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <span className="eyebrow">{c.eyebrow}</span>
              <Heading as="h1" variant="display-md">
                {c.h1}{" "}
                <span className="text-gold">{c.h1Accent}</span>
              </Heading>
              <Text variant="body-lg" muted prose>
                {c.lead}
              </Text>

              <div className="flex flex-wrap items-baseline gap-2 pt-1">
                <span className="font-mono text-headline-lg font-semibold tabular-nums text-white">
                  {c.priceAmount}
                </span>
                <span className="font-body text-body-md text-white/75">
                  {c.priceSuffix}
                </span>
              </div>
              <Text variant="body-sm" muted className="max-w-xl">
                {c.priceNote}
              </Text>

              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <Button asChild size="lg">
                  <a href={c.stripeUrl} target="_blank" rel="noopener noreferrer">
                    <CreditCard strokeWidth={1.75} />
                    <span>{c.ctaOrder}</span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>{c.ctaWhatsApp}</span>
                  </a>
                </Button>
                <Button asChild variant="ghost" size="lg" className="text-white hover:bg-white/10 hover:text-white">
                  <a href={c.emailHref}>
                    <Mail strokeWidth={1.75} />
                    <span>{c.ctaEmail}</span>
                  </a>
                </Button>
              </div>

              <div className="flex flex-col gap-1 pt-2 font-body text-caption text-white/70">
                <p>{c.orderDisclaimer}</p>
                <p>
                  {c.termsBefore}{" "}
                  <Link
                    href={c.termsHref}
                    className="underline underline-offset-4 hover:text-white transition-colors"
                  >
                    {c.termsLink}
                  </Link>{" "}
                  {c.termsMid}{" "}
                  <Link
                    href={c.refundHref}
                    className="underline underline-offset-4 hover:text-white transition-colors"
                  >
                    {c.refundLink}
                  </Link>
                  {c.termsAfter}
                </p>
              </div>
            </div>

            {/* White Two-Record Role Preview Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow">{c.roleCardEyebrow}</span>
                    <Badge variant="forest">03</Badge>
                  </div>
                  <CardTitle className="font-headline text-headline-sm">
                    {c.roleCardTitle}
                  </CardTitle>
                  <CardDescription>{c.roleCardSub}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-sm">
                  <div className="rounded-md border border-border bg-secondary p-gutter-md">
                    <div className="flex items-center gap-2">
                      <UserRound strokeWidth={1.75} className="size-4 text-primary" />
                      <Text as="span" variant="label-sm" className="text-primary">
                        {c.diagramPublicLabel}
                      </Text>
                    </div>
                    <Text as="p" variant="label-md" className="mt-1">
                      {c.diagramPublicTitle}
                    </Text>
                    <Text as="p" variant="body-sm" muted>
                      {c.diagramPublicDesc}
                    </Text>
                  </div>

                  <div className="rounded-md border border-border bg-card p-gutter-md">
                    <div className="flex items-center gap-2">
                      <LockKeyhole strokeWidth={1.75} className="size-4 text-primary" />
                      <Text as="span" variant="label-sm" className="text-primary">
                        {c.diagramPrivateLabel}
                      </Text>
                    </div>
                    <Text as="p" variant="label-md" className="mt-1">
                      {c.diagramPrivateTitle}
                    </Text>
                    <Text as="p" variant="body-sm" muted>
                      {c.diagramPrivateDesc}
                    </Text>
                  </div>

                  <div className="flex items-start gap-2 pt-1 text-caption text-muted-foreground">
                    <ShieldCheck strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{c.diagramFootnote}</span>
                  </div>

                  <Separator />

                  <Button asChild variant="outline" size="sm" className="w-full justify-between">
                    <a href="#compare">
                      <span>{c.roleCompareCta}</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory — Photo Banner */}
        <Section surface="ivory" className="py-10 md:py-14">
          <Card className="overflow-hidden p-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr]">
              <picture>
                <source
                  srcSet="/assets/address-director-1280.webp"
                  media="(min-width: 641px)"
                />
                <img
                  src="/assets/address-director-640.webp"
                  alt={c.photoAlt}
                  width={1280}
                  height={730}
                  loading="lazy"
                  className="aspect-[16/9] h-full w-full object-cover"
                />
              </picture>
              <div className="flex flex-col justify-center gap-gutter-sm p-gutter-lg sm:p-gutter-xl">
                <span className="eyebrow">{c.diagramTitle}</span>
                <Heading as="h2" variant="headline-sm">
                  {c.photoCaption}
                </Heading>
                <Text variant="body-sm" muted>
                  {c.diagramSub}
                </Text>
              </div>
            </div>
          </Card>
        </Section>

        {/* 3. White — Privacy in Practice */}
        <Section surface="white" divider>
          <SectionHeader eyebrow={c.practicalEyebrow} title={c.practicalTitle} />

          <div className="mt-gutter-lg grid grid-cols-1 gap-gutter-md md:grid-cols-2">
            {c.practicalChecks.map((item, i) => (
              <Card key={item.title} className="h-full">
                <CardHeader className="gap-gutter-xs">
                  <span className="font-mono text-mono-sm font-semibold text-primary">
                    0{i + 1}
                  </span>
                  <CardTitle className="font-headline text-headline-sm">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Text variant="body-sm" muted>
                    {item.text}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-gutter-lg rounded-md border border-border bg-secondary p-gutter-md">
            <Text as="p" variant="label-sm" className="mb-2 text-primary">
              {c.guidanceTitle}
            </Text>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-gutter-lg">
              {c.guidanceLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight strokeWidth={1.75} className="size-3.5 shrink-0 text-primary" />
                </a>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Scope (Included vs Excluded) */}
        <Section surface="ivory" divider>
          <SectionHeader
            eyebrow={c.scopeEyebrow}
            title={c.scopeTitle}
            description={c.scopeIntro}
          />

          <div className="mt-gutter-lg grid grid-cols-1 gap-gutter-lg lg:grid-cols-[1.5fr_1fr]">
            <Card>
              <CardHeader className="gap-gutter-xs">
                <CardTitle>{c.includedTitle}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col divide-y divide-border">
                {c.receives.map((item) => (
                  <div key={item.title} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <div>
                      <Text as="p" variant="label-md">
                        {item.title}
                      </Text>
                      <Text as="p" variant="body-sm" muted className="mt-1">
                        {item.text}
                      </Text>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <CardTitle>{c.excludedTitle}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-gutter-md">
                <ul className="flex flex-col gap-3">
                  {c.excludes.map((text) => (
                    <li
                      key={text}
                      className="flex items-start gap-2.5 font-body text-body-sm text-muted-foreground"
                    >
                      <X
                        strokeWidth={1.75}
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <Text variant="body-sm" muted>
                  {c.excludedNote}
                </Text>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. White — Use Cases */}
        <Section surface="white" divider>
          <SectionHeader eyebrow={c.useCasesEyebrow} title={c.useCasesTitle} />

          <div className="mt-gutter-lg grid grid-cols-1 gap-gutter-md md:grid-cols-3">
            {c.useCases.map((item, i) => (
              <Card key={item.title} className="h-full">
                <CardHeader className="gap-gutter-xs">
                  <span className="font-mono text-mono-sm font-semibold text-primary">
                    0{i + 1}
                  </span>
                  <CardTitle className="font-headline text-headline-sm">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Text variant="body-sm" muted>
                    {item.text}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* 6. Ivory — How It Works */}
        <Section surface="ivory" divider>
          <SectionHeader eyebrow={c.stepsEyebrow} title={c.stepsTitle} />

          <ol className="mt-gutter-lg grid grid-cols-1 gap-gutter-md md:grid-cols-2">
            {c.steps.map((step, i) => (
              <li key={step.title}>
                <Card className="h-full">
                  <CardContent className="flex items-start gap-gutter-md p-gutter-lg">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-secondary font-mono text-mono-sm font-semibold text-primary">
                      0{i + 1}
                    </span>
                    <div>
                      <Text as="p" variant="label-lg">
                        {step.title}
                      </Text>
                      <Text as="p" variant="body-sm" muted className="mt-1.5">
                        {step.text}
                      </Text>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        {/* 7. White — Comparison Table */}
        <Section id="compare" surface="white" divider className="scroll-mt-24">
          <SectionHeader eyebrow={c.compareEyebrow} title={c.compareTitle} />

          <Card className="mt-gutter-lg overflow-hidden p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/60">
                  <TableHead>{c.compareHeaders.distinction}</TableHead>
                  <TableHead>
                    <Link
                      href={c.registeredOfficeHref}
                      className="inline-flex items-center gap-1 hover:text-primary hover:underline"
                    >
                      <span>{c.compareHeaders.ro}</span>
                      <ArrowUpRight strokeWidth={1.75} className="size-3.5 text-primary" />
                    </Link>
                  </TableHead>
                  <TableHead>
                    <Link
                      href={c.virtualAddressHref}
                      className="inline-flex items-center gap-1 hover:text-primary hover:underline"
                    >
                      <span>{c.compareHeaders.vba}</span>
                      <ArrowUpRight strokeWidth={1.75} className="size-3.5 text-primary" />
                    </Link>
                  </TableHead>
                  <TableHead className="bg-primary/5 text-primary">
                    {c.compareHeaders.dsa}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {c.compareRows.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell className="font-label text-label-md">
                      {row.label}
                    </TableCell>
                    <TableCell
                      className={
                        row.mono
                          ? "font-mono text-mono-sm font-semibold tabular-nums text-primary"
                          : "text-muted-foreground"
                      }
                    >
                      {row.ro}
                    </TableCell>
                    <TableCell
                      className={
                        row.mono
                          ? "font-mono text-mono-sm font-semibold tabular-nums text-primary"
                          : "text-muted-foreground"
                      }
                    >
                      {row.vba}
                    </TableCell>
                    <TableCell
                      className={
                        row.mono
                          ? "bg-primary/5 font-mono text-mono-sm font-semibold tabular-nums text-primary"
                          : "bg-primary/5 font-medium text-foreground"
                      }
                    >
                      {row.dsa}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell className="font-label text-label-md">
                    {c.compareSpanLabel}
                  </TableCell>
                  <TableCell colSpan={3} className="text-muted-foreground">
                    {c.compareSpanText}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
          <Text variant="body-sm" muted className="mt-3">
            {c.compareFootnote}
          </Text>
        </Section>

        {/* 8. Reviews */}
        <ReviewsSection surface="ivory" />

        {/* 9. Standard FAQ Section */}
        <Section id="faq" surface="white" divider className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">FAQ</span>
              <Heading as="h2" variant="headline-lg">
                {c.faqTitle}
              </Heading>
            </div>

            <Accordion type="single" collapsible defaultValue="faq-0">
              {c.faqs.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-gutter-xl flex justify-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle strokeWidth={1.75} />
                <span>{c.faqCta}</span>
                <ArrowRight strokeWidth={1.75} />
              </a>
            </Button>
          </div>
        </Section>

        {/* 10. Ivory — Related Services & Guides */}
        <Section surface="ivory" divider>
          <SectionHeader eyebrow={c.relatedEyebrow} title={c.relatedTitle} />

          <div className="mt-gutter-lg grid grid-cols-1 gap-gutter-md md:grid-cols-2">
            {c.relatedCards.map((card) => (
              <Card key={card.title} className="h-full">
                <CardHeader className="gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <BrandIcon icon={ShieldCheck} framed size="sm" />
                    <CardTitle>{card.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <Text variant="body-sm" muted>
                    {card.body}
                  </Text>
                  <div>
                    <Button asChild variant="outline" size="sm">
                      <Link href={card.href}>
                        <span>{card.cta}</span>
                        <ArrowRight strokeWidth={1.75} />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <nav
            aria-label={c.relatedLinksLabel}
            className="mt-gutter-lg flex flex-wrap gap-x-gutter-lg gap-y-3 border-t border-border pt-gutter-md"
          >
            {c.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 font-body text-body-sm font-medium text-primary hover:underline"
              >
                <span>{link.label}</span>
                <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
              </Link>
            ))}
          </nav>
        </Section>

        {/* 11. Forest — Closing CTA */}
        <Section id="enquire" surface="forest" className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">{c.closingEyebrow}</span>
              <Heading as="h2" variant="headline-lg">
                {c.closingTitle}
              </Heading>
              <Text variant="body-md" muted prose>
                {c.closingBody}
              </Text>
              <Text variant="body-sm" muted>
                {c.closingSecurityNote}
              </Text>
            </div>

            <div className="flex flex-col gap-gutter-sm sm:flex-row lg:flex-col">
              <Button asChild size="lg" className="w-full">
                <a href={c.stripeUrl} target="_blank" rel="noopener noreferrer">
                  <CreditCard strokeWidth={1.75} />
                  <span>{c.ctaOrder}</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full">
                <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>{c.ctaWhatsApp}</span>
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
