import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import { Heading, Section, SectionHeader, Text } from "@/components/ds";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface AboutViewContent {
  isFr: boolean;
  homeHref: string;
  homeLabel: string;
  backLabel: string;
  pricingHref: string;
  whatsAppHref: string;
  eyebrow: string;
  title: string;
  lead1: string;
  lead2: string;
  primaryCta: string;
  secondaryCta: string;
  trustItems: Array<[string, string]>;
  limitsEyebrow: string;
  limitsTitle: string;
  limitsLead: string;
  limits: Array<[string, string]>;
  quote: string;
  whyEyebrow: string;
  whyTitle: string;
  whyLead: string;
  whyParagraphs: string[];
  whyClosing: string;
  audiencesEyebrow: string;
  audiencesTitle: string;
  audiencesLead: string;
  audiences: Array<[string, string]>;
  audiencesNote: string;
  diffEyebrow: string;
  diffTitle: string;
  differentiators: Array<[string, string]>;
  pricingInlineLabel: string;
  founderEyebrow: string;
  founderTitle: string;
  founderLead: string;
  founderParagraphs: string[];
  founderCta: string;
  processEyebrow: string;
  processTitle: string;
  process: Array<[string, string]>;
  caseEyebrow: string;
  caseTitle: string;
  caseRows: Array<[string, string]>;
  caseDisclaimer: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaLead: string;
  ctaSecondary: string;
  ctaBullets: string[];
}

