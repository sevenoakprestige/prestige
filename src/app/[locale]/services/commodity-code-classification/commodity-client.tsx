"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  CheckCircle2,
  Cpu,
  FileCheck2,
  FlaskConical,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Shirt,
  Star,
  Wrench,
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
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  COMMODITY_FAQS,
  COMMODITY_PAGE_URL,
  COMMODITY_REVIEWS,
  type CommodityServiceKey,
  COMPARISON_ROWS,
  EXPLAINED_CARDS,
  GOODS_CATEGORIES,
  GOOGLE_REVIEWS_URL,
  HERO_BENEFITS,
  PROCESS_STEPS,
  REPORT_BENEFITS,
  REPORT_SECTIONS,
  SERVICE_OPTIONS,
  WHAT_WE_NEED,
} from "./commodity-data";

const WA_BASE = buildWhatsAppUrl(
  "Hello Seven Oak Prestige team, I need help with UK commodity code classification."
);

const CATEGORY_ICONS = {
  vehicle: Car,
  ecommerce: Package,
  electronics: Cpu,
  machinery: Wrench,
  fashion: Shirt,
  cosmetics: FlaskConical,
} as const;

function buildSchemas() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "UK Customs Tariff & Commodity Code Classification",
      serviceType: "Commodity code and HS tariff classification",
      url: COMMODITY_PAGE_URL,
      description:
        "UK customs tariff and commodity code classification for products and vehicles. Written report with 8-digit export and 10-digit import codes, legal reasoning, duty and VAT from £79.",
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
        price: "79",
        priceCurrency: "GBP",
        url: COMMODITY_PAGE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COMMODITY_FAQS.map((f) => ({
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

export default function CommodityCodeClient() {
  const schemas = React.useMemo(() => buildSchemas(), []);

  // Code structure explorer
  const [explorerCode, setExplorerCode] = React.useState("9705100048");
  const cleanDigits = explorerCode.replace(/\D/g, "").slice(0, 10);

  // Order configurator
  const [service, setService] = React.useState<CommodityServiceKey>("products");
  const [stdQty, setStdQty] = React.useState(1);
  const [complexQty, setComplexQty] = React.useState(0);
  const [stdVehicleQty, setStdVehicleQty] = React.useState(1);
  const [classicVehicleQty, setClassicVehicleQty] = React.useState(0);
  const [reviewTier, setReviewTier] = React.useState<"10" | "25">("10");
  const [rulingQty, setRulingQty] = React.useState(1);
  const [express, setExpress] = React.useState(false);
  const [goodsDesc, setGoodsDesc] = React.useState("");
  const [movement, setMovement] = React.useState("import-gb");
  const [origin, setOrigin] = React.useState("");
  const [email, setEmail] = React.useState("");

  // Duty calculator
  const [customsValue, setCustomsValue] = React.useState("50000");
  const [currentRate, setCurrentRate] = React.useState("12");
  const [altRate, setAltRate] = React.useState("4");

  const dutyDiff = React.useMemo(() => {
    const val = Math.max(0, Number(customsValue) || 0);
    const c = Math.max(0, Number(currentRate) || 0);
    const a = Math.max(0, Number(altRate) || 0);
    return Math.round(val * (Math.abs(c - a) / 100));
  }, [customsValue, currentRate, altRate]);

  const subtotal = React.useMemo(() => {
    if (service === "products") return stdQty * 79 + complexQty * 149;
    if (service === "vehicle")
      return stdVehicleQty * 99 + classicVehicleQty * 199;
    if (service === "review") return reviewTier === "10" ? 395 : 795;
    if (service === "ruling") return rulingQty * 249;
    return 0;
  }, [
    service,
    stdQty,
    complexQty,
    stdVehicleQty,
    classicVehicleQty,
    reviewTier,
    rulingQty,
  ]);

  const total =
    express && service !== "repayment" ? Math.round(subtotal * 1.5) : subtotal;

  const orderWaUrl = React.useMemo(() => {
    const lines = [
      "Hello Seven Oak Prestige team, I would like commodity code classification.",
      `Service: ${service}`,
      service !== "repayment"
        ? `Estimated total: £${total}${express ? " (Express)" : ""}`
        : "Quote requested for duty repayment claim",
      `Movement: ${movement}`,
      goodsDesc ? `Goods: ${goodsDesc}` : "",
      origin ? `Origin: ${origin}` : "",
      email ? `Email: ${email}` : "",
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join("\n"));
  }, [service, total, express, movement, goodsDesc, origin, email]);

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
              { label: "Commodity Code Classification" },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pt-2">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">
                  UK commodity codes · Written report · No VAT
                </span>
                <Heading as="h1" variant="display-md">
                  Know your commodity code{" "}
                  <span className="text-gold">before you ship.</span>
                </Heading>
                <Text variant="body-lg" muted prose>
                  Your commodity code sets the duty, import VAT and licences for
                  every shipment. We classify your goods under UK tariff rules
                  and deliver a clear written report with reasoning,{" "}
                  <strong className="font-label text-foreground">
                    from £79 per product
                  </strong>
                  .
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
                    <span>Classify my product</span>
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
              <Text variant="body-sm" muted>
                For UK companies and non-resident owners alike · Handled by
                email and WhatsApp
              </Text>
            </div>

            {/* White card inside Forest hero: Code Structure Explorer */}
            <div className="lg:col-span-5">
              <Card data-surface="white" className="shadow-xl">
                <CardHeader className="gap-gutter-xs pb-gutter-sm">
                  <span className="eyebrow">Code structure explorer</span>
                  <CardTitle className="font-headline text-headline-sm">
                    Break down any UK commodity code
                  </CardTitle>
                  <CardDescription>
                    Example: 9705 10 00 48 (HMRC Advance Tariff Ruling).
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <FormField
                    id="commodity-explorer"
                    label="Type a commodity code (up to 10 digits)"
                  >
                    <Input
                      id="commodity-explorer"
                      value={explorerCode}
                      onChange={(e) => setExplorerCode(e.target.value)}
                      placeholder="e.g. 9705 10 00 48"
                      className="font-mono tracking-wider"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-gutter-sm">
                    {[
                      {
                        label: "Chapter · 2 digits",
                        desc: "Broad family of goods",
                        digits: cleanDigits.slice(0, 2) || "—",
                      },
                      {
                        label: "Heading · 4 digits",
                        desc: "Product group",
                        digits: cleanDigits.slice(0, 4) || "—",
                      },
                      {
                        label: "HS subheading · 6 digits",
                        desc: "Shared worldwide",
                        digits: cleanDigits.slice(0, 6) || "—",
                      },
                      {
                        label: "UK export code · 8 digits",
                        desc: "Used on export declarations",
                        digits: cleanDigits.slice(0, 8) || "—",
                      },
                      {
                        label: "UK import code · 10 digits",
                        desc: "Used on import declarations",
                        digits: cleanDigits.slice(0, 10) || "—",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary px-3 py-2"
                      >
                        <div>
                          <Text as="p" variant="label-sm">
                            {row.label}
                          </Text>
                          <Text as="p" variant="body-sm" muted>
                            {row.desc}
                          </Text>
                        </div>
                        <Badge variant="ghost" className="font-mono tabular-nums">{row.digits}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Metrics Band */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            <Metric value="£79" label="Per standard product, no VAT" />
            <Metric value="In writing" label="Reasoning you can show HMRC" />
            <Metric value="GB and NI" label="Tariff rules applied correctly" />
            <Metric
              value="5.0 / 5"
              label="Verified on Google"
              sublabel="Read independent client reviews"
            />
          </div>
        </Section>

        {/* 3. White — Goods we classify */}
        <Section id="goods" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What are you importing?"
              title="Classification for a wide range of goods."
              description="Each product follows its own rules in the UK tariff. Choose your category to get started."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {GOODS_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                return (
                  <Card
                    key={cat.id}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <CardHeader className="gap-gutter-sm">
                        <BrandIcon icon={Icon} framed />
                        <CardTitle className="text-title-md">
                          {cat.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Text variant="body-sm" muted>
                          {cat.description}
                        </Text>
                      </CardContent>
                    </div>
                    <CardFooter className="flex-col items-start gap-gutter-sm">
                      <Text as="span" variant="mono-sm" className="text-primary">
                        {cat.price}
                      </Text>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setService(cat.serviceKey);
                          document
                            .getElementById("pricing")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        {cat.cta}
                        <ArrowRight strokeWidth={1.75} />
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Order Configurator */}
        <Section id="pricing" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Fixed prices · order online"
              title="Tell us what you need. See your exact price."
              description="Clear fees with no VAT added. After you get started, we email a short questionnaire and prepare your report."
            />

            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">
              <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                {/* Step 1: shadcn/ui RadioGroup + Card variants */}
                <div className="flex flex-col gap-gutter-sm">
                  <Text as="span" variant="label-md" className="text-primary">
                    1. What do you need?
                  </Text>
                  <RadioGroup
                    value={service}
                    onValueChange={(val) =>
                      setService(val as CommodityServiceKey)
                    }
                    className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2"
                  >
                    {SERVICE_OPTIONS.map((opt) => {
                      const selected = service === opt.key;
                      const id = `svc-${opt.key}`;
                      return (
                        <label key={opt.key} htmlFor={id} className="cursor-pointer">
                          <Card
                            variant={selected ? "selected" : "interactive"}
                            className="h-full"
                          >
                            <CardContent className="flex items-start gap-gutter-sm p-gutter-md">
                              <RadioGroupItem
                                value={opt.key}
                                id={id}
                                className="mt-0.5 shrink-0"
                              />
                              <div className="flex flex-col gap-1">
                                <Text as="span" variant="label-md">
                                  {opt.title}
                                </Text>
                                <Text as="span" variant="body-sm" muted>
                                  {opt.subtitle}
                                </Text>
                                <Text
                                  as="span"
                                  variant="mono-sm"
                                  className="pt-1 text-primary"
                                >
                                  {opt.priceLabel}
                                </Text>
                              </div>
                            </CardContent>
                          </Card>
                        </label>
                      );
                    })}
                  </RadioGroup>
                </div>

                {/* Step 2: Quantities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-title-md">
                      2. Your order
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-gutter-sm">
                    {service === "products" && (
                      <>
                        <QtyRow
                          label="Standard products"
                          sublabel="One main material or clear function · £79 each"
                          value={stdQty}
                          onChange={setStdQty}
                        />
                        <QtyRow
                          label="Complex products"
                          sublabel="Electronics, machines, parts, blends, sets, cosmetics · £149 each"
                          value={complexQty}
                          onChange={setComplexQty}
                        />
                      </>
                    )}
                    {service === "vehicle" && (
                      <>
                        <QtyRow
                          label="Standard vehicles"
                          sublabel="Everyday cars, vans and motorcycles · £99 each"
                          value={stdVehicleQty}
                          onChange={setStdVehicleQty}
                        />
                        <QtyRow
                          label="Classic or specialist vehicles"
                          sublabel="Collectors’ or modified vehicles · £199 each"
                          value={classicVehicleQty}
                          onChange={setClassicVehicleQty}
                        />
                      </>
                    )}
                    {service === "review" && (
                      <div className="flex flex-wrap gap-gutter-sm">
                        <Button
                          type="button"
                          variant={reviewTier === "10" ? "default" : "outline"}
                          onClick={() => setReviewTier("10")}
                        >
                          Up to 10 codes · £395
                        </Button>
                        <Button
                          type="button"
                          variant={reviewTier === "25" ? "default" : "outline"}
                          onClick={() => setReviewTier("25")}
                        >
                          Up to 25 codes · £795
                        </Button>
                      </div>
                    )}
                    {service === "ruling" && (
                      <QtyRow
                        label="Products needing a ruling"
                        sublabel="One HMRC Advance Tariff Ruling application per product · £249 each"
                        value={rulingQty}
                        onChange={setRulingQty}
                      />
                    )}
                    {service === "repayment" && (
                      <Text variant="body-sm" muted>
                        Every duty repayment claim (C285) is quoted
                        individually. Have your import declaration reference
                        (MRN), invoice and proof of duty paid ready.
                      </Text>
                    )}
                  </CardContent>
                </Card>

                {/* Step 3: Goods details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-title-md">
                      3. About your goods
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-gutter-md">
                    <FormField id="goods-desc" label="Describe your goods">
                      <Textarea
                        id="goods-desc"
                        value={goodsDesc}
                        onChange={(e) => setGoodsDesc(e.target.value)}
                        placeholder="e.g. Men's 100% cotton knitted T-shirt, imported from Bangladesh"
                        rows={3}
                      />
                    </FormField>
                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField
                        id="goods-movement"
                        label="Where do the goods move?"
                      >
                        <Select value={movement} onValueChange={setMovement}>
                          <SelectTrigger id="goods-movement">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="import-gb">
                              Importing into Great Britain
                            </SelectItem>
                            <SelectItem value="export-gb">
                              Exporting from Great Britain
                            </SelectItem>
                            <SelectItem value="both">
                              Both importing and exporting
                            </SelectItem>
                            <SelectItem value="ni">
                              Moving into Northern Ireland
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormField>
                      <FormField
                        id="goods-origin"
                        label="Country of origin (if known)"
                      >
                        <Input
                          id="goods-origin"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                          placeholder="e.g. China, Bangladesh, EU"
                        />
                      </FormField>
                    </div>
                    <FormField
                      id="goods-email"
                      label="Email for your questionnaire and report"
                    >
                      <Input
                        id="goods-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                      />
                    </FormField>
                    {service !== "repayment" && (
                      <label className="flex cursor-pointer items-start gap-gutter-sm rounded-md border border-border bg-secondary p-gutter-md">
                        <Checkbox
                          checked={express}
                          onCheckedChange={(v) => setExpress(Boolean(v))}
                        />
                        <Text as="span" variant="body-sm">
                          <strong className="font-label">Express (+50%)</strong>{" "}
                          — Goods at the port or urgent shipment? Your report is
                          prioritised ahead of standard orders.
                        </Text>
                      </label>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Order summary card */}
              <div className="lg:col-span-5">
                <Card className="sticky top-28 shadow-md">
                  <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                    <span className="eyebrow">Order summary</span>
                    <CardTitle>Fixed-price promise</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-gutter-md">
                    <div className="flex items-baseline justify-between">
                      <Text as="span" variant="label-md" muted>
                        {service === "repayment"
                          ? "Pricing"
                          : "Estimated total"}
                      </Text>
                      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        {service === "repayment" ? "Custom quote" : `£${total}`}
                      </span>
                    </div>
                    <Text variant="body-sm" muted>
                      No VAT added · one-off payment. If a product turns out to
                      be complex, we confirm before starting — nothing extra is
                      charged without your agreement.
                    </Text>
                    <div className="flex flex-col gap-gutter-sm">
                      <Button asChild size="lg" className="w-full">
                        <a
                          href={orderWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {service === "repayment"
                            ? "Request my quote"
                            : `Proceed · £${total}`}
                          <ArrowRight strokeWidth={1.75} />
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="w-full"
                      >
                        <a
                          href={orderWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle strokeWidth={1.75} />
                          Ask before ordering
                        </a>
                      </Button>
                    </div>
                    <Separator />
                    <ul className="flex flex-col gap-2 font-body text-body-sm text-foreground">
                      <li className="flex items-center gap-2">
                        <Check
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        Written report within 3 working days
                      </li>
                      <li className="flex items-center gap-2">
                        <Check
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        Full refund if cancelled before work starts
                      </li>
                      <li className="flex items-center gap-2">
                        <Check
                          strokeWidth={1.75}
                          className="size-4 text-primary"
                        />
                        Product specifications kept strictly confidential
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </Section>

        {/* 5. White — Commodity codes explained */}
        <Section id="explained" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Commodity codes explained"
              title="What is a commodity code?"
              description="It identifies your goods on a customs declaration, sets duty and import VAT, and shows whether licences or quotas apply."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {EXPLAINED_CARDS.map((card) => (
                <Card key={card.title} variant="ivory" className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {card.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Alert>
              <ShieldCheck className="size-4" />
              <AlertTitle>Why the obvious code is not always right</AlertTitle>
              <AlertDescription>
                In a published Advance Tariff Ruling (March 2026), HMRC
                classified a 1989 Range Rover Classic under chapter 97 (
                <strong className="font-mono">9705 10 00 48</strong>,
                collectors’ piece) rather than chapter 87 with ordinary
                vehicles. Classification follows legal rules, not assumptions.
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* 6. Ivory — Sample Report */}
        <Section id="sample-report" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What you receive"
              title="A written report you can show HMRC, your agent and auditors."
              description="Sample report for a men’s 100% cotton knitted jersey T-shirt — showing the depth every product receives."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12">
              <Card className="lg:col-span-8">
                <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="eyebrow">
                      Sample Report · SOP-HS-SAMPLE
                    </span>
                    <Badge variant="ghost" className="font-mono tabular-nums">6109 10 00 10</Badge>
                  </div>
                  <CardTitle>
                    T-shirt, men’s, 100% cotton, knitted jersey
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-3">
                    {[
                      { label: "UK import (10 digits)", code: "6109 10 00 10" },
                      { label: "UK export (8 digits)", code: "6109 10 00" },
                      { label: "HS code (worldwide)", code: "6109 10" },
                    ].map((c) => (
                      <div
                        key={c.label}
                        className="rounded-md border border-border bg-secondary p-3"
                      >
                        <Text as="p" variant="label-sm" muted>
                          {c.label}
                        </Text>
                        <p className="font-mono text-title-md font-semibold tabular-nums text-primary">
                          {c.code}
                        </p>
                      </div>
                    ))}
                  </div>
                  <dl className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
                    {REPORT_SECTIONS.map((row) => (
                      <div
                        key={row.label}
                        className="border-b border-border pb-2.5"
                      >
                        <dt className="font-label text-label-sm text-foreground">
                          {row.label}
                        </dt>
                        <dd className="font-body text-body-sm text-muted-foreground">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>

              <div className="flex flex-col gap-gutter-sm lg:col-span-4">
                <Heading as="h3" variant="headline-sm">
                  What each part does for you
                </Heading>
                {REPORT_BENEFITS.map((b) => (
                  <Card key={b.title}>
                    <CardContent className="pt-gutter-md">
                      <Text as="p" variant="label-md">
                        {b.title}
                      </Text>
                      <Text variant="body-sm" muted>
                        {b.description}
                      </Text>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 7. White — How it works */}
        <Section id="how-it-works" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="From product details to a defensible code in five steps."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((item) => (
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

            <Card>
              <CardHeader className="gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <BrandIcon icon={FileCheck2} framed size="sm" />
                  <CardTitle>What we need from you</CardTitle>
                </div>
                <CardDescription>
                  Send what you have — we ask for anything missing so you never
                  have to guess.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WHAT_WE_NEED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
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
          </div>
        </Section>

        {/* 8. Ivory — Duty Calculator */}
        <Section id="calculator" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What a wrong code costs"
              title="See how a different duty rate changes your bill."
              description="Duty is charged on customs value (often including freight and insurance). Illustration only."
            />
            <Card>
              <CardContent className="grid grid-cols-1 items-end gap-gutter-md pt-gutter-lg md:grid-cols-4">
                <FormField id="calc-value" label="Annual customs value (£)">
                  <Input
                    id="calc-value"
                    type="number"
                    value={customsValue}
                    onChange={(e) => setCustomsValue(e.target.value)}
                  />
                </FormField>
                <FormField id="calc-current" label="Current duty rate (%)">
                  <Input
                    id="calc-current"
                    type="number"
                    value={currentRate}
                    onChange={(e) => setCurrentRate(e.target.value)}
                  />
                </FormField>
                <FormField id="calc-alt" label="Alternative duty rate (%)">
                  <Input
                    id="calc-alt"
                    type="number"
                    value={altRate}
                    onChange={(e) => setAltRate(e.target.value)}
                  />
                </FormField>
                <div className="rounded-md border border-border bg-secondary p-gutter-md">
                  <Metric
                    value={`£${dutyDiff.toLocaleString("en-GB")}`}
                    label="Annual duty difference"
                    sublabel={`Over 3 years: £${(dutyDiff * 3).toLocaleString("en-GB")}`}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 9. White — Comparison Table */}
        <Section id="compare" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Your options compared"
              title="Guessing, a free tool, or a classification you can rely on."
            />
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>What matters</TableHead>
                    <TableHead>Supplier’s code</TableHead>
                    <TableHead>Online code finder</TableHead>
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
                        {row.supplier}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.tool}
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

        {/* Client reviews (shared landing page carousel) */}
        <ReviewsSection surface="ivory" divider />

        {/* 11. White — Standard FAQ Section */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Customs tariff classification: your questions answered.
                </Heading>
                <Text variant="body-md" muted>
                  Clear guidance on codes, rulings, vehicles and duty
                  repayments.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {COMMODITY_FAQS.map((faq, idx) => (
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

        {/* 12. Ivory — Related Services */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Trading with the UK"
              title="Everything else you need to import and export."
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
              {[
                {
                  title: "EORI registration",
                  desc: "£60 · The GB number every importer and exporter needs.",
                  href: "/services/eori-registration-uk",
                  cta: "Get my EORI",
                },
                {
                  title: "VAT registration",
                  desc: "£144 · So you can reclaim import VAT and stay compliant.",
                  href: "/services/vat-registration-uk",
                  cta: "Register for VAT",
                },
                {
                  title: "UK company formation",
                  desc: "For founders selling into the UK from abroad.",
                  href: "/services/uk-company-formation-for-non-residents",
                  cta: "See packages",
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
                    <Button asChild variant="outline" size="sm">
                      <Link href={item.href}>
                        {item.cta}
                        <ArrowRight strokeWidth={1.75} />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 13. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Stop guessing your commodity codes.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              The right UK code, with written reasoning, from £79 per product.
              No VAT added.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pricing">
                  Classify my products
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={WA_BASE} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  Message us on WhatsApp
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

function QtyRow({
  label,
  sublabel,
  value,
  onChange,
}: {
  label: string;
  sublabel: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-gutter-md rounded-md border border-border bg-secondary p-3">
      <div>
        <Text as="p" variant="label-md">
          {label}
        </Text>
        <Text as="p" variant="body-sm" muted>
          {sublabel}
        </Text>
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
        >
          <Minus className="size-4" />
        </Button>
        <span className="w-6 text-center font-mono text-mono-md font-semibold tabular-nums text-foreground">
          {value}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(value + 1)}
        >
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
}
