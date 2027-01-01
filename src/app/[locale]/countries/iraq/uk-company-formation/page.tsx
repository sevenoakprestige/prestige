import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Heading, Metric, Section, SectionHeader, Text } from "@/components/ds";
import { ReviewsSection } from "@/components/home/ReviewsAndFactsSection";
import {
  IRAQ_GUIDES,
  RelatedGuidesSection,
} from "@/components/home/RelatedGuidesSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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

const SITE = "https://www.sevenoakprestige.com";
const PAGE_URL = `${SITE}/countries/iraq/uk-company-formation`;

const wa = (text: string) =>
  `https://wa.me/447447488755?text=${encodeURIComponent(text)}`;
const WHATSAPP_FORMATION = wa(
  "مرحباً Seven Oak Prestige،\n\nأرغب في تأسيس شركة بريطانية من العراق.\n\nالمدينة:\nطبيعة النشاط:\nالباقة: بريستيج / إيليت / غير متأكد"
);
const WHATSAPP_BANKING = wa(
  "مرحباً Seven Oak Prestige،\n\nلديّ شركة بريطانية LTD قائمة وأرغب في خدمة المساعدة على تقديم طلب حساب تجاري واحد (£300).\n\nاسم الشركة ورقمها:\nطبيعة النشاط:\nبلد الإقامة:"
);
const WHATSAPP_DOCS = wa(
  "مرحباً، أقيم في العراق وأرغب في التحقق من مستندات إثبات العنوان قبل الدفع لتأسيس شركة بريطانية."
);

const BLOG = {
  iraq: `/blog/uk-company-from-iraq`,
  cost: `/blog/uk-company-formation-from-iraq-cost`,
  banking: `/blog/uk-business-bank-account-for-iraq`,
  identity: `/blog/companies-house-identity-verification-iraqi-residents`,
};

export const IRAQ_PACKAGES = [
  {
    name: "بريستيج",
    latin: "Prestige",
    price: 299,
    href: "https://buy.stripe.com/aFa6ozbwY5nv3ZX8Jufw40a",
    tag: "الخيار المتكامل لمعظم المؤسسين",
    features: [
      "تأسيس شركة LTD وتسجيلها لدى Companies House",
      "رسوم Companies House الحكومية (£100) مشمولة",
      "عنوان المكتب المسجَّل في لندن لمدة 12 شهراً",
      "عنوان خدمة المدير لمدة 12 شهراً",
      "إرشادات حول الخدمات المصرفية التجارية",
    ],
    featured: false,
  },
  {
    name: "إيليت",
    latin: "Elite",
    price: 399,
    href: "https://buy.stripe.com/9B6fZ958AbLT5417Fqfw402",
    tag: "الحضور البريطاني الأشمل",
    features: [
      "جميع مزايا باقة بريستيج",
      "عنوان تجاري افتراضي لمدة 12 شهراً",
      "المساعدة في التحقق من الهوية لدى Companies House لمدير واحد",
      "مراجعة الملف التعريفي للنشاط التجاري",
    ],
    featured: true,
  },
] as const;

export const POST_PURCHASE_STEPS = [
  ["01", "اختيار الباقة", "اختر باقة بريستيج أو باقة إيليت المناسبة لاحتياجك."],
  ["02", "الدفع الآمن", "أتمم الدفع عبر رابط الدفع الآمن الخاص بالباقة."],
  [
    "03",
    "استلام الطلب وإعداد ملفك",
    "يستلم فريق Seven Oak Prestige طلبك ويُعِدّ ملفك يدوياً.",
  ],
  [
    "04",
    "بريد الإعداد والمستندات",
    "يصلك بريد إلكتروني يتضمّن الخطوات الآمنة وقائمة المستندات المطلوبة.",
  ],
  [
    "05",
    "تقديم المستندات والتفاصيل",
    "ترسل مستنداتك وتفاصيل الشركة والملكية عبر القناة الآمنة.",
  ],
  [
    "06",
    "الامتثال والتحقق من الهوية",
    "مراجعة اعرف عميلك (KYC) والتحقق من الهوية حيثما ينطبق.",
  ],
  [
    "07",
    "المراجعة والتقديم",
    "نراجع البيانات بعناية ثم نقدّم طلب التأسيس إلى Companies House.",
  ],
  [
    "08",
    "استلام وثائق الشركة",
    "تصلك شهادة التأسيس ووثائق الشركة بعد اعتماد التسجيل.",
  ],
] as const;

