// Navigation der Website: Utility-Bar, Hauptnavigation mit Dropdowns, Konto-Aktionen.
// Regel: Nur echte Ziele verlinken – Sprungmarken aus ANCHORS, Routen aus ROUTES.
// Neue Ziele zuerst in src/data/site.ts anlegen, dann hier referenzieren.
import type { Locale } from './landing/types';
import { ANCHORS, ROUTES, SITE_FLAGS, homeAnchor } from './site';

export interface NavLink {
  label: string;
  href: string;
  /** Kurze Zeile im Dropdown: sagt konkret, was auf der Zielseite folgt. */
  description?: string;
}

/** Linke Spalte eines Dropdowns: ein Satz zur Einordnung und ein Link zur Übersicht. */
export interface NavGroupIntro {
  text: string;
  link: NavLink;
}

/**
 * Hauptnavigationspunkt: direkter Link oder Gruppe mit Dropdown.
 * Gruppen-Einträge ohne Beschreibung, jeder mit eigenem Ziel (keine Dubletten zur Übersicht).
 */
export type NavItem =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'group'; label: string; intro: NavGroupIntro; items: NavLink[] };

export interface UtilityNotice {
  /** Volltext ab Desktop. */
  text: string;
  /** Kurzfassung für kleine Viewports. */
  short: string;
  cta: string;
  href: string;
}

export interface SiteNavigation {
  utility: {
    label: string;
    notice: UtilityNotice;
    links: NavLink[];
  };
  main: NavItem[];
  account: { signIn: NavLink; demo: NavLink };
  /** Beschriftung des Übersicht-Links im mobilen Menü bzw. Dropdown. */
  overviewLabel: string;
  /** Präfix der zugänglichen Dropdown-Beschriftung, z. B. „Untermenü“ → „Untermenü Plattform“. */
  submenuLabel: string;
  /** Überschrift der Service-Links im mobilen Menü. */
  serviceTitle: string;
}

const de: SiteNavigation = {
  utility: {
    label: 'Service-Navigation',
    notice: {
      text: 'EU-Batterieverordnung (EU) 2023/1542 · Stichtag 18.02.2027',
      short: 'Stichtag 18.02.2027',
      cta: 'Zum Readiness-Check',
      href: ROUTES.readinessCheck,
    },
    links: [
      { label: 'Dokumentation', href: ROUTES.ratgeber },
      { label: 'Sicherheit', href: ROUTES.security },
      { label: 'Kontakt', href: homeAnchor(ANCHORS.contact) },
    ],
  },
  main: [
    {
      kind: 'group',
      label: 'Plattform',
      intro: {
        text: 'So entstehen Batteriepässe aus Ihren vorhandenen Dokumenten.',
        link: { label: 'Plattform im Überblick', href: homeAnchor(ANCHORS.platform) },
      },
      items: [
        { label: 'Beispiel-Batteriepass ansehen', href: ROUTES.samplePass, description: 'Fertiger Pass, wie er nach dem QR-Scan erscheint' },
        { label: 'Daten automatisch aus PDFs erfassen', href: ROUTES.ingestion, description: 'Wie Werte aus Datenblättern übernommen werden' },
        { label: 'Fehlende Daten bei Zulieferern anfordern', href: homeAnchor(ANCHORS.supplier), description: 'Upload-Link ohne Konto für Ihre Lieferanten' },
        { label: 'Nutzen für Einkauf, QM und Geschäftsführung', href: homeAnchor(ANCHORS.roles), description: 'Was jede Abteilung konkret gewinnt' },
      ],
    },
    {
      kind: 'group',
      label: 'Standards',
      intro: {
        text: 'Welche Normen wir abbilden und wie Ihre Daten geschützt sind.',
        link: { label: 'Alle Standards', href: homeAnchor(ANCHORS.standards) },
      },
      items: [
        { label: 'Datenfluss vom Dokument zum QR-Code', href: homeAnchor(ANCHORS.architecture), description: 'Systemaufbau in drei Stufen' },
        { label: 'Sicherheit, Hosting und Dienstleister', href: ROUTES.security, description: 'Trust- & Security-Center' },
        { label: 'Vertrag zur Auftragsverarbeitung (AVV)', href: `${ROUTES.security}#avv`, description: 'Inhalte nach Art. 28 DSGVO' },
      ],
    },
    { kind: 'link', label: 'Branchen', href: homeAnchor(ANCHORS.industries) },
    { kind: 'link', label: 'Preise', href: ROUTES.pricing },
    { kind: 'link', label: 'Blog', href: ROUTES.blog },
    {
      kind: 'group',
      label: 'Unternehmen',
      intro: {
        text: 'Wer hinter DPP-Flash steht und wie Sie uns erreichen.',
        link: { label: 'Über uns', href: ROUTES.about },
      },
      items: [
        { label: 'Kontakt und Demo-Termin', href: homeAnchor(ANCHORS.contact), description: 'Formular, E-Mail, NDA auf Wunsch' },
        ...(SITE_FLAGS.showCareers
          ? [{ label: 'Karriere', href: ROUTES.careers, description: 'Aktuell keine offenen Stellen · Initiativbewerbung' }]
          : []),
        ...(SITE_FLAGS.showInvestors
          ? [{ label: 'Investoren', href: ROUTES.investors, description: 'Geschäftsmodell, Markt und Kontakt' }]
          : []),
        ...(SITE_FLAGS.showPartnerProgram
          ? [{ label: 'Partnerprogramm', href: ROUTES.partnerProgram, description: 'Kunden empfehlen und Provision erhalten' }]
          : []),
      ],
    },
  ],
  account: {
    signIn: { label: 'Anmelden', href: ROUTES.login },
    demo: { label: 'Demo anfragen', href: homeAnchor(ANCHORS.contact) },
  },
  overviewLabel: 'Überblick',
  submenuLabel: 'Untermenü',
  serviceTitle: 'Service',
};

