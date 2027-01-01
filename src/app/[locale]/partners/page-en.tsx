"use client";

import * as React from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Globe2,
  Handshake,
  MessageCircle,
  ShieldCheck,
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const WA_NUMBER = "447447488755";
const wa = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const B2B_WA = wa(
  "Hello Seven Oak Prestige, I would like to discuss a B2B / partnership arrangement."
);

const WHO = [
  [
    "Corporate Service Providers",
    "Add UK entities to your offering without building UK operations.",
  ],
  [
    "Accountants & Tax Advisers",
    "Formation and ongoing compliance for clients expanding into the UK.",
  ],
  [
    "Immigration & Relocation Consultants",
    "A reliable UK corporate partner for clients relocating or investing.",
  ],
  [
    "Lawyers & Professional Advisers",
    "Structured delivery for clients who need a UK company alongside your advice.",
  ],
  [
    "Business Consultants & Agencies",
    "Including e-commerce and international incorporation agencies.",
  ],
  [
    "Independent Consultants & Introducers",
    "Freelancers and individuals who regularly refer entrepreneurs.",
  ],
] as const;

const MODELS = [
  {
    n: "01",
    name: "Referral Partner",
    body: "You introduce the client and Seven Oak delivers the agreed service directly.",
    fit: "Best for occasional introductions and independent consultants.",
  },
  {
    n: "02",
    name: "B2B / Reseller Partner",
    body: "You retain the main commercial relationship and purchase Seven Oak services at agreed partner pricing.",
    fit: "Best for firms that invoice their own clients.",
  },
  {
    n: "03",
    name: "White-Label / Strategic Partner",
    body: "Seven Oak works behind your brand or within an agreed client-management structure for ongoing cooperation.",
    fit: "Best for recurring volume and long-term cooperation.",
  },
] as const;

const SERVICES: [string, string[]][] = [
  [
    "Formation",
    [
      "UK company formation",
      "Non-resident company formation",
      "UK subsidiary formation",
    ],
  ],
  [
    "Addresses",
    [
      "Registered Office Address",
      "Director Service Address",
      "Virtual Business Address",
    ],
  ],
  [
    "Banking & Registrations",
    [
      "Business banking assistance",
      "Payment-provider readiness",
      "VAT & EORI registration",
      "Commodity code classification",
    ],
  ],
  [
    "Companies House Compliance",
    [
      "Confirmation Statements",
      "Company name changes",
      "Company dissolution",
      "Director & shareholder changes",
    ],
  ],
  [
    "Accounting & Tax",
    [
      "Annual accounts",
      "CT600 / Corporation Tax",
      "Bookkeeping & VAT returns",
      "Payroll & Self Assessment",
    ],
  ],
];

const WHY = [
  [
    "Your Client Relationship Is Respected",
    "Agree the delivery structure before work begins.",
  ],
  ["No Minimum Volume", "Start with one client and scale progressively."],
  [
    "International Founder Experience",
    "Built around UK support for overseas founders and businesses.",
  ],
  [
    "Flexible Commercial Models",
    "Referral, reseller and white-label arrangements.",
  ],
  [
    "One UK Partner, Multiple Services",
    "Formation through ongoing accounting and compliance.",
  ],
  [
    "Human Partner Support",
    "Complex cases can be reviewed by experienced advisers.",
  ],
] as const;

const STEPS = [
  [
    "01",
    "Tell us about your business",
    "Share who you work with and the services your clients need.",
  ],
  [
    "02",
    "Agree the partnership model",
    "Referral, reseller or white-label — confirmed in writing.",
  ],
  ["03", "Send your first client", "One case is enough to begin."],
  [
    "04",
    "Seven Oak delivers",
    "Onboarding, filings and follow-up handled under the agreed structure.",
  ],
  [
    "05",
    "Scale the relationship",
    "Adjust the arrangement as your volume develops.",
  ],
] as const;

const EXPERTISE = [
  "Remote onboarding for directors and shareholders outside the UK",
  "Clear guidance on Companies House identity verification",
  "Address options that meet UK requirements for non-residents",
  "Banking and payment-provider preparation, with honest eligibility guidance",
  "Support in plain English and French, across time zones",
] as const;

