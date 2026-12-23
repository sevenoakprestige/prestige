"use client";

import * as React from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Loader2,
  MessageCircle,
  Search,
  XCircle,
} from "lucide-react";
import { Heading, Section, Text } from "@/components/ds";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FatfNotice } from "./FatfNotice";
import {
  buildWhatsAppUrl,
  cleanCompanyBaseName,
  type EntitySuffix,
  FORMATION_PACKAGES,
  type NameCheckState,
  OAK_RING_SERVICES,
  PLAN_ORDER,
  type PlanId,
} from "./home-data";
import { cn } from "@/lib/utils";

export interface OakConfiguratorSectionProps {
  companyName: string;
  onCompanyNameChange: (value: string) => void;
  entitySuffix: EntitySuffix;
  onEntitySuffixChange: (value: EntitySuffix) => void;
  selectedPlan: PlanId;
  onSelectedPlanChange: (plan: PlanId) => void;
  nameCheck: NameCheckState;
  onRunNameCheck: () => void;
  isFatfCountry: boolean;
  onProceedToOrder: (plan: PlanId) => void;
}

export function OakConfiguratorSection({
  companyName,
  onCompanyNameChange,
  entitySuffix,
  onEntitySuffixChange,
  selectedPlan,
  onSelectedPlanChange,
  nameCheck,
  onRunNameCheck,
  isFatfCountry,
  onProceedToOrder,
}: OakConfiguratorSectionProps) {
  const pkg = FORMATION_PACKAGES[selectedPlan];
  const cleanedBase = cleanCompanyBaseName(companyName);
  const svgDisplayName = (cleanedBase || "YOUR COMPANY")
    .slice(0, 32)
    .toUpperCase();
  const svgFontSize =
    svgDisplayName.length > 22 ? 10 : svgDisplayName.length > 15 ? 12 : 14.5;

  const includedCount = OAK_RING_SERVICES.filter(
    (s) => s.tier <= pkg.tier
  ).length;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onRunNameCheck();
    }
  };

  return (
    <Section id="oak-configurator" surface="forest" divider>
      <div className="flex flex-col gap-gutter-xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-gutter-md lg:flex-row lg:items-end">
          <div className="flex max-w-prose flex-col gap-gutter-sm">
            <span className="eyebrow">Explore what your company receives</span>
            <Heading as="h2" variant="headline-lg">
              Your company, ring by ring
            </Heading>
            <Text variant="body-md" muted>
              Enter a proposed name and choose Starter, Prestige or Elite. Each
              gold ring represents a service included in your chosen package.
            </Text>
          </div>
          <p className="max-w-xs font-body text-body-sm text-muted-foreground">
            A clearer way to compare your first-year setup.{" "}
            <strong className="font-label text-gold">
              Prices include the £100 Companies House filing fee.
            </strong>
          </p>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left: Concentric 9-Ring Oak Diagram (Static architectural lines, calm transitions) */}
          <div className="flex flex-col items-center gap-gutter-md rounded-lg border border-border bg-card p-gutter-lg lg:sticky lg:top-24 lg:col-span-5">
            <div className="w-full max-w-[420px]">
              <svg
                role="img"
                aria-labelledby="oak-rings-title oak-rings-desc"
                viewBox="0 0 420 420"
                className="block h-auto w-full"
              >
                <title id="oak-rings-title">
                  Interactive company formation inclusions
                </title>
                <desc id="oak-rings-desc">
                  Concentric oval oak growth rings showing which of the 9
                  formation services are included in the selected package.
                </desc>

                <g>
                  {OAK_RING_SERVICES.map((service, index) => {
                    const radius = 58 + index * 17.5;
                    const active = service.tier <= pkg.tier;
                    return (
                      <ellipse
                        key={service.title}
                        cx={210}
                        cy={210}
                        rx={radius * 1.06}
                        ry={radius * 0.8}
                        transform="rotate(-12 210 210)"
                        fill="none"
                        strokeWidth={active ? 2.5 : 1.25}
                        opacity={active ? 1 : 0.25}
                        className={cn(
                          "transition-opacity duration-state-change ease-state-change",
                          active ? "stroke-champagne-gold" : "stroke-ivory"
                        )}
                      />
                    );
                  })}
                </g>

                <text
                  x="210"
                  y="206"
                  textAnchor="middle"
                  fontSize={svgFontSize}
                  className="fill-white font-headline font-semibold"
                >
                  {svgDisplayName}
                </text>
                <text
                  x="210"
                  y="227"
                  textAnchor="middle"
                  fontSize="11"
                  letterSpacing="2.5"
                  className="fill-champagne-gold font-mono font-medium"
                >
                  {entitySuffix}
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-gutter-md font-body text-label-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block size-3 rounded-full border-2 border-gold"
                />
                <span>Included in {pkg.name}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block size-3 rounded-full border-2 border-border"
                />
                <span>Available in a higher package</span>
              </span>
            </div>

            <Text variant="label-sm" muted className="text-center">
              Gold rings show package inclusions, not Companies House name
              availability.
            </Text>
          </div>

          {/* Right: White Surface Interactive Controls Card */}
          <div data-surface="white" className="lg:col-span-7">
            <Card variant="elevated">
              <CardContent className="flex flex-col gap-gutter-lg p-gutter-lg">
                {/* 1. Live Name Check Input */}
                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="oak-company-name"
                    className="font-label text-label-md text-foreground"
                  >
                    Your proposed company name
                  </label>
                  <div className="flex flex-col gap-gutter-xs sm:flex-row">
                    <div className="flex flex-1 items-center gap-gutter-xs">
                      <Input
                        id="oak-company-name"
                        type="text"
                        autoComplete="organization"
                        maxLength={65}
                        placeholder="Northwind Global"
                        value={companyName}
                        onChange={(e) => onCompanyNameChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        leadingIcon={<Search strokeWidth={1.75} />}
                      />
                      <div className="w-[118px] shrink-0">
                        <Select
                          value={entitySuffix}
                          onValueChange={(v) =>
                            onEntitySuffixChange(v as EntitySuffix)
                          }
                        >
                          <SelectTrigger
                            aria-label="Company suffix"
                            className="font-mono text-mono-sm font-medium text-primary"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="LTD">LTD</SelectItem>
                            <SelectItem value="LIMITED">LIMITED</SelectItem>
                            <SelectItem value="LLP">LLP</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={onRunNameCheck}
                      disabled={nameCheck.status === "checking"}
                      className="shrink-0"
                    >
                      {nameCheck.status === "checking" ? (
                        <>
                          <Loader2
                            strokeWidth={1.75}
                            className="animate-spin"
                          />
                          <span>Checking…</span>
                        </>
                      ) : (
                        <span>
                          {nameCheck.status === "not_checked"
                            ? "Check name availability"
                            : "Check again"}
                        </span>
                      )}
                    </Button>
                  </div>

                  {entitySuffix === "LLP" && (
                    <FatfNotice
                      warn={isFatfCountry}
                      onSwitchToLtd={() => onEntitySuffixChange("LTD")}
                    />
                  )}

                  {/* Name Check Result Status */}
                  <NameCheckAlert
                    nameCheck={nameCheck}
                    hasTypedName={Boolean(cleanedBase)}
                  />

                  <Text variant="label-sm" muted>
                    Results come from the public Companies House register and
                    are indicative only. Some names need extra approval, and
                    final acceptance rests with Companies House.
                  </Text>
                </div>

                {/* 2. Package Selector Tabs */}
                <div className="flex flex-col gap-gutter-sm border-t border-border pt-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-md text-foreground">
                      Choose your formation package
                    </span>
                    <span className="font-mono text-mono-sm tabular-nums text-muted-foreground">
                      {includedCount} of {OAK_RING_SERVICES.length} services
                      included
                    </span>
                  </div>

                  <Tabs
                    value={selectedPlan}
                    onValueChange={(v) => onSelectedPlanChange(v as PlanId)}
                  >
                    <TabsList className="grid w-full grid-cols-3">
                      {PLAN_ORDER.map((planId) => {
                        const p = FORMATION_PACKAGES[planId];
                        return (
                          <TabsTrigger
                            key={planId}
                            value={planId}
                            className="flex flex-col gap-0.5 py-2 sm:flex-row sm:gap-2"
                          >
                            <span>{p.name}</span>
                            <span className="font-mono text-mono-sm font-semibold tabular-nums">
                              £{p.price}
                            </span>
                          </TabsTrigger>
                        );
                      })}
                    </TabsList>
                  </Tabs>

                  <Text variant="body-sm" muted>
                    {pkg.configuratorSummary}
                  </Text>
                </div>

                {/* 3. 9-Row Service Inclusion Grid (2-col compact on desktop) */}
                <div className="grid grid-cols-1 gap-x-gutter-lg gap-y-2 border-y border-border py-gutter-md sm:grid-cols-2">
                  {OAK_RING_SERVICES.map((service) => {
                    const included = service.tier <= pkg.tier;
                    const upgradeHint =
                      service.tier === 1
                        ? "Available with Prestige or Elite"
                        : "Available with Elite";
                    return (
                      <div
                        key={service.title}
                        className={cn(
                          "flex items-start gap-gutter-sm py-1.5 transition-opacity duration-state-change",
                          !included && "opacity-50"
                        )}
                      >
                        {included ? (
                          <Check
                            strokeWidth={2}
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                        ) : (
                          <Circle
                            strokeWidth={1.75}
                            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-label text-label-md text-foreground">
                            {service.title}
                          </p>
                          <p className="font-body text-label-sm text-muted-foreground">
                            {included ? service.detail : upgradeHint}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 4. CTA Row */}
                <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center">
                  <Button
                    type="button"
                    size="lg"
                    className="flex-1"
                    onClick={() => onProceedToOrder(pkg.id)}
                  >
                    <span>
                      Choose {pkg.name} —{" "}
                      <span className="font-mono tabular-nums">
                        £{pkg.price}
                      </span>
                    </span>
                    <ArrowRight strokeWidth={1.75} />
                  </Button>

                  <Button variant="outline" size="lg" asChild>
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Seven Oak Prestige, I would like help choosing a company formation package. Ref: SOP-HOME-V24"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      <span>Ask an adviser</span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Renewal Note */}
        <div className="border-t border-gold/25 pt-gutter-md font-body text-body-sm text-muted-foreground">
          <strong className="font-label text-gold">
            Clear year-two address pricing:
          </strong>{" "}
          Registered Office{" "}
          <span className="font-mono tabular-nums text-foreground">
            £59/year
          </span>{" "}
          · Director Service Address{" "}
          <span className="font-mono tabular-nums text-foreground">
            £35/year
          </span>{" "}
          · Virtual Business Address{" "}
          <span className="font-mono tabular-nums text-foreground">
            £150/year
          </span>
          . Accounting and statutory filings are separate unless expressly
          included.
        </div>
      </div>
    </Section>
  );
}

function NameCheckAlert({
  nameCheck,
  hasTypedName,
}: {
  nameCheck: NameCheckState;
  hasTypedName: boolean;
}) {
  if (nameCheck.status === "not_checked") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-md border border-border bg-secondary px-gutter-md py-2.5 font-body text-body-sm text-muted-foreground"
      >
        {hasTypedName
          ? "Name not checked yet. Select Check name availability to search the register."
          : "Enter your proposed name and check it against the Companies House register."}
      </div>
    );
  }

  if (nameCheck.status === "checking") {
    return (
      <Alert variant="default" className="py-3">
        <Loader2 strokeWidth={1.75} className="animate-spin" />
        <AlertDescription className="text-foreground">
          Checking the Companies House register for{" "}
          <strong className="font-label text-primary">{nameCheck.query}</strong>
          …
        </AlertDescription>
      </Alert>
    );
  }

  if (nameCheck.status === "clear") {
    return (
      <Alert variant="forest" className="py-3">
        <CheckCircle2 strokeWidth={1.75} />
        <AlertDescription className="space-y-1 text-foreground">
          <p>
            <strong className="font-label text-primary">
              Name appears available.
            </strong>{" "}
            No active company called{" "}
            <strong className="font-label text-primary">
              {nameCheck.query}
            </strong>{" "}
            is on the Companies House register.
          </p>
          {nameCheck.similar.length > 0 && (
            <p className="text-label-sm text-muted-foreground">
              Similar names already registered:{" "}
              {nameCheck.similar.slice(0, 4).join(", ")}. Companies House can
              refuse names that are too alike; our team checks this before
              filing.
            </p>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  if (nameCheck.status === "taken") {
    return (
      <Alert variant="destructive" className="py-3">
        <XCircle strokeWidth={1.75} />
        <AlertDescription>
          <strong className="font-label">This name is already registered</strong>
          {nameCheck.matchName ? `: ${nameCheck.matchName}` : ""}. Try a
          variation, for example by adding a word that describes your business,
          then check again.
        </AlertDescription>
      </Alert>
    );
  }

  if (nameCheck.status === "warn") {
    return (
      <Alert variant="gold" className="py-3">
        <AlertTriangle strokeWidth={1.75} />
        <AlertDescription className="text-foreground">
          {nameCheck.message}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert variant="gold" className="py-3">
      <AlertTriangle strokeWidth={1.75} />
      <AlertDescription className="text-foreground">
        We could not reach the Companies House register just now. You can
        continue with{" "}
        <strong className="font-label text-primary">{nameCheck.query}</strong>:
        our team checks every name before anything is filed.
      </AlertDescription>
    </Alert>
  );
}
