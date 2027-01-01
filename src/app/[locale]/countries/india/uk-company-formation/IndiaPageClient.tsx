"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  MessageCircle,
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
import { GoogleLogo } from "@/components/home/GoogleLogo";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  INDIA_GUIDES,
  RelatedGuidesSection,
} from "@/components/home/RelatedGuidesSection";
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

const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_INDIA =
  "https://wa.me/447447488755?text=" +
  encodeURIComponent(
    "Hello Seven Oak Prestige, I would like advice about forming a UK company from India."
  );

const HERO_BENEFITS = [
  "£100 Companies House fee included",
  "London registered office for 12 months",
  "No UK visit and no UK director needed",
  "Typically 24–48 hours after KYC",
  "100% Indian ownership",
  "No VAT added to our fee",
] as const;

const FAQS = [
  {
    q: "How much does it cost to register a UK company from India?",
    a: "Our Prestige package is £299 and Elite is £399, one-off. Both include the £100 Companies House fee, a London registered office and a director service address for 12 months, with no VAT added.",
  },
  {
    q: "Can I register a UK company from India without visiting the UK?",
    a: "Yes. Payment, onboarding, identity verification and incorporation are all handled online from India.",
  },
  {
    q: "Do I need a UK-resident director?",
    a: "No. You can be the sole director and own 100% of the shares from India. Both packages include the required UK registered office.",
  },
  {
    q: "Is my Indian passport accepted if it has no chip?",
    a: "Yes. Valid Indian passports with or without a chip are accepted, alongside a utility bill or bank statement dated within the last three months.",
  },
  {
    q: "What do I need to settle in India before I invest?",
    a: "Taking shares in a UK company is an overseas direct investment (ODI). Your AD bank files Form FC and obtains a UIN on or before your first investment. Confirm timing with your CA and AD bank before sending share capital.",
  },
  {
    q: "Can my Indian company own the UK company instead of me?",
    a: "Yes. Your Indian entity becomes the sole shareholder of a UK subsidiary. Our complete UK subsidiary package is £599 all-in, including identity verification for up to three people.",
  },
  {
    q: "Will my UK company pay tax in India?",
    a: "It can if key management decisions are made in India. The India–UK tax treaty can give relief from double taxation subject to its conditions — confirm with your chartered accountant.",
  },
  {
    q: "How much does the company cost each year after year one?",
    a: "Address renewals from year two are £94 for Prestige (£59 registered office + £35 director address) or £244 for Elite (+ £150 virtual business address). Essential accounting is £699/year.",
  },
  {
    q: "Will you guarantee a business bank account?",
    a: "No honest provider can guarantee account approval because each provider decides independently. Elite prepares your full application step by step and supports you through compliance checks.",
  },
  {
    q: "What happens if I don’t pass KYC?",
    a: "You receive a full refund if you do not pass compliance checks or cancel before checks are completed.",
  },
] as const;

