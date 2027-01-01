import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Lock,
  Scale,
  Server,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Section, SectionHeader, Text } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface SecurityPageContent {
  homeHref: string;
  homeLabel: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  verifyLinks: Array<{ label: string; href: string }>;
  practicesEyebrow: string;
  practicesTitle: string;
  practices: Array<{ title: string; body: string }>;
  regulatoryEyebrow: string;
  regulatoryTitle: string;
  regulatory: Array<{ title: string; body: string }>;
  idvEyebrow: string;
  idvTitle: string;
  idvSteps: Array<{ title: string; body: string }>;
  privacyEyebrow: string;
  privacyTitle: string;
  privacyBody: string;
  legalLinks: Array<{ label: string; href: string }>;
}

const PRACTICE_ICONS = [Lock, UserCheck, Server, ShieldCheck, Scale];

export function SecurityView({ content }: { content: SecurityPageContent }) {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Hero */}
        <Section surface="forest" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-lg">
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

            <div className="max-w-3xl space-y-gutter-md">
              <span className="eyebrow">{content.eyebrow}</span>
              <Heading as="h1" variant="display-md" className="text-white">
                {content.title}
              </Heading>
              <Text variant="body-lg" muted className="max-w-prose">
                {content.lead}
              </Text>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                {content.verifyLinks.map((link) => (
                  <Button key={link.href} asChild variant="outline" size="sm">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight strokeWidth={1.75} />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Ivory — Security Practices */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.practicesEyebrow}
              title={content.practicesTitle}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
              {content.practices.map((item, idx) => {
                const Icon = PRACTICE_ICONS[idx % PRACTICE_ICONS.length];
                return (
                  <Card key={item.title} className="h-full bg-card">
                    <CardHeader className="gap-3">
                      <Icon strokeWidth={1.75} className="size-5 text-primary" />
                      <CardTitle className="font-title text-title-md text-primary">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {item.body}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 3. White — Regulatory Position */}
        <Section surface="white" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.regulatoryEyebrow}
              title={content.regulatoryTitle}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {content.regulatory.map((item) => (
                <Card key={item.title} className="h-full bg-card">
                  <CardHeader>
                    <CardTitle className="font-title text-title-md text-primary">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {item.body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Identity Verification */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.idvEyebrow}
              title={content.idvTitle}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {content.idvSteps.map((step, i) => (
                <Card key={step.title} className="h-full bg-card">
                  <CardHeader className="gap-3">
                    <span className="inline-flex w-fit items-center justify-center rounded border border-border bg-secondary px-2.5 py-0.5 font-mono text-mono-sm font-semibold tabular-nums text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <CardTitle className="font-title text-title-md text-primary">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {step.body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. Forest Green — Privacy & Legal Cross-Links */}
        <Section surface="forest" divider className="py-14 md:py-20">
          <div className="flex max-w-3xl flex-col gap-gutter-md">
            <span className="eyebrow">{content.privacyEyebrow}</span>
            <Heading as="h2" variant="headline-lg" className="text-white">
              {content.privacyTitle}
            </Heading>
            <Text variant="body-lg" muted>
              {content.privacyBody}
            </Text>
            <div className="flex flex-wrap gap-gutter-sm pt-2">
              {content.legalLinks.map((link) => (
                <Button key={link.href} asChild variant="outline" size="sm">
                  <Link href={link.href}>
                    <span>{link.label}</span>
                    <ArrowUpRight strokeWidth={1.75} />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
