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
    normTag: 'Règlement (UE) 2023/1542 · Échéance 18/02/2027',
    title: 'Passeports numériques des batteries pour les PME industrielles.',
    subline:
      'Du dossier PDF au QR code prêt à imprimer pour les batteries LMT, VE et industrielles de plus de 2 kWh – sans projet ERP, avec preuve de source jusqu’à la page du document.',
    primaryCta: 'Demander une démo',
    secondaryCta: 'Ouvrir l’exemple de passeport',
    results: [
      'Opérationnel sans intégration ERP',
      'Chaque valeur reliée à sa page PDF',
      'QR code prêt à imprimer & export ouvert',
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
    standardsTitle: 'Bases réglementaires et techniques',
    externalHint: '(s’ouvre dans un nouvel onglet)',
  },

  platform: {
    label: 'Plateforme',
    title: 'Du dossier de documents au passeport batterie publié.',
    intro:
      'Trois étapes aux responsabilités clairement séparées : le logiciel structure les données, votre équipe vérifie et valide.',
    more: { label: 'En savoir plus sur l’ingestion IA', href: ROUTES.ingestion },
    outcomes: [
      'Utilisez vos PDF existants tels quels',
      'Champs obligatoires manquants signalés automatiquement',
      'Validation & QR code en quelques jours, pas en mois',
    ],
    stepLabel: 'Étape',
    steps: [
      {
        title: 'Collecter et associer les documents',
        text: 'Téléversez vos documents tels quels. Chaque valeur reste liée à sa source et à sa page.',
      },
      {
        title: 'Vérifier et valider les champs obligatoires',
        text: 'Les lacunes sont signalées. Votre équipe valide, chaque décision est journalisée.',
      },
      {
        title: 'Fournir un accès selon les rôles',
        text: 'Accès via QR code, contenu adapté à chaque public. Export possible à tout moment.',
      },
    ],
    snippets: {
      mapping: {
        title: 'Association des sources',
        rows: [
          { source: 'FicheTechnique.pdf', page: 'p. 3', field: 'Capacité nominale' },
          { source: 'FicheTechnique.pdf', page: 'p. 4', field: 'Chimie de la batterie' },
          { source: 'RapportEssai.pdf', page: 'p. 12', field: 'Plage de température' },
          { source: 'FDS.pdf', page: 'sect. 3', field: 'Substances dangereuses' },
        ],
      },
      review: {
        title: 'Révision des champs obligatoires',
        checks: [
          { label: 'Capacité nominale', status: 'approved' },
          { label: 'Durée de vie prévue', status: 'approved' },
          { label: 'Empreinte carbone', status: 'requested' },
        ],
        statusLabels: { approved: 'Validé', uploaded: 'Téléversé', requested: 'Demandé', missing: 'Ouvert' },
        protocolTitle: 'Journal de validation',
        protocol: [
          { time: '14:32', text: 'M. Krämer · Capacité nominale' },
          { time: '14:30', text: 'M. Krämer · Durée de vie' },
        ],
      },
      access: {
        title: 'Niveaux d’accès',
        columns: ['Rôle', 'Données visibles'],
        rows: [
          ['Public', 'Catégorie, chimie, capacité, CO₂'],
          ['Intérêt légitime', '+ démontage, sécurité'],
          ['Autorités', '+ rapports d’essai, conformité'],
        ],
      },
    },
    supplier: {
      label: 'Portail fournisseurs',
      title: 'Demander les données manquantes, vérifier les preuves, combler les lacunes de façon fiable.',
      text: 'Les fournisseurs reçoivent un lien de téléversement protégé, sans création de compte.',
      points: [
        'Demandes liées à des champs obligatoires précis',
        'Téléversement des preuves via un lien protégé',
        'Votre équipe vérifie les données reçues avant de les reprendre',
      ],
      flowTitle: 'Statut par demande',
      flow: [
        { status: 'requested', label: 'Demandé', detail: 'Demande au fournisseur, liée au champ' },
        { status: 'uploaded', label: 'Téléversé', detail: 'Preuve via lien protégé' },
        { status: 'approved', label: 'Validé en interne', detail: 'Vérifié par votre équipe' },
      ],
      note: {
        title: 'Aucune valeur inventée',
        text: 'Les champs ouverts restent ouverts tant qu’aucune preuve n’est disponible.',
      },
    },
  },

  comparison: {
    label: 'Positionnement',
    title: 'Conçu pour les PME – pas pour des projets informatiques de plusieurs mois.',
    intro:
      'La plupart des entreprises ont le même choix : des tableurs sujets aux erreurs, des suites d’entreprise surdimensionnées – ou un système qui fonctionne dès le premier jour avec les documents existants.',
    table: {
      caption: 'Comparaison de DPP-Flash avec la saisie manuelle et les suites de conformité d’entreprise',
      criterionLabel: 'Critère',
      columns: [
        { label: 'Excel & saisie manuelle' },
        { label: 'Suites de conformité d’entreprise' },
        { label: 'DPP-Flash', highlight: true },
      ],
      rows: [
        {
          criterion: 'Délai jusqu’au premier passeport',
          values: ['Rapide à mettre en place, mais source d’erreurs', '3 à 9 mois de mise en œuvre', 'Opérationnel en quelques jours'],
        },
        {
          criterion: 'Effort interne',
          values: ['Saisie manuelle importante par article', 'Équipe projet IT & ESG dédiée nécessaire', 'Géré par votre équipe achats/qualité existante'],
        },
        {
          criterion: 'Démarrage & effort IT',
          values: ['Immédiat, mais ne passe pas à l’échelle', 'Plusieurs mois (projet ERP & interfaces)', 'Démarrage direct à partir des PDF existants'],
        },
        {
          criterion: 'Collecte des données',
          values: ['Allers-retours d’e-mails avec les fournisseurs', 'Intégration fournisseurs complexe', 'Un seul lien de téléversement, sans compte'],
        },
        {
          criterion: 'Traçabilité',
          values: ['Difficile à retracer', 'Élevée, mais lourde à maintenir', 'Chaque valeur avec page PDF & journal de validation'],
        },
        {
          criterion: 'Souveraineté des données',
          values: ['Manuelle', 'Structures souvent propriétaires', 'Export ouvert (JSON-LD / CSV), sans dépendance'],
        },
        {
          criterion: 'Public cible',
          values: ['Solution transitoire', 'Grands groupes avec service ESG propre', 'PME industrielles & importateurs'],
        },
      ],
    },
    cta: {
      text: 'Vous voulez voir comment cela fonctionne avec vos propres fiches techniques ?',
      primary: { label: 'Demander une démo avec votre fiche technique', href: homeAnchor(ANCHORS.contact, 'fr') },
      secondary: { label: 'Ouvrir l’exemple de passeport', href: ROUTES.samplePass },
    },
  },

  standards: {
    label: 'Normes & souveraineté des données',
    title: 'Normes ouvertes, contrats clairs, vos données.',
    intro: 'Tout ce que l’IT, la protection des données et les achats doivent vérifier – en un seul endroit.',
    items: [
      {
        mark: 'eu',
        code: 'UE 2023/1542',
        short: 'Règlement batteries · Annexe XIII',
        text: 'Champs de données et niveaux d’accès conformes à l’art. 77 et à l’annexe XIII du règlement européen sur les batteries.',
      },
      {
        mark: 'dataModel',
        code: 'DIN DKE SPEC 99100',
        short: 'Modèle de données du passeport batterie',
        text: 'Modèle de données aligné sur la spécification allemande des attributs du passeport batterie.',
      },
      {
        mark: 'qr',
        code: 'ISO/IEC 18004 & GS1',
        short: 'Norme QR et identifiants',
        text: 'Marquage QR selon ISO/IEC 18004 avec identifiants compatibles GS1.',
      },
      {
        mark: 'privacy',
        code: 'Art. 28 RGPD',
        short: 'Contrat de sous-traitance standard & NDA individuel',
        text: 'Contrat de sous-traitance des données en standard, accord de confidentialité individuel sur demande.',
      },
      {
        mark: 'export',
        code: 'JSON-LD / CSV',
        short: 'Export ouvert · sans dépendance',
        text: 'Export complet des données dans des formats ouverts – pour les systèmes ERP/PLM ou en cas de changement de prestataire.',
      },
    ],
    security: {
      label: 'Souveraineté des données & sécurité contractuelle',
      title: 'Un passeport batterie doit rester disponible pendant toute la durée de vie de la batterie.',
      text: 'C’est pourquoi nous misons sur des formats ouverts plutôt que sur des structures propriétaires et réglons contractuellement la disponibilité et la remise des données.',
      points: [
        'Vos données vous appartiennent – export possible à tout moment, y compris en cas de changement de prestataire',
        'Traitement des données selon l’art. 28 RGPD, NDA sur demande',
        'Sous-traitants et lieux de stockage indiqués dans les documents contractuels',
        'Aucun format de données propriétaire',
      ],
      cta: 'Demander le profil de sécurité & d’architecture',
      ctaSubject: 'Demande : profil technique de sécurité et d’architecture',
    },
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
