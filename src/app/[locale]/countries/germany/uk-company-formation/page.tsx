import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import CompanyChecker from "@/components/CompanyChecker";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Metric, Section, SectionHeader, Text } from "@/components/ds";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  GERMANY_GUIDES,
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

const SITE = "https://www.sevenoakprestige.com";
const PAGE_URL = `${SITE}/countries/germany/uk-company-formation`;
const WHATSAPP = `https://wa.me/447447488755?text=${encodeURIComponent(
  "Hallo Seven Oak Prestige,\n\nich möchte eine UK Limited aus Deutschland gründen.\n\nWohnsitz: Deutschland\nPrivatperson / bestehende GmbH:\nGeschäftstätigkeit:\nPaket: Starter / Prestige / Elite / Unsicher"
)}`;
const BLOG_GERMANY = "/blog/uk-company-from-germany";

const FAQ_DE = [
  [
    "Kann ich als in Deutschland wohnhafte Person eine UK Limited gründen?",
    "Ja. Für Direktoren und Gesellschafter einer UK Limited ist ein Wohnsitz im Vereinigten Königreich grundsätzlich nicht erforderlich. Erforderlich sind eine zulässige Registered-Office-Adresse in Großbritannien sowie die Identitätsprüfung bei Companies House.",
  ],
  [
    "Was kostet es, eine Limited zu gründen?",
    "Unsere Pakete kosten £199 (Starter), £299 (Prestige) oder £399 (Elite) und enthalten die Companies-House-Gründungsgebühr. Adressdienste verlängern sich ab Jahr 2: Registered Office £59/Jahr, Director Service Address £35/Jahr, Virtual Business Address £150/Jahr.",
  ],
  [
    "Wird meine UK Limited in Deutschland automatisch anerkannt?",
    "Nicht automatisch in jeder Hinsicht. Seit dem Brexit kann eine UK Limited, deren tatsächlicher Verwaltungssitz in Deutschland liegt, nach deutschem Recht anders behandelt werden. Lassen Sie Ihre Struktur vorab von einem deutschen Steuerberater prüfen.",
  ],
  [
    "Muss die Limited in Deutschland Steuern zahlen?",
    "Das hängt vom Ort der Geschäftsleitung, einer möglichen Betriebsstätte und dem Doppelbesteuerungsabkommen ab. Wir geben keine Steuerberatung.",
  ],
  [
    "Kann meine GmbH eine UK-Tochtergesellschaft gründen?",
    "Ja, eine GmbH kann Gesellschafterin einer UK Limited sein. Unser komplettes UK-Tochtergesellschaftspaket kostet £599 inklusive maßgeschneiderter Satzung, Identitätsprüfung für bis zu 3 Personen und 12 Monaten Londoner Geschäftsadresse.",
  ],
  [
    "Bekomme ich ein britisches Geschäftskonto?",
    "Wir bereiten Sie auf Anträge bei geeigneten Banken und Zahlungsanbietern vor. Jeder Anbieter entscheidet eigenständig; eine Kontoeröffnung ist nicht garantiert.",
  ],
  [
    "Was ist die Identitätsprüfung bei Companies House?",
    "Direktoren und PSCs müssen ihre Identität bei Companies House verifizieren. Im Elite-Paket unterstützen wir einen Direktor administrativ durch diesen Prozess.",
  ],
] as const;

export const NONRESIDENT_PACKAGES = [
  {
    name: "Starter Formation",
    price: 199,
    tag: "Eigene UK-Adresse vorhanden",
    label: "Starter",
    features: [
      "Gründung der UK Limited",
      "Companies-House-Gebühr inklusive",
      "Digitale Gründungsunterlagen",
      "Compliance-Erinnerungen",
    ],
    note: "Kein Registered Office enthalten — Sie stellen eine zulässige UK-Adresse.",
    href: "https://buy.stripe.com/9B65kvcB217f3ZX2l6fw40i",
    featured: false,
  },
  {
    name: "Prestige Formation",
    price: 299,
    tag: "Empfohlen für Gründer aus Deutschland",
    label: "Prestige",
    features: [
      "Alles aus Starter",
      "Registered Office London – 12 Monate",
      "Director Service Address – 12 Monate",
      "Post-Scan im Leistungsumfang",
      "Compliance-Unterstützung",
    ],
    note: "Optionale Adressverlängerung ab Jahr 2: £94/Jahr.",
    href: "https://buy.stripe.com/aFa6ozbwY5nv3ZX8Jufw40a",
    featured: true,
  },
  {
    name: "Elite Formation",
    price: 399,
    tag: "Am umfassendsten",
    label: "Elite",
    features: [
      "Alles aus Prestige",
      "Virtual Business Address – 12 Monate",
      "Identitätsprüfung-Begleitung (1 Direktor)",
      "Banking-Vorbereitung & Antragsbegleitung",
      "Priorisierter Support",
    ],
    note: "Optionale Adressverlängerung ab Jahr 2: £244/Jahr.",
    href: "https://buy.stripe.com/9B6fZ958AbLT5417Fqfw402",
    featured: false,
  },
] as const;

