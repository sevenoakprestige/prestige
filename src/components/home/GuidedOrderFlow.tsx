"use client";

import * as React from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Globe,
  Loader2,
  Lock,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { Heading, Section, SectionHeader, Text } from "@/components/ds";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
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
import { Separator } from "@/components/ui/separator";
import { GuaranteeSealSvg } from "./FatfNotice";
import {
  ADDON_PRICES,
  BUSINESS_ACTIVITIES,
  buildWhatsAppUrl,
  CHECKOUT_WORKER_ENDPOINT,
  cleanCompanyBaseName,
  type EntitySuffix,
  formatGBP,
  FORMATION_PACKAGES,
  type NameCheckState,
  PLAN_ORDER,
  type PlanId,
} from "./home-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/i18n/TranslationContext";

type IdvRoute = "" | "seven" | "own";

export interface GuidedOrderFlowProps {
  selectedPlan: PlanId;
  onSelectedPlanChange: (plan: PlanId) => void;
  step: number;
  onStepChange: (step: number) => void;
  country: string;
  onCountryChange: (country: string) => void;
  isFatfCountry: boolean;
  companyName: string;
  entitySuffix: EntitySuffix;
  onSwitchToLtd: () => void;
  nameCheck: NameCheckState;
}

const PAYMENT_METHODS = [
  "Visa",
  "Mastercard",
  "American Express",
  "Apple Pay",
  "Google Pay",
  "Stripe",
] as const;

const ACTIVITY_LABELS_FR: Record<string, string> = {
  "Software / SaaS / IT": "Logiciels / SaaS / Informatique",
  "Consulting / professional services": "Conseil / services professionnels",
  "E-commerce / online retail": "E-commerce / vente en ligne",
  "Import / export / wholesale": "Import / export / commerce de gros",
  "Holding / investment company": "Holding / société d'investissement",
  "Other business activity": "Autre activité commerciale",
};

const PLAN_SUMMARY_FR: Record<PlanId, string> = {
  Starter: "Création, documents, rappels et vérification.",
  Prestige: "Starter + siège social et adresse de dirigeant (12 mois).",
  Elite:
    "Prestige + adresse virtuelle, vérification d'identité (1 dirigeant) et préparation bancaire.",
};

