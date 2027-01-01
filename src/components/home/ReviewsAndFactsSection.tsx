"use client";

import * as React from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  Landmark,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  Container,
  Section,
  SectionHeader,
} from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GoogleLogo } from "./GoogleLogo";
import { CLIENT_REVIEWS, KEY_FACTS } from "./home-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/i18n/TranslationContext";

const FACT_LABELS_FR: Record<string, string> = {
  "Avg. incorporation": "Création moyenne",
  "UK statutory fee incl.": "Frais Companies House incl.",
  "No UK visit needed": "Sans déplacement au UK",
  "Money-back guarantee": "Garantie de remboursement",
  "Google reviews": "Avis Google",
  "Typical approval": "Délai moyen",
  "Filing fee included": "Frais officiels inclus",
  "Countries served": "Pays couverts",
  "Rated on Google": "Noté sur Google",
};

const FACT_ICONS = [Clock, Landmark, Globe2, ShieldCheck] as const;

export function KeyFactsStrip() {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  return (
    <section
      aria-label={isFr ? "Chiffres clés de création" : "Key incorporation facts"}
      data-surface="forest"
      className="border-b border-gold/25 bg-background text-foreground"
    >
      <Container>
        <div className="grid grid-cols-2 divide-white/15 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
          {KEY_FACTS.map((fact, idx) => {
            const isGoogle = "href" in fact && Boolean(fact.href);
            const Icon = FACT_ICONS[idx];

            const inner = (
              <div className="relative flex h-full flex-col justify-start gap-2 px-3 py-5 sm:px-5 lg:py-6">
                <div className="flex h-8 items-center gap-2.5">
                  {isGoogle ? (
                    <GoogleLogo className="size-6 shrink-0" />
                  ) : Icon ? (
                    <Icon
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="size-6 shrink-0 text-white"
                    />
                  ) : null}

                  <span className="whitespace-nowrap font-mono text-title-lg font-semibold leading-none tabular-nums text-white sm:text-[26px]">
                    {fact.value}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 font-body text-body-sm leading-snug text-ivory/85">
                  <span>{isFr ? (FACT_LABELS_FR[fact.label] ?? fact.label) : fact.label}</span>
                  {isGoogle && (
                    <ArrowUpRight
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="size-5 shrink-0 text-white transition-transform duration-state-change group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </span>
              </div>
            );

            const borderClasses = cn(
              "border-white/15",
              idx >= 2 && "border-t sm:border-t-0",
              idx % 2 === 1 && "border-l sm:border-l-0",
              idx === 3 && "sm:border-t",
              idx === 4 && "col-span-2 sm:col-span-2 sm:border-t lg:col-span-1 lg:border-t-0",
              "lg:border-t-0"
            );

            if (isGoogle && fact.href) {
              return (
                <a
                  key={fact.label}
                  href={fact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    borderClasses,
                    "group block h-full transition-colors duration-state-change hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  )}
                >
                  {inner}
                </a>
              );
            }

            return (
              <div key={fact.label} className={borderClasses}>
                {inner}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function ReviewsSection({
  surface = "white",
  divider = false,
}: {
  surface?: "white" | "ivory";
  divider?: boolean;
} = {}) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 300);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <Section id="reviews" surface={surface} divider={divider}>
      <div className="flex flex-col gap-gutter-lg">
        <SectionHeader
          title={isFr ? "Ce que nos clients pensent de Seven Oak Prestige" : "What clients think about Seven Oak Prestige"}
          description={isFr ? "Avis Google vérifiés de fondateurs britanniques et internationaux." : "Verified Google reviews from UK and international founders."}
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={isFr ? "Défiler les avis vers la gauche" : "Scroll reviews left"}
                onClick={() => scrollByCard("prev")}
                className="shrink-0 bg-card"
              >
                <ChevronLeft strokeWidth={1.75} className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={isFr ? "Défiler les avis vers la droite" : "Scroll reviews right"}
                onClick={() => scrollByCard("next")}
                className="shrink-0 bg-card"
              >
                <ChevronRight strokeWidth={1.75} className="size-4" />
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://maps.app.goo.gl/fd2BkWa9PDvqbbW26"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GoogleLogo className="size-4 shrink-0" />
                  <span>{isFr ? "Lire sur Google" : "Read on Google"}</span>
                  <ArrowUpRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          }
        />

        <div
          ref={scrollRef}
          aria-label="Google client reviews"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-gutter-md overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {CLIENT_REVIEWS.map((review) => (
            <Card
              key={review.author}
              variant="elevated"
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between sm:w-[64%] md:w-[46%] lg:w-[34%]"
            >
              <CardContent className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <span
                      aria-label="5 out of 5 stars"
                      className="inline-flex items-center gap-0.5 text-gold"
                    >
                      <Star strokeWidth={1.75} className="size-4 fill-gold" />
                      <Star strokeWidth={1.75} className="size-4 fill-gold" />
                      <Star strokeWidth={1.75} className="size-4 fill-gold" />
                      <Star strokeWidth={1.75} className="size-4 fill-gold" />
                      <Star strokeWidth={1.75} className="size-4 fill-gold" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-muted-foreground">
                      <GoogleLogo className="size-3.5 shrink-0" />
                      <span>{isFr ? "Avis Google" : "Google review"}</span>
                    </span>
                  </div>

                  <blockquote className="font-body text-body-md leading-relaxed text-foreground">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <Separator />
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-sm font-medium text-primary-foreground"
                    >
                      {review.author
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="font-title text-label-lg text-primary">
                        {review.author}
                      </p>
                      <p className="font-body text-label-sm text-muted-foreground">
                        {review.context}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
