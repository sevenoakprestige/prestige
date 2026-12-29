"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { BrandIcon, Heading, Section, Text } from "@/components/ds";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslation } from "@/i18n/TranslationContext";

const WHATSAPP = "https://wa.me/447447488755";

export default function GuidesClient() {
  const { t, locale } = useTranslation();
  const isFr = locale === "fr";
  const guides = t.resourcesPages.guides;

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[
              { label: isFr ? "Accueil" : "Home", href: isFr ? "/fr" : "/" },
              {
                label: isFr ? "Ressources" : "Resources",
                href: isFr ? "/fr/resources/guides" : "/resources/guides",
              },
              { label: isFr ? "Guides" : "Guides" },
            ]}
          />
          <div className="max-w-3xl space-y-gutter-md">
            <span className="eyebrow">{guides.hero.eyebrow}</span>
            <Heading as="h1" variant="display-md">
              {guides.hero.title}
            </Heading>
            <Text variant="body-lg" muted prose>
              {guides.hero.subtitle}
            </Text>
          </div>
        </Section>

        {/* 2. Ivory — Guides Grid */}
        <Section surface="ivory" divider>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            {guides.items.map((g) => (
              <Card
                key={g.title}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <CardHeader className="gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="forest">{g.kicker}</Badge>
                      <BrandIcon icon={BookOpen} framed size="sm" />
                    </div>
                    <CardTitle className="font-headline text-headline-sm">
                      {g.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {g.body}
                    </Text>
                  </CardContent>
                </div>
                <CardFooter>
                  <Text as="span" variant="mono-sm" muted>
                    {g.covered}
                  </Text>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Section>

        {/* 3. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">
              {isFr ? "Besoin d’aide ?" : "Need guidance?"}
            </span>
            <Heading as="h2" variant="headline-lg">
              {guides.cta.title}
            </Heading>
            <Text variant="body-lg" muted>
              {guides.cta.subtitle}
            </Text>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle strokeWidth={1.75} />
                  <span>{guides.cta.whatsapp}</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="gold-outline" size="lg">
                <Link href={isFr ? "/fr/#faq" : "/#faq"}>{guides.cta.faq}</Link>
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
