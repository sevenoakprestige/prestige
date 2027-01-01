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
  Landmark,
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

const PAGE_URL =
  "https://www.sevenoakprestige.com/resources/uk-business-banking-readiness-assessment";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_BANK = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like the £300 UK business banking readiness assessment.\nCompany name: \nCountry I live in: \nWhat the business does: "
);

const HERO_BENEFITS = [
  "Providers matched to your country",
  "Application file prepared with you",
  "Help after a bank refusal",
  "Any UK Ltd, formed anywhere",
  "No UK visit for online providers",
  "No VAT added to our £300 fee",
] as const;

const WHO_IS_FOR = [
  {
    title: "No business account yet",
    description:
      "You formed a UK company recently and want to know which provider will actually accept you.",
  },
  {
    title: "Already refused once",
    description:
      "A bank or app said no without giving a reason. We diagnose the gap and plan your next move.",
  },
  {
    title: "Formed with Starter or elsewhere",
    description:
      "You didn’t buy Elite, so add the banking readiness assessment anytime for a fixed £300.",
  },
  {
    title: "Selling on Amazon, TikTok or eBay",
    description:
      "Marketplaces pay out in your company’s name. We help you choose a provider that fits both.",
  },
] as const;

const SIX_GAPS = [
  {
    title: "Wrong provider for your country",
    problem:
      "Every provider keeps a strict list of accepted countries. Outside it, refusals are automatic.",
    fix: "We match you to providers whose current rules fit where you live.",
  },
  {
    title: "Vague business description",
    problem:
      "Labels like 'consulting' or 'trading' tell compliance teams nothing — doubt equals risk.",
    fix: "We write a crisp profile covering what you sell, to whom and how you get paid.",
  },
  {
    title: "No visible activity",
    problem:
      "No website, contracts or invoices makes a new company look unproven.",
    fix: "We gather the right proof for your stage, from websites to marketplace stores.",
  },
  {
    title: "Unclear source of funds",
    problem:
      "Funds arriving from abroad without context trigger delays and refusals.",
    fix: "We explain where your starting capital comes from with clean supporting proof.",
  },
  {
    title: "Mismatched company details",
    problem:
      "Names, addresses or SIC codes that don’t match Companies House raise immediate flags.",
    fix: "We align every detail and check each director’s identity verification status.",
  },
  {
    title: "Unclear ownership chain",
    problem:
      "Holding companies or multiple shareholders without a simple map stall reviews.",
    fix: "We map ownership clearly down to every individual beneficial owner.",
  },
] as const;

const BANK_VS_EMI = [
  {
    feature: "Directors living abroad",
    bank: "Often restricted",
    emi: "Depends on your country",
  },
  {
    feature: "How you apply",
    bank: "Online plus call or meeting",
    emi: "Fully online",
  },
  {
    feature: "Time to decide",
    bank: "4 weeks to 3 months",
    emi: "Days to a few weeks",
  },
  {
    feature: "UK sort code",
    bank: "Yes",
    emi: "Usually",
  },
  {
    feature: "Multi-currency accounts",
    bank: "Some accounts",
    emi: "Core feature",
  },
  {
    feature: "Loans & overdrafts",
    bank: "Available",
    emi: "Limited",
  },
  {
    feature: "Protection",
    bank: "FSCS (up to £120,000*)",
    emi: "Safeguarding (not FSCS)",
  },
  {
    feature: "Approval guaranteed",
    bank: "No",
    emi: "No",
  },
] as const;

const INCLUDED_ITEMS = [
  "Review of your company, directors, owners and country of residence",
  "Shortlist of providers whose current rules fit your profile",
  "Clear business profile covering activity, clients, countries and payment flows",
  "Supporting documents checked and organised before submission",
  "Help answering provider follow-up and compliance questions",
  "If a provider says no: review of the likely reason and next-step plan",
  "WhatsApp and email support until the provider decides",
] as const;

const NOT_INCLUDED_ITEMS = [
  "Opening the account for you (you apply in your own name)",
  "A guarantee of approval (each provider decides independently)",
  "Provider fees or monthly account charges",
  "Document translation or certification",
  "Tax or legal advice",
] as const;

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Pay £300",
    description:
      "Complete secure checkout. We send a short questionnaire via WhatsApp or email.",
  },
  {
    step: "02",
    title: "Share your details",
    description:
      "Send your passport, recent proof of address, company documents and business details.",
  },
  {
    step: "03",
    title: "We prepare your file",
    description:
      "Receive your provider shortlist, business profile and organised documents ready to submit.",
  },
  {
    step: "04",
    title: "Support until decision",
    description:
      "We help answer follow-up questions and plan a next option if a provider says no.",
  },
] as const;

