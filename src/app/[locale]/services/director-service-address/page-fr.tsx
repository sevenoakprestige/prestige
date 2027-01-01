import {
  DirectorServiceAddressView,
  type DirectorServiceAddressContent,
} from "./director-service-address-view";

const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/7sYfZ9asU9DL1RP5xifw404";
const CONTACT_EMAIL = "contact@sevenoakprestige.com";
const WHATSAPP_BASE = "https://wa.me/447447488755";
const EMAIL_SUBJECT = "Demande d'adresse de service pour dirigeant — 35 £/an";
const MESSAGE_TEXT =
  "Bonjour Seven Oak Prestige, je souhaite commander le service d'adresse de service pour dirigeant (35 £/an). Merci de me confirmer l'adresse, l'usage autorisé, la gestion du courrier et les conditions d'entrée en relation avant le paiement. Je ne transmets pas de pièces d'identité dans ce premier message.";

const EMAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(MESSAGE_TEXT)}`;
const WHATSAPP_HREF = `${WHATSAPP_BASE}?text=${encodeURIComponent(MESSAGE_TEXT)}`;

const FAQS = [
  {
    q: "Qu'est-ce qu'une adresse de service pour dirigeant (director service address) ?",
    a: "C'est l'adresse publique de correspondance affichée pour un dirigeant sur le registre Companies House. Cette offre couvre uniquement l'usage dirigeant ; les rôles de secrétaire ou PSC doivent être confirmés séparément.",
  },
  {
    q: "Dois-je quand même déclarer mon adresse personnelle à Companies House ?",
    a: "Oui. Vous devez fournir séparément votre véritable adresse de résidence habituelle. Elle n'est normalement pas affichée publiquement, sous réserve des divulgations légales autorisées.",
  },
  {
    q: "Est-ce une garantie d'anonymat complet ?",
    a: "Non. Elle remplace votre domicile sur l'enregistrement public actuel du dirigeant, mais votre nom et les informations déclarables restent publics. Les anciens dépôts ne sont pas effacés automatiquement.",
  },
  {
    q: "Un dirigeant résidant hors du Royaume-Uni peut-il utiliser ce service ?",
    a: "Oui, sous réserve d'acceptation de votre dossier. Companies House accepte une adresse de service au Royaume-Uni ou à l'étranger. Nous confirmons l'adresse et la gestion du courrier par écrit avant paiement.",
  },
  {
    q: "Le siège social et l'adresse de dirigeant peuvent-ils être au même endroit ?",
    a: "Oui, avec une autorisation écrite pour les deux rôles. Il s'agit de services et de périmètres courrier distincts : souscrire à l'un n'inclut pas l'autre.",
  },
  {
    q: "Un seul abonnement couvre-t-il tous mes dirigeants ou sociétés ?",
    a: "Non. Le tarif de 35 £/an couvre un seul dirigeant. Indiquez-nous tous les dirigeants et sociétés à couvrir afin de confirmer les frais par écrit avant tout paiement.",
  },
  {
    q: "Puis-je modifier l'adresse d'un mandat déjà en cours ?",
    a: "Oui. Une fois autorisée, notifiez le changement de coordonnées du dirigeant à Companies House. Résilier un ancien service ne met pas à jour le registre automatiquement.",
  },
  {
    q: "Le changement supprime-t-il mon ancienne adresse des archives publiques ?",
    a: "Non, pas automatiquement. La suppression d'anciennes mentions nécessite une demande distincte auprès de Companies House selon ses critères d'éligibilité.",
  },
  {
    q: "Ce service masque-t-il les informations PSC ou fournit-il un prête-nom ?",
    a: "Non. Les obligations de déclaration des bénéficiaires effectifs (PSC) demeurent, et vous restez le dirigeant légal avec toutes vos responsabilités statutaires.",
  },
  {
    q: "Combien coûte une adresse de service pour dirigeant ?",
    a: "35 £/an pour un dirigeant, sans TVA. Les packs de création Prestige et Elite l'incluent pendant les 12 premiers mois.",
  },
];

const CONTENT: DirectorServiceAddressContent = {
  lang: "fr",
  url: "https://www.sevenoakprestige.com/fr/services/director-service-address",
  stripeUrl: STRIPE_CHECKOUT_URL,
  emailHref: EMAIL_HREF,
  whatsappHref: WHATSAPP_HREF,
  breadcrumbHome: "Accueil",
  breadcrumbServices: "Services",
  breadcrumbCurrent: "Adresse de service dirigeant",
  servicesHref: "/fr#services",
  homeHref: "/fr",
  termsHref: "/fr/terms",
  refundHref: "/fr/refund",
  registeredOfficeHref: "/fr/services/registered-office-service",
  virtualAddressHref: "/fr/services/virtual-business-address",
  directorAddressHref: "/fr/services/director-service-address",
  formationHref: "/fr/services/uk-company-formation-for-non-residents",
  idvHref: "/fr/services/companies-house-identity-verification",
  blogPrefix: "/fr/blog",
  eyebrow: "Services d'adresse · Conformité Companies House",
  h1: "Adresse de service dirigeant UK",
  h1Accent: "pour protéger votre domicile.",
  lead: "Utilisez une adresse autorisée à la place de votre domicile pour votre correspondance publique de dirigeant. Votre véritable adresse personnelle reste transmise séparément à Companies House et hors du registre public.",
  priceAmount: "35 £",
  priceSuffix: "par an · sans TVA",
  priceNote: "Adresse et gestion du courrier confirmées par écrit avant paiement.",
  ctaOrder: "Commander — 35 £/an",
  ctaWhatsApp: "Écrire sur WhatsApp",
  ctaEmail: "Nous écrire",
  orderDisclaimer:
    "Le paiement lance l'entrée en relation, sous réserve d'acceptation et de vérifications AML. L'adresse ne peut être utilisée qu'après confirmation écrite.",
  termsBefore: "Consultez nos",
  termsLink: "conditions générales",
  termsMid: "et notre",
  refundLink: "politique de remboursement",
  termsAfter: " avant paiement.",
  roleCardEyebrow: "Séparation des adresses",
  roleCardTitle: "Deux registres. Deux usages.",
  roleCardSub: "Pour dirigeants nouveaux ou en place, résidents UK ou non-résidents.",
  roleCompareCta: "Comparer les types d'adresses",
  diagramTitle: "Protection de la vie privée",
  diagramSub:
    "L'adresse de service gère la correspondance publique ; votre domicile reste sur un registre distinct à accès restreint.",
  diagramPublicLabel: "Registre public",
  diagramPublicTitle: "Adresse de service",
  diagramPublicDesc: "Affichée sur Companies House pour la correspondance du dirigeant.",
  diagramPrivateLabel: "Déclarée séparément",
  diagramPrivateTitle: "Adresse personnelle",
  diagramPrivateDesc: "Votre lieu de résidence — normalement non visible du public.",
  diagramFootnote:
    "Des exceptions de divulgation s'appliquent pour certaines autorités publiques et agences de crédit.",
  photoAlt:
    "Un dirigeant travaillant sereinement depuis chez lui avec une tablette et du courrier",
  photoCaption:
    "Séparez votre correspondance publique actuelle de votre domicile personnel.",
  practicalEyebrow: "La confidentialité en pratique",
  practicalTitle: "Ce qui change — et ce qui reste public",
  practicalChecks: [
    {
      title: "Correspondance publique, domicile privé",
      text: "Companies House publie l'adresse de service. Votre adresse personnelle est enregistrée séparément et n'est normalement pas publique, hors divulgations légales.",
    },
    {
      title: "Limites de la confidentialité",
      text: "Votre nom, vos mandats et vos participations déclarables restent publics. Les anciennes adresses personnelles ne sont pas supprimées sans demande dédiée.",
    },
    {
      title: "Des registres distincts à mettre à jour",
      text: "Modifier l'adresse du dirigeant ne modifie pas le siège social ni l'adresse PSC. Vérifiez chaque rôle où votre domicile apparaît.",
    },
    {
      title: "Une adresse, pas un prête-nom",
      text: "Il s'agit uniquement d'un service de correspondance. Vous restez le dirigeant effectif avec l'ensemble de vos obligations statutaires.",
    },
  ],
  guidanceTitle: "Guides officiels GOV.UK",
  guidanceLinks: [
    {
      label: "Retirer son domicile des registres publics",
      href: "https://www.gov.uk/guidance/removing-your-home-address-from-the-companies-house-register",
    },
    {
      label: "Dirigeants et secrétaires généraux",
      href: "https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries",
    },
    {
      label: "Informations personnelles sur le registre public",
      href: "https://www.gov.uk/guidance/your-personal-information-on-the-companies-house-register",
    },
    {
      label: "Signaler un changement de dirigeant",
      href: "https://www.gov.uk/make-changes-to-your-limited-company/directors-and-company-secretaries",
    },
  ],
  scopeEyebrow: "Périmètre du service",
  scopeTitle: "Une adresse publique pour votre mandat. Pas un prête-nom.",
  scopeIntro:
    "L'adresse de service dirigeant modifie le lieu d'envoi de votre correspondance sur le registre — elle ne change ni la propriété ni le contrôle.",
  includedTitle: "Ce que nous confirmons par écrit",
  receives: [
    {
      title: "Autorisation d'usage nominative",
      text: "Dirigeant désigné, société(s) couverte(s) et usage autorisé confirmés avant mise en place.",
    },
    {
      title: "Gestion définie du courrier",
      text: "Courriers de dirigeant couverts, modalités de notification et conditions éventuelles de numérisation ou réexpédition.",
    },
    {
      title: "Plan de mise à jour du registre",
      text: "Étapes claires pour actualiser Companies House sur un mandat existant ou une nouvelle nomination.",
    },
  ],
  excludedTitle: "Non inclus par défaut",
  excludes: [
    "Nomination d'un dirigeant prête-nom ou remplaçant",
    "Anonymat ou dispense de déclaration PSC",
    "Suppression automatique d'anciennes adresses archivées",
    "Siège social de la société ou courrier commercial général",
  ],
  excludedNote:
    "Votre devis écrit et votre contrat définissent le périmètre exact.",
  useCasesEyebrow: "Pour qui",
  useCasesTitle: "Pour les dirigeants effectifs, où que vous viviez",
  useCases: [
    {
      title: "Dirigeants travaillant à domicile",
      text: "Évitez d'exposer votre domicile sur l'enregistrement public actuel. Vérifiez s'il apparaît aussi comme siège social ou adresse PSC.",
    },
    {
      title: "Dirigeants non-résidents",
      text: "Companies House autorise une adresse UK ou étrangère. Choisissez une adresse britannique pour un traitement local clair de vos courriers officiels.",
    },
    {
      title: "Nouvelles nominations ou multi-mandats",
      text: "Partez sur des bases propres dès le premier jour. Confirmez une couverture dédiée pour chaque société dirigée.",
    },
  ],
  stepsEyebrow: "Comment ça marche",
  stepsTitle: "Quatre étapes jusqu'à l'activation",
  steps: [
    {
      title: "Identifier le mandat",
      text: "Précisez s'il s'agit d'une nouvelle nomination ou d'un mandat existant et indiquez le numéro de société. N'envoyez pas de pièce d'identité dans ce premier message.",
    },
    {
      title: "Confirmer le périmètre et le tarif",
      text: "Validation écrite du dirigeant désigné, des sociétés couvertes, du courrier, du tarif de 35 £/an et des conditions de renouvellement.",
    },
    {
      title: "Vérifier et mettre à jour",
      text: "Complétez la vérification de façon sécurisée. Une fois validé, déposez l'adresse de service et maintenez votre domicile sur le registre restreint.",
    },
    {
      title: "Suivre votre correspondance",
      text: "Gardez vos coordonnées à jour. En cas de départ, mettez à jour Companies House avant de clôturer le service.",
    },
  ],
  compareEyebrow: "Trois rôles. Aucune confusion.",
  compareTitle: "Quelle adresse vous faut-il vraiment ?",
  compareHeaders: {
    distinction: "Critère",
    ro: "Siège social",
    vba: "Adresse commerciale",
    dsa: "Adresse dirigeant",
  },
  compareRows: [
    {
      label: "Tarif annuel",
      ro: "59 £/an",
      vba: "150 £/an",
      dsa: "35 £/an",
      mono: true,
    },
    {
      label: "Rôle principal",
      ro: "Adresse légale officielle de la société",
      vba: "Adresse commerciale clients & fournisseurs",
      dsa: "Correspondance publique du dirigeant",
    },
    {
      label: "Courrier couvert",
      ro: "Courriers officiels de la société",
      vba: "Courrier commercial général",
      dsa: "Courrier officiel du dirigeant désigné",
    },
    {
      label: "Nature",
      ro: "Obligation légale",
      vba: "Service commercial",
      dsa: "Règle de divulgation dirigeant",
    },
  ],
  compareSpanLabel: "Numérisation / réexpédition",
  compareSpanText:
    "Confirmée par écrit dans votre contrat de service ; aucune promesse implicite.",
  compareFootnote:
    "Une même adresse peut remplir plusieurs rôles avec autorisation et contrats distincts.",
  faqTitle: "Questions sur l'adresse de dirigeant",
  faqCta: "Poser votre question",
  faqs: FAQS,
  relatedEyebrow: "Services complémentaires",
  relatedTitle: "Nouvelle société ou mandat existant ?",
  relatedCards: [
    {
      title: "Création d'une société UK",
      body: "Prestige inclut le siège social et l'adresse de dirigeant pendant 12 mois. Elite ajoute une adresse commerciale virtuelle pendant 12 mois.",
      cta: "Voir les packs de création",
      href: "/fr/services/uk-company-formation-for-non-residents",
    },
    {
      title: "Société UK existante",
      body: "Commande à la carte : siège social 59 £/an, adresse dirigeant 35 £/an, adresse commerciale 150 £/an. Ajoutez la vérification d'identité si besoin.",
      cta: "Vérification d'identité (74 £)",
      href: "/fr/services/companies-house-identity-verification",
    },
  ],
  relatedLinksLabel: "Services et guides associés",
  relatedLinks: [
    { label: "Siège social (59 £/an)", href: "/fr/services/registered-office-service" },
    { label: "Adresse commerciale virtuelle (150 £/an)", href: "/fr/services/virtual-business-address" },
    {
      label: "Siège social vs adresse de dirigeant",
      href: "/fr/blog/registered-office-vs-director-service-address-uk",
    },
    {
      label: "Obligations du dirigeant non-résident",
      href: "/fr/blog/uk-company-director-duties-non-resident",
    },
    {
      label: "Créer une société UK sans adresse locale",
      href: "/fr/blog/uk-company-formation-without-uk-address",
    },
  ],
  closingEyebrow: "Confirmation avant paiement",
  closingTitle: "Gardez votre domicile hors du registre public",
  closingBody:
    "Indiquez-nous votre pays de résidence et votre numéro de société si elle existe déjà. Nous confirmons l'adresse, la gestion du courrier et les conditions avant tout engagement.",
  closingSecurityNote:
    "N'envoyez ni passeport ni pièce d'identité par WhatsApp ou premier e-mail. Demandez notre canal sécurisé.",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.sevenoakprestige.com/fr" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Adresse de service dirigeant",
            item: "https://www.sevenoakprestige.com/fr/services/director-service-address",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Adresse de service pour dirigeant au Royaume-Uni",
        description:
          "Adresse de service pour dirigeant UK — 35 £/an, sans TVA. Séparez votre correspondance publique de votre domicile personnel.",
        url: "https://www.sevenoakprestige.com/fr/services/director-service-address",
        provider: { "@type": "Organization", name: "Seven Oak Prestige Ltd" },
        areaServed: "GB",
        offers: {
          "@type": "Offer",
          price: "35",
          priceCurrency: "GBP",
          url: "https://www.sevenoakprestige.com/fr/services/director-service-address",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  },
};

export default function DirectorServiceAddressPageFr() {
  return <DirectorServiceAddressView content={CONTENT} />;
}
