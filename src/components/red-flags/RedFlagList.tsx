import { useMemo, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";

import { Monogram } from "@/components/data-display/Monogram";
import { useReveal } from "@/hooks/useReveal";
import { hidesUnderReview, RESTRICTED_LABEL, UNDER_REVIEW_NOTE } from "@/config/restrictions";
import { redFlags } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Fisher–Yates shuffle over a fresh copy, so the source array is never
 * mutated and every element has an equal chance at every position.
 */
function shuffled<T>(list: readonly T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

/**
 * The curated red-flag list, in a different order on every load.
 *
 * **No rank, no score.** The red-flag list is a separate set of schools with
 * published reasons, not a slice of the ranking. Shuffling is deliberate: a
 * fixed order would imply a severity ranking the site does not make, and a
 * repeat visitor should not see the same school first every time.
 *
 * Rendered on the `/rankings` red-flags view as a responsive grid of cards —
 * one column on a phone, two on `sm`, three on `lg`. Each card is a bordered
 * box with canvas-coloured gaps between them, so an incomplete last row never
 * leaves a dark void behind.
 */
function RedFlagItem({ column, children }: { column: number; children: ReactNode }) {
  const { ref, visible } = useReveal<HTMLLIElement>();
  return (
    <li ref={ref} className={cn("rf-reveal", visible && "rf-reveal-on")} style={{ "--d": column } as CSSProperties}>
      {children}
    </li>
  );
}

/** Stable decorative blackout widths derived from an item's ID and count. */
function redactionBars(id: string | number, items: number): number[] {
  let h = 2166136261;
  for (const c of String(id)) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return Array.from({ length: Math.min(Math.max(items, 1), 6) }, () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    return 48 + (h % 5000) / 100;
  });
}

export function RedFlagList() {
  // Shuffled once per mount. A full page reload is a new mount, so the order
  // changes on every reload — the behaviour the page is specified to have.
  const list = useMemo(() => shuffled(redFlags), []);
  const listClass = "red-flag-list rf-grid";

  // Restricted: the institutions stay counted but unnamed, with no link and no reasons.
  if (hidesUnderReview()) {
    return (
      <div>
        <p className="type-body-lg measure text-ink-inverse/90">{UNDER_REVIEW_NOTE}</p>
        <ul className={cn(listClass, "mt-6")}>
          {list.map((r, i) => (
            <RedFlagItem key={r.id} column={i % 3}>
              <div className="red-flag-card rf-redacted block h-full border border-rule-soft bg-canvas p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="type-label text-ink-faint">Case file</span>
                  <span aria-hidden="true" className="rf-stamp-mark">Restricted</span>
                </div>
                <p className="mt-3 font-serif text-[1rem] font-bold text-ink">Institution under review</p>
                <div aria-hidden="true" className="rf-redact mt-4">
                  {redactionBars(r.id, r.reasons.length).map((w, k) => (
                    <span key={k} className="rf-redact-bar" style={{ "--w": `${w}%`, "--k": k } as CSSProperties} />
                  ))}
                </div>
                <p className="sr-only">{RESTRICTED_LABEL}</p>
                <span className="type-caption mt-4 block text-ink-faint">
                  {r.reasons.length} review item{r.reasons.length === 1 ? "" : "s"} on record
                </span>
              </div>
            </RedFlagItem>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <ul className={cn(listClass, "mt-6")}>
      {list.map((redFlag, i) => (
        <RedFlagItem key={redFlag.id} column={i % 3}>
          <Link
            to={`/red-flag/${redFlag.id}`}
            className="red-flag-card block h-full p-6 border border-rule-soft bg-canvas transition-colors hover:bg-bronze-wash"
          >
            <div className="flex items-center gap-3">
              <Monogram name={redFlag.name} size="lg" />
              <span className="min-w-0 flex-1 truncate font-serif text-[1rem] font-bold text-ink hover:underline">
                {redFlag.name}
              </span>
            </div>
            <p className="type-caption mt-2 line-clamp-2 text-ink-muted">
              {redFlag.reasons[0] ?? "Review items pending."}
            </p>
            <span className="type-caption mt-2 block text-ink-faint">
              {redFlag.reasons.length} review item{redFlag.reasons.length === 1 ? "" : "s"} · View details →
            </span>
          </Link>
        </RedFlagItem>
      ))}
    </ul>
  );
}