export function AboutView({ content }: { content: AboutViewContent }) {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Hero */}
        <Section surface="forest" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <PageBreadcrumb
                surface="forest"
                items={[
                  { label: content.homeLabel, href: content.homeHref },
                  { label: content.eyebrow },
                ]}
              />
              <Link
                href={content.homeHref}
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-label text-label-sm text-white transition-colors duration-state-change hover:border-white/50 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft
                  strokeWidth={1.75}
                  className="size-3.5 transition-transform duration-state-change group-hover:-translate-x-0.5"
                />
                <span>{content.backLabel}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 items-end gap-gutter-xl lg:grid-cols-12">
              <div className="space-y-gutter-sm lg:col-span-7">
                <span className="eyebrow">{content.eyebrow}</span>
                <Heading as="h1" variant="display-md" className="text-white">
                  {content.title}
                </Heading>
              </div>
              <div className="space-y-gutter-md lg:col-span-5">
                <Text variant="body-lg" className="text-white/90">
                  {content.lead1}
                </Text>
                <Text variant="body-sm" muted>
                  {content.lead2}
                </Text>
                <div className="flex flex-wrap gap-gutter-sm pt-1">
                  <Button asChild size="lg">
                    <a
                      href={content.whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      <span>{content.primaryCta}</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href={content.pricingHref}>
                      <span>{content.secondaryCta}</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {content.trustItems.map(([title, detail]) => (
                <Card
                  key={title}
                  data-surface="white"
                  className="bg-card"
                >
                  <CardContent className="space-y-1 p-gutter-md">
                    <p className="font-title text-label-md font-semibold text-primary">
                      {title}
                    </p>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 2. Ivory — Transparency & Limits */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.limitsEyebrow}
              title={content.limitsTitle}
              description={content.limitsLead}
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {content.limits.map(([title, detail]) => (
                <Card key={title} className="h-full bg-card">
                  <CardHeader>
                    <CardTitle className="font-title text-title-md text-primary">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {detail}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card
              data-surface="forest"
              className="border-forest-green bg-forest-green text-white"
            >
              <CardContent className="p-gutter-lg md:p-gutter-xl">
                <blockquote className="font-headline text-headline-sm leading-snug text-white">
                  {content.quote}
                </blockquote>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 3. White — Why Seven Oak Exists */}
        <Section surface="white" divider className="py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow={content.whyEyebrow}
                title={content.whyTitle}
              />
            </div>
            <div className="space-y-4 lg:col-span-7">
              <p className="font-headline text-headline-sm leading-snug text-primary">
                {content.whyLead}
              </p>
              {content.whyParagraphs.map((p) => (
                <Text key={p} variant="body-md" muted>
                  {p}
                </Text>
              ))}
              <p className="border-t border-border pt-4 font-title text-title-md text-foreground">
                {content.whyClosing}
              </p>
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Who We Support */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.audiencesEyebrow}
              title={content.audiencesTitle}
              description={content.audiencesLead}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-5">
              {content.audiences.map(([title, detail], idx) => (
                <Card key={title} className="h-full bg-card">
                  <CardHeader className="gap-3">
                    <span className="inline-flex w-fit items-center justify-center rounded border border-border bg-secondary px-2 py-0.5 font-mono text-mono-sm font-semibold tabular-nums text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <CardTitle className="font-title text-title-md text-primary">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {detail}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Text variant="body-sm" muted className="max-w-3xl">
              {content.audiencesNote}
            </Text>
          </div>
        </Section>

        {/* 5. White — Differentiators */}
        <Section surface="white" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.diffEyebrow}
              title={content.diffTitle}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {content.differentiators.map(([title, detail], idx) => (
                <Card key={title} className="h-full bg-card">
                  <CardHeader className="gap-3">
                    <span className="inline-flex w-fit items-center justify-center rounded border border-border bg-secondary px-2 py-0.5 font-mono text-mono-sm font-semibold tabular-nums text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <CardTitle className="font-title text-title-md text-primary">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {detail}{" "}
                      {idx === 2 && (
                        <Link
                          href={content.pricingHref}
                          className="font-label font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                        >
                          {content.pricingInlineLabel}
                        </Link>
                      )}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Forest Green — Founder-led Support */}
        <Section surface="forest" divider className="py-14 md:py-20">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            <div className="space-y-gutter-sm lg:col-span-5">
              <span className="eyebrow">{content.founderEyebrow}</span>
              <Heading as="h2" variant="headline-lg" className="text-white">
                {content.founderTitle}
              </Heading>
            </div>
            <div className="space-y-4 lg:col-span-7">
              <p className="font-headline text-headline-sm leading-snug text-white">
                {content.founderLead}
              </p>
              {content.founderParagraphs.map((p) => (
                <Text key={p} variant="body-md" muted>
                  {p}
                </Text>
              ))}
              <div className="pt-2">
                <Button asChild size="lg">
                  <a
                    href={content.whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>{content.founderCta}</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* 7. Ivory — Process */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.processEyebrow}
              title={content.processTitle}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
              {content.process.map(([title, detail], idx) => (
                <Card key={title} className="h-full bg-card">
                  <CardHeader className="gap-3">
                    <span className="inline-flex w-fit items-center justify-center rounded border border-border bg-secondary px-2 py-0.5 font-mono text-mono-sm font-semibold tabular-nums text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <CardTitle className="font-title text-title-md text-primary">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {detail}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 8. White — Shared Reviews Carousel */}
        <ReviewsSection surface="white" divider />

        {/* 9. Ivory — Real International Case Study */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <Card className="bg-card p-gutter-lg md:p-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
              <div className="space-y-gutter-sm lg:col-span-5">
                <span className="eyebrow">{content.caseEyebrow}</span>
                <Heading as="h2" variant="headline-lg">
                  {content.caseTitle}
                </Heading>
              </div>
              <div className="divide-y divide-border lg:col-span-7">
                {content.caseRows.map(([label, detail]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-1 py-4 first:pt-0 sm:grid-cols-[120px_1fr] sm:gap-gutter-md"
                  >
                    <span className="font-mono text-mono-sm font-semibold uppercase text-primary">
                      {label}
                    </span>
                    <Text variant="body-sm" muted>
                      {detail}
                    </Text>
                  </div>
                ))}
                <Text variant="body-sm" muted className="pt-4">
                  {content.caseDisclaimer}
                </Text>
              </div>
            </div>
          </Card>
        </Section>

        {/* 10. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-14 md:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
              <div className="space-y-gutter-sm lg:col-span-7">
                <span className="eyebrow">{content.ctaEyebrow}</span>
                <Heading as="h2" variant="headline-lg" className="text-white">
                  {content.ctaTitle}
                </Heading>
                <Text variant="body-lg" muted className="max-w-prose">
                  {content.ctaLead}
                </Text>
              </div>
              <div className="flex flex-wrap gap-gutter-sm lg:col-span-5 lg:justify-end">
                <Button asChild size="lg">
                  <a
                    href={content.whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>{content.primaryCta}</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={content.pricingHref}>
                    <span>{content.ctaSecondary}</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md border-t border-white/15 pt-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
              {content.ctaBullets.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 font-body text-body-sm text-white/90"
                >
                  <Check
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-white"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
