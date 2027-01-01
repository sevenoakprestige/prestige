"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Star,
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
import { Checkbox } from "@/components/ui/checkbox";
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
  "https://www.sevenoakprestige.com/services/registered-office-service";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_RO = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like the London Registered Office address service (£59/year)."
);

const HERO_BENEFITS = [
  "Companies House & HMRC post scanned in 1 working day",
  "Meets 2024 'appropriate address' rules",
  "Keeps your home address off the company record",
  "Built for directors living outside the UK",
  "No VAT and no per-letter fees",
  "Free for 12 months with Prestige & Elite",
] as const;

const FAQS = [
  {
    q: "What is a registered office address?",
    a: "The official legal address of a UK limited company shown on Companies House. Official letters from Companies House, HMRC and the courts go here.",
  },
  {
    q: "How much does your registered office service cost?",
    a: "£59 a year for one company with no VAT added. Add a director service address for £35/yr, or choose the Complete London Address Bundle (all three addresses) for £219/yr.",
  },
  {
    q: "Which mail do you scan and email?",
    a: "Official post from Companies House, HMRC, UK courts and government bodies — including authentication codes, UTR letters, VAT certificates and notices. General business mail is covered by our virtual business address.",
  },
  {
    q: "Can I use it if I live outside the UK?",
    a: "Yes. Every company registered in England and Wales needs a UK address even if all directors live abroad. All countries are welcome, subject to identity checks.",
  },
  {
    q: "Does it meet the 2024 Companies House rules?",
    a: "Yes. Since 4 March 2024, a registered office must be an 'appropriate address' where delivery can be acknowledged. Our staffed London office qualifies; PO Boxes do not.",
  },
  {
    q: "I already have a company — can I move my address to you?",
    a: "Yes. Once verified, we file form AD01 with Companies House free of charge.",
  },
  {
    q: "Can I visit the office in person?",
    a: "No. 124 City Road is a mail-handling address, not a walk-in office. Post is scanned and emailed, and originals or bank cards can be forwarded worldwide by tracked delivery.",
  },
  {
    q: "Does it renew automatically?",
    a: "No. We email before your 12 months end, and nothing renews without your approval.",
  },
] as const;

