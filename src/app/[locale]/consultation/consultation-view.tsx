import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Expand,
  Globe2,
  Landmark,
  Mail,
  MessageCircle,
  Network,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Section, SectionHeader, Text } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buildWhatsAppUrl } from "@/components/home/home-data";

export interface ConsultationContent {
  isFr: boolean;
  homeHref: string;
  homeLabel: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  calendlyUrl: string;
  whatsAppHref: string;
  advisory: {
    eyebrow: string;
    title: string;
    items: Array<{
      icon: "network" | "landmark" | "trending" | "globe" | "expand";
      title: string;
      description: string;
    }>;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    tagline: string;
  };
  deliverables: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: string[];
    summaryItem: string;
    tagline: string;
  };
  audience: {
    eyebrow: string;
    title: string;
    items: string[];
    tagline: string;
  };
  advisor: {
    eyebrow: string;
    ctaTitle: string;
    ctaLead: string;
    name: string;
    role: string;
    company: string;
    email: string;
  };
}

function AdvisoryIcon({
  icon,
}: {
  icon: ConsultationContent["advisory"]["items"][number]["icon"];
}) {
  switch (icon) {
    case "network":
      return <Network strokeWidth={1.75} className="size-6 text-primary" />;
    case "landmark":
      return <Landmark strokeWidth={1.75} className="size-6 text-primary" />;
    case "trending":
      return <TrendingUp strokeWidth={1.75} className="size-6 text-primary" />;
    case "globe":
      return <Globe2 strokeWidth={1.75} className="size-6 text-primary" />;
    case "expand":
      return <Expand strokeWidth={1.75} className="size-6 text-primary" />;
  }
}

