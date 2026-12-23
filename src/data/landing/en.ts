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
    normTag: 'EU battery passport · Mandatory from 18 Feb 2027',
    title: 'Battery passports without PDF chaos or supplier ping-pong.',
    subline:
      'Start right away with your datasheets – or connect your ERP directly via custom connectors. DPP-Flash extracts mandatory values audit-proof, requests missing data from suppliers automatically and produces your print-ready EU battery passport.',
    primaryCta: 'Request a demo',
    secondaryCta: 'View sample passport',
    results: [
      'Deterministic AI: every value source-backed, zero guessed data',
      'Automated supplier outreach: close gaps via link – no account needed',
      'More than PDFs: start with documents or connect your ERP via custom connector',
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
    externalHint: '(opens in a new tab)',
  },

  platform: {
    label: 'How it works',
    title: 'From PDF folder to finished QR code in 3 steps.',
    more: { label: 'More on automatic data capture', href: ROUTES.ingestion },
    stepLabel: 'Step',
    steps: [
      {
        title: 'Connect data & extract deterministically',
        text: 'Start by drag-and-drop with datasheets, test reports and SDSs – or pull existing data straight from your ERP or PLM through our custom connectors. Our deterministic extraction only takes mandatory values it can clearly prove and links every entry to its source. No made-up AI values.',
        example: 'Audit-proof: nominal capacity → Datasheet.pdf, p. 3 · or ERP sync',
      },
      {
        title: 'Automated supplier outreach',
        text: 'If data such as the carbon footprint or recycled content is missing, DPP-Flash starts the outreach automatically: your supplier receives a secure upload link for exactly the missing fields – no sign-up, no email threads, automatic reminders included.',
        example: 'Requested automatically · reminder scheduled',
      },
      {
        title: 'Approve & print the QR code',
        text: 'Once every mandatory field is backed, your team approves the passport with one click. You get the finished QR code for the rating plate and can answer customers, recyclers and authorities at any time.',
        example: 'QR code print-ready · audit log active',
      },
    ],
  },

  usps: {
    label: 'What sets DPP-Flash apart',
    title: 'Three reasons your battery passport gets done fast – and holds up in an audit.',
    items: [
      {
        title: 'Deterministic AI',
        lead: 'Because compliance cannot guess',
        text: 'Generic AI will invent plausible numbers when in doubt – fatal in an audit. DPP-Flash works rule-based and deterministically: every value needs an exact source. Without proof, the field stays visibly open.',
      },
      {
        title: 'Automated outreach',
        lead: 'No more email ping-pong',
        text: 'Most battery passport projects stall on missing answers from the supply chain. DPP-Flash requests only the open fields via a one-click link, matches uploaded evidence to the right battery automatically and follows up on its own.',
      },
      {
        title: 'Custom connectors',
        lead: 'Grows with your IT',
        text: 'You do not need a six-month ERP project to get started. Use your PDFs on day one – and connect SAP, Microsoft Dynamics, CSV feeds or internal databases through our custom connectors whenever you need to.',
      },
    ],
  },

  comparison: {
    label: 'Why DPP-Flash',
    title: 'Too big for Excel. Too lean for an expensive enterprise project.',
    intro:
      'With more than 30 mandatory data points per battery, Excel quickly gets messy. Enterprise software needs its own IT project. DPP-Flash sits right in between.',
    table: {
      caption: 'Comparison of DPP-Flash with Excel and enterprise software',
      criterionLabel: 'Criterion',
      columns: [
        { label: 'Excel' },
        { label: 'Enterprise software' },
        { label: 'DPP-Flash', highlight: true },
      ],
      rows: [
        { criterion: 'Getting started', values: ['Immediate, but chaotic', 'Months-long IT project', 'Ready with PDFs right away – ERP optional via connector'] },
        { criterion: 'Data upkeep', values: ['Type everything in', 'ERP integration required', 'Deterministic PDF extraction & custom connectors'] },
        { criterion: 'Suppliers', values: ['Email ping-pong', 'Supplier portal required', 'Automated outreach via one-click link (no account)'] },
        { criterion: 'Audit readiness', values: ['Hard to prove', 'Complex', '100 % source-backed down to the PDF page, no hallucinations'] },
      ],
    },
    cta: {
      text: 'Want to see how this works with your own data sheets?',
      primary: { label: 'Request a demo with your data sheet', href: homeAnchor(ANCHORS.contact, 'en') },
      secondary: { label: 'View sample passport', href: ROUTES.samplePass },
    },
  },

  standards: {
    label: 'Data sovereignty',
    title: 'Your data stays your data.',
    text: 'A battery passport has to remain available for the whole life of the battery. How your data is stored, handed over and protected is set out bindingly in the contract.',
    points: [
      'No lock-in: export all passports at any time as an open file.',
      'GDPR-compliant: standard DPA and, on request, an individual NDA before the first test.',
      'No AI-invented values: anything not in your documents stays marked as open.',
    ],
    cta: 'Request security & architecture profile',
    ctaSubject: 'Request: technical security and architecture profile',
    more: { label: 'Visit the Trust & Security Center', href: ROUTES.security },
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
