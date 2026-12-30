"use client";

import Link from "next/link";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ds";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/i18n/TranslationContext";

function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const isFr = pathname.startsWith("/fr");

  const isFixedLanguageCountryPage =
    pathname.includes("/countries/india") ||
    pathname.includes("/countries/germany") ||
    pathname.includes("/countries/iraq") ||
    pathname.includes("/countries/france");

  function switchLang() {
    if (isFixedLanguageCountryPage) {
      return;
    }

    const newLocale = isFr ? "en" : "fr";
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${
      60 * 60 * 24 * 365
    }; SameSite=Lax`;
    document.cookie =
      "LOCALE_SUGGESTION=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

    if (isFr) {
      const enPath = pathname.replace(/^\/fr/, "") || "/";
      router.push(enPath);
    } else {
      const frPath = pathname === "/" ? "/fr" : `/fr${pathname}`;
      router.push(frPath);
    }
  }

  return (
    <button
      type="button"
      onClick={switchLang}
      aria-label={isFr ? "Switch to English" : "Passer en français"}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-2.5 py-1.5 font-mono text-mono-sm font-bold text-primary transition-colors duration-state-change ease-state-change hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <img
        src={isFr ? "/assets/flags/gb.svg" : "/assets/flags/fr.svg"}
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        className="size-4 shrink-0 rounded-full object-cover ring-1 ring-border"
      />
      <span>{isFr ? "EN" : "FR"}</span>
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { t, locale } = useTranslation();
  const isFr = locale === "fr";
  const prefix = isFr ? "/fr" : "";

  const links = [
    { name: t.nav.home, href: `${prefix}/` },
    { name: t.nav.about, href: `${prefix}/about` },
    { name: t.nav.services, href: `${prefix}/#services` },
    { name: t.nav.companyChecker, href: `${prefix}/#name-check` },
    { name: t.nav.pricing, href: `${prefix}/#pricing` },
    { name: t.nav.blogs, href: `/blog` },
    { name: t.nav.countries, href: `${prefix}/countries` },
    { name: t.nav.partners, href: `${prefix}/partners` },
    { name: t.nav.resources, href: `${prefix}/#resources` },
    { name: t.nav.connect, href: `${prefix}/contact` },
  ];

  const menuCategories = [
    {
      title: t.nav.addressServices,
      links: [
        {
          name: t.nav.registeredOffice,
          href: `${prefix}/services/registered-office-service`,
          image: "/assets/address-registered-640.webp",
          description: isFr
            ? "Adresse officielle à Londres avec numérisation du courrier."
            : "Official London EC1V registered office with scanned post.",
          price: isFr ? "59 £/an" : "£59/yr",
          stripeUrl: "https://buy.stripe.com/28E14fgRi7vDfIF6Bmfw403",
        },
        {
          name: t.nav.serviceAddress,
          href: `${prefix}/services/director-service-address`,
          image: "/assets/address-director-640.webp",
          description: isFr
            ? "Protégez votre adresse personnelle sur le registre public."
            : "Keep your home address off the public Companies House record.",
          price: isFr ? "35 £/an" : "£35/yr",
          stripeUrl: "https://buy.stripe.com/7sYfZ9asU9DL1RP5xifw404",
        },
        {
          name: t.nav.businessAddress,
          href: `${prefix}/services/virtual-business-address`,
          image: "/assets/address-virtual-640.webp",
          description: isFr
            ? "Présence commerciale professionnelle au cœur de Londres."
            : "Commercial London trading address for client correspondence.",
          price: isFr ? "150 £/an" : "£150/yr",
          stripeUrl: "https://buy.stripe.com/28EdR1asU8zHfIFf7Sfw405",
        },
      ],
    },
    {
      title: t.nav.companyServices,
      links: [
        {
          name: t.nav.nonResidentsPackage,
          href: `${prefix}/services/uk-company-formation-for-non-residents`,
          image: "/assets/nr-hero-skyline-640.webp",
          description: isFr
            ? "Création complète de votre société UK depuis l'étranger."
            : "End-to-end UK Ltd incorporation for overseas founders.",
          price: isFr ? "199 £" : "£199",
          stripeUrl: "https://buy.stripe.com/9B65kvcB217f3ZX2l6fw40i",
        },
        {
          name: t.nav.shelfCompany,
          href: `${prefix}/services/buy-shelf-company-uk`,
          image: "/assets/shelf-hero-640.webp",
          description: isFr
            ? "Société britannique pré-constituée prête à transférer."
            : "Ready-made UK limited companies available for transfer.",
        },
        {
          name: t.nav.nomineeDirector,
          href: `${prefix}/services/uk-nominee-director-service`,
          image: "/assets/director-hero-640.webp",
          description: isFr
            ? "Gouvernance locale et représentation professionnelle."
            : "UK-resident corporate governance and local representation.",
        },
        {
          name: t.nav.accounting,
          href: `${prefix}/services/uk-accounting-non-residents`,
          image: "/assets/accounting-hero-640.webp",
          description: isFr
            ? "Comptes annuels, CT600 et suivi fiscal britannique."
            : "Annual accounts, CT600 filings and non-resident UK tax.",
        },
        {
          name: t.nav.chVerification,
          href: `${prefix}/services/companies-house-identity-verification`,
          image: "/assets/documents-640.webp",
          description: isFr
            ? "Vérification d'identité via notre partenaire ACSP agréé."
            : "Coordinated ACSP identity verification for UK directors.",
          price: isFr ? "74 £" : "£74",
          stripeUrl: "https://buy.stripe.com/bJe8wHbwY5nv8gde3Ofw40h",
        },
        {
          name: t.nav.vatRegistration,
          href: `${prefix}/services/vat-registration-uk`,
          image: "/assets/institution-640.webp",
          description: isFr
            ? "Immatriculation TVA britannique et conformité HMRC."
            : "UK VAT registration and HMRC compliance guidance.",
          price: isFr ? "144 £" : "£144",
          stripeUrl: "https://buy.stripe.com/aFafZ9bwY5nvdAx3pafw40o",
        },
        {
          name: t.nav.eoriRegistration,
          href: `${prefix}/services/eori-registration-uk`,
          image: "/assets/mail-handling-640.webp",
          description: isFr
            ? "Numéro EORI pour vos importations et exportations UK."
            : "EORI setup for smooth UK import and export customs.",
          price: isFr ? "60 £" : "£60",
          stripeUrl: "https://buy.stripe.com/dRm28j58A5nveEBe3Ofw40n",
        },
        {
          name: t.nav.fintechGuidance,
          href: `${prefix}/services/fintech-banking-guidance`,
          image: "/assets/banking-readiness-640.webp",
          description: isFr
            ? "Préparation bancaire pour Wise, Airwallex et Payoneer."
            : "Banking readiness for Wise, Airwallex, Payoneer and more.",
        },
        {
          name: isFr ? "Dissolution de société" : "Company Dissolution",
          href: `${prefix}/services/company-dissolution`,
          image: "/assets/documents-640.webp",
          description: isFr
            ? "Radiation volontaire DS01 tout compris pour 199 £."
            : "Voluntary strike-off (DS01) for £199 all-in, fee included.",
        },
        {
          name: isFr ? "Confirmation Statement" : "Confirmation Statement",
          href: `${prefix}/services/confirmation-statement`,
          image: "/assets/accounting-hero-640.webp",
          description: isFr
            ? "Dépôt annuel CS01 auprès de Companies House pour 100 £."
            : "Companies House CS01 filing for £100, £50 fee included.",
        },
        {
          name: isFr ? "Création LLP" : "LLP Formation",
          href: `${prefix}/services/llp-formation`,
          image: "/assets/nr-hero-skyline-640.webp",
          description: isFr
            ? "Créez une société LLP britannique dès 199 £, frais inclus."
            : "Register a UK LLP from £199, £100 fee included, no VAT.",
        },
        {
          name: isFr ? "Filiale britannique" : "UK Subsidiary Formation",
          href: `${prefix}/services/uk-subsidiary-formation`,
          image: "/assets/institution-640.webp",
          description: isFr
            ? "Créez une filiale UK détenue à 100 % par votre société étrangère."
            : "Wholly-owned UK subsidiary package for £599, address included.",
        },
        {
          name: isFr ? "Changement de nom" : "Company Name Change",
          href: `${prefix}/services/company-name-change`,
          image: "/assets/documents-640.webp",
          description: isFr
            ? "Changez le nom de votre UK Ltd pour 100 £ tout compris."
            : "Change your UK Ltd name (NM01) for £100, fee included.",
        },
        {
          name: isFr ? "Enregistrement ICO" : "ICO Registration",
          href: `${prefix}/services/ico-registration`,
          image: "/assets/documents-640.webp",
          description: isFr
            ? "Enregistrez votre société UK auprès de l'ICO pour 94 £ tout compris."
            : "Register your UK company with the ICO for £94, fee included.",
        },
        {
          name: isFr
            ? "TVA & EORI (sociétés étrangères)"
            : "UK VAT & EORI (Overseas)",
          href: `${prefix}/services/uk-vat-eori-overseas-companies`,
          image: "/assets/mail-handling-640.webp",
          description: isFr
            ? "TVA et EORI UK pour entreprises étrangères, sans société UK."
            : "UK VAT & GB EORI for overseas sellers — no UK company needed.",
        },
        {
          name: isFr
            ? "Codes tarifaires (HS)"
            : "Commodity Code Classification",
          href: `${prefix}/services/commodity-code-classification`,
          image: "/assets/case-study-640.webp",
          description: isFr
            ? "Classification douanière UK avec rapport écrit dès 79 £."
            : "UK customs tariff codes with written report from £79.",
        },
      ],
    },
  ];

  const resourceCategories = [
    {
      title: t.nav.executiveFrameworks,
      links: [
        {
          name: t.nav.guidesAndInsights,
          href: `${prefix}/resources/guides`,
          image: "/assets/case-study-640.webp",
          description: isFr
            ? "Guides pratiques sur la création, la fiscalité et la conformité UK."
            : "Practical guides on UK company formation, tax and compliance.",
        },
        {
          name: t.nav.bankingReadiness,
          href: `${prefix}/resources/uk-business-banking-readiness-assessment`,
          image: "/assets/banking-readiness-640.webp",
          description: isFr
            ? "Évaluez votre préparation avant d'ouvrir un compte professionnel UK."
            : "Assess your readiness before applying for a UK business account.",
        },
      ],
    },
  ];

  const countryCategories = [
    {
      title: t.nav.internationalFounders,
      links: [
        {
          name: t.nav.france,
          href: `/countries/france/uk-company-formation`,
          icon: "/assets/flags/fr.svg",
        },
        {
          name: t.nav.germany,
          href: `/countries/germany/uk-company-formation`,
          icon: "/assets/flags/de.svg",
        },
        {
          name: t.nav.india,
          href: `/countries/india/uk-company-formation`,
          icon: "/assets/flags/in.svg",
        },
        {
          name: t.nav.iraq,
          href: `/countries/iraq/uk-company-formation`,
          icon: "/assets/flags/iq.svg",
        },
      ],
    },
  ];

  const blogTabs = [
    {
      id: "featured",
      label: isFr ? "À la une" : "Featured",
      icon: undefined as string | undefined,
      links: [
        {
          name: isFr
            ? "Créer une société UK en tant que non-résident"
            : "UK company formation for non-residents",
          href: "/blog/uk-company-formation-for-non-residents",
          image: "/assets/nr-hero-skyline-640.webp",
          description: isFr
            ? "Le guide complet pour lancer votre UK Ltd depuis l'étranger."
            : "Complete walkthrough to registering a UK Ltd from overseas.",
        },
        {
          name: isFr
            ? "Siège social vs adresse de dirigeant"
            : "Registered office vs director service address",
          href: "/blog/registered-office-vs-director-service-address-uk",
          image: "/assets/address-registered-640.webp",
          description: isFr
            ? "Comprendre chaque adresse obligatoire auprès de Companies House."
            : "Understand which UK address appears on the public register.",
        },
        {
          name: isFr
            ? "Que faire après la création de votre société"
            : "After UK company formation checklist",
          href: "/blog/what-to-do-after-uk-company-formation-non-resident",
          image: "/assets/documents-640.webp",
          description: isFr
            ? "Banque, TVA, comptabilité et échéances de votre première année."
            : "Banking, tax filings and first-year deadlines after incorporation.",
        },
      ],
    },
    {
      id: "france",
      label: t.nav.france,
      icon: "/assets/flags/fr.svg",
      links: [
        {
          name: isFr
            ? "Créer une société UK depuis la France"
            : "Create a UK company from France",
          href: "/blog/creer-societe-uk-depuis-france",
          image: "/assets/france-advisory-640.webp",
          description: isFr
            ? "Guide étape par étape pour créer une UK Ltd depuis la France."
            : "Step-by-step guide to forming a UK Ltd from France.",
        },
        {
          name: "UK Ltd vs SASU",
          href: "/blog/uk-ltd-vs-sasu-france",
          image: "/assets/france-advisory-640.webp",
          description: isFr
            ? "Comparatif complet entre société britannique et SASU française."
            : "Side-by-side comparison of UK Ltd and French SASU.",
        },
        {
          name: isFr
            ? "Fiscalité d'une UK Ltd pour un résident français"
            : "UK Ltd tax for French residents",
          href: "/blog/fiscalite-uk-ltd-resident-francais",
          image: "/assets/accounting-hero-640.webp",
          description: isFr
            ? "Règles fiscales et conventions entre le Royaume-Uni et la France."
            : "Cross-border tax considerations for French-resident directors.",
        },
        {
          name: isFr
            ? "Compte bancaire UK Ltd depuis la France"
            : "UK business bank account from France",
          href: "/blog/compte-bancaire-uk-ltd-france",
          image: "/assets/banking-readiness-640.webp",
          description: isFr
            ? "Préparer son dossier bancaire britannique depuis la France."
            : "Banking options and readiness for French founders.",
        },
        {
          name: isFr
            ? "Adresse UK Ltd depuis la France"
            : "UK registered office from France",
          href: "/blog/adresse-uk-ltd-france",
          image: "/assets/address-registered-640.webp",
          description: isFr
            ? "Choisir une adresse statutaire britannique conforme."
            : "Statutory London address requirements for French residents.",
        },
        {
          name: isFr
            ? "Vérification d'identité Companies House"
            : "Companies House ID verification (France)",
          href: "/blog/companies-house-identity-verification-france",
          image: "/assets/documents-640.webp",
          description: isFr
            ? "Comment valider votre identité de dirigeant depuis la France."
            : "How French directors complete mandatory ID verification.",
        },
        {
          name: isFr
            ? "Coût d'une UK Ltd depuis la France"
            : "UK Ltd formation cost from France",
          href: "/blog/uk-ltd-france-prix-cout",
          image: "/assets/nr-hero-skyline-640.webp",
          description: isFr
            ? "Détail transparent des frais de création et de renouvellement."
            : "Full breakdown of UK formation and renewal costs.",
        },
      ],
    },
    {
      id: "germany",
      label: t.nav.germany,
      icon: "/assets/flags/de.svg",
      links: [
        {
          name: isFr
            ? "Créer une société UK depuis l'Allemagne"
            : "UK company formation from Germany",
          href: "/blog/uk-company-from-germany",
          image: "/assets/germany-hero-640.webp",
          description: isFr
            ? "Guide pratique pour les fondateurs basés en Allemagne."
            : "Practical guide for founders incorporating from Germany.",
        },
      ],
    },
    {
      id: "india",
      label: t.nav.india,
      icon: "/assets/flags/in.svg",
      links: [
        {
          name: "Start a UK company from India",
          href: "/blog/how-to-start-a-uk-company-from-india-the-complete-guide-for-indian-entrepreneurs-2026",
          image: "/assets/india-hero-640.webp",
          description:
            "Complete 2026 guide for Indian entrepreneurs launching in the UK.",
        },
        {
          name: "UK company formation cost from India",
          href: "/blog/uk-company-formation-from-india-cost",
          image: "/assets/india-hero-640.webp",
          description:
            "Transparent formation fees and renewal pricing for Indian founders.",
        },
        {
          name: "UK business bank account (India)",
          href: "/blog/uk-business-bank-account-indian-residents",
          image: "/assets/banking-readiness-640.webp",
          description:
            "Banking and EMI readiness for Indian-resident directors.",
        },
        {
          name: "Indian Pvt Ltd vs UK Limited Company",
          href: "/blog/indian-pvt-ltd-vs-uk-limited-company",
          image: "/assets/case-study-640.webp",
          description:
            "Compare structure, tax, compliance and global reach.",
        },
        {
          name: "FEMA & RBI rules for UK companies",
          href: "/blog/fema-rbi-rules-uk-company-indian-founders",
          image: "/assets/documents-640.webp",
          description:
            "Key overseas investment compliance points for Indian founders.",
        },
        {
          name: "UK company tax & POEM rules",
          href: "/blog/uk-company-tax-indian-residents-poem-double-taxation-2026",
          image: "/assets/accounting-hero-640.webp",
          description:
            "Double taxation and residency essentials for Indian owners.",
        },
      ],
    },
    {
      id: "iraq",
      label: t.nav.iraq,
      icon: "/assets/flags/iq.svg",
      links: [
        {
          name: "UK company formation from Iraq",
          href: "/blog/uk-company-from-iraq",
          image: "/assets/iraq-hero-640.webp",
          description:
            "Requirements and setup guidance for founders in Iraq.",
        },
        {
          name: "UK formation cost from Iraq",
          href: "/blog/uk-company-formation-from-iraq-cost",
          image: "/assets/iraq-hero-640.webp",
          description:
            "Full pricing breakdown including filing fee and address services.",
        },
        {
          name: "UK business bank account from Iraq",
          href: "/blog/uk-business-bank-account-for-iraq",
          image: "/assets/banking-readiness-640.webp",
          description:
            "Account eligibility and preparation for Iraqi founders.",
        },
        {
          name: "Identity verification (Iraq)",
          href: "/blog/companies-house-identity-verification-iraqi-residents",
          image: "/assets/documents-640.webp",
          description:
            "How Iraqi residents complete Companies House verification.",
        },
      ],
    },
  ];

  const blogCategories = [
    {
      title: isFr ? "Articles populaires" : "Featured blogs",
      links: blogTabs[0].links,
    },
  ];

  const [openPath, setOpenPath] = React.useState<string | null>(null);
  const [expandedMobileCategory, setExpandedMobileCategory] = React.useState<
    string | null
  >(null);
  const [hoveredServiceHref, setHoveredServiceHref] = React.useState<string>(
    `${prefix}/services/uk-company-formation-for-non-residents`
  );
  const allServiceLinks = menuCategories.flatMap((c) => c.links);
  const activeServicePreview =
    allServiceLinks.find((s) => s.href === hoveredServiceHref) ??
    allServiceLinks[3] ??
    allServiceLinks[0];
  const [hoveredResourceHref, setHoveredResourceHref] = React.useState<string>(
    `${prefix}/resources/guides`
  );
  const allResourceLinks = resourceCategories.flatMap((c) => c.links);
  const activeResourcePreview =
    allResourceLinks.find((r) => r.href === hoveredResourceHref) ??
    allResourceLinks[0];
  const [activeBlogTabId, setActiveBlogTabId] = React.useState<string>("featured");
  const [hoveredBlogHref, setHoveredBlogHref] = React.useState<string>(
    "/blog/uk-company-formation-for-non-residents"
  );
  const activeBlogTab =
    blogTabs.find((tab) => tab.id === activeBlogTabId) ?? blogTabs[0];
  const activeBlogPreview =
    activeBlogTab.links.find((b) => b.href === hoveredBlogHref) ??
    activeBlogTab.links[0];
  const isOpen = openPath === pathname;
  const setIsOpen = (next: boolean) => {
    setOpenPath(next ? pathname : null);
    if (!next) {
      setExpandedMobileCategory(null);
    }
  };

  if (pathname.startsWith("/studio")) {
    return null;
  }

  const getDropdownLabel = (linkName: string) => {
    if (linkName === t.nav.countries) {
      const activeCountry = countryCategories
        .flatMap((c) => c.links)
        .find((l) => {
          if (
            l.href.includes("/countries/france") &&
            pathname.includes("/countries/france")
          )
            return true;
          if (
            l.href.includes("/countries/germany") &&
            pathname.includes("/countries/germany")
          )
            return true;
          if (
            l.href.includes("/countries/india") &&
            pathname.includes("/countries/india")
          )
            return true;
          if (
            l.href.includes("/countries/iraq") &&
            pathname.includes("/countries/iraq")
          )
            return true;

          return pathname.startsWith(l.href);
        });
      if (activeCountry) {
        return (
          <span className="flex items-center gap-1.5">
            {activeCountry.icon && (
              <img
                src={activeCountry.icon}
                alt={activeCountry.name}
                width={16}
                height={16}
                className="size-4 shrink-0 rounded-full object-cover ring-1 ring-border"
              />
            )}
            <span>{activeCountry.name}</span>
          </span>
        );
      }
    }
    return linkName;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      {/* Forest Green institutional utility bar */}
      <div
        data-surface="forest"
        className="hidden border-b border-gold/25 sm:block"
      >
        <div className="mx-auto flex max-w-container items-center justify-between px-5 py-2 font-mono text-mono-sm text-ivory md:px-page-margin">
          <span className="truncate">
            Seven Oak Prestige Ltd · Company No. 16903092
          </span>
          <div className="flex shrink-0 items-center gap-gutter-lg font-label text-label-sm text-white">
            <a
              href="tel:+442045780726"
              aria-label="Call 020 4578 0726"
              className="inline-flex items-center gap-1.5 transition-colors duration-state-change hover:text-gold"
            >
              <Phone strokeWidth={1.75} className="size-3.5 text-gold" />
              <span className="font-mono tabular-nums">
                {isFr ? "+44 20 4578 0726" : "020 4578 0726"}
              </span>
            </a>
            <a
              href="mailto:contact@sevenoakprestige.com"
              aria-label="Email contact@sevenoakprestige.com"
              className="inline-flex items-center gap-1.5 transition-colors duration-state-change hover:text-gold"
            >
              <Mail strokeWidth={1.75} className="size-3.5 text-gold" />
              <span>{isFr ? "Écrivez-nous" : "Email Us"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main White editorial navigation bar (Stitch h-20 spec) */}
      <div className="mx-auto flex h-20 max-w-container items-center justify-between gap-gutter-md px-5 md:px-page-margin">
        <Link
          href={`${prefix}/`}
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo variant="square" size={36} wordmark="Seven Oak" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links
              .filter((link) => link.name !== t.nav.companyChecker)
              .map((link) => {
                const isActive =
                  link.href === `${prefix}/`
                    ? pathname === "/" || pathname === "/fr"
                    : !link.href.includes("#") && pathname.startsWith(link.href);

                if (
                  link.name === t.nav.services ||
                  link.name === t.nav.resources ||
                  link.name === t.nav.countries ||
                  link.name === t.nav.blogs
                ) {
                  const categories =
                    link.name === t.nav.services
                      ? menuCategories
                      : link.name === t.nav.countries
                      ? countryCategories
                      : link.name === t.nav.blogs
                      ? blogCategories
                      : resourceCategories;

                  return (
                    <li key={link.href} className="group relative">
                      <Link
                        href={
                          link.href.startsWith("#") && pathname !== "/"
                            ? "/" + link.href
                            : link.href
                        }
                        className={cn(
                          "inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 font-label text-label-md text-foreground transition-colors duration-state-change hover:text-primary",
                          isActive &&
                            "border-b-2 border-gold text-primary"
                        )}
                      >
                        <span>{getDropdownLabel(link.name)}</span>
                        <ChevronDown
                          strokeWidth={1.75}
                          className="size-4 text-gold transition-transform duration-state-change group-hover:rotate-180"
                        />
                      </Link>

                      <div
                        className={cn(
                          "pointer-events-none invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                          link.name === t.nav.services
                            ? "w-[980px] max-w-[calc(100vw-2rem)]"
                            : link.name === t.nav.blogs
                            ? "w-[700px] max-w-[calc(100vw-2rem)]"
                            : link.name === t.nav.resources
                            ? "w-[620px] max-w-[calc(100vw-2rem)]"
                            : "w-[340px] max-w-[calc(100vw-2rem)]"
                        )}
                      >
                        <div
                          className={cn(
                            "grid origin-top scale-[0.98] gap-gutter-lg rounded-lg border border-border bg-card p-gutter-lg shadow-lg transition-transform duration-200 ease-out group-hover:scale-100 group-focus-within:scale-100",
                            link.name === t.nav.services
                              ? "grid-cols-[0.85fr_1.05fr_340px]"
                              : link.name === t.nav.blogs
                              ? "grid-cols-[1.05fr_280px]"
                              : link.name === t.nav.resources
                              ? "grid-cols-[1fr_280px]"
                              : "grid-cols-1"
                          )}
                        >
                          {categories.map((category) => {
                            const isBlogsCategory = link.name === t.nav.blogs;
                            const displayedLinks = isBlogsCategory
                              ? activeBlogTab.links
                              : category.links;
                            const displayedTitle = isBlogsCategory
                              ? activeBlogTab.id === "featured"
                                ? category.title
                                : `${activeBlogTab.label} · ${activeBlogTab.links.length}`
                              : category.title;
                            return (
                            <div key={category.title}>
                              <h3 className="mb-3 border-b border-border pb-2 font-title text-label-md text-primary">
                                {displayedTitle}
                              </h3>
                              <ul
                                className={cn(
                                  "flex flex-col gap-1",
                                  isBlogsCategory &&
                                    "max-h-[240px] overflow-y-auto pr-1"
                                )}
                              >
                                {displayedLinks.map((sublink) => {
                                  const isServicesMenu =
                                    link.name === t.nav.services;
                                  const isResourcesMenu =
                                    link.name === t.nav.resources;
                                  const isBlogsMenu =
                                    link.name === t.nav.blogs;
                                  const isPreviewed =
                                    (isServicesMenu &&
                                      activeServicePreview?.href ===
                                        sublink.href) ||
                                    (isResourcesMenu &&
                                      activeResourcePreview?.href ===
                                        sublink.href) ||
                                    (isBlogsMenu &&
                                      activeBlogPreview?.href === sublink.href);
                                  return (
                                    <li key={sublink.href}>
                                      <Link
                                        href={sublink.href}
                                        onMouseEnter={
                                          isServicesMenu
                                            ? () =>
                                                setHoveredServiceHref(
                                                  sublink.href
                                                )
                                            : isResourcesMenu
                                            ? () =>
                                                setHoveredResourceHref(
                                                  sublink.href
                                                )
                                            : isBlogsMenu
                                            ? () =>
                                                setHoveredBlogHref(sublink.href)
                                            : undefined
                                        }
                                        onFocus={
                                          isServicesMenu
                                            ? () =>
                                                setHoveredServiceHref(
                                                  sublink.href
                                                )
                                            : isResourcesMenu
                                            ? () =>
                                                setHoveredResourceHref(
                                                  sublink.href
                                                )
                                            : isBlogsMenu
                                            ? () =>
                                                setHoveredBlogHref(sublink.href)
                                            : undefined
                                        }
                                        className={cn(
                                          "group/link flex items-center gap-2 rounded-md px-2 py-1.5 font-body text-body-sm text-foreground transition-colors duration-state-change hover:bg-secondary hover:text-primary",
                                          isPreviewed &&
                                            "bg-secondary font-medium text-primary"
                                        )}
                                      >
                                        <ChevronRight
                                          strokeWidth={1.75}
                                          className={cn(
                                            "size-3.5 shrink-0 text-gold transition-transform duration-state-change group-hover/link:translate-x-0.5",
                                            isPreviewed && "translate-x-0.5"
                                          )}
                                        />
                                        <span className="flex items-center gap-2">
                                          {(sublink as { icon?: string })
                                            .icon && (
                                            <img
                                              src={
                                                (sublink as { icon?: string })
                                                  .icon
                                              }
                                              alt={sublink.name}
                                              width={16}
                                              height={16}
                                              className="size-4 shrink-0 rounded-full object-cover ring-1 ring-border"
                                            />
                                          )}
                                          {sublink.name}
                                        </span>
                                      </Link>
                                  </li>
                                );
                              })}
                              </ul>
                              {link.name === t.nav.blogs && (
                                <div className="mt-4 border-t border-border pt-3">
                                  <p className="mb-2 font-label text-label-sm font-medium text-muted-foreground">
                                    {isFr
                                      ? "Guides par pays"
                                      : "Guides by country"}
                                  </p>
                                  <div
                                    role="tablist"
                                    aria-label="Filter blogs by country"
                                    className="flex flex-wrap gap-1.5"
                                  >
                                    {blogTabs.map((tab) => {
                                      const isTabActive =
                                        activeBlogTab.id === tab.id;
                                      return (
                                        <button
                                          key={tab.id}
                                          type="button"
                                          role="tab"
                                          aria-selected={isTabActive}
                                          onClick={() => {
                                            setActiveBlogTabId(tab.id);
                                            setHoveredBlogHref(
                                              tab.links[0].href
                                            );
                                          }}
                                          className={cn(
                                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-label text-label-sm transition-colors duration-state-change hover:border-primary hover:bg-secondary",
                                            isTabActive
                                              ? "border-primary bg-secondary font-medium text-primary"
                                              : "border-border bg-transparent text-foreground"
                                          )}
                                        >
                                          {tab.icon && (
                                            <img
                                              src={tab.icon}
                                              alt=""
                                              aria-hidden="true"
                                              width={14}
                                              height={14}
                                              className="size-3.5 shrink-0 rounded-full object-cover ring-1 ring-border"
                                            />
                                          )}
                                          <span>{tab.label}</span>
                                          <span
                                            className={cn(
                                              "rounded-full px-1.5 font-mono text-[10px] font-semibold tabular-nums leading-4",
                                              isTabActive
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-secondary text-muted-foreground"
                                            )}
                                          >
                                            {tab.links.length}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                          })}

                          {link.name === t.nav.services &&
                            activeServicePreview && (
                              <div className="group/preview flex flex-col overflow-hidden rounded-lg border border-border bg-secondary transition-colors duration-state-change hover:border-primary/40">
                                <Link
                                  href={activeServicePreview.href}
                                  className="relative block aspect-[4/3] w-full overflow-hidden bg-muted"
                                >
                                  <img
                                    key={activeServicePreview.image}
                                    src={activeServicePreview.image}
                                    alt={activeServicePreview.name}
                                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/preview:scale-105"
                                  />
                                </Link>
                                <div className="flex flex-1 flex-col justify-between gap-3 p-gutter-sm">
                                  <div className="space-y-1">
                                    <p className="font-title text-label-md font-semibold text-primary">
                                      {activeServicePreview.name}
                                    </p>
                                    <p className="font-body text-label-sm leading-snug text-muted-foreground">
                                      {activeServicePreview.description}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-2 pt-1">
                                    <Link
                                      href={activeServicePreview.href}
                                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-primary/30 px-2.5 py-1 font-label text-label-sm font-medium text-primary transition-colors duration-state-change hover:border-primary"
                                    >
                                      <span>
                                        {isFr ? "Découvrir" : "Explore service"}
                                      </span>
                                      <ArrowUpRight
                                        strokeWidth={1.75}
                                        className="size-3.5 text-primary transition-transform duration-state-change"
                                      />
                                    </Link>
                                    {activeServicePreview.stripeUrl &&
                                      activeServicePreview.price && (
                                        <a
                                          href={activeServicePreview.stripeUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 font-label text-label-sm font-medium text-primary-foreground transition-colors duration-state-change hover:bg-primary-hover"
                                        >
                                          <span>
                                            {isFr
                                              ? "Commander"
                                              : "Add to order"}
                                          </span>
                                          <span className="font-mono font-bold tabular-nums">
                                            {activeServicePreview.price}
                                          </span>
                                        </a>
                                      )}
                                  </div>
                                </div>
                              </div>
                            )}

                          {link.name === t.nav.resources &&
                            activeResourcePreview && (
                              <div className="group/preview flex flex-col overflow-hidden rounded-lg border border-border bg-secondary transition-colors duration-state-change hover:border-primary/40">
                                <Link
                                  href={activeResourcePreview.href}
                                  className="relative block aspect-[4/3] w-full overflow-hidden bg-muted"
                                >
                                  <img
                                    key={activeResourcePreview.image}
                                    src={activeResourcePreview.image}
                                    alt={activeResourcePreview.name}
                                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/preview:scale-105"
                                  />
                                </Link>
                                <div className="flex flex-1 flex-col justify-between gap-3 p-gutter-sm">
                                  <div className="space-y-1">
                                    <p className="font-title text-label-md font-semibold text-primary">
                                      {activeResourcePreview.name}
                                    </p>
                                    <p className="font-body text-label-sm leading-snug text-muted-foreground">
                                      {activeResourcePreview.description}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-2 pt-1">
                                    <Link
                                      href={activeResourcePreview.href}
                                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-primary/30 px-2.5 py-1 font-label text-label-sm font-medium text-primary transition-colors duration-state-change hover:border-primary"
                                    >
                                      <span>
                                        {isFr
                                          ? "Découvrir"
                                          : "Explore resource"}
                                      </span>
                                      <ArrowUpRight
                                        strokeWidth={1.75}
                                        className="size-3.5 text-primary transition-transform duration-state-change"
                                      />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            )}

                          {link.name === t.nav.blogs && activeBlogPreview && (
                            <div className="group/preview flex flex-col overflow-hidden rounded-lg border border-border bg-secondary transition-colors duration-state-change hover:border-primary/40">
                              <Link
                                href={activeBlogPreview.href}
                                className="relative block aspect-[4/3] w-full overflow-hidden bg-muted"
                              >
                                <img
                                  key={activeBlogPreview.image}
                                  src={activeBlogPreview.image}
                                  alt={activeBlogPreview.name}
                                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/preview:scale-105"
                                />
                              </Link>
                              <div className="flex flex-1 flex-col justify-between gap-3 p-gutter-sm">
                                <div className="space-y-1">
                                  <p className="font-title text-label-md font-semibold text-primary">
                                    {activeBlogPreview.name}
                                  </p>
                                  <p className="font-body text-label-sm leading-snug text-muted-foreground">
                                    {activeBlogPreview.description}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 pt-1">
                                  <Link
                                    href={activeBlogPreview.href}
                                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] border-primary/30 px-2.5 py-1 font-label text-label-sm font-medium text-primary transition-colors duration-state-change hover:border-primary"
                                  >
                                    <span>
                                      {isFr ? "Lire l'article" : "Read article"}
                                    </span>
                                    <ArrowUpRight
                                      strokeWidth={1.75}
                                      className="size-3.5 text-primary transition-transform duration-state-change"
                                    />
                                  </Link>
                                  <Link
                                    href="/blog"
                                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-primary px-3 py-1 font-label text-label-sm font-medium text-primary-foreground transition-colors duration-state-change hover:bg-primary-hover"
                                  >
                                    <span>
                                      {isFr ? "Tous les articles" : "All blogs"}
                                    </span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={link.href}>
                    <Link
                      href={
                        link.href.startsWith("#") && pathname !== "/"
                          ? "/" + link.href
                          : link.href
                      }
                      className={cn(
                        "block whitespace-nowrap px-3 py-2 font-label text-label-md text-foreground transition-colors duration-state-change hover:text-primary",
                        isActive && "border-b-2 border-gold text-primary"
                      )}
                    >
                      {getDropdownLabel(link.name)}
                    </Link>
                  </li>
                );
              })}

            <li className="ml-2">
              <Button asChild size="sm">
                <Link
                  href="https://wa.me/447447488755"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} className="text-gold" />
                  <span>WhatsApp</span>
                </Link>
              </Button>
            </li>
            <li className="ml-2">
              <LanguageSwitcher />
            </li>
          </ul>
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <LanguageSwitcher />
          <Button asChild size="sm" className="px-3">
            <Link
              href="https://wa.me/447447488755"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle strokeWidth={1.75} className="text-gold" />
            </Link>
          </Button>
          <Sheet key={pathname} open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Toggle menu"
                className="rounded-md"
              >
                <Menu strokeWidth={1.75} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-l border-border bg-background"
            >
              <SheetTitle className="sr-only">
                Mobile Navigation Menu
              </SheetTitle>
              <div className="mb-4 border-b border-border pb-4">
                <BrandLogo variant="square" size={32} wordmark="Seven Oak" />
              </div>
              <nav className="flex max-h-[calc(100vh-140px)] flex-col gap-1 overflow-y-auto pb-8">
                {links.map((link) => {
                  if (
                    link.name === t.nav.services ||
                    link.name === t.nav.resources ||
                    link.name === t.nav.countries
                  ) {
                    const categories =
                      link.name === t.nav.services
                        ? menuCategories
                        : link.name === t.nav.countries
                        ? countryCategories
                        : resourceCategories;
                    const isExpanded = expandedMobileCategory === link.name;
                    return (
                      <div
                        key={link.name}
                        className="mb-1 flex shrink-0 flex-col"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCategory(
                              isExpanded ? null : link.name
                            )
                          }
                          className="flex w-full items-center justify-between rounded px-3 py-2.5 font-label text-label-lg text-foreground transition-colors duration-state-change hover:bg-secondary hover:text-primary"
                        >
                          <span>{getDropdownLabel(link.name)}</span>
                          <ChevronDown
                            strokeWidth={1.75}
                            className={cn(
                              "size-4 text-gold transition-transform duration-surface-enter",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </button>

                        {isExpanded && (
                          <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-gold/40 pl-3 pb-2">
                            {categories
                              .flatMap(
                                (cat) =>
                                  cat.links as Array<{
                                    name: string;
                                    href: string;
                                    icon?: string;
                                  }>
                              )
                              .map((sublink) => (
                                <Link
                                  key={sublink.href}
                                  href={sublink.href}
                                  onClick={() => setIsOpen(false)}
                                  className="flex items-center justify-between rounded px-3 py-2 font-body text-body-sm text-muted-foreground transition-colors duration-state-change hover:bg-secondary hover:text-primary"
                                >
                                  <span className="flex items-center gap-2">
                                    {(sublink as { icon?: string }).icon && (
                                      <img
                                        src={
                                          (sublink as { icon?: string }).icon
                                        }
                                        alt={sublink.name}
                                        width={16}
                                        height={16}
                                        className="size-4 shrink-0 rounded-full object-cover ring-1 ring-border"
                                      />
                                    )}
                                    {sublink.name}
                                  </span>
                                  <ArrowUpRight
                                    strokeWidth={1.75}
                                    className="size-3.5 text-gold"
                                  />
                                </Link>
                              ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.href}
                      href={
                        link.href.startsWith("#") && pathname !== "/"
                          ? "/" + link.href
                          : link.href
                      }
                      onClick={() => setIsOpen(false)}
                      className="flex shrink-0 items-center justify-between rounded px-3 py-2.5 font-label text-label-lg text-foreground transition-colors duration-state-change hover:bg-secondary hover:text-primary"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight
                        strokeWidth={1.75}
                        className="size-3.5 text-gold"
                      />
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
