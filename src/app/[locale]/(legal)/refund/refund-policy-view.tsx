import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  CreditCard,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Percent,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Section, Text } from "@/components/ds";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export interface RefundHighlight {
  value: string;
  label: string;
  detail: string;
  icon: "clock" | "percent" | "building" | "card";
}

export interface RefundExampleRow {
  label: string;
  amount: string;
  emphasis?: boolean;
}

export interface RefundSubSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface RefundSectionItem {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  afterParagraphs?: string[];
  externalLink?: {
    prefix: string;
    label: string;
    href: string;
  };
  example?: {
    title: string;
    rows: RefundExampleRow[];
  };
  subSections?: RefundSubSection[];
}

export interface RefundPolicyContent {
  isFr: boolean;
  homeHref: string;
  homeLabel: string;
  termsHref: string;
  eyebrow: string;
  title: string;
  lastUpdated: string;
  introParagraphs: string[];
  backLabel: string;
  termsButtonLabel: string;
  tocLabel: string;
  highlights: RefundHighlight[];
  sections: RefundSectionItem[];
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    officeTitle: string;
    addressLines: string[];
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    subjectsTitle: string;
    subjects: Array<{ label: string; value: string }>;
    ctaEmailLabel: string;
    ctaWhatsAppLabel: string;
    whatsAppHref: string;
    copyright: string;
  };
}

function HighlightIcon({ icon }: { icon: RefundHighlight["icon"] }) {
  switch (icon) {
    case "clock":
      return <Clock strokeWidth={1.75} className="size-5 text-primary" />;
    case "percent":
      return <Percent strokeWidth={1.75} className="size-5 text-primary" />;
    case "building":
      return <Building2 strokeWidth={1.75} className="size-5 text-primary" />;
    case "card":
      return <CreditCard strokeWidth={1.75} className="size-5 text-primary" />;
  }
}

