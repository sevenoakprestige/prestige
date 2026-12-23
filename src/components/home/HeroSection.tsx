"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  CheckCircle2,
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
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitNameSearch();
  };

  return (
    <Section
      id="home"
      surface="ivory"
      className="border-b border-border pb-14 pt-10 md:pb-20 md:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Ivory Editorial Hero */}
        <div className="flex flex-col gap-gutter-lg lg:col-span-6">
          <div className="flex flex-col gap-gutter-sm">
            <Heading as="h1" variant="display-lg" className="max-w-[18ch]">
              Build your UK business from{" "}
              <span className="relative inline-block whitespace-nowrap">
                anywhere
                <HeroLottie className="absolute left-full top-1/2 -ml-[0.05em] -translate-y-1/2" />
              </span>
            </Heading>
            <Text variant="body-lg" muted className="max-w-prose">
              Register your UK limited company or LLP from{" "}
              <strong className="font-mono font-medium tabular-nums text-primary">
                £199
              </strong>
              , including the{" "}
              <span className="font-mono tabular-nums text-foreground">
                £100
              </span>{" "}
              Companies House fee. One London team supports your business
              banking, accounting and ongoing compliance.
            </Text>
          </div>

          {/* Primary Name Check & Suffix Search Bar */}
          <form
            onSubmit={handleFormSubmit}
            role="search"
            aria-label="Check your proposed UK company name"
            className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center rounded border border-input bg-card transition-colors duration-state-change ease-state-change focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/15">
              <label htmlFor="hero-company-name" className="sr-only">
                Your proposed company name
              </label>
              <Input
                id="hero-company-name"
                type="text"
                autoComplete="organization"
                maxLength={65}
                value={companyName}
                onChange={(e) => onCompanyNameChange(e.target.value)}
                placeholder="Enter your company name"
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
                    aria-label="Company entity type"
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
              <span>Get Started</span>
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
                  "Hello Seven Oak Prestige team, I'd like advice on UK company formation. Ref: SOP-HOME-V38"
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle strokeWidth={1.75} />
                <span>Message us</span>
              </a>
            </Button>
          </div>

          {/* Quiet Trust Row & Existing UK Company Accounting Link */}
          <div className="flex flex-col gap-gutter-sm border-t border-border pt-gutter-md">
            <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1.5 font-body text-body-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Check strokeWidth={2} className="size-4 text-primary" />
                <span>No UK travel required</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check strokeWidth={2} className="size-4 text-primary" />
                <span>Human adviser review</span>
              </span>
              <a
                href="#guarantee"
                className="inline-flex items-center gap-1.5 font-label text-primary underline-offset-4 hover:underline"
              >
                <ShieldCheck strokeWidth={1.75} className="size-4 text-gold" />
                <span>Money-back guarantee</span>
              </a>
            </div>

            <a
              href="#accounting"
              className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-primary transition-colors duration-state-change hover:text-primary-hover"
            >
              <Calculator strokeWidth={1.75} className="size-4 text-gold" />
              <span>
                Already have a UK company? Accounting from{" "}
                <span className="font-mono tabular-nums">£699/yr</span>
              </span>
              <ArrowRight strokeWidth={1.75} className="size-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Reference-style Overlapping Status Cards + Centered Google Review Below */}
        <aside
          aria-label="International founders collaborating in London with verification highlights"
          className="flex flex-col items-center gap-gutter-lg lg:col-span-6"
        >
          {/* Image Frame with Overlapping Edge Cards (Pushed Outside for Clear Faces) */}
          <div className="relative w-full sm:px-8 sm:py-8">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/assets/advisory-team-1200.webp"
                  alt="International founders and London corporate advisers reviewing UK company formation documents with St. Paul's Cathedral in the background"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Top-Right Overlapping Signatories Card */}
            <Card
              variant="elevated"
              className="mt-gutter-sm bg-card shadow-md sm:absolute sm:-right-8 sm:-top-10 sm:mt-0 sm:w-[196px]"
            >
              <CardContent className="flex flex-col gap-2 p-3">
                <div>
                  <p className="font-title text-label-sm font-semibold text-foreground">
                    Oliver Bennett
                  </p>
                  <p className="font-body text-[11px] leading-tight text-muted-foreground">
                    Director + Shareholder
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-label text-[11px] text-primary">
                    <CheckCircle2 strokeWidth={2} className="size-3" />
                    <span>Signed</span>
                  </p>
                </div>
                <Separator />
                <div>
                  <p className="font-title text-label-sm font-semibold text-foreground">
                    Hannah Turner
                  </p>
                  <p className="font-body text-[11px] leading-tight text-muted-foreground">
                    Director
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-label text-[11px] text-primary">
                    <CheckCircle2 strokeWidth={2} className="size-3" />
                    <span>Signed</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Bottom-Left Overlapping Registration Card (Circle Logo) */}
            <Card
              variant="elevated"
              className="mt-gutter-sm bg-card shadow-md sm:absolute sm:-bottom-6 sm:-left-8 sm:mt-0 sm:max-w-[272px]"
            >
              <CardContent className="flex items-center gap-gutter-sm p-3">
                <BrandLogo variant="circle" size={40} wordmark="" />
                <div className="min-w-0 flex-1">
                  <p className="font-label text-[11px] text-muted-foreground">
                    Seven Oak Prestige
                  </p>
                  <p className="mt-0.5 font-title text-label-sm font-semibold leading-snug text-primary">
                    Your company has been successfully registered
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Large Google Reviews Badge Aligned Right Under the Image */}
          <div className="flex w-full justify-center pt-2 sm:justify-end sm:pr-8">
            <a
              href="https://maps.app.goo.gl/fd2BkWa9PDvqbbW26"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rated 5.0 on Google, read client reviews"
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
                Google reviews
              </span>
              <ArrowUpRight strokeWidth={1.75} className="size-5 text-gold" />
            </a>
          </div>
        </aside>
      </div>
    </Section>
  );
}