const en: SiteNavigation = {
  utility: {
    label: 'Service navigation',
    notice: {
      text: 'EU Battery Regulation (EU) 2023/1542 · Deadline 18 Feb 2027',
      short: 'Deadline 18 Feb 2027',
      cta: 'Take the readiness check',
      href: ROUTES.readinessCheck,
    },
    links: [
      { label: 'Documentation', href: ROUTES.ratgeber },
      { label: 'Security', href: ROUTES.security },
      { label: 'Contact', href: homeAnchor(ANCHORS.contact, 'en') },
    ],
  },
  main: [
    {
      kind: 'group',
      label: 'Platform',
      intro: {
        text: 'How battery passports are created from the documents you already have.',
        link: { label: 'Platform overview', href: homeAnchor(ANCHORS.platform, 'en') },
      },
      items: [
        { label: 'View a sample battery passport', href: ROUTES.samplePass, description: 'Finished passport as shown after a QR scan' },
        { label: 'Capture data from PDFs automatically', href: ROUTES.ingestion, description: 'How values are taken from data sheets (German)' },
        { label: 'Request missing data from suppliers', href: homeAnchor(ANCHORS.supplier, 'en'), description: 'Upload link, no supplier account needed' },
        { label: 'Value for procurement, QM and management', href: homeAnchor(ANCHORS.roles, 'en'), description: 'What each department gains' },
      ],
    },
    {
      kind: 'group',
      label: 'Standards',
      intro: {
        text: 'Which standards we map and how your data is protected.',
        link: { label: 'All standards', href: homeAnchor(ANCHORS.standards, 'en') },
      },
      items: [
        { label: 'Data flow from document to QR code', href: homeAnchor(ANCHORS.architecture, 'en'), description: 'System architecture in three stages' },
        { label: 'Security, hosting and service providers', href: ROUTES.security, description: 'Trust & Security Center (German)' },
        { label: 'Data processing agreement (DPA)', href: `${ROUTES.security}#avv`, description: 'Contents under GDPR Art. 28 (German)' },
      ],
    },
    { kind: 'link', label: 'Industries', href: homeAnchor(ANCHORS.industries, 'en') },
    { kind: 'link', label: 'Pricing', href: ROUTES.pricing },
    { kind: 'link', label: 'Blog', href: ROUTES.blog },
    {
      kind: 'group',
      label: 'Company',
      intro: {
        text: 'Who is behind DPP-Flash and how to reach us.',
        link: { label: 'About us', href: ROUTES.about },
      },
      items: [
        { label: 'Contact and demo appointment', href: homeAnchor(ANCHORS.contact, 'en'), description: 'Form, email, NDA on request' },
        ...(SITE_FLAGS.showCareers
          ? [{ label: 'Careers', href: ROUTES.careers, description: 'No open positions · speculative applications (German)' }]
          : []),
        ...(SITE_FLAGS.showInvestors
          ? [{ label: 'Investors', href: ROUTES.investors, description: 'Business model, market and contact (German)' }]
          : []),
        ...(SITE_FLAGS.showPartnerProgram
          ? [{ label: 'Partner program', href: ROUTES.partnerProgram, description: 'Refer customers and earn commission (German)' }]
          : []),
      ],
    },
  ],
  account: {
    signIn: { label: 'Sign in', href: ROUTES.login },
    demo: { label: 'Request a demo', href: homeAnchor(ANCHORS.contact, 'en') },
  },
  overviewLabel: 'Overview',
  submenuLabel: 'Submenu',
  serviceTitle: 'Service',
};

