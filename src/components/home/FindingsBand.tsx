import type { CSSProperties } from "react";
import { Link } from "react-router";

import { CountUp } from "@/components/site/CountUp";
import { FINDINGS, FINDINGS_UPDATED } from "@/components/notices/PreliminaryFindings";
import { DISCRIMINATION_NOTICE } from "@/data/notices";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

/** A compact percentage meter that fills once the finding enters view. */
function FindingMeter({ value, delayMs }: { value: number; delayMs: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("home-finding-meter", visible && "home-finding-meter--on")}
      style={{ "--meter-value": `${value}%`, "--meter-delay": `${delayMs}ms` } as CSSProperties}
    >
      <span />
    </div>
  );
}

/**
 * A separate, scope-labelled research module. Each figure stays with a short
 * explanation and its respondent base; the linked notice carries the complete
 * wording and qualifications.
 */
export function FindingsBand() {
  return (
    <section aria-label="Preliminary findings on discrimination in schools" className="home-findings mt-10 md:mt-14">
      <div className="home-findings-heading">
        <div>
          <p className="type-label text-bronze-ink">Separate research track · Discrimination study</p>
          <h2 className="type-heading mt-2 text-ink">Preliminary findings</h2>
          <p className="type-caption mt-2 text-ink-muted">{FINDINGS_UPDATED}</p>
        </div>
        <Link
          to={`/notices#${DISCRIMINATION_NOTICE.id}`}
          className="type-ui inline-flex w-fit items-center gap-2 border border-ink/25 px-4 py-3 font-semibold text-ink underline decoration-1 underline-offset-4 hover:border-ink"
        >
          Read the study notice <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
      <p className="home-findings-scope type-body mt-4 text-ink-muted">
        This study is published separately from The Ranking Edition 2026 and does not form part of its ranking assessment. Figures below describe the study&rsquo;s 120 completed submissions.
      </p>

      <ul className="home-finding-grid mt-6">
        {FINDINGS.filter((f) => f.home).map((f, i) => (
          <li
            key={f.value}
            className={cn("home-finding-card", i === 0 && "home-finding-card--lead")}
          >
            <div className="min-w-0">
              <p className="type-caption text-xs uppercase tracking-[0.08em] text-ink-muted">
                {f.lead}
              </p>
              <p className="home-finding-value mt-2 font-serif font-bold leading-none tabular-nums text-ink">
                <CountUp to={f.value} decimals={1} suffix="%" durationMs={1600} delayMs={i * 160} />
              </p>
            </div>
            <div className="min-w-0 sm:mt-2">
              <p className="type-body mt-3 text-ink-muted">{f.short}</p>
              <FindingMeter value={f.value} delayMs={400 + i * 160} />
              <p className="type-caption mt-3 border-t border-rule-soft pt-3 text-ink-muted">{f.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

