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

export interface PackagesSectionProps {
  onSelectPlanForOrder: (plan: PlanId) => void;
  onSelectSubsidiaryEnquiry: () => void;
}

export function PackagesSection({
  onSelectPlanForOrder,
  onSelectSubsidiaryEnquiry,
}: PackagesSectionProps) {
  return (
    <Section id="packages" surface="ivory" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow="Transparent formation pricing"
          title="Choose the right way to start your UK Ltd"
          description="Three clearly defined options. No need to pay for a London address if you already have a suitable one; choose added support if you are registering from abroad."
        />

        {/* 3 Formation Package Cards */}
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-3">
          {PLAN_ORDER.map((planId) => {
            const pkg = FORMATION_PACKAGES[planId];
            return (
              <Card
                key={pkg.id}
                variant={pkg.featured ? "selected" : "elevated"}
                className="flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {pkg.featured && pkg.badge && (
                    <div
                      data-surface="forest"
                      className="flex items-center justify-center gap-2 border-b border-gold/30 bg-background px-gutter-lg py-2.5 text-foreground"
                    >
                      <Globe2
                        strokeWidth={1.75}
                        className="size-3.5 shrink-0 text-gold"
                      />
                      <span className="font-label text-label-sm font-medium text-ivory">
                        {pkg.badge}
                      </span>
                    </div>
                  )}

                  <CardHeader className="gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md font-medium text-primary">
                        {pkg.name}
                      </span>
                      {!pkg.featured && pkg.badge && (
                        <Badge variant="gold">{pkg.badge}</Badge>
                      )}
                    </div>
                    <CardTitle className="font-headline text-headline-sm">
                      {pkg.subtitle}
                    </CardTitle>
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="font-mono text-display-md-mobile font-semibold tabular-nums text-primary">
                        £{pkg.price}
                      </span>
                      <span className="font-body text-body-sm text-muted-foreground">
                        one-off · no VAT
                      </span>
                    </div>
                    <CardDescription>{pkg.summary}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-gutter-md">
                    <ul className="space-y-2.5">
                      {pkg.features.map((feat) => {
                        const isGuarantee = feat
                          .toLowerCase()
                          .includes("guarantee");
                        return (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 font-body text-body-sm text-foreground"
                          >
                            {isGuarantee ? (
                              <ShieldCheck
                                strokeWidth={1.75}
                                className="mt-0.5 size-4 shrink-0 text-gold"
                              />
                            ) : (
                              <Check
                                strokeWidth={2}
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
                    <span>Choose {pkg.name}</span>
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
                  <Badge variant="secondary">For overseas companies</Badge>
                  <span className="font-title text-title-md text-primary">
                    Setting up a UK subsidiary of your existing company?
                  </span>
                </div>
                <Text variant="body-sm" muted>
                  Wholly-owned UK Ltd with bespoke articles, identity
                  verification for 3 people and a complete London address for 12
                  months.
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
                <strong className="font-bold">£599</strong> all-in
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
                  <span className="eyebrow">Included in Elite</span>
                  <Heading as="h3" variant="headline-sm">
                    Banking and EMI readiness
                  </Heading>
                  <div className="pointer-events-none z-10 mx-auto -my-5 shrink-0 sm:absolute sm:-right-6 sm:-top-20 sm:mx-0 sm:my-0 lg:-right-8 lg:-top-24">
                    <HeroLottie
                      src="/assets/lottie/global-business.json"
                      autoplay
                      loop={false}
                      playCount={2}
                      className="h-44 w-44 sm:h-52 sm:w-52 lg:h-56 lg:w-56"
                    />
                  </div>
                </div>
                <Text variant="body-sm" muted className="relative z-0">
                  We prepare your business profile, supporting documents and
                  application information for the provider that suits your
                  activity and country of residence.
                </Text>
              </div>

              <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                <div className="space-y-3">
                  <span className="font-label text-label-sm text-muted-foreground">
                    International founders · EMIs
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
                    UK-resident directors · High-street banks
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
                  Account opening is subject to individual provider eligibility,
                  compliance checks and approval.
                </Text>
              </div>
            </div>

            <Separator />
            <Text variant="label-sm" muted>
              Seven Oak Prestige is independent and is not affiliated with,
              endorsed by or a partner of these providers. Names are trade
              marks of their owners and are shown only to indicate where
              clients commonly apply. Each provider assesses every application
              under its own eligibility and compliance criteria.
            </Text>
          </CardContent>
        </Card>

        <Text variant="body-sm" muted>
          Year-two address renewals: registered office{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £59/year
          </strong>
          ; director service address{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £35/year
          </strong>
          ; virtual business address{" "}
          <strong className="font-mono font-bold tabular-nums text-foreground">
            £150/year
          </strong>
          . Accounting, taxes and other services are separate unless expressly
          included. All applications subject to onboarding and eligibility.
        </Text>
      </div>
    </Section>
  );
}
