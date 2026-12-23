import { ANCHORS, CONTACT_CONFIG, ROUTES, SITE_FLAGS, homeAnchor } from '@/data/site';
import type { LandingContent } from './types';

export const fr: LandingContent = {
  locale: 'fr',
  meta: {
    title: 'DPP-Flash – Passeports numériques des batteries pour les PME industrielles',
    description:
      'Passeports numériques des batteries selon le règlement (UE) 2023/1542 pour les fabricants et importateurs de batteries LMT, VE et industrielles – structurés à partir de vos documents existants.',
  },
  header: {
    homeLabel: 'DPP-Flash – accueil',
    navLabel: 'Navigation principale',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    languageLabel: 'Choisir la langue',
  },

  hero: {
    normTag: 'Passeport batterie UE · Obligatoire dès le 18.02.2027',
    title: 'Des passeports batterie sans chaos de PDF ni ping-pong fournisseurs.',
    subline:
      'Démarrez tout de suite avec vos fiches techniques – ou connectez directement votre ERP via des connecteurs sur mesure. DPP-Flash extrait les valeurs obligatoires de façon vérifiable, demande automatiquement les données manquantes aux fournisseurs et produit votre passeport batterie UE prêt à imprimer.',
    primaryCta: 'Demander une démo',
    secondaryCta: 'Voir le passeport exemple',
    results: [
      'IA déterministe : chaque valeur sourcée, aucune donnée devinée',
      'Relance fournisseurs automatisée : combler les lacunes par lien – sans compte',
      'Au-delà des PDF : démarrage avec vos documents ou connexion ERP via connecteur sur mesure',
    ],
    console: {
      ariaLabel: 'Exemple de passeport batterie avec champs obligatoires, statut de validation et QR code',
      path: 'Passeports batterie / VoltStride 720',
      sampleBadge: 'Données d’exemple',
      inbox: {
        title: 'Boîte de réception des documents',
        fieldsLabel: 'champs',
        documents: [
          { name: 'FicheTechnique.pdf', kind: 'Fiche technique', fields: 14, status: 'extracted' },
          { name: 'RapportEssai.pdf', kind: 'Rapport d’essai UN 38.3', fields: 9, status: 'extracted' },
          { name: 'FDS.pdf', kind: 'Fiche de données de sécurité', fields: 4, status: 'review' },
          { name: 'PreuveFournisseur.pdf', kind: 'Preuve CO₂ du fabricant de cellules', fields: 0, status: 'requested' },
        ],
        statusLabels: { extracted: 'Extrait', review: 'En révision', requested: 'Demandé' },
      },
      pass: {
        title: 'Passeport batterie',
        product: 'VoltStride 720 · Batterie LMT',
        passId: 'DPP-DE-2027-48201',
        state: 'En révision',
        completenessLabel: 'Champs obligatoires',
        completed: 27,
        total: 31,
        fields: [
          { label: 'Catégorie de batterie', value: 'Batterie LMT', status: 'approved' },
          { label: 'Chimie de la batterie', value: 'Li-ion LFP', status: 'approved' },
          { label: 'Capacité nominale', value: '15 Ah', status: 'approved' },
          { label: 'Empreinte carbone', value: 'Preuve demandée', status: 'requested' },
          { label: 'Part de cobalt recyclé', value: 'Non fournie', status: 'missing' },
        ],
        statusLabels: { approved: 'Validé', uploaded: 'Téléversé', requested: 'Demandé', missing: 'Ouvert' },
      },
      audit: {
        title: 'Journal d’audit',
        entries: [
          { time: '14:32:08', text: 'Capacité nominale validée · M. Krämer' },
          { time: '14:29:51', text: 'Preuve CO₂ demandée au fournisseur' },
          { time: '14:12:03', text: '27 champs extraits de 3 documents' },
        ],
      },
      qr: { title: 'QR code', text: 'Public · Intérêt légitime · Autorités' },
    },
  },

  trust: {
    pressTitle: 'Presse',
    partnersTitle: 'Partenaires',
    externalHint: '(s’ouvre dans un nouvel onglet)',
  },

  platform: {
    label: 'Comment ça marche',
    title: 'En 3 étapes, du dossier PDF au QR code prêt à l’emploi.',
    more: { label: 'En savoir plus sur l’extraction automatique', href: ROUTES.ingestion },
    stepLabel: 'Étape',
    steps: [
      {
        title: 'Connecter & extraire de façon déterministe',
        text: 'Démarrez par glisser-déposer avec fiches techniques, rapports d’essai et FDS – ou récupérez vos données existantes directement depuis votre ERP ou PLM via nos connecteurs sur mesure. Notre extraction déterministe ne retient que les valeurs obligatoires clairement justifiées et relie chaque entrée à sa source. Aucune valeur inventée par l’IA.',
        example: 'Vérifiable : capacité nominale → Fiche.pdf, p. 3 · ou synchro ERP',
      },
      {
        title: 'Relance fournisseurs automatisée',
        text: 'S’il manque des données comme l’empreinte carbone ou le contenu recyclé, DPP-Flash lance la relance automatiquement : votre fournisseur reçoit un lien de dépôt sécurisé pour les seuls champs manquants – sans inscription, sans chaînes d’e-mails, avec rappel automatique.',
        example: 'Demandé automatiquement · rappel planifié',
      },
      {
        title: 'Valider & imprimer le QR code',
        text: 'Dès que tous les champs obligatoires sont justifiés, votre équipe valide le passeport en un clic. Vous obtenez le QR code final pour la plaque signalétique et pouvez répondre à tout moment aux clients, recycleurs et autorités.',
        example: 'QR code prêt à imprimer · journal d’audit actif',
      },
    ],
  },

  usps: {
    label: 'Ce qui distingue DPP-Flash',
    title: 'Trois raisons pour lesquelles votre passeport batterie est prêt vite – et tient en audit.',
    items: [
      {
        title: 'IA déterministe',
        lead: 'Parce que la conformité ne devine pas',
        text: 'Une IA standard invente au besoin des chiffres plausibles – fatal lors d’un audit. DPP-Flash fonctionne de façon déterministe et à base de règles : chaque valeur exige une source exacte. Sans preuve, le champ reste ouvert et visible.',
      },
      {
        title: 'Relance automatisée',
        lead: 'Fini le ping-pong d’e-mails',
        text: 'La plupart des projets de passeport batterie butent sur les réponses manquantes de la chaîne d’approvisionnement. DPP-Flash demande uniquement les champs ouverts via un lien en un clic, rattache automatiquement les justificatifs à la bonne batterie et relance de lui-même.',
      },
      {
        title: 'Connecteurs sur mesure',
        lead: 'Évolue avec votre SI',
        text: 'Pas besoin d’un projet ERP de six mois pour démarrer. Utilisez vos PDF dès le premier jour – puis connectez SAP, Microsoft Dynamics, des flux CSV ou des bases internes via nos connecteurs sur mesure, quand vous en avez besoin.',
      },
    ],
  },

  comparison: {
    label: 'Pourquoi DPP-Flash',
    title: 'Trop gros pour Excel. Trop léger pour un projet coûteux de grand groupe.',
    intro:
      'Avec plus de 30 données obligatoires par batterie, Excel devient vite ingérable. Les logiciels de grands groupes exigent un projet informatique dédié. DPP-Flash se situe juste entre les deux.',
    table: {
      caption: 'Comparaison de DPP-Flash avec Excel et les logiciels de grands groupes',
      criterionLabel: 'Critère',
      columns: [
        { label: 'Excel' },
        { label: 'Logiciel grand groupe' },
        { label: 'DPP-Flash', highlight: true },
      ],
      rows: [
        { criterion: 'Démarrage', values: ['Immédiat, mais chaotique', 'Projet IT de plusieurs mois', 'Prêt immédiatement avec vos PDF – ERP en option via connecteur'] },
        { criterion: 'Saisie des données', values: ['Tout ressaisir', 'Connexion ERP nécessaire', 'Extraction PDF déterministe & connecteurs sur mesure'] },
        { criterion: 'Fournisseurs', values: ['Allers-retours d’e-mails', 'Portail fournisseurs nécessaire', 'Relance automatisée par lien en un clic (sans compte)'] },
        { criterion: 'Traçabilité', values: ['Difficile à prouver', 'Complexe', '100 % sourcé jusqu’à la page du PDF, aucune hallucination'] },
      ],
    },
    cta: {
      text: 'Vous voulez voir ce que cela donne avec vos propres fiches techniques ?',
      primary: { label: 'Demander une démo avec votre fiche technique', href: homeAnchor(ANCHORS.contact, 'fr') },
      secondary: { label: 'Voir le passeport exemple', href: ROUTES.samplePass },
    },
  },

  standards: {
    label: 'Souveraineté des données',
    title: 'Vos données restent vos données.',
    text: 'Un passeport batterie doit rester accessible pendant toute la durée de vie de la batterie. Le stockage, la transmission et la protection de vos données sont réglés de façon contraignante par contrat.',
    points: [
      'Aucun verrouillage : exportez tous les passeports à tout moment dans un fichier ouvert.',
      'Conforme au RGPD : contrat de sous-traitance standard et, sur demande, NDA individuel avant le premier test.',
      'Aucune valeur inventée par l’IA : ce qui ne figure pas dans vos documents reste marqué comme ouvert.',
    ],
    cta: 'Demander le profil de sécurité & d’architecture',
    ctaSubject: 'Demande : profil technique de sécurité et d’architecture',
    more: { label: 'Accéder au centre Trust & Security', href: ROUTES.security },
  },

  roadmap: {
    label: 'Réglementation & secteurs',
    title: 'Les batteries d’abord – d’autres groupes de produits suivront avec l’ESPR',
    intro:
      'Pour les batteries, la date est fixée. Pour les autres groupes de produits, la Commission européenne définit les exigences dans des actes délégués au titre du règlement écoconception (UE) 2024/1781.',
    more: { label: 'Faire le readiness check', href: ROUTES.readinessCheck },
    stats: [
      { value: '18/02/2027', label: 'Échéance du passeport numérique des batteries' },
      { value: '3', label: 'Catégories de batteries concernées : LMT, VE, industrielles de plus de 2 kWh' },
      { value: 'Annexe XIII', label: 'définit le contenu du passeport batterie' },
      { value: '3', label: 'Niveaux d’accès : public, intérêt légitime, autorités' },
    ],
    caption: 'Aperçu des groupes de produits, bases juridiques et disponibilité dans DPP-Flash',
    columns: {
      group: 'Groupe de produits',
      legalBasis: 'Base juridique',
      status: 'Statut réglementaire',
      availability: 'DPP-Flash',
    },
    rows: [
      {
        group: 'Batteries',
        scope: 'LMT, VE, industrielles de plus de 2 kWh',
        legalBasis: 'Règlement (UE) 2023/1542',
        status: 'Obligatoire à partir du 18/02/2027',
        availability: 'Disponible',
        active: true,
      },
      {
        group: 'Textiles',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'Prioritaire dans le plan de travail, acte délégué en attente',
        availability: 'Prévu',
      },
      {
        group: 'Fer & acier',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'Prioritaire dans le plan de travail, acte délégué en attente',
        availability: 'Prévu',
      },
      {
        group: 'Aluminium',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'Prioritaire dans le plan de travail, acte délégué en attente',
        availability: 'Prévu',
      },
      {
        group: 'Électronique',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'Exigences spécifiques en préparation',
        availability: 'Prévu',
      },
    ],
    note: 'Les échéances des groupes de produits ESPR ne sont fixées que par les actes délégués correspondants. Nous indiquerons les dates dès leur publication officielle.',
  },

  faq: {
    label: 'FAQ',
    title: 'Questions fréquentes',
    more: { label: 'Plus de réponses sur le blog', href: ROUTES.blog },
    items: [
      {
        question: 'Quelles batteries nécessitent un passeport batterie ?',
        answer:
          'À partir du 18 février 2027, les batteries LMT (par ex. pour vélos et trottinettes électriques), les batteries de traction des véhicules électriques et les batteries industrielles d’une capacité supérieure à 2 kWh nécessitent un passeport numérique lors de leur mise sur le marché de l’UE ou de leur mise en service. La responsabilité incombe à l’opérateur économique qui met la batterie sur le marché – généralement le fabricant ou l’importateur.',
      },
      {
        question: 'De quels documents avons-nous besoin pour démarrer ?',
        answer:
          'Les fiches techniques, rapports d’essai, fiches de données de sécurité et preuves fournisseurs existants suffisent généralement. Lors de la démo, nous vérifions sur l’un de vos produits quels champs obligatoires sont déjà couverts.',
      },
      {
        question: 'Que se passe-t-il si des données fournisseurs manquent ?',
        answer:
          'Les champs manquants sont marqués comme ouverts. Via le portail fournisseurs, vous demandez les informations par un lien de téléversement protégé ; le fournisseur n’a pas besoin de compte. Les valeurs ne sont ni estimées ni complétées par l’IA.',
      },
      {
        question: 'Comment la protection des données et la confidentialité sont-elles assurées ?',
        answer:
          'Nous concluons avec vous un contrat de sous-traitance selon l’art. 28 RGPD. Sur demande, nous signons également un accord de confidentialité (NDA) individuel avant tout échange de documents. Les sous-traitants et lieux de stockage sont précisés dans les documents contractuels.',
      },
      {
        question: 'Pouvons-nous exporter nos données ?',
        answer:
          'Oui. Toutes les données du passeport batterie peuvent être exportées à tout moment en JSON-LD et CSV – pour vos systèmes ERP ou PLM ou en cas de changement de prestataire.',
      },
      {
        question: 'Qui peut voir quelles données dans le passeport batterie ?',
        answer:
          'Le règlement distingue les informations accessibles au public, celles destinées aux personnes ayant un intérêt légitime (par ex. recycleurs ou réparateurs) et celles destinées aux autorités. DPP-Flash reproduit ces niveaux grâce à des droits d’accès basés sur les rôles.',
      },
    ],
    resource: {
      label: 'Aide pratique · UE 2023/1542',
      title: 'L’annexe XIII en un coup d’œil',
      text: 'Tous les champs obligatoires, niveaux d’accès et sources de données typiques du passeport batterie européen – condensés pour les achats, la qualité et la direction.',
      cta: {
        label: 'Demander la checklist (PDF)',
        href: `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent('Demande : checklist annexe XIII')}`,
      },
      secondary: { label: 'Votre question n’y figure pas ? Contactez-nous', href: homeAnchor(ANCHORS.contact, 'fr') },
    },
  },

  contact: {
    label: 'Contact',
    title: 'Demander une démo',
    intro:
      'Lors d’un entretien personnel, nous parcourons le processus sur un produit exemple et clarifions les données requises pour votre gamme.',
    more: { label: 'Voir les tarifs', href: ROUTES.pricing },
    fields: {
      name: 'Nom',
      email: 'E-mail professionnel',
      emailPlaceholder: 'nom@entreprise.fr',
      company: 'Entreprise',
      message: 'Message court',
      messagePlaceholder: 'par ex. type de batterie, nombre de produits, calendrier souhaité',
    },
    requiredHint: 'Les champs obligatoires sont marqués d’un *.',
    submit: 'Demander une démo',
    subject: 'Demande de démo via dppflash.de (FR)',
    privacy: {
      before: 'Nous utilisons vos informations uniquement pour traiter votre demande. Pour plus de détails, consultez notre ',
      link: 'politique de confidentialité',
      after: '.',
    },
    direct: {
      title: 'Contact direct',
      text: 'Vous pouvez aussi nous joindre directement.',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      ndaTitle: 'Confidentialité',
      ndaText: 'Sur demande, nous signons un NDA individuel avant le premier échange de documents.',
    },
  },

  footer: {
    tagline: 'Passeports numériques des batteries pour fabricants et importateurs.',
    navLabel: 'Navigation de pied de page',
    columns: [
      {
        title: 'Produit',
        links: [
          { label: 'Plateforme', href: homeAnchor(ANCHORS.platform, 'fr') },
          { label: 'Ingestion IA', href: ROUTES.ingestion },
          { label: 'Tarifs', href: ROUTES.pricing },
          { label: 'Exemple de passeport batterie', href: ROUTES.samplePass },
          { label: 'Démo interactive', href: ROUTES.interactiveDemo },
        ],
      },
      {
        title: 'Ressources',
        links: [
          { label: 'Blog', href: ROUTES.blog },
          { label: 'Readiness check', href: ROUTES.readinessCheck },
          { label: 'Normes', href: homeAnchor(ANCHORS.standards, 'fr') },
          { label: 'FAQ', href: homeAnchor(ANCHORS.faq, 'fr') },
        ],
      },
      {
        title: 'Entreprise',
        links: [
          { label: 'À propos', href: ROUTES.about },
          ...(SITE_FLAGS.showCareers ? [{ label: 'Carrières', href: ROUTES.careers }] : []),
          ...(SITE_FLAGS.showInvestors ? [{ label: 'Investisseurs', href: ROUTES.investors }] : []),
          ...(SITE_FLAGS.showPartnerProgram ? [{ label: 'Programme partenaires', href: ROUTES.partnerProgram }] : []),
          { label: 'Contact', href: homeAnchor(ANCHORS.contact, 'fr') },
        ],
      },
      {
        title: 'Mentions légales',
        links: [
          { label: 'Mentions légales', href: ROUTES.imprint },
          { label: 'Confidentialité', href: ROUTES.privacy },
          { label: 'CGV', href: ROUTES.terms },
        ],
      },
    ],
    legal: { company: 'DPP-Flash', address: 'Pfarrer-Reinartz-Str. 11 · 53925 Kall', country: 'Allemagne' },
    copyright: 'DPP-Flash. Tous droits réservés.',
  },
};