const CHECKLIST_ITEMS = [
  {
    title: "Identity",
    description:
      "Valid passport for each director and anyone owning more than 25% of shares.",
  },
  {
    title: "Proof of address",
    description:
      "Utility bill or bank statement showing your home address, dated within 3 months.",
  },
  {
    title: "Company documents",
    description:
      "Certificate of incorporation, articles and share details, with directors verified at Companies House.",
  },
  {
    title: "Evidence of activity",
    description:
      "Website, contracts, invoices, supplier agreements or your marketplace store.",
  },
  {
    title: "Source of funds",
    description:
      "Where starting funds originate — savings, salary or another operating business.",
  },
  {
    title: "Expected activity",
    description:
      "Estimated monthly incoming and outgoing amounts and the countries involved.",
  },
] as const;

const REVIEWS = [
  {
    quote:
      "I am based in another country and needed my startup incorporated in London, and the entire experience was nothing short of seamless.",
    author: "Raphael",
    role: "Founder based outside the UK",
  },
  {
    quote:
      "Very professional, available in both the IST and BST working hours. They are just a text away when needed urgently.",
    author: "Pooja P.",
    role: "First-time founder",
  },
  {
    quote:
      "Setting up a UK company from abroad can feel a bit overwhelming, but their team made everything simple and easy to understand.",
    author: "Safaat S.",
    role: "Entrepreneur from Bangladesh",
  },
] as const;

const FAQS = [
  {
    q: "Can a non-resident open a UK business bank account?",
    a: "Yes — usually online without visiting the UK. Each bank or payment provider sets its own rules on residency, activities and documentation. Most refusals happen when founders apply to a provider that does not accept their profile.",
  },
  {
    q: "How much does the banking readiness assessment cost?",
    a: "£300 one-off with no VAT added. It is already included inside our Elite formation package (£399), so new founders choosing Elite do not pay twice.",
  },
  {
    q: "Do you guarantee that my account will be opened?",
    a: "No — and no honest provider can. Banks and e-money institutions make their own AML decisions. We make sure you apply to providers that accept your profile with a complete, consistent file.",
  },
  {
    q: "My company was formed elsewhere. Can you still help?",
    a: "Yes. We support any UK private limited company regardless of who formed it, with no need to move your registered office.",
  },
  {
    q: "I have already been refused. Is it worth trying again?",
    a: "Usually yes. We review what was submitted, identify the likely gap and choose a better-matched provider rather than resending the same application.",
  },
  {
    q: "Which banks and providers do you prepare files for?",
    a: "Digital and international providers such as Wise, Revolut, Airwallex, Payoneer, WorldFirst and Tide, plus traditional UK banks like HSBC, Barclays, Lloyds and NatWest where you meet their criteria. We are independent and not an official partner of any provider.",
  },
  {
    q: "Do I have to visit the UK?",
    a: "Not for online providers — onboarding and ID checks happen remotely. Traditional UK banks often ask to meet a director or require UK residency.",
  },
  {
    q: "How long does approval take?",
    a: "Online providers typically decide in days to a few weeks once a file is complete. High-street banks commonly take four weeks to three months.",
  },
  {
    q: "Is my money protected?",
    a: "Eligible deposits at UK-authorised banks are protected by the FSCS (up to £120,000 per eligible depositor, per authorised bank). E-money providers safeguard funds separately rather than offering FSCS protection. We explain which applies before you apply.",
  },
  {
    q: "Does Companies House identity verification affect my application?",
    a: "Yes. Providers inspect the public register and expect directors and PSCs to be verified with Companies House. Our identity verification service is £74 per person if needed.",
  },
] as const;

