// Blog-Quelle für die Next-Routen /blog/…
// - pSEO-Artikel: Metadaten aus content/blog/*.json, Text aus content/blog-source/<slug>/index.html
// - Handgeschriebene Beiträge und Ratgeber: Metadaten und Text aus dem statischen HTML in content/blog-source
// content/blog-source ist der Stand der alten statischen Seiten. Nicht aus blog/ lesen: Dort liegt seit
// dem Static Export die gerenderte Next-Ausgabe – ein erneuter Build fände darin keinen Artikeltext.
// So bleiben URLs und Inhalte identisch; nur die Darstellung wird neu.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { cache } from 'react';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'content', 'blog-source');
const JSON_DIR = path.join(ROOT, 'content', 'blog');

export type PostKind = 'pseo' | 'ratgeber' | 'news';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PostMeta {
  kind: PostKind;
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  /** ISO-Datum JJJJ-MM-TT */
  date: string;
  readingMinutes?: number;
}

export interface Post extends PostMeta {
  intro?: string;
  html: string;
  faq: FaqItem[];
}

/** Handgeschriebene Unternehmens- und Medienbeiträge mit fester Rubrik. */
const NEWS: Record<string, string> = {
  'dpp-flash-wdr-lokalzeit-koeln-2026': 'Medien',
  'dpp-flash-koelner-stadt-anzeiger-2026': 'Medien',
  'dppflash-wird-mit-kleap-award-ausgezeichnet': 'Unternehmen',
  'dpp-flash-business-champion-2026': 'Unternehmen',
  'zwei-auszeichnungen-dpp-flash-2026': 'Unternehmen',
};

export const RATGEBER_CATEGORY = 'Ratgeber';

/* ---------------- HTML-Hilfen ---------------- */

const read = (file: string) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '');

const decode = (text: string) =>
  text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const stripTags = (html: string) => decode(html.replace(/<[^>]+>/g, ' '));

const first = (html: string, re: RegExp) => html.match(re)?.[1];

/** Liefert das Element ab `startIndex` inklusive aller verschachtelten gleichnamigen Tags. */
function balanced(html: string, startIndex: number, tag: string): string {
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'gi');
  re.lastIndex = startIndex;
  let depth = 0;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(startIndex, m.index + m[0].length);
  }
  return html.slice(startIndex);
}

/** Innerer Inhalt des ersten Elements, dessen öffnender Tag auf `opener` passt. */
function innerOf(html: string, opener: RegExp, tag: string): string {
  const match = opener.exec(html);
  if (!match) return '';
  const outer = balanced(html, match.index, tag);
  return outer.slice(outer.indexOf('>') + 1, outer.lastIndexOf('</'));
}

/** Entfernt Altlasten des alten Designs (Inline-Styles, Klassen, i18n-Attribute, Skripte). */
export function cleanHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\s(?:style|class|data-[\w-]+|on\w+)="[^"]*"/gi, '')
    .replace(/href="https:\/\/dppflash\.de\//g, 'href="/')
    .replace(/href="\/scan\.html"/g, 'href="/readiness-check/"')
    .replace(/href="\/experience\.html"/g, 'href="/demo/"')
    .replace(/href="\/(impressum|datenschutz|agb)\.html"/g, 'href="/$1/"')
    .replace(/href="\/pricing"/g, 'href="/pricing/"')
    .replace(/<p>\s*<a href="\/blog\/">[^<]*Zurück[^<]*<\/a>\s*<\/p>/gi, '')
    .trim();
}

function datePublished(html: string) {
  return first(html, /"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/) ?? '2026-01-01';
}

function metaDescription(html: string) {
  return decode(first(html, /<meta\s+name="description"\s+content="([^"]*)"/i) ?? '');
}

function faqFromLdJson(html: string): FaqItem[] {
  const blocks = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) ?? [];
  for (const block of blocks) {
    try {
      const data = JSON.parse(block.replace(/<\/?script[^>]*>/g, ''));
      const items = (Array.isArray(data) ? data : [data]).find((entry) => entry['@type'] === 'FAQPage');
      if (items?.mainEntity) {
        return items.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({
          question: q.name,
          answer: stripTags(q.acceptedAnswer.text),
        }));
      }
    } catch {
      /* ungültiges JSON-LD ignorieren */
    }
  }
  return [];
}

/* ---------------- Loader je Beitragsart ---------------- */

interface PseoJson {
  url_slug: string;
  meta_title: string;
  meta_description: string;
  h1_title: string;
  reading_time_minutes: number;
  category: string;
  date_published: string;
  content_markdown: string;
  faq_schema: FaqItem[];
}

function pseoMarkdownToHtml(markdown: string): string {
  marked.setOptions({ gfm: true, headerIds: false, mangle: false });
  const html = marked.parse(markdown) as string;
  return html.replace(/<table>/g, '<table class="compliance-table">');
}

