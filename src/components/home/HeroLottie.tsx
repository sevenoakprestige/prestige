"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function HeroLottie({
  src = "/assets/lottie/global.json",
  loop = false,
  autoplay = false,
  playCount = 1,
  className,
}: {
  src?: string;
  loop?: boolean;
  autoplay?: boolean;
  playCount?: number;
  className?: string;
}) {
  const containerRef = React.useRef<HTMLSpanElement | null>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    let instance: {
      destroy: () => void;
      goToAndStop: (value: number, isFrame?: boolean) => void;
      goToAndPlay: (value: number, isFrame?: boolean) => void;
      totalFrames: number;
    } | null = null;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("lottie-web").then((lottieModule) => {
      if (cancelled || !containerRef.current) return;
      const lottie = lottieModule.default;
      const anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop,
        autoplay: autoplay && !prefersReducedMotion,
        path: src,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid meet",
        },
      });
      instance = anim;

      if (!autoplay || prefersReducedMotion) {
        anim.addEventListener("DOMLoaded", () => {
          anim.goToAndStop(0, true);
        });
      } else if (!loop && playCount > 1) {
        let played = 1;
        anim.addEventListener("complete", () => {
          if (played < playCount) {
            played += 1;
            anim.goToAndPlay(0, true);
          }
        });
      }
    });

    return () => {
      cancelled = true;
      instance?.destroy();
    };
  }, [src, loop, autoplay, playCount]);

  return (
    <span
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-block h-[0.78em] w-[1.79em] shrink-0",
        className
      )}
    />
  );
}
