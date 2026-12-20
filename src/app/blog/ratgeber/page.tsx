import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { PostCard } from '@/components/landing/pages/blog/PostCard';
import { RATGEBER_CATEGORY, getAllPosts, toMeta } from '@/components/landing/pages/blog/posts';
import { ANCHORS, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Ratgeber: Digitaler Produktpass',
  description:
    'Leitfäden zur DPP-Implementierung: ESPR einfach erklärt, Checklisten für 2027, Kosten-Nutzen für KMU und KI-gestützte Automatisierung.',
  path: ROUTES.ratgeber,
});

export default function RatgeberPage() {
  const posts = getAllPosts()
    .filter((post) => post.category === RATGEBER_CATEGORY)
    .map(toMeta);

  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Blog', href: ROUTES.blog },
          { label: 'Ratgeber', href: ROUTES.ratgeber },
        ]}
        label="Ratgeber"
        title="Digitaler Produktpass: Grundlagen, Pflichten, Umsetzung."
        intro="Ausführliche Anleitungen zur DPP-Implementierung, Checklisten für die Pflichten ab 2027, Kosten-Nutzen-Betrachtungen für KMU und der Einsatz von KI bei der Erstellung."
      />

      <EnterpriseSection tone="muted" labelledBy="leitfaeden">
        <h2 id="leitfaeden" className="sr-only">
          Alle Leitfäden
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.href} post={post} />
          ))}
        </div>
      </EnterpriseSection>

      <CtaBand
        title="Vom Leitfaden zum fertigen Pass."
        text="Wir zeigen Ihnen an einem Ihrer Produkte, wie aus vorhandenen Unterlagen ein strukturierter Batteriepass entsteht."
        actions={
          <>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} size="lg">
              Demo anfragen
            </ButtonLink>
            <ButtonLink href={ROUTES.blog} variant="secondary" size="lg">
              Alle Artikel
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
