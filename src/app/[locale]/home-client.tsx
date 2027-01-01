'use client';

import * as React from 'react';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import {
    KeyFactsStrip,
    ReviewsSection,
} from '@/components/home/ReviewsAndFactsSection';
import { RelatedGuidesSection } from '@/components/home/RelatedGuidesSection';
import { PackagesSection } from '@/components/home/PackagesSection';
import { OakConfiguratorSection } from '@/components/home/OakConfiguratorSection';
import { GuidedOrderFlow } from '@/components/home/GuidedOrderFlow';
import {
    AccountingSection,
    ClosingBand,
    ComparisonSection,
    EnquirySection,
    FaqSection,
    GuaranteeSection,
    InternationalSection,
    WhatYouNeedSection,
} from '@/components/home/TrustAndDetailsSections';
import {
    cleanCompanyBaseName,
    type EntitySuffix,
    FATF_REGEX,
    FORMATION_PACKAGES,
    type NameCheckState,
    type PlanId,
} from '@/components/home/home-data';

import {
    evaluateCompanyNameCheck,
    type CompaniesHouseSearchItem,
} from '@/lib/company-name-match';
import { useTranslation } from '@/i18n/TranslationContext';

function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Home() {
    const { locale } = useTranslation();
    const isFr = locale === 'fr';
    const [companyName, setCompanyName] = React.useState('');
    const [entitySuffix, setEntitySuffix] = React.useState<EntitySuffix>('LTD');
    const [selectedPlan, setSelectedPlan] = React.useState<PlanId>('Prestige');
    const [country, setCountry] = React.useState('');
    const [step, setStep] = React.useState(0);
    const [nameCheck, setNameCheck] = React.useState<NameCheckState>({
        status: 'not_checked',
    });
    const seq = React.useRef(0);

    const isFatfCountry = FATF_REGEX.test(country);

    const resetCheck = () => {
        seq.current += 1;
        setNameCheck({ status: 'not_checked' });
    };

    const handleNameChange = (v: string) => {
        setCompanyName(v);
        resetCheck();
    };
    const handleSuffixChange = (v: EntitySuffix) => {
        setEntitySuffix(v);
        resetCheck();
    };

    const runNameCheck = React.useCallback(
        async (nameOverride?: string) => {
            const base = cleanCompanyBaseName(nameOverride ?? companyName);
            if (base.length < 2) {
                setNameCheck({
                    status: 'warn',
                    message: isFr
                        ? 'Veuillez saisir un nom de société d’au moins deux caractères.'
                        : 'Please enter a company name of at least two characters.',
                });
                return;
            }
            const query = `${base} ${entitySuffix}`;
            const my = ++seq.current;
            setNameCheck({ status: 'checking', query });
            try {
                const ctl = new AbortController();
                const timer = setTimeout(() => ctl.abort(), 8000);
                const res = await fetch(
                    `/api/check-company?name=${encodeURIComponent(query)}&restrictions=active-companies`,
                    { signal: ctl.signal }
                );
                clearTimeout(timer);
                if (!res.ok) throw new Error('bad status');
                const data = (await res.json()) as { items?: CompaniesHouseSearchItem[] };
                if (my !== seq.current) return;
                const check = evaluateCompanyNameCheck(query, data.items ?? []);
                if (check.taken && check.matchName) {
                    setNameCheck({ status: 'taken', query, matchName: check.matchName });
                } else {
                    setNameCheck({
                        status: 'clear',
                        query,
                        similar: check.similar,
                    });
                }
            } catch {
                if (my !== seq.current) return;
                setNameCheck({ status: 'unavailable', query });
            }
        },
        [companyName, entitySuffix, isFr]
    );

    const handleHeroSubmit = () => {
        scrollToId('oak-configurator');
        if (cleanCompanyBaseName(companyName).length >= 2) {
            window.setTimeout(() => void runNameCheck(), 500);
        }
    };

    const goToOrder = (plan: PlanId, atStep = 1) => {
        setSelectedPlan(plan);
        setStep(atStep);
        window.setTimeout(() => scrollToId('order-flow'), 50);
    };

    return (
        <div className="bg-background">
            <HeroSection
                companyName={companyName}
                onCompanyNameChange={handleNameChange}
                entitySuffix={entitySuffix}
                onEntitySuffixChange={handleSuffixChange}
                selectedPlan={selectedPlan}
                isFatfCountry={isFatfCountry}
                onSubmitNameSearch={handleHeroSubmit}
            />
            <KeyFactsStrip />
            <ReviewsSection />
            <PackagesSection
                onSelectPlanForOrder={(p) => goToOrder(p)}
                onSelectSubsidiaryEnquiry={() => scrollToId('enquiry')}
            />
            <OakConfiguratorSection
                companyName={companyName}
                onCompanyNameChange={handleNameChange}
                entitySuffix={entitySuffix}
                onEntitySuffixChange={handleSuffixChange}
                selectedPlan={selectedPlan}
                onSelectedPlanChange={setSelectedPlan}
                nameCheck={nameCheck}
                onRunNameCheck={() => void runNameCheck()}
                isFatfCountry={isFatfCountry}
                onProceedToOrder={(p) => goToOrder(p)}
            />
            <GuaranteeSection />
            <GuidedOrderFlow
                selectedPlan={selectedPlan}
                onSelectedPlanChange={setSelectedPlan}
                step={step}
                onStepChange={setStep}
                country={country}
                onCountryChange={setCountry}
                isFatfCountry={isFatfCountry}
                companyName={companyName}
                entitySuffix={entitySuffix}
                onSwitchToLtd={() => handleSuffixChange('LTD')}
                nameCheck={nameCheck}
            />
            <WhatYouNeedSection />
            <ComparisonSection onChoosePrestige={() => goToOrder('Prestige')} />
            <InternationalSection />
            <AccountingSection />
            <FaqSection />
            <RelatedGuidesSection surface="ivory" divider />
            <EnquirySection
                defaultPackage={`${selectedPlan} — £${FORMATION_PACKAGES[selectedPlan].price}`}
            />
            <ClosingBand />
            <Footer />
        </div>
    );
}
