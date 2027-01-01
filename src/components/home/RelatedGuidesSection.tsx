"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/i18n/TranslationContext";

export interface GuideItem {
  title: string;
  href: string;
  excerpt: string;
  image: string;
  readingTime: string;
}

export const HOME_GUIDES: GuideItem[] = [
  {
    title: "UK company formation for non-residents",
    href: "/blog/uk-company-formation-for-non-residents",
    image: "/assets/nr-hero-skyline-640.webp",
    excerpt:
      "Complete walkthrough to registering a UK limited company from overseas, including fees and timelines.",
    readingTime: "6 min read",
  },
  {
    title: "Registered office vs director service address",
    href: "/blog/registered-office-vs-director-service-address-uk",
    image: "/assets/address-registered-640.webp",
    excerpt:
      "Understand which UK address appears on the public register and how to protect your residential privacy.",
    readingTime: "5 min read",
  },
  {
    title: "After UK company formation checklist",
    href: "/blog/what-to-do-after-uk-company-formation-non-resident",
    image: "/assets/shelf-hero-640.webp",
    excerpt:
      "Banking readiness, HMRC registrations, accounting deadlines and key compliance steps for your first year.",
    readingTime: "5 min read",
  },
  {
    title: "UK business bank account for non-residents",
    href: "/blog/uk-business-bank-account-indian-residents",
    image: "/assets/banking-readiness-640.webp",
    excerpt:
      "What banks and fintech EMIs check before approving an account for overseas-owned UK companies.",
    readingTime: "5 min read",
  },
];

export const NON_RESIDENT_GUIDES: GuideItem[] = HOME_GUIDES;

const HOME_GUIDES_FR: GuideItem[] = [
  {
    title: "Création de société au Royaume-Uni pour non-résidents",
    href: "/blog/uk-company-formation-for-non-residents",
    image: "/assets/nr-hero-skyline-640.webp",
    excerpt:
      "Guide complet pour enregistrer une société britannique à responsabilité limitée depuis l'étranger, incluant les frais et les délais.",
    readingTime: "6 min de lecture",
  },
  {
    title: "Siège social vs adresse de service du dirigeant",
    href: "/blog/registered-office-vs-director-service-address-uk",
    image: "/assets/address-registered-640.webp",
    excerpt:
      "Comprenez quelle adresse britannique apparaît au registre public et comment protéger votre vie privée résidentielle.",
    readingTime: "5 min de lecture",
  },
  {
    title: "Checklist après la création d'une société britannique",
    href: "/blog/what-to-do-after-uk-company-formation-non-resident",
    image: "/assets/shelf-hero-640.webp",
    excerpt:
      "Préparation bancaire, immatriculations HMRC, échéances comptables et étapes clés de conformité pour votre première année.",
    readingTime: "5 min de lecture",
  },
  {
    title: "Compte bancaire professionnel au Royaume-Uni pour non-résidents",
    href: "/blog/uk-business-bank-account-indian-residents",
    image: "/assets/banking-readiness-640.webp",
    excerpt:
      "Ce que les banques et les établissements fintech vérifient avant d'approuver un compte pour des sociétés britanniques détenues depuis l'étranger.",
    readingTime: "5 min de lecture",
  },
];

export const INDIA_GUIDES: GuideItem[] = [
  {
    title: "Start a UK company from India (2026 guide)",
    href: "/blog/how-to-start-a-uk-company-from-india-the-complete-guide-for-indian-entrepreneurs-2026",
    image: "/assets/india-hero-640.webp",
    excerpt:
      "Complete walkthrough for Indian entrepreneurs launching and running a UK limited company remotely.",
    readingTime: "7 min read",
  },
  {
    title: "UK company formation cost from India",
    href: "/blog/uk-company-formation-from-india-cost",
    image: "/assets/india-hero-640.webp",
    excerpt:
      "Transparent breakdown of incorporation fees, London address renewals and Companies House costs.",
    readingTime: "4 min read",
  },
  {
    title: "UK business bank account for Indian residents",
    href: "/blog/uk-business-bank-account-indian-residents",
    image: "/assets/banking-readiness-640.webp",
    excerpt:
      "Banking and fintech EMI readiness checklist for Indian-resident directors and shareholders.",
    readingTime: "5 min read",
  },
  {
    title: "Indian Pvt Ltd vs UK Limited Company",
    href: "/blog/indian-pvt-ltd-vs-uk-limited-company",
    image: "/assets/case-study-640.webp",
    excerpt:
      "Compare structure, tax, compliance burden and international payment reach side by side.",
    readingTime: "6 min read",
  },
  {
    title: "FEMA & RBI rules for UK companies",
    href: "/blog/fema-rbi-rules-uk-company-indian-founders",
    image: "/assets/shelf-hero-640.webp",
    excerpt:
      "Key overseas direct investment (ODI) compliance points for Indian founders incorporating abroad.",
    readingTime: "5 min read",
  },
  {
    title: "UK company tax & POEM rules (India)",
    href: "/blog/uk-company-tax-indian-residents-poem-double-taxation-2026",
    image: "/assets/accounting-hero-640.webp",
    excerpt:
      "Double taxation treaty relief, POEM and tax residency essentials for Indian-owned UK companies.",
    readingTime: "6 min read",
  },
];

