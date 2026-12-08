import { Link } from "react-router";

import { TIMETABLE_NOTICE } from "@/data/notices";

const PHASES = [
  ["I", "Institutional identification", "Current phase"],
  ["II", "Student experiences and impact assessment", ""],
  ["III", "Educational outcomes and comparative research", ""],
  ["IV", "Legal review and public interest litigation", "Contingent on findings"],
] as const;

/** The notice announcing the research initiative; the full text is on its own page. */
export function TimetableNotice() {
  return (
    <details
      id={TIMETABLE_NOTICE.id}
      open
      style={{ borderLeft: "6px solid var(--gold)" }}
      className="group scroll-mt-24 overflow-hidden rounded-md border border-ink-inverse/10 bg-ink text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-6 sm:px-10 sm:py-8 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/60 font-serif text-xl font-bold text-gold"
        >
          IV
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-label block text-gold">
            Research initiative &middot; <time dateTime={TIMETABLE_NOTICE.date}>{TIMETABLE_NOTICE.dateLabel}</time>
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">{TIMETABLE_NOTICE.title}</span>
        </span>
        <span className="type-caption hidden shrink-0 text-gold sm:block">
          Read notice{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">+</span>
        </span>
      </summary>

      <article className="border-t border-gold/30 px-6 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
          <h2 className="type-title text-ink-inverse">Beyond the Classroom: An Investigation into Extended School Timetables and Student Welfare</h2>

          <p className="type-heading font-normal leading-snug text-ink-inverse">
            The Institute for Educational Accountability has begun a research initiative examining the implications of
            prolonged mandatory school attendance, its effects on students, and the educational outcomes it produces.
          </p>
          <p className="type-body-lg text-ink-inverse/90">
            Some schools are reported to require Grade 10 students to attend from approximately 6:00 AM until 6:00 PM.
            The initiative will investigate whether such practices affect students&rsquo; welfare, educational
            development and personal autonomy. We do not presume that every extended timetable is a legal violation; the
            research must establish the facts and assess them against applicable legal standards.
          </p>

          <h3 className="type-label mt-2 text-gold">Four phases</h3>
          <ol className="flex flex-col">
            {PHASES.map(([n, t, tag]) => (
              <li key={n} className="flex items-baseline gap-4 border-t border-gold/25 py-3">
                <span className="w-8 shrink-0 font-serif text-lg font-bold text-gold">{n}</span>
                <span className="type-body-lg flex-1 text-ink-inverse/90">{t}</span>
                {tag ? <span className="type-caption shrink-0 text-gold">{tag}</span> : null}
              </li>
            ))}
          </ol>

          <p className="type-body-lg border-l-2 border-gold/70 pl-4 text-ink-inverse">
            This is an ongoing research initiative, not a predetermined legal judgment. Schools will be assessed using
            documented evidence, student experiences will be treated confidentially, and we will distinguish verified
            facts, student testimony and research conclusions. Any future legal action will depend on the findings and
            on applicable law.
          </p>

          <p className="type-body-lg">
            <Link to="/research/school-timetables" className="font-bold text-gold underline underline-offset-4 hover:decoration-2">
              Read the full announcement &rarr;
            </Link>
          </p>
        </div>
      </article>
    </details>
  );
}
