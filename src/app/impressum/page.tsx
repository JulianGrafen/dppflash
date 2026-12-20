import { LegalPage, legalMetadata } from '@/components/landing/pages/legal/LegalPage';
import { ROUTES } from '@/components/landing/tokens';

const SOURCE = { file: 'impressum.html', title: 'Impressum', path: ROUTES.imprint } as const;

export const metadata = legalMetadata(SOURCE);

export default function Page() {
  return <LegalPage {...SOURCE} />;
}
