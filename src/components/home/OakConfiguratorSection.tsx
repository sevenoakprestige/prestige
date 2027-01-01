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
import { FatfNotice } from "./FatfNotice";
import { OakRings3D } from "./OakRings3D";
import { VerifiedShieldDraw } from "@/components/ds/TrustAnimations";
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
import { useTranslation } from "@/i18n/TranslationContext";

const FR_OAK_SERVICES = [
  { title: "Vérification du nom", detail: "Avant le dépôt" },
  { title: "Création UK et dépôt Companies House", detail: "Frais officiels de 100 £ inclus" },
  { title: "Documents constitutifs numériques", detail: "Après l’immatriculation" },
  { title: "Rappels de conformité clés", detail: "Toute l’année" },
  { title: "Siège social à Londres", detail: "12 premiers mois" },
  { title: "Adresse de service dirigeant", detail: "12 premiers mois" },
  { title: "Adresse commerciale virtuelle", detail: "12 premiers mois" },
  { title: "Aide à la vérification d’identité", detail: "Un dirigeant inclus" },
  { title: "Préparation bancaire et EMI", detail: "Montage du dossier ; décision indépendante des banques" },
] as const;

const FR_CONFIG_SUMMARIES: Record<PlanId, string> = {
  Starter: "Utilisez votre propre adresse statutaire éligible au Royaume-Uni.",
  Prestige: "Siège social et adresse dirigeant à Londres (12 mois).",
  Elite: "Toutes les adresses à Londres, 1 IDV dirigeant et préparation bancaire.",
};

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
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const pkg = FORMATION_PACKAGES[selectedPlan];
  const cleanedBase = cleanCompanyBaseName(companyName);
  const svgDisplayName = (cleanedBase || (isFr ? "VOTRE SOCIÉTÉ" : "YOUR COMPANY"))
    .slice(0, 32)
    .toUpperCase();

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
            <span className="eyebrow">
              {isFr ? "Construisez votre préparation" : "Build your readiness"}
            </span>
            <Heading as="h2" variant="headline-lg">
              {isFr ? "Votre société, étape par étape" : "Your company, stage by stage"}
            </Heading>
            <Text variant="body-md" muted>
              {isFr
                ? "Saisissez un nom envisagé et choisissez une formule pour voir votre niveau de préparation évoluer."
                : "Enter a proposed name and pick a package to watch your launch readiness grow from registered to built for scale."}
            </Text>
          </div>
          <p className="max-w-xs font-body text-body-sm text-muted-foreground">
            <strong className="font-label text-white">
              {isFr ? "Frais Companies House de 100 £" : "£100 Companies House fee"}
            </strong>{" "}
            {isFr ? "inclus dans chaque formule." : "included in every tier."}
          </p>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left: Interactive Growth Readiness Trajectory (Seamless on Forest Green) */}
          <div className="flex flex-col gap-gutter-md lg:sticky lg:top-24 lg:col-span-5">
            <OakRings3D
              companyName={svgDisplayName}
              entitySuffix={entitySuffix}
              selectedTier={pkg.tier}
              includedCount={includedCount}
              onSelectPlan={onSelectedPlanChange}
            />
          </div>

          {/* Right: Crisp White Interactive Controls Card */}
          <div data-surface="white" className="lg:col-span-7">
            <Card className="overflow-hidden rounded-2xl border border-white/10 bg-card shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
              <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
                {/* 01. Live Name Check Input */}
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="oak-company-name"
                    className="font-body text-[15px] font-semibold leading-tight text-foreground"
                  >
                    {isFr ? "Nom de société envisagé" : "Your proposed company name"}
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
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
                            aria-label={isFr ? "Suffixe de société" : "Company suffix"}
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
                          <span>{isFr ? "Vérification…" : "Checking…"}</span>
                        </>
                      ) : (
                        <span>
                          {nameCheck.status === "not_checked"
                            ? isFr
                              ? "Vérifier la disponibilité"
                              : "Check name availability"
                            : isFr
                              ? "Vérifier à nouveau"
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
                  <NameCheckAlert nameCheck={nameCheck} />

                  <Text variant="label-sm" muted>
                    {isFr
                      ? "Les résultats proviennent du registre public Companies House à titre indicatif. La validation finale dépend de Companies House."
                      : "Results come from the public Companies House register and are indicative only. Some names need extra approval, and final acceptance rests with Companies House."}
                  </Text>
                </div>

                {/* 02. Package Selector Cards */}
                <div className="flex flex-col gap-3 border-t border-border pt-6">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-[15px] font-semibold leading-tight text-foreground">
                      {isFr ? "Choisissez votre formule de création" : "Choose your formation package"}
                    </span>
                    <span className="font-mono text-[12px] font-medium tabular-nums text-muted-foreground">
                      {isFr
                        ? `${includedCount} sur ${OAK_RING_SERVICES.length} inclus`
                        : `${includedCount} of ${OAK_RING_SERVICES.length} included`}
                    </span>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label="Formation package"
                    className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3"
                  >
                    {PLAN_ORDER.map((planId) => {
                      const p = FORMATION_PACKAGES[planId];
                      const active = selectedPlan === planId;
                      return (
                        <button
                          key={planId}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onSelectedPlanChange(planId)}
                          className={cn(
                            "group flex flex-col justify-between gap-2 rounded-xl border p-3.5 text-left transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-4",
                            active
                              ? "border-primary bg-primary/[0.04] ring-1 ring-primary/20 shadow-sm"
                              : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "font-body text-[14px] font-semibold leading-tight",
                                active ? "text-primary" : "text-foreground"
                              )}
                            >
                              {p.name}
                            </span>
                            <span
                              aria-hidden="true"
                              className={cn(
                                "inline-flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                                active
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-card group-hover:border-primary/50"
                              )}
                            >
                              {active && <Check strokeWidth={1.75} className="size-2.5" />}
                            </span>
                          </div>

                          <div className="flex items-baseline justify-between gap-1">
                            <span
                              className={cn(
                                "font-mono text-[20px] font-semibold leading-none tabular-nums",
                                active ? "text-primary" : "text-foreground"
                              )}
                            >
                              {isFr ? `${p.price} £` : `£${p.price}`}
                            </span>
                            <span className="font-body text-[11px] text-muted-foreground">
                              {isFr ? "frais 100 £ incl." : "incl. £100 fee"}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <Text variant="body-sm" muted>
                    {isFr ? FR_CONFIG_SUMMARIES[pkg.id] : pkg.configuratorSummary}
                  </Text>
                </div>

                {/* 3. 9-Row Service Inclusion Grid (2-col compact on desktop) */}
                <div className="grid grid-cols-1 gap-x-gutter-lg gap-y-2 border-t border-border pt-5 sm:grid-cols-2">
                  {OAK_RING_SERVICES.map((service, idx) => {
                    const included = service.tier <= pkg.tier;
                    const upgradeHint = isFr
                      ? service.tier === 1
                        ? "Disponible avec Prestige ou Elite"
                        : "Disponible avec Elite"
                      : service.tier === 1
                        ? "Available with Prestige or Elite"
                        : "Available with Elite";
                    const title = isFr ? FR_OAK_SERVICES[idx].title : service.title;
                    const detail = isFr ? FR_OAK_SERVICES[idx].detail : service.detail;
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
                            strokeWidth={1.75}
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
                            {title}
                          </p>
                          <p className="font-body text-label-sm text-muted-foreground">
                            {included ? detail : upgradeHint}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 4. CTA Row */}
                <div className="flex flex-col gap-gutter-sm border-t border-border pt-5 sm:flex-row sm:items-center">
                  <Button
                    type="button"
                    size="lg"
                    className="flex-1"
                    onClick={() => onProceedToOrder(pkg.id)}
                  >
                    <span>
                      {isFr ? "Choisir" : "Choose"} {pkg.name}{" "}
                      <span className="font-mono tabular-nums">
                        {isFr ? `${pkg.price} £` : `£${pkg.price}`}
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
                      <span>{isFr ? "Demander conseil" : "Ask an adviser"}</span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Renewal Note */}
        <div className="border-t border-white/15 pt-gutter-md font-body text-body-sm text-white/75">
          <strong className="font-label text-white">
            {isFr ? "Tarifs clairs dès la 2e année :" : "Clear year-two address pricing:"}
          </strong>{" "}
          {isFr ? "Siège social " : "Registered Office "}
          <span className="font-mono tabular-nums text-foreground">
            {isFr ? "59 £/an" : "£59/year"}
          </span>{" "}
          · {isFr ? "Adresse dirigeant " : "Director Service Address "}
          <span className="font-mono tabular-nums text-foreground">
            {isFr ? "35 £/an" : "£35/year"}
          </span>{" "}
          · {isFr ? "Adresse commerciale virtuelle " : "Virtual Business Address "}
          <span className="font-mono tabular-nums text-foreground">
            {isFr ? "150 £/an" : "£150/year"}
          </span>
          .{" "}
          {isFr
            ? "Comptabilité et dépôts légaux séparés sauf mention expresse."
            : "Accounting and statutory filings are separate unless expressly included."}
        </div>
      </div>
    </Section>
  );
}

function NameCheckAlert({ nameCheck }: { nameCheck: NameCheckState }) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  if (nameCheck.status === "not_checked") {
    return null;
  }

  if (nameCheck.status === "checking") {
    return (
      <Alert variant="default" className="py-3">
        <Loader2 strokeWidth={1.75} className="animate-spin" />
        <AlertDescription className="text-foreground">
          {isFr ? "Vérification sur Companies House pour " : "Checking the Companies House register for "}
          <strong className="font-label text-primary">{nameCheck.query}</strong>
          …
        </AlertDescription>
      </Alert>
    );
  }

  if (nameCheck.status === "clear") {
    return (
      <Alert variant="forest" className="py-3">
        <VerifiedShieldDraw size={18} />
        <AlertDescription className="space-y-1 text-foreground">
          <p>
            <strong className="font-label text-primary">
              {isFr ? "Nom apparemment disponible." : "Name appears available."}
            </strong>{" "}
            {isFr ? "Aucune société active nommée " : "No active company called "}
            <strong className="font-label text-primary">
              {nameCheck.query}
            </strong>{" "}
            {isFr
              ? "ne figure sur le registre Companies House."
              : "is on the Companies House register."}
          </p>
          {nameCheck.similar.length > 0 && (
            <p className="text-label-sm text-muted-foreground">
              {isFr ? "Noms similaires déjà enregistrés : " : "Similar names already registered: "}
              {nameCheck.similar.slice(0, 4).join(", ")}.{" "}
              {isFr
                ? "Notre équipe vérifie les ressemblances avant tout dépôt."
                : "Companies House can refuse names that are too alike; our team checks this before filing."}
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
          <strong className="font-label">
            {isFr ? "Ce nom est déjà enregistré" : "This name is already registered"}
          </strong>
          {nameCheck.matchName ? `: ${nameCheck.matchName}` : ""}.{" "}
          {isFr
            ? "Essayez une variante puis vérifiez à nouveau."
            : "Try a variation, for example by adding a word that describes your business, then check again."}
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
        {isFr
          ? "Impossible de joindre le registre Companies House pour le moment. Vous pouvez continuer avec "
          : "We could not reach the Companies House register just now. You can continue with "}
        <strong className="font-label text-primary">{nameCheck.query}</strong>
        {isFr
          ? " : notre équipe vérifie chaque nom avant tout dépôt."
          : ": our team checks every name before anything is filed."}
      </AlertDescription>
    </Alert>
  );
}