export const FRANCE_GUIDES: GuideItem[] = [
  {
    title: "Créer une société UK depuis la France",
    href: "/blog/creer-societe-uk-depuis-france",
    image: "/assets/france-advisory-640.webp",
    excerpt:
      "Guide étape par étape pour créer et immatriculer une UK Ltd depuis la France en toute conformité.",
    readingTime: "6 min de lecture",
  },
  {
    title: "UK Ltd vs SASU : le comparatif complet",
    href: "/blog/uk-ltd-vs-sasu-france",
    image: "/assets/france-advisory-640.webp",
    excerpt:
      "Fiscalité, charges sociales, souplesse juridique et coût de gestion entre UK Ltd et SASU française.",
    readingTime: "5 min de lecture",
  },
  {
    title: "Fiscalité d'une UK Ltd pour un résident français",
    href: "/blog/fiscalite-uk-ltd-resident-francais",
    image: "/assets/accounting-hero-640.webp",
    excerpt:
      "Règles fiscales transfrontalières et convention franco-britannique pour dirigeants résidant en France.",
    readingTime: "6 min de lecture",
  },
  {
    title: "Compte bancaire UK Ltd depuis la France",
    href: "/blog/compte-bancaire-uk-ltd-france",
    image: "/assets/banking-readiness-640.webp",
    excerpt:
      "Préparer son dossier bancaire britannique et choisir un établissement adapté aux fondateurs français.",
    readingTime: "5 min de lecture",
  },
  {
    title: "Adresse UK Ltd depuis la France",
    href: "/blog/adresse-uk-ltd-france",
    image: "/assets/address-registered-640.webp",
    excerpt:
      "Choisir un siège social londonien conforme et comprendre les obligations Companies House.",
    readingTime: "4 min de lecture",
  },
  {
    title: "Vérification d'identité Companies House (France)",
    href: "/blog/companies-house-identity-verification-france",
    image: "/assets/shelf-hero-640.webp",
    excerpt:
      "Comment valider votre identité de dirigeant depuis la France avec les nouvelles exigences britanniques.",
    readingTime: "4 min de lecture",
  },
  {
    title: "Coût d'une UK Ltd depuis la France",
    href: "/blog/uk-ltd-france-prix-cout",
    image: "/assets/nr-hero-skyline-640.webp",
    excerpt:
      "Détail transparent des frais de création, d'adresse et de renouvellement annuel.",
    readingTime: "4 min de lecture",
  },
];

export const GERMANY_GUIDES: GuideItem[] = [
  {
    title: "UK-Gesellschaft aus Deutschland gründen",
    href: "/blog/uk-company-from-germany",
    image: "/assets/germany-hero-640.webp",
    excerpt:
      "Praxisleitfaden für Gründer in Deutschland zur Gründung, Adresse und Compliance einer UK Limited.",
    readingTime: "6 Min. Lesezeit",
  },
  {
    title: "UK company formation for non-residents",
    href: "/blog/uk-company-formation-for-non-residents",
    image: "/assets/nr-hero-skyline-640.webp",
    excerpt:
      "Schritt-für-Schritt-Überblick zu Kosten, Fristen und Anforderungen für internationale Gründer.",
    readingTime: "6 Min. Lesezeit",
  },
  {
    title: "Registered office vs director service address",
    href: "/blog/registered-office-vs-director-service-address-uk",
    image: "/assets/address-registered-640.webp",
    excerpt:
      "Welche britische Adresse öffentlich sichtbar ist und wie Sie Ihre Privatadresse schützen.",
    readingTime: "5 Min. Lesezeit",
  },
  {
    title: "After UK company formation checklist",
    href: "/blog/what-to-do-after-uk-company-formation-non-resident",
    image: "/assets/shelf-hero-640.webp",
    excerpt:
      "Geschäftskonto, HMRC-Registrierung und erste Compliance-Fristen nach der Gründung.",
    readingTime: "5 Min. Lesezeit",
  },
];

export const IRAQ_GUIDES: GuideItem[] = [
  {
    title: "تأسيس شركة بريطانية من العراق",
    href: "/blog/uk-company-from-iraq",
    image: "/assets/iraq-hero-640.webp",
    excerpt:
      "دليل عملي لمتطلبات وخطوات تأسيس شركة بريطانية (UK Ltd) للمقيمين في العراق.",
    readingTime: "٦ دقائق قراءة",
  },
  {
    title: "تكلفة تأسيس شركة بريطانية من العراق",
    href: "/blog/uk-company-formation-from-iraq-cost",
    image: "/assets/iraq-hero-640.webp",
    excerpt:
      "تفصيل شفاف لرسوم التأسيس الحكومية والعنوان القانوني في لندن والتجديد السنوي.",
    readingTime: "٤ دقائق قراءة",
  },
  {
    title: "حساب بنكي تجاري بريطاني للعراقيين",
    href: "/blog/uk-business-bank-account-for-iraq",
    image: "/assets/banking-readiness-640.webp",
    excerpt:
      "خيارات الحسابات البنكية والمالية ومتطلبات تجهيز الملف للمؤسسين من العراق.",
    readingTime: "٥ دقائق قراءة",
  },
  {
    title: "التحقق من الهوية في Companies House",
    href: "/blog/companies-house-identity-verification-iraqi-residents",
    image: "/assets/shelf-hero-640.webp",
    excerpt:
      "خطوات إكمال التحقق من الهوية الإلزامي للمديرين المقيمين في العراق.",
    readingTime: "٤ دقائق قراءة",
  },
];

