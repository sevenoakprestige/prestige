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
  Minus,
  Plus,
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  COMMON_COUNTRIES,
  EXTRA_DIRECTOR_ADDRESS_PRICE,
  EXTRA_IDV_PRICE,
  GOOGLE_REVIEWS_URL,
  HOW_IT_WORKS,
  INDIVIDUAL_DOCUMENTS,
  PACKAGE_INCLUDES,
  PARENT_DOCUMENTS,
  SUBSIDIARY_BASE_PRICE,
  SUBSIDIARY_FAQS,
  SUBSIDIARY_PAGE_URL,
  WHY_SUBSIDIARY,
} from "./subsidiary-data";

const WA_ADVISER = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like to discuss forming a UK subsidiary for my overseas company."
);

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "UK Subsidiary Company Formation",
      serviceType: "Incorporation of a wholly-owned UK subsidiary",
      url: SUBSIDIARY_PAGE_URL,
      description:
        "Set up a wholly-owned UK subsidiary of your overseas company for £599. Includes Companies House fee, bespoke articles, ID verification for 3 people and 12 months of London addresses.",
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
        price: String(SUBSIDIARY_BASE_PRICE),
        priceCurrency: "GBP",
        url: SUBSIDIARY_PAGE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SUBSIDIARY_FAQS.map((f) => ({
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

export default function UKSubsidiaryClient() {
  const schemas = React.useMemo(() => buildSchemas(), []);

  const [parentCountry, setParentCountry] = React.useState("");
  const [activity, setActivity] = React.useState("");
  const [peopleCount, setPeopleCount] = React.useState(3);
  const [extraDirectors, setExtraDirectors] = React.useState(0);

  const extraPeople = Math.max(0, peopleCount - 3);
  const extraIdvCost = extraPeople * EXTRA_IDV_PRICE;
  const extraDirCost = extraDirectors * EXTRA_DIRECTOR_ADDRESS_PRICE;
  const totalPrice = SUBSIDIARY_BASE_PRICE + extraIdvCost + extraDirCost;

  const configWaUrl = buildWhatsAppUrl(
    [
      "Hello Seven Oak Prestige team, I would like to form a UK subsidiary.",
      parentCountry ? `Parent company country: ${parentCountry}` : "",
      `People requiring verification: ${peopleCount}`,
      `Extra directors needing service address: ${extraDirectors}`,
      activity ? `Planned UK activity: ${activity}` : "",
      `Estimated total: £${totalPrice}`,
    ]
      .filter(Boolean)
      .join("\n")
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
              { label: "UK Subsidiary Formation" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  International expansion · 100% corporate ownership
                </span>
                <Heading as="h1" variant="display-md">
                  Your overseas company,{" "}
                  <span className="text-primary">your British subsidiary.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Establish a wholly-owned UK limited company for your group. We
                  handle incorporation, bespoke articles, identity verification
                  and London addresses from one team, end to end.{" "}
                  <strong className="font-label text-foreground">
                    £{SUBSIDIARY_BASE_PRICE} complete package
                  </strong>{" "}
                  with £100 Companies House fee included and no VAT added.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {[
                  "100% corporate ownership",
                  "Bespoke articles of association",
                  "Identity verification for up to 3 people",
                  "Complete London address for 12 months",
                  "No UK-resident director required",
                  "Money-back guarantee*",
                ].map((item) => (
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
                  <a href="#configure">
                    <span>Configure my UK subsidiary</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={WA_ADVISER}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>Speak to an adviser</span>
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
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
                <Text variant="body-sm" muted>
                  *Subject to our{" "}
                  <Link
                    href="/refund"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    refund terms
                  </Link>
                  .
                </Text>
              </div>
            </div>

            {/* White Configurator Card inside Forest Hero */}
            <div id="configure" className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Price configurator</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Configure your UK subsidiary
                  </CardTitle>
                  <CardDescription>
                    Final eligibility is confirmed by our compliance team.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <FormField
                    id="parent-country"
                    label="Parent company’s country"
                  >
                    <Select
                      value={parentCountry}
                      onValueChange={setParentCountry}
                    >
                      <SelectTrigger id="parent-country">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMMON_COUNTRIES.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField
                    id="uk-activity"
                    label="Intended UK business activity (optional)"
                  >
                    <Input
                      id="uk-activity"
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                      placeholder="e.g. SaaS sales, consulting, wholesale"
                    />
                  </FormField>

                  <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary p-3">
                    <div>
                      <Text as="p" variant="label-sm">
                        People requiring verification
                      </Text>
                      <Text as="p" variant="body-sm" muted>
                        Up to 3 included (+£74 each extra)
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          setPeopleCount((p) => Math.max(1, p - 1))
                        }
                        aria-label="Decrease people"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums text-foreground">
                        {peopleCount}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setPeopleCount((p) => p + 1)}
                        aria-label="Increase people"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary p-3">
                    <div>
                      <Text as="p" variant="label-sm">
                        Extra directors (service address)
                      </Text>
                      <Text as="p" variant="body-sm" muted>
                        Up to 3 included (+£35/yr each extra)
                      </Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          setExtraDirectors((d) => Math.max(0, d - 1))
                        }
                        aria-label="Decrease extra directors"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums text-foreground">
                        {extraDirectors}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setExtraDirectors((d) => d + 1)}
                        aria-label="Increase extra directors"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex flex-col gap-1.5 font-body text-body-sm">
                    <div className="flex justify-between">
                      <Text as="span" variant="body-sm" muted>
                        Subsidiary package
                      </Text>
                      <Text as="span" variant="mono-sm">
                        £{SUBSIDIARY_BASE_PRICE}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text as="span" variant="body-sm" muted>
                        Additional verifications
                      </Text>
                      <Text as="span" variant="mono-sm">
                        £{extraIdvCost}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text as="span" variant="body-sm" muted>
                        Extra director addresses
                      </Text>
                      <Text as="span" variant="mono-sm">
                        £{extraDirCost}
                      </Text>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex items-baseline justify-between">
                      <Text as="span" variant="label-md">
                        Total price
                      </Text>
                      <span className="font-mono text-headline-sm font-semibold tabular-nums text-primary">
                        £{totalPrice}
                      </span>
                    </div>
                  </div>

                  <Button asChild size="lg" className="w-full">
                    <a
                      href={configWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Continue with my subsidiary
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    No VAT added · Written quotation available on request
                  </Text>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£599" label="Complete package, no VAT added" />
            <Metric value="3 people" label="Identity verification included" />
            <Metric
              value="3 addresses"
              label="London office & privacy (12 mos)"
            />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Everything included */}
        <Section id="included" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Complete corporate formation"
              title="Everything included in your £599 package."
              description="Year-two standard renewals are transparent: registered office £59, virtual business address £150, director service address £35 per director."
            />
            <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3">
              {PACKAGE_INCLUDES.map((item) => (
                <Card key={item} variant="ivory">
                  <CardContent className="flex items-start gap-2.5 p-gutter-md font-body text-body-sm text-foreground">
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{item}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Why establish a UK subsidiary */}
        <Section id="why" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Your UK expansion strategy"
              title="Why establish a UK subsidiary?"
              description="A UK subsidiary gives your group a separate British company with its own identity, contracts and accounts — while your overseas parent retains ownership."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {WHY_SUBSIDIARY.map((item, idx) => {
                const Icon = [
                  Globe2,
                  Building2,
                  ShieldCheck,
                  Users,
                  Landmark,
                  FileCheck2,
                ][idx];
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

        {/* 5. White — Ownership & PSC checks */}
        <Section id="ownership" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Ownership and control"
              title="Who needs to complete identity and ownership checks?"
              description="We review your overseas parent’s structure to identify its ultimate beneficial owners, UK directors, and any registrable PSCs or relevant legal entities (RLEs)."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "Directors of the UK subsidiary",
                  desc: "Every director completes Companies House identity verification. At least one must be a real person; they can live anywhere.",
                },
                {
                  title: "Registrable PSCs or RLE",
                  desc: "Whoever PSC rules identify through your ownership chain — or the parent itself if it qualifies as an RLE — is recorded on the register.",
                },
                {
                  title: "Ultimate beneficial owners",
                  desc: "Individuals behind the parent company are reviewed under AML rules with passport and proof of address where required.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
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
                </Card>
              ))}
            </div>
            <Alert>
              <Building2 className="size-4" />
              <AlertTitle>Subsidiary vs UK branch</AlertTitle>
              <AlertDescription>
                A subsidiary is a separate UK company — protecting your parent
                from direct liability and allowing UK contracts and accounts in
                its own name. A branch is simply your overseas company
                registered in the UK.
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* 6. Ivory — Required Documents */}
        <Section id="documents" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What we need"
              title="Documents for your UK subsidiary."
              description="After ordering, we send a tailored checklist with templates and review everything before filing."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>From the parent company</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {PARENT_DOCUMENTS.map((doc) => (
                      <li
                        key={doc}
                        className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                      >
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="border-b border-border pb-gutter-md">
                  <CardTitle>From each person we verify</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {INDIVIDUAL_DOCUMENTS.map((doc) => (
                      <li
                        key={doc}
                        className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                      >
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 7. White — How it works */}
        <Section id="how-it-works" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="From order to incorporation."
            />
            <CrossBorderFlowAnimation locale="en" variant="subsidiary" />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((item) => (
                <Card key={item.step} variant="ivory" className="h-full">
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

        {/* 8. Ivory — Guarantee & Corporate Support */}
        <Section id="guarantee" surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card>
              <CardHeader className="gap-gutter-xs">
                <span className="eyebrow">Peace of mind</span>
                <CardTitle>Our money-back guarantee</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Text variant="body-sm">
                  <strong className="font-label">
                    1. Unable to pass compliance checks?
                  </strong>{" "}
                  Full refund.
                </Text>
                <Text variant="body-sm">
                  <strong className="font-label">
                    2. Changed your mind before filing?
                  </strong>{" "}
                  Full refund.
                </Text>
                <Text variant="body-sm" muted>
                  Once submitted to Companies House, statutory filing fees are
                  non-refundable. Banking outcomes are decided independently by
                  providers. Read our{" "}
                  <Link href="/refund" className="underline underline-offset-4">
                    refund terms
                  </Link>
                  .
                </Text>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs">
                <span className="eyebrow">Corporate support</span>
                <CardTitle>Discuss your UK expansion</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-gutter-md">
                <Text variant="body-sm" muted>
                  Need a written quotation for internal approval, or have a
                  multi-tier group structure? Speak with our corporate team
                  before paying.
                </Text>
                <div className="flex flex-wrap gap-gutter-sm">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={WA_ADVISER}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      Speak to an adviser
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <a
                      href="https://find-and-update.company-information.service.gov.uk/company/16903092"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Check Companies House record
                      <ArrowUpRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 9. White — After incorporation */}
        <Section id="after" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="After incorporation"
              title="Everything your UK subsidiary needs next."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Business banking support",
                  desc: "Readiness guidance for UK companies with overseas directors.",
                  href: "/resources/uk-business-banking-readiness-assessment",
                },
                {
                  title: "Accounting and tax",
                  desc: "Annual accounts, CT600 filings and ongoing UK compliance.",
                  href: "/services/uk-accounting-non-residents",
                },
                {
                  title: "VAT registration",
                  desc: "Thresholds, overseas rules and HMRC registration.",
                  href: "/services/vat-registration-uk",
                },
                {
                  title: "EORI registration",
                  desc: "For subsidiaries importing or exporting physical goods.",
                  href: "/services/eori-registration-uk",
                },
                {
                  title: "Registered office renewal",
                  desc: "London EC1V statutory address for Companies House & HMRC.",
                  href: "/services/registered-office-service",
                },
                {
                  title: "Owned by individuals?",
                  desc: "Form a standard non-resident UK Ltd instead.",
                  href: "/services/uk-company-formation-for-non-residents",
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
                    <Button asChild variant="outline" size="sm">
                      <Link href={item.href}>
                        Explore service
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

        {/* 10. Ivory — Standard FAQ Section */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Questions before you order.
                </Heading>
                <Text variant="body-md" muted>
                  Everything overseas parent companies ask about forming a UK
                  subsidiary.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {SUBSIDIARY_FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WA_ADVISER} target="_blank" rel="noopener noreferrer">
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
              Bring your company to the UK, the right way.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £599 complete package: incorporation, bespoke articles, identity
              verification for three people and a complete London address.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#configure">
                  Establish my UK subsidiary
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_ADVISER} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Speak to an adviser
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