export default function BankingReadinessClient() {
  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "UK Business Banking Readiness Assessment",
        serviceType: "UK business bank account preparation for non-residents",
        url: PAGE_URL,
        description:
          "UK business banking readiness assessment for non-residents: provider matching, complete application file preparation and post-refusal support. £300 fixed, no VAT.",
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
        },
        offers: {
          "@type": "Offer",
          price: "300",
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
              { label: "Resources", href: "/resources/guides" },
              { label: "Banking Readiness Assessment" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  Business bank account help for non-residents
                </span>
                <Heading as="h1" variant="display-md">
                  UK business banking readiness assessment.{" "}
                  <span className="text-gold">£300, fixed.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Opening your company’s first UK business account — or already
                  refused? We match you to providers whose rules fit where you
                  live and what you sell, prepare your application file, and
                  stay with you until the provider decides.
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
                  <a href={WA_BANK} target="_blank" rel="noopener noreferrer">
                    <span>Readiness assessment · £300</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_BANK} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Message us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White card inside Forest hero */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Fixed one-off fee</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Banking readiness assessment
                  </CardTitle>
                  <CardDescription>
                    For an existing UK limited company
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Company and profile review",
                      "Shortlist of matching providers",
                      "Complete application file prepared",
                      "Help with provider follow-ups",
                      "Next step if a provider says no",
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
                      Total (no VAT added)
                    </Text>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £300
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={WA_BANK}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get my readiness assessment
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Forming a new company?{" "}
                    <Link
                      href="/services/uk-company-formation-for-non-residents"
                      className="text-primary underline underline-offset-4"
                    >
                      Elite (£399) includes this assessment.
                    </Link>
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£300 fixed" label="One fee, no VAT added" />
            <Metric value="Any UK Ltd" label="Formed with us or elsewhere" />
            <Metric
              value="Independent"
              label="No provider pays for recommendations"
            />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Is this for you? */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Is this for you?"
              title="Your company exists. Its bank account doesn’t, yet."
              description="Forming a UK company and opening its account are two separate decisions. We bridge the gap."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {WHO_IS_FOR.map((item) => (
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
          </div>
        </Section>

        {/* 4. Ivory — Two ways to get it */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Two ways to get it"
              title="Already have a company, or starting one?"
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <CardTitle>I already have a UK company</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £300
                    </span>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      The banking readiness assessment on its own for any UK
                      limited company, formed with us or elsewhere.
                    </Text>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={WA_BANK}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get my readiness assessment
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <Badge variant="forest" className="w-fit">
                      Best value for new founders
                    </Badge>
                    <CardTitle>I’m forming a new company</CardTitle>
                    <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £399
                    </span>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      Elite includes company formation, London addresses,
                      identity verification for one director, and this banking
                      readiness assessment.
                    </Text>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link href="/services/uk-company-formation-for-non-residents">
                      See the Elite package
                      <ArrowRight strokeWidth={1.75} />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 5. White — Six gaps */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Why applications are refused"
              title="Many refusals come from the application, not the business."
              description="Here are the six gaps we see most — and how we fix each one before you apply."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {SIX_GAPS.map((gap) => (
                <Card key={gap.title} variant="ivory" className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{gap.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    <Text variant="body-sm" muted>
                      {gap.problem}
                    </Text>
                    <Text variant="body-sm">
                      <strong className="font-label text-primary">
                        Our fix:
                      </strong>{" "}
                      {gap.fix}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Ivory — Bank vs EMI comparison */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Banks and payment providers"
              title="The right provider depends on where you live."
              description="Account opening is always subject to provider compliance checks. Seven Oak Prestige is independent and not an official partner of any provider."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead>Traditional UK bank</TableHead>
                    <TableHead className="text-primary">
                      E-money provider
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {BANK_VS_EMI.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.bank}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        {row.emi}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
            <Text variant="body-sm" muted>
              *Per eligible depositor, per authorised bank. E-money institutions
              safeguard funds separately; they are not covered by FSCS.
            </Text>
          </div>
        </Section>

        {/* 7. White — Scope */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What you get for £300"
              title="What we do, and what we don’t."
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
                        className="flex items-start gap-2.5 font-body text-body-sm"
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

        {/* 8. Ivory — How it works + Documents */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="From payment to decision in four steps."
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
              title="The documents providers usually ask for."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {CHECKLIST_ITEMS.map((item) => (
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

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 10. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Business banking questions from non-residents.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on eligibility, refusals, FSCS protection and
                  timelines.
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
                <a href={WA_BANK} target="_blank" rel="noopener noreferrer">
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
              Prepare your UK business account application with confidence.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Start now for £300, or tell us where you live and what you sell on
              WhatsApp, and we’ll tell you which providers fit.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WA_BANK} target="_blank" rel="noopener noreferrer">
                  Get my readiness assessment · £300
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BANK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Message us on WhatsApp
                </a>
              </Button>
            </div>
            <Text variant="body-sm" muted>
              Seven Oak Prestige is not a bank, payment provider or regulated
              financial adviser. Read our{" "}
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
