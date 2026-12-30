"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  FileText,
  Hash,
  Home,
  Loader2,
  Lock,
  MessageCircle,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ICO_CHECKOUT_URL,
  ICO_COMPARISON,
  ICO_DELIVERABLES,
  ICO_FAQ_SCHEMA,
  ICO_FAQS,
  ICO_GOOD_TO_KNOW,
  ICO_HERO_POINTS,
  ICO_KEY_FACTS,
  ICO_ORDER_INCLUDED,
  ICO_SERVICE_SCHEMA,
  ICO_STEPS,
  ICO_SUMMARY_ROWS,
  ICO_WA_LETTER,
  ICO_WA_QUESTION,
  ICO_WA_QUOTE,
  ICO_WHO_ROWS,
} from "./ico-data";

const DELIVERABLE_ICONS = [Hash, FileText, Search, Calendar] as const;
const GOOD_TO_KNOW_ICONS = [Lock, Home, Building2, ShieldAlert] as const;

export default function IcoRegistrationClient() {
  const [previewName, setPreviewName] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [companyNumber, setCompanyNumber] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [nameEdited, setNameEdited] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [statusError, setStatusError] = React.useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("order") === "success") {
      setOrderSuccess(true);
    }
  }, []);

  const displayRegisterName =
    (previewName || companyName).trim().toUpperCase() || "YOUR COMPANY LTD";

  const handlePreviewChange = (value: string) => {
    const trimmed = value.slice(0, 80);
    setPreviewName(trimmed);
    if (!nameEdited) {
      setCompanyName(trimmed);
    }
  };

  const handleCompanyChange = (value: string) => {
    setNameEdited(true);
    setCompanyName(value);
    setPreviewName(value.slice(0, 80));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCompany = companyName.trim();
    const trimmedEmail = email.trim();
    const trimmedNumber = companyNumber.trim();

    if (!trimmedCompany) {
      setStatusError("Please enter your company name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatusError(
        "Please enter a valid email so we can send your questionnaire."
      );
      return;
    }

    setSubmitting(true);
    setStatusError(null);

    try {
      const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "begin_checkout",
        service: "ico",
        value: 94,
        currency: "GBP",
      });
    } catch {
      // ignore analytics errors
    }

    try {
      const res = await fetch(ICO_CHECKOUT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: "ico",
          company: trimmedCompany,
          number: trimmedNumber,
          email: trimmedEmail,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string };
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("Checkout unavailable");
    } catch {
      setSubmitting(false);
      setStatusError("fallback");
    }
  };

  const waFallbackUrl = `https://wa.me/447447488755?text=${encodeURIComponent(
    `Hello Seven Oak Prestige team, I would like ICO registration (£94) for ${companyName.trim()}. Company number: ${companyNumber.trim() || "-"}.`
  )}`;

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ICO_SERVICE_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ICO_FAQ_SCHEMA) }}
      />

      <main>
        {/* 1. Forest Green Hero */}
        <Section surface="forest" className="pt-28 pb-14 md:pt-32 md:pb-20">
          <div className="flex flex-col gap-gutter-lg">
            <PageBreadcrumb
              surface="forest"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "ICO registration" },
              ]}
            />

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col gap-gutter-md">
                <span className="eyebrow">
                  Data protection for UK companies
                </span>

                <Heading as="h1" variant="display-lg" className="max-w-2xl">
                  ICO registration for your UK company.{" "}
                  <span className="text-white/85">£94, ICO fee included.</span>
                </Heading>

                <Text variant="body-lg" className="font-medium text-white">
                  Registered properly. Certificate in your inbox.
                </Text>

                <Text variant="body-md" muted className="max-w-xl">
                  If your company uses people&apos;s personal data, UK law
                  usually requires it to register with the ICO and pay a yearly
                  fee. We check whether you need it, complete the registration,
                  pay the ICO fee and email your certificate.
                </Text>

                <ul className="grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {ICO_HERO_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 font-body text-body-sm text-ivory/90"
                    >
                      <Check
                        strokeWidth={2}
                        className="mt-0.5 size-4 shrink-0 text-white"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-gutter-sm pt-2 sm:flex-row sm:flex-wrap">
                  <Button asChild size="lg">
                    <a href="#order">
                      <span>Register my company £94</span>
                      <ArrowRight strokeWidth={1.75} />
                    </a>
                  </Button>
                  <Button asChild variant="gold-outline" size="lg">
                    <a
                      href={ICO_WA_QUESTION}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      <span>Message us on WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>

              {/* Right Summary Card */}
              <div data-surface="white">
                <Card variant="elevated" className="border-white/10">
                  <CardHeader>
                    <CardTitle className="font-headline text-title-lg text-primary">
                      ICO registration
                    </CardTitle>
                    <CardDescription>
                      One UK company · 12 months
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <dl className="divide-y divide-border">
                      {ICO_SUMMARY_ROWS.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-4 py-2.5 font-body text-body-sm"
                        >
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd className="shrink-0 font-semibold text-primary">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="flex items-baseline justify-between border-t border-border pt-4">
                      <span className="font-body text-body-md font-semibold text-foreground">
                        Total
                      </span>
                      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        £94{" "}
                        <span className="font-body text-label-sm font-normal text-muted-foreground">
                          no VAT
                        </span>
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex-col items-stretch gap-3">
                    <Button asChild size="lg" className="w-full">
                      <a href="#order">
                        <span>Register my company</span>
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                    <Text variant="label-sm" muted className="text-center">
                      Secure card payment by Stripe
                    </Text>
                    <div className="rounded-lg bg-secondary/70 px-3.5 py-2.5 font-body text-label-sm text-foreground">
                      <strong className="font-semibold">
                        Had a letter from the ICO?
                      </strong>{" "}
                      <a
                        href="#letter"
                        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      >
                        See what to do
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            {ICO_KEY_FACTS.map((fact) =>
              "href" in fact && fact.href ? (
                <a
                  key={fact.label}
                  href={fact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group transition-opacity hover:opacity-80"
                >
                  <Metric value={fact.value} label={`${fact.label} ↗`} />
                </a>
              ) : (
                <Metric
                  key={fact.label}
                  value={fact.value}
                  label={fact.label}
                />
              )
            )}
          </div>
        </Section>

        {/* 3. White — Who Needs It */}
        <Section id="who" surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Who needs it"
              title="Does your company need to register with the ICO?"
              description="It depends on what your company does with personal data, such as names, emails, client files or camera images."
            />

            <Card className="overflow-hidden border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-white">
                      What your company does
                    </TableHead>
                    <TableHead className="w-[180px] text-white">
                      ICO registration?
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ICO_WHO_ROWS.map((row) => (
                    <TableRow key={row.activity}>
                      <TableCell className="font-medium text-foreground">
                        {row.activity}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            row.tone === "yes"
                              ? "default"
                              : row.tone === "maybe"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {row.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <Text variant="label-sm" muted>
              A guide only, because one activity can change the answer. We check
              your company&apos;s case before we apply.
            </Text>

            <Card variant="ivory" className="border-l-4 border-l-primary p-5 sm:p-6">
              <Text variant="body-md" className="leading-relaxed text-foreground">
                ICO registration is the yearly data protection fee that most UK
                companies using personal data must pay to the Information
                Commission&apos;s Office. Seven Oak Prestige completes it for
                £94, with the tier 1 ICO fee included and no VAT added. We check
                whether your company needs it, submit the application, and email
                your registration number and certificate.
              </Text>
            </Card>
          </div>
        </Section>

        {/* 4. Ivory — Received a Letter */}
        <Section id="letter" surface="ivory" divider>
          <Card className="border-l-4 border-l-primary bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <Heading as="h2" variant="headline-sm">
                  Received a letter from the ICO?
                </Heading>
                <Text variant="body-md" muted>
                  The ICO writes to UK companies about the data protection fee,
                  usually at the registered office. It asks you to pay, or to
                  explain why your company is exempt. Don&apos;t leave it
                  unanswered: message us and we&apos;ll take it from there.
                </Text>
              </div>
              <Button asChild size="lg" className="shrink-0">
                <a
                  href={ICO_WA_LETTER}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Message us on WhatsApp</span>
                </a>
              </Button>
            </div>
          </Card>
        </Section>

        {/* 5. White — Order £94 */}
        <Section id="order" surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="One clear price"
              title="£94. The ICO fee is already in it."
              description="Order in a minute. We email your short questionnaire straight after payment."
            />

            {orderSuccess && (
              <Alert variant="forest">
                <ShieldCheck strokeWidth={1.75} />
                <AlertTitle>Payment received, thank you.</AlertTitle>
                <AlertDescription>
                  We will email your short ICO questionnaire next.
                </AlertDescription>
              </Alert>
            )}

            <Card className="overflow-hidden border-border shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
                <div
                  data-surface="forest"
                  className="flex flex-col justify-between gap-gutter-md bg-background p-6 text-foreground sm:p-8"
                >
                  <div>
                    <Heading as="h3" variant="title-lg" className="text-white">
                      ICO registration
                    </Heading>
                    <p className="mt-2 font-mono text-display-md font-semibold tabular-nums text-white">
                      £94
                    </p>
                    <Text variant="body-sm" className="mt-1 text-ivory/80">
                      12 months · ICO fee included · no VAT added
                    </Text>
                  </div>

                  <ul className="space-y-3">
                    {ICO_ORDER_INCLUDED.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-body text-body-sm text-ivory/90"
                      >
                        <Check
                          strokeWidth={2}
                          className="mt-0.5 size-4 shrink-0 text-white"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form
                  onSubmit={handleCheckout}
                  className="flex flex-col gap-4 bg-card p-6 sm:p-8"
                >
                  <Heading as="h3" variant="title-lg">
                    Register your company
                  </Heading>

                  <FormField id="ico-company-name" label="Company name" required>
                    <Input
                      id="ico-company-name"
                      type="text"
                      autoComplete="organization"
                      maxLength={160}
                      placeholder="Your Company Ltd"
                      value={companyName}
                      onChange={(e) => handleCompanyChange(e.target.value)}
                    />
                  </FormField>

                  <FormField
                    id="ico-company-number"
                    label="Company number (if you have it)"
                  >
                    <Input
                      id="ico-company-number"
                      type="text"
                      maxLength={8}
                      autoComplete="off"
                      placeholder="e.g. 16903092"
                      value={companyNumber}
                      onChange={(e) => setCompanyNumber(e.target.value)}
                    />
                  </FormField>

                  <FormField id="ico-email" label="Email" required>
                    <Input
                      id="ico-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormField>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="mt-1 w-full"
                  >
                    {submitting ? (
                      <>
                        <Loader2 strokeWidth={1.75} className="animate-spin" />
                        <span>Opening secure checkout…</span>
                      </>
                    ) : (
                      <>
                        <span>Pay £94 securely</span>
                        <ArrowRight strokeWidth={1.75} />
                      </>
                    )}
                  </Button>

                  {statusError === "fallback" ? (
                    <Alert variant="destructive">
                      <AlertDescription>
                        Secure checkout could not open.{" "}
                        <a
                          href={waFallbackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline underline-offset-4"
                        >
                          Order on WhatsApp instead
                        </a>
                        .
                      </AlertDescription>
                    </Alert>
                  ) : statusError ? (
                    <p
                      role="status"
                      className="font-body text-label-sm text-destructive"
                    >
                      {statusError}
                    </p>
                  ) : null}

                  <Text variant="label-sm" muted className="text-center">
                    Secure card payment by Stripe. Prefer to ask first?{" "}
                    <a
                      href={ICO_WA_QUESTION}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                    >
                      Message us on WhatsApp
                    </a>
                  </Text>
                </form>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              <Card variant="ivory" className="p-5">
                <p className="font-body text-body-sm font-semibold text-primary">
                  £94 covers most small companies
                </p>
                <Text variant="body-sm" muted className="mt-1">
                  Turnover up to £632,000, or no more than 10 staff. Either one
                  is enough.
                </Text>
              </Card>
              <Card variant="ivory" className="p-5">
                <p className="font-body text-body-sm font-semibold text-primary">
                  Larger company?
                </p>
                <Text variant="body-sm" muted className="mt-1">
                  Above both limits, the ICO fee is higher.{" "}
                  <a
                    href={ICO_WA_QUOTE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                  >
                    Message us for a quote
                  </a>{" "}
                  before paying.
                </Text>
              </Card>
            </div>

            <Text variant="label-sm" muted className="text-center">
              Full refund if your company turns out to be exempt, or if you
              cancel before our compliance check is complete. This does not
              affect your statutory rights.{" "}
              <Link
                href="/refund"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Refund policy
              </Link>
            </Text>
          </div>
        </Section>

        {/* 6. Ivory — What You Receive */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="What you receive"
              title="Proof that your company takes data seriously."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {ICO_DELIVERABLES.map((item, idx) => {
                const Icon = DELIVERABLE_ICONS[idx];
                return (
                  <Card key={item.title} className="bg-card p-6">
                    <div className="flex flex-col gap-3">
                      <BrandIcon icon={Icon} framed />
                      <Heading as="h3" variant="title-md">
                        {item.title}
                      </Heading>
                      <Text variant="body-sm" muted>
                        {item.description}
                      </Text>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 7. White — Public Register Preview */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="What the public sees"
              title="Your company on the ICO register."
            />

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.15fr_0.85fr]">
              <Card variant="elevated" className="p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-label-sm uppercase tracking-wider text-muted-foreground">
                    ICO register of fee payers
                  </span>
                  <Badge variant="secondary">Example</Badge>
                </div>

                <Heading
                  as="h3"
                  variant="headline-sm"
                  className="mb-4 break-words text-primary"
                >
                  {displayRegisterName}
                </Heading>

                <dl className="divide-y divide-border">
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">
                      Registration reference
                    </dt>
                    <dd className="font-semibold text-foreground">
                      Issued by the ICO
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">Address</dt>
                    <dd className="font-semibold text-foreground">
                      Your registered office
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">Payment tier</dt>
                    <dd className="font-semibold text-foreground">Tier 1</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 font-body text-body-sm">
                    <dt className="text-muted-foreground">
                      Registration expires
                    </dt>
                    <dd className="font-semibold text-foreground">
                      12 months later
                    </dd>
                  </div>
                </dl>
              </Card>

              <div className="flex flex-col gap-gutter-sm">
                <Heading as="h3" variant="title-lg">
                  See how your entry will look
                </Heading>
                <Text variant="body-md" muted>
                  Clients, partners and platforms can search this register to
                  check that your company is covered.
                </Text>
                <div className="pt-2">
                  <FormField id="ico-preview-name" label="Your company name">
                    <Input
                      id="ico-preview-name"
                      type="text"
                      maxLength={80}
                      autoComplete="off"
                      placeholder="Type your company name"
                      value={previewName}
                      onChange={(e) => handlePreviewChange(e.target.value)}
                    />
                  </FormField>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 8. Ivory — How It Works */}
        <Section id="how" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="How it works"
              title="Four steps, and only two are yours."
            />

            <ol className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {ICO_STEPS.map((step, idx) => (
                <li key={step.title}>
                  <Card className="h-full bg-card p-6">
                    <div className="flex flex-col gap-3">
                      <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary font-mono text-label-md font-semibold tabular-nums text-white">
                        {idx + 1}
                      </span>
                      <Heading as="h3" variant="title-md">
                        {step.title}
                      </Heading>
                      <Text variant="body-sm" muted>
                        {step.description}
                      </Text>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* 9. White — Compare */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Compare"
              title="The price you see is the price you pay."
            />

            <Card className="overflow-hidden border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-white">Feature</TableHead>
                    <TableHead className="text-white">
                      Seven Oak Prestige
                    </TableHead>
                    <TableHead className="text-white/85">
                      Many online providers
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ICO_COMPARISON.map((row) => (
                    <TableRow key={row.feature}>
                      <TableCell className="font-semibold text-foreground">
                        {row.feature}
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-2 font-body text-body-sm text-foreground">
                          <Check
                            strokeWidth={2}
                            className="size-4 shrink-0 text-primary"
                          />
                          {row.ours}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-2 font-body text-body-sm text-muted-foreground">
                          {row.othersOk ? (
                            <Check
                              strokeWidth={2}
                              className="size-4 shrink-0 text-primary"
                            />
                          ) : (
                            <X
                              strokeWidth={2}
                              className="size-4 shrink-0 text-muted-foreground"
                            />
                          )}
                          {row.others}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <Text variant="label-sm" muted>
              Based on the published terms of UK formation agents in December
              2026. Terms vary by provider.
            </Text>
          </div>
        </Section>

        {/* 10. Ivory — Good To Know */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Good to know"
              title="Four things to know before you register."
            />

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {ICO_GOOD_TO_KNOW.map((item, idx) => {
                const Icon = GOOD_TO_KNOW_ICONS[idx];
                return (
                  <Card key={item.title} className="bg-card p-6">
                    <div className="flex flex-col gap-3">
                      <BrandIcon icon={Icon} framed />
                      <Heading as="h3" variant="title-md">
                        {item.title}
                      </Heading>
                      <Text variant="body-sm" muted>
                        {item.description}
                      </Text>
                      {"linkHref" in item && item.linkHref && (
                        <Link
                          href={item.linkHref}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-primary underline-offset-4 hover:underline"
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
                        </Link>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 11. White — Accounting Cross-Sell */}
        <Section surface="white" divider>
          <Card variant="ivory" className="border-l-4 border-l-primary p-6 sm:p-8">
            <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <Heading as="h2" variant="headline-sm">
                  Just formed your UK company?
                </Heading>
                <Text variant="body-md" muted>
                  ICO registration is one of several yearly duties. We can also
                  handle your accounts, Corporation Tax return and confirmation
                  statement.
                </Text>
              </div>
              <Button asChild variant="outline" size="lg" className="shrink-0 bg-card">
                <Link href="/services/uk-accounting-non-residents">
                  <span>See accounting services</span>
                  <ArrowRight strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </Card>
        </Section>

        {/* 12. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="ivory" divider />

        {/* 13. White — Standard 2-Column FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  ICO registration: your questions.
                </Heading>
                <Text variant="body-sm" muted>
                  The ICO is the Information Commission&apos;s Office, known as
                  the Information Commissioner&apos;s Office until 30 September
                  2026. Seven Oak Prestige is independent of the ICO
                  (registration ZC181349). Fees and rules checked in December
                  2026.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {ICO_FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={ICO_WA_QUESTION}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask your question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 14. Forest Green Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Get started</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Get your company on the ICO register.
            </Heading>
            <Text variant="body-lg" muted className="max-w-xl">
              £94 for 12 months. ICO fee included, no VAT added.
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#order">
                  <span>Register my company £94</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="gold-outline" size="lg">
                <a
                  href={ICO_WA_QUESTION}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Message us on WhatsApp</span>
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
