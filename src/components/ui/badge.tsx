import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change ease-state-change focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Chip Type 1: Forest (matching "Due soon or overdue") — primary focus, zero gold
        forest:
          "border border-primary/15 bg-primary-container text-primary-container-foreground",
        // Chip Type 2: Transparent outline pill (no background, border only, zero gold)
        ghost: "border border-border bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      variant: "forest",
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
