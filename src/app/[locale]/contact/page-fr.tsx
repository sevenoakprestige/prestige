"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import LeadForm from "@/components/forms/LeadForm";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  Heading,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const WHATSAPP_URL =
  "https://wa.me/447447488755?text=Bonjour%20Seven%20Oak%20Prestige%2C%20j%27ai%20une%20question%20sur%20vos%20services%20de%20soci%C3%A9t%C3%A9%20UK.";

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    eyebrow: "E-mail",
    title: "contact@sevenoakprestige.com",
    href: "mailto:contact@sevenoakprestige.com",
    external: false,
    cta: "Envoyer un e-mail",
    description:
      "Envoyez-nous un e-mail à tout moment — notre équipe basée à Londres vous répond sous un jour ouvrable.",
  },
  {
    icon: MessageCircle,
    eyebrow: "WhatsApp",
    title: "+44 7447 488755",
    href: WHATSAPP_URL,
    external: true,
    cta: "Discuter sur WhatsApp",
    description:
      "Écrivez directement à nos conseillers pour une orientation rapide sur tous les fuseaux horaires.",
  },
  {
    icon: Phone,
    eyebrow: "Téléphone",
    title: "+44 20 4578 0726",
    href: "tel:+442045780726",
    external: false,
    cta: "Appeler Londres",
    description:
      "Parlez directement avec notre équipe de services aux entreprises au Royaume-Uni.",
  },
] as const;

export default function ContactFr() {
  return (
    <div className="min-h-screen bg-background">
      <main id="contact">
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[{ label: "Accueil", href: "/fr" }, { label: "Contact" }]}
          />

          <div className="max-w-3xl space-y-gutter-md">
            <span className="eyebrow">Prendre contact</span>
            <Heading as="h1" variant="display-md" className="text-white">
              Contactez l&apos;équipe Seven Oak Prestige.
            </Heading>
            <Text variant="body-lg" muted prose>
              Des questions sur la création d&apos;une société britannique, nos
              adresses à Londres, la préparation bancaire, la TVA, l&apos;EORI
              ou la comptabilité ? Parlez directement avec notre équipe à
              Londres — sans centre d&apos;appels ni robots.
            </Text>
            <div className="flex flex-wrap gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Écrire sur WhatsApp</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#message">Envoyer un message</a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 2. Ivory — Contact Channels */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Canaux directs"
              title="Choisissez comment échanger avec nous."
              description="Nos conseillers accompagnent les fondateurs en Europe, au Moyen-Orient, en Asie et dans le monde entier."
            />

            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <Card
                    key={channel.eyebrow}
                    className="flex h-full flex-col justify-between bg-card"
                  >
                    <div>
                      <CardHeader className="gap-gutter-sm">
                        <div className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-secondary">
                          <Icon
                            strokeWidth={1.75}
                            className="size-5 text-primary"
                          />
                        </div>
                        <span className="eyebrow">{channel.eyebrow}</span>
                        <CardTitle className="break-words font-mono text-title-md text-primary">
                          {channel.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Text variant="body-sm" muted>
                          {channel.description}
                        </Text>
                      </CardContent>
                    </div>
                    <CardFooter>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="w-full"
                      >
                        <a
                          href={channel.href}
                          {...(channel.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          <span>{channel.cta}</span>
                          {channel.external ? (
                            <ArrowUpRight strokeWidth={1.75} />
                          ) : (
                            <ArrowRight strokeWidth={1.75} />
                          )}
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>

        {/* 3. White — Office Details + Message Form */}
        <Section id="message" surface="white" divider>
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-5">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">Bureau de Londres</span>
                <Heading as="h2" variant="headline-lg">
                  Sachez exactement à qui vous parlez.
                </Heading>
                <Text variant="body-md" muted>
                  Toutes nos démarches sont gérées à distance — notre adresse à
                  Londres est un bureau administratif et de gestion du courrier,
                  non ouvert aux visites sans rendez-vous.
                </Text>
              </div>

              <Card variant="ivory">
                <CardHeader className="gap-gutter-xs">
                  <Badge variant="forest" className="w-fit">
                    Enregistrée en Angleterre &amp; Pays de Galles
                  </Badge>
                  <CardTitle className="text-title-md">
                    Seven Oak Prestige Ltd
                  </CardTitle>
                  <CardDescription>
                    Création de sociétés et conseil d&apos;entreprise au
                    Royaume-Uni
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex items-start gap-gutter-sm">
                    <MapPin
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <Text as="span" variant="body-sm">
                      124 City Road, London EC1V 2NX, Royaume-Uni
                    </Text>
                  </div>
                  <div className="flex items-start gap-gutter-sm">
                    <Building2
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <Text as="span" variant="body-sm">
                      Company No.{" "}
                      <a
                        href="https://find-and-update.company-information.service.gov.uk/company/16903092"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-medium text-primary underline underline-offset-4"
                      >
                        16903092
                      </a>
                    </Text>
                  </div>
                  <div className="flex items-start gap-gutter-sm">
                    <ShieldCheck
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <Text as="span" variant="body-sm">
                      Référence ICO :{" "}
                      <span className="font-mono font-medium text-foreground">
                        ZC181349
                      </span>
                    </Text>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-gutter-sm">
                    <Clock
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <Text as="span" variant="body-sm" muted>
                      Délai de réponse habituel : le jour même sur WhatsApp,
                      sous 24 heures par e-mail.
                    </Text>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Card variant="ivory" className="p-gutter-lg md:p-gutter-xl">
                <LeadForm
                  source="Main Contact Page"
                  title="Envoyez-nous un message"
                  lang="fr"
                />
              </Card>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
