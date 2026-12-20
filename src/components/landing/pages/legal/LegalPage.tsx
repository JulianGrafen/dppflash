// Rechtstexte werden wortgleich aus den bestehenden Dateien (impressum.html, datenschutz.html, agb.html)
// übernommen – eine Quelle, nur die Darstellung ist neu.
import fs from 'node:fs';
import path from 'node:path';
import { PageHero } from '../../page/PageHero';
import { SitePage, pageMetadata } from '../../page/SitePage';
import { cleanHtml } from '../blog/posts';

interface LegalSource {
  file: 'impressum.html' | 'datenschutz.html' | 'agb.html';
  title: string;
  path: string;
}

function load(file: LegalSource['file']) {
  const html = fs.readFileSync(path.join(process.cwd(), file), 'utf8');
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const afterH1 = main.slice(main.indexOf('</h1>') + '</h1>'.length);
  const body = afterH1.replace(/<\/div>\s*$/, '');
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '';
  return { body: cleanHtml(body), description };
}

export function legalMetadata(source: LegalSource) {
  const { description } = load(source.file);
  return pageMetadata({ title: source.title, description: description || source.title, path: source.path });
}

export function LegalPage(source: LegalSource) {
  const { body } = load(source.file);
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: source.title, href: source.path },
        ]}
        label="Rechtliches"
        title={source.title}
      />
      <section aria-label={source.title} className="border-t border-line bg-surface py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="article-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: body }} />
        </div>
      </section>
    </SitePage>
  );
}
