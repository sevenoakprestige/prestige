import {
  RefundPolicyView,
  type RefundPolicyContent,
} from "./refund-policy-view";
import { buildWhatsAppUrl } from "@/components/home/home-data";

const CONTENT: RefundPolicyContent = {
  isFr: true,
  homeHref: "/fr",
  homeLabel: "Accueil",
  termsHref: "/fr/terms",
  eyebrow: "Politique légale",
  title: "Politique de remboursement et d'annulation",
  lastUpdated: "Dernière mise à jour : 12 août 2026",
  introParagraphs: [
    "Cette politique de remboursement et d'annulation résume les circonstances dans lesquelles vous pouvez annuler les services achetés auprès de Seven Oak Prestige Ltd et quand un remboursement peut ou non être disponible.",
    "Elle doit être lue conjointement avec nos conditions générales, en particulier la section 8 – Remboursements et annulations. En cas de conflit, nos conditions générales s'appliquent, sous réserve des droits légaux impératifs.",
  ],
  backLabel: "Retour à l'accueil",
  termsButtonLabel: "Conditions générales",
  tocLabel: "Sommaire",
  highlights: [
    {
      value: "14 jours",
      label: "Délai de rétractation",
      detail:
        "Délai légal pour les achats à distance éligibles lorsque les travaux n'ont pas commencé.",
      icon: "clock",
    },
    {
      value: "5 %",
      label: "Frais de traitement",
      detail:
        "Déduits des remboursements contractuels ou discrétionnaires approuvés, lorsque la loi le permet.",
      icon: "percent",
    },
    {
      value: "100 £",
      label: "Frais Companies House",
      detail:
        "Frais officiels de constitution en ligne. Non remboursables une fois la demande déposée.",
      icon: "building",
    },
    {
      value: "5–14 j",
      label: "Délai de versement",
      detail:
        "Remboursements effectués sur le mode de paiement initial après approbation.",
      icon: "card",
    },
  ],
  sections: [
    {
      id: "section-1",
      number: "01",
      title: "Définitions",
      paragraphs: [
        "Sauf indication contraire, les mots et expressions utilisés dans cette politique ont la même signification que dans nos conditions générales.",
        "« Services » comprend la création de sociétés, les services de siège social, les services d'adresse commerciale, les services de conformité, l'administration d'entreprise, l'assistance bancaire et avec les fournisseurs de paiement, les services de conseil et tout autre produit ou service fourni par Seven Oak Prestige Ltd.",
      ],
    },
    {
      id: "section-2",
      number: "02",
      title: "Vos droits légaux",
      paragraphs: [
        "Rien dans cette politique ne supprime ou ne restreint les droits obligatoires dont vous disposez en vertu de la législation applicable en matière de consommation.",
        "Lorsque vous achetez des Services en tant que consommateur via notre site Web, par téléphone, par e-mail ou par toute autre méthode de vente à distance, vous pouvez avoir le droit légal d'annuler certains Services dans un délai de 14 jours calendaires à compter de la date de conclusion du contrat.",
        "Différentes règles peuvent s'appliquer lorsque :",
      ],
      bullets: [
        "vous nous demandez spécifiquement de commencer à fournir le Service pendant la période d'annulation ;",
        "les travaux ont déjà commencé ;",
        "le Service a été entièrement exécuté ;",
        "un Service sur mesure ou personnalisé a été fourni ;",
        "des frais gouvernementaux ou de tiers ont déjà été engagés ; ou",
        "une autre exception légale s'applique.",
      ],
    },
    {
      id: "section-3",
      number: "03",
      title: "Quand pouvez-vous annuler et recevoir un remboursement ?",
      subSections: [
        {
          heading: "3.1 Services dont l'exécution n'a pas commencé",
          paragraphs: [
            "Vous pouvez demander l'annulation d'un Service éligible dans les 14 jours calendaires suivant l'achat.",
            "Sous réserve de vos droits légaux, vous serez normalement éligible à un remboursement lorsque :",
          ],
          bullets: [
            "votre demande écrite d'annulation est reçue pendant la période d'annulation applicable ; et",
            "nous n'avons pas commencé à fournir ou à préparer le Service ; et",
            "nous n'avons engagé aucun coût gouvernemental, tiers ou externe lié à votre commande.",
          ],
        },
      ],
      afterParagraphs: [
        "Lorsqu'un remboursement contractuel ou discrétionnaire est approuvé, des frais de paiement et de traitement administratif de 5 % seront normalement déduits du montant remboursé, si la loi applicable le permet.",
        "Tout droit légal au remboursement sera traité conformément à la loi applicable sur la protection des consommateurs et ne sera pas réduit par des frais que nous ne sommes pas légalement autorisés à imposer.",
      ],
    },
    {
      id: "section-4",
      number: "04",
      title: "Services commencés pendant le délai de 14 jours",
      paragraphs: [
        "Beaucoup de nos services sont sensibles au temps. En nous demandant de commencer à fournir un Service immédiatement ou avant l'expiration de tout délai d'annulation légal, vous demandez expressément l'exécution anticipée du Service.",
        "Cela peut inclure, par exemple :",
      ],
      bullets: [
        "l'examen de vos documents ;",
        "la réalisation d'une évaluation consultative ;",
        "la réalisation de vérifications KYC ou de conformité ;",
        "la préparation d'une demande de création de société ;",
        "l'examen d'un site web ou d'un modèle économique ;",
        "la préparation d'une demande auprès d'une banque ou d'un prestataire de paiement ;",
        "la recherche de fournisseurs ;",
        "la préparation des documents justificatifs ;",
        "la programmation ou la réalisation de consultations ;",
        "la mise en place d'un service d'adresse ; ou",
        "la soumission d'informations à un tiers.",
      ],
      afterParagraphs: [
        "Si vous annulez par la suite après le début des travaux, nous pourrons déduire un montant raisonnable et proportionnel représentant les Services déjà fournis, ainsi que tous les frais non remboursables déjà engagés, si la loi le permet.",
        "Tout remboursement contractuel restant sera également soumis aux frais de traitement de 5 %, si la loi le permet.",
        "Si le Service a déjà été entièrement exécuté à la suite de votre demande expresse, votre droit légal d'annuler peut cesser si la loi applicable le permet.",
      ],
    },
    {
      id: "section-5",
      number: "05",
      title: "Services de création de sociétés",
      paragraphs: [
        "Vous pouvez demander l'annulation d'un service de création de société avant que la demande n'ait été soumise à la Companies House. Lorsque votre demande d'annulation est reçue dans les 14 jours calendaires suivant l'achat, que nous n'avons pas commencé à préparer l'incorporation et qu'aucun frais de tiers ou de vérification n'a été engagé, vous pourriez avoir droit à un remboursement.",
        "Si nous avons déjà commencé à préparer l'incorporation mais n'avons pas encore soumis la demande, tout remboursement peut être réduit pour tenir compte des travaux terminés, des coûts de vérification et des autres dépenses déjà engagées.",
        "Une fois que la demande de constitution a été soumise à la Companies House :",
      ],
      bullets: [
        "les frais de dépôt à la Companies House ne sont pas remboursables ;",
        "les frais de vérification d'identité ou de tiers déjà engagés ne sont pas remboursables ;",
        "les frais liés aux travaux déjà exécutés ne sont pas remboursables ; et",
        "un remboursement ne sera normalement pas disponible simplement parce que la demande est rejetée, interrogée ou retardée par la Companies House.",
      ],
      externalLink: {
        prefix:
          "Les frais d'incorporation en ligne standard de la Companies House sont actuellement de 100 £, bien que les frais gouvernementaux puissent changer de temps à autre.",
        label: "GOV.UK Companies House fees",
        href: "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees",
      },
      afterParagraphs: [
        "Si la Companies House demande une correction ou des informations supplémentaires, nous chercherons normalement à corriger ou à soumettre à nouveau la demande lorsque cela est raisonnablement possible plutôt que de considérer la demande comme annulée.",
      ],
    },
    {
      id: "section-6",
      number: "06",
      title: "Services d'adresse (siège social, dirigeant et commerciale)",
      paragraphs: [
        "Les services d'adresse impliquent la fourniture de services continus et l'engagement de ressources et de capacités dès la date de début de l'accord, généralement sur une base annuelle fixe ou un abonnement à durée déterminée.",
        "Vous pouvez demander l'annulation d'un service d'adresse à tout moment : le service ne sera pas renouvelé à l'expiration de son terme actuel.",
      ],
      bullets: [
        "les frais ne sont normalement pas remboursables, car le service, la capacité et les coûts administratifs ont déjà été alloués ;",
        "aucun remboursement au prorata n'est dû si vous choisissez de ne pas utiliser le service ou changez d'adresse avant la fin du terme ; et",
        "les frais de vérification d'identité associés ne sont pas remboursables une fois la vérification commencée.",
      ],
      afterParagraphs: [
        "Si, conformément à la loi applicable, un remboursement discrétionnaire ou légal est accordé, il pourra être soumis à des déductions pour les frais administratifs, les vérifications d'identité terminées et l'utilisation au prorata, ainsi qu'aux frais de traitement de 5 %.",
      ],
    },
    {
      id: "section-7",
      number: "07",
      title: "Assistance bancaire et fournisseurs de paiement",
      paragraphs: [
        "Si vous annulez un Service bancaire avant que nous ayons commencé un examen consultatif, la préparation d'un document ou l'introduction à une banque ou un fournisseur de paiement, vous pourriez avoir droit à un remboursement, sous réserve de nos frais de traitement de 5 % (si la loi le permet).",
        "L'approbation bancaire n'est pas garantie. Une fois que nous avons effectué une évaluation, préparé des documents ou soumis une demande, les frais associés ne sont normalement pas remboursables en cas de rejet, de délai ou de demande d'informations supplémentaires par l'institution.",
      ],
    },
    {
      id: "section-8",
      number: "08",
      title: "Vérification d'identité et conformité (KYC/AML)",
      paragraphs: [
        "Nous sommes légalement tenus d'effectuer des vérifications d'identité et de lutte contre le blanchiment d'argent (« AML ») sur nos clients et dirigeants. Nous pouvons suspendre ou annuler un service si :",
      ],
      bullets: [
        "vous ne fournissez pas de preuve d'identité ou justificatif de domicile acceptable dans le délai imparti ;",
        "vous échouez à nos vérifications de conformité internes ou à celles de tiers ;",
        "vous figurez sur une liste de sanctions ou une base réglementaire restreinte ; ou",
        "nous suspectons raisonnablement des activités illégales, frauduleuses ou non autorisées.",
      ],
      afterParagraphs: [
        "Nous nous réservons le droit de retenir un montant suffisant pour couvrir nos frais de conformité, de vérification d'identité, de tiers et administratifs encourus jusqu'à la résiliation.",
      ],
    },
    {
      id: "section-9",
      number: "09",
      title: "Services non remboursables",
      paragraphs: [
        "Sauf exigence légale contraire, les éléments suivants ne sont normalement pas remboursables :",
      ],
      bullets: [
        "frais Companies House, HMRC ou autres agences gouvernementales ;",
        "frais de vérification d'identité numérique déjà versés à nos partenaires ;",
        "frais payés à des prestataires tiers ou fournisseurs de logiciels ;",
        "services entièrement personnalisés ou sur mesure une fois le travail commencé ;",
        "consultations déjà tenues ou conseils déjà fournis ; et",
        "frais de renouvellement après expiration du délai d'annulation applicable.",
      ],
    },
    {
      id: "section-10",
      number: "10",
      title: "Frais et taux de change",
      bullets: [
        "Tout remboursement est normalement traité selon la même méthode et la même devise que le paiement initial.",
        "Les remboursements contractuels ou discrétionnaires peuvent être réduits des frais de passerelle (Stripe/PayPal) non remboursés ou des frais de traitement de 5 % (si la loi le permet).",
        "Les variations de taux de change ou frais bancaires internationaux restent à la charge du client, sauf obligation légale contraire.",
      ],
    },
    {
      id: "section-11",
      number: "11",
      title: "Comment demander une annulation et un remboursement",
      paragraphs: [
        "Veuillez nous contacter par e-mail à contact@sevenoakprestige.com en incluant :",
      ],
      bullets: [
        "votre nom complet et celui de votre entreprise ;",
        "la référence de commande, le numéro de facture ou l'identifiant du compte ;",
        "le détail des Services que vous souhaitez annuler ; et",
        "le motif de l'annulation (optionnel).",
      ],
      afterParagraphs: [
        "Nous examinerons votre demande sous 5 à 10 jours ouvrables. En cas d'approbation, le remboursement apparaît généralement sous 5 à 14 jours supplémentaires selon votre établissement bancaire.",
      ],
    },
  ],
  contact: {
    eyebrow: "Contact & demandes",
    title: "Des questions sur une annulation ou un remboursement ?",
    lead: "Envoyez-nous votre demande par écrit avec votre nom complet, le nom de votre société, le service concerné et votre numéro de commande.",
    officeTitle: "Seven Oak Prestige Ltd",
    addressLines: [
      "124 City Road",
      "London EC1V 2NX",
      "Royaume-Uni",
    ],
    phoneLabel: "Téléphone",
    phone: "+44 20 4578 0726",
    emailLabel: "E-mail",
    email: "contact@sevenoakprestige.com",
    subjectsTitle: "Objets d'e-mail recommandés",
    subjects: [
      { label: "Annulations", value: "Cancellation Request" },
      { label: "Réclamations", value: "Complaint" },
    ],
    ctaEmailLabel: "Envoyer un e-mail",
    ctaWhatsAppLabel: "Écrire sur WhatsApp",
    whatsAppHref: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai une question concernant une annulation ou un remboursement."
    ),
    copyright: "© 2026 Seven Oak Prestige Ltd. Tous droits réservés.",
  },
};

export default function RefundPolicyFr() {
  return <RefundPolicyView content={CONTENT} />;
}
