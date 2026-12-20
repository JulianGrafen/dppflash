// src/app/(auth)/login/page.tsx
// Platzhalter bis zur Anmeldung im Kundenbereich (Step 2: Supabase Auth).
// Verlinkt aus der Hauptnavigation („Anmelden“) über ROUTES.login.
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { ANCHORS, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';

export const metadata = {
  ...pageMetadata({
    title: 'Anmelden',
    description: 'Kundenzugang zur DPP-Flash-Plattform.',
    path: ROUTES.login,
  }),
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Anmelden', href: ROUTES.login },
        ]}
        label="Kundenzugang"
        title="Anmeldung zur Plattform"
        intro="Die Online-Anmeldung für Kunden wird derzeit eingerichtet. Für Zugang zu Ihrem Konto oder eine Demo wenden Sie sich bitte direkt an uns."
        actions={
          <>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} size="lg">
              Kontakt aufnehmen
            </ButtonLink>
            <ButtonLink href={ROUTES.samplePass} variant="secondary" size="lg">
              Live-Musterpass öffnen
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
