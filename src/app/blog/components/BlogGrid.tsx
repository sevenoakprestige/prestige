"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, X } from "lucide-react";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Section, Text } from "@/components/ds";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export type Post = {
  _id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  tags?: string[];
  keywords?: string[];
  category?: string;
  imageUrl?: string | null;
};

export const DEFAULT_CATEGORIES = [
  "Company Formation",
  "Banking & Payments",
  "Tax & Accounting",
  "Compliance & Legal",
  "Subsidiaries & Expansion",
  "Guides en Français",
] as const;

export const BLOG_CATEGORIES = ["All", ...DEFAULT_CATEGORIES] as const;

export function getPostCategory(post: Post): string {
  if (post.category && post.category.trim()) {
    return post.category;
  }
  const title = (post.title || "").toLowerCase();
  const slug = (post.slug || "").toLowerCase();

  const frenchTerms = [
    "en france",
    "depuis la france",
    "français",
    "francais",
    "sasu",
    "fiscalité",
    "fiscalite",
    "société",
    "societe",
    "compte bancaire",
    "angleterre",
    "dividendes",
    "tva uk",
    "adresse uk ltd",
    "prix et coûts",
    "créer",
    "creer",
  ];
  if (frenchTerms.some((term) => title.includes(term) || slug.includes(term))) {
    return "Guides en Français";
  }

  const bankingTerms = [
    "bank",
    "banking",
    "wise",
    "stripe",
    "paypal",
    "revolut",
    "payoneer",
    "payment provider",
    "payment gateway",
    "merchant account",
    "airwallex",
    "emi",
    "fintech account",
    "tiktok shop",
  ];
  if (
    bankingTerms.some((term) => title.includes(term) || slug.includes(term))
  ) {
    return "Banking & Payments";
  }

  const taxTerms = [
    "tax",
    "corporation tax",
    "ct600",
    "vat",
    "accounting",
    "accountant",
    "utr",
    "tin & crn",
    "tin, utr",
    "hmrc",
    "dtaa",
    "poem",
    "tax residence",
    "tax residency",
    "double tax",
    "dormant",
  ];
  if (taxTerms.some((term) => title.includes(term) || slug.includes(term))) {
    return "Tax & Accounting";
  }

  const complianceTerms = [
    "identity verification",
    "id verification",
    "companies house id",
    "close a uk company",
    "strike-off",
    "strike off",
    "dissolution",
    "closing a uk company",
    "confirmation statement",
    "psc register",
    "authentication code",
    "apostille",
    "notarisation",
    "director duties",
    "share capital",
    "sic code",
    "compliance",
  ];
  if (
    complianceTerms.some((term) => title.includes(term) || slug.includes(term))
  ) {
    return "Compliance & Legal";
  }

  const expansionTerms = [
    "subsidiary",
    "branch office",
    "sponsor licence",
    "expansion worker",
    "fema & rbi",
    "fema",
    "overseas direct investment",
    "odi rules",
    "pharma & medtech",
  ];
  if (
    expansionTerms.some((term) => title.includes(term) || slug.includes(term))
  ) {
    return "Subsidiaries & Expansion";
  }

  return "Company Formation";
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function getReadingTime(text?: string) {
  if (!text) return 4;
  const words = text.trim().split(/\s+/).length;
  return Math.max(3, Math.min(8, Math.ceil(words / 35) + 2));
}

export default function BlogGrid({ posts }: { posts: Post[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const availableCategories = useMemo(() => {
    const set = new Set<string>(["All", ...DEFAULT_CATEGORIES]);
    posts.forEach((post) => {
      const cat = getPostCategory(post);
      if (cat) set.add(cat);
    });
    return Array.from(set);
  }, [posts]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: posts.length };
    availableCategories.forEach((cat) => {
      if (cat !== "All") counts[cat] = 0;
    });
    posts.forEach((post) => {
      const cat = getPostCategory(post);
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [posts, availableCategories]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const cat = getPostCategory(post);
      if (selectedCategory !== "All" && cat !== selectedCategory) {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase().trim();
      return (
        post.title?.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query) ||
        cat.toLowerCase().includes(query) ||
        post.tags?.some((tag) => tag.toLowerCase().includes(query)) ||
        post.keywords?.some((keyword) => keyword.toLowerCase().includes(query))
      );
    });
  }, [posts, selectedCategory, searchQuery]);

  const isFiltered = selectedCategory !== "All" || Boolean(searchQuery.trim());

  const handleClearAll = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <>
      {/* 1. Forest Green Anchor Hero */}
      <Section surface="forest" className="py-12 md:py-16">
        <PageBreadcrumb
          surface="forest"
          className="mb-gutter-lg"
          items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        />

        <div className="mx-auto flex max-w-4xl flex-col items-center gap-gutter-md text-center">
          <span className="eyebrow">Knowledge Base &amp; Editorial</span>
          <Heading as="h1" variant="display-md">
            UK Company Formation <span className="text-gold">Insights</span>{" "}
            &amp; Business Guides
          </Heading>
          <Text variant="body-lg" muted className="max-w-2xl">
            Practical guides on UK company formation, fintech banking,
            international taxation, and cross-border corporate expansion.
          </Text>

          {/* Search bar on crisp white surface */}
          <div
            data-surface="white"
            className="relative mt-2 w-full max-w-2xl rounded-md bg-transparent"
          >
            <Search
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="blog-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                selectedCategory === "All"
                  ? "Search across all guides, topics, or keywords..."
                  : `Search in ${selectedCategory}...`
              }
              className="h-12 pl-10 pr-10"
            />
            {searchQuery && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Clear search query"
                onClick={() => setSearchQuery("")}
                className="absolute right-1.5 top-1/2 size-8 -translate-y-1/2 border-0"
              >
                <X className="size-4" strokeWidth={1.75} />
              </Button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {availableCategories.map((category) => {
              const isSelected = selectedCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <Button
                  key={category}
                  type="button"
                  size="sm"
                  variant={isSelected ? "default" : "gold-outline"}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span>{category}</span>
                  <span className="font-mono text-mono-sm opacity-80">
                    ({count})
                  </span>
                </Button>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 2. Ivory Posts Grid */}
      <Section surface="ivory" divider>
        <div className="flex flex-col gap-gutter-lg">
          {/* Results bar */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-border pb-gutter-md">
            <Text as="p" variant="body-sm" muted>
              Showing{" "}
              <strong className="font-mono font-semibold text-foreground">
                {filteredPosts.length}
              </strong>{" "}
              {filteredPosts.length === 1 ? "guide" : "guides"}
              {selectedCategory !== "All" && (
                <>
                  {" "}
                  in{" "}
                  <strong className="font-label text-primary">
                    {selectedCategory}
                  </strong>
                </>
              )}
              {searchQuery && (
                <>
                  {" "}
                  matching &ldquo;
                  <strong className="font-label text-primary">
                    {searchQuery}
                  </strong>
                  &rdquo;
                </>
              )}
            </Text>
            {isFiltered && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleClearAll}
              >
                <X strokeWidth={1.75} className="size-3.5" />
                <span>Clear all filters</span>
              </Button>
            )}
          </div>

          {filteredPosts.length > 0 ? (
            <div className="flex flex-col gap-gutter-xl">
              {/* Featured Lead Story (shown when unfiltered) */}
              {!isFiltered && filteredPosts[0] && (() => {
                const lead = filteredPosts[0];
                const leadDate = formatDate(lead.date);
                const leadTime = getReadingTime(lead.excerpt);
                return (
                  <Card
                    variant="interactive"
                    className="group relative grid overflow-hidden lg:grid-cols-[1.2fr_0.8fr]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-secondary lg:aspect-auto lg:min-h-[340px]">
                      {lead.imageUrl ? (
                        <img
                          src={`${lead.imageUrl}?w=1200&h=750&fit=crop&auto=format`}
                          alt={lead.title}
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full min-h-[260px] w-full items-center justify-center font-headline text-headline-sm text-primary/35">
                          Seven Oak Prestige
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-gutter-lg md:p-gutter-xl">
                      <div className="flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between gap-2">
                          <span className="eyebrow">Featured Guide</span>
                          <span className="inline-flex items-center gap-1 font-body text-label-sm text-muted-foreground">
                            <Clock strokeWidth={1.75} className="size-3.5" />
                            {leadTime} min read
                          </span>
                        </div>

                        <h2 className="font-body text-headline-sm font-bold leading-tight text-primary transition-colors group-hover:text-primary/80 md:text-headline-md">
                          <Link
                            href={`/blog/${lead.slug}`}
                            className="focus:outline-none"
                          >
                            <span
                              className="absolute inset-0"
                              aria-hidden="true"
                            />
                            {lead.title}
                          </Link>
                        </h2>

                        <Text
                          variant="body-md"
                          muted
                          className="line-clamp-3 leading-relaxed"
                        >
                          {lead.excerpt}
                        </Text>
                      </div>

                      <div className="mt-gutter-lg flex items-center justify-between border-t border-border pt-gutter-md">
                        <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-muted-foreground">
                          <Calendar strokeWidth={1.75} className="size-3.5" />
                          <time dateTime={lead.date}>{leadDate}</time>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-label text-label-md text-primary">
                          <span>Read Article</span>
                          <ArrowRight strokeWidth={1.75} className="size-4" />
                        </span>
                      </div>
                    </div>
                  </Card>
                );
              })()}

              {/* Standard Editorial Blog Cards */}
              <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
                {(isFiltered ? filteredPosts : filteredPosts.slice(1)).map(
                  (post) => {
                    const { slug, date, title, excerpt, imageUrl } = post;
                    const formattedDate = formatDate(date);
                    const readingTime = getReadingTime(excerpt);

                    return (
                      <Card
                        key={slug}
                        variant="interactive"
                        className="group relative flex h-full flex-col overflow-hidden bg-card transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                      >
                        <div className="p-4 pb-0">
                          <div className="aspect-[16/9] w-full shrink-0 overflow-hidden rounded-md bg-secondary">
                            {imageUrl ? (
                              <img
                                src={`${imageUrl}?w=720&h=405&fit=crop&auto=format`}
                                alt={title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center font-headline text-title-lg text-primary/35">
                                Seven Oak
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col gap-2.5 p-5 pt-4 sm:p-6 sm:pt-4">
                          <h3 className="line-clamp-2 font-body text-[17px] font-bold leading-[1.35] text-foreground transition-colors duration-150 group-hover:text-primary">
                            <Link
                              href={`/blog/${slug}`}
                              className="focus:outline-none"
                            >
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              />
                              {title}
                            </Link>
                          </h3>

                          <time
                            dateTime={date}
                            className="font-body text-label-sm text-muted-foreground"
                          >
                            {formattedDate}
                          </time>

                          <p className="line-clamp-2 font-body text-body-sm leading-[1.6] text-muted-foreground">
                            {excerpt}
                          </p>

                          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary">
                              <span>Read Article</span>
                              <ArrowRight
                                strokeWidth={1.75}
                                className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                              />
                            </span>
                            <span className="inline-flex items-center gap-1 font-body text-label-sm text-muted-foreground">
                              <Clock strokeWidth={1.75} className="size-3.5" />
                              {readingTime} min read
                            </span>
                          </div>
                        </div>
                      </Card>
                    );
                  }
                )}
              </div>
            </div>
          ) : (
            <Card className="mx-auto max-w-md text-center">
              <CardContent className="flex flex-col items-center gap-gutter-sm py-12">
                <span className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-secondary text-primary">
                  <Search strokeWidth={1.75} className="size-5" />
                </span>
                <Heading as="h3" variant="headline-sm">
                  No matching guides found
                </Heading>
                <Text variant="body-sm" muted>
                  Try adjusting your search keywords or clearing the category
                  filter.
                </Text>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClearAll}
                  className="mt-2"
                >
                  <X strokeWidth={1.75} className="size-4" />
                  <span>Clear all filters</span>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </Section>
    </>
  );
}