export default function RegisteredOfficePageEn() {
  const [directors, setDirectors] = React.useState(1);
  const [altAddress, setAltAddress] = React.useState(false);

  const extraDirCost = Math.max(0, directors - 1) * 35;
  const comboPrice = 94 + extraDirCost;
  const bundlePrice = 219 + extraDirCost;

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "London Registered Office Address Service",
        serviceType: "UK registered office address (124 City Road, London)",
        url: PAGE_URL,
        description:
          "London registered office address service for UK limited companies: £59 a year, no VAT. Companies House and HMRC post scanned and emailed within one working day.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
        },
        offers: {
          "@type": "Offer",
          price: "59",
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
              { label: "Registered Office Service" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Registered office address service · London EC1V
                </span>
                <Heading as="h1" variant="display-md">
                  London Registered Office Address.{" "}
                  <span className="text-gold">£59 a year, no VAT.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Give your UK limited company its official address at 124 City
                  Road, London EC1V 2NX. Official letters from Companies House,
                  HMRC and the courts are scanned and emailed within one working
                  day, wherever you live.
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
                    <span>Get my registered office</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_RO} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Public Register Preview Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Public register preview</span>
                  <CardTitle className="font-headline text-headline-sm">
                    YOUR COMPANY LTD
                  </CardTitle>
                  <CardDescription>
                    Private limited company · Active
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="rounded-md border border-border bg-secondary p-gutter-md">
                    <Text as="p" variant="label-sm" muted>
                      Registered office address
                    </Text>
                    <Text as="p" variant="label-md" className="text-primary">
                      124 City Road, London, EC1V 2NX
                    </Text>
                    <Badge variant="forest" className="mt-2">
                      Your official London address
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-card p-3">
                    <div>
                      <Text as="p" variant="label-sm">
                        Directors needing a service address
                      </Text>
                      <Text as="p" variant="body-sm" muted>
                        +£35/yr per extra director
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setDirectors((d) => Math.max(1, d - 1))}
                        aria-label="Decrease directors"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums">
                        {directors}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setDirectors((d) => d + 1)}
                        aria-label="Increase directors"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <label className="flex cursor-pointer items-start gap-2.5 font-body text-body-sm">
                    <Checkbox
                      checked={altAddress}
                      onCheckedChange={(v) => setAltAddress(Boolean(v))}
                    />
                    <span>
                      I would like to request an alternative central London
                      address (confirmed before payment).
                    </span>
                  </label>
                  <Button asChild size="lg" className="w-full">
                    <a href="#pricing">
                      Compare annual plans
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
            <Metric value="£59/yr" label="No VAT added" />
            <Metric value="EC1V 2NX" label="London Tech City address" />
            <Metric value="1 day" label="Official post scanned & emailed" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — What we scan */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What we scan for you"
              title="The letters that matter most, in your inbox."
              description="Every official letter is scanned and emailed within one working day so directors anywhere in the world stay on top of deadlines."
            />
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-7">
                <img
                  src="/assets/address-registered-1280.webp"
                  srcSet="/assets/address-registered-640.webp 640w, /assets/address-registered-1280.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  alt="Sealed official correspondence in a dark wood desk tray at a London registered office"
                  width={1280}
                  height={730}
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <MailScanAnimation locale="en" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  icon: Building2,
                  title: "Companies House",
                  items: [
                    "Company authentication code",
                    "Filing reminders and notices",
                    "Strike-off and compliance letters",
                  ],
                },
                {
                  icon: Landmark,
                  title: "HMRC",
                  items: [
                    "Corporation Tax reference (UTR)",
                    "VAT registration certificate",
                    "Tax notices and penalty letters",
                  ],
                },
                {
                  icon: ShieldCheck,
                  title: "Courts & government",
                  items: [
                    "Court documents and claims",
                    "ICO and UK regulators",
                    "Official government mail",
                  ],
                },
              ].map((group) => (
                <Card key={group.title} variant="ivory">
                  <CardHeader className="gap-gutter-sm">
                    <BrandIcon icon={group.icon} framed size="sm" />
                    <CardTitle className="text-title-md">
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-body text-body-sm"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Simple annual pricing */}
        <Section id="pricing" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Simple annual pricing"
              title="One annual price. No VAT. No hidden fees."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {[
                {
                  title: "Registered Office",
                  price: "£59/year",
                  badge: null as string | null,
                  desc: "The legal address every UK company needs.",
                  features: [
                    "124 City Road, London EC1V 2NX",
                    "Companies House, HMRC & court post scanned",
                    "Meets 2024 'appropriate address' rules",
                    "Free AD01 filing if moving to us",
                    "Originals forwarded on request",
                  ],
                },
                {
                  title: "Registered Office + Director",
                  price: `£${comboPrice}/year`,
                  badge: "Recommended",
                  desc: `Includes ${directors} director service address${directors > 1 ? "es" : ""}.`,
                  features: [
                    "Everything in Registered Office",
                    `Director service address (${directors} director${directors > 1 ? "s" : ""})`,
                    "Officer post scanned and emailed",
                    "Keeps home addresses off the register",
                  ],
                },
                {
                  title: "Complete London Bundle",
                  price: `£${bundlePrice}/year`,
                  badge: "Save £25",
                  desc: "Every address your company needs, including trading mail.",
                  features: [
                    "Registered office",
                    `Director service address (${directors} director${directors > 1 ? "s" : ""})`,
                    "Virtual business address (invoices & web)",
                    "Unlimited business mail scanning",
                    "Small parcels received & forwarded",
                  ],
                },
              ].map((plan) => (
                <Card
                  key={plan.title}
                  variant={plan.badge === "Recommended" ? "selected" : "elevated"}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                      {plan.badge && (
                        <Badge variant="forest" className="w-fit">
                          {plan.badge}
                        </Badge>
                      )}
                      <CardTitle>{plan.title}</CardTitle>
                      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        {plan.price}
                      </span>
                      <CardDescription>{plan.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2.5">
                        {plan.features.map((f) => (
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
                      variant={
                        plan.badge === "Recommended" ? "default" : "outline"
                      }
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Seven Oak Prestige team, I would like the ${plan.title} plan (${plan.price}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get started
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — Compare three addresses */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Know which address you need"
              title="Registered office, director address or business address?"
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Address</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Mail handled</TableHead>
                    <TableHead className="text-primary">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Registered office
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Official legal address (required by law)
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Companies House, HMRC & courts
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £59/yr
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Director service address
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Keeps director home address private
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Official officer post
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £35/yr
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Virtual business address
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Trading address for website & invoices
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Unlimited business mail & small parcels
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £150/yr
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Location + Terms */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={MapPin} framed size="sm" />
                  <CardTitle>124 City Road, London EC1V 2NX</CardTitle>
                </div>
                <CardDescription>
                  Fergusson House — 1 minute from Old Street station, where
                  Shoreditch meets the City of London.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 font-body text-body-sm">
                <Text variant="body-sm" muted>
                  Suitable for companies registered in England and Wales with
                  directors anywhere in the world. Mail-handling address only
                  (not a walk-in office).
                </Text>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={Mail} framed size="sm" />
                  <CardTitle>Clear terms. No surprises.</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 font-body text-body-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      Full refund if your company does not pass compliance
                      checks.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>Runs 12 months from activation, not payment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>No automatic renewal — renew only when ready.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 7. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Registered office address: your questions answered.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on mail scanning, 2024 rules, AD01 transfers and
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
                <a href={WA_RO} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Ask your question
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 8. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Your company’s London address, ready today.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £59 a year, no VAT added. Companies House and HMRC post scanned
              and emailed within one working day.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Get my registered office
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_RO} target="_blank" rel="noopener noreferrer">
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
