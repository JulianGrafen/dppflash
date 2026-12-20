import Image from 'next/image';
import { cn } from '@/lib/utils';
import logoMono from '../assets/logo-mono.png';
import { FOCUS_RING } from '../tokens';

interface LogoProps {
  href: string;
  label: string;
  priority?: boolean;
  className?: string;
}

/** Offizielles DPP-Flash-Logo, monochrom in Navy #0B1220 (aus dem Original abgeleitet, ohne Lila). */
export function Logo({ href, label, priority = false, className }: LogoProps) {
  return (
    <a href={href} aria-label={label} className={cn('inline-flex shrink-0 items-center rounded-ctl', FOCUS_RING, className)}>
      <Image src={logoMono} alt="" priority={priority} className="h-7 w-auto sm:h-8" />
    </a>
  );
}
