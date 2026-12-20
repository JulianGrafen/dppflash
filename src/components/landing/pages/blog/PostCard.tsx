import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '../../icons';
import { CARD, FOCUS_RING } from '../../tokens';
import type { PostMeta } from './posts';
import { formatDate } from './format';

/** Karte für Ratgeber-Teaser und verwandte Beiträge. Die ganze Karte ist klickbar. */
export function PostCard({ post, className }: { post: PostMeta; className?: string }) {
  return (
    <article className={cn(CARD, 'group relative flex flex-col p-6 transition-colors hover:border-brand/40', className)}>
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-brand">{post.category}</p>
      <h3 className="mt-3 text-lg font-semibold leading-snug text-ink text-balance">
        <a href={post.href} className={cn('rounded-ctl after:absolute after:inset-0', FOCUS_RING)}>
          {post.title}
        </a>
      </h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted">{post.description}</p>
      <p className="mt-auto flex items-center justify-between pt-6 text-sm text-ink-muted">
        <span>
          {formatDate(post.date)}
          {post.readingMinutes ? ` · ${post.readingMinutes} Min.` : ''}
        </span>
        <ArrowRight
          {...ICON_PROPS}
          className="size-4 text-brand transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </p>
    </article>
  );
}
