import {
  RefundPolicyView,
  type RefundPolicyContent,
} from "../refund/refund-policy-view";
import { buildWhatsAppUrl } from "@/components/home/home-data";

const CONTENT: RefundPolicyContent = {
  isFr: true,
  homeHref: "/fr",
  homeLabel: "Accueil",
  termsHref: "/fr/terms",
  eyebrow: "Conforme au RGPD",
  title: "Politique de confidentialité",
  lastUpdated: "Dernière mise à jour : 2025",
  introParagraphs: [
    "Cette politique de confidentialité explique comment Seven Oak Prestige Ltd collecte, utilise, stocke et protège vos données personnelles conformément au RGPD britannique, à la loi sur la protection des données de 2018 et au RGPD de l'UE, le cas échéant.",
  ],
  backLabel: "Retour à l'accueil",
  termsButtonLabel: "Conditions générales",
  tocLabel: "Sommaire",
  highlights: [
    {
      value: "RGPD UK",
      label: "Conformité légale",
      detail:
        "Traitement conforme au RGPD britannique, au Data Protection Act 2018 et au RGPD de l'UE.",
      icon: "building",
    },
    {
      value: "5 ans",
      label: "Conservation minimale",
      detail:
        "Les données sont conservées au minimum 5 ans ou selon la durée légale requise.",
      icon: "clock",
    },
    {
      value: "Jamais",
      label: "Vendues à des tiers",
      detail:
        "Partagées uniquement avec les autorités, processeurs de paiement et partenaires de conformité.",
      icon: "percent",
    },
    {
      value: "18+",
      label: "Âge minimum",
      detail: "Nos services sont destinés aux personnes âgées de 18 ans ou plus.",
      icon: "card",
    },
  ],
  sections: [
    {
      id: "section-1",
      number: "01",
      title: "Introduction",
      paragraphs: [
        "Cette politique de confidentialité explique comment nous collectons, utilisons, stockons et protégeons vos données personnelles conformément au RGPD britannique, à la loi sur la protection des données de 2018 et au RGPD de l'UE, le cas échéant.",
      ],
    },
    {
      id: "section-2",
      number: "02",
      title: "Données que nous collectons",
      paragraphs: [
        "Nous pouvons collecter des informations personnelles et professionnelles, y compris des documents d'identification à des fins de conformité.",
      ],
    },
    {
      id: "section-3",
      number: "03",
      title: "Comment nous utilisons vos données",
      paragraphs: [
        "Vos données sont utilisées pour fournir des services, vérifier l'identité, traiter les paiements et améliorer notre site web.",
      ],
    },
    {
      id: "section-4",
      number: "04",
      title: "Base légale du traitement",
      paragraphs: [
        "Nous traitons les données sur la base de la nécessité du contrat, des obligations légales, des intérêts légitimes et du consentement.",
      ],
    },
    {
      id: "section-5",
      number: "05",
      title: "Partage des données",
      paragraphs: [
        "Nous pouvons partager des données avec les autorités, les processeurs de paiement et nos partenaires de conformité. Nous ne vendons jamais de données.",
      ],
    },
    {
      id: "section-6",
      number: "06",
      title: "Transferts internationaux",
      paragraphs: [
        "Les transferts de données en dehors du Royaume-Uni / de l'UE sont sécurisés et conformes au RGPD.",
      ],
    },
    {
      id: "section-7",
      number: "07",
      title: "Sécurité des données",
      paragraphs: [
        "Nous appliquons le chiffrement, des serveurs sécurisés et des contrôles d'accès.",
      ],
    },
    {
      id: "section-8",
      number: "08",
      title: "Conservation des données",
      paragraphs: [
        "Les données sont conservées pour un minimum de 5 ans ou tel que requis par la loi.",
      ],
    },
    {
      id: "section-9",
      number: "09",
      title: "Vos droits",
      paragraphs: [
        "Vous pouvez accéder, corriger, supprimer ou vous opposer au traitement de vos données.",
      ],
    },
    {
      id: "section-10",
      number: "10",
      title: "Cookies",
      paragraphs: [
        "Les cookies sont utilisés pour l'analyse et les fonctionnalités du site web. Si vous acceptez les cookies, nous chargeons également le widget de chat en direct tawk.to, qui utilise des cookies et traite les messages que vous envoyez ainsi que des informations de base sur le visiteur (page consultée et langue) afin d'assurer l'assistance client. Si vous refusez les cookies, le widget de chat n'est pas chargé.",
      ],
    },
    {
      id: "section-11",
      number: "11",
      title: "Âge minimum",
      paragraphs: [
        "Les services sont destinés aux personnes âgées de 18 ans ou plus.",
      ],
    },
    {
      id: "section-12",
      number: "12",
      title: "Modifications de cette politique",
      paragraphs: ["Les mises à jour seront publiées sur cette page."],
    },
  ],
  contact: {
    eyebrow: "Contact & droits",
    title: "Des questions sur cette politique de confidentialité ?",
    lead: "Contactez notre équipe londonienne pour accéder, corriger, supprimer ou vous opposer au traitement de vos données personnelles.",
    officeTitle: "Seven Oak Prestige Ltd",
    addressLines: ["124 City Road", "London EC1V 2NX", "Royaume-Uni"],
    phoneLabel: "Téléphone",
    phone: "+44 20 4578 0726",
    emailLabel: "E-mail",
    email: "contact@sevenoakprestige.com",
    subjectsTitle: "Objets d'e-mail recommandés",
    subjects: [
      { label: "Données", value: "Data Request" },
      { label: "Réclamations", value: "Complaint" },
    ],
    ctaEmailLabel: "Envoyer un e-mail",
    ctaWhatsAppLabel: "Écrire sur WhatsApp",
    whatsAppHref: buildWhatsAppUrl(
      "Bonjour l'équipe Seven Oak Prestige, j'ai une question sur votre politique de confidentialité."
    ),
    copyright: "© 2026 Seven Oak Prestige Ltd. Tous droits réservés.",
  },
};

export default function PrivacyPolicyFr() {
  return <RefundPolicyView content={CONTENT} />;
}
