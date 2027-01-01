import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-gutter-sm rounded font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-state-change [&_svg]:ease-state-change hover:[&_svg.lucide-arrow-right]:translate-x-0.5 hover:[&_svg.lucide-arrow-up-right]:-translate-y-0.5 hover:[&_svg.lucide-arrow-up-right]:translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:opacity-90",
        outline: "btn-outline-surface",
        ghost:
          "text-primary hover:bg-muted",
        link: "text-primary underline-offset-4 hover:underline !px-0 !py-0 min-h-0",
      },
      size: {
        default: "min-h-[42px] px-gutter-lg py-gutter-sm text-label-lg",
        sm: "min-h-[36px] px-gutter-md py-gutter-sm text-label-md",
        lg: "min-h-[48px] px-gutter-xl py-3 text-label-lg",
        icon: "h-10 w-10 rounded-full border border-border bg-background p-0 text-foreground hover:border-primary hover:bg-secondary",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
