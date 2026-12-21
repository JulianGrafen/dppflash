import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { JsonLd } from '@/app/_components/seo/JsonLd';
import { ARCHITECTURE_FLOW } from '@/data/architecture';
import { getLandingContent, type Locale } from '@/data/landing';
import { PRE_FOOTER_CTA } from '@/data/pre-footer';
import { PROBLEM_SECTION } from '@/data/problem';
import { PRODUCT_RANGE } from '@/data/product-range';
import { PROOF_POINTS } from '@/data/proof-points';
import { ROLE_TABS } from '@/data/roles';
import { ComparisonSection } from './sections/ComparisonSection';
import { ContactSection } from './sections/ContactSection';
import { EsprRoadmap } from './sections/EsprRoadmap';
import { FaqSection } from './sections/FaqSection';
import { Hero } from './sections/Hero';
import { PlatformSection } from './sections/PlatformSection';
import { PreFooterCta } from './sections/PreFooterCta';
import { ProblemSection } from './sections/ProblemSection';
import { ProductRangeSection } from './sections/ProductRangeSection';
import { ProofPointStrip } from './sections/ProofPointStrip';
import { SiteFooter } from './sections/SiteFooter';
import { SiteHeader } from './sections/SiteHeader';
import { StandardsSection } from './sections/StandardsSection';
import { TrustGrid } from './sections/TrustGrid';
import { FOCUS_RING, ROUTES, SITE_URL } from './tokens';

const SKIP_LINK_LABEL: Record<Locale, string> = { de: 'Zum Inhalt springen', en: 'Skip to content', fr: 'Aller au contenu' };

export function landingMetadata(locale: Locale): Metadata {
  const { meta } = getLandingContent(locale);
  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: ROUTES.home[locale],
      languages: { de: ROUTES.home.de, en: ROUTES.home.en, fr: ROUTES.home.fr, 'x-default': ROUTES.home.de },
    },
    openGraph: { title: meta.title, description: meta.description, url: ROUTES.home[locale], type: 'website' },
  };
}

export function LandingPage({ locale }: { locale: Locale }) {
  const content = getLandingContent(locale);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: content.faq.items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <div lang={locale} className="min-h-screen bg-surface text-ink antialiased">
      <a
        href="#inhalt"
        className={cn(
          'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-ctl focus:bg-brand focus:px-4 focus:py-2 focus:text-white',
          FOCUS_RING,
        )}
      >
        {SKIP_LINK_LABEL[locale]}
      </a>

      <SiteHeader content={content} />

      {/* Globale main-Regeln (max-width 48rem, Umbruch) gelten der Pass-Ansicht und werden hier neutralisiert. */}
      <main id="inhalt" className="m-0 max-w-none p-0 [overflow-wrap:normal] [word-break:normal]">
        <Hero hero={content.hero} />
        <TrustGrid trust={content.trust} standards={content.standards.items} locale={locale} />
        <ProofPointStrip content={PROOF_POINTS[locale]} />
        {/* Dramaturgie: Problem → Lösung (Plattform) → Einordnung (Vergleich) */}
        <ProblemSection content={PROBLEM_SECTION[locale]} />
        {/* Reihenfolge entspricht der Hauptnavigation */}
        <PlatformSection platform={content.platform} roles={ROLE_TABS[locale]} />
        <ProductRangeSection content={PRODUCT_RANGE[locale]} />
        <ComparisonSection comparison={content.comparison} />
        <StandardsSection standards={content.standards} architecture={ARCHITECTURE_FLOW[locale]} />
        <EsprRoadmap roadmap={content.roadmap} />
        <FaqSection faq={content.faq} locale={locale} />
        <ContactSection contact={content.contact} locale={locale} />
      </main>

      <PreFooterCta content={PRE_FOOTER_CTA[locale]} />
      <SiteFooter content={content} />
      <JsonLd schema={faqSchema} />
    </div>
  );
}
