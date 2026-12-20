import { cn } from '@/lib/utils';
import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { FactList, SplitText, StepCards } from '@/components/landing/page/blocks';
import { CONTACT_CONFIG, DISPLAY, ROUTES } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { CheckList } from '@/components/landing/ui/CheckList';
import { Label, SectionHeader, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Für Investoren',
  description:
    'DPP-Flash: B2B-SaaS für den EU-Digitalen Produktpass. Regulatorisch getriebener Markt, KI-gestützte Automatisierung für den Mittelstand. Unterlagen unter NDA.',
  path: ROUTES.investors,
});

const REQUEST = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent('Investorenanfrage')}`;

export default function InvestorsPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Investoren', href: ROUTES.investors },
        ]}
        label="Investor Relations"
        title="Regulierung schafft eine Kategorie. Wir automatisieren die Compliance."
        intro="DPP-Flash ist B2B-SaaS für den EU-Digitalen Produktpass: KI extrahiert Daten aus PDFs, schließt Lücken in der Lieferkette und veröffentlicht Pässe mit GS1 Digital Link und QR-Code."
        aside={
          <FactList
            items={[
              { value: '18.02.2027', label: 'Pflicht Batteriepass' },
              { value: 'ab 79 €', label: 'Veröffentlichte Preise / Monat' },
              { value: '21 Tage', label: 'Self-Service-Pilot' },
              { value: 'NDA', label: 'Deck & Kennzahlen' },
            ]}
          />
        }
      />

      <EnterpriseSection tone="muted" labelledBy="markt">
        <SplitText
          aside={
            <>
              <Label>Markt</Label>
              <h2 id="markt" className={cn('mt-4 text-3xl text-ink sm:text-4xl', DISPLAY)}>
                Pflicht-Compliance trifft auf fragmentierte Daten.
              </h2>
            </>
          }
        >
          <CheckList
            items={[
              'Ab 2027 verlangen die Batterieverordnung und schrittweise die ESPR maschinenlesbare Produktdaten – Excel-Listen reichen nicht mehr.',
              'Sehr viele Hersteller und Importeure in der EU sind betroffen; Enterprise-Suiten passen selten zu PDF-lastigen Mittelständlern.',
              'Wiederkehrendes SaaS plus langfristige Bereitstellung der Pässe passt zu den Aufbewahrungs- und Prüfpflichten.',
            ]}
          />
        </SplitText>
      </EnterpriseSection>

      <EnterpriseSection labelledBy="produkt">
        <SectionHeader
          id="produkt"
          label="Produkt & Go-to-Market"
          title="Live-MVP, Pilotphase, klare Positionierung."
          more={{ label: 'Preise ansehen', href: ROUTES.pricing }}
        />
        <StepCards
          items={[
            {
              title: 'Automatisierung als Einstieg',
              points: [
                'PDF-first-Ingestion und KI-Extraktion statt Implementierungsprojekt',
                'Validierung gegen regulatorische Schemata; Ausgabe als JSON-LD und GS1 Digital Link',
              ],
            },
            {
              title: 'Go-to-Market',
              points: [
                'Self-Service-Stufen und 21-Tage-Pilot',
                'Fachinhalte zu Batteriepass und ESPR',
                'Presse und Startup-Netzwerke in NRW',
              ],
            },
            {
              title: 'Roadmap',
              points: [
                'Lieferanten-Workflows und Portfolio-Skalierung auf der Kern-Pipeline',
                'Produktlaunch zur Durchsetzung 2027',
              ],
            },
          ]}
        />
      </EnterpriseSection>

      <EnterpriseSection tone="muted" labelledBy="investment">
        <SplitText
          aside={
            <>
              <Label>Investment</Label>
              <h2 id="investment" className={cn('mt-4 text-3xl text-ink sm:text-4xl', DISPLAY)}>
                Gespräche mit passenden Angels und Seed-Fonds.
              </h2>
            </>
          }
        >
          <p>
            Deck, Kennzahlen und Erkenntnisse aus der Pilotphase teilen wir unter NDA. Fokus: EU-Compliance-SaaS,
            kapitaleffizienter Vertrieb und Tiefe in der Automatisierung.
          </p>
          <p>
            Typische Mittelverwendung: Engineering (Lieferanten-Workflows, Skalierung), Vertrieb in DACH-Fertigungsbranchen
            und Compliance-Zertifizierungen.
          </p>
          <p>
            Drei Gründer aus dem Raum Köln: technischer CEO, Marketing/Vertrieb und CTO.{' '}
            <a href={`${ROUTES.about}#team`} className="font-medium text-brand underline underline-offset-4">
              Zum Team
            </a>
          </p>
        </SplitText>
      </EnterpriseSection>

      <CtaBand
        title="Investoren-Unterlagen anfordern."
        text="Schreiben Sie uns für Zugang zum Deck oder einen 30-minütigen Call mit dem Gründerteam."
        actions={
          <>
            <ButtonLink href={REQUEST} size="lg">
              Unterlagen anfragen
            </ButtonLink>
            <ButtonLink href={ROUTES.interactiveDemo} variant="secondary" size="lg">
              Zur Demo
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
