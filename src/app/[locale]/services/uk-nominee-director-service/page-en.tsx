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
  Landmark,
  MessageCircle,
  ShieldCheck,
  Star,
  Users,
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
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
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

const PAGE_URL =
  "https://www.sevenoakprestige.com/services/uk-nominee-director-service";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_BASE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like a consultation about your UK nominee director service."
);

const HERO_BENEFITS = [
  "Vetted UK-resident professionals",
  "Companies House identity verification",
  "Nominee shareholder available",
  "For Amazon, TikTok Shop & eBay sellers",
  "Founders from all countries considered",
  "You stay in control, in writing",
] as const;

const CONTROL_POINTS = [
  {
    title: "Your authority in writing",
    description:
      "The agreement confirms you run day-to-day operations — clients, suppliers, staff and sales.",
  },
  {
    title: "Clear approval rules",
    description:
      "Key decisions the director must review first (filings, major contracts, changes) are listed upfront.",
  },
  {
    title: "Your shares stay yours",
    description:
      "With a nominee shareholder, a declaration of trust confirms you remain the beneficial owner.",
  },
  {
    title: "Full two-way transparency",
    description:
      "The director receives what they need to fulfil duties, and you see every official filing.",
  },
  {
    title: "Clean exit process",
    description:
      "When you no longer need a nominee, they resign cleanly and Companies House is updated.",
  },
  {
    title: "Protection from shadow-director risk",
    description:
      "A genuine, documented role avoids the legal pitfalls of a 'name-only' signatory.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "The nominee’s role",
    typical: "'Name only', signs on instruction",
    sevenOak: "Real director with real duties",
  },
  {
    feature: "Your ownership",
    typical: "Sold as a privacy tool",
    sevenOak: "Properly disclosed on the PSC register",
  },
  {
    feature: "Advice first",
    typical: "Order form, no questions asked",
    sevenOak: "We tell you if you don’t need one",
  },
  {
    feature: "Identity verification",
    typical: "Rarely mentioned",
    sevenOak: "Completed for every nominee",
  },
  {
    feature: "Banking",
    typical: "Implied guarantees",
    sevenOak: "Options assessed first; no false promises",
  },
  {
    feature: "Full support",
    typical: "Nominee only",
    sevenOak: "Formation, addresses, banking & accounting",
  },
] as const;

const FAQS = [
  {
    q: "What is a nominee director?",
    a: "A vetted UK-resident person appointed as a director of your company at your request. Under UK law they are a full director listed at Companies House with the same statutory duties as any other director.",
  },
  {
    q: "Is a nominee director legal in the UK?",
    a: "Yes — when used for a legitimate business reason and set up transparently. The nominee completes identity verification, real owners stay on the PSC register, and AML checks are performed on both sides.",
  },
  {
    q: "Can a nominee director hide my ownership?",
    a: "No. Anyone owning more than 25% of shares or voting rights, or exercising control, must be registered as a PSC. To keep your home address off the public register, use a £35 director service address instead.",
  },
  {
    q: "Does UK law require a UK-resident director?",
    a: "No. At least one director must be a real person, and they can live anywhere. Founders normally use a nominee when a marketplace, bank or partner asks for UK-based management.",
  },
  {
    q: "Can a nominee help with Amazon, TikTok Shop or eBay?",
    a: "It can help where a platform requests a UK-based director. The nominee is appointed openly, and you still complete each platform’s own owner checks.",
  },
  {
    q: "How much does it cost?",
    a: "One fixed annual fee confirmed in writing after a short consultation, before you pay. It covers the professional director, nominee agreement and Companies House filings.",
  },
  {
    q: "Will a nominee guarantee bank account approval?",
    a: "No honest provider can guarantee bank approval. Many e-money providers accept non-resident directors without a nominee — we assess your banking options first.",
  },
  {
    q: "Do I still need Companies House identity verification?",
    a: "Yes, for every director and PSC. Our identity verification assistance is £74 per person if needed.",
  },
] as const;