function loadPseo(file: string): Post {
  const data = JSON.parse(fs.readFileSync(file, 'utf8')) as PseoJson;
  const html = read(path.join(BLOG_DIR, data.url_slug, 'index.html'));
  let body = innerOf(html, /<div class="article-body[^"]*">/, 'div');
  if (!stripTags(body).length && data.content_markdown?.trim()) {
    body = pseoMarkdownToHtml(data.content_markdown);
  }
  return {
    kind: 'pseo',
    slug: data.url_slug,
    href: `/blog/${data.url_slug}/`,
    title: data.h1_title,
    description: data.meta_description,
    category: data.category,
    date: data.date_published,
    readingMinutes: data.reading_time_minutes,
    html: cleanHtml(body),
    faq: data.faq_schema ?? [],
  };
}

function loadNews(slug: string): Post {
  const html = read(path.join(BLOG_DIR, slug, 'index.html'));
  const body = innerOf(html, /<div class="post-content">/, 'div');
  return {
    kind: 'news',
    slug,
    href: `/blog/${slug}/`,
    title: stripTags(first(html, /<h1[^>]*>([\s\S]*?)<\/h1>/) ?? slug),
    description: metaDescription(html),
    category: NEWS[slug],
    date: datePublished(html),
    html: cleanHtml(body),
    faq: faqFromLdJson(html),
  };
}

function loadRatgeber(slug: string): Post {
  const html = read(path.join(BLOG_DIR, 'ratgeber', slug, 'index.html'));
  const articleStart = html.search(/<article class="ratgeber-article">/);
  const article = articleStart >= 0 ? balanced(html, articleStart, 'article') : '';
  const headerEnd = article.indexOf('</header>');
  const afterHeader = headerEnd >= 0 ? article.slice(headerEnd + '</header>'.length) : article;
  const stops = [
    '<section class="article-cta-section"',
    '<footer class="article-footer"',
    '<section class="related-articles"',
    '<section class="faq-section"',
  ]
    .map((marker) => afterHeader.indexOf(marker))
    .filter((index) => index >= 0);
  const end = stops.length ? Math.min(...stops) : afterHeader.lastIndexOf('</article>');
  const minutes = first(html, /Lesezeit:\s*(\d+)/);
  // Ältere Vorlage ohne <article class="ratgeber-article">: Inhalt steckt in .post-content
  const body = article
    ? afterHeader.slice(0, end >= 0 ? end : undefined)
    : innerOf(html, /<div class="post-content">/, 'div');

  return {
    kind: 'ratgeber',
    slug,
    href: `/blog/ratgeber/${slug}/`,
    title: stripTags(first(article || html, /<h1[^>]*>([\s\S]*?)<\/h1>/) ?? slug),
    description: metaDescription(html),
    category: RATGEBER_CATEGORY,
    date: datePublished(html),
    readingMinutes: minutes ? Number(minutes) : undefined,
    intro: stripTags(first(article, /<p class="article-intro">([\s\S]*?)<\/p>/) ?? '') || undefined,
    html: cleanHtml(body),
    faq: faqFromLdJson(html),
  };
}

/* ---------------- Öffentliche API ---------------- */

const byDateDesc = (a: PostMeta, b: PostMeta) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'de');

const ratgeberSlugs = () =>
  fs
    .readdirSync(path.join(BLOG_DIR, 'ratgeber'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(BLOG_DIR, 'ratgeber', entry.name, 'index.html')))
    .map((entry) => entry.name);

export const getAllPosts = cache((): Post[] => {
  const pseo = fs
    .readdirSync(JSON_DIR)
    .filter((file) => file.endsWith('.json'))
    .map((file) => loadPseo(path.join(JSON_DIR, file)));
  const news = Object.keys(NEWS).map(loadNews);
  const ratgeber = ratgeberSlugs().map(loadRatgeber);
  return [...pseo, ...news, ...ratgeber].sort(byDateDesc);
});

export const toMeta = ({ html: _html, faq: _faq, intro: _intro, ...meta }: Post): PostMeta => meta;

export const getPost = (kind: 'blog' | 'ratgeber', slug: string) =>
  getAllPosts().find((post) => post.slug === slug && (kind === 'ratgeber' ? post.kind === 'ratgeber' : post.kind !== 'ratgeber'));

/** Verwandte Beiträge: gleiche Rubrik zuerst, dann die neuesten. */
export function relatedPosts(post: Post, count = 3): PostMeta[] {
  const others = getAllPosts().filter((candidate) => candidate.href !== post.href);
  const same = others.filter((candidate) => candidate.category === post.category);
  return [...same, ...others.filter((candidate) => candidate.category !== post.category)]
    .slice(0, count)
    .map(toMeta);
}

export { formatDate } from './format';
