"use client";

import * as React from "react";
import { AlertCircle, ArrowUpRight, ChevronDown } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FATF_LIST } from "./home-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/i18n/TranslationContext";

export interface FatfNoticeProps {
  warn?: boolean;
  onSwitchToLtd: () => void;
  defaultOpen?: boolean;
  className?: string;
}

export function FatfNotice({
  warn = false,
  onSwitchToLtd,
  defaultOpen = false,
  className,
}: FatfNoticeProps) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <Alert
      variant={warn ? "destructive" : "default"}
      className={cn(
        "p-gutter-md",
        !warn && "border-primary/25 bg-secondary/40",
        className
      )}
    >
      <AlertCircle
        strokeWidth={1.75}
        className={cn(!warn && "text-primary")}
      />
      <AlertDescription className="flex-1 text-foreground">
        <div className="space-y-2.5">
          <p className="font-body text-body-sm leading-relaxed text-foreground">
            <strong className="font-semibold text-foreground">
              {isFr ? "Avis d’éligibilité LLP :" : "LLP eligibility notice:"}
            </strong>{" "}
            {isFr
              ? "Les LLP ne sont pas disponibles si un associé est ressortissant ou résident d’un pays listé par le GAFI (FATF)."
              : "LLPs are not available if any member is a national or resident of a FATF-listed country."}{" "}
            <span className="text-muted-foreground">
              {isFr
                ? "La LTD reste ouverte à tous les pays, sous réserve de KYC."
                : "LTD is open to founders from every country, subject to KYC."}
            </span>
          </p>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              type="button"
              size="sm"
              onClick={onSwitchToLtd}
              className="w-full justify-center sm:w-auto"
            >
              {isFr ? "Choisir LTD à la place" : "Choose LTD instead"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              className="h-auto min-h-9 w-full max-w-full justify-between whitespace-normal bg-card py-2 text-left sm:w-auto sm:justify-center"
            >
              <span className="leading-snug">
                {isFr ? "Voir la liste GAFI" : "See the FATF list"}{" "}
                <span className="font-normal text-muted-foreground">
                  ({isFr ? "mis à jour" : "updated"} {FATF_LIST.updated})
                </span>
              </span>
              <ChevronDown
                strokeWidth={1.75}
                className={cn(
                  "!size-4 shrink-0 text-primary transition-transform duration-state-change",
                  open && "rotate-180"
                )}
              />
            </Button>
          </div>
        </div>

        {open && (
          <div className="mt-3 space-y-2 rounded-lg border border-border bg-card p-3.5 font-body text-body-sm text-foreground">
            <p>
              <strong className="font-semibold text-primary">
                Black list (call for action):
              </strong>{" "}
              {FATF_LIST.blackList}.
            </p>
            <p>
              <strong className="font-semibold text-primary">
                Grey list (increased monitoring):
              </strong>{" "}
              {FATF_LIST.greyList}.
            </p>
            <p className="text-label-sm text-muted-foreground">
              {FATF_LIST.note}
            </p>
            <a
              href="https://www.fatf-gafi.org/en/countries/black-and-grey-lists.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-0.5 font-label text-label-sm text-primary underline-offset-4 hover:underline"
            >
              <span>View official FATF list</span>
              <ArrowUpRight strokeWidth={1.75} className="size-3.5" />
            </a>
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
}

export function GuaranteeSealSvg({
  size = 112,
  idPrefix = "seal",
  className,
}: {
  size?: number;
  idPrefix?: string;
  className?: string;
}) {
  const arcId = `${idPrefix}-arc`;
  return (
    <svg
      role="img"
      aria-label="Seven Oak 100% money-back guarantee seal"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    >
      <defs>
        <path
          id={arcId}
          d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
        />
      </defs>
      <circle cx="60" cy="60" r="58" className="fill-forest-green" />
      <circle
        cx="60"
        cy="60"
        r="53.5"
        fill="none"
        className="stroke-champagne-gold"
        strokeWidth="1.25"
      />
      <circle
        cx="60"
        cy="60"
        r="35"
        fill="none"
        className="stroke-champagne-gold"
        strokeWidth="1"
        opacity="0.75"
      />
      <text
        className="fill-ivory"
        fontSize="8.2"
        fontWeight="600"
        letterSpacing="1.15"
      >
        <textPath href={`#${arcId}`} textLength="276" lengthAdjust="spacing">
          MONEY-BACK GUARANTEE · SEVEN OAK PRESTIGE ·
        </textPath>
      </text>
      <text
        x="60"
        y="61"
        textAnchor="middle"
        fontSize="20"
        fontWeight="600"
        className="font-mono fill-white"
      >
        100%
      </text>
      <text
        x="60"
        y="75"
        textAnchor="middle"
        className="fill-champagne-gold"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="1.4"
      >
        REFUND
      </text>
    </svg>
  );
}