interface RelatedGuidesSectionProps {
  guides?: GuideItem[];
  title?: string;
  description?: string;
  surface?: "white" | "ivory";
  divider?: boolean;
  viewAllLabel?: string;
  viewAllHref?: string;
  readMoreLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  dir?: "ltr" | "rtl";
}

export function RelatedGuidesSection({
  guides = HOME_GUIDES,
  title,
  description,
  surface = "white",
  divider = true,
  viewAllLabel,
  viewAllHref = "/blog",
  readMoreLabel,
  prevLabel,
  nextLabel,
  dir,
}: RelatedGuidesSectionProps) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  const resolveHref = (href: string) =>
    isFr &&
    href.startsWith("/") &&
    !href.startsWith("/blog") &&
    href !== "/fr" &&
    !href.startsWith("/fr/")
      ? `/fr${href}`
      : href;

  const resolvedGuides =
    isFr && guides === HOME_GUIDES ? HOME_GUIDES_FR : guides;
  const resolvedTitle =
    title ??
    (isFr
      ? "Guides pratiques pour fondateurs internationaux"
      : "Practical guides for international founders");
  const resolvedDescription =
    description ??
    (isFr
      ? "Guides clairs sur la création de société au Royaume-Uni, les adresses, la préparation bancaire et la conformité continue."
      : "Clear, plain-English guides on UK company formation, addresses, banking readiness and ongoing compliance.");
  const resolvedViewAllLabel =
    viewAllLabel ?? (isFr ? "Voir tous les guides" : "View all guides");
  const resolvedViewAllHref = resolveHref(viewAllHref);
  const resolvedReadMoreLabel =
    readMoreLabel ?? (isFr ? "Lire l'article" : "Read Article");
  const resolvedPrevLabel =
    prevLabel ??
    (isFr ? "Faire défiler les guides vers la gauche" : "Scroll guides left");
  const resolvedNextLabel =
    nextLabel ??
    (isFr ? "Faire défiler les guides vers la droite" : "Scroll guides right");

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const isRtl = dir === "rtl";
    const step = Math.max(el.clientWidth * 0.78, 300);
    const delta = direction === "next" ? step : -step;
    el.scrollBy({
      left: isRtl ? -delta : delta,
      behavior: "smooth",
    });
  };

  return (
    <Section id="guides" surface={surface} divider={divider} dir={dir}>
      <div className="flex flex-col gap-gutter-lg">
        <SectionHeader
          title={resolvedTitle}
          description={resolvedDescription}
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={resolvedPrevLabel}
                onClick={() => scrollByCard("prev")}
                className="shrink-0 bg-card"
              >
                <ChevronLeft strokeWidth={1.75} className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={resolvedNextLabel}
                onClick={() => scrollByCard("next")}
                className="shrink-0 bg-card"
              >
                <ChevronRight strokeWidth={1.75} className="size-4" />
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href={resolvedViewAllHref}>
                  <span>{resolvedViewAllLabel}</span>
                  <ArrowUpRight strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          }
        />

        <div
          ref={scrollRef}
          aria-label={isFr ? "Carrousel de guides pratiques" : "Helpful guides carousel"}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-gutter-md overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {resolvedGuides.map((guide) => (
            <Card
              key={guide.href}
              variant="interactive"
              className="group relative flex w-[86%] shrink-0 snap-start flex-col overflow-hidden bg-card transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:w-[64%] md:w-[46%] lg:w-[32%]"
            >
              <div className="p-4 pb-0">
                <div className="aspect-[16/9] w-full shrink-0 overflow-hidden rounded-md bg-secondary">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-5 pt-4 sm:p-6 sm:pt-4">
                <h3 className="line-clamp-2 font-body text-[17px] font-bold leading-[1.35] text-foreground transition-colors duration-150 group-hover:text-primary">
                  <Link href={resolveHref(guide.href)} className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {guide.title}
                  </Link>
                </h3>

                <p className="line-clamp-2 font-body text-body-sm leading-[1.6] text-muted-foreground">
                  {guide.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary">
                    <span>{resolvedReadMoreLabel}</span>
                    <ArrowRight
                      strokeWidth={1.75}
                      className="size-4 transition-transform duration-150 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    />
                  </span>
                  <span className="font-body text-label-sm text-muted-foreground">
                    {guide.readingTime}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
