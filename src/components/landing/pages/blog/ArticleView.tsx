import type { Metadata } from 'next';
import { JsonLd } from '@/app/_components/seo/JsonLd';
import { cn } from '@/lib/utils';
import { PageHero } from '../../page/PageHero';
import { SitePage, pageMetadata } from '../../page/SitePage';
import { ANCHORS, CARD, ROUTES, SITE_URL, homeAnchor } from '../../tokens';
import { Accordion } from '../../ui/Accordion';
import { ButtonLink } from '../../ui/Button';
import { CheckList } from '../../ui/CheckList';
import { SectionHeader, EnterpriseSection } from '../../ui/EnterpriseSection';
import { TextLink } from '../../ui/TextLink';
import { PostCard } from './PostCard';
import { type Post, RATGEBER_CATEGORY, formatDate, relatedPosts } from './posts';

export function articleMetadata(post: Post): Metadata {
  return pageMetadata({ title: post.title, description: post.description, path: post.href, type: 'article' });
}

/** Einheitliche Artikelansicht für Ratgeber, pSEO-Artikel und Unternehmensbeiträge. */
export function ArticleView({ post }: { post: Post }) {
  const isRatgeber = post.category === RATGEBER_CATEGORY;
  const related = relatedPosts(post);
  // Viele Artikel enthalten ihre FAQ bereits im Fließtext – dann keine zweite FAQ-Sektion.
  const showFaq = post.faq.length > 0 && !/<h2[^>]*>\s*(FAQ|Häufige Fragen)/i.test(post.html);

  const breadcrumb = [
    { label: 'Startseite', href: '/' },
    { label: 'Blog', href: ROUTES.blog },
    ...(isRatgeber ? [{ label: 'Ratgeber', href: ROUTES.ratgeber }] : []),
    { label: post.title, href: post.href },
  ];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'de-DE',
    articleSection: post.category,
    mainEntityOfPage: `${SITE_URL}${post.href}`,
    author: { '@type': 'Organization', name: 'DPP-Flash', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'DPP-Flash', logo: { '@type': 'ImageObject', url: `${SITE_URL}/favico.jpg` } },
  };

  return (
    <SitePage>
      <JsonLd schema={articleSchema} />
      {post.faq.length > 0 && (
        <JsonLd
          schema={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faq.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          }}
        />
      )}

      <PageHero
        breadcrumb={breadcrumb}
        label={post.category}
        title={post.title}
        intro={post.intro ?? (post.kind === 'news' ? post.description : undefined)}
        meta={[
          formatDate(post.date),
          ...(post.readingMinutes ? [`${post.readingMinutes} Min. Lesezeit`] : []),
          'DPP-Flash Redaktion',
        ]}
      />

      <section aria-label="Artikel" className="border-t border-line bg-surface py-14 sm:py-16">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <article className="article-prose min-w-0 lg:col-span-8" dangerouslySetInnerHTML={{ __html: post.html }} />

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className={cn(CARD, 'bg-surface-muted p-6')}>
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-brand">DPP-Flash</p>
                <p className="mt-3 text-lg font-semibold leading-snug text-ink">
                  Batteriepass aus Ihren bestehenden Dokumenten.
                </p>
                <CheckList
                  className="mt-4"
                  items={['Datenblätter und Prüfberichte als Quelle', 'Lieferanten-Nachweise anfordern', 'QR-Code und Export (JSON-LD, CSV)']}
                />
                <ButtonLink href={homeAnchor(ANCHORS.contact)} className="mt-6 w-full">
                  Demo anfragen
                </ButtonLink>
                <ButtonLink href={ROUTES.samplePass} variant="secondary" className="mt-2 w-full">
                  Beispiel-Batteriepass
                </ButtonLink>
              </div>
              <div className={cn(CARD, 'p-6')}>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Wie weit sind Ihre Daten? Der Readiness-Check zeigt Lücken in wenigen Fragen.
                </p>
                <TextLink label="Readiness-Check" href={ROUTES.readinessCheck} className="mt-3 text-sm" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {showFaq && (
        <EnterpriseSection tone="muted" labelledBy="artikel-faq">
          <SectionHeader id="artikel-faq" label="FAQ" title="Häufige Fragen zu diesem Thema." />
          <Accordion items={post.faq} className="mt-10" />
        </EnterpriseSection>
      )}

      <EnterpriseSection tone={showFaq ? 'default' : 'muted'} labelledBy="weiterlesen">
        <SectionHeader
          id="weiterlesen"
          label="Weiterlesen"
          title="Verwandte Artikel."
          more={{ label: 'Alle Artikel', href: ROUTES.blog }}
        />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {related.map((item) => (
            <PostCard key={item.href} post={item} />
          ))}
        </div>
      </EnterpriseSection>
    </SitePage>
  );
}
