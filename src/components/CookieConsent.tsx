"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookieConsent");
    if (!cookieConsent) {
      const mountTimer = window.setTimeout(() => {
        setShowBanner(true);
        window.setTimeout(() => setIsVisible(true), 60);
      }, 900);
      return () => window.clearTimeout(mountTimer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    window.setTimeout(() => setShowBanner(false), 260);
  };

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    window.dispatchEvent(new Event("cookie-consent"));
    handleClose();
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    window.dispatchEvent(new Event("cookie-consent"));
    handleClose();
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      data-surface="white"
      className={`fixed bottom-4 left-4 right-4 z-50 transition-all duration-300 ease-out sm:bottom-6 sm:left-6 sm:right-6 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <Card className="relative border border-border bg-card p-5 shadow-[0_20px_50px_-16px_rgba(18,61,53,0.22)] sm:p-6">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleClose}
            aria-label="Close cookie notice"
            className="absolute right-3 top-3 size-8 text-muted-foreground hover:text-foreground"
          >
            <X strokeWidth={1.75} className="size-4" />
          </Button>

          <div className="flex flex-col gap-5 pr-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"
              >
                <Cookie strokeWidth={1.75} className="size-5" />
              </span>

              <div className="min-w-0 space-y-1">
                <h3 className="font-body text-[15px] font-semibold leading-tight text-foreground">
                  Cookie notice
                </h3>
                <p className="max-w-2xl font-body text-body-sm leading-relaxed text-muted-foreground">
                  We use cookies to improve your browsing experience, measure
                  site traffic, and enable live chat support.{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
                  >
                    Read our Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:shrink-0 sm:flex-row sm:items-center sm:gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReject}
                className="w-full sm:w-auto"
              >
                Reject
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleAccept}
                className="w-full sm:w-auto"
              >
                Accept cookies
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
