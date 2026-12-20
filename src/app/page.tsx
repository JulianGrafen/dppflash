import { LandingPage, landingMetadata } from '@/components/landing/LandingPage';

export const metadata = landingMetadata('de');

export default function HomePage() {
  return <LandingPage locale="de" />;
}