export function GuidedOrderFlow({
  selectedPlan,
  onSelectedPlanChange,
  step,
  onStepChange,
  country,
  onCountryChange,
  isFatfCountry,
  companyName,
  entitySuffix,
  onSwitchToLtd,
  nameCheck,
}: GuidedOrderFlowProps) {
  const { locale } = useTranslation();
  const isFr = locale === "fr";
  const [activity, setActivity] = React.useState<string>("");
  const [hasUkAddress, setHasUkAddress] = React.useState<"yes" | "no">("no");
  const [needsBankHelp, setNeedsBankHelp] = React.useState<"yes" | "no">("no");
  const [needsVirtualAddr, setNeedsVirtualAddr] = React.useState<"yes" | "no">(
    "no"
  );
  const [step1Error, setStep1Error] = React.useState<string>("");
  const [recommendationNote, setRecommendationNote] =
    React.useState<string>("");

  const [directors, setDirectors] = React.useState<number>(1);
  const [idvRoute, setIdvRoute] = React.useState<IdvRoute>("");
  const [idvError, setIdvError] = React.useState<boolean>(false);

  const [addAccounting, setAddAccounting] = React.useState<boolean>(false);
  const [addBanking, setAddBanking] = React.useState<boolean>(false);
  const [email, setEmail] = React.useState<string>("");
  const [llpConfirmed, setLlpConfirmed] = React.useState<boolean>(false);

  const [isPaying, setIsPaying] = React.useState<boolean>(false);
  const [payStatus, setPayStatus] = React.useState<string>("");
  const [whatsAppSentUrl, setWhatsAppSentUrl] = React.useState<string>("");

  // Restore cancelled or returning Stripe order state on mount
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = window.setTimeout(() => {
    const params = new URLSearchParams(window.location.search);
    const orderParam = params.get("order");
    if (orderParam === "cancelled") {
      try {
        const saved = JSON.parse(
          window.sessionStorage.getItem("sopOrder") || "null"
        );
        if (saved) {
          if (saved.p && FORMATION_PACKAGES[saved.p as PlanId]) {
            onSelectedPlanChange(saved.p as PlanId);
          }
          if (saved.d) setDirectors(Number(saved.d) || 1);
          if (saved.r) setIdvRoute(saved.r as IdvRoute);
          setAddAccounting(Boolean(saved.a));
          setAddBanking(Boolean(saved.b));
          if (saved.m) setEmail(String(saved.m));
        }
      } catch {
        // Ignore storage parse error
      }
      onStepChange(3);
      setPayStatus(
        isFr
          ? "Le paiement a été annulé — aucun montant n'a été débité. Votre sélection reste enregistrée ci-dessous dès que vous êtes prêt."
          : "Checkout was cancelled — nothing has been charged. Your selection is saved below whenever you are ready."
      );
    } else if (orderParam === "success") {
      onStepChange(3);
      setPayStatus(
        isFr
          ? "Merci — paiement reçu. Notre équipe client vérifiera votre commande et vous enverra votre lien d'intégration sécurisé par e-mail."
          : "Thank you — payment received. Our client team will verify your order and send your secure onboarding link by email."
      );
    }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [isFr, onSelectedPlanChange, onStepChange]);

  const pkg = FORMATION_PACKAGES[selectedPlan];
  const effectiveBankingAddon = selectedPlan !== "Elite" && addBanking;
  const idvPaidQty =
    idvRoute === "seven"
      ? selectedPlan === "Elite"
        ? Math.max(0, directors - 1)
        : directors
      : 0;

  const totalAmount =
    pkg.price +
    (addAccounting ? ADDON_PRICES.accounting : 0) +
    (effectiveBankingAddon ? ADDON_PRICES.banking : 0) +
    idvPaidQty * ADDON_PRICES.idv;

  const orderReference = [
    "SOP",
    selectedPlan.toUpperCase(),
    addAccounting ? "ACC" : "",
    effectiveBankingAddon ? "BNK" : "",
    idvPaidQty > 0 ? `IDV${idvPaidQty}` : "",
    idvRoute === "own" ? "OWNCODE" : "",
  ]
    .filter(Boolean)
    .join("-");

  const idvSummaryLabel = !idvRoute
    ? isFr
      ? "Vérification d'identité des dirigeants (à choisir à l'étape 3)"
      : "Director ID verification (choose at step 3)"
    : idvRoute === "own"
      ? isFr
        ? "Vérification d'identité des dirigeants (codes personnels existants)"
        : "Director ID verification (own personal codes)"
      : selectedPlan === "Elite"
        ? isFr
          ? `Vérification d'identité : 1 incluse${
              idvPaidQty > 0 ? ` + ${idvPaidQty} supplémentaire(s)` : ""
            }`
          : `ID verification: 1 included${
              idvPaidQty > 0 ? ` + ${idvPaidQty} additional` : ""
            }`
        : isFr
          ? `Vérification d'identité des dirigeants × ${idvPaidQty}`
          : `Director ID verification × ${idvPaidQty}`;

  const idvSummaryPrice = !idvRoute
    ? isFr
      ? "Requis"
      : "Required"
    : idvRoute === "own"
      ? "£0"
      : selectedPlan === "Elite" && idvPaidQty === 0
        ? isFr
          ? "Incluse"
          : "Included"
        : formatGBP(idvPaidQty * ADDON_PRICES.idv);

  const handleStep1Recommend = () => {
    if (!country.trim() || !activity) {
      setStep1Error(
        isFr
          ? "Veuillez indiquer votre pays de résidence et choisir votre activité principale."
          : "Please enter your country of residence and choose your main business activity."
      );
      return;
    }
    setStep1Error("");
    const rec: PlanId =
      needsBankHelp === "yes" || needsVirtualAddr === "yes"
        ? "Elite"
        : hasUkAddress === "yes"
          ? "Starter"
          : "Prestige";

    onSelectedPlanChange(rec);
    const reason = isFr
      ? rec === "Elite"
        ? "Vous avez indiqué avoir besoin d'une adresse commerciale virtuelle ou d'une aide à la préparation bancaire."
        : rec === "Prestige"
          ? "Vous avez indiqué avoir besoin de services d'adresse légale au Royaume-Uni."
          : "Vous disposez déjà d'une adresse britannique adaptée et n'avez pas besoin des services supplémentaires."
      : rec === "Elite"
        ? "You indicated that you need a virtual business address or banking-readiness support."
        : rec === "Prestige"
          ? "You indicated that you need UK statutory address services."
          : "You already have suitable UK address arrangements and do not need the additional services.";

    setRecommendationNote(
      isFr
        ? `Suggestion : ${rec} (£${FORMATION_PACKAGES[rec].price}). ${reason} Ceci est un conseil indicatif et ne constitue pas une décision d'éligibilité.`
        : `Suggested: ${rec} (£${FORMATION_PACKAGES[rec].price}). ${reason} This is guidance, not an eligibility decision.`
    );
    onStepChange(1);
  };

  const handleStep3Next = () => {
    if (!idvRoute) {
      setIdvError(true);
      return;
    }
    setIdvError(false);
    onStepChange(3);
  };

  const buildOrderWhatsAppMessage = (intent: "pay" | "question") => {
    const cleaned = cleanCompanyBaseName(companyName);
    const lines = isFr
      ? [
          intent === "pay"
            ? "Bonjour Seven Oak Prestige, je souhaite régler la création de ma société au Royaume-Uni maintenant."
            : "Bonjour l'équipe Seven Oak Prestige, j'ai une question avant de commander la création de ma société au Royaume-Uni.",
          `Référence : ${orderReference}`,
          `Nom de société : ${cleaned || "Pas encore décidé"} ${entitySuffix}`,
          `Forfait : ${selectedPlan} — £${pkg.price}`,
          `Dirigeants : ${directors}`,
          `Vérification d'identité : ${
            idvRoute === "own"
              ? "Les dirigeants disposent déjà de codes personnels"
              : idvRoute === "seven"
                ? selectedPlan === "Elite"
                  ? `1 incluse${idvPaidQty ? ` + ${idvPaidQty} × £74` : ""}`
                  : `${idvPaidQty} × £74`
                : "Pas encore choisie"
          }`,
          `Comptabilité Essentielle : ${addAccounting ? "Oui — £699/an" : "Non"}`,
          `Préparation bancaire & EMI : ${
            selectedPlan === "Elite"
              ? "Incluse dans Elite"
              : effectiveBankingAddon
                ? "Oui — £300"
                : "Non"
          }`,
          `Total actuel : ${formatGBP(totalAmount)}`,
          `E-mail : ${email.trim() || "Non renseigné"}`,
          intent === "pay"
            ? "Merci de m'envoyer le lien de paiement sécurisé."
            : "Ma question :",
        ]
      : [
          intent === "pay"
            ? "Hello Seven Oak Prestige, I would like to pay for my UK company formation now."
            : "Hello Seven Oak Prestige team, I have a question before ordering my UK company formation.",
          `Reference: ${orderReference}`,
          `Company name: ${cleaned || "Not decided yet"} ${entitySuffix}`,
          `Package: ${selectedPlan} — £${pkg.price}`,
          `Directors: ${directors}`,
          `ID verification: ${
            idvRoute === "own"
              ? "Directors already have personal codes"
              : idvRoute === "seven"
                ? selectedPlan === "Elite"
                  ? `1 included${idvPaidQty ? ` + ${idvPaidQty} × £74` : ""}`
                  : `${idvPaidQty} × £74`
                : "Not chosen yet"
          }`,
          `Essential Accounting: ${addAccounting ? "Yes — £699/year" : "No"}`,
          `Banking & EMI readiness: ${
            selectedPlan === "Elite"
              ? "Included in Elite"
              : effectiveBankingAddon
                ? "Yes — £300"
                : "No"
          }`,
          `Current total: ${formatGBP(totalAmount)}`,
          `Email: ${email.trim() || "Not provided"}`,
          intent === "pay" ? "Please send me the secure payment link." : "My question:",
        ];
    return buildWhatsAppUrl(lines.join("\n"));
  };

  const handlePayNow = async () => {
    setPayStatus("");

    if (entitySuffix === "LLP") {
      if (isFatfCountry) {
        setPayStatus(
          isFr
            ? "La structure LLP n'est pas disponible pour les résidents des pays inscrits sur les listes du GAFI. Veuillez passer à une LTD, ouverte aux fondateurs de tous les pays."
            : "An LLP is not available for residents of FATF-listed countries. Please switch to LTD, which is open to founders from every country."
        );
        return;
      }
      if (!llpConfirmed) {
        onStepChange(3);
        setPayStatus(
          isFr
            ? "Veuillez cocher la case de confirmation concernant les pays des membres de la LLP avant le paiement."
            : "Please confirm the LLP members’ countries checkbox before payment."
        );
        return;
      }
    }

    if (!idvRoute) {
      setIdvError(true);
      onStepChange(2);
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      onStepChange(3);
      setPayStatus(
        isFr
          ? "Veuillez saisir une adresse e-mail valide pour recevoir votre reçu."
          : "Please enter a valid email address for your receipt."
      );
      return;
    }

    try {
      window.sessionStorage.setItem(
        "sopOrder",
        JSON.stringify({
          p: selectedPlan,
          d: directors,
          r: idvRoute,
          a: addAccounting,
          b: effectiveBankingAddon,
          m: email.trim(),
        })
      );
    } catch {
      // Ignore storage write issues
    }

    setIsPaying(true);
    setPayStatus(
      isFr
        ? "Ouverture du paiement sécurisé Stripe…"
        : "Opening secure Stripe checkout…"
    );

    const nameCheckTag =
      nameCheck.status === "clear" || nameCheck.status === "taken"
        ? nameCheck.status
        : nameCheck.status === "unavailable"
          ? "unavailable"
          : "not_checked";

    try {
      const response = await fetch(CHECKOUT_WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: cleanCompanyBaseName(companyName),
          entity: entitySuffix,
          fatfConfirmed: entitySuffix === "LLP" && llpConfirmed,
          nameCheck: nameCheckTag,
          plan: selectedPlan,
          directors,
          idvRoute,
          accounting: addAccounting,
          banking: effectiveBankingAddon,
          email: email.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };

      if (response.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error(data.error || "Checkout unavailable");
    } catch {
      setIsPaying(false);
      setPayStatus(
        isFr
          ? "Le paiement sécurisé n'a pas pu s'ouvrir pour le moment. Veuillez réessayer ou demander un lien Stripe direct à notre équipe client sur WhatsApp ci-dessous."
          : "Secure checkout could not open right now. Please try again, or ask our client team on WhatsApp below to receive a direct Stripe link."
      );
    }
  };

  const handleAskOnWhatsApp = () => {
    const url = buildOrderWhatsAppMessage("question");
    setWhatsAppSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Section id="order-flow" surface="ivory" divider>
      <div className="flex flex-col gap-gutter-xl">
        <SectionHeader
          eyebrow={isFr ? "Votre création guidée" : "Your guided company setup"}
          title={
            isFr
              ? "Choisissez en toute confiance, démarrez avec clarté"
              : "Choose with confidence, start with clarity"
          }
          description={
            isFr
              ? "Un parcours simple et concret pour trouver le forfait adapté à votre situation. Des tarifs transparents, sans frais cachés et un vrai conseiller dès que vous en avez besoin."
              : "A short, practical route from your circumstances to the right formation package. Transparent pricing, no surprise extras and a real adviser when you need one."
          }
        />

        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left: 4-Step Interactive Wizard */}
          <Card variant="elevated" className="lg:col-span-7">
            <CardContent className="flex flex-col gap-gutter-lg p-gutter-lg">
              {/* Step Progress Bar */}
              <div className="flex flex-col gap-gutter-sm">
                <div
                  aria-label={
                    isFr ? "Progression de l'inscription" : "Setup step progress"
                  }
                  className="grid grid-cols-4 gap-gutter-xs"
                >
                  {[0, 1, 2, 3].map((idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (idx === 3 && !idvRoute) {
                          setIdvError(true);
                          onStepChange(2);
                          return;
                        }
                        onStepChange(idx);
                      }}
                      aria-label={
                        isFr
                          ? `Aller à l'étape ${idx + 1} sur 4`
                          : `Go to step ${idx + 1} of 4`
                      }
                      className={cn(
                        "h-1.5 rounded-full transition-colors duration-state-change",
                        idx <= step ? "bg-primary" : "bg-border"
                      )}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="forest">
                    {isFr ? `Étape ${step + 1} sur 4` : `Step ${step + 1} of 4`}
                  </Badge>
                  <span className="font-mono text-mono-sm tabular-nums text-muted-foreground">
                    {isFr ? "Réf" : "Ref"}: {orderReference}
                  </span>
                </div>
              </div>

              {/* STEP 1 OF 4 */}
              {step === 0 && (
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <Heading as="h3" variant="headline-sm">
                      {isFr
                        ? "Parlez-nous de votre projet"
                        : "Tell us about your setup"}
                    </Heading>
                    <Text variant="body-sm" muted className="mt-1">
                      {isFr
                        ? "Ces informations nous aident à vous recommander un forfait. Elles ne constituent pas une validation KYC formelle."
                        : "These details help us recommend a package. They do not constitute formal KYC approval."}
                    </Text>
                  </div>

                  <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                    <FormField
                      id="funnel-country"
                      label={
                        isFr ? "Pays de résidence" : "Country of residence"
                      }
                      required
                    >
                      <Input
                        id="funnel-country"
                        autoComplete="country-name"
                        maxLength={90}
                        placeholder={
                          isFr ? "France, Irak, Inde" : "France, Iraq, India"
                        }
                        value={country}
                        onChange={(e) => onCountryChange(e.target.value)}
                      />
                    </FormField>

                    <FormField
                      id="funnel-activity"
                      label={
                        isFr
                          ? "Activité commerciale principale"
                          : "Main business activity"
                      }
                      required
                    >
                      <Select value={activity} onValueChange={setActivity}>
                        <SelectTrigger id="funnel-activity">
                          <SelectValue
                            placeholder={
                              isFr
                                ? "Sélectionnez votre activité"
                                : "Select your activity"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {BUSINESS_ACTIVITIES.map((act) => (
                            <SelectItem key={act} value={act}>
                              {isFr ? (ACTIVITY_LABELS_FR[act] ?? act) : act}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>
                  </div>

                  {entitySuffix === "LLP" && isFatfCountry && (
                    <Alert variant="destructive">
                      <AlertCircle strokeWidth={1.75} />
                      <AlertDescription className="flex flex-wrap items-center gap-2">
                        <span>
                          {isFr
                            ? "Les LLP ne sont pas disponibles pour les résidents des pays inscrits sur les listes du GAFI. Passez à une LTD pour postuler depuis n'importe quel pays."
                            : "LLPs are not available for residents of FATF-listed countries. Switch to LTD to apply from any country."}
                        </span>
                        <Button
                          type="button"
                          size="sm"
                          onClick={onSwitchToLtd}
                        >
                          {isFr ? "Passer à LTD" : "Switch to LTD"}
                        </Button>
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* 3 Yes/No Qualification Questions */}
                  <YesNoQuestion
                    label={
                      isFr
                        ? "Disposez-vous déjà d'un siège social et d'une adresse de service de dirigeant éligibles au Royaume-Uni ?"
                        : "Do you already have an eligible UK registered office and director service address?"
                    }
                    yesLabel={isFr ? "Oui, les deux" : "Yes, both"}
                    noLabel={isFr ? "Non / pas sûr" : "No / not sure"}
                    value={hasUkAddress}
                    onChange={setHasUkAddress}
                  />

                  <YesNoQuestion
                    label={
                      isFr
                        ? "Souhaitez-vous de l'aide pour préparer une demande de compte bancaire professionnel ou de prestataire de paiement au Royaume-Uni ?"
                        : "Would you like help preparing a UK business banking or payment-provider application?"
                    }
                    yesLabel={isFr ? "Oui" : "Yes"}
                    noLabel={isFr ? "Non" : "No"}
                    value={needsBankHelp}
                    onChange={setNeedsBankHelp}
                  />

                  <YesNoQuestion
                    label={
                      isFr
                        ? "Avez-vous besoin d'une adresse commerciale virtuelle distincte ?"
                        : "Do you need a separate virtual business address?"
                    }
                    yesLabel={isFr ? "Oui" : "Yes"}
                    noLabel={isFr ? "Non" : "No"}
                    value={needsVirtualAddr}
                    onChange={setNeedsVirtualAddr}
                  />

                  {step1Error && (
                    <p
                      role="alert"
                      className="font-body text-body-sm text-destructive"
                    >
                      {step1Error}
                    </p>
                  )}

                  <div className="flex flex-col gap-gutter-sm pt-2">
                    <Button type="button" onClick={handleStep1Recommend}>
                      <span>
                        {isFr
                          ? "Voir ma recommandation"
                          : "See my recommendation"}
                      </span>
                      <ArrowRight strokeWidth={1.75} />
                    </Button>
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      className="self-start"
                      onClick={() => {
                        setRecommendationNote("");
                        onStepChange(1);
                      }}
                    >
                      {isFr
                        ? "Je sais déjà quel forfait je veux — passer cette étape"
                        : "I already know which package I want — skip this step"}
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2 OF 4 */}
              {step === 1 && (
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <Heading as="h3" variant="headline-sm">
                      {isFr
                        ? "Votre forfait de création"
                        : "Your formation package"}
                    </Heading>
                    <Text variant="body-sm" muted className="mt-1">
                      {isFr
                        ? "Choisissez l'option qui correspond à vos besoins réels. Vous pouvez conserver une formule inférieure si elle convient à votre situation."
                        : "Choose the option that meets your actual requirements. You can keep a lower package if it suits your setup."}
                    </Text>
                  </div>

                  {recommendationNote && (
                    <Alert variant="gold" className="py-3">
                      <AlertDescription className="text-foreground">
                        {recommendationNote}
                      </AlertDescription>
                    </Alert>
                  )}

                  <RadioGroup
                    value={selectedPlan}
                    onValueChange={(v) => onSelectedPlanChange(v as PlanId)}
                  >
                    {PLAN_ORDER.map((planId) => {
                      const p = FORMATION_PACKAGES[planId];
                      const active = selectedPlan === planId;
                      return (
                        <label
                          key={planId}
                          htmlFor={`plan-radio-${planId}`}
                          className={cn(
                            "flex cursor-pointer items-start gap-gutter-sm rounded-lg border p-gutter-md transition-colors duration-state-change",
                            active
                              ? "border-2 border-primary bg-card"
                              : "border-border bg-card hover:border-primary/50"
                          )}
                        >
                          <RadioGroupItem
                            id={`plan-radio-${planId}`}
                            value={planId}
                            className="mt-0.5"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-title text-title-md text-primary">
                                {p.name}
                              </span>
                              <span className="font-mono text-mono-md font-semibold tabular-nums text-primary">
                                £{p.price}
                              </span>
                            </div>
                            <p className="mt-1 font-body text-body-sm text-muted-foreground">
                              {isFr
                                ? PLAN_SUMMARY_FR[planId]
                                : p.shortFunnelSummary}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </RadioGroup>

                  {/* Contextual Upgrade Callout */}
                  <UpgradeCallout
                    selectedPlan={selectedPlan}
                    onUpgrade={(target) => onSelectedPlanChange(target)}
                    isFr={isFr}
                  />

                  <div className="flex items-center justify-between gap-gutter-sm pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onStepChange(0)}
                    >
                      <ArrowLeft strokeWidth={1.75} />
                      <span>{isFr ? "Retour" : "Back"}</span>
                    </Button>
                    <Button type="button" onClick={() => onStepChange(2)}>
                      <span>{isFr ? "Continuer" : "Continue"}</span>
                      <ArrowRight strokeWidth={1.75} />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3 OF 4 */}
              {step === 2 && (
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <Heading as="h3" variant="headline-sm">
                      {isFr
                        ? "Complétez la création de votre société"
                        : "Complete your company setup"}
                    </Heading>
                    <Text variant="body-sm" muted className="mt-1">
                      {isFr
                        ? "Une obligation légale pour chaque société. Vous pourrez ajouter des services optionnels dans votre panier à l'étape suivante."
                        : "One legal requirement for every company. You can add optional services in your basket next."}
                    </Text>
                  </div>

                  <div
                    className={cn(
                      "flex flex-col gap-gutter-md rounded-lg border-2 p-gutter-lg",
                      idvError
                        ? "border-destructive bg-destructive/5"
                        : "border-primary bg-card"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="forest">
                        {isFr
                          ? "Exigé par Companies House"
                          : "Required by Companies House"}
                      </Badge>
                      <span className="font-label text-label-sm text-muted-foreground">
                        {isFr
                          ? "Obligatoire depuis le 18 novembre 2025"
                          : "Mandatory since 18 November 2025"}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-headline text-headline-sm text-primary">
                        {isFr
                          ? "Vérification d'identité des dirigeants"
                          : "Director identity verification"}
                      </h4>
                      <Text variant="body-sm" muted className="mt-1">
                        {isFr
                          ? "Chaque dirigeant doit vérifier son identité avant que Companies House n'accepte une constitution. Sans le code personnel de chaque dirigeant, votre société ne peut pas être immatriculée."
                          : "Every director must verify their identity before Companies House will accept an incorporation. Without each director's personal code, your company cannot be formed."}
                      </Text>
                    </div>

                    <FormField
                      id="funnel-directors"
                      label={
                        isFr
                          ? "Combien de dirigeants comptera votre société ?"
                          : "How many directors will your company have?"
                      }
                    >
                      <Select
                        value={String(directors)}
                        onValueChange={(v) => setDirectors(Number(v) || 1)}
                      >
                        <SelectTrigger id="funnel-directors">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">
                            {isFr ? "1 dirigeant" : "1 director"}
                          </SelectItem>
                          <SelectItem value="2">
                            {isFr ? "2 dirigeants" : "2 directors"}
                          </SelectItem>
                          <SelectItem value="3">
                            {isFr ? "3 dirigeants" : "3 directors"}
                          </SelectItem>
                          <SelectItem value="4">
                            {isFr ? "4 dirigeants" : "4 directors"}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-foreground">
                        {isFr
                          ? "Comment vos dirigeants souhaitent-ils vérifier leur identité ?"
                          : "How will your directors verify?"}
                      </span>
                      <RadioGroup
                        value={idvRoute}
                        onValueChange={(v) => {
                          setIdvRoute(v as IdvRoute);
                          setIdvError(false);
                        }}
                      >
                        <label
                          htmlFor="idv-seven"
                          className={cn(
                            "flex cursor-pointer items-start gap-gutter-sm rounded-lg border p-gutter-md transition-colors duration-state-change",
                            idvRoute === "seven"
                              ? "border-2 border-primary bg-card"
                              : "border-border bg-card hover:border-primary/50"
                          )}
                        >
                          <RadioGroupItem
                            id="idv-seven"
                            value="seven"
                            className="mt-0.5"
                          />
                          <div className="flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-title text-label-lg text-primary">
                                {isFr
                                  ? "Seven Oak s'en charge pour moi"
                                  : "Seven Oak handles it for me"}
                              </span>
                              <Badge variant="forest">
                                {isFr ? "Recommandé" : "Recommended"}
                              </Badge>
                            </div>
                            <p className="font-mono text-mono-sm font-medium tabular-nums text-primary">
                              {isFr
                                ? selectedPlan === "Elite"
                                  ? directors > 1
                                    ? `Elite inclut 1 dirigeant · £74 par dirigeant supplémentaire (£${(directors - 1) * 74})`
                                    : "Inclus dans Elite pour votre dirigeant"
                                  : `£74 par dirigeant${
                                      directors > 1
                                        ? ` · £${directors * 74} pour ${directors} dirigeants`
                                        : ""
                                    }`
                                : selectedPlan === "Elite"
                                  ? directors > 1
                                    ? `Elite includes 1 director · £74 per additional director (£${(directors - 1) * 74})`
                                    : "Included in Elite for your director"
                                  : `£74 per director${
                                      directors > 1
                                        ? ` · £${directors * 74} for ${directors} directors`
                                        : ""
                                    }`}
                            </p>
                            <p className="font-body text-body-sm text-muted-foreground">
                              {isFr
                                ? "Nous coordonnons la vérification de chaque dirigeant via notre partenaire agréé de vérification d'identité, un ACSP enregistré auprès de Companies House. Une session en ligne sécurisée par dirigeant ; nous vous confirmons l'émission de chaque code personnel."
                                : "We coordinate each director's verification through our authorised identity-verification partner, a Companies House–registered ACSP. One secure online session per director; we confirm when each personal code is issued."}
                            </p>
                          </div>
                        </label>

                        <label
                          htmlFor="idv-own"
                          className={cn(
                            "flex cursor-pointer items-start gap-gutter-sm rounded-lg border p-gutter-md transition-colors duration-state-change",
                            idvRoute === "own"
                              ? "border-2 border-primary bg-card"
                              : "border-border bg-card hover:border-primary/50"
                          )}
                        >
                          <RadioGroupItem
                            id="idv-own"
                            value="own"
                            className="mt-0.5"
                          />
                          <div className="flex-1 space-y-1">
                            <span className="font-title text-label-lg text-primary">
                              {isFr
                                ? "Les dirigeants ont ou obtiendront leurs propres codes personnels"
                                : "Directors have or will obtain their own personal codes"}
                            </span>
                            <p className="font-mono text-mono-sm font-medium tabular-nums text-primary">
                              £0
                            </p>
                            <p className="font-body text-body-sm text-muted-foreground">
                              {isFr
                                ? "Fournissez le code personnel de chaque dirigeant avant l'immatriculation."
                                : "Provide each director's personal code before incorporation."}
                            </p>
                          </div>
                        </label>
                      </RadioGroup>
                    </div>

                    <div className="rounded-md border border-border bg-secondary px-gutter-md py-2.5 font-body text-label-sm text-muted-foreground">
                      {isFr
                        ? "Les dirigeants peuvent vérifier leur identité directement sur GOV.UK, ou nous pouvons coordonner la démarche via notre partenaire agréé. Dans les deux cas, le code personnel de chaque dirigeant est requis avant le dépôt."
                        : "Directors may verify independently through GOV.UK, or we coordinate it through our authorised partner. Either way, each director's personal code is needed before we file."}
                    </div>

                    {idvError && (
                      <p
                        role="alert"
                        className="font-label text-body-sm text-destructive"
                      >
                        {isFr
                          ? "Veuillez choisir comment vos dirigeants vérifieront leur identité. Companies House n'acceptera pas la constitution sans cette étape."
                          : "Please choose how your directors will verify their identity. Companies House will not accept the incorporation without it."}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-gutter-sm pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onStepChange(1)}
                    >
                      <ArrowLeft strokeWidth={1.75} />
                      <span>{isFr ? "Retour" : "Back"}</span>
                    </Button>
                    <Button type="button" onClick={handleStep3Next}>
                      <span>
                        {isFr ? "Vérifier mon panier" : "Review my basket"}
                      </span>
                      <ArrowRight strokeWidth={1.75} />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4 OF 4 */}
              {step === 3 && (
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <Heading as="h3" variant="headline-sm">
                      {isFr ? "Votre panier" : "Your basket"}
                    </Heading>
                    <Text variant="body-sm" muted className="mt-1">
                      {isFr
                        ? "Vérifiez les services sélectionnés et finalisez le paiement sécurisé avec Stripe."
                        : "Review your selected services and complete secure checkout with Stripe."}
                    </Text>
                  </div>

                  {/* Line-Item Summary Table */}
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{isFr ? "Service" : "Service"}</TableHead>
                        <TableHead className="text-right">
                          {isFr ? "Prix" : "Price"}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-label text-primary">
                          {isFr
                            ? `Forfait de création ${selectedPlan}`
                            : `${selectedPlan} formation package`}
                        </TableCell>
                        <TableCell numeric className="text-right font-semibold">
                          £{pkg.price}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>
                          {isFr
                            ? "Frais d'immatriculation Companies House (£100)"
                            : "Companies House incorporation fee (£100)"}
                        </TableCell>
                        <TableCell className="text-right font-label text-primary">
                          {isFr ? "Inclus" : "Included"}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>{idvSummaryLabel}</TableCell>
                        <TableCell
                          numeric={idvSummaryPrice.startsWith("£")}
                          className="text-right font-label text-primary"
                        >
                          {idvSummaryPrice}
                        </TableCell>
                      </TableRow>
                      {addAccounting && (
                        <TableRow>
                          <TableCell>
                            {isFr
                              ? "Comptabilité Essentielle (12 mois)"
                              : "Essential Accounting (12 months)"}
                          </TableCell>
                          <TableCell
                            numeric
                            className="text-right font-semibold"
                          >
                            £699
                          </TableCell>
                        </TableRow>
                      )}
                      {effectiveBankingAddon && (
                        <TableRow>
                          <TableCell>
                            {isFr
                              ? "Préparation bancaire & EMI"
                              : "Banking & EMI readiness"}
                          </TableCell>
                          <TableCell
                            numeric
                            className="text-right font-semibold"
                          >
                            £300
                          </TableCell>
                        </TableRow>
                      )}
                      <TableRow className="bg-secondary/70">
                        <TableCell>
                          <span className="block font-title text-label-lg text-primary">
                            {isFr ? "Total de la commande" : "Order total"}
                          </span>
                          <span className="font-body text-label-sm text-muted-foreground">
                            {isFr
                              ? "Sans TVA · paiement unique"
                              : "No VAT added · one payment"}
                          </span>
                        </TableCell>
                        <TableCell
                          numeric
                          className="text-right text-headline-sm font-semibold text-primary"
                        >
                          {formatGBP(totalAmount)}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>

                  {/* Non-Resident Reassurance Note (Lucide Globe replacing emoji) */}
                  <Alert variant="forest" className="py-3">
                    <Globe strokeWidth={1.75} />
                    <AlertDescription className="text-foreground">
                      <strong className="font-label text-primary">
                        {isFr
                          ? "Vous résidez hors du Royaume-Uni ?"
                          : "Live outside the UK?"}
                      </strong>{" "}
                      {isFr ? (
                        <>
                          Nous étudions les demandes de fondateurs de tous les
                          pays pour une société à responsabilité limitée (LTD),
                          sous réserve de nos vérifications KYC. Si nous ne
                          pouvons pas accepter votre dossier, vous bénéficiez
                          d&apos;un{" "}
                          <strong className="font-label text-primary">
                            remboursement intégral
                          </strong>
                          , sans frais administratifs.
                        </>
                      ) : (
                        <>
                          We consider founders from every country for a limited
                          company, subject to our KYC checks. If we cannot
                          accept your application, you get a{" "}
                          <strong className="font-label text-primary">
                            full refund
                          </strong>
                          , with no admin fee.
                        </>
                      )}
                    </AlertDescription>
                  </Alert>

                  {/* Optional Add-ons */}
                  <div className="space-y-3 pt-1">
                    <h4 className="font-title text-title-md text-primary">
                      {isFr
                        ? "Les clients ont aussi ajouté"
                        : "Customers also bought"}
                    </h4>

                    <label
                      htmlFor="addon-accounting"
                      className="flex cursor-pointer items-start gap-gutter-sm rounded-lg border border-border bg-card p-gutter-md transition-colors duration-state-change hover:border-primary/30"
                    >
                      <Checkbox
                        id="addon-accounting"
                        checked={addAccounting}
                        onCheckedChange={(v) => setAddAccounting(Boolean(v))}
                        className="mt-0.5"
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-title text-label-lg text-primary">
                            {isFr
                              ? "Comptabilité Essentielle"
                              : "Essential Accounting"}
                          </span>
                          <span className="font-mono text-mono-sm font-semibold tabular-nums text-primary">
                            {isFr ? "£699/an" : "£699/year"}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-muted-foreground">
                          {isFr
                            ? "Comptes annuels légaux, déclaration CT600, une déclaration de confirmation éligible incluant les frais de dépôt numérique standard, et coordination de fin d'exercice. Service annuel distinct."
                            : "Statutory annual accounts, CT600, one eligible Confirmation Statement including the standard digital filing fee, and year-end coordination. A separate annual service."}
                        </p>
                      </div>
                    </label>

                    {selectedPlan !== "Elite" && (
                      <label
                        htmlFor="addon-banking"
                        className="flex cursor-pointer items-start gap-gutter-sm rounded-lg border border-border bg-card p-gutter-md transition-colors duration-state-change hover:border-primary/30"
                      >
                        <Checkbox
                          id="addon-banking"
                          checked={addBanking}
                          onCheckedChange={(v) => setAddBanking(Boolean(v))}
                          className="mt-0.5"
                        />
                        <div className="flex-1 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-title text-label-lg text-primary">
                              {isFr
                                ? "Préparation bancaire & EMI"
                                : "Banking & EMI readiness"}
                            </span>
                            <span className="font-mono text-mono-sm font-semibold tabular-nums text-primary">
                              £300
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-muted-foreground">
                            {isFr
                              ? "Nous préparons votre profil d'entreprise, les justificatifs et la demande pour une banque ou un prestataire de paiement adapté. Les établissements décident de manière indépendante."
                              : "We prepare your business profile, supporting documents and application for a suitable bank or payment provider. Providers decide independently."}
                          </p>
                          <p className="font-body text-label-sm text-muted-foreground">
                            {isFr ? (
                              <>
                                Astuce : Elite inclut ce service, ainsi
                                qu&apos;une adresse commerciale virtuelle et une
                                aide à la vérification d&apos;identité, pour{" "}
                                <strong className="font-mono tabular-nums">
                                  {formatGBP(
                                    FORMATION_PACKAGES.Elite.price - pkg.price
                                  )}
                                </strong>{" "}
                                de plus que votre forfait actuel.{" "}
                              </>
                            ) : (
                              <>
                                Tip: Elite includes this, plus a virtual
                                business address and identity-verification help,
                                for{" "}
                                <strong className="font-mono tabular-nums">
                                  {formatGBP(
                                    FORMATION_PACKAGES.Elite.price - pkg.price
                                  )}
                                </strong>{" "}
                                more than your current package.{" "}
                              </>
                            )}
                            <Button
                              type="button"
                              variant="link"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault();
                                setAddBanking(false);
                                onSelectedPlanChange("Elite");
                              }}
                            >
                              {isFr
                                ? "Passer plutôt à Elite"
                                : "Switch to Elite instead"}
                            </Button>
                          </p>
                        </div>
                      </label>
                    )}
                  </div>

                  {/* Email Input */}
                  <FormField
                    id="funnel-email"
                    label={
                      isFr
                        ? "E-mail pour votre reçu et votre intégration"
                        : "Email for your receipt and onboarding"
                    }
                    hint={
                      isFr
                        ? "Votre reçu Stripe et votre lien d'intégration sécurisé seront envoyés à cette adresse."
                        : "Your Stripe receipt and secure onboarding link will be sent here."
                    }
                  >
                    <Input
                      id="funnel-email"
                      type="email"
                      autoComplete="email"
                      maxLength={160}
                      placeholder={
                        isFr ? "vous@exemple.com" : "you@example.com"
                      }
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormField>

                  {/* Conditional LLP FATF Checkbox */}
                  {entitySuffix === "LLP" && (
                    <label
                      htmlFor="llp-fatf-confirm"
                      className="flex cursor-pointer items-start gap-gutter-sm rounded-lg border border-primary bg-card p-gutter-md font-body text-body-sm text-foreground"
                    >
                      <Checkbox
                        id="llp-fatf-confirm"
                        checked={llpConfirmed}
                        onCheckedChange={(v) => setLlpConfirmed(Boolean(v))}
                        className="mt-0.5"
                      />
                      <span>
                        {isFr
                          ? "Je confirme qu'aucun membre de cette LLP n'est ressortissant ni résident d'un pays figurant sur la liste noire ou grise du GAFI. "
                          : "I confirm that no member of this LLP is a national of, or lives in, a country on the FATF black or grey list. "}
                        <a
                          href="#oak-configurator"
                          className="font-label text-primary underline underline-offset-4"
                        >
                          {isFr
                            ? "Consulter la liste du GAFI"
                            : "Review the FATF list"}
                        </a>
                      </span>
                    </label>
                  )}

                  {/* Checkout CTA & WhatsApp Option */}
                  <div className="flex flex-col gap-gutter-sm pt-2">
                    <Button
                      type="button"
                      size="lg"
                      onClick={handlePayNow}
                      disabled={isPaying}
                      className="w-full"
                    >
                      {isPaying ? (
                        <>
                          <Loader2
                            strokeWidth={1.75}
                            className="animate-spin"
                          />
                          <span>
                            {isFr
                              ? "Ouverture du paiement sécurisé…"
                              : "Opening secure checkout…"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Lock strokeWidth={1.75} />
                          <span>
                            {isFr ? "Payer " : "Pay "}
                            <span className="font-mono tabular-nums">
                              {formatGBP(totalAmount)}
                            </span>{" "}
                            {isFr ? "en toute sécurité" : "securely"}
                          </span>
                          <ArrowRight strokeWidth={1.75} />
                        </>
                      )}
                    </Button>

                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {PAYMENT_METHODS.map((method) => (
                        <Badge key={method} variant="ghost">
                          {method}
                        </Badge>
                      ))}
                    </div>

                    {payStatus && (
                      <Alert variant="gold" className="py-3">
                        <AlertDescription className="space-y-2 text-foreground">
                          <p>{payStatus}</p>
                          {!isPaying && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              asChild
                            >
                              <a
                                href={buildOrderWhatsAppMessage("pay")}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <CreditCard strokeWidth={1.75} />
                                <span>
                                  {isFr
                                    ? "Demander un lien de paiement Stripe direct sur WhatsApp"
                                    : "Request direct Stripe payment link on WhatsApp"}
                                </span>
                              </a>
                            </Button>
                          )}
                        </AlertDescription>
                      </Alert>
                    )}

                    <div className="flex items-center gap-gutter-sm py-1">
                      <Separator className="flex-1" />
                      <span className="font-label text-label-sm text-muted-foreground">
                        {isFr ? "ou" : "or"}
                      </span>
                      <Separator className="flex-1" />
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAskOnWhatsApp}
                      className="w-full"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      <span>
                        {isFr
                          ? "Poser une question à notre équipe sur WhatsApp"
                          : "Ask our client team on WhatsApp first"}
                      </span>
                    </Button>

                    {whatsAppSentUrl && (
                      <div className="rounded-md border border-border bg-secondary p-gutter-md font-body text-body-sm text-foreground">
                        {isFr
                          ? "Nous avons ouvert WhatsApp avec votre forfait sélectionné. S'il ne s'est pas ouvert automatiquement, "
                          : "We opened WhatsApp with your selected package. If it did not open automatically, "}
                        <a
                          href={whatsAppSentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-label text-primary underline underline-offset-4"
                        >
                          {isFr ? "ouvrir à nouveau WhatsApp" : "open WhatsApp again"}
                        </a>
                        .
                      </div>
                    )}
                  </div>

                  {/* What Happens Next */}
                  <div className="space-y-3 border-t border-border pt-gutter-md">
                    <h4 className="font-title text-title-md text-primary">
                      {isFr ? "Et ensuite ?" : "What happens next"}
                    </h4>
                    <ol className="space-y-3">
                      {(isFr
                        ? [
                            {
                              n: "01",
                              title: "Paiement",
                              desc: "Payez en toute sécurité avec Stripe. Votre reçu arrive immédiatement par e-mail.",
                            },
                            {
                              n: "02",
                              title: "KYC et vérification d'identité",
                              desc: "Notre équipe client vous envoie votre lien d'intégration sécurisé et guide chaque dirigeant lors de la vérification d'identité.",
                            },
                            {
                              n: "03",
                              title: "Société immatriculée",
                              desc: "La plupart des sociétés sont immatriculées sous 24 à 48 h après validation KYC, et vos documents vous sont envoyés par e-mail.",
                            },
                          ]
                        : [
                            {
                              n: "01",
                              title: "Checkout",
                              desc: "Pay securely with Stripe. Your receipt arrives by email straight away.",
                            },
                            {
                              n: "02",
                              title: "KYC and ID verification",
                              desc: "Our client team sends your secure onboarding link and guides each director through identity verification.",
                            },
                            {
                              n: "03",
                              title: "Company registered",
                              desc: "Most companies are incorporated within 24–48 hours of KYC validation, with your documents emailed to you.",
                            },
                          ]
                      ).map((item) => (
                        <li
                          key={item.n}
                          className="flex items-start gap-gutter-sm"
                        >
                          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-mono-sm font-medium text-primary">
                            {item.n}
                          </span>
                          <div>
                            <p className="font-label text-label-md text-primary">
                              {item.title}
                            </p>
                            <p className="font-body text-body-sm text-muted-foreground">
                              {item.desc}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <Text variant="label-sm" muted>
                    {isFr
                      ? "En payant, vous acceptez nos conditions générales. Votre société est constituée après vérification d'identité, de conformité et d'éligibilité — si nous ne pouvons pas accepter votre demande, vous recevez un remboursement intégral au titre de notre garantie satisfait ou remboursé. N'envoyez jamais de passeport ou de pièce d'identité via WhatsApp ; l'intégration sécurisée se fait séparément."
                      : "By paying you agree to our terms. Your company is formed after identity, compliance and eligibility checks — if we cannot accept your application, you receive a full refund under our money-back guarantee. Never send passports or identity documents over WhatsApp; secure onboarding follows separately."}
                  </Text>

                  <div className="pt-1">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onStepChange(2)}
                    >
                      <ArrowLeft strokeWidth={1.75} />
                      <span>{isFr ? "Retour" : "Back"}</span>
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Right: Sticky Live Transparent Quote Summary */}
          <aside
            aria-live="polite"
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <Card variant="elevated">
              <CardContent className="flex flex-col gap-gutter-md p-gutter-lg">
                <div>
                  <span className="eyebrow">
                    {isFr
                      ? "Votre devis transparent"
                      : "Your transparent quote"}
                  </span>
                  <Heading as="h3" variant="headline-sm" className="mt-1">
                    {isFr
                      ? `Votre ${entitySuffix === "LLP" ? "LLP" : "Ltd"} britannique, à votre mesure`
                      : `Your UK ${entitySuffix === "LLP" ? "LLP" : "Ltd"}, your way`}
                  </Heading>
                </div>

                <div className="space-y-2.5 border-y border-border py-gutter-md font-body text-body-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-foreground">
                      {isFr
                        ? `Création ${selectedPlan}`
                        : `${selectedPlan} formation`}
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-primary">
                      £{pkg.price}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">
                      {isFr
                        ? "Frais d'immatriculation Companies House"
                        : "Companies House incorporation fee"}
                    </span>
                    <span className="font-label text-primary">
                      {isFr ? "Inclus" : "Included"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">
                      {!idvRoute
                        ? isFr
                          ? "Vérification d'identité des dirigeants"
                          : "Director ID verification"
                        : idvSummaryLabel}
                    </span>
                    <span
                      className={cn(
                        "font-label",
                        !idvRoute
                          ? "text-destructive"
                          : idvSummaryPrice.startsWith("£")
                            ? "font-mono font-semibold tabular-nums text-primary"
                            : "text-primary"
                      )}
                    >
                      {!idvRoute
                        ? isFr
                          ? "À choisir à l'étape 3"
                          : "Choose at step 3"
                        : idvSummaryPrice}
                    </span>
                  </div>
                  {addAccounting && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-foreground">
                        {isFr
                          ? "Comptabilité Essentielle (annuelle)"
                          : "Essential Accounting (annual)"}
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-primary">
                        £699
                      </span>
                    </div>
                  )}
                  {effectiveBankingAddon && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-foreground">
                        {isFr
                          ? "Préparation bancaire & EMI"
                          : "Banking & EMI readiness"}
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-primary">
                        £300
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-title text-label-lg text-foreground">
                    {isFr
                      ? "Services initiaux sélectionnés"
                      : "Initial selected services"}
                  </span>
                  <span className="font-mono text-headline-md font-semibold tabular-nums text-primary">
                    {formatGBP(totalAmount)}
                  </span>
                </div>

                <Button
                  type="button"
                  size="lg"
                  onClick={handlePayNow}
                  disabled={isPaying}
                  className="w-full"
                >
                  <Lock strokeWidth={1.75} />
                  <span>
                    {isFr ? "Payer " : "Pay "}
                    <span className="font-mono tabular-nums">
                      {formatGBP(totalAmount)}
                    </span>{" "}
                    {isFr ? "en toute sécurité" : "securely"}
                  </span>
                </Button>

                <Text variant="label-sm" muted className="text-center">
                  {isFr
                    ? "Paiement sécurisé par Stripe · aucune donnée bancaire collectée sur cette page"
                    : "Secure checkout powered by Stripe · no card details collected on this page"}
                </Text>

                {/* Compact Guarantee Badge */}
                <div className="flex items-center gap-gutter-sm rounded-lg border border-border bg-secondary p-gutter-sm">
                  <GuaranteeSealSvg size={54} idPrefix="summary-seal" />
                  <div className="space-y-0.5">
                    <p className="font-title text-label-md text-primary">
                      {isFr
                        ? "Garantie satisfait ou remboursé"
                        : "Money-back guarantee"}
                    </p>
                    <p className="font-body text-label-sm text-muted-foreground">
                      {isFr
                        ? "Remboursement intégral si nous ne pouvons pas vous accepter après les vérifications de conformité, ou si vous annulez avant le dépôt. "
                        : "Full refund if we cannot accept you after compliance checks, or if you cancel before filing. "}
                      <a
                        href="#guarantee"
                        className="font-label text-primary underline-offset-4 hover:underline"
                      >
                        {isFr ? "Voir les conditions" : "See terms"}
                      </a>
                    </p>
                  </div>
                </div>

                <Text variant="label-sm" muted>
                  {isFr ? (
                    <>
                      La création est un tarif unique. La comptabilité
                      optionnelle est un service annuel distinct.
                      Renouvellements d&apos;adresse à partir de la 2e année, si
                      conservés : siège social £59, adresse de service de
                      dirigeant £35, adresse commerciale virtuelle £150.{" "}
                      <strong className="font-label text-foreground">
                        Pas de garantie d&apos;ouverture de compte bancaire :
                      </strong>{" "}
                      les prestataires décident de manière indépendante.
                    </>
                  ) : (
                    <>
                      Formation is a one-off fee. Optional accounting is a
                      separate annual service. Year-two address renewals, where
                      retained: registered office £59, director service address
                      £35, virtual business address £150.{" "}
                      <strong className="font-label text-foreground">
                        Not a bank-account guarantee:
                      </strong>{" "}
                      providers independently decide eligibility.
                    </>
                  )}
                </Text>

                <div className="flex flex-col gap-gutter-xs border-t border-border pt-gutter-md">
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={buildWhatsAppUrl(
                        isFr
                          ? "Bonjour Seven Oak Prestige, j'ai une question concernant vos forfaits de création. Réf : SOP-FUNNEL-HELP"
                          : "Hello Seven Oak Prestige, I have a question about your formation packages. Ref: SOP-FUNNEL-HELP"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle strokeWidth={1.75} />
                      <span>
                        {isFr
                          ? "Contacter notre équipe client sur WhatsApp"
                          : "Ask our client team on WhatsApp"}
                      </span>
                    </a>
                  </Button>
                  <a
                    href={buildWhatsAppUrl(
                      isFr
                        ? "Bonjour Seven Oak Prestige, je souhaiterais organiser un court appel au sujet de la création d'une société au Royaume-Uni. Mon créneau préféré est : Réf : SOP-FUNNEL-CALL"
                        : "Hello Seven Oak Prestige, I'd like to arrange a short call about forming a UK company. My preferred time is: Ref: SOP-FUNNEL-CALL"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 pt-1 font-label text-label-sm text-primary underline-offset-4 hover:underline"
                  >
                    <PhoneCall strokeWidth={1.75} className="size-3.5 text-primary" />
                    <span>
                      {isFr
                        ? "Vous préférez échanger ? Demandez un rappel"
                        : "Prefer to talk? Request a call back"}
                    </span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </Section>
  );
}

function YesNoQuestion({
  label,
  yesLabel,
  noLabel,
  value,
  onChange,
}: {
  label: string;
  yesLabel: string;
  noLabel: string;
  value: "yes" | "no";
  onChange: (value: "yes" | "no") => void;
}) {
  const baseId = React.useId();
  return (
    <div className="flex flex-col gap-gutter-xs">
      <span className="font-label text-label-md text-foreground">{label}</span>
      <RadioGroup
        value={value}
        onValueChange={(v) => onChange(v as "yes" | "no")}
        className="grid grid-cols-2 gap-gutter-sm"
      >
        {(
          [
            { val: "yes", text: yesLabel },
            { val: "no", text: noLabel },
          ] as const
        ).map((opt) => (
          <label
            key={opt.val}
            htmlFor={`${baseId}-${opt.val}`}
            className={cn(
              "flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md border px-gutter-md py-2 font-label text-label-md transition-colors duration-state-change",
              value === opt.val
                ? "border-2 border-primary bg-card text-primary"
                : "border-border bg-card text-foreground hover:border-primary/50"
            )}
          >
            <RadioGroupItem id={`${baseId}-${opt.val}`} value={opt.val} />
            <span>{opt.text}</span>
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}

function UpgradeCallout({
  selectedPlan,
  onUpgrade,
  isFr,
}: {
  selectedPlan: PlanId;
  onUpgrade: (target: PlanId) => void;
  isFr: boolean;
}) {
  if (selectedPlan === "Elite") {
    return (
      <div className="rounded-lg border border-primary/25 bg-primary-container/40 p-gutter-md">
        <p className="inline-flex items-center gap-1.5 font-title text-label-lg text-primary">
          <Check strokeWidth={1.75} className="size-4" />
          <span>
            {isFr ? "Meilleur rapport qualité-prix" : "Best value selected"}
          </span>
        </p>
        <p className="mt-1 font-body text-body-sm text-muted-foreground">
          {isFr
            ? "Elite ajoute une adresse commerciale virtuelle (£150/an), l'assistance à la vérification d'identité pour un dirigeant (£74) et la préparation bancaire & EMI (£300 seule). Soit £524 de services à nos tarifs publiés, pour £100 de plus que Prestige."
            : "Elite adds a virtual business address (£150/yr), identity-verification assistance for one director (£74) and banking & EMI readiness (£300 on its own). That is £524 of services at our published prices, for £100 more than Prestige."}
        </p>
      </div>
    );
  }

  if (selectedPlan === "Prestige") {
    return (
      <div className="flex flex-col gap-gutter-sm rounded-lg border border-primary/30 bg-secondary p-gutter-md">
        <p className="font-title text-label-lg text-primary">
          {isFr
            ? "Passez à Elite pour £100 de plus"
            : "Upgrade to Elite for £100 more"}
        </p>
        <ul className="space-y-1 font-body text-body-sm text-foreground">
          <li>
            {isFr
              ? "• Adresse commerciale virtuelle, 12 mois (valeur £150/an)"
              : "• Virtual business address, 12 months (£150/yr value)"}
          </li>
          <li>
            {isFr
              ? "• Assistance à la vérification d'identité, un dirigeant (valeur £74)"
              : "• Identity-verification assistance, one director (£74 value)"}
          </li>
          <li>
            {isFr
              ? "• Préparation de dossier bancaire & EMI (£300 seul)"
              : "• Banking & EMI readiness preparation (£300 on its own)"}
          </li>
        </ul>
        <p className="font-body text-label-sm text-muted-foreground">
          {isFr
            ? "£524 de services pour £100 supplémentaires. Idéal si vous avez besoin d'un compte bancaire ou de paiement professionnel au Royaume-Uni."
            : "£524 of services for an extra £100. Best if you need a UK business bank or payment account."}
        </p>
        <div>
          <Button
            type="button"
            size="sm"
            onClick={() => onUpgrade("Elite")}
          >
            <span>
              {isFr ? "Passer à Elite — £399" : "Upgrade to Elite — £399"}
            </span>
            <ArrowRight strokeWidth={1.75} />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-sm rounded-lg border border-primary/30 bg-secondary p-gutter-md">
      <p className="font-title text-label-lg text-primary">
        {isFr
          ? "Pas encore d'adresse au Royaume-Uni ? Prestige ajoute les deux pour £100 de plus"
          : "No UK address yet? Prestige adds both for £100 more"}
      </p>
      <ul className="space-y-1 font-body text-body-sm text-foreground">
        <li>
          {isFr
            ? "• Siège social à Londres, 12 mois (renouvellement £59/an)"
            : "• London registered office, 12 months (£59/yr renewal)"}
        </li>
        <li>
          {isFr
            ? "• Adresse de service de dirigeant, 12 mois (renouvellement £35/an)"
            : "• Director service address, 12 months (£35/yr renewal)"}
        </li>
      </ul>
      <p className="font-body text-label-sm text-muted-foreground">
        {isFr
          ? "Permet de ne pas afficher votre adresse personnelle sur le registre public. Restez sur Starter si vous disposez déjà d'adresses britanniques adaptées."
          : "Lets you keep your home address off the public register. Stay on Starter if you already have suitable UK addresses."}
      </p>
      <div>
        <Button
          type="button"
          size="sm"
          onClick={() => onUpgrade("Prestige")}
        >
          <span>
            {isFr ? "Passer à Prestige — £299" : "Upgrade to Prestige — £299"}
          </span>
          <ArrowRight strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}
