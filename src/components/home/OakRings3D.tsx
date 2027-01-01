"use client";

import * as React from "react";
import { Check, Lock, Sprout, TreeDeciduous, Trees } from "lucide-react";
import {
  OAK_RING_SERVICES,
  type EntitySuffix,
  type PlanId,
} from "./home-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/i18n/TranslationContext";

const STAGES_FR: Record<number, { label: string; benefit: string; summary: string }> = {
  0: { label: "Immatriculée", benefit: "Dépôt légal", summary: "Légalement constituée au Royaume-Uni." },
  1: { label: "Établie", benefit: "Adresse à Londres", summary: "Adresse londonienne et confidentialité incluses." },
  2: { label: "Prête à croître", benefit: "Prête banque", summary: "Lancement complet et dossier bancaire prêt." },
};

interface OakRings3DProps {
  companyName: string;
  entitySuffix: EntitySuffix;
  selectedTier: number;
  includedCount: number;
  onSelectPlan?: (plan: PlanId) => void;
}

const STAGES: Array<{
  tier: number;
  planId: PlanId;
  label: string;
  benefit: string;
  pct: number;
  summary: string;
  icon: typeof Sprout;
}> = [
  {
    tier: 0,
    planId: "Starter",
    label: "Registered",
    benefit: "Legal filing",
    pct: 44,
    summary: "Legally incorporated in the UK.",
    icon: Sprout,
  },
  {
    tier: 1,
    planId: "Prestige",
    label: "Established",
    benefit: "London address",
    pct: 67,
    summary: "London address & director privacy included.",
    icon: TreeDeciduous,
  },
  {
    tier: 2,
    planId: "Elite",
    label: "Built to Scale",
    benefit: "Banking ready",
    pct: 100,
    summary: "Complete launch & banking-ready setup.",
    icon: Trees,
  },
];

const CONFETTI_PARTICLES = [
  { tx: "-38px", ty: "-34px", rot: "-45deg", w: 6, h: 3, delay: 0 },
  { tx: "-22px", ty: "-48px", rot: "30deg", w: 4, h: 4, delay: 20 },
  { tx: "-6px", ty: "-54px", rot: "65deg", w: 7, h: 3, delay: 10 },
  { tx: "12px", ty: "-50px", rot: "-20deg", w: 4, h: 4, delay: 30 },
  { tx: "28px", ty: "-42px", rot: "50deg", w: 6, h: 3, delay: 15 },
  { tx: "42px", ty: "-28px", rot: "-60deg", w: 5, h: 3, delay: 25 },
  { tx: "48px", ty: "-8px", rot: "25deg", w: 4, h: 4, delay: 0 },
  { tx: "38px", ty: "16px", rot: "-35deg", w: 6, h: 3, delay: 35 },
  { tx: "20px", ty: "26px", rot: "70deg", w: 4, h: 4, delay: 20 },
  { tx: "-18px", ty: "24px", rot: "-50deg", w: 6, h: 3, delay: 15 },
  { tx: "-36px", ty: "14px", rot: "40deg", w: 4, h: 4, delay: 25 },
  { tx: "-46px", ty: "-10px", rot: "-25deg", w: 7, h: 3, delay: 5 },
] as const;

