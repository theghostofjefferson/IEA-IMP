import type { CSSProperties } from "react";

import { CountUp } from "@/components/site/CountUp";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export type Finding = {
  value: number;
  /** The scale in words, as the Institute phrases it: "Nearly 4 in 5". */
  lead: string;
  text: string;
  /** A shorter caption for tight spaces, such as the front-page band. Same claim, fewer words. */
  short: string;
  /** The base the percentage rests on, in the Institute\u2019s words. */
  detail: string;
  /** Shown in the front-page band, which has room for three. */
  home?: boolean;
};

export const FINDINGS: Finding[] = [
  {
    value: 80.0,
    lead: "4 in 5 students",
    text: "reported observing teachers give preferential treatment to particular students, either sometimes or regularly.",
    detail: "96 of 120 respondents.",
    short: "of surveyed students observed teachers give preferential treatment, sometimes or regularly",
    home: true,
  },
  {
    value: 65.5,
    lead: "Nearly 2 in 3 students",
    text: "believe that eliminating unequal treatment and disparities would produce at least moderate improvements in their school\u2019s academic environment.",
    detail: "38 of 58 respondents to the improvement question. 51.7% anticipate considerable or significant improvements, including a substantially better academic environment.",
    short: "believe ending unequal treatment would improve their school\u2019s academic environment",
  },
  {
    value: 59.2,
    lead: "Nearly 3 in 5 students",
    text: "reported personally feeling that a teacher treated them less favourably than their peers, either sometimes or regularly.",
    detail: "71 of 120 respondents.",
    short: "personally felt a teacher treated them less favourably than their peers",
    home: true,
  },
  {
    value: 38.3,
    lead: "Nearly 2 in 5 students",
    text: "reported observing or experiencing differences in teacher treatment that they believed may be associated with skin colour, ethnicity or geographical background.",
    detail: "46 of 120 respondents.",
    short: "observed or experienced treatment they linked to skin colour, ethnicity or background",
    home: true,
  },
  {
    value: 40.8,
    lead: "2 in 5 students",
    text: "reported that teachers do not consistently provide equal academic assistance and attention to students, regardless of their background.",
    detail: "49 of 120 respondents answered either \u201cNo\u201d or \u201cSometimes\u201d when asked whether teachers provide equal assistance.",
    short: "said teachers do not give all students consistent, equal attention",
  },
];

/** When the figures were last updated, and the number of completed submissions they rest on. */
export const FINDINGS_UPDATED = "Updated December 10, 2026 \u00b7 120 completed submissions";

/**
 * The headline figures of the discrimination research, set as large as the
 * notice allows: a big numeral that counts up, a bar showing the share, and one
 * line saying what was measured. The Institute's reading of them follows as
 * prose, so the numbers are never separated from their qualifications.
 */
export function PreliminaryFindings() {
  return (
    <section aria-labelledby="prelim-heading" className="border-y border-gold/30 py-8 md:py-10">
      <h3 id="prelim-heading" className="type-label text-gold">
        Preliminary findings
      </h3>
      <p className="type-caption mt-2 text-ink-inverse/70">{FINDINGS_UPDATED}</p>

      <ul className="mt-6 grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10 lg:grid-cols-3">
        {FINDINGS.map((f, i) => (
          <Stat key={f.value} finding={f} index={i} />
        ))}
      </ul>

      <div className="mt-8 border-l-2 border-gold/70 pl-4">
        <h4 className="type-label text-gold">The substantial improvement finding</h4>
        <p className="type-body measure mt-2 text-ink-inverse/90">
          This deserves particular attention because the responses distinguish between students who anticipate minor
          improvements and those who expect meaningful institutional change.
        </p>
      </div>

      <p className="type-body-lg measure mt-8 text-ink-inverse/90">
        Taken together, these preliminary figures demonstrate that classroom disparities are not merely an abstract
        question of fairness. They directly shape learning outcomes and the broader academic environment. While academic
        performance was the single most cited factor behind differential attention, a substantial share of students
        pointed directly to complexion, regional origin, and personal identity, reinforcing why institutional reform is
        essential for elevating educational standards across Nepal.
      </p>
    </section>
  );
}

function Stat({ finding, index }: { finding: Finding; index: number }) {
  const { ref, visible } = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className={cn("finding", visible && "finding-on")}
      style={{ "--i": index } as CSSProperties}
    >
      <p className="type-label min-h-4 text-ink-inverse/70">{finding.lead}</p>
      <p className="mt-1 font-serif text-7xl font-bold leading-none text-gold md:text-8xl">
        <CountUp to={finding.value} decimals={1} suffix="%" durationMs={1700} delayMs={index * 180} />
      </p>
      <div aria-hidden="true" className="mt-4 h-1 w-full overflow-hidden rounded-full bg-ink-inverse/15">
        <div className="finding-fill h-full rounded-full bg-gold" style={{ width: `${finding.value}%` }} />
      </div>
      <p className="type-body mt-4 text-ink-inverse">
        {finding.text}
      </p>
      <p className="type-caption mt-2 text-ink-inverse/70">{finding.detail}</p>
    </li>
  );
}
