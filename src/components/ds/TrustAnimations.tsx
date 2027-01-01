"use client";

import * as React from "react";
import {
  ArrowRight,
  Check,
  FileCheck2,
  Globe2,
  Landmark,
  Mail,
  ScanLine,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 1. MailScanAnimation — minimal 3-step official mail handling flow.
 * Primary-first palette (Forest Green focus, minimal/zero gold).
 */
export function MailScanAnimation({
  locale = "en",
  mode = "official",
  className,
}: {
  locale?: "en" | "fr";
  mode?: "official" | "business";
  className?: string;
}) {
  const isFr = locale === "fr";
  const steps =
    mode === "business"
      ? isFr
        ? [
            { icon: Mail, label: "Courrier commercial reçu", meta: "EC1V 2NX" },
            { icon: ScanLine, label: "Numérisé et trié", meta: "Illimité" },
            { icon: Send, label: "Transmis numériquement", meta: "Mondial" },
          ]
        : [
            { icon: Mail, label: "Business mail received", meta: "EC1V 2NX" },
            { icon: ScanLine, label: "Scanned & sorted", meta: "Unlimited" },
            { icon: Send, label: "Forwarded digitally", meta: "Worldwide" },
          ]
      : isFr
        ? [
            { icon: Mail, label: "Courrier reçu à Londres", meta: "EC1V 2NX" },
            { icon: ScanLine, label: "Numérisé en HD", meta: "1 jour ouvré" },
            { icon: Send, label: "Envoyé par e-mail", meta: "Accès mondial" },
          ]
        : [
            { icon: Mail, label: "Letter received in London", meta: "EC1V 2NX" },
            { icon: ScanLine, label: "Scanned in HD", meta: "1 working day" },
            { icon: Send, label: "Emailed securely", meta: "Worldwide" },
          ];

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-5 rounded-xl border border-border bg-secondary/50 p-6",
        className
      )}
      role="img"
      aria-label={
        isFr
          ? "Animation montrant la réception du courrier à Londres, sa numérisation et son envoi par e-mail."
          : "Animation showing mail received in London, scanned, and emailed securely."
      }
    >
      <div className="relative flex items-center justify-center overflow-hidden rounded-lg border border-border bg-card px-6 py-7">
        <svg
          viewBox="0 0 240 124"
          className="h-auto w-full max-w-[240px]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="66"
            y="12"
            width="108"
            height="100"
            rx="8"
            className="fill-secondary stroke-border"
            strokeWidth="1.5"
          />
          <rect x="84" y="30" width="42" height="6" rx="3" className="fill-primary/20" />
          <rect x="84" y="46" width="72" height="4" rx="2" className="fill-border" />
          <rect x="84" y="58" width="64" height="4" rx="2" className="fill-border" />
          <rect x="84" y="70" width="50" height="4" rx="2" className="fill-border" />
          <circle cx="154" cy="92" r="10" className="fill-primary stroke-card" strokeWidth="2" />
          <path
            d="M149.5 92.2L152.6 95.3L158.7 89.2"
            className="stroke-white"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="16"
            style={{ animation: "roCheckDraw 3.6s ease-in-out infinite" }}
          />
          <g style={{ animation: "roScanSweep 3.6s ease-in-out infinite" }}>
            <line
              x1="56"
              y1="20"
              x2="184"
              y2="20"
              className="stroke-primary"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect x="66" y="12" width="108" height="8" className="fill-primary/10" />
          </g>
        </svg>
      </div>

      <ol className="flex flex-col gap-3">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <li
              key={step.label}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5"
              style={{
                animation: "roStepHighlight 3.6s ease-in-out infinite",
                animationDelay: `${i * 1.1}s`,
              }}
            >
              <span className="flex items-center gap-2.5 font-body text-body-sm font-medium text-foreground">
                <Icon strokeWidth={1.75} className="size-4 shrink-0 text-primary" />
                <span>{step.label}</span>
              </span>
              <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-muted-foreground">
                {step.meta}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * 2. IdentityVerifyAnimation — calm minimal ID verification frame -> personal code check.
 */
export function IdentityVerifyAnimation({
  locale = "en",
  className,
}: {
  locale?: "en" | "fr";
  className?: string;
}) {
  const isFr = locale === "fr";
  const steps = isFr
    ? [
        { icon: UserCheck, label: "Contrôle d’identité sécurisé", meta: "Sans app" },
        { icon: ShieldCheck, label: "Validation partenaire agréé", meta: "ACSP" },
        { icon: Check, label: "Code personnel délivré", meta: "À vie" },
      ]
    : [
        { icon: UserCheck, label: "Guided identity check", meta: "No app" },
        { icon: ShieldCheck, label: "Authorised partner review", meta: "ACSP" },
        { icon: Check, label: "Personal code issued", meta: "For life" },
      ];

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 rounded-xl border border-border bg-secondary/50 p-6 sm:flex-row sm:items-center",
        className
      )}
      role="img"
      aria-label={
        isFr
          ? "Animation illustrant la vérification d'identité guidée jusqu'à l'obtention du code personnel Companies House."
          : "Animation showing guided identity verification through to issuing your Companies House personal code."
      }
    >
      <div className="flex items-center justify-center rounded-lg border border-border bg-card px-8 py-6 sm:w-[220px] sm:shrink-0">
        <svg viewBox="0 0 120 120" className="size-24" fill="none" aria-hidden="true">
          <rect
            x="16"
            y="16"
            width="88"
            height="88"
            rx="16"
            className="fill-secondary stroke-primary/30"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="48" r="14" className="stroke-primary" strokeWidth="2" />
          <path
            d="M36 86C36 74.9543 46.7452 66 60 66C73.2548 66 84 74.9543 84 86"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="90" cy="30" r="13" className="fill-primary stroke-card" strokeWidth="2.5" />
          <path
            d="M84.5 30.2L88.3 34L95.5 26.8"
            className="stroke-white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="16"
            style={{ animation: "roCheckDraw 3.6s ease-in-out infinite" }}
          />
        </svg>
      </div>
      <ol className="flex flex-1 flex-col gap-2.5">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <li
              key={step.label}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3"
              style={{
                animation: "roStepHighlight 3.6s ease-in-out infinite",
                animationDelay: `${i * 1.1}s`,
              }}
            >
              <span className="flex items-center gap-2.5 font-body text-body-sm font-medium text-foreground">
                <Icon strokeWidth={1.75} className="size-4 shrink-0 text-primary" />
                <span>{step.label}</span>
              </span>
              <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-muted-foreground">
                {step.meta}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * 3. FilingStampAnimation — minimal document prepared -> filed -> confirmed on register.
 */
