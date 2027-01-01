"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Globe2,
  MessageCircle,
  Package,
  ShieldCheck,
  Star,
  Truck,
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

const PAGE_URL = "https://www.sevenoakprestige.com/services/eori-registration-uk";
const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/fd2BkWa9PDvqbbW26";
const WA_EORI = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I would like EORI registration (£60 all-in) for my UK company.\nCompany name: \nCompany number: "
);

const ROUTES = [
  { id: "gb-eu", label: "Great Britain ↔ EU", needs: "GB" },
  { id: "gb-row", label: "Great Britain ↔ rest of the world", needs: "GB" },
  { id: "gb-ni", label: "Great Britain ↔ Northern Ireland", needs: "GB+XI" },
  { id: "ni-row", label: "Northern Ireland ↔ outside the EU", needs: "GB+XI" },
  { id: "ni-eu", label: "Only Northern Ireland ↔ EU", needs: "NONE" },
] as const;

const HERO_BENEFITS = [
  "GB EORI applied for with HMRC",
  "XI EORI included when needed",
  "CDS subscription set up",
  "Non-resident directors welcome",
  "Usually issued the same day",
  "£60 all-in, no VAT added",
] as const;

const COMPARISON_ROWS = [
  { feature: "Price", sevenOak: "£60, no VAT added", others: "Varies, VAT often added" },
  { feature: "GB and XI checked", sevenOak: "Included", others: "Left to you" },
  { feature: "CDS subscription set up", sevenOak: "Included", others: "Sometimes" },
  { feature: "Documents listed upfront", sevenOak: "Yes", others: "Rarely" },
  { feature: "Directors living abroad", sevenOak: "Rule explained clearly", others: "Little detail" },
  { feature: "VAT & commodity codes", sevenOak: "Same team", others: "Rarely offered" },
] as const;

const FAQS = [
  {
    q: "What is an EORI number?",
    a: "An Economic Operators Registration and Identification (EORI) number identifies your business to customs. Freight forwarders, couriers and customs agents require it before moving goods across borders.",
  },
  {
    q: "What is the difference between a GB and an XI EORI number?",
    a: "A GB EORI covers Great Britain (England, Scotland and Wales). An XI EORI covers goods moving to or from Northern Ireland and uses the same digits with an XI prefix. You must hold a GB number first.",
  },
  {
    q: "What does an EORI number look like?",
    a: "GB followed by 12 digits (e.g. GB123456789000). If VAT-registered, the first 9 digits match your VAT number.",
  },
  {
    q: "Do I need to be VAT-registered first?",
    a: "No. You can apply for an EORI number without being VAT-registered.",
  },
  {
    q: "I live outside the UK — can my UK company get a GB EORI?",
    a: "Usually yes. HMRC normally requires UK premises, and a London registered office counts for a UK limited company.",
  },
  {
    q: "How long does HMRC take?",
    a: "A GB EORI is usually issued immediately, or up to 5 working days if checked. An XI EORI follows within around 5 days.",
  },
  {
    q: "How much does it cost?",
    a: "£60 all-in, including an XI number where needed and your Customs Declaration Service (CDS) subscription. No VAT added.",
  },
  {
    q: "What is the Customs Declaration Service (CDS)?",
    a: "HMRC’s platform for import and export declarations. Subscribing links your EORI so your customs agent can declare goods and you can view duty and import VAT statements.",
  },
] as const;