export const FAQ_AR = [
  [
    "هل يمكن للمقيم في العراق تأسيس شركة في بريطانيا؟",
    "نعم. لا يشترط القانون البريطاني أن يكون مدير الشركة أو مساهمها مقيماً في المملكة المتحدة أو حاملاً لجنسيتها، فيمكن للمقيم في العراق تأسيس شركة LTD وامتلاكها بالكامل عن بُعد.",
  ],
  [
    "هل أحتاج إلى السفر إلى بريطانيا أو تعيين مدير بريطاني؟",
    "لا يلزم عادةً السفر لإتمام التأسيس الإلكتروني المعتاد، ولا يُشترط تعيين مدير مقيم في المملكة المتحدة.",
  ],
  [
    "ما تكلفة تأسيس شركة في بريطانيا من العراق؟",
    "نقدّم باقتين بسعر ثابت: بريستيج بسعر £299 وإيليت بسعر £399، وتشمل كلتاهما رسوم Companies House الحكومية البالغة £100 وعنوان المكتب المسجَّل وعنوان خدمة المدير لمدة 12 شهراً.",
  ],
  [
    "ما المستندات المطلوبة لتسجيل الشركة؟",
    "جواز سفر ساري المفعول، وإثبات عنوان سكن حديث لا يتجاوز تاريخه ثلاثة أشهر، إلى جانب تفاصيل الملكية ونسب المساهمة ووصف موجز لنشاط الشركة.",
  ],
  [
    "هل يمكنني استخدام عنوان منزلي في العراق كعنوان للشركة؟",
    "يجب أن يكون عنوان المكتب المسجَّل داخل بريطانيا، ولهذا تتضمّن الباقتان عنواناً مسجَّلاً في لندن. ويظل عنوان سكنك الفعلي محفوظاً دون نشره.",
  ],
  [
    "ما هو التحقق من الهوية لدى Companies House؟",
    "يُلزَم المديرون والأشخاص ذوو السيطرة الجوهرية بالتحقق من هويتهم لدى Companies House، وتتضمّن باقة إيليت مساعدتنا لمدير واحد.",
  ],
  [
    "هل تشمل باقات التأسيس فتح حساب مصرفي تجاري؟",
    "تتضمّن الباقتان إرشادات مصرفية لمساعدتك على فهم الخيارات. أما خدمة المساعدة على تقديم طلب الحساب فهي خدمة مستقلة بسعر £300.",
  ],
  [
    "ما الالتزامات السنوية بعد تأسيس الشركة؟",
    "تلتزم الشركة بتقديم بيان التأكيد السنوي والحسابات السنوية إلى Companies House، وإقرار ضريبة الشركات إلى HMRC حيثما ينطبق.",
  ],
] as const;

const Price = ({ v }: { v: number }) => <bdi dir="ltr">£{v}</bdi>;