export function RefundPolicyView({
  content,
}: {
  content: RefundPolicyContent;
}) {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Editorial Hero */}
        <Section
          surface="forest"
          divider
          className="py-12 md:py-16 lg:py-20"
        >
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <PageBreadcrumb
                surface="forest"
                items={[
                  { label: content.homeLabel, href: content.homeHref },
                  { label: content.title },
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

            <div className="max-w-3xl space-y-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="eyebrow">{content.eyebrow}</span>
                <Badge
                  variant="ghost"
                  className="font-mono text-mono-sm hover:">
                  {content.lastUpdated}
                </Badge>
              </div>

              <Heading as="h1" variant="display-md" className="text-white">
                {content.title}
              </Heading>

              <div className="space-y-3">
                {content.introParagraphs.map((paragraph) => (
                  <Text
                    key={paragraph}
                    variant="body-lg"
                    muted
                    className="max-w-prose"
                  >
                    {paragraph}
                  </Text>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
                <Button asChild variant="outline">
                  <Link href={content.termsHref}>
                    <FileText strokeWidth={1.75} />
                    <span>{content.termsButtonLabel}</span>
                    <ArrowUpRight strokeWidth={1.75} />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Ivory At-a-Glance Summary Strip */}
        <Section surface="ivory" divider className="py-10 md:py-12">
          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {content.highlights.map((item) => (
              <Card key={item.label} className="h-full bg-card">
                <CardContent className="flex h-full flex-col gap-3 p-gutter-md">
                  <div className="flex items-center justify-between">
                    <HighlightIcon icon={item.icon} />
                    <span className="font-mono text-title-lg font-semibold tabular-nums text-primary">
                      {item.value}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="font-title text-label-md font-semibold text-foreground">
                      {item.label}
                    </p>
                    <p className="font-body text-body-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* 3. White Main Policy Document with Sticky Contents */}
        <Section surface="white" divider className="py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-[280px_1fr]">
            {/* Sticky Table of Contents */}
            <aside className="lg:sticky lg:top-28">
              <Card variant="ivory" className="border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="font-title text-label-md font-bold text-primary">
                    {content.tocLabel}
                  </CardTitle>
                </CardHeader>
                <Separator />
                <CardContent className="max-h-[65vh] overflow-y-auto p-3">
                  <nav aria-label={content.tocLabel}>
                    <ul className="flex flex-col gap-0.5">
                      {content.sections.map((sec) => (
                        <li key={sec.id}>
                          <a
                            href={`#${sec.id}`}
                            className="flex items-baseline gap-2 rounded-md px-2.5 py-1.5 font-body text-body-sm text-muted-foreground transition-colors duration-state-change hover:bg-card hover:text-primary"
                          >
                            <span className="w-6 shrink-0 font-mono text-[11px] font-semibold tabular-nums text-primary/70">
                              {sec.number}
                            </span>
                            <span className="leading-snug">{sec.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </CardContent>
              </Card>
            </aside>

            {/* Policy Clauses */}
            <div className="flex flex-col gap-gutter-md">
              {content.sections.map((sec) => (
                <Card
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 bg-card"
                >
                  <CardHeader className="gap-2 border-b border-border pb-gutter-sm">
                    <div className="flex items-baseline gap-3">
                      <span className="inline-flex shrink-0 items-center justify-center rounded border border-border bg-secondary px-2 py-0.5 font-mono text-mono-sm font-semibold tabular-nums text-primary">
                        {sec.number}
                      </span>
                      <CardTitle className="font-title text-title-lg font-semibold leading-snug text-primary">
                        {sec.title}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-gutter-md">
                    {sec.paragraphs?.map((p) => (
                      <Text key={p} variant="body-md" muted>
                        {p}
                      </Text>
                    ))}

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                        {sec.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 rounded-md border border-border/70 bg-secondary/40 px-3 py-2 font-body text-body-sm text-foreground"
                          >
                            <Minus
                              strokeWidth={1.75}
                              className="mt-0.5 size-4 shrink-0 text-primary"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.example && (
                      <Alert className="border-border bg-secondary">
                        <ShieldCheck
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        <AlertTitle className="font-title text-label-md font-semibold text-primary">
                          {sec.example.title}
                        </AlertTitle>
                        <AlertDescription className="mt-3 space-y-2">
                          {sec.example.rows.map((row) => (
                            <div
                              key={row.label}
                              className={`flex items-center justify-between gap-4 border-t border-border/70 pt-2 first:border-t-0 first:pt-0 ${
                                row.emphasis
                                  ? "font-semibold text-primary"
                                  : "text-foreground"
                              }`}
                            >
                              <span className="font-body text-body-sm">
                                {row.label}
                              </span>
                              <span className="font-mono text-body-sm font-semibold tabular-nums whitespace-nowrap">
                                {row.amount}
                              </span>
                            </div>
                          ))}
                        </AlertDescription>
                      </Alert>
                    )}

                    {sec.afterParagraphs?.map((p) => (
                      <Text key={p} variant="body-md" muted>
                        {p}
                      </Text>
                    ))}

                    {sec.externalLink && (
                      <Text variant="body-md" muted>
                        {sec.externalLink.prefix}{" "}
                        <a
                          href={sec.externalLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-label font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                        >
                          <span>{sec.externalLink.label}</span>
                          <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                        </a>
                      </Text>
                    )}

                    {sec.subSections?.map((sub) => (
                      <div
                        key={sub.heading}
                        className="space-y-3 border-t border-border pt-gutter-md"
                      >
                        <h3 className="font-title text-title-md font-semibold text-foreground">
                          {sub.heading}
                        </h3>
                        {sub.paragraphs?.map((p) => (
                          <Text key={p} variant="body-md" muted>
                            {p}
                          </Text>
                        ))}
                        {sub.bullets && (
                          <ul className="space-y-2">
                            {sub.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                              >
                                <Minus
                                  strokeWidth={1.75}
                                  className="mt-0.5 size-4 shrink-0 text-primary"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Forest Green Contact & Cancellation Request Section */}
        <Section surface="forest" divider className="py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-gutter-md">
              <span className="eyebrow">{content.contact.eyebrow}</span>
              <Heading as="h2" variant="headline-lg" className="text-white">
                {content.contact.title}
              </Heading>
              <Text variant="body-lg" muted className="max-w-prose">
                {content.contact.lead}
              </Text>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <Button asChild size="lg">
                  <a href={`mailto:${content.contact.email}`}>
                    <Mail strokeWidth={1.75} />
                    <span>{content.contact.ctaEmailLabel}</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={content.contact.whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>{content.contact.ctaWhatsAppLabel}</span>
                  </a>
                </Button>
              </div>
              <Text variant="body-sm" muted className="pt-2">
                {content.contact.copyright}
              </Text>
            </div>

            <Card data-surface="white" className="bg-card shadow-lg">
              <CardHeader className="border-b border-border pb-gutter-sm">
                <CardTitle className="font-title text-title-md text-primary">
                  {content.contact.officeTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-gutter-md">
                <div className="flex items-start gap-3">
                  <MapPin
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  <div className="font-body text-body-sm text-foreground">
                    {content.contact.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    strokeWidth={1.75}
                    className="size-4 shrink-0 text-primary"
                  />
                  <a
                    href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
                    className="font-mono text-body-sm font-medium tabular-nums text-primary hover:underline"
                  >
                    {content.contact.phoneLabel}: {content.contact.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail
                    strokeWidth={1.75}
                    className="size-4 shrink-0 text-primary"
                  />
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="font-body text-body-sm font-medium text-primary hover:underline"
                  >
                    {content.contact.emailLabel}: {content.contact.email}
                  </a>
                </div>

                <Separator />

                <div className="space-y-2">
                  <p className="font-label text-label-sm font-semibold text-foreground">
                    {content.contact.subjectsTitle}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {content.contact.subjects.map((subject) => (
                      <div
                        key={subject.value}
                        className="rounded-md border border-border bg-secondary px-3 py-1.5 font-body text-body-sm text-foreground"
                      >
                        <span className="text-muted-foreground">
                          {subject.label}:{" "}
                        </span>
                        <span className="font-mono font-semibold text-primary">
                          {subject.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
