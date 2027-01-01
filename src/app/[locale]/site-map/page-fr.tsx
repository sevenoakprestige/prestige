import { SitemapView, type SitemapViewContent } from "./sitemap-view";

const CONTENT: SitemapViewContent = {
  homeHref: "/fr",
  homeLabel: "Accueil",
  backLabel: "Retour à l'accueil",
  eyebrow: "Répertoire",
  title: "Plan du site",
  lead: "Parcourez l'ensemble de nos services, guides par pays, ressources et pages légales.",
  pagesLabel: "Pages indexées",
  pageSingular: "page",
  pagePlural: "pages",
  xmlTitle: "Vous cherchez le plan du site XML ?",
  xmlDescription: "Pour les moteurs de recherche et robots d'indexation",
  sections: [
    {
      title: "Création & Structure",
      icon: "building",
      description:
        "Créez votre société UK Ltd, LLP, filiale ou acquérez une structure prête à l'emploi",
      links: [
        {
          name: "Création de société UK pour non-résidents",
          href: "/fr/services/uk-company-formation-for-non-residents",
          description:
            "Création à distance de UK Ltd, adresses à Londres et accompagnement dès 199 £",
        },
        {
          name: "Création de LLP britannique",
          href: "/fr/services/llp-formation",
          description:
            "Enregistrez un Limited Liability Partnership UK dès 199 £, frais inclus",
        },
        {
          name: "Filiale britannique (Subsidiary)",
          href: "/fr/services/uk-subsidiary-formation",
          description:
            "Filiale UK détenue à 100 % pour 599 £, adresse incluse",
        },
        {
          name: "Acheter une société sur étagère (Shelf)",
          href: "/fr/services/buy-shelf-company-uk",
          description:
            "Sociétés britanniques pré-constituées prêtes à transférer",
        },
        {
          name: "Directeur désigné (Nominee Director)",
          href: "/fr/services/uk-nominee-director-service",
          description: "Gouvernance locale et représentation professionnelle",
        },
      ],
    },
    {
      title: "Adresses & Siège social",
      icon: "mapPin",
      description: "Adresses britanniques officielles et commerciales",
      links: [
        {
          name: "Siège social (Registered Office)",
          href: "/fr/services/registered-office-service",
          description:
            "Adresse officielle à Londres pour Companies House & HMRC (59 £/an)",
        },
        {
          name: "Adresse de service du dirigeant",
          href: "/fr/services/director-service-address",
          description:
            "Protégez votre adresse personnelle sur le registre public (35 £/an)",
        },
        {
          name: "Adresse commerciale virtuelle",
          href: "/fr/services/virtual-business-address",
          description:
            "Adresse londonienne pour votre courrier commercial (150 £/an)",
        },
      ],
    },
    {
      title: "Fiscalité, TVA & Douanes",
      icon: "calculator",
      description: "Comptabilité annuelle, impôt sur les sociétés, TVA et douanes",
      links: [
        {
          name: "Comptabilité UK pour non-résidents",
          href: "/fr/services/uk-accounting-non-residents",
          description:
            "Comptes annuels, CT600, tenue comptable et TVA dès 699 £/an",
        },
        {
          name: "Immatriculation TVA UK",
          href: "/fr/services/vat-registration-uk",
          description: "Préparation, dépôt et accompagnement TVA HMRC",
        },
        {
          name: "Immatriculation EORI UK",
          href: "/fr/services/eori-registration-uk",
          description: "Numéro GB EORI pour vos importations et exportations",
        },
        {
          name: "TVA & EORI (sociétés étrangères)",
          href: "/fr/services/uk-vat-eori-registration-overseas-companies",
          description:
            "TVA NETP (499 £) et EORI (149 £) sans société UK — pack 599 £",
        },
        {
          name: "Codes tarifaires (HS)",
          href: "/fr/services/commodity-code-classification",
          description: "Classification douanière UK avec rapport écrit dès 79 £",
        },
      ],
    },
    {
      title: "Dépôts & Conformité",
      icon: "shield",
      description: "Obligations statutaires et enregistrements UK",
      links: [
        {
          name: "Vérification d'identité Companies House",
          href: "/fr/services/companies-house-identity-verification",
          description: "Vérification ACSP guidée et code personnel (74 £)",
        },
        {
          name: "Confirmation Statement (CS01)",
          href: "/fr/services/confirmation-statement",
          description: "Dépôt annuel CS01 pour 100 £, frais de 50 £ inclus",
        },
        {
          name: "Changement de nom (NM01)",
          href: "/fr/services/change-company-name",
          description:
            "Changez le nom de votre UK Ltd pour 100 £ tout compris",
        },
        {
          name: "Enregistrement ICO",
          href: "/fr/services/ico-registration",
          description:
            "Enregistrez votre société auprès de l'ICO pour 94 £ tout compris",
        },
        {
          name: "Dissolution de société (DS01)",
          href: "/fr/services/company-dissolution",
          description: "Radiation volontaire DS01 pour 199 £ tout compris",
        },
      ],
    },
    {
      title: "Création par pays",
      icon: "globe",
      description: "Guides adaptés aux fondateurs internationaux",
      links: [
        {
          name: "Vue d'ensemble des juridictions",
          href: "/fr/countries",
          description: "Sélectionnez votre pays de résidence",
        },
        {
          name: "Créer une société UK depuis la France",
          href: "/fr/countries/france/uk-company-formation",
          description: "Guide et offres dédiées aux fondateurs français",
        },
        {
          name: "Créer une société UK depuis l'Allemagne",
          href: "/fr/countries/germany/uk-company-formation",
          description: "Guide et offres pour les fondateurs allemands & GmbH",
        },
        {
          name: "Créer une société UK depuis l'Inde",
          href: "/fr/countries/india/uk-company-formation",
          description: "Guide à distance pour les fondateurs indiens",
        },
        {
          name: "Créer une société UK depuis l'Irak",
          href: "/fr/countries/iraq/uk-company-formation",
          description: "Guide et offres pour les fondateurs irakiens",
        },
      ],
    },
    {
      title: "Général",
      icon: "home",
      description: "Pages principales du site",
      links: [
        {
          name: "Accueil",
          href: "/fr",
          description: "Seven Oak Prestige — Services de société au Royaume-Uni",
        },
        {
          name: "À propos",
          href: "/fr/about",
          description: "Notre cabinet, nos standards et notre équipe à Londres",
        },
        {
          name: "Programme partenaires",
          href: "/fr/partners",
          description: "Partenariats de recommandation, revendeurs et marque blanche",
        },
        {
          name: "Contact",
          href: "/fr/contact",
          description: "Contactez notre équipe à Londres",
        },
        {
          name: "Consultation",
          href: "/fr/consultation",
          description: "Réserver une session de conseil stratégique privée",
        },
      ],
    },
    {
      title: "Mentions légales & Politiques",
      icon: "scale",
      description: "Conditions, confidentialité, sécurité & remboursements",
      links: [
        {
          name: "Conditions générales de vente",
          href: "/fr/terms",
          description: "Nos conditions générales de service",
        },
        {
          name: "Politique de confidentialité",
          href: "/fr/privacy",
          description: "Protection de vos données conformément au RGPD UK",
        },
        {
          name: "Politique de remboursement",
          href: "/fr/refund",
          description: "Nos conditions d'annulation et de remboursement",
        },
        {
          name: "Confiance & Sécurité",
          href: "/fr/security",
          description: "Sécurité des données, confidentialité et conformité ICO",
        },
      ],
    },
    {
      title: "Ressources & Guides",
      icon: "newspaper",
      description: "Guides, évaluations et articles",
      links: [
        {
          name: "Guides & ressources",
          href: "/fr/resources/guides",
          description: "Guides complets pour la création de société UK",
        },
        {
          name: "Évaluation de préparation bancaire",
          href: "/fr/resources/uk-business-banking-readiness-assessment",
          description: "Évaluez la préparation bancaire de votre entreprise",
        },
        {
          name: "Blog",
          href: "/blog",
          description: "Derniers articles et guides pratiques",
        },
      ],
    },
  ],
};

export default function SitemapPageFr() {
  return <SitemapView content={CONTENT} />;
}
