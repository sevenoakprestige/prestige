"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileCheck2,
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
import { FilingStampAnimation } from "@/components/ds/TrustAnimations";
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
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PAGE_URL = "https://www.sevenoakprestige.com/services/vat-registration-uk";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_VAT = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like to register my UK company for VAT (£144 fixed)."
);

const HERO_BENEFITS = [
  "Registration date and threshold checked",
  "Right VAT scheme recommended",
  "Application prepared and submitted",
  "HMRC follow-up questions included",
  "Directors abroad welcome (no NI needed)",
  "Save £44 with our accounting (£100)",
] as const;

const SIX_MISTAKES = [
  {
    title: "Wrong registration date",
    desc: "Late registration triggers VAT owed on past sales plus penalties. We calculate your exact date first.",
  },
  {
    title: "No National Insurance number",
    desc: "Non-resident directors rarely have an NI number. We prepare the alternative ID documents HMRC expects.",
  },
  {
    title: "Vague business activity",
    desc: "Descriptions that don’t match your invoices invite HMRC delays. We phrase it clearly in HMRC terms.",
  },
  {
    title: "Missing UTR or bank details",
    desc: "We confirm what HMRC needs upfront so your submission isn’t stalled halfway through.",
  },
  {
    title: "Details that don’t match",
    desc: "Names, addresses or dates differing from Companies House slow review. We align every record.",
  },
  {
    title: "Wrong VAT scheme",
    desc: "We compare Standard, Flat Rate, Cash and Annual Accounting so you don’t overpay each quarter.",
  },
] as const;

const FAQS = [
  {
    q: "How much does VAT registration cost?",
    a: "£144 fixed with no VAT added — or £100 when we also handle your company’s annual accounting (saving £44).",
  },
  {
    q: "When does my UK company have to register for VAT?",
    a: "When taxable turnover exceeds £90,000 in any rolling 12 months (register within 30 days of month-end), or when you expect to exceed £90,000 in the next 30 days alone.",
  },
  {
    q: "My company is run from abroad — does the £90,000 threshold apply?",
    a: "Not necessarily. A UK company managed entirely from abroad with only a registered office in the UK may be treated as non-established (NETP), meaning no threshold and registration from your first taxable UK supply.",
  },
  {
    q: "Can a director without a National Insurance number register?",
    a: "Yes. HMRC accepts passport and proof-of-address documents instead — we prepare those with you.",
  },
  {
    q: "How long does HMRC take?",
    a: "HMRC does not guarantee a timeframe; many applications complete in a few weeks, and HMRC asks applicants to wait 40 working days before chasing.",
  },
  {
    q: "Can I register voluntarily below £90,000?",
    a: "Yes — useful for reclaiming VAT on costs or trading with VAT-registered business clients. We check whether it benefits you first.",
  },
  {
    q: "My company is registered outside the UK. Is this the right service?",
    a: "No — use our dedicated UK VAT & EORI Registration for Overseas Companies service instead.",
  },
] as const;