export function OakRings3D({
  companyName,
  entitySuffix,
  selectedTier,
  includedCount,
  onSelectPlan,
}: OakRings3DProps) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const activeStage = STAGES[selectedTier] ?? STAGES[1];
  const activeFr = STAGES_FR[selectedTier] ?? STAGES_FR[1];
  const readinessPct = Math.round(
    (includedCount / OAK_RING_SERVICES.length) * 100
  );

  // Smoothly animate the headline percentage when switching tiers (SSR-safe)
  const [displayPct, setDisplayPct] = React.useState(readinessPct);
  const [unlockPulseKey, setUnlockPulseKey] = React.useState(0);
  const prevTierRef = React.useRef(selectedTier);

  React.useEffect(() => {
    const isUpgrade = selectedTier > prevTierRef.current;
    prevTierRef.current = selectedTier;
    if (isUpgrade) {
      setUnlockPulseKey((k) => k + 1);
    }

    const startVal = displayPct;
    const delta = readinessPct - startVal;
    if (delta === 0) return;

    const duration = 620;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic matching the curve & progress bar deceleration
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayPct(Math.round(startVal + delta * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readinessPct, selectedTier]);

  // Smooth ascending growth curve (viewBox 0 0 360 120)
  // Milestone positions align exactly to the 3 column centers: 60 (16.7%), 180 (50%), 300 (83.3%)
  const fullCurvePath =
    "M 18 106 C 36 104, 44 88, 60 86 C 102 80, 134 62, 180 54 C 226 46, 258 26, 300 20 C 322 17, 336 16, 348 15";
  const fullAreaPath = `${fullCurvePath} L 348 120 L 18 120 Z`;
  // Smooth reveal width synchronized with the progress bar beneath
  const revealWidth = selectedTier === 0 ? 60 : selectedTier === 1 ? 180 : 360;

  const nodes = [
    { xPct: "16.667%", yPct: "71.667%", ySvg: 86, xSvg: 60, tier: 0 },
    { xPct: "50%", yPct: "45%", ySvg: 54, xSvg: 180, tier: 1 },
    { xPct: "83.333%", yPct: "16.667%", ySvg: 20, xSvg: 300, tier: 2 },
  ];

  return (
    <div className="flex w-full flex-col gap-gutter-md">
      {/* Live Name & Readiness Score */}
      <div className="flex items-end justify-between gap-gutter-sm border-b border-white/15 pb-gutter-sm">
        <p className="min-w-0 truncate font-headline text-title-lg font-semibold leading-tight text-white">
          {companyName}{" "}
          <span className="font-mono text-label-sm font-normal tracking-[0.14em] text-white/70">
            {entitySuffix}
          </span>
        </p>

        <div className="shrink-0 text-right">
          <span className="font-mono text-[40px] font-semibold leading-none tabular-nums text-white sm:text-[44px]">
            {displayPct}%
          </span>
          <p className="mt-1 font-body text-label-sm text-white/70">
            {isFr ? activeFr.label : activeStage.label}
          </p>
        </div>
      </div>

      {/* Ascending Growth Curve */}
      <div
        role="img"
        aria-label={`${activeStage.label}: ${readinessPct}%`}
        className="flex flex-col"
      >
        <div className="relative h-[120px] w-full">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 120"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="oakGrowthFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <clipPath id="oakGrowthReveal">
                <rect
                  x="0"
                  y="0"
                  height="120"
                  width={revealWidth}
                  className="transition-[width] duration-700 ease-out"
                />
              </clipPath>
            </defs>

            {/* Vertical drop-guides linking each milestone to its card */}
            {nodes.map((node) => {
              const reached = node.tier <= selectedTier;
              return (
                <line
                  key={`guide-${node.tier}`}
                  x1={node.xSvg}
                  y1={node.ySvg}
                  x2={node.xSvg}
                  y2={120}
                  strokeWidth={reached ? 1 : 0.75}
                  strokeDasharray="2 4"
                  className={cn(
                    "transition-colors duration-500 ease-out",
                    reached ? "stroke-white/35" : "stroke-white/15"
                  )}
                />
              );
            })}

            {/* Quiet dashed future trajectory */}
            <path
              d={fullCurvePath}
              fill="none"
              strokeWidth="1.25"
              strokeDasharray="4 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="stroke-white/25"
            />

            {/* Smoothly clipped active curve & gradient fill */}
            <g clipPath="url(#oakGrowthReveal)">
              <path d={fullAreaPath} fill="url(#oakGrowthFill)" />
              <path
                d={fullCurvePath}
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="stroke-white"
              />
            </g>
          </svg>

          {/* HTML Milestone Dots (always perfect 1:1 circles at every width) */}
          {nodes.map((node) => {
            const reached = node.tier <= selectedTier;
            const current = node.tier === selectedTier;
            return (
              <React.Fragment key={`node-${node.tier}`}>
                {/* One-shot subtle unlock ripple + sharp confetti burst */}
                {current && unlockPulseKey > 0 && (
                  <React.Fragment key={`fx-${unlockPulseKey}`}>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: node.xPct, top: node.yPct }}
                    >
                      <span className="block size-4 animate-[ping_850ms_cubic-bezier(0,0,0.2,1)_1] rounded-full border border-white/75" />
                    </span>
                    {CONFETTI_PARTICLES.map((p, idx) => (
                      <span
                        key={idx}
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute rounded-none",
                          idx % 3 === 0
                            ? "bg-white"
                            : idx % 3 === 1
                              ? "bg-white/75"
                              : "bg-emerald-200"
                        )}
                        style={
                          {
                            left: node.xPct,
                            top: node.yPct,
                            width: `${p.w}px`,
                            height: `${p.h}px`,
                            "--tx": p.tx,
                            "--ty": p.ty,
                            "--rot": p.rot,
                            animation: `oakConfettiBurst 780ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}ms forwards`,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                  </React.Fragment>
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ease-out",
                    current
                      ? "size-4 bg-white ring-4 ring-white/25"
                      : reached
                        ? "size-2.5 bg-white"
                        : "size-2.5 border border-white/50 bg-background"
                  )}
                  style={{ left: node.xPct, top: node.yPct }}
                />
              </React.Fragment>
            );
          })}
        </div>

        {/* Minimal Clickable Stage Columns */}
        <div className="grid grid-cols-3 items-end gap-3 pt-2 sm:gap-3.5">
          {STAGES.map((stage) => {
            const reached = stage.tier <= selectedTier;
            const current = stage.tier === selectedTier;

            return (
              <button
                key={stage.planId}
                type="button"
                data-surface={current ? "white" : undefined}
                onClick={() => onSelectPlan?.(stage.planId)}
                className={cn(
                  "flex flex-col rounded-xl p-4 text-left transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:p-[18px]",
                  current
                    ? "-translate-y-1 bg-card text-primary shadow-[0_14px_32px_rgba(0,0,0,0.28)]"
                    : reached
                      ? "border border-white/30 bg-white/[0.14] text-white hover:-translate-y-0.5 hover:bg-white/[0.18]"
                      : "border border-dashed border-white/25 bg-white/[0.03] text-white/65 hover:-translate-y-0.5 hover:border-white/50 hover:text-white"
                )}
                style={{ minHeight: `${142 + stage.tier * 24}px` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex size-12 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                      current
                        ? "bg-primary/[0.08] text-primary"
                        : reached
                          ? "bg-white/15 text-white"
                          : "bg-white/[0.07] text-white/60"
                    )}
                  >
                    <stage.icon strokeWidth={1.75} className="size-7" />
                  </span>
                  {reached ? (
                    <Check
                      strokeWidth={1.75}
                      className={cn(
                        "size-[18px] shrink-0",
                        current ? "text-primary" : "text-white/90"
                      )}
                    />
                  ) : (
                    <Lock
                      strokeWidth={1.75}
                      className="size-4 shrink-0 text-white/45"
                    />
                  )}
                </div>

                <div className="mt-auto flex flex-col gap-3 pt-5">
                  <div className="flex flex-col gap-1">
                    <span
                      className={cn(
                        "font-body text-[17px] font-semibold leading-tight tracking-[-0.01em]",
                        current ? "text-primary" : "text-white"
                      )}
                    >
                      {stage.planId}
                    </span>
                    <span
                      className={cn(
                        "font-body text-[13px] leading-snug",
                        current
                          ? "text-primary/70"
                          : reached
                            ? "text-white/75"
                            : "text-white/55"
                      )}
                    >
                      {isFr ? STAGES_FR[stage.tier]?.benefit ?? stage.benefit : stage.benefit}
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-full overflow-hidden rounded-full",
                      current ? "bg-primary/[0.12]" : "bg-white/15"
                    )}
                  >
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-700 ease-out",
                        current
                          ? "bg-primary"
                          : reached
                            ? "bg-white"
                            : "bg-white/35"
                      )}
                      style={{ width: `${stage.pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Progress Bar + One-Line Summary */}
      <div className="flex flex-col gap-2">
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
        >
          <div
            className="h-full rounded-full bg-white transition-all duration-700 ease-out"
            style={{ width: `${readinessPct}%` }}
          />
        </div>
        <p className="font-body text-body-sm text-white/80">
          {isFr ? activeFr.summary : activeStage.summary}
        </p>
      </div>
    </div>
  );
}
