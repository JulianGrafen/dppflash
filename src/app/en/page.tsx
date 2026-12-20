import { LandingPage, landingMetadata } from '@/components/landing/LandingPage';

export const metadata = landingMetadata('en');

export default function HomePageEn() {
  return <LandingPage locale="en" />;
}
