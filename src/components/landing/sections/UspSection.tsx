import { Plug, Send, ShieldCheck } from "lucide-react";
import type { LandingContent } from "@/data/landing/types";
import { EnterpriseSection, SectionHeader } from "../ui/EnterpriseSection";

/** Reihenfolge entspricht den Karten: deterministische KI, Outreach, Konnektoren. */
const ICONS = [ShieldCheck, Send, Plug];

/**
 * Die drei Alleinstellungsmerkmale im Detail, direkt vor dem Vergleich.
 * Desktop drei Spalten, mobil gestapelt.
 */
export function UspSection({
  usps: { label, title, intro, items },
}: {
  usps: LandingContent["usps"];
}) {
  return (
    <EnterpriseSection labelledBy="usps-title">
      <SectionHeader
        id="usps-title"
        label={label}
        title={title}
        intro={intro}
      />

      <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line md:mt-12 lg:grid-cols-3">
        {items.map((item, i) => {
          const Icon = ICONS[i] ?? ShieldCheck;
          return (
            <li
              key={item.title}
              className="flex flex-col bg-surface p-5 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-ctl border border-line bg-surface-muted text-brand"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink text-balance">
                {item.title}
              </h3>
              <p className="mt-1 text-base font-medium text-brand md:text-[0.9375rem]">
                {item.lead}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted md:text-[0.9375rem]">
                {item.text}
              </p>
            </li>
          );
        })}
      </ul>
    </EnterpriseSection>
  );
}
