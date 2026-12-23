import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Register all Seven Oak Stitch design-system custom tokens with tailwind-merge
 * so font sizes (`text-label-lg`), font families (`font-headline`), custom
 * spacing (`p-gutter-lg`, `py-section`), and durations never collide with
 * semantic color or utility classes (e.g. `text-primary-foreground`).
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [
        "gutter-xs",
        "gutter-sm",
        "gutter-md",
        "gutter-lg",
        "gutter-xl",
        "section",
        "page-margin",
      ],
    },
    classGroups: {
      "font-size": [
        {
          text: [
            "display-lg",
            "display-lg-mobile",
            "display-md",
            "display-md-mobile",
            "headline-lg",
            "headline-lg-mobile",
            "headline-md",
            "headline-sm",
            "title-lg",
            "title-md",
            "body-lg",
            "body-md",
            "body-sm",
            "label-lg",
            "label-md",
            "label-sm",
            "mono-md",
            "mono-sm",
          ],
        },
      ],
      "font-family": [
        {
          font: ["body", "title", "label", "display", "headline", "mono"],
        },
      ],
      duration: [
        {
          duration: ["state-change", "surface-enter", "surface-exit"],
        },
      ],
      ease: [
        {
          ease: ["state-change", "surface-enter", "surface-exit"],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
