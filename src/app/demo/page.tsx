import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { DemoWalkthrough } from '@/components/landing/pages/demo/DemoWalkthrough';
import { ANCHORS, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Interaktive Demo: vom PDF zum Batteriepass',
  description:
    'Sandbox ohne Login: Sehen Sie am Beispiel eines E-Bike-Akkus, wie aus Datenblättern und Zertifikaten ein strukturierter Batteriepass mit QR-Code entsteht.',
  path: ROUTES.interactiveDemo,
});

export default function DemoPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Interaktive Demo', href: ROUTES.interactiveDemo },
        ]}
        label="Interaktive Sandbox"
        title="Vom Dokumentenordner zum veröffentlichten Batteriepass."
        intro="Sechs Schritte am Beispiel eines E-Bike-Akkus: Sie steuern, wir simulieren. Ohne Login, ohne Setup – und mit dem Blick darauf, was Öffentlichkeit, Recycler und Behörden später sehen."
      />
      <EnterpriseSection tone="muted" labelledBy="sandbox">
        <h2 id="sandbox" className="sr-only">
          Sandbox
        </h2>
        <DemoWalkthrough />
      </EnterpriseSection>
      <CtaBand
        title="Bereit für Ihren echten Batteriepass?"
        text="In der kostenlosen Pilotphase begleiten wir Sie von den ersten PDFs bis zum QR-Code."
        actions={
          <>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} size="lg">
              Pilot anfragen
            </ButtonLink>
            <ButtonLink href={ROUTES.pricing} variant="secondary" size="lg">
              Preise ansehen
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
