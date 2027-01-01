"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  MessageCircle,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BrandLogo, Heading, Section, Text } from "@/components/ds";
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
import { Separator } from "@/components/ui/separator";
import { FatfNotice } from "./FatfNotice";
import { GoogleLogo } from "./GoogleLogo";
import { HeroLottie } from "./HeroLottie";
import {
  buildWhatsAppUrl,
  type EntitySuffix,
  type PlanId,
} from "./home-data";
import { useTranslation } from "@/i18n/TranslationContext";

export interface HeroSectionProps {
  companyName: string;
  onCompanyNameChange: (value: string) => void;
  entitySuffix: EntitySuffix;
  onEntitySuffixChange: (value: EntitySuffix) => void;
  selectedPlan: PlanId;
  isFatfCountry: boolean;
  onSubmitNameSearch: () => void;
}

export function HeroSection({
  companyName,
  onCompanyNameChange,
  entitySuffix,
  onEntitySuffixChange,
  isFatfCountry,
  onSubmitNameSearch,
}: HeroSectionProps) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitNameSearch();
  };

  return (
    <Section
      id="home"
      surface="ivory"
      className="border-b border-border pb-10 pt-6 md:pb-20 md:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-gutter-lg lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Ivory Editorial Hero */}
        <div className="flex flex-col gap-4 md:gap-gutter-lg lg:col-span-6">
          <div className="flex flex-col gap-2 md:gap-gutter-sm">
            <Heading as="h1" variant="display-lg" className="max-w-[18ch]">
              {isFr ? "Créez votre société UK depuis " : "Build your UK business from "}
              <span className="relative inline-block whitespace-nowrap">
                {isFr ? "partout" : "anywhere"}
                <HeroLottie className="absolute left-full top-1/2 -ml-[0.05em] -translate-y-1/2" />
              </span>
            </Heading>
            <Text variant="body-lg" muted className="max-w-prose">
              {isFr ? "Immatriculez votre UK Ltd ou LLP dès " : "Register your UK Ltd or LLP from "}
              <strong className="font-mono font-medium tabular-nums text-primary">
                {isFr ? "199 £" : "£199"}
              </strong>
              ,{" "}
              <span className="font-mono tabular-nums text-foreground">
                {isFr ? "100 £" : "£100"}
              </span>{" "}
              {isFr
                ? "de frais inclus. Banque, comptabilité et conformité gérées à Londres."
                : "fee included. Banking, accounting & compliance handled in London."}
            </Text>
          </div>

          {/* Primary Name Check & Suffix Search Bar */}
          <form
            onSubmit={handleFormSubmit}
            role="search"
            aria-label={isFr ? "Vérifier le nom de votre future société UK" : "Check your proposed UK company name"}
            className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center rounded border border-input bg-card transition-colors duration-state-change ease-state-change focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/15">
              <label htmlFor="hero-company-name" className="sr-only">
                {isFr ? "Nom de société envisagé" : "Your proposed company name"}
              </label>
              <Input
                id="hero-company-name"
                type="text"
                autoComplete="organization"
                maxLength={65}
                value={companyName}
                onChange={(e) => onCompanyNameChange(e.target.value)}
                placeholder={isFr ? "Entrez le nom de votre société" : "Enter your company name"}
                leadingIcon={<Search strokeWidth={1.75} />}
                className="border-0 bg-transparent focus:border-0 focus:ring-0"
              />
              <Separator orientation="vertical" className="h-6 shrink-0" />
              <div className="w-[106px] shrink-0">
                <Select
                  value={entitySuffix}
                  onValueChange={(v) =>
                    onEntitySuffixChange(v as EntitySuffix)
                  }
                >
                  <SelectTrigger
                    aria-label={isFr ? "Type de société" : "Company entity type"}
                    className="border-0 bg-transparent font-mono text-mono-sm font-medium text-primary focus:border-0 focus:ring-0"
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
            <Button type="submit" size="default" className="shrink-0">
              <span>{isFr ? "Commencer" : "Get Started"}</span>
              <ArrowRight strokeWidth={1.75} />
            </Button>
          </form>

          {entitySuffix === "LLP" && (
            <FatfNotice
              warn={isFatfCountry}
              onSwitchToLtd={() => onEntitySuffixChange("LTD")}
            />
          )}

          {/* Secondary Action */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            <Button variant="outline" asChild>
              <a
                href={buildWhatsAppUrl(
                  isFr
                    ? "Bonjour l’équipe Seven Oak Prestige, je souhaite des conseils pour créer ma société UK. Réf : SOP-HOME-V38"
                    : "Hello Seven Oak Prestige team, I'd like advice on UK company formation. Ref: SOP-HOME-V38"
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle strokeWidth={1.75} />
                <span>{isFr ? "Écrivez-nous" : "Message us"}</span>
              </a>
            </Button>
          </div>

          {/* Quiet Trust Row & Existing UK Company Accounting Link */}
          <div className="flex flex-col gap-gutter-sm border-t border-border pt-gutter-md">
            <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1.5 font-body text-body-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Check strokeWidth={1.75} className="size-4 text-primary" />
                <span>{isFr ? "Aucun déplacement au UK" : "No UK travel required"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check strokeWidth={1.75} className="size-4 text-primary" />
                <span>{isFr ? "Revue par un conseiller" : "Human adviser review"}</span>
              </span>
              <a
                href="#guarantee"
                className="inline-flex items-center gap-1.5 font-label text-primary underline-offset-4 hover:underline"
              >
                <ShieldCheck strokeWidth={1.75} className="size-4 text-primary" />
                <span>{isFr ? "Garantie satisfait ou remboursé" : "Money-back guarantee"}</span>
              </a>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <Link
                href={isFr ? "/fr/refund" : "/refund"}
                className="font-label text-muted-foreground underline underline-offset-4 transition-colors duration-state-change hover:text-primary"
              >
                {isFr ? "Conditions de remboursement" : "Refund terms apply"}
              </Link>
            </div>

            <a
              href="#accounting"
              className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-primary transition-colors duration-state-change hover:text-primary-hover"
            >
              <Calculator strokeWidth={1.75} className="size-4 text-primary" />
              <span>
                {isFr ? "Vous avez déjà une société UK ? Comptabilité dès " : "Already have a UK company? Accounting from "}
                <span className="font-mono tabular-nums">{isFr ? "699 £/an" : "£699/yr"}</span>
              </span>
              <ArrowRight strokeWidth={1.75} className="size-4" />
            </a>
          </div>
        </div>

        {/* Right Column: V10 Founder Portrait + Registration Card + Google Reviews Badge */}
        <aside
          aria-label="Founder portrait with UK company registration confirmation"
          className="flex flex-col items-center gap-gutter-md lg:col-span-6"
        >
          {/* Transparent Cutout Portrait with Bottom-Left Registration Card */}
          <div className="relative flex w-full max-w-[460px] flex-col items-center">
            <Image
              src="/assets/hero-founder-v10.webp"
              alt="Founder in a navy blazer smiling after registering a UK company with Seven Oak Prestige"
              width={747}
              height={941}
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 440px"
              className="mx-auto h-auto w-full max-w-[340px] object-contain object-bottom sm:max-w-[400px] lg:max-w-[420px]"
            />

            {/* Bottom-Left Overlapping Registration Card (Circle Logo) */}
            <Card
              variant="elevated"
              className="absolute bottom-3 left-2 max-w-[252px] bg-card shadow-md sm:bottom-6 sm:left-0 sm:max-w-[272px] lg:-left-6"
            >
              <CardContent className="flex items-center gap-gutter-sm p-3">
                <BrandLogo variant="circle" size={40} wordmark="" />
                <div className="min-w-0 flex-1">
                  <p className="font-label text-[11px] text-muted-foreground">
                    Seven Oak Prestige
                  </p>
                  <p className="mt-0.5 font-title text-label-sm font-semibold leading-snug text-primary">
                    {isFr
                      ? "Votre société a été immatriculée avec succès"
                      : "Your company has been successfully registered"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Large Google Reviews Badge Aligned Below the Portrait */}
          <div className="flex w-full justify-center pt-1">
            <a
              href="https://maps.app.goo.gl/fd2BkWa9PDvqbbW26"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isFr ? "Noté 5,0 sur Google, lire les avis clients" : "Rated 5.0 on Google, read client reviews"}
              className="inline-flex min-h-[54px] items-center gap-3.5 rounded-lg border border-border bg-background px-6 py-3 font-body text-body-md text-foreground transition-colors duration-state-change hover:border-primary/50"
            >
              <GoogleLogo className="size-6 shrink-0" />
              <span className="inline-flex items-center gap-1 text-gold">
                <Star strokeWidth={1.75} className="size-5 fill-gold" />
                <Star strokeWidth={1.75} className="size-5 fill-gold" />
                <Star strokeWidth={1.75} className="size-5 fill-gold" />
                <Star strokeWidth={1.75} className="size-5 fill-gold" />
                <Star strokeWidth={1.75} className="size-5 fill-gold" />
              </span>
              <span className="font-mono text-title-md font-semibold tabular-nums text-primary">
                5.0
              </span>
              <Separator orientation="vertical" className="h-6" />
              <span className="font-label text-label-lg text-muted-foreground">
                {isFr ? "Avis Google" : "Google reviews"}
              </span>
              <ArrowUpRight strokeWidth={1.75} className="size-5 text-primary" />
            </a>
          </div>
        </aside>
      </div>
    </Section>
  );
}
