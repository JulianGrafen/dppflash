import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { getLandingContent } from '@/data/landing';
import { SiteFooter } from '../sections/SiteFooter';
import { SiteHeader } from '../sections/SiteHeader';
import { FOCUS_RING, SITE_URL } from '../tokens';

interface PageMetaInput {
  title: string;
  description: string;
  /** Pfad mit abschließendem Slash, z. B. "/pricing/". */
  path: string;
  type?: 'website' | 'article';
}

/** Einheitliche Metadaten für Unterseiten: Titel mit Marke, Canonical, Open Graph. */
export function pageMetadata({ title, description, path, type = 'website' }: PageMetaInput): Metadata {
  const fullTitle = title.includes('DPP-Flash') ? title : `${title} | DPP-Flash`;
  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, type, siteName: 'DPP-Flash', locale: 'de_DE' },
  };
}

/**
 * Seitenrahmen aller Unterseiten: derselbe Header, Footer und Skip-Link wie auf der Startseite.
 * Unterseiten sind (wie bisher) deutschsprachig.
 */
export function SitePage({ children }: { children: ReactNode }) {
  const content = getLandingContent('de');

  return (
    <div lang="de" className="min-h-screen bg-surface text-ink antialiased">
      <a
        href="#inhalt"
        className={cn(
          'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-ctl focus:bg-brand focus:px-4 focus:py-2 focus:text-white',
          FOCUS_RING,
        )}
      >
        Zum Inhalt springen
      </a>

      <SiteHeader content={content} />

      {/* Globale main-Regeln (max-width 48rem, Umbruch) gelten der Pass-Ansicht und werden hier neutralisiert. */}
      <main id="inhalt" className="m-0 max-w-none p-0 [overflow-wrap:normal] [word-break:normal]">
        {children}
      </main>

      <SiteFooter content={content} />
    </div>
  );
}