export default function EoriRegistrationPageEn() {
  const [selectedRoutes, setSelectedRoutes] = React.useState<string[]>(["gb-row"]);
  const [vatNumber, setVatNumber] = React.useState("");

  const toggleRoute = (id: string) => {
    setSelectedRoutes((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const needsXi = selectedRoutes.some((r) => r === "gb-ni" || r === "ni-row");
  const needsGb = selectedRoutes.some((r) => r !== "ni-eu");
  const cleanVat = vatNumber.replace(/\D/g, "").slice(0, 9);
  const previewNumber =
    cleanVat.length === 9
      ? `${needsXi ? "GB / XI" : "GB"} ${cleanVat}000`
      : needsXi
      ? "GB + XI 12 digits"
      : "GB 12 digits";

  const schemas = React.useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "UK EORI Number Application",
        serviceType: "GB and XI EORI registration with CDS subscription",
        url: PAGE_URL,
        description:
          "Get a GB EORI number for your UK company, plus XI for Northern Ireland and Customs Declaration Service access. £60 all-in, no VAT added.",
        areaServed: "Worldwide",
        provider: {
          "@type": "Organization",
          name: "Seven Oak Prestige",
          url: "https://www.sevenoakprestige.com/",
        },
        offers: {
          "@type": "Offer",
          price: "60",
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
              { label: "EORI Registration UK" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  EORI registration · GB + XI + CDS · No VAT added
                </span>
                <Heading as="h1" variant="display-md">
                  Get your UK EORI number.{" "}
                  <span className="text-gold">
                    Customs-ready, not just registered.
                  </span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  We apply for your GB EORI, add an XI EORI for Northern Ireland
                  when you need one, and subscribe you to HMRC’s Customs
                  Declaration Service so your freight forwarder can clear goods.{" "}
                  <strong className="font-label text-foreground">
                    £60 all-in, no VAT added.
                  </strong>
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
                  <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                    <span>Get my EORI number · £60</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Message us on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* White Route Selector Card */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Quick check</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Which EORI number do you need?
                  </CardTitle>
                  <CardDescription>
                    Select every route your goods will take.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    {ROUTES.map((route) => (
                      <label
                        key={route.id}
                        className="flex cursor-pointer items-center gap-gutter-sm rounded-md border border-border bg-secondary px-3 py-2.5 font-body text-body-sm"
                      >
                        <Checkbox
                          checked={selectedRoutes.includes(route.id)}
                          onCheckedChange={() => toggleRoute(route.id)}
                        />
                        <span>{route.label}</span>
                      </label>
                    ))}
                  </div>
                  <Input
                    value={vatNumber}
                    onChange={(e) => setVatNumber(e.target.value)}
                    placeholder="Optional: UK VAT number (9 digits)"
                  />
                  <div className="rounded-md border border-border bg-secondary p-3">
                    <Text as="p" variant="label-sm" muted>
                      {!needsGb && selectedRoutes.length > 0
                        ? "You may not need a GB EORI"
                        : "Your EORI format"}
                    </Text>
                    <p className="font-mono text-title-md font-semibold tabular-nums text-primary">
                      {selectedRoutes.length === 0
                        ? "Choose a route above"
                        : previewNumber}
                    </p>
                  </div>
                  <Button asChild size="lg" className="w-full">
                    <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                      Apply for £60 all-in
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
            <Metric value="£60" label="All-in, no VAT added" />
            <Metric value="GB + XI" label="Both numbers, one price" />
            <Metric value="CDS" label="Subscription included" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — GB or XI */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="GB or XI"
              title="Which EORI number your company needs."
            />
            <CrossBorderFlowAnimation locale="en" variant="eori" />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  icon: Truck,
                  code: "GB",
                  title: "Great Britain",
                  desc: "Moving goods between England, Scotland or Wales and any other country, including the EU or Northern Ireland.",
                },
                {
                  icon: Globe2,
                  code: "XI",
                  title: "Northern Ireland",
                  desc: "Moving goods between Northern Ireland and countries outside the EU. Same digits, XI prefix — GB number required first.",
                },
                {
                  icon: Package,
                  code: "None",
                  title: "Services only",
                  desc: "If you only sell services like consulting or software, you do not need an EORI number.",
                },
              ].map((item) => (
                <Card key={item.title} variant="ivory">
                  <CardHeader className="gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <BrandIcon icon={item.icon} framed size="sm" />
                      <Badge variant="ghost" className="font-mono tabular-nums">{item.code}</Badge>
                    </div>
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

        {/* 4. Ivory — Pricing & What we need */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
            <Card variant="selected">
              <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                <span className="eyebrow">Transparent pricing</span>
                <CardTitle>EORI registration — £60 all-in</CardTitle>
                <CardDescription>
                  No account to create and no VAT added.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-gutter-md">
                <ul className="flex flex-col gap-2.5">
                  {[
                    "GB EORI number applied for with HMRC",
                    "XI EORI for Northern Ireland when needed",
                    "Customs Declaration Service (CDS) subscription",
                    "Government Gateway set up if needed",
                    "EORI checked on the official register",
                    "Founders outside the UK welcome",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-body text-body-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <Button asChild size="lg" className="w-full">
                  <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                    Pay £60 securely
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                <span className="eyebrow">What we need from you</span>
                <CardTitle>Five details. Ten minutes.</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-3">
                  {[
                    "Company number from your certificate of incorporation",
                    "10-digit Unique Taxpayer Reference (UTR) from HMRC",
                    "Start date and SIC code (we can check these for you)",
                    "VAT number and start date, if already VAT-registered",
                    "Contact details for HMRC and your freight forwarder",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-sm"
                    >
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. White — Comparison */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Compare before you choose"
              title="An EORI number is the start. Customs-ready is the goal."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Feature</TableHead>
                    <TableHead className="text-primary">
                      Seven Oak Prestige
                    </TableHead>
                    <TableHead>Many online providers</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-label text-label-md text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell className="font-label text-label-md text-primary">
                        {row.sevenOak}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.others}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Section>

        {/* 6. Ivory — Related Services */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Ready to trade goods"
              title="Everything else your goods need to clear customs."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "VAT registration",
                  desc: "Required above £90,000, or before your first UK sale if run from abroad.",
                  price: "£144 all-in",
                  href: "/services/vat-registration-uk",
                },
                {
                  title: "Commodity code classification",
                  desc: "Written UK tariff report so you pay the right duty from day one.",
                  price: "from £79",
                  href: "/services/commodity-code-classification",
                },
                {
                  title: "Overseas VAT & EORI",
                  desc: "Register your existing foreign company with no UK company needed.",
                  price: "£599 bundle",
                  href: "/services/uk-vat-eori-registration-overseas-companies",
                },
              ].map((item) => (
                <Card
                  key={item.title}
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
        <ReviewsSection surface="white" divider />

        {/* 7. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  EORI numbers: your questions answered.
                </Heading>
                <Text variant="body-md" muted>
                  Clear answers on GB, XI, CDS and non-resident eligibility.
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
                <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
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
              Be ready before your goods reach the border.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              GB and XI EORI numbers with CDS access. £60 all-in, no VAT added.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
                  Get my EORI number
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_EORI} target="_blank" rel="noopener noreferrer">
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
