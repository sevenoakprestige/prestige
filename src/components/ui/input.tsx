import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.ComponentProps<"input"> {
  leadingIcon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, leadingIcon, ...props }, ref) => {
    const inputEl = (
      <input
        type={type}
        className={cn(
          "flex min-h-[42px] w-full rounded border border-input bg-card px-gutter-md py-gutter-sm font-body text-body-md text-foreground transition-colors duration-state-change ease-state-change file:border-0 file:bg-transparent file:font-label file:text-label-md placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/15 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus:border-destructive aria-[invalid=true]:focus:ring-destructive/20 disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground",
          leadingIcon && "pl-10",
          className
        )}
        ref={ref}
        {...props}
      />
    );

    if (!leadingIcon) {
      return inputEl;
    }

    return (
      <div className="relative flex w-full items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 inline-flex items-center text-gold [&_svg]:size-5"
        >
          {leadingIcon}
        </span>
        {inputEl}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
