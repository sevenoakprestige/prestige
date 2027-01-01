"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Building2, Check, Globe2, ShieldCheck } from "lucide-react";
import { BrandIcon, Heading, Section, SectionHeader, Text } from "@/components/ds";
import { Separator } from "@/components/ui/separator";
import { HeroLottie } from "./HeroLottie";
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
import {
  EMI_PROVIDERS,
  FORMATION_PACKAGES,
  HIGH_STREET_BANKS,
  PLAN_ORDER,
  type PlanId,
} from "./home-data";
import { useTranslation } from "@/i18n/TranslationContext";

const FR_PKG_TEXT: Record<
  PlanId,
  { subtitle: string; badge?: string; summary: string; features: string[] }
> = {
  Starter: {
    subtitle: "Création essentielle",
    summary: "Pour les fondateurs utilisant leur propre adresse UK.",
    features: [
      "Immatriculation de société UK Ltd",
      "Frais officiels Companies House (100 £)",
      "Documents constitutifs numériques",
      "Rappels de dépôts et d’échéances",
      "Revue par un conseiller avant dépôt",
      "Garantie de création satisfait ou remboursé",
    ],
  },
  Prestige: {
    subtitle: "Création + adresses à Londres",
    badge: "Le plus choisi par les non-résidents",
    summary: "Pour les fondateurs ayant besoin d’adresses officielles à Londres.",
    features: [
      "Tout ce qui est dans Starter",
      "Siège social — 12 mois",
      "Adresse de service dirigeant — 12 mois",
      "Adresse London EC1V",
      "Frais de renouvellement annoncés d’avance",
      "Garantie de création satisfait ou remboursé",
    ],
  },
  Elite: {
    subtitle: "Création + accompagnement complet",
    summary: "Installation complète avec adresse virtuelle, IDV et préparation bancaire.",
    features: [
      "Tout ce qui est dans Prestige",
      "Adresse commerciale virtuelle — 12 mois",
      "Vérification d’identité pour un dirigeant, via notre partenaire agréé",
      "Préparation bancaire et EMI : montage du dossier",
      "Garantie de création satisfait ou remboursé",
    ],
  },
};

export interface PackagesSectionProps {
  onSelectPlanForOrder: (plan: PlanId) => void;
  onSelectSubsidiaryEnquiry: () => void;
}

