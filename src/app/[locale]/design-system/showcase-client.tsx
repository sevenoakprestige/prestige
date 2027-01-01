"use client";

import * as React from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Landmark,
  Mail,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  BrandIcon,
  BrandLogo,
  Heading,
  Metric,
  Section,
  SectionHeader,
  Text,
} from "@/components/ds";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/Footer";

const SWATCHES = [
  { name: "Forest Green", hex: "#123D35", role: "25% Primary / Anchors", bg: "bg-forest-green text-white" },
  { name: "White", hex: "#FFFFFF", role: "40% Main Surface / Cards", bg: "bg-white text-charcoal border border-border" },
  { name: "Ivory", hex: "#F7F5EF", role: "20% Alternate Bands", bg: "bg-ivory text-charcoal border border-border" },
  { name: "Charcoal", hex: "#202B29", role: "10% Body Ink / Hover", bg: "bg-charcoal text-white" },
  { name: "Champagne Gold", hex: "#C5A46D", role: "5% Emblem / Focus / Borders", bg: "bg-champagne-gold text-[#271900]" },
];

export default function DesignSystemShowcase() {
  const [selectedPlan, setSelectedPlan] = React.useState<"starter" | "prestige" | "elite">("prestige");

  return (
    <main>
      {/* 1. Forest Green Hero Band (Stitch 25% Anchor) */}
      <Section surface="forest">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col items-start gap-gutter-lg lg:col-span-8">
            <Badge variant="forest">Stitch Project · 12728081717253780362</Badge>
            <Heading as="h1" variant="display-lg">
              Establish. Grow. Succeed.
            </Heading>
            <Text variant="body-lg" muted prose>
              Seven Oak 2027 Design System &amp; shadcn/ui rapid-prototyping kit.
              Every surface, type token, form control, and interactive state
              maps directly to Stitch DESIGN.md with zero raw CSS overhead.
            </Text>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Button asChild>
                <a href="#components">Explore Primitives</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#forms">View Form Controls</a>
              </Button>
            </div>
          </div>

          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="flex flex-col items-center gap-gutter-md rounded-xl border border-gold bg-charcoal/50 p-gutter-xl">
              <BrandLogo variant="gold-mark" size={112} wordmark="" />
              <Text variant="mono-sm" muted>
                Seven-Leaf Champagne Gold Mark
              </Text>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Palette, Logos & Lucide Icon Tokens (40% White Surface) */}
      <Section surface="white" id="tokens">
        <Breadcrumb className="mb-gutter-lg">
          <BreadcrumbList>
            <BreadcrumbItem>Seven Oak</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>2027 Design System</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <SectionHeader
          eyebrow="Brand Tokens & Assets"
          title="Palette, Logos & Iconography"
          description="40% White, 20% Ivory, 25% Forest Green, 10% Charcoal, and 5% Champagne Gold, paired with canonical seven-leaf oak lockups and Lucide icons."
          className="mb-gutter-xl"
        />

        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
          {SWATCHES.map((s) => (
            <div
              key={s.name}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className={`flex h-24 items-end p-gutter-md font-mono text-mono-sm ${s.bg}`}>
                {s.hex}
              </div>
              <div className="p-gutter-md">
                <p className="font-title text-label-lg text-primary">{s.name}</p>
                <p className="mt-1 font-body text-body-sm text-muted-foreground">
                  {s.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-gutter-xl grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Canonical Logo Lockups</CardTitle>
              <CardDescription>Square, circle, and standalone gold oak marks</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-gutter-xl">
              <BrandLogo variant="square" size={44} wordmark="Seven Oak" tagline="Square Emblem" />
              <BrandLogo variant="circle" size={44} wordmark="Seven Oak" tagline="Circle Emblem" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Lucide Icon System</CardTitle>
              <CardDescription>1.75px stroke weight in Champagne Gold (#C5A46D)</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-gutter-md">
              <BrandIcon icon={Landmark} framed />
              <BrandIcon icon={TrendingUp} framed />
              <BrandIcon icon={ShieldCheck} framed />
              <BrandIcon icon={Building2} framed />
              <BrandIcon icon={Globe2} framed />
              <BrandIcon icon={FileCheck2} framed />
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* 3. Typography & Metrics (20% Ivory Band) */}
      <Section surface="ivory" divider id="typography">
        <SectionHeader
          eyebrow="Typography Scale"
          title="Playfair, Poppins & Red Hat Mono"
          description="Editorial authority for headlines, geometric clarity for body copy and controls, and tabular precision for financial figures."
          className="mb-gutter-xl"
        />

        <Card>
          <CardContent className="flex flex-col gap-gutter-lg pt-gutter-lg">
            <div className="border-b border-border pb-gutter-md">
              <Badge variant="ghost" className="mb-2 font-mono tabular-nums">display-lg · Playfair 700 · 56px / 62px</Badge>
              <Heading as="h2" variant="display-lg">Establish. Grow. Succeed.</Heading>
            </div>
            <div className="border-b border-border pb-gutter-md">
              <Badge variant="ghost" className="mb-2 font-mono tabular-nums">headline-lg · Playfair 700 · 40px / 48px</Badge>
              <Heading as="h3" variant="headline-lg">Professional business solutions.</Heading>
            </div>
            <div className="grid grid-cols-1 gap-gutter-lg border-b border-border pb-gutter-md md:grid-cols-3">
              <div>
                <Badge variant="ghost" className="mb-2 font-mono tabular-nums">body-lg · Poppins 400 · 18px</Badge>
                <Text variant="body-lg">
                  Built for lead paragraphs and executive summaries that benefit from generous line height.
                </Text>
              </div>
              <div>
                <Badge variant="ghost" className="mb-2 font-mono tabular-nums">body-md · Poppins 400 · 16px</Badge>
                <Text variant="body-md">
                  Standard paragraph text in Charcoal (#202B29) for sustained reading on White and Ivory surfaces.
                </Text>
              </div>
              <div>
                <Badge variant="ghost" className="mb-2 font-mono tabular-nums">body-sm · Poppins 400 · 14px</Badge>
                <Text variant="body-sm" muted>
                  Supporting captions, statutory notes, helper text, and secondary metadata.
                </Text>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-3">
              <Metric value="£199" label="Starter Formation" sublabel="Includes £100 Companies House fee" />
              <Metric value="24–48h" label="Typical Filing Review" sublabel="Human adviser check prior to submission" />
              <Metric value="16903092" label="Registered UK Entity" sublabel="ICO Registration ZC181349" />
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* 4. Buttons, Cards, Tabs & Dialog (White Surface) */}
      <Section surface="white" divider id="components">
        <SectionHeader
          eyebrow="shadcn/ui Primitives"
          title="Buttons, Cards & Interactive States"
          description="Tonal hierarchy with 1px borders (#E4E2DD), 120ms ease-out transitions, and Champagne Gold active/focus states."
          className="mb-gutter-xl"
        />

        <Card className="mb-gutter-xl bg-secondary">
          <CardContent className="flex flex-wrap items-center gap-gutter-md pt-gutter-lg">
            <Button>Get Started</Button>
            <Button variant="outline">Learn More</Button>
            <Button variant="ghost">Contact Us</Button>
            <Button>
              <Calendar strokeWidth={1.75} className="text-primary-foreground" />
              <span>Book Consultation</span>
            </Button>
            <Button disabled>Disabled State</Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open Modal Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Schedule an Advisory Call</DialogTitle>
                  <DialogDescription>
                    Floating menus and dialogs use soft neutral ambient elevation while cards remain flat and architectural.
                  </DialogDescription>
                </DialogHeader>
                <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
                  <Button size="sm">Confirm Request</Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
          <Card variant="elevated">
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle>Strategic Advisory</CardTitle>
                <CardDescription>Elevated read-only card</CardDescription>
              </div>
              <BrandIcon icon={Landmark} />
            </CardHeader>
            <CardContent>
              Structured financial and operational guidance tailored to long-term business resilience.
            </CardContent>
          </Card>

          <Card
            variant={selectedPlan === "starter" ? "selected" : "interactive"}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedPlan("starter")}
          >
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>Hover or click to select</CardDescription>
              </div>
              <BrandIcon icon={ArrowRight} />
            </CardHeader>
            <CardContent>
              Highlights with a Champagne Gold border on hover and focus.
            </CardContent>
          </Card>

          <Card
            variant={selectedPlan === "prestige" ? "selected" : "interactive"}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedPlan("prestige")}
          >
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle>Selected Plan</CardTitle>
                <CardDescription>2px Champagne Gold border</CardDescription>
              </div>
              <BrandIcon icon={CheckCircle2} />
            </CardHeader>
            <CardContent>
              Selected interactive cards use a 2px Champagne Gold (#C5A46D) border to indicate active choice.
            </CardContent>
            <CardFooter>
              <span className="font-mono text-mono-md font-medium text-primary tabular-nums">
                £299 / one-off
              </span>
              <Button size="sm">Choose Plan</Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      {/* 5. Form Controls, Tabs, Table, Alerts & Accordion (Ivory Surface) */}
      <Section surface="ivory" divider id="forms">
        <SectionHeader
          eyebrow="Forms & Disclosure"
          title="Inputs, Tables, Tabs & Accordions"
          description="Ready-to-compose controls for company checks, service comparisons, onboarding forms, and FAQs."
          className="mb-gutter-xl"
        />

        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle>Consultation Form Controls</CardTitle>
              <CardDescription>Standard, icon, select, error &amp; disabled states</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-gutter-md">
              <FormField
                id="demo-name"
                label="Full name"
                hint="As it appears on official correspondence"
              >
                <Input id="demo-name" placeholder="Enter your full name" />
              </FormField>

              <FormField id="demo-email" label="Work email" required>
                <Input
                  id="demo-email"
                  type="email"
                  leadingIcon={<Mail strokeWidth={1.75} />}
                  placeholder="name@company.com"
                />
              </FormField>

              <FormField id="demo-package" label="Formation package">
                <Select defaultValue="prestige">
                  <SelectTrigger id="demo-package">
                    <SelectValue placeholder="Select a package" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="starter">Starter — £199</SelectItem>
                    <SelectItem value="prestige">Prestige — £299</SelectItem>
                    <SelectItem value="elite">Elite — £399</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField
                id="demo-error"
                label="Proposed company name"
                error="Please enter a distinguishable company name"
              >
                <Input
                  id="demo-error"
                  aria-invalid="true"
                  leadingIcon={<Search strokeWidth={1.75} />}
                  defaultValue="Royal Bank"
                />
              </FormField>

              <FormField id="demo-notes" label="Business activity">
                <Textarea
                  id="demo-notes"
                  placeholder="Describe your planned UK company operations"
                />
              </FormField>

              <div className="flex items-center gap-gutter-sm pt-1">
                <Checkbox id="demo-terms" defaultChecked />
                <Label htmlFor="demo-terms">Non-resident founder enquiry</Label>
              </div>

              <RadioGroup defaultValue="ltd" className="flex gap-gutter-lg pt-1">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="ltd" id="r-ltd" />
                  <Label htmlFor="r-ltd">Private Limited (LTD)</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="limited" id="r-limited" />
                  <Label htmlFor="r-limited">LIMITED</Label>
                </div>
              </RadioGroup>

              <Button className="mt-2 w-full">Schedule a Consultation</Button>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <Tabs defaultValue="table">
              <TabsList>
                <TabsTrigger value="table">Tabular Fee Matrix</TabsTrigger>
                <TabsTrigger value="alerts">Advisory Callouts</TabsTrigger>
                <TabsTrigger value="faq">FAQ Accordion</TabsTrigger>
              </TabsList>

              <TabsContent value="table">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Address Service</TableHead>
                      <TableHead>Public Register</TableHead>
                      <TableHead className="text-right">Annual Fee</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Registered Office Address</TableCell>
                      <TableCell>Shown for the company</TableCell>
                      <TableCell numeric className="text-right">£59 / year</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Director Service Address</TableCell>
                      <TableCell>Shown for the director</TableCell>
                      <TableCell numeric className="text-right">£35 / year</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Virtual Business Address</TableCell>
                      <TableCell>Commercial correspondence</TableCell>
                      <TableCell numeric className="text-right">£150 / year</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="alerts" className="flex flex-col gap-gutter-md">
                <Alert variant="forest">
                  <ShieldCheck strokeWidth={1.75} />
                  <div>
                    <AlertTitle>Companies House Filing Fee Included</AlertTitle>
                    <AlertDescription>
                      All formation packages include the statutory £100 digital incorporation fee and human adviser review before submission.
                    </AlertDescription>
                  </div>
                </Alert>
                <Alert variant="gold">
                  <Landmark strokeWidth={1.75} />
                  <div>
                    <AlertTitle>Independent Provider Assessment</AlertTitle>
                    <AlertDescription>
                      Banking and EMI institutions assess each application independently under their own eligibility criteria.
                    </AlertDescription>
                  </div>
                </Alert>
              </TabsContent>

              <TabsContent value="faq">
                <Card>
                  <CardContent className="pt-gutter-sm">
                    <Accordion type="single" collapsible defaultValue="item-1">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>
                          Can a non-UK resident register a UK limited company?
                        </AccordionTrigger>
                        <AccordionContent>
                          Yes. UK residence is not generally required to own or direct a UK private limited company, subject to identity, address, and onboarding requirements.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                        <AccordionTrigger>
                          How do surface bands stay visually consistent across pages?
                        </AccordionTrigger>
                        <AccordionContent>
                          Every page alternates White (#FFFFFF), Ivory (#F7F5EF), and Forest Green (#123D35) Section wrappers while reusing shared shadcn/ui primitives.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
