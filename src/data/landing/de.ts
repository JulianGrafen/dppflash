import { ANCHORS, CONTACT_CONFIG, EXTERNAL, ROUTES, SITE_FLAGS, homeAnchor } from '@/data/site';
import type { LandingContent } from './types';

export const de: LandingContent = {
  locale: 'de',
  meta: {
    title: 'DPP-Flash – Digitaler Batteriepass für den Mittelstand',
    description:
      'Digitale Batteriepässe nach Verordnung (EU) 2023/1542 für Hersteller und Importeure von LMT-, EV- und Industriebatterien – strukturiert aus Ihren bestehenden Dokumenten.',
  },
  header: {
    homeLabel: 'DPP-Flash – zur Startseite',
    navLabel: 'Hauptnavigation',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    languageLabel: 'Sprache wählen',
  },

  hero: {
    normTag: 'EU-Batteriepass · Pflicht ab 18.02.2027',
    title: 'Batteriepässe ohne PDF-Chaos und Lieferanten-Pingpong.',
    subline:
      'Starten Sie sofort mit Ihren Datenblättern – oder binden Sie Ihr ERP direkt über Custom-Konnektoren an. DPP-Flash liest Pflichtwerte prüfsicher aus, fordert fehlende Daten automatisch bei Zulieferern an und erstellt Ihren druckfertigen EU-Batteriepass.',
    primaryCta: 'Demo anfragen',
    secondaryCta: 'Musterpass ansehen',
    results: [
      'Deterministische KI: Jeder Wert quellenbelegt, null geratene Daten',
      'Automatisierter Lieferanten-Outreach: Lücken per Link schließen – ohne Konto',
      'Mehr als PDFs: Direktstart mit Dokumenten oder einfache ERP-Anbindung per Custom-Konnektor',
    ],
    console: {
      ariaLabel:
        'Beispiel-Batteriepass mit Pflichtfeldern, Freigabestatus und QR-Code',
      path: 'Batteriepässe / VoltStride 720',
      sampleBadge: 'Beispieldaten',
      inbox: {
        title: 'Dokumenteneingang',
        fieldsLabel: 'Felder',
        documents: [
          { name: 'Datenblatt.pdf', kind: 'Technisches Datenblatt', fields: 14, status: 'extracted' },
          { name: 'Prüfbericht.pdf', kind: 'UN 38.3 Prüfbericht', fields: 9, status: 'extracted' },
          { name: 'Sicherheitsdatenblatt.pdf', kind: 'SDB', fields: 4, status: 'review' },
          { name: 'Lieferantennachweis.pdf', kind: 'CO₂-Nachweis Zellhersteller', fields: 0, status: 'requested' },
        ],
        statusLabels: { extracted: 'Extrahiert', review: 'In Prüfung', requested: 'Angefordert' },
      },
      pass: {
        title: 'Batteriepass',
        product: 'VoltStride 720 · LMT-Batterie',
        passId: 'DPP-DE-2027-48201',
        state: 'In Prüfung',
        completenessLabel: 'Pflichtfelder',
        completed: 27,
        total: 31,
        fields: [
          { label: 'Batteriekategorie', value: 'LMT-Batterie', status: 'approved' },
          { label: 'Batteriechemie', value: 'Li-Ion LFP', status: 'approved' },
          { label: 'Nennkapazität', value: '15 Ah', status: 'approved' },
          { label: 'CO₂-Fußabdruck', value: 'Nachweis angefordert', status: 'requested' },
          { label: 'Rezyklatanteil Kobalt', value: 'Nicht hinterlegt', status: 'missing' },
        ],
        statusLabels: { approved: 'Freigegeben', uploaded: 'Hochgeladen', requested: 'Angefordert', missing: 'Offen' },
      },
      audit: {
        title: 'Audit-Log',
        entries: [
          { time: '14:32:08', text: 'Nennkapazität freigegeben · M. Krämer' },
          { time: '14:29:51', text: 'CO₂-Nachweis beim Zulieferer angefordert' },
          { time: '14:12:03', text: '27 Felder aus 3 Dokumenten extrahiert' },
        ],
      },
      qr: { title: 'QR-Code', text: 'Öffentlich · Berechtigte · Behörden' },
    },
  },

  trust: {
    pressTitle: 'Presse',
    partnersTitle: 'Partner',
    externalHint: '(öffnet in neuem Tab)',
  },

  platform: {
    label: 'So funktioniert es',
    title: 'In 3 Schritten vom PDF-Ordner zum fertigen QR-Code.',
    more: { label: 'Mehr zum automatischen Auslesen', href: ROUTES.ingestion },
    stepLabel: 'Schritt',
    steps: [
      {
        title: 'Daten anbinden & deterministisch auslesen',
        text: 'Starten Sie per Drag-and-Drop mit Datenblättern, Prüfberichten und SDBs – oder ziehen Sie Bestandsdaten direkt über unsere Custom-Konnektoren aus Ihrem ERP oder PLM. Unsere deterministische Extraktion übernimmt nur eindeutig belegbare Pflichtwerte und verknüpft jeden Eintrag mit seiner Quelle. Keine erfundenen KI-Werte.',
        example: 'Prüfsicher: Nennkapazität → Datenblatt.pdf, S. 3 · oder ERP-Sync',
      },
      {
        title: 'Automatisierter Lieferanten-Outreach',
        text: 'Fehlen Angaben wie CO₂-Fußabdruck oder Rezyklatanteile, startet DPP-Flash den Outreach automatisch: Ihr Zulieferer erhält einen geschützten Upload-Link genau für die fehlenden Felder – ohne Registrierung, ohne E-Mail-Ketten, inklusive automatischer Erinnerung.',
        example: 'Automatisch angefragt · Erinnerung geplant',
      },
      {
        title: 'Freigeben & QR-Code drucken',
        text: 'Sobald alle Pflichtfelder belegt sind, gibt Ihr Team den Pass per Klick frei. Sie erhalten den fertigen QR-Code fürs Typenschild und bleiben gegenüber Kunden, Recyclern und Behörden jederzeit auskunftsfähig.',
        example: 'QR-Code druckfertig · Audit-Log aktiv',
      },
    ],
  },

  usps: {
    label: 'Was DPP-Flash unterscheidet',
    title: 'Drei Gründe, warum Ihr Batteriepass prüfsicher und schnell fertig wird.',
    items: [
      {
        title: 'Deterministische KI',
        lead: 'Weil Compliance nicht raten darf',
        text: 'Standard-KI erfindet im Zweifel plausible Zahlen – im Audit ein Totalschaden. DPP-Flash arbeitet regelbasiert und deterministisch: Jeder Wert braucht einen exakten Quellenbeleg. Fehlt ein Nachweis, bleibt das Feld transparent offen.',
      },
      {
        title: 'Automatisierter Outreach',
        lead: 'Schluss mit E-Mail-Pingpong',
        text: 'Die meisten Batteriepass-Projekte scheitern an fehlenden Antworten aus der Lieferkette. DPP-Flash fragt gezielt nur offene Felder per 1-Klick-Link an, ordnet hochgeladene Nachweise automatisch der richtigen Batterie zu und hakt selbstständig nach.',
      },
      {
        title: 'Custom-Konnektoren',
        lead: 'Wächst mit Ihrer IT mit',
        text: 'Sie müssen kein halbjähriges ERP-Projekt starten, um loszulegen. Nutzen Sie am ersten Tag einfach Ihre PDFs – und binden Sie SAP, Microsoft Dynamics, CSV-Feeds oder interne Datenbanken bei Bedarf unkompliziert über unsere Custom-Konnektoren an.',
      },
    ],
  },

  comparison: {
    label: 'Warum DPP-Flash',
    title: 'Zu groß für Excel. Zu schlank für ein teures Konzern-Projekt.',
    intro:
      'Bei über 30 Pflichtangaben pro Batterie wird Excel schnell unübersichtlich. Konzern-Software braucht ein eigenes IT-Projekt. DPP-Flash liegt genau dazwischen.',
    table: {
      caption: 'Vergleich von DPP-Flash mit Excel und Konzern-Software',
      criterionLabel: 'Kriterium',
      columns: [
        { label: 'Excel' },
        { label: 'Konzern-Software' },
        { label: 'DPP-Flash', highlight: true },
      ],
      rows: [
        { criterion: 'Start', values: ['Sofort, aber Chaos', 'Monate IT-Projekt', 'Sofort mit PDFs startklar – ERP optional per Konnektor'] },
        { criterion: 'Datenpflege', values: ['Alles abtippen', 'ERP-Anbindung nötig', 'Deterministische PDF-Extraktion & Custom-Konnektoren'] },
        { criterion: 'Lieferanten', values: ['E-Mail-Pingpong', 'Zulieferer-Portal nötig', 'Automatisierter Outreach per 1-Klick-Link (ohne Konto)'] },
        { criterion: 'Prüfsicherheit', values: ['Kaum nachweisbar', 'Komplex', '100 % quellenbelegt bis zur PDF-Seite, keine Halluzinationen'] },
      ],
    },
    cta: {
      text: 'Sie möchten sehen, wie das mit Ihren eigenen Datenblättern aussieht?',
      primary: { label: 'Demo mit eigenem Datenblatt anfragen', href: homeAnchor(ANCHORS.contact) },
      secondary: { label: 'Musterpass ansehen', href: ROUTES.samplePass },
    },
  },

  standards: {
    label: 'Datenhoheit',
    title: 'Ihre Daten bleiben Ihre Daten.',
    text: 'Ein Batteriepass muss über die ganze Lebensdauer der Batterie abrufbar bleiben. Wie Ihre Daten gespeichert, übergeben und geschützt werden, regeln wir verbindlich im Vertrag.',
    points: [
      'Kein Lock-in: Exportieren Sie alle Pässe jederzeit als offene Datei.',
      'DSGVO-konform: Standard-AVV und auf Wunsch individuelle NDA vor dem ersten Test.',
      'Keine erfundenen KI-Werte: Was nicht in Ihren Dokumenten steht, bleibt offen markiert.',
    ],
    cta: 'Sicherheits- & Architekturprofil anfragen',
    ctaSubject: 'Anfrage: Technisches Sicherheits- und Architekturprofil',
    more: { label: 'Zum Trust- & Security-Center', href: ROUTES.security },
  },

  roadmap: {
    label: 'Regulatorik & Branchen',
    title: 'Batterien zuerst – weitere Produktgruppen folgen über die ESPR',
    intro:
      'Für Batterien steht der Termin fest. Für weitere Produktgruppen legt die EU-Kommission die Anforderungen in delegierten Rechtsakten zur Ökodesign-Verordnung (EU) 2024/1781 fest.',
    more: { label: 'Zum Readiness-Check', href: ROUTES.readinessCheck },
    stats: [
      { value: '18.02.2027', label: 'Stichtag für den digitalen Batteriepass' },
      { value: '3', label: 'Batteriekategorien im Geltungsbereich: LMT, EV, Industrie über 2 kWh' },
      { value: 'Anhang XIII', label: 'legt die Inhalte des Batteriepasses fest' },
      { value: '3', label: 'Zugriffsstufen: Öffentlichkeit, berechtigtes Interesse, Behörden' },
    ],
    caption: 'Übersicht der Produktgruppen, Rechtsgrundlagen und Verfügbarkeit in DPP-Flash',
    columns: {
      group: 'Produktgruppe',
      legalBasis: 'Rechtsgrundlage',
      status: 'Regulatorischer Stand',
      availability: 'DPP-Flash',
    },
    rows: [
      {
        group: 'Batterien',
        scope: 'LMT, EV, Industrie über 2 kWh',
        legalBasis: 'Verordnung (EU) 2023/1542',
        status: 'Pflicht ab 18.02.2027',
        availability: 'Verfügbar',
        active: true,
      },
      {
        group: 'Textilien',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Priorisiert im Arbeitsplan, delegierter Rechtsakt ausstehend',
        availability: 'In Planung',
      },
      {
        group: 'Eisen & Stahl',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Priorisiert im Arbeitsplan, delegierter Rechtsakt ausstehend',
        availability: 'In Planung',
      },
      {
        group: 'Aluminium',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Priorisiert im Arbeitsplan, delegierter Rechtsakt ausstehend',
        availability: 'In Planung',
      },
      {
        group: 'Elektronik',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Produktgruppenspezifische Anforderungen in Vorbereitung',
        availability: 'In Planung',
      },
    ],
    note: 'Fristen für ESPR-Produktgruppen ergeben sich erst aus den jeweiligen delegierten Rechtsakten. Wir nennen Termine, sobald sie verbindlich veröffentlicht sind.',
  },

  faq: {
    label: 'FAQ',
    title: 'Häufige Fragen',
    more: { label: 'Weitere Antworten im Blog', href: ROUTES.blog },
    items: [
      {
        question: 'Für welche Batterien ist ein Batteriepass vorgeschrieben?',
        answer:
          'Ab dem 18. Februar 2027 benötigen LMT-Batterien (z. B. für E-Bikes und E-Scooter), Traktionsbatterien für Elektrofahrzeuge sowie Industriebatterien mit einer Kapazität über 2 kWh einen digitalen Batteriepass, wenn sie in der EU in Verkehr gebracht oder in Betrieb genommen werden. Verantwortlich ist der Wirtschaftsakteur, der die Batterie in Verkehr bringt – in der Regel Hersteller oder Importeur.',
      },
      {
        question: 'Welche Unterlagen benötigen wir für den Start?',
        answer:
          'In der Regel genügen vorhandene technische Datenblätter, Prüfberichte, Sicherheitsdatenblätter und Lieferantennachweise. In der Demo prüfen wir anhand eines Ihrer Produkte, welche Pflichtfelder damit bereits abgedeckt sind.',
      },
      {
        question: 'Was passiert, wenn Lieferantendaten fehlen?',
        answer:
          'Fehlende Felder werden als offen gekennzeichnet. Über das Lieferanten-Portal fordern Sie die Angaben mit einem geschützten Upload-Link an; der Zulieferer benötigt dafür kein Kundenkonto. Werte werden weder geschätzt noch durch KI ergänzt.',
      },
      {
        question: 'Wie sind Datenschutz und Vertraulichkeit geregelt?',
        answer:
          'Wir schließen mit Ihnen einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Auf Wunsch vereinbaren wir vor dem Austausch von Unterlagen zusätzlich eine individuelle Vertraulichkeitsvereinbarung (NDA). Angaben zu Unterauftragsverarbeitern und Speicherorten erhalten Sie mit den Vertragsunterlagen.',
      },
      {
        question: 'Können wir unsere Daten exportieren?',
        answer:
          'Ja. Alle Batteriepass-Daten lassen sich jederzeit als JSON-LD und CSV exportieren – zur Übernahme in ERP- oder PLM-Systeme oder bei einem Anbieterwechsel.',
      },
      {
        question: 'Wer kann welche Daten im Batteriepass einsehen?',
        answer:
          'Die Verordnung unterscheidet zwischen öffentlich zugänglichen Informationen, Informationen für Personen mit berechtigtem Interesse (z. B. Recycler oder Reparaturbetriebe) und Informationen für Behörden. DPP-Flash bildet diese Stufen über rollenbasierte Zugriffsrechte ab.',
      },
    ],
    resource: {
      label: 'Arbeitshilfe · EU 2023/1542',
      title: 'Anhang XIII auf einen Blick',
      text: 'Alle Pflichtfelder, Zugriffsstufen und typische Datenquellen für den EU-Batteriepass – kompakt für Einkauf, QM und Geschäftsführung aufbereitet.',
      cta: {
        label: 'Checkliste anfordern (PDF)',
        href: `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent('Checkliste Anhang XIII anfordern')}`,
      },
      secondary: { label: 'Frage nicht dabei? Direkt anfragen', href: homeAnchor(ANCHORS.contact) },
    },
  },

  contact: {
    label: 'Kontakt',
    title: 'Demo anfragen',
    intro:
      'In einem persönlichen Termin zeigen wir den Ablauf anhand eines Beispielprodukts und klären, welche Daten für Ihr Portfolio erforderlich sind.',
    more: { label: 'Preise ansehen', href: ROUTES.pricing },
    fields: {
      name: 'Name',
      email: 'Geschäftliche E-Mail',
      emailPlaceholder: 'name@unternehmen.de',
      company: 'Unternehmen',
      message: 'Kurze Nachricht',
      messagePlaceholder: 'z. B. Batterietyp, Anzahl der Produkte, gewünschter Zeitplan',
    },
    requiredHint: 'Pflichtfelder sind mit * gekennzeichnet.',
    submit: 'Demo anfragen',
    subject: 'Demo-Anfrage über dppflash.de',
    privacy: {
      before: 'Ihre Angaben verwenden wir ausschließlich zur Bearbeitung Ihrer Anfrage. Weitere Informationen finden Sie in der ',
      link: 'Datenschutzerklärung',
      after: '.',
    },
    direct: {
      title: 'Direkter Kontakt',
      text: 'Sie erreichen uns auch direkt.',
      emailLabel: 'E-Mail',
      phoneLabel: 'Telefon',
      ndaTitle: 'Vertraulichkeit',
      ndaText: 'Auf Wunsch unterzeichnen wir vor dem ersten Austausch von Unterlagen eine individuelle NDA.',
    },
  },

  footer: {
    tagline: 'Digitale Batteriepässe für Hersteller und Importeure.',
    navLabel: 'Fußzeilen-Navigation',
    columns: [
      {
        title: 'Produkt',
        links: [
          { label: 'Plattform', href: homeAnchor(ANCHORS.platform) },
          { label: 'KI-Ingestion', href: ROUTES.ingestion },
          { label: 'Preise', href: ROUTES.pricing },
          { label: 'Beispiel-Batteriepass', href: ROUTES.samplePass },
          { label: 'Interaktive Demo', href: ROUTES.interactiveDemo },
        ],
      },
      {
        title: 'Ressourcen',
        links: [
          { label: 'Blog', href: ROUTES.blog },
          { label: 'Readiness-Check', href: ROUTES.readinessCheck },
          { label: 'Standards', href: homeAnchor(ANCHORS.standards) },
          { label: 'FAQ', href: homeAnchor(ANCHORS.faq) },
        ],
      },
      {
        title: 'Unternehmen',
        links: [
          { label: 'Über uns', href: ROUTES.about },
          ...(SITE_FLAGS.showCareers ? [{ label: 'Karriere', href: ROUTES.careers }] : []),
          ...(SITE_FLAGS.showInvestors ? [{ label: 'Investoren', href: ROUTES.investors }] : []),
          ...(SITE_FLAGS.showPartnerProgram ? [{ label: 'Partnerprogramm', href: ROUTES.partnerProgram }] : []),
          { label: 'Kontakt', href: homeAnchor(ANCHORS.contact) },
        ],
      },
      {
        title: 'Rechtliches',
        links: [
          { label: 'Impressum', href: ROUTES.imprint },
          { label: 'Datenschutz', href: ROUTES.privacy },
          { label: 'AGB', href: ROUTES.terms },
        ],
      },
    ],
    legal: { company: 'DPP-Flash', address: 'Pfarrer-Reinartz-Str. 11 · 53925 Kall', country: 'Deutschland' },
    copyright: 'DPP-Flash. Alle Rechte vorbehalten.',
  },
};