export function PackagesSection({
  onSelectPlanForOrder,
  onSelectSubsidiaryEnquiry,
}: PackagesSectionProps) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  return (
    <Section id="packages" surface="ivory" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow={isFr ? "Tarifs de création transparents" : "Transparent formation pricing"}
          title={isFr ? "Choisissez la bonne façon de lancer votre UK Ltd" : "Choose the right way to start your UK Ltd"}
          description={isFr ? "Tarifs fixes. Frais Companies House de 100 £ inclus, sans TVA." : "Fixed pricing. £100 Companies House fee included, no VAT."}
        />

        {/* 3 Formation Package Cards */}
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-3">
          {PLAN_ORDER.map((planId) => {
            const pkg = FORMATION_PACKAGES[planId];
            const frPkg = FR_PKG_TEXT[planId];
            const badge = isFr ? frPkg.badge : pkg.badge;
            const subtitle = isFr ? frPkg.subtitle : pkg.subtitle;
            const summary = isFr ? frPkg.summary : pkg.summary;
            const features = isFr ? frPkg.features : pkg.features;
            return (
              <Card
                key={pkg.id}
                variant={pkg.featured ? "selected" : "elevated"}
                className="flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {pkg.featured && badge && (
                    <div
                      data-surface="forest"
                      className="flex items-center justify-center gap-2 border-b border-gold/30 bg-background px-gutter-lg py-2.5 text-foreground"
                    >
                      <Globe2
                        strokeWidth={1.75}
                        className="size-3.5 shrink-0 text-white"
                      />
                      <span className="font-label text-label-sm font-medium text-ivory">
                        {badge}
                      </span>
                    </div>
                  )}

                  <CardHeader className="gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md font-medium text-primary">
                        {pkg.name}
                      </span>
                      {!pkg.featured && badge && (
                        <Badge variant="forest">{badge}</Badge>
                      )}
                    </div>
                    <CardTitle className="font-headline text-headline-sm">
                      {subtitle}
                    </CardTitle>
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="font-mono text-display-md-mobile font-semibold tabular-nums text-primary">
                        {isFr ? `${pkg.price} £` : `£${pkg.price}`}
                      </span>
                      <span className="font-body text-body-sm text-muted-foreground">
                        {isFr ? "paiement unique · sans TVA" : "one-off · no VAT"}
                      </span>
                    </div>
                    <CardDescription>{summary}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-gutter-md">
                    <ul className="space-y-2.5">
                      {features.map((feat) => {
                        const isGuarantee = feat
                          .toLowerCase()
                          .includes(isFr ? "garantie" : "guarantee");
                        return (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                          >
                            {isGuarantee ? (
                              <ShieldCheck
                                strokeWidth={1.75}
                                className="mt-0.5 size-4 shrink-0 text-primary"
                              />
                            ) : (
                              <Check
                                strokeWidth={1.75}
                                className="mt-0.5 size-4 shrink-0 text-primary"
                              />
                            )}
                            <span
                              className={
                                isGuarantee
                                  ? "font-label text-primary"
                                  : undefined
                              }
                            >
                              {feat}
                            </span>
                          </li>
                        );
                      })}
                    </ul>

                    {pkg.providerNote && (
                      <div className="flex flex-col gap-2.5 rounded-md border border-border bg-secondary p-gutter-sm">
                        <span className="font-label text-label-sm text-muted-foreground">
                          Prepared for providers such as
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {EMI_PROVIDERS.filter((provider) =>
                            ["Wise", "Airwallex", "Payoneer", "WorldFirst"].includes(
                              provider.name,
                            ),
                          ).map((provider) => (
                            <div
                              key={provider.name}
                              className="inline-flex h-10 items-center justify-center rounded border border-border bg-white px-2.5"
                            >
                              <Image
                                src={provider.logo}
                                alt={provider.name}
                                width={provider.width}
                                height={provider.height}
                                className="h-4 w-auto max-w-full object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </div>

                <CardFooter className="pt-gutter-md">
                  <Button
                    type="button"
                    variant={pkg.featured ? "default" : "outline"}
                    className="w-full"
                    onClick={() => onSelectPlanForOrder(pkg.id)}
                  >
                    <span>{isFr ? `Choisir ${pkg.name}` : `Choose ${pkg.name}`}</span>
                    <ArrowRight strokeWidth={1.75} />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* UK Subsidiary Callout */}
        <Card variant="elevated">
          <CardContent className="flex flex-col items-start justify-between gap-gutter-md p-gutter-lg md:flex-row md:items-center">
            <div className="flex items-start gap-gutter-md">
              <BrandIcon icon={Building2} framed />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <Badge variant="ghost">
                    {isFr ? "Pour sociétés étrangères" : "For overseas companies"}
                  </Badge>
                  <span className="font-title text-title-md text-primary">
                    {isFr
                      ? "Vous créez une filiale britannique de votre société existante ?"
                      : "Setting up a UK subsidiary of your existing company?"}
                  </span>
                </div>
                <Text variant="body-sm" muted>
                  {isFr
                    ? "UK Ltd détenue à 100 %, statuts sur mesure, 3 IDV et adresse à Londres pendant 12 mois."
                    : "Wholly-owned UK Ltd, bespoke articles, 3 IDVs and 12-month London address."}
                </Text>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={onSelectSubsidiaryEnquiry}
              className="shrink-0"
            >
              <span className="font-mono tabular-nums">
                <strong className="font-bold">{isFr ? "599 £" : "£599"}</strong>{" "}
                {isFr ? "tout inclus" : "all-in"}
              </span>
              <ArrowRight strokeWidth={1.75} />
            </Button>
          </CardContent>
        </Card>

        {/* Banking & EMI Readiness Sub-panel */}
        <Card id="banking-readiness" variant="elevated" className="overflow-hidden">
          <CardContent className="flex flex-col gap-gutter-lg p-gutter-lg lg:p-gutter-xl">
            <div className="grid grid-cols-1 items-center gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
              <div className="relative flex flex-col gap-gutter-sm rounded-lg border border-border bg-secondary p-gutter-lg lg:col-span-5">
                <div className="relative flex flex-col gap-gutter-xs sm:pr-44 lg:pr-40">
                  <span className="eyebrow">{isFr ? "Inclus dans Elite" : "Included in Elite"}</span>
                  <Heading as="h3" variant="headline-sm">
                    {isFr ? "Préparation bancaire et EMI" : "Banking and EMI readiness"}
                  </Heading>
                  <div className="pointer-events-none z-10 mx-auto -my-5 shrink-0 sm:absolute sm:-right-6 sm:-top-20 sm:mx-0 sm:my-0 lg:-right-8 lg:-top-24">
                    <HeroLottie
                      src="/assets/lottie/global-business.json"
                      autoplay
                      loop={false}
                      playCount={2}
                      className="size-44 sm:h-52 sm:w-52 lg:h-56 lg:w-56"
                    />
                  </div>
                </div>
                <Text variant="body-sm" muted className="relative z-0">
                  {isFr
                    ? "Nous préparons votre profil et vos documents pour votre banque ou EMI cible."
                    : "We prepare your profile and documents for your target bank or EMI."}
                </Text>
              </div>

              <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                <div className="space-y-3">
                  <span className="font-label text-label-sm text-muted-foreground">
                    {isFr ? "Fondateurs internationaux · EMI" : "International founders · EMIs"}
                  </span>
                  <div className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-3">
                    {EMI_PROVIDERS.map((provider) => (
                      <div
                        key={provider.name}
                        className="inline-flex h-14 items-center justify-center rounded-md border border-border bg-white px-gutter-md transition-colors duration-state-change hover:border-primary/40"
                      >
                        <Image
                          src={provider.logo}
                          alt={provider.name}
                          width={provider.width}
                          height={provider.height}
                          className="h-6 w-auto max-w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="font-label text-label-sm text-muted-foreground">
                    {isFr ? "Dirigeants résidents UK · Banques traditionnelles" : "UK-resident directors · High-street banks"}
                  </span>
                  <div className="grid grid-cols-2 gap-gutter-sm sm:max-w-[66.666%]">
                    {HIGH_STREET_BANKS.map((bank) => (
                      <div
                        key={bank.name}
                        className="inline-flex h-14 items-center justify-center rounded-md border border-border bg-white px-gutter-md transition-colors duration-state-change hover:border-primary/40"
                      >
                        <Image
                          src={bank.logo}
                          alt={bank.name}
                          width={bank.width}
                          height={bank.height}
                          className="h-6 w-auto max-w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <Text variant="label-sm" muted>
                  {isFr
                    ? "L’approbation dépend des critères d’éligibilité de chaque prestataire."
                    : "Approval depends on each provider's eligibility checks."}
                </Text>
              </div>
            </div>

            <Separator />
            <Text variant="label-sm" muted>
              {isFr
                ? "Seven Oak Prestige est indépendant et non affilié à ces prestataires. Chacun évalue les demandes selon ses propres critères."
                : "Seven Oak Prestige is independent and not affiliated with these providers. Each assesses applications under its own criteria."}
            </Text>
          </CardContent>
        </Card>

        <Text variant="body-sm" muted>
          {isFr ? "Renouvellements dès l’an 2 : siège social " : "Year-2 renewals: registered office "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            {isFr ? "59 £/an" : "£59/yr"}
          </strong>{" "}
          · {isFr ? "adresse dirigeant " : "director address "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            {isFr ? "35 £/an" : "£35/yr"}
          </strong>{" "}
          · {isFr ? "adresse virtuelle " : "virtual address "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            {isFr ? "150 £/an" : "£150/yr"}
          </strong>
          . {isFr ? "Comptabilité séparée." : "Accounting separate."}
        </Text>
      </div>
    </Section>
  );
}
