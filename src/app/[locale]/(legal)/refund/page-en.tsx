import {
  RefundPolicyView,
  type RefundPolicyContent,
} from "./refund-policy-view";
import { buildWhatsAppUrl } from "@/components/home/home-data";

const CONTENT: RefundPolicyContent = {
  isFr: false,
  homeHref: "/",
  homeLabel: "Home",
  termsHref: "/terms",
  eyebrow: "Legal Policy",
  title: "Refund & Cancellation Policy",
  lastUpdated: "Last updated: 12 August 2026",
  introParagraphs: [
    "This Refund & Cancellation Policy provides a summary of the circumstances in which you may cancel Services purchased from Seven Oak Prestige Ltd and when a refund may or may not be available.",
    "This Policy should be read together with our Terms and Conditions, particularly Section 8 – Refunds and Cancellation. Where there is any conflict, our Terms and Conditions apply, subject always to any statutory rights that cannot legally be excluded or restricted.",
  ],
  backLabel: "Back to Home",
  termsButtonLabel: "Terms & Conditions",
  tocLabel: "Policy contents",
  highlights: [
    {
      value: "14 days",
      label: "Cancellation window",
      detail:
        "Statutory cooling-off period for eligible consumer distance purchases where work has not started.",
      icon: "clock",
    },
    {
      value: "5%",
      label: "Processing fee",
      detail:
        "Applies to approved discretionary and contractual refunds where permitted by applicable law.",
      icon: "percent",
    },
    {
      value: "£100",
      label: "Companies House fee",
      detail:
        "Standard online incorporation fee. Non-refundable once your application has been submitted.",
      icon: "building",
    },
    {
      value: "Original",
      label: "Refund method",
      detail:
        "Approved refunds are returned via your original payment method unless agreed otherwise.",
      icon: "card",
    },
  ],
  sections: [
    {
      id: "section-1",
      number: "01",
      title: "Definitions",
      paragraphs: [
        "Unless otherwise stated, words and expressions used in this Policy have the same meaning as in our Terms and Conditions.",
        "“Services” includes company formation, registered office services, business address services, compliance services, corporate administration, banking and payment-provider assistance, advisory services and any other products or services supplied by Seven Oak Prestige Ltd.",
      ],
    },
    {
      id: "section-2",
      number: "02",
      title: "Your Statutory Rights",
      paragraphs: [
        "Nothing in this Policy removes or restricts any mandatory rights available to you under applicable consumer law.",
        "Where you purchase Services as a consumer through our website, telephone, email or another distance-selling method, you may have a statutory right to cancel certain Services within 14 calendar days from the date the contract is entered into.",
        "Different rules may apply where:",
      ],
      bullets: [
        "you specifically ask us to begin providing the Service during the cancellation period;",
        "work has already commenced;",
        "the Service has been fully performed;",
        "a bespoke or personalised Service has been supplied;",
        "government or third-party fees have already been incurred; or",
        "another statutory exception applies.",
      ],
    },
    {
      id: "section-3",
      number: "03",
      title: "When Can You Cancel and Receive a Refund?",
      subSections: [
        {
          heading: "3.1 Services where work has not started",
          paragraphs: [
            "You may request cancellation of an eligible Service within 14 calendar days of purchase.",
            "Subject to your statutory rights, you will normally be eligible for a refund where:",
          ],
          bullets: [
            "your written cancellation request is received within the applicable cancellation period; and",
            "we have not begun providing or preparing the Service; and",
            "we have not incurred any government, third-party or external costs in connection with your order.",
          ],
        },
      ],
      afterParagraphs: [
        "Where a contractual or discretionary refund is approved, a 5% payment and administrative processing fee will normally be deducted from the amount refunded, where permitted by applicable law.",
        "Any statutory refund entitlement will be handled in accordance with applicable consumer law and will not be reduced by a charge that we are not legally permitted to impose.",
      ],
    },
    {
      id: "section-4",
      number: "04",
      title: "Services Started During the 14-Day Cancellation Period",
      paragraphs: [
        "Many of our Services are time-sensitive. By asking us to begin providing a Service immediately or before expiry of any statutory cancellation period, you expressly request early performance of the Service.",
        "This may include, for example:",
      ],
      bullets: [
        "reviewing your documents;",
        "conducting an advisory assessment;",
        "carrying out KYC or compliance checks;",
        "preparing a company formation application;",
        "reviewing a website or business model;",
        "preparing an application for a bank or payment provider;",
        "conducting provider research;",
        "preparing supporting documentation;",
        "scheduling or conducting consultations;",
        "setting up an address service; or",
        "submitting information to a third party.",
      ],
      afterParagraphs: [
        "If you subsequently cancel after work has commenced, we may deduct a reasonable and proportionate amount representing the Services already provided, together with any non-refundable costs already incurred, where permitted by law.",
        "Any remaining contractual refund will also be subject to the 5% processing fee, where legally permitted.",
        "If the Service has already been fully performed following your express request for us to begin during the cancellation period, your statutory right to cancel may cease where permitted by applicable law.",
      ],
    },
    {
      id: "section-5",
      number: "05",
      title: "Company Formation Services",
      paragraphs: [
        "You may request cancellation of a company formation Service before the application has been submitted to Companies House. Where your cancellation request is received within 14 calendar days of purchase, we have not started preparing the incorporation, and no third-party or verification cost has been incurred, you may be eligible for a refund.",
        "If we have already started preparing the incorporation but have not yet submitted the application, any refund may be reduced to account for work completed, verification costs and other expenses already incurred.",
        "Once the company incorporation application has been submitted to Companies House, the company formation Service is considered substantially committed and:",
      ],
      bullets: [
        "the Companies House filing fee is non-refundable;",
        "identity-verification or third-party fees already incurred are non-refundable;",
        "fees relating to work already performed are non-refundable; and",
        "a refund will not normally be available merely because the application is rejected, queried or delayed by Companies House.",
      ],
      externalLink: {
        prefix:
          "The standard Companies House online incorporation fee is currently £100, although government fees may change from time to time.",
        label: "GOV.UK Companies House fees",
        href: "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees",
      },
      afterParagraphs: [
        "If Companies House requests a correction or additional information, we will normally seek to correct or resubmit the application where reasonably possible rather than treat the application as cancelled.",
      ],
    },
    {
      id: "section-6",
      number: "06",
      title:
        "Registered Office, Service Address & Virtual Business Address Services",
      paragraphs: [
        "You may request cancellation of an address Service within 14 calendar days of purchase. You may be eligible for a refund where:",
      ],
      bullets: [
        "we have not started setting up the Service;",
        "our address has not been used or submitted to Companies House;",
        "our address has not been provided to a bank, payment provider, marketplace, customer or other third party; and",
        "we have not incurred third-party costs.",
      ],
      afterParagraphs: [
        "Where setup has already commenced, we may deduct the reasonable cost of work undertaken and any external costs already incurred.",
        "Where our address has already been used at Companies House or with another third party, cancellation will not become effective until you have removed or replaced our address wherever you are no longer entitled to use it.",
        "You remain responsible for any subscription or renewal fees that become due while our address continues to be used without authorisation. Where a contractual refund remains payable after permitted deductions, the 5% processing fee will apply.",
      ],
    },
    {
      id: "section-7",
      number: "07",
      title: "Banking, EMI and Payment-Provider Assistance",
      paragraphs: [
        "Fees paid for banking, EMI, merchant account or payment-provider assistance are for the advisory, preparation, assessment and application-support Services we provide. They are not fees for guaranteeing that a financial institution will approve an application.",
        "Our work may be considered to have commenced once we perform any substantive activity, including:",
      ],
      bullets: [
        "reviewing the client’s business;",
        "assessing banking or payment-provider eligibility;",
        "reviewing the website;",
        "reviewing documents;",
        "conducting compliance or banking-readiness assessments;",
        "researching suitable providers;",
        "preparing an application;",
        "providing application answers or recommendations;",
        "communicating with a provider;",
        "arranging or conducting meetings; or",
        "submitting an application.",
      ],
      subSections: [
        {
          heading: "Provider decisions and rejections",
          paragraphs: [
            "Once substantive work has commenced, any cancellation or refund will take into account the work already performed. Once an application has been submitted to a bank, electronic money institution, payment provider or other financial institution, the advisory Service will normally be considered substantially performed.",
            "A rejection by a bank, EMI, payment processor or other financial institution does not constitute a failure by Seven Oak Prestige Ltd to provide the Service and does not automatically entitle the Client to a refund. The same applies where:",
          ],
          bullets: [
            "additional information is requested;",
            "compliance checks take longer than expected;",
            "the provider changes its eligibility requirements;",
            "the application is placed under review;",
            "the provider does not disclose its reason for rejection;",
            "the applicant’s nationality or residency affects eligibility;",
            "the applicant’s industry or business model affects eligibility; or",
            "a provider subsequently suspends or closes an approved account.",
          ],
        },
      ],
      afterParagraphs: [
        "Where we agree to issue a discretionary refund, deductions may be made for work already completed and a 5% processing fee will apply where permitted by law.",
      ],
    },
    {
      id: "section-8",
      number: "08",
      title: "Advisory, Compliance and Bespoke Services",
      paragraphs: [
        "Our advisory and bespoke Services frequently involve work beginning shortly after purchase. Examples include:",
      ],
      bullets: [
        "compliance reviews;",
        "banking-readiness reviews;",
        "business assessments;",
        "company structuring;",
        "VAT or EORI assistance;",
        "document preparation;",
        "website compliance reviews;",
        "consultations;",
        "corporate advisory;",
        "business plans;",
        "reports;",
        "research; and",
        "customised application support.",
      ],
      afterParagraphs: [
        "Where work has commenced, we may deduct a reasonable amount representing the proportion of the Service already performed. Where the Service has been substantially or fully delivered, no refund will normally be available except where required by law.",
      ],
    },
    {
      id: "section-9",
      number: "09",
      title: "Government and Third-Party Fees",
      paragraphs: [
        "The following are generally non-refundable once paid, incurred or committed:",
      ],
      bullets: [
        "Companies House filing fees;",
        "government filing charges;",
        "identity-verification fees;",
        "compliance-verification charges;",
        "registered office provider charges;",
        "courier and postage charges;",
        "certification or legalisation fees;",
        "telecommunications charges;",
        "payment-provider costs;",
        "external professional fees; and",
        "any other third-party costs incurred specifically for your order.",
      ],
      afterParagraphs: [
        "These amounts may therefore be deducted from any refund otherwise due.",
      ],
    },
    {
      id: "section-10",
      number: "10",
      title: "The 5% Refund Processing Fee",
      paragraphs: [
        "Except where prohibited by applicable law, all discretionary and contractual refunds processed by Seven Oak Prestige Ltd are subject to a 5% refund processing and administrative fee.",
        "The fee contributes towards payment-processing costs and administrative work involved in receiving, reconciling and reversing the transaction.",
      ],
      example: {
        title: "Illustrative calculation example",
        rows: [
          { label: "Eligible contractual refund", amount: "£500.00" },
          { label: "Processing fee (5%)", amount: "− £25.00" },
          { label: "Amount returned to you", amount: "£475.00", emphasis: true },
        ],
      },
      bullets: [
        "government fees;",
        "third-party charges;",
        "work already performed;",
        "bespoke work charges; and",
        "other amounts lawfully deductible under this Policy.",
      ],
      afterParagraphs: [
        "This processing fee is separate from the items listed above. Where applicable consumer legislation requires us to provide a refund without such a deduction, the statutory requirement will take precedence.",
      ],
    },
    {
      id: "section-11",
      number: "11",
      title: "When Can You Cancel Without Receiving a Refund?",
      paragraphs: [
        "You may cancel a Service at any time, but cancellation does not necessarily create a right to a refund. No refund will normally be available where:",
      ],
      bullets: [
        "the Service has already been fully performed;",
        "work has been substantially completed;",
        "a company formation application has already been submitted;",
        "a banking or payment-provider application has already been substantially prepared or submitted;",
        "government or third-party costs have already been incurred;",
        "you cancel after expiry of an applicable cancellation period and there is no contractual refund right;",
        "a subscription Service is cancelled only to prevent its next renewal;",
        "you fail to provide information reasonably required for us to continue the Service; or",
        "the Service has become impossible to complete because of your actions or omissions.",
      ],
    },
    {
      id: "section-12",
      number: "12",
      title: "Renewable and Subscription Services",
      paragraphs: [
        "Services such as registered office, service address, virtual business address, mail handling or other recurring Services may renew automatically where this was disclosed when purchased.",
        "You may request cancellation before your next renewal date in accordance with the notice requirements applicable to your Service.",
        "Cancellation prevents future renewals but does not normally entitle you to a refund for a current subscription period that has already commenced.",
        "Failure to use the Service does not constitute cancellation. Failure of a recurring payment does not constitute cancellation.",
      ],
    },
    {
      id: "section-13",
      number: "13",
      title: "When May We Cancel and Provide a Refund?",
      paragraphs: ["We may cancel an order or Service where:"],
      bullets: [
        "we cannot provide the Service;",
        "we identify a material pricing error;",
        "the Service has become unavailable;",
        "a necessary third-party provider is unable to provide the Service;",
        "a prolonged event outside our reasonable control makes performance impossible; or",
        "we determine before substantive work begins that we cannot accept the engagement.",
      ],
      afterParagraphs: [
        "Where we cancel for reasons unrelated to your conduct, we will normally refund amounts relating to Services not supplied. External costs already incurred may be deducted where legally permitted.",
        "Where the refund is being made solely because we are unable to provide the Service, we may waive the 5% processing fee at our discretion, and we will not apply the fee where doing so would conflict with your statutory rights.",
      ],
    },
    {
      id: "section-14",
      number: "14",
      title: "Compliance-Related Termination",
      paragraphs: [
        "We may immediately suspend or terminate a Service where continuing to provide it would expose Seven Oak Prestige Ltd, our staff or our service providers to legal, regulatory, sanctions, fraud, money-laundering, reputational or compliance risk.",
        "Depending upon the circumstances and the work already performed, we may provide a proportionate refund for the unused element of the Service.",
        "No refund will normally be provided for work already completed or external expenses already incurred.",
      ],
    },
    {
      id: "section-15",
      number: "15",
      title: "When May We Cancel Without a Refund?",
      paragraphs: [
        "Subject to applicable law, we may terminate a Service without providing a refund where the termination results from your material breach of our Terms and Conditions. This may include circumstances where:",
      ],
      bullets: [
        "you refuse or repeatedly fail to provide required KYC or identification documents;",
        "you provide forged, manipulated or fraudulent documents;",
        "information supplied by you is materially false or misleading;",
        "you conceal material information relevant to the Service;",
        "you engage in illegal or fraudulent activity;",
        "you use our Services for money laundering, sanctions evasion or other prohibited purposes;",
        "you abuse or threaten our staff or service providers;",
        "you knowingly provide false information to a bank, payment provider, Companies House or another authority;",
        "you use our address outside the scope authorised by us;",
        "you fail to remove our address after an address Service has terminated;",
        "you fail to provide information necessary to complete the Service within a reasonable deadline;",
        "your actions make completion of the Service impossible; or",
        "you otherwise materially breach our Terms and Conditions.",
      ],
      afterParagraphs: [
        "No refund will be provided for Services already performed or costs already incurred.",
      ],
    },
    {
      id: "section-16",
      number: "16",
      title: "Failure to Provide Information",
      paragraphs: [
        "We rely on clients supplying information and documentation promptly. Where we request information necessary to provide a Service and you fail to supply it within the deadline communicated to you, we may suspend or terminate the Service.",
        "Examples include failure to provide:",
      ],
      bullets: [
        "identification;",
        "proof of residential address;",
        "company information;",
        "Companies House authentication information;",
        "director or shareholder details;",
        "compliance information;",
        "supporting documents;",
        "source-of-funds evidence; or",
        "information required by a bank or payment provider.",
      ],
      afterParagraphs: [
        "Where we have already begun providing the Service, fees relating to work completed and costs incurred will not normally be refunded.",
      ],
    },
    {
      id: "section-17",
      number: "17",
      title: "Application Rejections",
      paragraphs: [
        "A rejection by a government authority or third-party provider does not automatically entitle you to a refund. This includes rejection by:",
      ],
      bullets: [
        "Companies House;",
        "HMRC;",
        "a bank;",
        "an electronic money institution;",
        "a merchant acquirer;",
        "a payment processor;",
        "an identity-verification provider; or",
        "another independent organisation.",
      ],
      afterParagraphs: [
        "Our obligation is to provide the Service purchased from Seven Oak Prestige Ltd with reasonable care and skill. We cannot guarantee the decisions of independent organisations.",
      ],
    },
    {
      id: "section-18",
      number: "18",
      title: "Chargebacks and Payment Disputes",
      paragraphs: [
        "You should contact us first if you believe a payment or refund is incorrect. Nothing in this Policy prevents you from exercising legitimate rights available through your bank or payment provider.",
        "However, initiating a chargeback does not automatically cancel a contract or remove your obligation to pay for Services properly supplied.",
        "Where a chargeback is demonstrably fraudulent, abusive or made after Services have been properly delivered, we reserve the right to provide evidence of the transaction and Services supplied to the relevant payment provider and to pursue amounts lawfully due.",
      ],
    },
    {
      id: "section-19",
      number: "19",
      title: "How to Send a Cancellation Request",
      paragraphs: [
        "Cancellation requests must be made in writing. The easiest method is by email to contact@sevenoakprestige.com using the subject line “Cancellation Request”. Your request should contain:",
      ],
      bullets: [
        "your full name;",
        "your company name, where applicable;",
        "the Service purchased;",
        "order or invoice number, where available;",
        "date of purchase; and",
        "confirmation that you wish to cancel.",
      ],
      afterParagraphs: [
        "We may request additional information to verify your identity or locate your order. A cancellation request is treated as received when it reaches our designated email system, subject to reasonable verification of the request.",
      ],
    },
    {
      id: "section-20",
      number: "20",
      title: "How Refunds Are Paid",
      paragraphs: [
        "Approved refunds will normally be made using the original method of payment unless another method is agreed or required. Refund processing times may depend on your bank, card issuer or payment provider. Where legally required, refunds will be issued within the applicable statutory timeframe.",
        "Contractual or discretionary refunds will be calculated after deducting, where applicable:",
      ],
      bullets: [
        "Services already performed;",
        "government fees;",
        "third-party costs;",
        "bespoke or customised work already completed; and",
        "the 5% refund processing fee, where legally permitted.",
      ],
    },
    {
      id: "section-21",
      number: "21",
      title: "Force Majeure",
      paragraphs: [
        "Neither party will be responsible for failure or delay caused by events genuinely outside its reasonable control. Where such an event prevents us from providing a material Service for a prolonged period, either party may be entitled to cancel the affected Service.",
        "Where appropriate, we will refund the proportion of fees relating to Services not provided, after accounting for any non-refundable costs already incurred.",
      ],
    },
  ],
  contact: {
    eyebrow: "Contact & Requests",
    title: "Questions about cancellations or refunds?",
    lead: "Send cancellation requests in writing with your full name, company name, service purchased, and order or invoice number.",
    officeTitle: "Seven Oak Prestige Ltd",
    addressLines: [
      "124 City Road",
      "London EC1V 2NX",
      "United Kingdom",
    ],
    phoneLabel: "Telephone",
    phone: "+44 20 4578 0726",
    emailLabel: "Email",
    email: "contact@sevenoakprestige.com",
    subjectsTitle: "Recommended email subject lines",
    subjects: [
      { label: "Cancellations", value: "Cancellation Request" },
      { label: "Complaints", value: "Complaint" },
    ],
    ctaEmailLabel: "Email our team",
    ctaWhatsAppLabel: "Message on WhatsApp",
    whatsAppHref: buildWhatsAppUrl(
      "Hello Seven Oak Prestige team, I have a question about a cancellation or refund."
    ),
    copyright: "© 2026 Seven Oak Prestige Ltd. All rights reserved.",
  },
};

export default function RefundPolicyEn() {
  return <RefundPolicyView content={CONTENT} />;
}
