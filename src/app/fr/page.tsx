import { LandingPage, landingMetadata } from '@/components/landing/LandingPage';

export const metadata = landingMetadata('fr');

export default function HomePageFr() {
  return <LandingPage locale="fr" />;
}
