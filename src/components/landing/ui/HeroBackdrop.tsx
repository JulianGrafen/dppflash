import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Dekoratives Hintergrundbild für Heros (ab lg): rechts verankert, 82 % breit, nach links und unten
 * weich in die Fläche ausgeblendet – der Text darf über dem Bild stehen.
 * Mobil wird es ausgeblendet; dort zeigt HeroImageMobile das Bild als eigenen Block ohne Verlauf.
 * Der Eltern-Container braucht `relative isolate overflow-hidden`.
 */
export function HeroBackdrop({ image, className }: { image: StaticImageData; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[82%] lg:block',
        '[mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,transparent_4%,#000_42%),linear-gradient(to_bottom,#000_60%,transparent)]',
        className,
      )}
    >
      <Image src={image} alt="" fill priority placeholder="blur" sizes="82vw" className="object-cover" />
    </div>
  );
}

/** Mobile Variante (< lg): Bild als eigener Block in voller Deckkraft, ohne Verlauf. */
export function HeroImageMobile({ image, className }: { image: StaticImageData; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('relative aspect-[16/10] overflow-hidden rounded-box lg:hidden', className)}>
      <Image src={image} alt="" fill placeholder="blur" sizes="100vw" className="object-cover" />
    </div>
  );
}