export default function VatRegistrationPageEn() {
  const [vatMode, setVatMode] = React.useState<"add" | "remove">("add");
  const [amount, setAmount] = React.useState("1000");
  const [rate, setRate] = React.useState<20 | 5 | 0>(20);

  const parsed = Math.max(0, Number(amount) || 0);
  const net = vatMode === "add" ? parsed : parsed / (1 + rate / 100);
  const vatAmt = vatMode === "add" ? parsed * (rate / 100) : parsed - net;
  const gross = vatMode === "add" ? parsed + vatAmt : parsed;

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "UK VAT Registration Service",
        serviceType: "HMRC VAT registration for UK limited companies",
        url: PAGE_URL,
        description:
          "VAT registration for UK limited companies, including directors living abroad. Registration date check, scheme recommendation and HMRC application handled for £144 fixed.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
        },
        offers: {
          "@type": "Offer",
          price: "144",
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
              { label: "VAT Registration UK" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  VAT registration for UK companies
                </span>
                <Heading as="h1" variant="display-md">
                  Register your UK company for VAT.{" "}
                  <span className="text-gold">£144, fixed.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Passed £90,000, about to, or registering voluntarily? We check
                  your registration date, recommend the right VAT scheme, file
                  your application and answer HMRC’s questions until your number
                  arrives.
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
                  <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                    <span>Register for VAT · £144</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Message us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Pricing Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Fixed one-off fee</span>
                  <CardTitle className="font-headline text-headline-sm">
                    VAT registration
                  </CardTitle>
                  <CardDescription>
                    For any UK private limited company
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <ul className="flex flex-col gap-2.5">
                    {[
                      "Registration date & threshold check",
                      "VAT scheme recommendation",
                      "Application prepared and submitted",
                      "ID pack for directors abroad",
                      "HMRC follow-up questions handled",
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
                      £144
                    </span>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                      Register my company for VAT
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Text variant="body-sm" muted className="text-center">
                    Save £44: only £100 when bundled with our{" "}
                    <Link
                      href="/services/uk-accounting-non-residents"
                      className="text-primary underline underline-offset-4"
                    >
                      accounting service.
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
            <Metric value="£144 fixed" label="No VAT added (£100 w/ accounting)" />
            <Metric value="£90,000" label="UK threshold checked for you" />
            <Metric value="No NI needed" label="Directors abroad welcome" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Four situations */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="When to register"
              title="Four situations, four different rules."
              description="Where your company is incorporated and where it is really managed are separate questions under HMRC rules."
            />
            <FilingStampAnimation locale="en" variant="vat" />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Over £90,000 (last 12 mos)",
                  desc: "Register within 30 days of the end of the month your rolling 12-month taxable sales passed £90,000.",
                },
                {
                  title: "Over £90,000 (next 30 days)",
                  desc: "If you expect to exceed £90,000 in the next 30 days alone, register before that 30-day window closes.",
                },
                {
                  title: "Managed from abroad",
                  desc: "HMRC may treat your UK Ltd as non-established — meaning no threshold and registration from your first UK sale.",
                },
                {
                  title: "Voluntary registration",
                  desc: "Below £90,000, register voluntarily to reclaim VAT on expenses and signal maturity to B2B clients.",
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

        {/* 4. Ivory — VAT Schemes Table */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="VAT schemes"
              title="The right scheme can save you money every quarter."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>VAT scheme</TableHead>
                    <TableHead>Who can join</TableHead>
                    <TableHead>What it changes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    [
                      "Standard accounting",
                      "No limit",
                      "VAT charged on invoices issued; returns usually quarterly.",
                    ],
                    [
                      "Flat Rate Scheme",
                      "Up to £150,000",
                      "Fixed percentage of turnover; limited-cost firms pay 16.5%.",
                    ],
                    [
                      "Cash Accounting",
                      "Up to £1.35m",
                      "Pay VAT when customers pay you; reclaim when you pay suppliers.",
                    ],
                    [
                      "Annual Accounting",
                      "Up to £1.35m",
                      "One VAT return per year with advance payments.",
                    ],
                  ].map(([name, limit, desc]) => (
                    <TableRow key={name}>
                      <TableCell className="font-label text-label-md text-primary">
                        {name}
                      </TableCell>
                      <TableCell className="font-mono text-mono-sm">
                        {limit}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {desc}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 5. White — Quick VAT Calculator */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Quick tool"
              title="UK VAT calculator."
              description="See how adding or removing VAT affects your pricing."
            />
            <Card variant="ivory">
              <CardContent className="flex flex-col gap-gutter-md pt-gutter-lg">
                <div className="flex flex-wrap gap-gutter-sm">
                  <Button
                    type="button"
                    variant={vatMode === "add" ? "default" : "outline"}
                    onClick={() => setVatMode("add")}
                  >
                    Add VAT
                  </Button>
                  <Button
                    type="button"
                    variant={vatMode === "remove" ? "default" : "outline"}
                    onClick={() => setVatMode("remove")}
                  >
                    Remove VAT
                  </Button>
                  {([20, 5, 0] as const).map((r) => (
                    <Button
                      key={r}
                      type="button"
                      variant={rate === r ? "default" : "outline"}
                      onClick={() => setRate(r)}
                    >
                      {r}%
                    </Button>
                  ))}
                </div>
                <div className="grid grid-cols-1 items-end gap-gutter-md md:grid-cols-4">
                  <FormField
                    id="vat-amount"
                    label={
                      vatMode === "add"
                        ? "Amount excluding VAT (£)"
                        : "Amount including VAT (£)"
                    }
                  >
                    <Input
                      id="vat-amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </FormField>
                  <div className="rounded-md border border-border bg-card p-3">
                    <Metric value={`£${net.toFixed(2)}`} label="Net amount" />
                  </div>
                  <div className="rounded-md border border-border bg-card p-3">
                    <Metric
                      value={`£${vatAmt.toFixed(2)}`}
                      label={`VAT (${rate}%)`}
                    />
                  </div>
                  <div className="rounded-md border-2 border-primary bg-card p-3">
                    <Metric
                      value={`£${gross.toFixed(2)}`}
                      label="Total inc. VAT"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Six mistakes we fix */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Why applications get delayed"
              title="Six mistakes we fix before HMRC sees them."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {SIX_MISTAKES.map((item) => (
                <Card key={item.title} className="h-full">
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

        {/* 7. White — Scope */}
        <Section surface="white" divider>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            <Card>
              <CardHeader className="border-b border-border pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={ShieldCheck} framed size="sm" />
                  <CardTitle>Included</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2.5">
                  {[
                    "Threshold check and exact registration date",
                    "VAT scheme recommendation",
                    "Application prepared and filed with HMRC",
                    "Identity pack for directors living abroad",
                    "HMRC follow-up queries handled",
                    "Certificate & first-return next-steps guide",
                  ].map((i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 font-body text-body-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card variant="ivory">
              <CardHeader className="border-b border-border pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <FileCheck2 className="size-5 text-muted-foreground" />
                  <CardTitle>Not included</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2.5">
                  {[
                    "Quarterly VAT returns (available separately)",
                    "Back-dated VAT, penalties or HMRC disputes",
                    "Overseas companies without a UK Ltd (see overseas service)",
                    "Guaranteed HMRC approval or processing times",
                  ].map((i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 font-body text-body-sm text-muted-foreground"
                    >
                      <XCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
                <Separator className="my-4" />
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href="/services/eori-registration-uk">
                      Need GB EORI? (£60)
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/services/uk-vat-eori-registration-overseas-companies">
                      Overseas company?
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="white" divider />

        {/* 8. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  VAT registration: your questions.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on thresholds, non-resident rules, NI numbers
                  and VAT schemes.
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
                <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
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
              Get your VAT number without the guesswork.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £144 fixed. We check your date and scheme before anything reaches
              HMRC.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                  Register for VAT · £144
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_VAT} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Message us on WhatsApp
                </a>
              </Button>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-2 font-body text-body-sm text-ivory/80 hover:text-foreground"
            >
              <GoogleLogo className="size-4" />
              <span className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </span>
              <span>Verified client reviews on Google</span>
              <ArrowUpRight className="size-4 text-primary" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
