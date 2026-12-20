import circuitBoard from '@/components/landing/assets/hero/circuit-board.jpg';
import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { BlogIndex } from '@/components/landing/pages/blog/BlogIndex';
import { PostCard } from '@/components/landing/pages/blog/PostCard';
import { RATGEBER_CATEGORY, getAllPosts, toMeta } from '@/components/landing/pages/blog/posts';
import { ANCHORS, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { SectionHeader, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Blog & Ratgeber zum Digitalen Produktpass',
  description:
    'Praxisartikel und Ratgeber zu Batteriepass, ESPR und Digitalem Produktpass – Pflichten, Datenfelder und Umsetzung für Hersteller und Importeure.',
  path: ROUTES.blog,
});

export default function BlogPage() {
  const posts = getAllPosts().map(toMeta);
  const ratgeber = posts.filter((post) => post.category === RATGEBER_CATEGORY).slice(0, 3);

  const counts = new Map<string, number>();
  for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  const categories = [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'de'));

  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Blog', href: ROUTES.blog },
        ]}
        label="Wissen"
        title="Blog & Ratgeber zum Digitalen Produktpass."
        intro="Praxisartikel für Importeure, Produktmanager und Geschäftsführung: Pflichten, Datenfelder und Umsetzung – mit Verweis auf die jeweilige Rechtsgrundlage."
        backdrop={circuitBoard}
      />

      <EnterpriseSection tone="muted" labelledBy="ratgeber">
        <SectionHeader
          id="ratgeber"
          label="Ratgeber"
          title="Grundlagen für den Einstieg."
          intro="Ausführliche Leitfäden zu ESPR, Pflichten ab 2027, Kosten und Automatisierung."
          more={{ label: 'Alle Ratgeber', href: ROUTES.ratgeber }}
        />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ratgeber.map((post) => (
            <PostCard key={post.href} post={post} />
          ))}
        </div>
      </EnterpriseSection>

      <EnterpriseSection labelledBy="artikel">
        <SectionHeader
          id="artikel"
          label="Alle Artikel"
          title="Nach Rubrik oder Stichwort finden."
          intro="Batteriekategorien, ESPR-Produktgruppen sowie Neuigkeiten aus dem Unternehmen."
        />
        <div className="mt-12">
          <BlogIndex posts={posts} categories={categories} />
        </div>
      </EnterpriseSection>

      <CtaBand
        tone="muted"
        title="Wie weit ist Ihr Batteriepass?"
        text="Der Readiness-Check zeigt in wenigen Fragen, welche Daten bereits vorliegen und wo Lücken sind."
        actions={
          <>
            <ButtonLink href={ROUTES.readinessCheck} size="lg">
              Readiness-Check starten
            </ButtonLink>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} variant="secondary" size="lg">
              Demo anfragen
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
