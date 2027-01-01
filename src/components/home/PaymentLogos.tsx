import * as React from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export function PaymentLogos({
  variant = "forest",
  locale = "en",
  className,
}: {
  variant?: "forest" | "light";
  locale?: "en" | "fr";
  className?: string;
} = {}) {
  const isLight = variant === "light";
  const isFr = locale === "fr";

  return (
    <div
      aria-label={
        isFr
          ? "Moyens de paiement acceptés : Visa, Mastercard, American Express, Apple Pay, Google Pay. Paiement sécurisé par Stripe."
          : "Accepted payment methods: Visa, Mastercard, American Express, Apple Pay, Google Pay. Secure checkout by Stripe."
      }
      className={cn("flex flex-col items-center gap-2.5 pt-2", className)}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5",
          isLight ? "text-foreground/85" : "text-white/90"
        )}
      >
        {/* Visa */}
        <svg
          viewBox="0 0 48 16"
          className="h-4 w-auto"
          role="img"
          aria-label="Visa"
        >
          <text
            x="24"
            y="13"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="14"
            fontStyle="italic"
            letterSpacing="-0.5"
          >
            VISA
          </text>
        </svg>

        {/* Mastercard */}
        <svg
          viewBox="0 0 36 22"
          className="h-5 w-auto"
          role="img"
          aria-label="Mastercard"
        >
          <circle cx="13" cy="11" r="8" fill="#EB001B" />
          <circle cx="23" cy="11" r="8" fill="#F79E1B" />
          <path
            d="M18 4.7a8 8 0 0 1 0 12.6 8 8 0 0 1 0-12.6Z"
            fill="#FF5F00"
          />
        </svg>

        {/* American Express */}
        <svg
          viewBox="0 0 44 16"
          className="h-4 w-auto"
          role="img"
          aria-label="American Express"
        >
          <text
            x="22"
            y="12"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="0.8"
          >
            AMEX
          </text>
        </svg>

        {/* Apple Pay */}
        <svg
          viewBox="0 0 54 20"
          className="h-4 w-auto"
          role="img"
          aria-label="Apple Pay"
        >
          <path
            d="M10.9 5.5c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2Zm.9 1.5c-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.9-.7-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.5 0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3-1.7Z"
            fill="currentColor"
            transform="translate(1,-1) scale(0.85)"
          />
          <text
            x="34"
            y="14"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="600"
            fontSize="12"
          >
            Pay
          </text>
        </svg>

        {/* Google Pay */}
        <span className="inline-flex items-center gap-1 font-sans text-[14px] font-semibold leading-none">
          <span>G</span>
          <span>Pay</span>
        </span>
      </div>

      {/* Secure checkout by Stripe */}
      <div
        className={cn(
          "inline-flex items-center gap-1.5 font-body text-label-sm",
          isLight ? "text-muted-foreground" : "text-ivory/80"
        )}
      >
        <Lock
          strokeWidth={1.75}
          className={cn("size-3.5", isLight ? "text-primary" : "text-white")}
          aria-hidden="true"
        />
        <span>{isFr ? "Paiement sécurisé par" : "Secure checkout by"}</span>
        <img
          src="/assets/stripe.svg"
          alt="Stripe"
          width={44}
          height={18}
          className={cn(
            "h-4 w-auto object-contain",
            isLight ? "opacity-85" : "brightness-0 invert"
          )}
        />
      </div>
    </div>
  );
}
