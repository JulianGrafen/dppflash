import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { ReadinessCheck } from '@/components/landing/pages/readiness/ReadinessCheck';
import { ROUTES } from '@/components/landing/tokens';
import { EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Readiness-Check Digitaler Produktpass',
  description:
    '10 Fragen, kein Account: indikative Einschätzung Ihrer Bereitschaft für Batteriepass und Digitalen Produktpass – mit Score, Regelung, Frist und nächsten Schritten.',
  path: ROUTES.readinessCheck,
});

export default function ReadinessPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Readiness-Check', href: ROUTES.readinessCheck },
        ]}
        label="Readiness-Check"
        title="Wie bereit sind Sie für den Digitalen Produktpass?"
        intro="Zehn Fragen zu Rolle, Produktgruppe, Datenlage und Verantwortlichkeiten. Sie erhalten einen Score in vier Bereichen, die für Sie geltende Regelung und konkrete nächste Schritte."
      />
      <EnterpriseSection tone="muted" labelledBy="check">
        <h2 id="check" className="sr-only">
          Fragebogen
        </h2>
        <ReadinessCheck />
      </EnterpriseSection>
    </SitePage>
  );
}
