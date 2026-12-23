import Image from "next/image";
import { cn } from "@/lib/utils";
import madeInGermany from "../assets/badge-made-in-germany.png";
import type { LandingContent } from "@/data/landing/types";
import { CONTAINER, FOCUS_RING, LABEL, NUMERIC, ROUTES } from "../tokens";
import { Logo } from "../ui/Logo";
import { PartnerBar } from "./PartnerBar";

interface SiteFooterProps {
  content: LandingContent;
}

const FOOTER_LINK = cn("rounded-ctl text-ink-muted hover:text-ink", FOCUS_RING);

/** Kompakter Enterprise-Footer: Marke, vier Spalten, rechtliche Angaben mit Standort. */
export function SiteFooter({
  content: { footer, header, locale },
}: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <PartnerBar locale={locale} />
      <footer className="border-t border-line bg-surface-muted">
        <div className={cn(CONTAINER, "py-12 sm:py-14")}>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Logo href={ROUTES.home[locale]} label={header.homeLabel} />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
                {footer.tagline}
              </p>
              <Image
                src={madeInGermany}
                alt="Software made in Germany"
                className="mt-6 h-16 w-auto"
              />
            </div>

            <nav aria-label={footer.navLabel} className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {footer.columns.map(({ title, links }) => (
                  <div key={title}>
                    <h2 className={LABEL}>{title}</h2>
                    <ul className="mt-4 space-y-2.5 text-sm">
                      {links.map(({ label, href }) => (
                        <li key={label}>
                          <a href={href} className={FOOTER_LINK}>
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-ink-muted sm:flex-row md:text-xs sm:items-center sm:justify-between">
            <p>
              © {year} {footer.copyright}
            </p>
            <p className={NUMERIC}>
              {footer.legal.company} · {footer.legal.address} ·{" "}
              {footer.legal.country}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
