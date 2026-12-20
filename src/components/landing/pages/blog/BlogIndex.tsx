'use client';

import { useId, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '../../icons';
import { FOCUS_RING } from '../../tokens';
import { Button } from '../../ui/Button';
import { formatDate } from './format';
import type { PostMeta } from './posts';

const PAGE_SIZE = 20;
const ALL = 'Alle';

interface BlogIndexProps {
  posts: PostMeta[];
  /** Rubriken in Anzeigereihenfolge mit Anzahl. */
  categories: { name: string; count: number }[];
}

/**
 * Artikelliste mit Rubrikfilter und Suche.
 * Alle Links stehen im HTML (auch die eingeklappten) – wichtig für Crawler und ohne JavaScript.
 */
export function BlogIndex({ posts, categories }: BlogIndexProps) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const searchId = useId();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      posts
        .filter((post) => category === ALL || post.category === category)
        .filter((post) => !q || `${post.title} ${post.description} ${post.category}`.toLowerCase().includes(q))
        .map((post) => post.href),
    );
  }, [posts, category, query]);

  let shown = 0;
  const visible = (href: string) => matches.has(href) && ++shown <= limit;

  const select = (name: string) => {
    setCategory(name);
    setLimit(PAGE_SIZE);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          <label htmlFor={searchId} className="text-sm font-medium text-ink">
            Artikel durchsuchen
          </label>
          <div className="relative mt-2">
            <Search {...ICON_PROPS} className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="z. B. E-Bike, Importeur, QR"
              className={cn(
                'h-10 w-full rounded-ctl border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-slate-400',
                FOCUS_RING,
              )}
            />
          </div>

          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">Rubriken</p>
          <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-0.5">
            {[{ name: ALL, count: posts.length }, ...categories].map(({ name, count }) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => select(name)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-ctl border px-3 py-1.5 text-left text-sm transition-colors lg:border-transparent',
                    category === name
                      ? 'border-brand bg-brand text-white lg:border-brand'
                      : 'border-line text-ink-muted hover:bg-surface-muted hover:text-ink',
                    FOCUS_RING,
                  )}
                >
                  <span>{name}</span>
                  <span className={cn('tabular-nums text-xs', category === name ? 'text-white/80' : 'text-slate-400')}>
                    {count}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="lg:col-span-9">
        <p aria-live="polite" className="text-sm text-ink-muted">
          {matches.size} {matches.size === 1 ? 'Artikel' : 'Artikel'}
          {category !== ALL && ` in „${category}“`}
        </p>

        <ol className="mt-4 divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.href} hidden={!visible(post.href)}>
              <article className="group relative grid gap-2 py-6 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8">
                <p className="text-sm tabular-nums text-ink-muted">{formatDate(post.date)}</p>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-brand">{post.category}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-ink group-hover:text-brand">
                    <a href={post.href} className={cn('rounded-ctl after:absolute after:inset-0', FOCUS_RING)}>
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2 line-clamp-2 leading-relaxed text-ink-muted">{post.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>

        {matches.size === 0 && (
          <p className="py-10 text-ink-muted">Keine Artikel gefunden. Versuchen Sie einen anderen Suchbegriff.</p>
        )}

        {matches.size > limit && (
          <div className="mt-8 flex justify-center">
            <Button variant="secondary" onClick={() => setLimit((value) => value + PAGE_SIZE)}>
              Weitere Artikel anzeigen ({matches.size - limit})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