const FAQS = [
  {
    q: "Do I need a registered company to become a partner?",
    a: "No. Independent consultants, freelancers and introducers are welcome to enquire.",
  },
  {
    q: "Is there a minimum number of clients?",
    a: "No minimum client volume is required to start. You can begin with a single client.",
  },
  {
    q: "How is partner pricing set?",
    a: "Partner pricing is tailored to the services required, expected volume and level of support.",
  },
  {
    q: "Who owns the client relationship?",
    a: "Agreed before work begins. In reseller and white-label arrangements you keep the primary commercial relationship; in referral arrangements Seven Oak serves the client directly.",
  },
  {
    q: "Can Seven Oak work under my brand?",
    a: "Yes — white-label and strategic arrangements are structured case by case.",
  },
  {
    q: "Do referred clients still go through checks?",
    a: "Yes. Every end client completes applicable KYC, AML and sanctions screening.",
  },
  {
    q: "Can you guarantee a bank account for my clients?",
    a: "No. We assess the client profile and prepare applications, but approval always remains with the provider.",
  },
  {
    q: "Do you work with partners outside the UK?",
    a: "Yes. The programme is designed for both UK-based and international partners.",
  },
] as const;

const VOLUMES = [
  "Occasional referrals",
  "1–5 clients/month",
  "6–20 clients/month",
  "20+ clients/month",
  "Not sure yet",
] as const;

const MODEL_OPTS = [
  "Referral",
  "B2B reseller",
  "White-label",
  "Not sure",
] as const;

const TYPES = [
  "Corporate service provider",
  "Accountant / tax adviser",
  "Immigration / relocation consultant",
  "Lawyer / professional adviser",
  "Business consultant / agency",
  "Independent consultant / introducer",
  "Other",
] as const;

const SERVICE_OPTS = [
  "Company formation",
  "Addresses",
  "Banking readiness",
  "VAT / EORI",
  "Companies House compliance",
  "Accounting & tax",
] as const;

