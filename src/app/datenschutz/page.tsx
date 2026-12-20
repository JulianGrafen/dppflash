import { LegalPage, legalMetadata } from '@/components/landing/pages/legal/LegalPage';
import { ROUTES } from '@/components/landing/tokens';

const SOURCE = { file: 'datenschutz.html', title: 'Datenschutzerklärung', path: ROUTES.privacy } as const;

export const metadata = legalMetadata(SOURCE);

export default function Page() {
  return <LegalPage {...SOURCE} />;
}
