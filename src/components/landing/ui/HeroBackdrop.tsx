import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Dekoratives Hintergrundbild für Heros: rechts verankert, nach links und unten weich in die Fläche ausgeblendet.
 * Der weiße Verlauf links reicht bis ca. 50 % der Bildbreite, damit Headline, Subline und CTAs auf ruhigem Weiß stehen.
 * Mobil liegt es abgeschwächt hinter dem Text, damit der Kontrast stimmt.
 * Der Eltern-Container braucht `relative isolate overflow-hidden`.
 */
export function HeroBackdrop({ image, className }: { image: StaticImageData; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 opacity-20 lg:left-auto lg:w-[60%] lg:opacity-100',
        '[mask-image:linear-gradient(to_bottom,#000_40%,transparent)]',
        'lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,transparent_12%,#000_50%),linear-gradient(to_bottom,#000_60%,transparent)]',
        className,
      )}
    >
      <Image src={image} alt="" fill priority placeholder="blur" sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
    </div>
  );
}