export function FilingStampAnimation({
  locale = "en",
  variant = "cs",
  className,
}: {
  locale?: "en" | "fr";
  variant?: "cs" | "vat" | "name" | "dissolution" | "ico";
  className?: string;
}) {
  const isFr = locale === "fr";
  const copy = {
    cs: isFr
      ? { title: "Dépôt annuel vérifié", meta: "CS01", badge: "À jour" }
      : { title: "Annual filing verified", meta: "CS01", badge: "Up to date" },
    vat: isFr
      ? { title: "Dossier TVA soumis à HMRC", meta: "VAT1", badge: "Déposé" }
      : { title: "VAT application submitted", meta: "VAT1", badge: "Filed" },
    name: isFr
      ? { title: "Nouveau nom enregistré", meta: "NM01", badge: "Certifié" }
      : { title: "New name registered", meta: "NM01", badge: "Certified" },
    dissolution: isFr
      ? { title: "Radiation volontaire déposée", meta: "DS01", badge: "En cours" }
      : { title: "Voluntary strike-off filed", meta: "DS01", badge: "Filed" },
    ico: isFr
      ? { title: "Inscription au registre ICO", meta: "UK GDPR", badge: "Actif" }
      : { title: "ICO register entry live", meta: "UK GDPR", badge: "Active" },
  }[variant];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-secondary/50 p-5 sm:flex-row",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="relative flex size-14 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
          <FileCheck2 strokeWidth={1.75} className="size-6 text-primary" />
          <span
            className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-white"
            style={{ animation: "roStepHighlight 3.6s ease-in-out infinite" }}
          >
            <Check strokeWidth={1.75} className="size-3" />
          </span>
        </div>
        <div>
          <p className="font-title text-label-lg text-foreground">{copy.title}</p>
          <p className="font-mono text-mono-sm text-muted-foreground">
            {copy.meta}
          </p>
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-3 py-1 font-label text-label-sm text-primary">
        <span className="size-1.5 rounded-full bg-primary" />
        <span>{copy.badge}</span>
      </span>
    </div>
  );
}

/**
 * 4. CrossBorderFlowAnimation — minimal International -> UK / HMRC / Companies House flow.
 */
export function CrossBorderFlowAnimation({
  locale = "en",
  variant = "eori",
  className,
}: {
  locale?: "en" | "fr";
  variant?: "eori" | "subsidiary" | "overseas";
  className?: string;
}) {
  const isFr = locale === "fr";
  const labels = {
    eori: isFr
      ? { from: "International", mid: "Numéro GB EORI", to: "Douanes UK" }
      : { from: "Global trade", mid: "GB EORI number", to: "UK customs" },
    subsidiary: isFr
      ? { from: "Société mère", mid: "Filiale UK Ltd", to: "Companies House" }
      : { from: "Parent company", mid: "UK Ltd subsidiary", to: "Companies House" },
    overseas: isFr
      ? { from: "Société étrangère", mid: "TVA & EORI UK", to: "HMRC" }
      : { from: "Overseas entity", mid: "UK VAT & EORI", to: "HMRC" },
  }[variant];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-secondary/50 p-5 sm:flex-row",
        className
      )}
    >
      <div className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-4 py-2.5">
        <Globe2 strokeWidth={1.75} className="size-4 text-primary" />
        <span className="font-body text-body-sm font-medium text-foreground">
          {labels.from}
        </span>
      </div>

      <div className="flex items-center gap-2 text-primary">
        <span className="hidden h-px w-8 bg-primary/30 sm:block" />
        <ArrowRight strokeWidth={1.75} className="size-4 rotate-90 sm:rotate-0" />
        <span className="rounded-full border border-primary/25 bg-card px-3 py-1 font-mono text-[11px] font-medium text-primary">
          {labels.mid}
        </span>
        <ArrowRight strokeWidth={1.75} className="size-4 rotate-90 sm:rotate-0" />
        <span className="hidden h-px w-8 bg-primary/30 sm:block" />
      </div>

      <div className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-4 py-2.5">
        <Landmark strokeWidth={1.75} className="size-4 text-primary" />
        <span className="font-body text-body-sm font-medium text-foreground">
          {labels.to}
        </span>
      </div>
    </div>
  );
}

/**
 * 5. VerifiedShieldDraw — tiny calm stroke-draw shield checkmark in primary Forest Green.
 */
export function VerifiedShieldDraw({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M12 2.5L4.5 5.8V11.4C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.4V5.8L12 2.5Z"
        className="stroke-primary"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.6 12.1L10.9 14.4L15.6 9.7"
        className="stroke-primary"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="14"
        style={{ animation: "roCheckDraw 3.2s ease-in-out infinite" }}
      />
    </svg>
  );
}
