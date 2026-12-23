import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change ease-state-change focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        gold: "border border-gold/45 bg-gold-container text-gold-foreground",
        forest:
          "border border-primary/15 bg-primary-container text-primary-container-foreground",
        secondary: "border border-border bg-secondary text-secondary-foreground",
        outline: "border border-border bg-background text-foreground",
        mono: "rounded-sm border border-border bg-secondary px-gutter-sm py-gutter-xs font-mono text-mono-sm text-primary tabular-nums",
        destructive: "bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
