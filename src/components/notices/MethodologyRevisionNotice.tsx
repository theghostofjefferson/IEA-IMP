import { METHODOLOGY_REVISION_NOTICE } from "@/data/notices";

const BODY: readonly string[] = [
  "As our research activities expand, we have recognised the limitations of drawing broad institutional conclusions from a comparatively limited number of student responses. While our previous rankings sought to assess schools across several dimensions of institutional performance, our forthcoming methodology will adopt a broader general league ranking system, subject to a distinct accountability assessment.",
  "Under this revised framework, schools will first be evaluated on their general institutional performance. Their resulting standing will then be adjusted in consideration of documented institutional deficiencies, particularly those concerning student liberties, discrimination, arbitrary exercises of authority, institutional retaliation, and the availability of meaningful mechanisms for redress.",
];

const BODY_AFTER: readonly string[] = [
  "An institution may perform exceptionally well in conventional measures of educational quality and yet fail in its fundamental obligations toward the students it serves. Such deficiencies must have a meaningful bearing on its institutional standing.",
  "Schools demonstrating respect for student liberties and maintaining credible accountability mechanisms will be distinguished from those with documented institutional deficiencies. Where evidence remains insufficient, such uncertainty will be reflected rather than mistaken for proof of either exemplary conduct or institutional misconduct.",
  "Our objective is not to identify an absolute winner among educational institutions. It is to provide students and their families with meaningful information about the institutions available to them, including the conditions under which they will be educated, the treatment they may reasonably expect, and the protections available when institutional authority is exercised improperly.",
];

/** The Office of the Founder's notice on the revision of the school evaluation and ranking methodology. */
export function MethodologyRevisionNotice() {
  return (
    <details
      id={METHODOLOGY_REVISION_NOTICE.id}
      open
      style={{ borderLeft: "6px solid var(--gold)" }}
      className="group scroll-mt-24 overflow-hidden rounded-md border border-ink-inverse/10 bg-ink text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-6 sm:px-10 sm:py-8 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/60 font-serif text-xl font-bold text-gold"
        >
          &para;
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-label block text-gold">
            Office of the Founder &middot; <time dateTime={METHODOLOGY_REVISION_NOTICE.date}>{METHODOLOGY_REVISION_NOTICE.dateLabel}</time>
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">{METHODOLOGY_REVISION_NOTICE.title}</span>
        </span>
        <span className="type-caption hidden shrink-0 text-gold sm:block">
          Read notice{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">+</span>
        </span>
      </summary>

      <article className="border-t border-gold/30 px-6 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
          <header>
            <p className="type-label text-gold">Office of the Founder</p>
            <p className="type-caption mt-1 text-ink-inverse/70">Institute for Educational Accountability (IEA) &middot; Institutional notice</p>
            <h2 className="type-title mt-5 text-ink-inverse">On the Revision of IEA&rsquo;s School Evaluation and Ranking Methodology</h2>
          </header>

          <p className="type-heading font-normal leading-snug text-ink-inverse">
            The Institute for Educational Accountability (IEA) announces a revision to its approach to evaluating and
            ranking educational institutions.
          </p>

          {BODY.map((p) => (
            <p key={p.slice(0, 24)} className="type-body-lg text-ink-inverse/90">{p}</p>
          ))}

          <blockquote className="border-l-[3px] border-gold py-1 pl-5 font-serif text-xl font-bold leading-snug text-gold sm:text-2xl">
            Academic performance, infrastructure, and institutional reputation must not serve as compensation for the
            violation of student rights.
          </blockquote>

          {BODY_AFTER.map((p) => (
            <p key={p.slice(0, 24)} className="type-body-lg text-ink-inverse/90">{p}</p>
          ))}

          <p className="type-body-lg border-l-2 border-gold/70 pl-4 text-ink-inverse">
            We believe that students should not have to surrender their dignity, autonomy, or fundamental liberties in
            exchange for an education. The purpose of institutional evaluation must therefore extend beyond measuring
            what a school offers. It must also examine how a school exercises its authority over those under its care.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            This methodological revision will accompany the expansion of IEA&rsquo;s empirical research programme,
            intended to reach thousands of students across Nepal. Broader participation will allow us to develop a more
            substantial evidentiary foundation for institutional assessment and public reporting.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            We remain committed to methodological consistency, evidentiary integrity, respondent confidentiality, and
            transparent evaluation criteria.
          </p>

          <footer className="mt-4 border-t border-gold/30 pt-6">
            <p className="type-label text-gold">Office of the Founder</p>
            <p className="type-body mt-1 text-ink-inverse/85">Institute for Educational Accountability (IEA)</p>
            <p className="type-label mt-4 text-ink-inverse/70">Evidence. Transparency. Accountability.</p>
            <p className="mt-1 font-serif text-sm italic text-ink-inverse/60">ieainstitute.org</p>
          </footer>
        </div>
      </article>
    </details>
  );
}
