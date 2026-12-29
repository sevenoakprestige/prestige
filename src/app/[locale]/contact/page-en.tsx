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
  BrandIcon,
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
  "https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%2C%20I%20have%20a%20question%20about%20your%20UK%20company%20services.";

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    eyebrow: "Email us",
    title: "contact@sevenoakprestige.com",
    href: "mailto:contact@sevenoakprestige.com",
    external: false,
    cta: "Send an email",
    description:
      "Send us an email anytime — our London team responds within one working day.",
  },
  {
    icon: MessageCircle,
    eyebrow: "WhatsApp",
    title: "+44 7447 488755",
    href: WHATSAPP_URL,
    external: true,
    cta: "Chat on WhatsApp",
    description:
      "Message our advisers directly for quick guidance across UK and international time zones.",
  },
  {
    icon: Phone,
    eyebrow: "Call us",
    title: "+44 20 4578 0726",
    href: "tel:+442045780726",
    external: false,
    cta: "Call London desk",
    description:
      "Speak directly with our UK corporate services desk for business enquiries.",
  },
] as const;

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <main id="contact">
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            className="mb-gutter-lg"
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <div className="max-w-3xl space-y-gutter-md">
            <span className="eyebrow">Reach out</span>
            <Heading as="h1" variant="display-md">
              Get in touch with{" "}
              <span className="text-gold">Seven Oak Prestige.</span>
            </Heading>
            <Text variant="body-lg" muted prose>
              Questions about forming a UK company, London addresses, banking
              readiness, VAT, EORI or ongoing accounting? Speak directly with
              our team in London — no call centres, no bots.
            </Text>
            <div className="flex flex-wrap gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>Message us on WhatsApp</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="gold-outline" size="lg">
                <a href="#message">Send a message</a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 2. Ivory — Contact Channels */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="Direct channels"
              title="Choose how you’d like to speak with us."
              description="Our advisers support founders across Europe, the Middle East, Asia and worldwide."
            />

            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
              {CONTACT_CHANNELS.map((channel) => (
                <Card
                  key={channel.eyebrow}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <CardHeader className="gap-gutter-sm">
                      <BrandIcon icon={channel.icon} framed />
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
                    <Button asChild variant="outline" size="sm" className="w-full">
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
              ))}
            </div>
          </div>
        </Section>

        {/* 3. White — Office Details + Message Form */}
        <Section id="message" surface="white" divider>
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg lg:col-span-5">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">London office</span>
                <Heading as="h2" variant="headline-lg">
                  Know who you are dealing with.
                </Heading>
                <Text variant="body-md" muted>
                  Everything is handled remotely — our London office is an
                  administrative and mail-handling address, not a walk-in
                  branch.
                </Text>
              </div>

              <Card variant="ivory">
                <CardHeader className="gap-gutter-xs">
                  <Badge variant="forest" className="w-fit">
                    Registered in England &amp; Wales
                  </Badge>
                  <CardTitle className="text-title-md">
                    Seven Oak Prestige Ltd
                  </CardTitle>
                  <CardDescription>
                    Company formation and UK corporate advisory
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-gutter-md">
                  <div className="flex items-start gap-gutter-sm">
                    <MapPin
                      strokeWidth={1.75}
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <Text as="span" variant="body-sm">
                      124 City Road, London EC1V 2NX, United Kingdom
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
                      ICO Data Protection Ref:{" "}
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
                      Typical reply time: same day on WhatsApp, within 24 hours
                      by email.
                    </Text>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Card variant="ivory" className="p-gutter-lg md:p-gutter-xl">
                <LeadForm
                  source="Main Contact Page"
                  title="Send us a message"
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
