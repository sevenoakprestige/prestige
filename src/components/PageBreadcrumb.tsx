import * as React from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

const SITE_URL = "https://www.sevenoakprestige.com";

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  items: BreadcrumbEntry[];
  surface?: "white" | "ivory" | "forest";
  className?: string;
  includeSchema?: boolean;
}

export function PageBreadcrumb({
  items,
  surface = "white",
  className,
  includeSchema = true,
}: PageBreadcrumbProps) {
  const isForest = surface === "forest";

  const schema = includeSchema
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.label,
          ...(item.href
            ? {
                item: item.href.startsWith("http")
                  ? item.href
                  : `${SITE_URL}${item.href}`,
              }
            : {}),
        })),
      }
    : null;

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <Breadcrumb className={cn("w-full", className)}>
        <BreadcrumbList
          className={cn(
            isForest ? "text-ivory/80" : "text-muted-foreground"
          )}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <React.Fragment key={`${item.label}-${idx}`}>
                <BreadcrumbItem>
                  {isLast || !item.href ? (
                    <BreadcrumbPage
                      className={cn(
                        isForest ? "text-white" : "text-foreground"
                      )}
                    >
                      {item.label}
                    </BreadcrumbPage>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "transition-colors duration-state-change hover:underline underline-offset-4",
                        isForest
                          ? "text-ivory/85 hover:text-white"
                          : "text-muted-foreground hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </>
  );
}
