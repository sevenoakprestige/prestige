'use client';

import * as React from 'react';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import {
    KeyFactsStrip,
    ReviewsSection,
} from '@/components/home/ReviewsAndFactsSection';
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

interface CompaniesHouseItem {
    title?: string;
    company_status?: string;
}

const normalizeName = (s: string) =>
    s
        .toUpperCase()
        .replace(/\bLIMITED\b/g, 'LTD')
        .replace(/[^A-Z0-9 ]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Home() {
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
                    message: 'Please enter a company name of at least two characters.',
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
                    `/api/check-company?name=${encodeURIComponent(query)}`,
                    { signal: ctl.signal }
                );
                clearTimeout(timer);
                if (!res.ok) throw new Error('bad status');
                const data = (await res.json()) as { items?: CompaniesHouseItem[] };
                if (my !== seq.current) return;
                const items = data.items ?? [];
                const target = normalizeName(query);
                const exact = items.find(
                    (i) => i.title && normalizeName(i.title) === target
                );
                if (exact?.title) {
                    setNameCheck({ status: 'taken', query, matchName: exact.title });
                } else {
                    setNameCheck({
                        status: 'clear',
                        query,
                        similar: items
                            .map((i) => i.title)
                            .filter((t): t is string => Boolean(t))
                            .slice(0, 4),
                    });
                }
            } catch {
                if (my !== seq.current) return;
                setNameCheck({ status: 'unavailable', query });
            }
        },
        [companyName, entitySuffix]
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
            <EnquirySection
                defaultPackage={`${selectedPlan} — £${FORMATION_PACKAGES[selectedPlan].price}`}
            />
            <ClosingBand />
            <Footer />
        </div>
    );
}
