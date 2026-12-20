import { cn } from '@/lib/utils';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { SplitText, StepCards } from '@/components/landing/page/blocks';
import { CARD, CONTACT_CONFIG, DISPLAY, FOCUS_RING, FORM, ROUTES, SITE_URL } from '@/components/landing/tokens';
import { Accordion } from '@/components/landing/ui/Accordion';
import { Button, ButtonLink } from '@/components/landing/ui/Button';
import { CheckList } from '@/components/landing/ui/CheckList';
import { Label, SectionHeader, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';
import { FormField } from '@/components/landing/ui/FormField';

export const metadata = pageMetadata({
  title: 'Partnerprogramm – 15 % Provision',
  description:
    'Partnerprogramm von DPP-Flash: Empfehlen Sie Digitale Produktpässe an Hersteller und Importeure und erhalten Sie 15 % Provision auf den Netto-Umsatz vermittelter Kunden.',
  path: ROUTES.partnerProgram,
});

const APPLY = 'bewerbung';

const PROFILES = [
  { name: 'profil_agentur', value: 'Agentur/Subunternehmer', label: 'Agentur / Subunternehmer' },
  { name: 'profil_creator', value: 'Creator/Publisher', label: 'Content Creator / Publisher' },
  { name: 'profil_berater', value: 'Berater', label: 'Berater / Dienstleister' },
];

const CHANNELS = ['Social Media', 'Kundenprojekte', 'E-Mail-Liste / Newsletter', 'Direktes Netzwerk', 'Sonstiges'];

const CONTROL = cn(
  'mt-2 block w-full rounded-ctl border border-line-strong bg-surface px-3.5 py-2.5 text-base text-ink hover:border-ink-muted',
  FOCUS_RING,
);

const FAQ = [
  {
    question: 'Wann und wie wird ausgezahlt?',
    answer:
      'Provisionen werden monatlich abgerechnet und über die im Partner-Dashboard hinterlegte Auszahlungsart ausgezahlt, z. B. per Banküberweisung. Details erhalten Sie nach der Freischaltung.',
  },
  {
    question: 'Gibt es eine Mindestauszahlung?',
    answer: 'Nein. Auch kleine Beträge werden mit der monatlichen Abrechnung ausgezahlt.',
  },
  {
    question: 'Darf ich bezahlte Werbung auf den Partner-Link schalten?',
    answer:
      'Ja, solange Sie unsere Markenrichtlinien einhalten und keine irreführenden Zusagen machen. Keywords stimmen wir bei Bedarf gerne vorab mit Ihnen ab.',
  },
  {
    question: 'Wie werden Vermittlungen erfasst?',
    answer:
      'Tracking und Zuordnung, einschließlich Cookie-Laufzeit, regeln Partnervertrag und Dashboard. Die finalen Werte teilen wir Ihnen bei der Freischaltung mit.',
  },
];

export default function PartnerProgramPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Partnerprogramm', href: ROUTES.partnerProgram },
        ]}
        label="Partnerprogramm"
        title="Empfehlen Sie DPP-Flash. Erhalten Sie 15 % Provision."
        intro="Für Agenturen, Berater und Publisher mit Zugang zu Herstellern und Importeuren: Sie empfehlen DPP-Flash, Ihre Kontakte setzen ihren Digitalen Produktpass um, Sie werden am Netto-Umsatz beteiligt."
        actions={
          <ButtonLink href={`#${APPLY}`} size="lg">
            Als Partner bewerben
          </ButtonLink>
        }
        meta={['15 % auf den Netto-Umsatz', 'Monatliche Auszahlung', 'Keine Mindestauszahlung']}
      />

      <EnterpriseSection tone="muted" labelledBy="vorteile">
        <SectionHeader id="vorteile" label="Vorteile" title="Was Sie als Partner erhalten." />
        <StepCards
          columns={4}
          items={[
            {
              title: 'Provision',
              text: '15 % auf den Netto-Umsatz der vermittelten Kunden, transparent im Dashboard, ohne Staffeln.',
            },
            {
              title: 'Klarer Bedarf',
              text: 'Batterieverordnung und ESPR schaffen eine Pflicht mit Stichtag. Das Produkt ist in einem Satz erklärt.',
            },
            {
              title: 'Verlässliche Abrechnung',
              text: 'Monatliche Abrechnung, Auszahlung über die von Ihnen gewählte Methode.',
            },
            {
              title: 'Werbemittel',
              text: 'Persönlicher Partner-Link, Textvorlagen, Banner und Argumentationshilfen für den Start.',
            },
          ]}
        />
      </EnterpriseSection>

      <EnterpriseSection labelledBy="ablauf">
        <SectionHeader id="ablauf" label="Ablauf" title="In drei Schritten zum Partner." />
        <StepCards
          items={[
            { title: 'Bewerben', text: 'Formular ausfüllen. Wir prüfen Ihr Profil und schalten Ihren Partner-Zugang frei.' },
            { title: 'Empfehlen', text: 'Partner-Link in Kundenprojekten, Newsletter, Social Media oder im direkten Gespräch nutzen.' },
            { title: 'Provision erhalten', text: 'Für jeden Vertrag über Ihren Link werden Sie automatisch mit 15 % beteiligt.' },
          ]}
        />
      </EnterpriseSection>

      <EnterpriseSection tone="muted" labelledBy="zielgruppe">
        <SplitText
          aside={
            <>
              <Label>Zielgruppe</Label>
              <h2 id="zielgruppe" className={cn('mt-4 text-3xl text-ink sm:text-4xl', DISPLAY)}>
                Für wen das Programm passt.
              </h2>
            </>
          }
        >
          <p>
            Wir arbeiten mit Partnern, die bereits Zugang zu Herstellern, Importeuren oder Compliance-Verantwortlichen
            haben. So können wir Bewerbungen schnell bearbeiten.
          </p>
          <CheckList
            items={[
              'Agenturen und Subunternehmer mit Kunden in Produktion, E-Commerce oder Supply Chain',
              'Content Creator und Publisher zu Nachhaltigkeit, Produktion, Regulierung oder B2B-Software',
              'Berater und Dienstleister für QM, CSR, Produktsicherheit oder Digitalisierung im Mittelstand',
            ]}
          />
        </SplitText>
      </EnterpriseSection>

      <EnterpriseSection id={APPLY} labelledBy="bewerbung-title">
        <SectionHeader
          id="bewerbung-title"
          label="Bewerbung"
          title="Jetzt als Partner bewerben."
          intro="Kurze Angaben genügen. Nach der Prüfung melden wir uns mit Zugang zum Partner-Portal und Ihren persönlichen Links."
        />
        <form action={FORM.action} method="POST" className={cn(CARD, 'mt-10 p-6 sm:p-8')}>
          <input type="hidden" name="_subject" value="Partner-Bewerbung, DPP-Flash" />
          <input type="hidden" name="_next" value={`${SITE_URL}${ROUTES.partnerProgram}?sent=1#${APPLY}`} />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Name" name="name" autoComplete="name" required />
            <FormField label="E-Mail" name="email" type="email" autoComplete="email" placeholder="name@unternehmen.de" required />
            <FormField
              label="Firma / Website"
              name="company"
              autoComplete="organization"
              required
              className="sm:col-span-2"
            />

            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium text-ink">Ihr Profil (Mehrfachauswahl möglich)</legend>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                {PROFILES.map((profile) => (
                  <label key={profile.name} className="inline-flex items-center gap-2 text-ink">
                    <input
                      type="checkbox"
                      name={profile.name}
                      value={profile.value}
                      className={cn('size-4 rounded border-line-strong accent-brand', FOCUS_RING)}
                    />
                    {profile.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="text-sm font-medium text-ink">
                Vertriebskanal<span aria-hidden="true" className="text-ink-muted"> *</span>
              </span>
              <select name="vertriebskanal" required defaultValue="" className={CONTROL}>
                <option value="" disabled>
                  Bitte wählen …
                </option>
                {CHANNELS.map((channel) => (
                  <option key={channel}>{channel}</option>
                ))}
              </select>
            </label>
            <FormField label="Kanal (falls Sonstiges)" name="vertriebskanal_sonstiges" placeholder="Kurz beschreiben …" />

            <FormField
              multiline
              label="Reichweite / Zielgruppe"
              name="reichweite"
              rows={4}
              required
              placeholder="z. B. Branchen, Anzahl Kontakte, bestehende Kunden im Mittelstand …"
              className="sm:col-span-2"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-muted">
              Fragen?{' '}
              <a href={`mailto:${CONTACT_CONFIG.email}`} className="text-brand hover:text-brand-hover">
                {CONTACT_CONFIG.email}
              </a>
            </p>
            <Button type="submit" size="lg" className="shrink-0">
              Bewerbung absenden
            </Button>
          </div>
        </form>
      </EnterpriseSection>

      <EnterpriseSection tone="muted" labelledBy="partner-faq">
        <SectionHeader id="partner-faq" label="FAQ" title="Häufige Fragen zum Partnerprogramm." />
        <Accordion items={FAQ} className="mt-10" />
      </EnterpriseSection>
    </SitePage>
  );
}