const fr: SiteNavigation = {
  utility: {
    label: 'Navigation de service',
    notice: {
      text: 'Règlement européen sur les batteries (UE) 2023/1542 · Échéance 18/02/2027',
      short: 'Échéance 18/02/2027',
      cta: 'Faire le readiness check',
      href: ROUTES.readinessCheck,
    },
    links: [
      { label: 'Documentation', href: ROUTES.ratgeber },
      { label: 'Sécurité', href: ROUTES.security },
      { label: 'Contact', href: homeAnchor(ANCHORS.contact, 'fr') },
    ],
  },
  main: [
    {
      kind: 'group',
      label: 'Plateforme',
      intro: {
        text: 'Comment les passeports batterie naissent de vos documents existants.',
        link: { label: 'Aperçu de la plateforme', href: homeAnchor(ANCHORS.platform, 'fr') },
      },
      items: [
        { label: 'Voir un exemple de passeport batterie', href: ROUTES.samplePass, description: 'Passeport finalisé tel qu’affiché après le scan du QR code' },
        { label: 'Extraire automatiquement les données des PDF', href: ROUTES.ingestion, description: 'Comment les valeurs sont reprises des fiches techniques (en allemand)' },
        { label: 'Demander les données manquantes aux fournisseurs', href: homeAnchor(ANCHORS.supplier, 'fr'), description: 'Lien de téléversement, sans compte fournisseur' },
        { label: 'Bénéfices pour achats, qualité et direction', href: homeAnchor(ANCHORS.roles, 'fr'), description: 'Ce que chaque service y gagne' },
      ],
    },
    {
      kind: 'group',
      label: 'Normes',
      intro: {
        text: 'Les normes que nous couvrons et la protection de vos données.',
        link: { label: 'Toutes les normes', href: homeAnchor(ANCHORS.standards, 'fr') },
      },
      items: [
        { label: 'Flux de données du document au QR code', href: homeAnchor(ANCHORS.architecture, 'fr'), description: 'Architecture en trois étapes' },
        { label: 'Sécurité, hébergement et prestataires', href: ROUTES.security, description: 'Trust & Security Center (en allemand)' },
        { label: 'Contrat de sous-traitance (DPA)', href: `${ROUTES.security}#avv`, description: 'Contenu selon l’art. 28 RGPD (en allemand)' },
      ],
    },
    { kind: 'link', label: 'Secteurs', href: homeAnchor(ANCHORS.industries, 'fr') },
    { kind: 'link', label: 'Tarifs', href: ROUTES.pricing },
    { kind: 'link', label: 'Blog', href: ROUTES.blog },
    {
      kind: 'group',
      label: 'Entreprise',
      intro: {
        text: 'Qui se cache derrière DPP-Flash et comment nous joindre.',
        link: { label: 'À propos', href: ROUTES.about },
      },
      items: [
        { label: 'Contact et rendez-vous démo', href: homeAnchor(ANCHORS.contact, 'fr'), description: 'Formulaire, e-mail, NDA sur demande' },
        ...(SITE_FLAGS.showCareers
          ? [{ label: 'Carrières', href: ROUTES.careers, description: 'Aucun poste ouvert · candidatures spontanées (en allemand)' }]
          : []),
        ...(SITE_FLAGS.showInvestors
          ? [{ label: 'Investisseurs', href: ROUTES.investors, description: 'Modèle économique, marché et contact (en allemand)' }]
          : []),
        ...(SITE_FLAGS.showPartnerProgram
          ? [{ label: 'Programme partenaires', href: ROUTES.partnerProgram, description: 'Recommander des clients et percevoir une commission (en allemand)' }]
          : []),
      ],
    },
  ],
  account: {
    signIn: { label: 'Se connecter', href: ROUTES.login },
    demo: { label: 'Demander une démo', href: homeAnchor(ANCHORS.contact, 'fr') },
  },
  overviewLabel: 'Aperçu',
  submenuLabel: 'Sous-menu',
  serviceTitle: 'Service',
};

export const NAVIGATION: Record<Locale, SiteNavigation> = { de, en, fr };
