import * as React from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   1. Layout & Surface Primitives (Stitch 1200px Grid + 40/20/25 Surface Bands)
   ========================================================================== */

export type SurfaceTone = "white" | "ivory" | "forest";

export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-container px-5 md:px-page-margin",
        className
      )}
      {...props}
    />
  );
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: SurfaceTone;
  divider?: boolean;
  contained?: boolean;
  containerClassName?: string;
}

export function Section({
  surface = "white",
  divider = false,
  contained = true,
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-surface={surface}
      className={cn(
        "bg-background py-12 text-foreground md:py-section",
        divider && "border-t border-border",
        surface === "forest" && divider && "border-gold/30",
        className
      )}
      {...props}
    >
      {contained ? (
        <Container className={containerClassName}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}

/* ==========================================================================
   2. Typography Primitives (Playfair Display/Headline, Poppins Body, Red Hat Mono)
   ========================================================================== */

const headingStyles = {
  "display-lg":
    "font-display text-display-lg-mobile md:text-display-lg text-balance",
  "display-md":
    "font-display text-display-md-mobile md:text-display-md text-balance",
  "headline-lg":
    "font-headline text-headline-lg-mobile md:text-headline-lg text-balance",
  "headline-md": "font-headline text-headline-sm md:text-headline-md text-balance",
  "headline-sm": "font-headline text-headline-sm text-balance",
  "title-lg": "font-title text-title-lg",
  "title-md": "font-title text-title-md",
} as const;

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4";
  variant?: keyof typeof headingStyles;
}

export function Heading({
  as: Tag = "h2",
  variant = "headline-lg",
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-primary [[data-surface='forest']_&]:text-foreground",
        headingStyles[variant],
        className
      )}
      {...props}
    />
  );
}

const textStyles = {
  "body-lg": "font-body text-body-lg text-pretty",
  "body-md": "font-body text-body-md text-pretty",
  "body-sm": "font-body text-body-sm",
  "label-lg": "font-label text-label-lg",
  "label-md": "font-label text-label-md",
  "label-sm": "font-label text-label-sm",
  "mono-md": "font-mono text-mono-md tabular-nums",
  "mono-sm": "font-mono text-mono-sm tabular-nums",
} as const;

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: "p" | "span" | "div";
  variant?: keyof typeof textStyles;
  muted?: boolean;
  prose?: boolean;
}

export function Text({
  as: Tag = "p",
  variant = "body-md",
  muted = false,
  prose = false,
  className,
  ...props
}: TextProps) {
  return (
    <Tag
      className={cn(
        textStyles[variant],
        muted ? "text-muted-foreground" : "text-foreground",
        prose && "max-w-prose",
        className
      )}
      {...props}
    />
  );
}

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-gutter-md md:flex-row md:items-end",
        className
      )}
      {...props}
    >
      <div className="flex max-w-prose flex-col gap-gutter-sm">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <Heading as="h2" variant="headline-lg">
          {title}
        </Heading>
        {description && (
          <Text variant="body-md" muted prose>
            {description}
          </Text>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}

/* ==========================================================================
   3. Brand Logo, Lucide Icon System & Tabular Metric Primitives
   ========================================================================== */

const LOGO_MAP = {
  square: "/assets/logo/seven-oak-emblem-square.png",
  circle: "/assets/logo/seven-oak-emblem-circle.png",
  "gold-mark": "/assets/logo/seven-oak-mark-gold.png",
} as const;

export interface BrandLogoProps {
  variant?: keyof typeof LOGO_MAP;
  size?: number;
  wordmark?: string;
  tagline?: string;
  className?: string;
}

export function BrandLogo({
  variant = "square",
  size = 36,
  wordmark = "Seven Oak Prestige",
  tagline,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-gutter-sm", className)}>
      <Image
        src={LOGO_MAP[variant]}
        alt="Seven Oak emblem"
        width={size}
        height={size}
        className={cn(
          "shrink-0 object-contain",
          variant === "square" && "rounded-sm",
          variant === "circle" && "rounded-full"
        )}
      />
      {wordmark && (
        <span className="flex flex-col">
          <span className="font-headline text-title-lg leading-tight text-primary [[data-surface='forest']_&]:text-foreground">
            {wordmark}
          </span>
          {tagline && (
            <span className="font-body text-label-sm text-muted-foreground">
              {tagline}
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export interface BrandIconProps {
  icon: LucideIcon;
  framed?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandIcon({
  icon: Icon,
  framed = false,
  size = "md",
  className,
}: BrandIconProps) {
  const iconDims =
    size === "sm" ? "size-4" : size === "lg" ? "size-6" : "size-5";

  if (!framed) {
    return (
      <Icon
        strokeWidth={1.75}
        aria-hidden="true"
        className={cn(iconDims, "shrink-0 text-gold", className)}
      />
    );
  }

  const boxDims =
    size === "sm" ? "size-8" : size === "lg" ? "size-12" : "size-10";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md border border-border bg-secondary text-gold",
        boxDims,
        className
      )}
    >
      <Icon strokeWidth={1.75} className={iconDims} />
    </span>
  );
}

export interface MetricProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
  sublabel?: string;
}

export function Metric({
  value,
  label,
  sublabel,
  className,
  ...props
}: MetricProps) {
  return (
    <div className={cn("flex flex-col gap-gutter-xs", className)} {...props}>
      <span className="font-mono text-headline-md font-semibold tabular-nums text-primary [[data-surface='forest']_&]:text-gold">
        {value}
      </span>
      <span className="font-label text-label-md text-foreground">{label}</span>
      {sublabel && (
        <span className="font-body text-body-sm text-muted-foreground">
          {sublabel}
        </span>
      )}
    </div>
  );
}
