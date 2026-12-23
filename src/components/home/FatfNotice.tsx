"use client";

import * as React from "react";
import { AlertCircle, ChevronDown } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FATF_LIST } from "./home-data";
import { cn } from "@/lib/utils";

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
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <Alert
      variant={warn ? "destructive" : "gold"}
      className={cn("p-gutter-md", className)}
    >
      <AlertCircle strokeWidth={1.75} />
      <AlertDescription className="flex-1 text-foreground">
        <div className="flex flex-wrap items-center gap-gutter-xs">
          <span>
            LLPs are not available if any member is a national or resident of a
            FATF-listed country.
          </span>
          <Button
            type="button"
            size="sm"
            onClick={onSwitchToLtd}
          >
            Choose LTD instead
          </Button>
          <span className="text-muted-foreground">
            Open to founders from every country, subject to KYC.
          </span>
        </div>

        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="mt-2"
        >
          <span>See the FATF list (updated {FATF_LIST.updated})</span>
          <ChevronDown
            strokeWidth={1.75}
            className={cn(
              "!size-4 text-gold transition-transform duration-state-change",
              open && "rotate-180"
            )}
          />
        </Button>

        {open && (
          <div className="mt-gutter-sm space-y-1.5 border-t border-border/70 pt-gutter-sm font-body text-body-sm text-foreground">
            <p>
              <strong className="font-label text-primary">
                Black list (call for action):
              </strong>{" "}
              {FATF_LIST.blackList}.
            </p>
            <p>
              <strong className="font-label text-primary">
                Grey list (increased monitoring):
              </strong>{" "}
              {FATF_LIST.greyList}.
            </p>
            <p className="text-label-sm text-muted-foreground">
              {FATF_LIST.note}
            </p>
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
