import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calculator,
  FileCode2,
  Globe2,
  Home,
  MapPin,
  Newspaper,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Section, Text } from "@/components/ds";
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

export interface SitemapLink {
  name: string;
  href: string;
  description: string;
}

export interface SitemapSectionData {
  title: string;
  description: string;
  icon:
    | "building"
    | "globe"
    | "calculator"
    | "shield"
    | "mapPin"
    | "newspaper"
    | "home"
    | "scale";
  links: SitemapLink[];
}

export interface SitemapViewContent {
  homeHref: string;
  homeLabel: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  pagesLabel: string;
  pageSingular: string;
  pagePlural: string;
  xmlTitle: string;
  xmlDescription: string;
  sections: SitemapSectionData[];
}

function SitemapIcon({ icon }: { icon: SitemapSectionData["icon"] }) {
  const cls = "size-5 text-primary";
  switch (icon) {
    case "building":
      return <Building2 strokeWidth={1.75} className={cls} />;
    case "globe":
      return <Globe2 strokeWidth={1.75} className={cls} />;
    case "calculator":
      return <Calculator strokeWidth={1.75} className={cls} />;
    case "shield":
      return <ShieldCheck strokeWidth={1.75} className={cls} />;
    case "mapPin":
      return <MapPin strokeWidth={1.75} className={cls} />;
    case "newspaper":
      return <Newspaper strokeWidth={1.75} className={cls} />;
    case "home":
      return <Home strokeWidth={1.75} className={cls} />;
    case "scale":
      return <Scale strokeWidth={1.75} className={cls} />;
  }
}

export function SitemapView({ content }: { content: SitemapViewContent }) {
  const totalPages = content.sections.reduce(
    (sum, section) => sum + section.links.length,
    0
  );

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Hero */}
        <Section surface="forest" divider className="py-12 md:py-16">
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
                  className="font-mono text-mono-sm tabular-nums hover:">
                  {totalPages} {content.pagesLabel}
                </Badge>
              </div>
              <Heading as="h1" variant="display-md" className="text-white">
                {content.title}
              </Heading>
              <Text variant="body-lg" muted className="max-w-prose">
                {content.lead}
              </Text>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Directory Grid */}
        <Section surface="ivory" divider className="py-12 md:py-16 lg:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
              {content.sections.map((section) => (
                <Card
                  key={section.title}
                  className="flex h-full flex-col justify-between bg-card"
                >
                  <div>
                    <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-sm">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary">
                          <SitemapIcon icon={section.icon} />
                        </div>
                        <CardTitle className="font-title text-title-md text-primary">
                          {section.title}
                        </CardTitle>
                      </div>
                      <CardDescription>{section.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-gutter-md">
                      <ul className="flex flex-col gap-1">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="group/link flex items-start justify-between gap-2 rounded-md px-2 py-2 transition-colors duration-state-change hover:bg-secondary"
                            >
                              <div className="space-y-0.5">
                                <span className="font-body text-body-sm font-medium text-foreground transition-colors group-hover/link:text-primary">
                                  {link.name}
                                </span>
                                <p className="font-body text-label-sm leading-snug text-muted-foreground">
                                  {link.description}
                                </p>
                              </div>
                              <ArrowUpRight
                                strokeWidth={1.75}
                                className="mt-0.5 size-3.5 shrink-0 text-primary opacity-70 transition-opacity group-hover/link:opacity-100"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                  <CardFooter className="border-t border-border pt-3">
                    <span className="font-mono text-mono-sm tabular-nums text-muted-foreground">
                      {section.links.length}{" "}
                      {section.links.length === 1
                        ? content.pageSingular
                        : content.pagePlural}
                    </span>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* XML Sitemap Card */}
            <Card className="mx-auto flex w-full max-w-2xl flex-col items-center justify-between gap-gutter-md bg-card p-gutter-lg sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-secondary">
                  <FileCode2
                    strokeWidth={1.75}
                    className="size-5 text-primary"
                  />
                </div>
                <div>
                  <p className="font-title text-title-md text-primary">
                    {content.xmlTitle}
                  </p>
                  <Text variant="body-sm" muted>
                    {content.xmlDescription}
                  </Text>
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/sitemap.xml">
                  <span className="font-mono">sitemap.xml</span>
                  <ArrowUpRight strokeWidth={1.75} />
                </Link>
              </Button>
            </Card>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