export default function NomineeDirectorPageEn() {
  const [role, setRole] = React.useState("director");
  const [companyState, setCompanyState] = React.useState("formed");
  const [country, setCountry] = React.useState("");
  const [activity, setActivity] = React.useState("");

  const consultWaUrl = buildWhatsAppUrl(
    [
      "Hello Seven Oak Prestige team, I would like a nominee consultation.",
      `Need: ${role}`,
      `UK company: ${companyState === "formed" ? "Already formed" : "Not formed yet"}`,
      country ? `Country I live in: ${country}` : "",
      activity ? `Business activity: ${activity}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "UK Nominee Director Service",
        serviceType: "UK-resident nominee director and shareholder services",
        url: PAGE_URL,
        description:
          "Vetted UK-resident nominee director and shareholder services with written agreement, identity verification and transparent PSC disclosure.",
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
              { label: "UK Nominee Director Service" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Nominee director & shareholder · UK companies
                </span>
                <Heading as="h1" variant="display-md">
                  UK nominee director services.{" "}
                  <span className="text-gold">
                    A UK-resident director, done properly.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  When a marketplace, bank or partner needs a UK-resident
                  director, we appoint a vetted UK professional with identity
                  verification, a clear nominee agreement and honest PSC
                  disclosure. Fixed annual fee, confirmed before you pay.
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
                  <a href={consultWaUrl} target="_blank" rel="noopener noreferrer">
                    <span>Request a consultation</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Consultation Card inside Forest Hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Tailored quote</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Request your consultation
                  </CardTitle>
                  <CardDescription>
                    No payment now. We reply with options and a fixed annual fee.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      What do you need?
                    </Text>
                    <RadioGroup
                      value={role}
                      onValueChange={setRole}
                      className="flex flex-wrap gap-gutter-md"
                    >
                      {[
                        { value: "director", label: "Nominee director" },
                        { value: "shareholder", label: "Nominee shareholder" },
                        { value: "both", label: "Both" },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className="flex cursor-pointer items-center gap-2 font-body text-body-sm"
                        >
                          <RadioGroupItem value={opt.value} />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="label-sm">
                      Your UK company
                    </Text>
                    <RadioGroup
                      value={companyState}
                      onValueChange={setCompanyState}
                      className="flex flex-wrap gap-gutter-md"
                    >
                      <label className="flex cursor-pointer items-center gap-2 font-body text-body-sm">
                        <RadioGroupItem value="formed" />
                        <span>Already formed</span>
                      </label>
                      <label className="flex cursor-pointer items-center gap-2 font-body text-body-sm">
                        <RadioGroupItem value="new" />
                        <span>Not formed yet</span>
                      </label>
                    </RadioGroup>
                  </div>

                  <FormField id="nom-country" label="Country you live in">
                    <Input
                      id="nom-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. UAE, India, France, China"
                    />
                  </FormField>

                  <FormField
                    id="nom-activity"
                    label="What does your business do? (optional)"
                  >
                    <Input
                      id="nom-activity"
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                      placeholder="e.g. Amazon UK seller, SaaS, consulting"
                    />
                  </FormField>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={consultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Send on WhatsApp
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Strictly confidential · ICO registered ZC181349
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="UK-resident" label="Vetted professional directors" />
            <Metric value="Verified" label="Companies House ID checks done" />
            <Metric value="Transparent" label="Real owners stay on PSC register" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Honest advice first */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Do you actually need one?"
              title="Honest advice before you pay for a nominee."
              description="UK law does not require a UK-resident director. A nominee makes sense only when a marketplace, bank or partner asks for local management."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  badge: "Likely yes",
                  title: "A marketplace, bank or partner asks",
                  desc: "For Amazon, TikTok Shop or eBay accounts, or when a bank or client specifically requests UK-based oversight.",
                },
                {
                  badge: "Maybe",
                  title: "UK presence or governance",
                  desc: "You want a UK-based director on the board for local credibility. We check whether the role is genuine.",
                },
                {
                  badge: "Probably not",
                  title: "Privacy or standard banking",
                  desc: "Keep your home address private with a £35 service address — many online accounts accept overseas directors.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
                  <CardHeader className="gap-gutter-xs">
                    <Badge variant="forest" className="w-fit">
                      {item.badge}
                    </Badge>
                    <CardTitle className="text-title-md">{item.title}</CardTitle>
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

        {/* 4. Ivory — You stay in control */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="You stay in control"
              title="Your company, your business — agreed in writing."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {CONTROL_POINTS.map((point, idx) => {
                const Icon = [
                  FileCheck2,
                  ShieldCheck,
                  Users,
                  Globe2,
                  Building2,
                  Landmark,
                ][idx];
                return (
                  <Card key={point.title} className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed />
                      <CardTitle className="text-title-md">
                        {point.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {point.description}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 5. White — Services */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Services"
              title="Nominee director and nominee shareholder services."
              description="Every company is different, so we confirm one fixed annual fee in writing after consultation."
            />
            <img
              src="/assets/director-hero-1280.webp"
              srcSet="/assets/director-hero-640.webp 640w, /assets/director-hero-1280.webp 1280w"
              sizes="100vw"
              alt="UK-resident corporate director reviewing company governance documents in London"
              className="aspect-[21/9] max-h-[300px] w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <Badge variant="forest" className="w-fit">
                      Most requested
                    </Badge>
                    <CardTitle>Nominee director</CardTitle>
                    <CardDescription>
                      Fixed annual fee · confirmed by consultation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Vetted UK-resident professional director",
                        "Companies House identity verification completed",
                        "Appointment filed at Companies House",
                        "Written nominee agreement setting out roles",
                        "Ongoing review of company filings",
                        "Clean exit process when no longer needed",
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
                      href={consultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Request a consultation
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <CardTitle>Nominee director + shareholder</CardTitle>
                    <CardDescription>
                      Includes declaration of trust · by consultation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {[
                        "Everything in Nominee director",
                        "Nominee shareholder holding shares on your behalf",
                        "Declaration of trust confirming beneficial ownership",
                        "Share transfer documents prepared from the start",
                        "PSC register kept accurate and compliant",
                        "Available for new or existing UK companies",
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
                    <a
                      href={consultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Request a consultation
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 6. Ivory — Comparison table */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Compare before you choose"
              title="Not all nominee services are equal."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>What matters</TableHead>
                    <TableHead>Typical provider</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.typical}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        {row.sevenOak}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 7. White — Alternatives */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Often a better fit"
              title="Alternatives we may recommend instead."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "Director service address",
                  desc: "Keeps your home address off the public register.",
                  price: "£35/yr",
                  href: "/services/director-service-address",
                },
                {
                  title: "Business banking support",
                  desc: "Readiness assessment for directors living outside the UK.",
                  price: "£300",
                  href: "/resources/uk-business-banking-readiness-assessment",
                },
                {
                  title: "Virtual business address",
                  desc: "A London address for your website, invoices and clients.",
                  price: "£150/yr",
                  href: "/services/virtual-business-address",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  variant="ivory"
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
                  <CardFooter>
                    <Badge variant="ghost" className="font-mono tabular-nums">{item.price}</Badge>
                    <Button asChild variant="outline" size="sm">
                      <Link href={item.href}>
                        Explore
                        <ArrowRight strokeWidth={1.75} />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="ivory" divider />

        {/* 8. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Nominee directors: your questions answered.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on legality, PSC disclosure, control and banking.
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

        {/* 9. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              The right director, for the right reasons.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Tell us what you need. We confirm whether a nominee helps, and
              your fixed annual fee, before anything is signed.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={consultWaUrl} target="_blank" rel="noopener noreferrer">
                  Request a consultation
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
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