export default function IndiaPageClient({ inrRate }: { inrRate: number }) {
  const [selectedPlan, setSelectedPlan] = React.useState<"prestige" | "elite">(
    "elite"
  );

  const gbpPrice = selectedPlan === "prestige" ? 299 : 399;
  const approxInr = Math.round(gbpPrice * inrRate).toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            includeSchema={false}
            className="mb-gutter-lg"
            items={[
              { label: "Home", href: "/" },
              { label: "Countries", href: "/countries" },
              { label: "India → United Kingdom" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">India → United Kingdom</span>
                <Heading as="h1" variant="display-md">
                  UK company registration from India.{" "}
                  <span className="text-gold">One fixed price in pounds.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Our London team forms your private limited company in-house,
                  handles your Companies House identity check and gives you a
                  London address — fully online from India.
                </Text>
              </div>

              <ul className="grid grid-cols-1 gap-x-gutter-lg gap-y-3 sm:grid-cols-2">
                {HERO_BENEFITS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                  >
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild size="lg">
                  <a href="#packages">
                    <span>Start my UK company</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_INDIA} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Ask a question on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Year-1 Summary Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">What you pay in year one</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Choose your package
                  </CardTitle>
                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={
                        selectedPlan === "prestige" ? "default" : "outline"
                      }
                      onClick={() => setSelectedPlan("prestige")}
                    >
                      Prestige · £299
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={selectedPlan === "elite" ? "default" : "outline"}
                      onClick={() => setSelectedPlan("elite")}
                    >
                      Elite · £399
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2 font-body text-body-sm">
                    {[
                      "Company formation by our London team",
                      "£100 Companies House fee included",
                      "London registered office (12 months)",
                      "Director service address (12 months)",
                      selectedPlan === "elite"
                        ? "Identity verification included (1 director)"
                        : "Identity verification optional (+£74)",
                      selectedPlan === "elite"
                        ? "Virtual business address & banking support"
                        : "Banking support available separately",
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="flex items-baseline justify-between">
                    <Text as="span" variant="label-md" muted>
                      Total (no VAT)
                    </Text>
                    <div className="text-right">
                      <p className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        £{gbpPrice}
                      </p>
                      <Text as="p" variant="body-sm" muted>
                        approx. ₹{approxInr}
                      </Text>
                    </div>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={
                        selectedPlan === "prestige"
                          ? "https://buy.stripe.com/aFa6ozbwY5nv3ZX8Jufw40a"
                          : "https://buy.stripe.com/9B6fZ958AbLT5417Fqfw402"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Choose{" "}
                      {selectedPlan === "prestige" ? "Prestige" : "Elite"}
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <Metric value="100% yours" label="Sole director from India" />
            <Metric value="In-house" label="Formed by our London team" />
            <Metric value="Chip or not" label="Indian passports accepted" />
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1"
            >
              <span className="inline-flex items-center gap-2">
                <GoogleLogo className="size-5" />
                <span className="inline-flex items-center gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      strokeWidth={1.75}
                      className="size-4 fill-gold text-gold"
                    />
                  ))}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-body text-body-sm text-primary underline-offset-4 group-hover:underline">
                <span>Excellent on Google</span>
                <ArrowUpRight strokeWidth={1.75} className="size-4 text-primary" />
              </span>
            </a>
          </div>
        </Section>

        {/* 3. White — Packages */}
        <Section id="packages" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Packages for founders in India"
              title="Choose your package."
              description="Both include the £100 Companies House fee. Pick Elite if you need banking support, a business address and identity verification done for you."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              <Card className="flex flex-col justify-between">
                <div>
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <CardTitle>Prestige</CardTitle>
                    <p className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £299
                    </p>
                    <CardDescription>
                      A compliant UK company with an official London address.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                      {[
                        "Private limited company formed and filed",
                        "£100 Companies House fee included",
                        "London registered office (12 months)",
                        "Director service address (privacy)",
                        "Official post scanned and emailed",
                        "Certificate, articles and share certificate",
                      ].map((i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a
                      href="https://buy.stripe.com/aFa6ozbwY5nv3ZX8Jufw40a"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Choose Prestige · £299
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              <Card variant="selected" className="flex flex-col justify-between">
                <div>
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <Badge variant="forest" className="w-fit">
                      Includes banking support
                    </Badge>
                    <CardTitle>Elite</CardTitle>
                    <p className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                      £399
                    </p>
                    <CardDescription>
                      For founders ready to trade, invoice and get paid.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                      {[
                        "Everything in Prestige",
                        "Companies House ID verification (1 director)",
                        "London virtual business address (invoices & web)",
                        "Business account application prepared with you",
                        "Priority support on WhatsApp and email",
                      ].map((i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <CardFooter>
                  <Button asChild size="lg" className="w-full">
                    <a
                      href="https://buy.stripe.com/9B6fZ958AbLT5417Fqfw402"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Choose Elite · £399
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Year-by-year costs & Subsidiary callout */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Beyond incorporation"
              title="What your UK company costs, year after year."
              description="With our Essential accounting plan (£699/year for eligible micro companies)."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Package</TableHead>
                    <TableHead>Formation only</TableHead>
                    <TableHead>Year 1 + Essential</TableHead>
                    <TableHead className="text-primary">From year 2</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Prestige
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      £299
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      £998
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £793/year
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-label text-label-md">
                      Elite
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      £399
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm">
                      £1,098
                    </TableCell>
                    <TableCell className="font-mono text-mono-sm text-primary">
                      £943/year
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-start justify-between gap-gutter-md pt-gutter-lg sm:flex-row sm:items-center">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={Building2} framed size="sm" />
                  <div>
                    <Text as="p" variant="label-md">
                      Forming through your existing Indian company or LLP?
                    </Text>
                    <Text as="p" variant="body-sm" muted>
                      UK Subsidiary Formation — £599 all-in, ID verification for
                      up to 3 people and full London address.
                    </Text>
                  </div>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/services/uk-subsidiary-formation">
                    UK subsidiary formation
                    <ArrowRight strokeWidth={1.75} />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. White — The India side */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="The India side"
              title="What to settle with your CA in India."
              description="We handle the UK side end to end. A few Indian rules sit with your AD bank and chartered accountant."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Form FC & UIN before investing",
                  desc: "Taking shares in a UK company is an ODI. Your AD bank files Form FC and gets a UIN before you remit share capital.",
                },
                {
                  title: "Where the company pays tax",
                  desc: "A UK company managed from India may also be treated as tax resident in India. Confirm treaty relief with your CA.",
                },
                {
                  title: "UK Corporation Tax",
                  desc: "19% on profits up to £50,000 and 25% above £250,000, with marginal relief in between.",
                },
                {
                  title: "Annual filings in India",
                  desc: "Where applicable, an Annual Performance Report by 31 December and Schedule FA disclosure in your ITR.",
                },
                {
                  title: "Your business account",
                  desc: "For founders in India, the realistic route is a regulated e-money provider in the company’s name.",
                },
                {
                  title: "Visas are separate",
                  desc: "Owning a UK company does not grant the right to live or work in the UK. We can introduce an immigration firm later.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory" className="h-full">
                  <CardHeader>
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

        {/* 6. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="ivory" divider />

        {/* 7. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Questions founders in India ask us.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on passports, FEMA/ODI, tax residency and annual
                  costs.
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
                <a href={WA_INDIA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask your question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 7.5. Ivory — Curated India Guides */}
        <RelatedGuidesSection
          surface="ivory"
          divider
          guides={INDIA_GUIDES}
          title="Guides for founders in India"
          description="Detailed, plain-English guides on UK company formation, costs, banking readiness, FEMA/ODI and double taxation for Indian residents."
        />

        {/* 8. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Ready to register your UK company from India?
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              Choose your package now or message our team on WhatsApp for a
              clear recommendation.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#packages">
                  <span>See the packages</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_INDIA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Message us on WhatsApp</span>
                </a>
              </Button>
            </div>
            <Text variant="body-sm" muted className="max-w-xl">
              <ShieldCheck className="mr-1.5 inline size-4 text-primary" />
              Seven Oak Prestige is not a law firm, accountancy practice or
              bank. Confirm Indian tax and FEMA obligations with your CA.
            </Text>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
