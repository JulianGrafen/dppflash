import { ANCHORS, CONTACT_CONFIG, EXTERNAL, ROUTES, SITE_FLAGS, homeAnchor } from '@/data/site';
import type { LandingContent } from './types';

export const en: LandingContent = {
  locale: 'en',
  meta: {
    title: 'DPP-Flash – Digital Battery Passports for Mid-Sized Manufacturers',
    description:
      'Digital battery passports under Regulation (EU) 2023/1542 for manufacturers and importers of LMT, EV and industrial batteries – structured from your existing documents.',
  },
  header: {
    homeLabel: 'DPP-Flash – home',
    navLabel: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Choose language',
  },

  hero: {
    normTag: 'Regulation (EU) 2023/1542 · Deadline 18 Feb 2027',
    title: 'Digital battery passports for mid-sized manufacturers.',
    subline:
      'From PDF folder to print-ready QR code for LMT, EV and industrial batteries over 2 kWh – no ERP project, with source evidence down to the document page.',
    primaryCta: 'Request a demo',
    secondaryCta: 'Open live sample passport',
    results: [
      'Ready to start without ERP integration',
      'Every value traced to its PDF page',
      'Print-ready QR code & open export',
    ],
    console: {
      ariaLabel:
        'Sample battery passport with mandatory fields, approval status and QR code',
      path: 'Battery passports / VoltStride 720',
      sampleBadge: 'Sample data',
      inbox: {
        title: 'Document inbox',
        fieldsLabel: 'fields',
        documents: [
          { name: 'Datasheet.pdf', kind: 'Technical data sheet', fields: 14, status: 'extracted' },
          { name: 'TestReport.pdf', kind: 'UN 38.3 test report', fields: 9, status: 'extracted' },
          { name: 'SafetyDataSheet.pdf', kind: 'SDS', fields: 4, status: 'review' },
          { name: 'SupplierEvidence.pdf', kind: 'Cell maker CO₂ evidence', fields: 0, status: 'requested' },
        ],
        statusLabels: { extracted: 'Extracted', review: 'In review', requested: 'Requested' },
      },
      pass: {
        title: 'Battery passport',
        product: 'VoltStride 720 · LMT battery',
        passId: 'DPP-DE-2027-48201',
        state: 'In review',
        completenessLabel: 'Mandatory fields',
        completed: 27,
        total: 31,
        fields: [
          { label: 'Battery category', value: 'LMT battery', status: 'approved' },
          { label: 'Battery chemistry', value: 'Li-ion LFP', status: 'approved' },
          { label: 'Rated capacity', value: '15 Ah', status: 'approved' },
          { label: 'Carbon footprint', value: 'Evidence requested', status: 'requested' },
          { label: 'Recycled cobalt share', value: 'Not provided', status: 'missing' },
        ],
        statusLabels: { approved: 'Approved', uploaded: 'Uploaded', requested: 'Requested', missing: 'Open' },
      },
      audit: {
        title: 'Audit log',
        entries: [
          { time: '14:32:08', text: 'Rated capacity approved · M. Krämer' },
          { time: '14:29:51', text: 'CO₂ evidence requested from supplier' },
          { time: '14:12:03', text: '27 fields extracted from 3 documents' },
        ],
      },
      qr: { title: 'QR code', text: 'Public · Legitimate interest · Authorities' },
    },
  },

  trust: {
    pressTitle: 'Press',
    partnersTitle: 'Partners',
    standardsTitle: 'Regulatory and technical foundations',
    externalHint: '(opens in a new tab)',
  },

  platform: {
    label: 'Platform',
    title: 'From document folder to published battery passport.',
    intro:
      'Three steps with clearly separated responsibilities: the software structures the data, your team reviews and approves.',
    more: { label: 'More on AI ingestion', href: ROUTES.ingestion },
    outcomes: [
      'Use your existing PDFs as they are',
      'Open mandatory fields flagged automatically',
      'Approval & QR code in days, not months',
    ],
    stepLabel: 'Step',
    steps: [
      {
        title: 'Collect and map documents',
        text: 'Upload documents as they are. Every value stays linked to its source and page.',
      },
      {
        title: 'Review and approve mandatory fields',
        text: 'Gaps are flagged. Your team approves, every decision is logged.',
      },
      {
        title: 'Provide role-based access',
        text: 'Access via QR code, content per audience. Export at any time.',
      },
    ],
    snippets: {
      mapping: {
        title: 'Source mapping',
        rows: [
          { source: 'Datasheet.pdf', page: 'p. 3', field: 'Rated capacity' },
          { source: 'Datasheet.pdf', page: 'p. 4', field: 'Battery chemistry' },
          { source: 'TestReport.pdf', page: 'p. 12', field: 'Temperature range' },
          { source: 'SDS.pdf', page: 'sec. 3', field: 'Hazardous substances' },
        ],
      },
      review: {
        title: 'Mandatory field review',
        checks: [
          { label: 'Rated capacity', status: 'approved' },
          { label: 'Expected lifetime', status: 'approved' },
          { label: 'Carbon footprint', status: 'requested' },
        ],
        statusLabels: { approved: 'Approved', uploaded: 'Uploaded', requested: 'Requested', missing: 'Open' },
        protocolTitle: 'Approval log',
        protocol: [
          { time: '14:32', text: 'M. Krämer · Rated capacity' },
          { time: '14:30', text: 'M. Krämer · Lifetime' },
        ],
      },
      access: {
        title: 'Access levels',
        columns: ['Role', 'Visible data'],
        rows: [
          ['Public', 'Category, chemistry, capacity, CO₂'],
          ['Legitimate interest', '+ dismantling, safety'],
          ['Authorities', '+ test reports, conformity'],
        ],
      },
    },
    supplier: {
      label: 'Supplier portal',
      title: 'Request missing data, review evidence, close gaps reliably.',
      text: 'Suppliers get a protected upload link, no account needed.',
      points: [
        'Requests tied to specific mandatory fields',
        'Evidence upload via a protected link',
        'Your team reviews incoming data before it is applied',
      ],
      flowTitle: 'Status per request',
      flow: [
        { status: 'requested', label: 'Requested', detail: 'Request to supplier, tied to field' },
        { status: 'uploaded', label: 'Uploaded', detail: 'Evidence via protected link' },
        { status: 'approved', label: 'Approved internally', detail: 'Reviewed by your team' },
      ],
      note: {
        title: 'No invented values',
        text: 'Open fields stay open until evidence is available.',
      },
    },
  },

  comparison: {
    label: 'Positioning',
    title: 'Built for mid-sized companies – not for months-long corporate IT projects.',
    intro:
      'Most companies face the same choice: error-prone spreadsheet upkeep, oversized enterprise suites – or a system that works with existing documents from day one.',
    table: {
      caption: 'Comparison of DPP-Flash with manual upkeep and enterprise compliance suites',
      criterionLabel: 'Criterion',
      columns: [
        { label: 'Excel & manual upkeep' },
        { label: 'Enterprise compliance suites' },
        { label: 'DPP-Flash', highlight: true },
      ],
      rows: [
        {
          criterion: 'Time to first passport',
          values: ['Quick to set up, but error-prone', '3–9 months of implementation', 'Productive within a few days'],
        },
        {
          criterion: 'Internal effort',
          values: ['High manual upkeep per item', 'Dedicated IT & ESG project team required', 'Run by your existing procurement/QM team'],
        },
        {
          criterion: 'Start & IT effort',
          values: ['Immediate, but does not scale', 'Months (ERP & interface project)', 'Direct start from existing PDFs'],
        },
        {
          criterion: 'Data collection',
          values: ['Email ping-pong with suppliers', 'Complex supplier onboarding', 'Single upload link, no account'],
        },
        {
          criterion: 'Auditability',
          values: ['Hard to trace', 'High, but maintenance-heavy', 'Every value with PDF page & approval log'],
        },
        {
          criterion: 'Data sovereignty',
          values: ['Manual', 'Often proprietary structures', 'Open export (JSON-LD / CSV), no lock-in'],
        },
        {
          criterion: 'Target group',
          values: ['Interim solution', 'Corporations with their own ESG department', 'Mid-sized manufacturers & importers'],
        },
      ],
    },
    cta: {
      text: 'Want to see how this works with your own data sheets?',
      primary: { label: 'Request a demo with your data sheet', href: homeAnchor(ANCHORS.contact, 'en') },
      secondary: { label: 'Open live sample passport', href: ROUTES.samplePass },
    },
  },

  standards: {
    label: 'Standards & data sovereignty',
    title: 'Open standards, clear contracts, your data.',
    intro: 'Everything IT, data protection and procurement need to review – in one place.',
    items: [
      {
        mark: 'eu',
        code: 'EU 2023/1542',
        short: 'Battery Regulation · Annex XIII',
        text: 'Data fields and access levels according to Art. 77 and Annex XIII of the EU Battery Regulation.',
      },
      {
        mark: 'dataModel',
        code: 'DIN DKE SPEC 99100',
        short: 'Battery passport data model',
        text: 'Data model aligned with the German specification for battery passport attributes.',
      },
      {
        mark: 'qr',
        code: 'ISO/IEC 18004 & GS1',
        short: 'QR and identifier standard',
        text: 'QR marking according to ISO/IEC 18004 with GS1-compatible identifiers.',
      },
      {
        mark: 'privacy',
        code: 'Art. 28 GDPR',
        short: 'Standard DPA & individual NDA',
        text: 'Data processing agreement as standard, individual non-disclosure agreement on request.',
      },
      {
        mark: 'export',
        code: 'JSON-LD / CSV',
        short: 'Open export · no lock-in',
        text: 'Full data export in open formats – for ERP/PLM systems or when switching providers.',
      },
    ],
    security: {
      label: 'Data sovereignty & contractual security',
      title: 'A battery passport must remain available for the lifetime of the battery.',
      text: 'That is why we rely on open formats instead of proprietary structures and regulate availability and data handover by contract.',
      points: [
        'Your data belongs to you – export at any time, including when switching providers',
        'Data processing under Art. 28 GDPR, NDA on request',
        'Sub-processors and storage locations disclosed in the contract documents',
        'No proprietary data formats',
      ],
      cta: 'Request security & architecture profile',
      ctaSubject: 'Request: technical security and architecture profile',
    },
  },

  roadmap: {
    label: 'Regulation & industries',
    title: 'Batteries first – further product groups follow under the ESPR',
    intro:
      'For batteries, the date is fixed. For further product groups, the European Commission sets the requirements in delegated acts under the Ecodesign Regulation (EU) 2024/1781.',
    more: { label: 'Take the readiness check', href: ROUTES.readinessCheck },
    stats: [
      { value: '18 Feb 2027', label: 'Deadline for the digital battery passport' },
      { value: '3', label: 'Battery categories in scope: LMT, EV, industrial over 2 kWh' },
      { value: 'Annex XIII', label: 'defines the content of the battery passport' },
      { value: '3', label: 'Access levels: public, legitimate interest, authorities' },
    ],
    caption: 'Overview of product groups, legal bases and availability in DPP-Flash',
    columns: {
      group: 'Product group',
      legalBasis: 'Legal basis',
      status: 'Regulatory status',
      availability: 'DPP-Flash',
    },
    rows: [
      {
        group: 'Batteries',
        scope: 'LMT, EV, industrial over 2 kWh',
        legalBasis: 'Regulation (EU) 2023/1542',
        status: 'Mandatory from 18 Feb 2027',
        availability: 'Available',
        active: true,
      },
      {
        group: 'Textiles',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Prioritised in working plan, delegated act pending',
        availability: 'Planned',
      },
      {
        group: 'Iron & steel',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Prioritised in working plan, delegated act pending',
        availability: 'Planned',
      },
      {
        group: 'Aluminium',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Prioritised in working plan, delegated act pending',
        availability: 'Planned',
      },
      {
        group: 'Electronics',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Product-specific requirements in preparation',
        availability: 'Planned',
      },
    ],
    note: 'Deadlines for ESPR product groups are only set by the respective delegated acts. We will state dates once they are officially published.',
  },

  faq: {
    label: 'FAQ',
    title: 'Frequently asked questions',
    more: { label: 'More answers on the blog', href: ROUTES.blog },
    items: [
      {
        question: 'Which batteries require a battery passport?',
        answer:
          'From 18 February 2027, LMT batteries (e.g. for e-bikes and e-scooters), electric vehicle traction batteries and industrial batteries with a capacity above 2 kWh require a digital battery passport when placed on the EU market or put into service. The economic operator placing the battery on the market is responsible – usually the manufacturer or importer.',
      },
      {
        question: 'Which documents do we need to get started?',
        answer:
          'Existing technical data sheets, test reports, safety data sheets and supplier evidence are usually sufficient. In the demo, we use one of your products to check which mandatory fields are already covered.',
      },
      {
        question: 'What happens if supplier data is missing?',
        answer:
          'Missing fields are marked as open. Via the supplier portal, you request the information with a protected upload link; the supplier does not need a customer account. Values are neither estimated nor filled in by AI.',
      },
      {
        question: 'How are data protection and confidentiality handled?',
        answer:
          'We conclude a data processing agreement under Art. 28 GDPR with you. On request, we also sign an individual non-disclosure agreement (NDA) before any documents are exchanged. Details on sub-processors and storage locations are provided with the contract documents.',
      },
      {
        question: 'Can we export our data?',
        answer:
          'Yes. All battery passport data can be exported as JSON-LD and CSV at any time – for use in ERP or PLM systems or when switching providers.',
      },
      {
        question: 'Who can see which data in the battery passport?',
        answer:
          'The regulation distinguishes between publicly accessible information, information for persons with a legitimate interest (e.g. recyclers or repairers) and information for authorities. DPP-Flash maps these levels through role-based access rights.',
      },
    ],
    resource: {
      label: 'Working aid · EU 2023/1542',
      title: 'Annex XIII at a glance',
      text: 'All mandatory fields, access levels and typical data sources for the EU battery passport – condensed for procurement, QM and management.',
      cta: {
        label: 'Request checklist (PDF)',
        href: `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent('Request: Annex XIII checklist')}`,
      },
      secondary: { label: 'Question not listed? Ask us directly', href: homeAnchor(ANCHORS.contact, 'en') },
    },
  },

  contact: {
    label: 'Contact',
    title: 'Request a demo',
    intro:
      'In a personal meeting, we walk through the process using a sample product and clarify which data your portfolio requires.',
    more: { label: 'View pricing', href: ROUTES.pricing },
    fields: {
      name: 'Name',
      email: 'Business email',
      emailPlaceholder: 'name@company.com',
      company: 'Company',
      message: 'Short message',
      messagePlaceholder: 'e.g. battery type, number of products, desired timeline',
    },
    requiredHint: 'Required fields are marked with *.',
    submit: 'Request a demo',
    subject: 'Demo request via dppflash.de (EN)',
    privacy: {
      before: 'We use your information solely to process your request. For details, see our ',
      link: 'privacy policy',
      after: '.',
    },
    direct: {
      title: 'Direct contact',
      text: 'You can also reach us directly.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      ndaTitle: 'Confidentiality',
      ndaText: 'On request, we sign an individual NDA before the first exchange of documents.',
    },
  },

  footer: {
    tagline: 'Digital battery passports for manufacturers and importers.',
    navLabel: 'Footer navigation',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Platform', href: homeAnchor(ANCHORS.platform, 'en') },
          { label: 'AI ingestion', href: ROUTES.ingestion },
          { label: 'Pricing', href: ROUTES.pricing },
          { label: 'Sample battery passport', href: ROUTES.samplePass },
          { label: 'Interactive demo', href: ROUTES.interactiveDemo },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Blog', href: ROUTES.blog },
          { label: 'Readiness check', href: ROUTES.readinessCheck },
          { label: 'Standards', href: homeAnchor(ANCHORS.standards, 'en') },
          { label: 'FAQ', href: homeAnchor(ANCHORS.faq, 'en') },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About us', href: ROUTES.about },
          ...(SITE_FLAGS.showCareers ? [{ label: 'Careers', href: ROUTES.careers }] : []),
          ...(SITE_FLAGS.showInvestors ? [{ label: 'Investors', href: ROUTES.investors }] : []),
          ...(SITE_FLAGS.showPartnerProgram ? [{ label: 'Partner program', href: ROUTES.partnerProgram }] : []),
          { label: 'Contact', href: homeAnchor(ANCHORS.contact, 'en') },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Legal notice', href: ROUTES.imprint },
          { label: 'Privacy', href: ROUTES.privacy },
          { label: 'Terms', href: ROUTES.terms },
        ],
      },
    ],
    legal: { company: 'DPP-Flash', address: 'Pfarrer-Reinartz-Str. 11 · 53925 Kall', country: 'Germany' },
    copyright: 'DPP-Flash. All rights reserved.',
  },
};