export default function GermanyPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Länder", item: `${SITE}/countries` },
      {
        "@type": "ListItem",
        position: 3,
        name: "UK Limited aus Deutschland gründen",
        item: PAGE_URL,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "UK Limited Gründung aus Deutschland",
    inLanguage: "de",
    url: PAGE_URL,
    areaServed: "DE",
    provider: {
      "@type": "Organization",
      name: "Seven Oak Prestige Ltd",
      url: `${SITE}/`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "124 City Road",
        addressLocality: "London",
        postalCode: "EC1V 2NX",
        addressCountry: "GB",
      },
    },
    offers: NONRESIDENT_PACKAGES.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "GBP",
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "de",
    mainEntity: FAQ_DE.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div lang="de" className="min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            includeSchema={false}
            className="mb-gutter-lg"
            items={[
              { label: "Startseite", href: "/" },
              { label: "Länder", href: "/countries" },
              { label: "Deutschland" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-md lg:col-span-6">
              <span className="eyebrow">Deutschland → Vereinigtes Königreich</span>
              <Heading as="h1" variant="display-md">
                UK Limited gründen aus Deutschland.{" "}
                <span className="text-gold">Ab £199, all-in.</span>
              </Heading>
              <Text variant="body-lg" muted prose>
                Gründen Sie Ihre UK Limited vollständig online aus Deutschland —
                inklusive Companies-House-Gebühr, optionalem Registered Office
                in London, Director Service Address und Banking-Vorbereitung.
              </Text>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <Button asChild size="lg">
                  <a href="#pakete">
                    <span>Pakete vergleichen</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="gold-outline" size="lg">
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.75} />
                    <span>Beratung via WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <picture>
                <source
                  srcSet="/assets/germany-hero-640.webp 640w, /assets/germany-hero-1280.webp 1280w"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  type="image/webp"
                />
                <img
                  src="/assets/germany-hero-1280.webp"
                  width={1280}
                  height={853}
                  loading="eager"
                  alt="UK Limited gründen aus Deutschland"
                  className="aspect-[4/3] w-full rounded-lg border border-gold/30 object-cover"
                />
              </picture>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <Metric value="£199" label="Starter (inkl. CH-Gebühr)" />
            <Metric value="£299" label="Prestige (inkl. London-Adresse)" />
            <Metric value="£399" label="Elite (inkl. Banking-Prep)" />
            <Metric value="5.0 / 5" label="Exzellent auf Google" />
          </div>
        </Section>

        {/* 3. White — Live Company Name Check */}
        <Section id="name-check" surface="white" divider>
          <CompanyChecker />
        </Section>

        {/* 4. Ivory — Packages */}
        <Section id="pakete" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Gründungspakete"
              title="Pakete für Gründer aus Deutschland."
              description="Einmalige Gründungsgebühr inkl. Companies-House-Gebühr (£100)."
            />
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
              {NONRESIDENT_PACKAGES.map((p) => (
                <Card
                  key={p.name}
                  variant={p.featured ? "selected" : "elevated"}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                      <Badge
                        variant={p.featured ? "gold" : "secondary"}
                        className="w-fit"
                      >
                        {p.tag}
                      </Badge>
                      <CardTitle>{p.name}</CardTitle>
                      <p className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        £{p.price}
                      </p>
                      <CardDescription>{p.note}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check
                              strokeWidth={2}
                              className="mt-0.5 size-4 shrink-0 text-primary"
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                  <CardFooter>
                    <Button
                      asChild
                      variant={p.featured ? "default" : "outline"}
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{p.label} wählen</span>
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <Button asChild variant="outline" size="sm">
                <Link href={BLOG_GERMANY}>
                  Ratgeber: UK Limited aus Deutschland
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/services/uk-subsidiary-formation">
                  GmbH-Tochtergesellschaft in UK (£599)
                </Link>
              </Button>
            </div>
          </div>
        </Section>

        {/* 5. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="white" divider />

        {/* 6. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">FAQ</span>
                <Heading as="h2" variant="headline-lg">
                  Häufige Fragen aus Deutschland.
                </Heading>
                <Text variant="body-md" muted>
                  Steuern, Brexit, GmbH-Tochtergesellschaft und Identitätsprüfung.
                </Text>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {FAQ_DE.map(([q, a], idx) => (
                  <AccordionItem key={q} value={`faq-${idx}`}>
                    <AccordionTrigger>{q}</AccordionTrigger>
                    <AccordionContent>{a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Frage stellen</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 6.5. White — Ratgeber für Gründer aus Deutschland */}
        <RelatedGuidesSection
          surface="white"
          divider
          guides={GERMANY_GUIDES}
          title="Ratgeber für Gründer aus Deutschland"
          description="Praxisnahe Leitfäden zur UK Limited Gründung, britischen Geschäftsadresse und Compliance."
          viewAllLabel="Alle Ratgeber ansehen"
          readMoreLabel="Artikel lesen"
          prevLabel="Nach links scrollen"
          nextLabel="Nach rechts scrollen"
        />

        {/* 7. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">Jetzt starten</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              Bereit für Ihre UK Limited?
            </Heading>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#pakete">
                  <span>Paket wählen</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="gold-outline" size="lg">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>Beratung via WhatsApp</span>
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
