import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Dekoratives Hintergrundbild für Heros: rechts verankert, nach links und unten weich in die Fläche ausgeblendet.
 * Ab Desktop 82 % breit; der Verlauf blendet links bis ca. 40 % der Bildbreite aus – der Text darf über dem Bild stehen.
 * Mobil liegt es abgeschwächt hinter dem Text, damit der Kontrast stimmt.
 * Der Eltern-Container braucht `relative isolate overflow-hidden`.
 */
export function HeroBackdrop({ image, className }: { image: StaticImageData; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 opacity-20 lg:left-auto lg:w-[82%] lg:opacity-100',
        '[mask-image:linear-gradient(to_bottom,#000_40%,transparent)]',
        'lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,transparent_4%,#000_42%),linear-gradient(to_bottom,#000_60%,transparent)]',
        className,
      )}
    >
      <Image src={image} alt="" fill priority placeholder="blur" sizes="(min-width: 1024px) 82vw, 100vw" className="object-cover" />
    </div>
  );
}