export default function PartnersPageEn() {
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState("");
  const [model, setModel] = React.useState("");
  const [volume, setVolume] = React.useState("");
  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "sent" | "error"
  >("idle");

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject: `Partner Enquiry — ${company || name}`,
          message: [
            `Company: ${company || "Not provided"}`,
            `Business type: ${type || "Not specified"}`,
            `Partnership model: ${model || "Not specified"}`,
            `Expected volume: ${volume || "Not specified"}`,
            `Services: ${selectedServices.join(", ") || "Not specified"}`,
            "",
            message,
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[{ label: "Home", href: "/" }, { label: "Partners" }]}
          />

          <div className="max-w-3xl space-y-gutter-md">
            <span className="eyebrow">B2B &amp; Partner Programme</span>
            <Heading as="h1" variant="display-md">
              Your UK Corporate Partner{" "}
              <span className="text-gold">for International Clients.</span>
            </Heading>
            <Text variant="body-lg" muted prose>
              Add UK company formation, London addresses, banking readiness,
              registrations and ongoing compliance to your firm — with no
              minimum volume and clear commercial terms agreed upfront.
            </Text>
            <div className="flex flex-wrap gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#apply">
                  <span>Become a Partner</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={B2B_WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Discuss a B2B Arrangement</span>
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Metrics Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <Metric value="0 min." label="No minimum client volume" />
            <Metric value="Flexible" label="Referral, reseller & white-label" />
            <Metric value="Global" label="International client support" />
            <Metric value="1 team" label="Formation through accounting" />
          </div>
        </Section>

        {/* 3. White — Who We Partner With */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Who we work with"
              title="Built for firms and advisers serving international founders."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {WHO.map(([title, body], idx) => {
                const Icon = [
                  Building2,
                  ShieldCheck,
                  Globe2,
                  Users,
                  Handshake,
                  CheckCircle2,
                ][idx];
                return (
                  <Card key={title} variant="ivory" className="h-full">
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={Icon} framed size="sm" />
                      <CardTitle className="text-title-md">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="body-sm" muted>
                        {body}
                      </Text>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Partnership Models */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Partnership models"
              title="Three ways to work together."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {MODELS.map((m) => (
                <Card
                  key={m.n}
                  variant={m.n === "02" ? "selected" : "elevated"}
                  className="h-full"
                >
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {m.n}
                    </Badge>
                    <CardTitle>{m.name}</CardTitle>
                    <CardDescription>{m.fit}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {m.body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — Services & Why Seven Oak */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="What you can offer"
              title="Full UK corporate delivery under one roof."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map(([group, items]) => (
                <Card key={group} variant="ivory" className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{group}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2 font-body text-body-sm">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map(([title, body]) => (
                <Card key={title} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Ivory — How It Works + Expertise */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="How it works"
              title="From first conversation to ongoing delivery."
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
              {STEPS.map(([n, title, body]) => (
                <Card key={n} className="h-full">
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {n}
                    </Badge>
                    <CardTitle className="text-title-md">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {body}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Cross-border expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 gap-2.5 font-body text-body-sm sm:grid-cols-2">
                  {EXPERTISE.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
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

        {/* 7. White — Application Form */}
        <Section id="apply" surface="white" divider>
          <div className="mx-auto flex max-w-3xl flex-col gap-gutter-lg">
            <SectionHeader
              eyebrow="Partner enquiry"
              title="Apply to become a Seven Oak partner."
              description="Share a few details about your firm and we’ll respond with options and tailored partner pricing."
            />

            <Card variant="ivory">
              <CardContent className="pt-gutter-lg">
                {status === "sent" ? (
                  <Alert>
                    <CheckCircle2 className="size-4" />
                    <AlertTitle>Enquiry received</AlertTitle>
                    <AlertDescription>
                      Thank you — our partnerships team will reply by email
                      shortly.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-gutter-md"
                  >
                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField id="p-name" label="Your name">
                        <Input
                          id="p-name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                        />
                      </FormField>
                      <FormField id="p-company" label="Company (optional)">
                        <Input
                          id="p-company"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Firm or agency name"
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField id="p-email" label="Work email">
                        <Input
                          id="p-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                        />
                      </FormField>
                      <FormField id="p-type" label="Business type">
                        <Select value={type} onValueChange={setType}>
                          <SelectTrigger id="p-type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            {TYPES.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                      <FormField id="p-model" label="Preferred model">
                        <Select value={model} onValueChange={setModel}>
                          <SelectTrigger id="p-model">
                            <SelectValue placeholder="Select model" />
                          </SelectTrigger>
                          <SelectContent>
                            {MODEL_OPTS.map((m) => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                      <FormField id="p-volume" label="Expected monthly volume">
                        <Select value={volume} onValueChange={setVolume}>
                          <SelectTrigger id="p-volume">
                            <SelectValue placeholder="Select volume" />
                          </SelectTrigger>
                          <SelectContent>
                            {VOLUMES.map((v) => (
                              <SelectItem key={v} value={v}>
                                {v}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormField>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Text as="span" variant="label-sm">
                        Services of interest
                      </Text>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {SERVICE_OPTS.map((svc) => (
                          <label
                            key={svc}
                            className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-card px-3 py-2 font-body text-body-sm"
                          >
                            <Checkbox
                              checked={selectedServices.includes(svc)}
                              onCheckedChange={() => toggleService(svc)}
                            />
                            <span>{svc}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <FormField id="p-message" label="Tell us about your clients">
                      <Textarea
                        id="p-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Countries your clients live in, typical services needed, or questions..."
                      />
                    </FormField>

                    {status === "error" && (
                      <Alert variant="destructive">
                        <AlertDescription>
                          Something went wrong sending your enquiry. Please try
                          again or message us on WhatsApp.
                        </AlertDescription>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "loading"}
                      className="w-full sm:w-auto"
                    >
                      <span>
                        {status === "loading"
                          ? "Sending enquiry..."
                          : "Submit Partner Enquiry"}
                      </span>
                      <ArrowRight strokeWidth={1.75} />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 8. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="ivory" divider />

        {/* 9. White — Standard FAQ */}
        <Section id="faq" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Partnership questions answered.
                </Heading>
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
                <a href={B2B_WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask your question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 10. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Let&apos;s work together</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Ready to partner with Seven Oak Prestige?
            </Heading>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#apply">
                  <span>Become a Seven Oak Partner</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={B2B_WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Speak With Our Partnership Team</span>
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
