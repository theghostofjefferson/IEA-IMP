import { Link } from "react-router";

import { CountUp } from "@/components/site/CountUp";
import { FINDINGS, FINDINGS_UPDATED } from "@/components/notices/PreliminaryFindings";
import { DISCRIMINATION_NOTICE } from "@/data/notices";

/**
 * The headline figures of the discrimination research, set as a ruled row in the
 * same idiom as the stats row beneath it, so it reads as part of the masthead
 * rather than a banner laid on top. Short captions here; the notice carries the
 * full wording and the qualifications, and the row links straight to it.
 */
export function FindingsBand() {
  return (
    <section aria-label="Preliminary findings on discrimination in schools" className="mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div>
          <p className="type-label text-bronze-ink">Preliminary findings · research on discrimination</p>
          <p className="type-caption mt-1 text-ink-faint">{FINDINGS_UPDATED}</p>
        </div>
        <Link
          to={`/notices#${DISCRIMINATION_NOTICE.id}`}
          className="type-caption text-bronze-ink underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          Read the notice &rarr;
        </Link>
      </div>

      <ul className="mt-3 grid grid-cols-1 divide-y divide-rule-soft border-y border-rule-soft sm:grid-cols-3 sm:divide-y-0">
        {FINDINGS.filter((f) => f.home).map((f, i) => (
          <li
            key={f.value}
            className={i > 0 ? "grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 py-3 sm:block sm:border-l sm:border-rule-soft sm:px-4 sm:py-4 lg:px-5" : "grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 py-3 sm:block sm:py-4 sm:pr-4"}
          >
            <div className="min-w-0">
              <p className="type-caption text-xs uppercase tracking-[0.06em] text-ink-faint sm:min-h-4 sm:text-[0.65rem] sm:tracking-[0.12em]">
                {f.lead.replace(/ students$/i, "")}
              </p>
              <p className="mt-0.5 whitespace-nowrap font-serif text-3xl font-bold leading-none tabular-nums text-bronze-ink sm:text-4xl lg:text-5xl">
                <CountUp to={f.value} decimals={1} suffix="%" durationMs={1600} delayMs={i * 160} />
              </p>
            </div>
            <div className="min-w-0 sm:mt-2">
              <p className="type-caption text-xs leading-snug text-ink-muted sm:text-sm">{f.short}</p>
              <p className="type-caption mt-1 text-xs leading-snug text-ink-faint">{f.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
