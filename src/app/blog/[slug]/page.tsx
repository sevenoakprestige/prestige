import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, Clock, MessageCircle, User } from "lucide-react";
import { client, urlFor } from "@/sanity/client";
import { defineQuery, type SanityDocument } from "next-sanity";
import { PortableText } from "@portabletext/react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Section, Text } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const POST_QUERY = defineQuery(
  `*[_type == "post" && slug.current == $slug][0]{ title, "slug": slug.current, excerpt, date, author, tags, keywords, mainImage, body }`
);

const POSTS_SLUG_QUERY = defineQuery(
  `*[_type == "post" && defined(slug.current) && slug.current != "uk-company-formation-from-abroad"]{ "slug": slug.current }`
);

const WA_ARTICLE =
  "https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%2C%20I%20read%20your%20guide%20and%20have%20a%20question.";

function formatDate(dateStr?: string) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function getReadingTime(body: unknown[] | undefined, excerpt?: string) {
  if (Array.isArray(body) && body.length > 0) {
    const text = body
      .map((block) => {
        if (
          block &&
          typeof block === "object" &&
          "children" in block &&
          Array.isArray((block as { children?: Array<{ text?: string }> }).children)
        ) {
          return (block as { children: Array<{ text?: string }> }).children
            .map((c) => c.text || "")
            .join(" ");
        }
        return "";
      })
      .join(" ");
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    if (words > 0) return Math.max(2, Math.ceil(words / 200));
  }
  const fallbackWords = (excerpt || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(fallbackWords / 35) + 2);
}

export async function generateStaticParams() {
  const posts = await client.fetch<SanityDocument[]>(
    POSTS_SLUG_QUERY,
    {},
    { next: { tags: ["post"] } }
  );
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await client.fetch<SanityDocument>(POST_QUERY, { slug });

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords || [],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: post.author ? [post.author] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
    alternates: {
      canonical: `https://www.sevenoakprestige.com/blog/${slug}`,
    },
  };
}

const portableTextComponents = {
  block: {
    h1: ({ children }: any) => (
      <h1 className="mb-4 mt-10 font-body text-headline-sm font-bold leading-tight text-primary">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="mb-3 mt-10 border-t border-border pt-6 font-body text-title-lg font-bold leading-snug text-primary first:mt-0 first:border-t-0 first:pt-0 sm:text-headline-sm">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="mb-2 mt-7 font-body text-title-md font-semibold leading-snug text-foreground">
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p className="mb-5 font-body text-[16.5px] leading-[1.75] text-foreground/90">
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="my-7 rounded-r-md border-l-4 border-primary bg-secondary px-6 py-4 font-body text-body-md italic leading-relaxed text-foreground">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="mb-5 ml-6 list-disc space-y-2.5 font-body text-[16.5px] leading-[1.7] text-foreground/90 marker:text-primary">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="mb-5 ml-6 list-decimal space-y-2.5 font-body text-[16.5px] leading-[1.7] text-foreground/90 marker:font-semibold marker:text-primary">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => <li className="pl-1">{children}</li>,
    number: ({ children }: any) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({ children }: any) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    link: ({ children, value }: any) => (
      <a
        href={value?.href}
        className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    code: ({ children }: any) => (
      <code className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-mono-sm text-primary">
        {children}
      </code>
    ),
  },
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="my-8 overflow-hidden rounded-lg border border-border bg-secondary">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={urlFor(value).url()}
              alt={value.alt || "Article illustration"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          {value.caption && (
            <figcaption className="border-t border-border bg-card px-4 py-2.5 text-center font-body text-body-sm text-muted-foreground">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await client.fetch<SanityDocument>(
    POST_QUERY,
    { slug },
    { next: { tags: ["post"] } }
  );

  if (!post) {
    notFound();
  }

  const formattedDate = formatDate(post.date);
  const readingTime = getReadingTime(post.body, post.excerpt);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author || "Seven Oak Prestige",
    },
    publisher: {
      "@type": "Organization",
      name: "Seven Oak Prestige",
      url: "https://www.sevenoakprestige.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.sevenoakprestige.com/blog/${post.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <main>
        {/* 1. Forest Green Article Header */}
        <Section surface="forest" className="py-10 md:py-14">
          <div className="mx-auto max-w-3xl">
            <PageBreadcrumb
              surface="forest"
              className="mb-gutter-lg"
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: post.title },
              ]}
            />

            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-body text-display-md-mobile font-bold leading-tight text-foreground md:text-headline-lg">
                {post.title}
              </h1>

              {post.excerpt && (
                <Text variant="body-lg" muted className="leading-relaxed">
                  {post.excerpt}
                </Text>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-body text-label-sm text-ivory/85">
                {formattedDate && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar strokeWidth={1.75} className="size-3.5" />
                    <time dateTime={post.date}>{formattedDate}</time>
                  </span>
                )}
                {post.author && (
                  <span className="inline-flex items-center gap-1.5">
                    <User strokeWidth={1.75} className="size-3.5" />
                    <span>{post.author}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock strokeWidth={1.75} className="size-3.5" />
                  <span>{readingTime} min read</span>
                </span>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. White Reading Canvas */}
        <Section surface="white" divider className="py-10 md:py-16">
          <article className="mx-auto max-w-3xl">
            {post.mainImage?.asset && (
              <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-secondary">
                <Image
                  src={urlFor(post.mainImage).url()}
                  alt={post.title}
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
            )}

            <div className="max-w-none">
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            </div>

            <Separator className="my-10" />

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <Button asChild variant="outline">
                <Link href="/blog">
                  <ArrowLeft strokeWidth={1.75} />
                  <span>Back to all guides</span>
                </Link>
              </Button>
              <Button asChild>
                <a
                  href={WA_ARTICLE}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Ask our team a question</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </article>
        </Section>

        {/* 3. Ivory Closing Help Band */}
        <Section surface="ivory" divider className="py-12 md:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-sm text-center">
            <span className="eyebrow">Need UK setup support?</span>
            <Heading as="h2" variant="headline-sm">
              Form your UK company with clear guidance from day one.
            </Heading>
            <Text variant="body-sm" muted className="max-w-xl">
              Explore fixed-price UK company formation, London addresses,
              identity verification, VAT, EORI and accounting services.
            </Text>
            <div className="pt-2">
              <Button asChild variant="outline">
                <Link href="/services/uk-company-formation-for-non-residents">
                  <span>View formation packages</span>
                  <ArrowRight strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
