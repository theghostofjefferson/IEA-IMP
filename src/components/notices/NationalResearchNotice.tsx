import { NATIONAL_RESEARCH_NOTICE } from "@/data/notices";

const BODY: readonly string[] = [
  "The Institute for Educational Accountability (IEA) is preparing to commence an extensive empirical research initiative, with the objective of reaching thousands of students across Nepal.",
  "This undertaking marks a substantial expansion of our research activities. We intend to examine the educational landscape through systematic data collection, structured student participation, quantitative analysis, and rigorous empirical inquiry.",
  "For too long, the experiences of students have remained fragmented across individual accounts, isolated complaints, and institutional narratives. While such accounts have their place, meaningful institutional examination requires evidence gathered at scale, analysed with methodological discipline, and presented with transparency.",
  "Our initiative will seek to document student experiences, identify institutional deficiencies, examine disparities in educational conditions, and establish a broader evidentiary foundation for understanding the state of education in Nepal.",
  "We intend to reach thousands of students through coordinated research and outreach activities. The scale of this undertaking will demand considerable participation, organisational discipline, and an unwavering commitment to the integrity of collected information.",
  "The objective is not to manufacture conclusions, nor to pursue predetermined institutional judgments. It is to establish the evidence upon which meaningful conclusions may be drawn.",
];

/** The Office of the Founder's notice on the commencement of the national empirical research initiative. */
export function NationalResearchNotice() {
  return (
    <details
      id={NATIONAL_RESEARCH_NOTICE.id}
      open
      style={{ borderLeft: "6px solid var(--gold)" }}
      className="group scroll-mt-24 overflow-hidden rounded-md border border-ink-inverse/10 bg-ink text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-6 sm:px-10 sm:py-8 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/60 font-serif text-xl font-bold text-gold"
        >
          §
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-label block text-gold">
            Office of the Founder &middot; <time dateTime={NATIONAL_RESEARCH_NOTICE.date}>{NATIONAL_RESEARCH_NOTICE.dateLabel}</time>
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">{NATIONAL_RESEARCH_NOTICE.title}</span>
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
            <h2 className="type-title mt-5 text-ink-inverse">On the Commencement of a National Empirical Research Initiative</h2>
          </header>

          <blockquote className="border-l-[3px] border-gold py-1 pl-5 font-serif text-2xl font-bold uppercase leading-snug tracking-wide text-gold sm:text-3xl">
            &ldquo;Tyranny shall cease to exist.&rdquo;
          </blockquote>

          <p className="type-heading font-normal leading-snug text-ink-inverse">
            Institutions entrusted with the education of the public must remain answerable to the people they serve.
            Their authority must not become a substitute for accountability, nor should their institutional standing
            place their conduct beyond examination.
          </p>

          {BODY.map((p) => (
            <p key={p.slice(0, 24)} className="type-body-lg text-ink-inverse/90">{p}</p>
          ))}

          <p className="type-body-lg border-l-2 border-gold/70 pl-4 text-ink-inverse">
            We maintain that no institution should be exempt from scrutiny merely by virtue of its authority,
            reputation, or standing. Accountability must be grounded in verifiable evidence, transparency must
            accompany institutional conduct, and the experiences of those subject to institutional authority must not
            be disregarded.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            This is not merely an expansion of our research activities. It is an expansion of our commitment to
            ensuring that institutional accountability is informed by evidence rather than assertion.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            Further details concerning the commencement, methodology, and implementation of this initiative shall be
            communicated in due course.
          </p>

          <footer className="mt-4 border-t border-gold/30 pt-6">
            <p className="type-label text-gold">Office of the Founder</p>
            <p className="type-body mt-1 text-ink-inverse/85">Institute for Educational Accountability</p>
            <p className="type-label mt-4 text-ink-inverse/70">Evidence. Transparency. Accountability.</p>
            <p className="mt-1 font-serif text-sm italic text-ink-inverse/60">&ldquo;Tyranny Shall Cease to Exist.&rdquo; &middot; ieainstitute.org</p>
          </footer>
        </div>
      </article>
    </details>
  );
}