export default function IraqCountryPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "الدول",
        item: `${SITE}/countries`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "تأسيس شركة في بريطانيا من العراق",
        item: PAGE_URL,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "تأسيس شركة في بريطانيا من العراق",
    inLanguage: "ar",
    url: PAGE_URL,
    areaServed: "IQ",
    provider: {
      "@type": "Organization",
      name: "Seven Oak Prestige Ltd",
      url: `${SITE}/`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "124 City Road",
        addressLocality: "London",
        postalCode: "EC1V 2NX",
        addressCountry: "GB",
      },
    },
    offers: IRAQ_PACKAGES.map((p) => ({
      "@type": "Offer",
      name: p.latin,
      price: p.price,
      priceCurrency: "GBP",
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "ar",
    mainEntity: FAQ_AR.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div className="arabic-page min-h-screen overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main lang="ar" dir="rtl">
        {/* 1. Forest Green Anchor Hero */}
        <Section surface="forest" className="py-12 md:py-16">
          <PageBreadcrumb
            surface="forest"
            includeSchema={false}
            className="mb-gutter-lg"
            items={[
              { label: "الرئيسية", href: "/" },
              { label: "الدول", href: "/countries" },
              { label: "العراق" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-md lg:col-span-6">
              <span className="eyebrow">تأسيس شركة في بريطانيا من العراق</span>
              <Heading as="h1" variant="display-md">
                تأسيس شركة بريطانية من العراق — تسجيل شركة{" "}
                <bdi dir="ltr" className="text-primary">
                  LTD
                </bdi>{" "}
                عن بُعد
              </Heading>
              <Text variant="body-lg" muted prose>
                امنح مشروعك حضوراً دولياً موثوقاً بشركة مسجَّلة في المملكة
                المتحدة، تُؤسَّس بالكامل من بغداد أو أربيل أو البصرة أو أي مدينة
                عراقية، بأسعار ثابتة واضحة تشمل الرسوم الحكومية.
              </Text>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <Button asChild size="lg">
                  <a href="#packages">
                    <span>اختر باقة التأسيس</span>
                    <ArrowRight strokeWidth={1.75} />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={WHATSAPP_FORMATION}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle strokeWidth={1.75} />
                    <span>استشر فريقنا</span>
                  </a>
                </Button>
              </div>
              <Text variant="body-sm" muted>
                الباقات من <Price v={299} /> شاملةً رسوم Companies House.
              </Text>
            </div>

            <div className="lg:col-span-6">
              <picture>
                <source
                  srcSet="/assets/iraq-hero-640.webp 640w, /assets/iraq-hero-1280.webp 1280w, /assets/iraq-hero-1920.webp 1920w"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  type="image/webp"
                />
                <img
                  src="/assets/iraq-hero-1280.webp"
                  width={1280}
                  height={725}
                  loading="eager"
                  alt="تأسيس شركة بريطانية من العراق"
                  className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
                />
              </picture>
            </div>
          </div>
        </Section>

        {/* 2. Ivory Key Facts Strip */}
        <Section surface="ivory" divider className="py-8 md:py-10">
          <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            <Metric value="£299" label="باقة بريستيج (شاملة الرسوم)" />
            <Metric value="£399" label="باقة إيليت (الأكثر شمولاً)" />
            <Metric value="100%" label="ملكية كاملة عن بُعد" />
            <Metric value="5.0 / 5" label="تقييم ممتاز على Google" />
          </div>
        </Section>

        {/* 3. White — Short Answer */}
        <Section surface="white" divider>
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col gap-gutter-sm">
              <span className="eyebrow">إجابة مختصرة</span>
              <Heading as="h2" variant="headline-lg">
                هل يحق للمقيم في العراق امتلاك شركة بريطانية؟
              </Heading>
            </div>
            <div className="flex flex-col gap-gutter-md">
              <Text variant="body-md" muted>
                نعم. يتيح القانون البريطاني لغير المقيمين تأسيس شركة خاصة محدودة
                بالأسهم (<bdi dir="ltr">Private Limited Company</bdi>) وامتلاكها
                بنسبة كاملة، دون اشتراط جنسية بريطانية أو إقامة في المملكة
                المتحدة.
              </Text>
              <Text variant="body-md" muted>
                كل ما تحتاجه عنوان مكتب مسجَّل داخل بريطانيا، ومدير واحد على
                الأقل، واستكمال التحقق من الهوية لدى Companies House.
              </Text>
              <div className="flex flex-wrap gap-gutter-sm">
                <Button asChild variant="outline" size="sm">
                  <Link href={BLOG.iraq}>دليل التأسيس من العراق</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href={BLOG.cost}>تفاصيل التكلفة</Link>
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* 4. Ivory — Why UK Company */}
        <Section surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="لماذا شركة بريطانية؟"
              title="منصة موثوقة لأعمالك الدولية"
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "البرمجيات والخدمات الرقمية",
                  "قدّم منتجك لعملاء دوليين بهوية قانونية بريطانية يعرفها السوق ويثق بها.",
                ],
                [
                  "الاستشارات والخدمات المهنية",
                  "تعاقد مع شركات في أوروبا والخليج بعقود وفواتير صادرة عن شركة بريطانية.",
                ],
                [
                  "التجارة الإلكترونية",
                  "ابنِ علامتك التجارية على منصات البيع الدولية بكيان قانوني راسخ.",
                ],
                [
                  "شركة بريطانية للعراقيين",
                  "إطار قانوني واضح وسجل عام شفاف يعزّز ثقة الشركاء والعملاء بمشروعك.",
                ],
              ].map(([t, d]) => (
                <Card key={t} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-title-md">{t}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {d}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. White — Required Documents */}
        <Section id="documents" surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="المستندات المطلوبة"
              title="جهّز مستنداتك قبل الدفع بثقة"
            />
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              <Card variant="ivory">
                <CardHeader>
                  <Badge variant="forest" className="w-fit">
                    إثبات الهوية
                  </Badge>
                  <CardTitle className="text-title-md">
                    جواز سفر ساري المفعول
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Text variant="body-sm" muted>
                    لكل مدير ومساهم رئيسي وكل شخص ذي سيطرة جوهرية.
                  </Text>
                </CardContent>
              </Card>
              <Card variant="ivory">
                <CardHeader>
                  <Badge variant="forest" className="w-fit">
                    إثبات عنوان السكن
                  </Badge>
                  <CardTitle className="text-title-md">
                    مستند حديث لا يتجاوز ثلاثة أشهر
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Text variant="body-sm" muted>
                    يجب أن يظهر فيه اسمك الكامل وعنوان سكنك الفعلي مطبوعَين
                    بوضوح، مثل فاتورة خدمات أو كشف حساب مصرفي.
                  </Text>
                </CardContent>
              </Card>
            </div>
            <Alert>
              <AlertTitle>
                إذا كانت فاتورتك أو كشف حسابك لا يتضمّن العنوان
              </AlertTitle>
              <AlertDescription className="flex flex-col gap-gutter-sm">
                <span>
                  ننصحك بالتواصل معنا قبل الدفع لنقيّم مستنداتك معك. قد يُنظر في
                  شهادة سكن رسمية مصدّقة أصولاً وفق موافقة جهة الامتثال.
                </span>
                <div>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={WHATSAPP_DOCS}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      تحقق من مستنداتك عبر واتساب
                    </a>
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* 6. Ivory — Packages */}
        <Section id="packages" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="باقات التأسيس"
              title="أسعار ثابتة وواضحة"
              description="تشمل الباقتان رسوم Companies House الحكومية (£100) وعنوان المكتب المسجَّل وعنوان خدمة المدير لمدة 12 شهراً."
            />
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
              {IRAQ_PACKAGES.map((p) => (
                <Card
                  key={p.latin}
                  variant={p.featured ? "selected" : "elevated"}
                  className="flex flex-col justify-between"
                >
                  <div>
                    <CardHeader className="gap-gutter-xs border-b border-border pb-gutter-md">
                      <Badge
                        variant={p.featured ? "forest" : "ghost"}
                        className="w-fit"
                      >
                        {p.tag}
                      </Badge>
                      <CardTitle>
                        {p.name} ({p.latin})
                      </CardTitle>
                      <p className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                        <Price v={p.price} />
                      </p>
                      <CardDescription>
                        دفعة واحدة · شاملة رسوم Companies House
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-2.5 font-body text-body-sm">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check
                              strokeWidth={1.75}
                              className="mt-0.5 size-4 shrink-0 text-primary"
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                  <CardFooter>
                    <Button
                      asChild
                      variant={p.featured ? "default" : "outline"}
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>اختر باقة {p.name}</span>
                        <ArrowRight strokeWidth={1.75} />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 7. White — Steps */}
        <Section surface="white" divider>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHeader
              eyebrow="خطوات العمل"
              title="من الطلب إلى استلام وثائق الشركة"
            />
            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
              {POST_PURCHASE_STEPS.map(([num, title, desc]) => (
                <Card key={num} variant="ivory" className="h-full">
                  <CardHeader className="gap-gutter-sm">
                    <Badge variant="ghost" className="w-fit font-mono tabular-nums">
                      {num}
                    </Badge>
                    <CardTitle className="text-title-md">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="body-sm" muted>
                      {desc}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 8. Ivory — Standalone Banking Help */}
        <Section surface="ivory" divider>
          <Card className="p-gutter-lg md:p-gutter-xl">
            <div className="flex flex-col items-start justify-between gap-gutter-lg md:flex-row md:items-center">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">خدمة مستقلة</span>
                <Heading as="h2" variant="headline-md">
                  المساعدة في تقديم طلب الحساب التجاري (<Price v={300} />)
                </Heading>
                <Text variant="body-sm" muted prose>
                  مخصّصة للشركات البريطانية القائمة التي تحتاج إلى تجهيز ملف طلب
                  واحد لدى مؤسسة مالية مناسبة. يخضع القرار النهائي للمؤسسة
                  المالية.
                </Text>
              </div>
              <Button asChild size="lg" className="shrink-0">
                <a
                  href={WHATSAPP_BANKING}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>اطلب الخدمة</span>
                </a>
              </Button>
            </div>
          </Card>
        </Section>

        {/* 9. Shared Landing-Page Reviews Carousel */}
        <ReviewsSection surface="white" divider />

        {/* 10. Ivory — Standard FAQ */}
        <Section id="faq" surface="ivory" divider>
          <div className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]">
              <div className="flex flex-col gap-gutter-sm">
                <span className="eyebrow">الأسئلة الشائعة</span>
                <Heading as="h2" variant="headline-lg">
                  أسئلة شائعة للمؤسسين في العراق
                </Heading>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {FAQ_AR.map(([q, a], idx) => (
                  <AccordionItem key={q} value={`faq-${idx}`}>
                    <AccordionTrigger>{q}</AccordionTrigger>
                    <AccordionContent>{a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={WHATSAPP_FORMATION}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>اطرح سؤالك على فريقنا</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
            </div>
          </div>
        </Section>

        {/* 10.5. White — أدلة عملية للمؤسسين في العراق */}
        <RelatedGuidesSection
          surface="white"
          divider
          dir="rtl"
          guides={IRAQ_GUIDES}
          title="أدلة عملية للمؤسسين في العراق"
          description="مقالات واضحة حول تأسيس شركة بريطانية، التكاليف، الحسابات البنكية والتحقق من الهوية."
          viewAllLabel="عرض جميع الأدلة"
          readMoreLabel="اقرأ المقال"
          prevLabel="التمرير إلى السابق"
          nextLabel="التمرير إلى التالي"
        />

        {/* 11. Forest Closing CTA */}
        <Section surface="forest" divider className="py-16 md:py-24">
          <div className="flex flex-col items-center gap-gutter-md text-center">
            <span className="eyebrow">ابدأ الآن</span>
            <Heading as="h2" variant="headline-lg" className="max-w-2xl">
              هل أنت مستعد لتأسيس شركتك البريطانية من العراق؟
            </Heading>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-2">
              <Button asChild size="lg">
                <a href="#packages">
                  <span>اختر باقة التأسيس</span>
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={WHATSAPP_FORMATION}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle strokeWidth={1.75} />
                  <span>استشر فريقنا عبر واتساب</span>
                </a>
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