export function ConsultationView({
  content,
}: {
  content: ConsultationContent;
}) {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Hero */}
        <Section surface="forest" divider className="py-14 md:py-20 lg:py-24">
          <div className="flex flex-col gap-gutter-lg">
            <PageBreadcrumb
              surface="forest"
              items={[
                { label: content.homeLabel, href: content.homeHref },
                { label: content.breadcrumbLabel },
              ]}
            />

            <div className="max-w-3xl space-y-gutter-md">
              <span className="eyebrow">{content.eyebrow}</span>
              <Heading as="h1" variant="display-md" className="text-white">
                {content.title}
              </Heading>
              <Text variant="body-lg" muted className="max-w-prose">
                {content.subtitle}
              </Text>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <Button asChild size="lg">
                  <a
                    href={content.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Calendar strokeWidth={1.75} />
                    <span>{content.primaryCta}</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={content.whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>{content.secondaryCta}</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Ivory — What We Advise On */}
        <Section surface="ivory" divider className="py-14 md:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.advisory.eyebrow}
              title={content.advisory.title}
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
              {content.advisory.items.map((item) => (
                <Card key={item.title} className="h-full bg-card">
                  <CardHeader className="gap-3">
                    <AdvisoryIcon icon={item.icon} />
                    <CardTitle className="font-title text-title-md text-primary">
                      {item.title}
                    </CardTitle>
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

        {/* 3. White — How the Engagement Works */}
        <Section surface="white" divider className="py-14 md:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.process.eyebrow}
              title={content.process.title}
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {content.process.steps.map((step) => (
                <Card key={step.number} className="h-full bg-card">
                  <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-secondary font-mono text-title-md font-semibold tabular-nums text-primary">
                      {step.number}
                    </span>
                    <CardTitle className="font-title text-title-lg text-primary">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-md" muted>
                      {step.description}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Text
              variant="body-lg"
              muted
              className="mx-auto max-w-2xl text-center italic"
            >
              {content.process.tagline}
            </Text>
          </div>
        </Section>

        {/* 4. Ivory — What You Will Walk Away With */}
        <Section surface="ivory" divider className="py-14 md:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.deliverables.eyebrow}
              title={content.deliverables.title}
              description={content.deliverables.subtitle}
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {content.deliverables.items.map((item) => (
                <Card key={item} className="bg-card">
                  <CardContent className="flex items-start gap-3 p-gutter-md">
                    <Check
                      strokeWidth={1.75}
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    <Text variant="body-md" className="text-foreground">
                      {item}
                    </Text>
                  </CardContent>
                </Card>
              ))}
              <Card className="bg-card sm:col-span-2">
                <CardContent className="flex items-center justify-center gap-3 p-gutter-md text-center">
                  <Check
                    strokeWidth={1.75}
                    className="size-5 shrink-0 text-primary"
                  />
                  <Text variant="body-md" className="font-medium text-primary">
                    {content.deliverables.summaryItem}
                  </Text>
                </CardContent>
              </Card>
            </div>
            <Text
              variant="body-md"
              muted
              className="mx-auto max-w-2xl text-center italic"
            >
              {content.deliverables.tagline}
            </Text>
          </div>
        </Section>

        {/* 5. White — Who This Is For */}
        <Section surface="white" divider className="py-14 md:py-20">
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow={content.audience.eyebrow}
              title={content.audience.title}
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {content.audience.items.map((item) => (
                <Card key={item} className="bg-card">
                  <CardContent className="flex items-center gap-3 p-gutter-md">
                    <Check
                      strokeWidth={1.75}
                      className="size-5 shrink-0 text-primary"
                    />
                    <span className="font-title text-title-md text-foreground">
                      {item}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Text
              variant="body-md"
              muted
              className="mx-auto max-w-2xl text-center italic"
            >
              {content.audience.tagline}
            </Text>
          </div>
        </Section>

        {/* 6. Forest Green Advisor Card & CTA */}
        <Section surface="forest" divider className="py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col gap-gutter-md">
              <span className="eyebrow">{content.advisor.eyebrow}</span>
              <Heading as="h2" variant="headline-lg" className="text-white">
                {content.advisor.ctaTitle}
              </Heading>
              <Text variant="body-lg" muted className="max-w-prose">
                {content.advisor.ctaLead}
              </Text>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <Button asChild size="lg">
                  <a
                    href={content.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Calendar strokeWidth={1.75} />
                    <span>{content.primaryCta}</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={content.homeHref}>
                    <span>
                      {content.isFr ? "Voir nos services" : "Explore services"}
                    </span>
                  </Link>
                </Button>
              </div>
            </div>

            <Card data-surface="white" className="bg-card shadow-lg">
              <CardHeader className="gap-1 border-b border-border pb-gutter-sm">
                <CardTitle className="font-title text-title-lg text-primary">
                  {content.advisor.name}
                </CardTitle>
                <Text variant="body-sm" muted>
                  {content.advisor.role}
                </Text>
              </CardHeader>
              <CardContent className="space-y-4 pt-gutter-md">
                <p className="font-title text-label-md font-semibold text-foreground">
                  {content.advisor.company}
                </p>
                <Separator />
                <a
                  href={`mailto:${content.advisor.email}`}
                  className="inline-flex items-center gap-2 font-body text-body-sm font-medium text-primary hover:underline"
                >
                  <Mail strokeWidth={1.75} className="size-4 text-primary" />
                  <span>{content.advisor.email}</span>
                </a>
              </CardContent>
            </Card>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

export const CONSULTATION_EN_CONTENT: ConsultationContent = {
  isFr: false,
  homeHref: "/",
  homeLabel: "Home",
  breadcrumbLabel: "Strategic Advisory",
  eyebrow: "Private Advisory",
  title: "Strategic Business & Capital Structuring Advisory",
  subtitle:
    "For founders, investors & international entrepreneurs navigating banking, compliance, expansion and fundraising.",
  primaryCta: "Request a Private Strategy Session",
  secondaryCta: "Message on WhatsApp",
  calendlyUrl: "https://calendly.com/sevenoakprestige/30min",
  whatsAppHref: buildWhatsAppUrl(
    "Hello Seven Oak Prestige team, I would like to discuss a private strategy session."
  ),
  advisory: {
    eyebrow: "Advisory scope",
    title: "What We Advise On",
    items: [
      {
        icon: "network",
        title: "Business Structuring",
        description:
          "Legal & operational structuring for international businesses.",
      },
      {
        icon: "landmark",
        title: "FinTech & Banking Readiness",
        description: "Wise, Stripe, Revolut, Payoneer — done right, not forced.",
      },
      {
        icon: "trending",
        title: "Fundraising Readiness",
        description:
          "Before speaking to investors, your structure, governance and metrics must be solid.",
      },
      {
        icon: "globe",
        title: "Market Entry Strategy",
        description: "UK, Europe, Africa, Middle East.",
      },
      {
        icon: "expand",
        title: "International Expansion",
        description:
          "Cross-border growth with compliance & scalability in mind.",
      },
    ],
  },
  process: {
    eyebrow: "Methodology",
    title: "How the Engagement Works",
    steps: [
      {
        number: "01",
        title: "Initial Strategy Session",
        description:
          "We start with a private working session to understand your business model, market, structure, and objectives.",
      },
      {
        number: "02",
        title: "Strategic Diagnosis",
        description:
          "We identify key gaps across structure, compliance, financial logic, and growth readiness.",
      },
      {
        number: "03",
        title: "Action-Oriented Roadmap",
        description:
          "You receive clear strategic directions, priorities, and next steps — not generic advice.",
      },
      {
        number: "04",
        title: "Optional Execution Support",
        description:
          "Where needed, we support implementation through partners and specialists.",
      },
    ],
    tagline:
      "This is advisory focused on decision-making, structure, and long-term scalability, not short-term hacks.",
  },
  deliverables: {
    eyebrow: "Deliverables",
    title: "What You Will Walk Away With",
    subtitle: "Depending on your situation, sessions may result in:",
    items: [
      "Business and corporate structuring recommendations.",
      "Market entry and expansion strategy.",
      "Banking and fintech readiness checklist.",
      "Fundraising readiness assessment.",
      "Financial and KPI framework direction.",
      "Partner and jurisdiction strategy.",
    ],
    summaryItem:
      "Delivered as a concise PDF summary + checklist (within 24–48h depending on scope).",
    tagline: "Each engagement is tailored. No templates, no recycled playbooks.",
  },
  audience: {
    eyebrow: "Who it fits",
    title: "Who This Is For",
    items: [
      "Founders & CEOs.",
      "International entrepreneurs.",
      "Non-resident business owners.",
      "Investors & high-growth startups.",
    ],
    tagline:
      "This is not for shortcuts or hacks. We focus on structure, compliance and long-term viability.",
  },
  advisor: {
    eyebrow: "Your advisor",
    ctaTitle: "Ready to structure your next stage of growth?",
    ctaLead:
      "Book a private 30-minute strategy session to review your structure, banking readiness, and expansion priorities.",
    name: "Isaac Jackson",
    role: "Founder & Strategic Advisor",
    company: "Seven Oak Prestige Ltd",
    email: "contact@sevenoakprestige.com",
  },
};

export const CONSULTATION_FR_CONTENT: ConsultationContent = {
  isFr: true,
  homeHref: "/fr",
  homeLabel: "Accueil",
  breadcrumbLabel: "Conseil stratégique",
  eyebrow: "Conseil privé",
  title: "Conseil stratégique en structuration d'entreprise et de capital",
  subtitle:
    "Pour les fondateurs, les investisseurs et les entrepreneurs internationaux naviguant dans les domaines bancaire, de la conformité, de l'expansion et de la levée de fonds.",
  primaryCta: "Demander une session stratégique privée",
  secondaryCta: "Écrire sur WhatsApp",
  calendlyUrl: "https://calendly.com/sevenoakprestige/30min",
  whatsAppHref: buildWhatsAppUrl(
    "Bonjour l'équipe Seven Oak Prestige, je souhaite échanger au sujet d'une session stratégique privée."
  ),
  advisory: {
    eyebrow: "Domaines d'intervention",
    title: "Sur quoi nous conseillons",
    items: [
      {
        icon: "network",
        title: "Structuration d'entreprise",
        description:
          "Structuration juridique et opérationnelle pour les entreprises internationales.",
      },
      {
        icon: "landmark",
        title: "Préparation FinTech et bancaire",
        description: "Wise, Stripe, Revolut, Payoneer — bien fait, sans forcer.",
      },
      {
        icon: "trending",
        title: "Préparation à la levée de fonds",
        description:
          "Avant de parler aux investisseurs, votre structure, votre gouvernance et vos indicateurs doivent être solides.",
      },
      {
        icon: "globe",
        title: "Stratégie d'entrée sur le marché",
        description: "Royaume-Uni, Europe, Afrique, Moyen-Orient.",
      },
      {
        icon: "expand",
        title: "Expansion internationale",
        description:
          "Croissance transfrontalière avec la conformité et l'évolutivité à l'esprit.",
      },
    ],
  },
  process: {
    eyebrow: "Méthodologie",
    title: "Comment fonctionne l'engagement",
    steps: [
      {
        number: "01",
        title: "Session stratégique initiale",
        description:
          "Nous commençons par une session de travail privée pour comprendre votre modèle économique, votre marché, votre structure et vos objectifs.",
      },
      {
        number: "02",
        title: "Diagnostic stratégique",
        description:
          "Nous identifions les lacunes clés à travers la structure, la conformité, la logique financière et la préparation à la croissance.",
      },
      {
        number: "03",
        title: "Feuille de route axée sur l'action",
        description:
          "Vous recevez des orientations stratégiques claires, des priorités et des prochaines étapes — pas des conseils génériques.",
      },
      {
        number: "04",
        title: "Soutien optionnel à l'exécution",
        description:
          "Si nécessaire, nous soutenons la mise en œuvre par l'intermédiaire de partenaires et de spécialistes.",
      },
    ],
    tagline:
      "Il s'agit de conseils axés sur la prise de décision, la structure et l'évolutivité à long terme, et non de solutions à court terme.",
  },
  deliverables: {
    eyebrow: "Livrables",
    title: "Avec quoi vous repartirez",
    subtitle: "Selon votre situation, les sessions peuvent aboutir à :",
    items: [
      "Recommandations en matière de structuration d'entreprise.",
      "Stratégie d'entrée sur le marché et d'expansion.",
      "Liste de contrôle de préparation bancaire et FinTech.",
      "Évaluation de la préparation à la levée de fonds.",
      "Orientation du cadre financier et des KPI.",
      "Stratégie en matière de partenaires et de juridictions.",
    ],
    summaryItem:
      "Livré sous forme de résumé PDF concis + liste de contrôle (dans les 24 à 48 heures selon la portée).",
    tagline:
      "Chaque engagement est sur mesure. Pas de modèles, pas de stratégies recyclées.",
  },
  audience: {
    eyebrow: "Pour qui",
    title: "Pour qui c'est",
    items: [
      "Fondateurs et PDG.",
      "Entrepreneurs internationaux.",
      "Propriétaires d'entreprises non-résidents.",
      "Investisseurs et startups à forte croissance.",
    ],
    tagline:
      "Ce n'est pas pour les raccourcis. Nous nous concentrons sur la structure, la conformité et la viabilité à long terme.",
  },
  advisor: {
    eyebrow: "Votre conseiller",
    ctaTitle: "Prêt à structurer votre prochaine phase de croissance ?",
    ctaLead:
      "Réservez une session stratégique privée de 30 minutes pour passer en revue votre structure, votre préparation bancaire et vos priorités d'expansion.",
    name: "Isaac Jackson",
    role: "Fondateur & Conseiller stratégique",
    company: "Seven Oak Prestige Ltd",
    email: "contact@sevenoakprestige.com",
  },
};
