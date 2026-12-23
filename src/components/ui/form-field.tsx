import * as React from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export function FormField({
  id,
  label,
  hint,
  error,
  disabled,
  required,
  className,
  children,
  ...props
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("flex w-full flex-col gap-gutter-xs", className)} {...props}>
      <Label
        htmlFor={id}
        className={cn(disabled && "text-muted-foreground")}
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-destructive">
            *
          </span>
        )}
      </Label>
      {children}
      {error ? (
        <span
          id={errorId}
          role="alert"
          className="font-body text-body-sm text-destructive"
        >
          {error}
        </span>
      ) : hint ? (
        <span
          id={hintId}
          className="font-body text-body-sm text-muted-foreground"
        >
          {hint}
        </span>
      ) : null}
    </div>
  );
}
