import { Metadata } from 'next';
import HomeClient from './home-client';
import { HOME_FAQS, FORMATION_PACKAGES, PLAN_ORDER } from '@/components/home/home-data';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const isFr = locale === 'fr';

    const title = isFr
        ? "Création & Immatriculation de Société UK en Ligne | Seven Oak Prestige"
        : "UK Company Formation & Accounting | Seven Oak Prestige";

    const description = isFr
        ? "Créez une société britannique (UK Ltd) en ligne à partir de 199 £, frais de dépôt Companies House inclus. Siège social, adresse de service du dirigeant, vérification d'identité et préparation bancaire, avec examen par un conseiller avant soumission."
        : "Form your UK limited company online from £199, Companies House fee included, no VAT. For founders in the UK and abroad, with accounting, London addresses and banking help.";

    const url = isFr
        ? "https://www.sevenoakprestige.com/fr"
        : "https://www.sevenoakprestige.com/";

    return {
        title: { absolute: title },
        description,
        alternates: {
            canonical: url,
            languages: {
                en: "https://www.sevenoakprestige.com/",
                fr: "https://www.sevenoakprestige.com/fr",
                "x-default": "https://www.sevenoakprestige.com/",
            },
        },
        openGraph: {
            title,
            description,
            type: "website",
            url,
            locale: isFr ? "fr_FR" : "en_GB",
            images: [{ url: "/assets/logo/seven-oak-og.png", width: 1200, height: 630 }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/assets/logo/seven-oak-og.png"],
        },
    };
}

export default async function Page({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const isFr = locale === 'fr';
    const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    };
    const serviceLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: isFr ? 'Création de société au Royaume-Uni' : 'UK company formation',
        provider: { '@type': 'Organization', name: 'Seven Oak Prestige Ltd' },
        areaServed: 'Worldwide',
        offers: PLAN_ORDER.map((id) => ({
            '@type': 'Offer',
            name: `${id} formation package`,
            price: FORMATION_PACKAGES[id].price,
            priceCurrency: 'GBP',
        })),
    };
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
            />
            <HomeClient />
        </>
    );
}
