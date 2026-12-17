import { COMPLAINT_NOTICE } from "@/data/notices";

const DEMANDS: { lead: string; text: string }[] = [
  { lead: "An investigation", text: "into the conditions under which the examination was conducted." },
  { lead: "Clarification", text: "of the testing regulations that govern how an examination centre must conduct itself." },
  { lead: "Appropriate consideration", text: "of the student’s concerns, heard on their merits." },
];

/**
 * The notice that IEA has filed a formal complaint with the College Board about
 * SAT testing conditions at St. Xavier’s College, Nepal, on 5 December 2026.
 * Only what has been publicly stated is set out here; the student is not
 * identified and the nature of the concerns is not described.
 */
export function CollegeBoardNotice() {
  return (
    <details
      id={COMPLAINT_NOTICE.id}
      open
      style={{ borderLeft: "6px solid var(--claret)" }}
      className="group scroll-mt-24 overflow-hidden rounded-md border border-ink-inverse/10 bg-ink text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-6 sm:px-10 sm:py-8 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center border border-claret font-serif text-2xl font-bold text-[#ed525e]"
        >
          &sect;
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-label block text-gold">
            Formal complaint &middot; <time dateTime={COMPLAINT_NOTICE.date}>{COMPLAINT_NOTICE.dateLabel}</time>
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">{COMPLAINT_NOTICE.title}</span>
        </span>
        <span className="type-caption hidden shrink-0 text-gold sm:block">
          Read notice{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">+</span>
        </span>
      </summary>

      <article className="border-t border-claret/50 px-6 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
          <h2 className="type-title text-ink-inverse">{COMPLAINT_NOTICE.title}</h2>

          <section aria-labelledby="cb-outcome" className="border-y border-gold/50 bg-gold/10 px-5 py-6 sm:px-7">
            <p id="cb-outcome" className="type-label text-gold">
              Outcome &middot; <time dateTime={COMPLAINT_NOTICE.outcomeDate}>{COMPLAINT_NOTICE.outcomeLabel}</time>
            </p>
            <p className="type-heading mt-3 font-normal leading-snug text-ink-inverse">
              The College Board investigated and found the complaint to be valid.
            </p>
            <p className="type-body-lg mt-3 text-ink-inverse/90">
              The student has been given the option of a refund for their test, should they want one. IEA welcomes the
              College Board&rsquo;s response, and counts this as a successful outcome of the Institute&rsquo;s work on
              behalf of students.
            </p>
            <figure className="mt-5 border-l-[3px] border-gold pl-5">
              <blockquote className="font-serif text-lg leading-relaxed text-ink-inverse sm:text-xl">
                &ldquo;After the mistreatment I received in the SAT exam venue, I wanted to be heard. IEA provided me
                the support I needed to contact the College Board. Due to IEA, I now have the option to refund my SAT
                score. I am forever grateful towards them for this help.&rdquo;
              </blockquote>
              <figcaption className="type-label mt-3 text-gold">The student, in their own words</figcaption>
            </figure>
          </section>

          <h3 className="type-label mt-2 text-gold">The complaint, as filed</h3>

          <p className="type-heading font-normal leading-snug text-ink-inverse">
            An examination is only as credible as the conditions under which it is taken. Today, the Institute for
            Educational Accountability put that principle to the test.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            IEA has formally submitted a complaint to the College Board regarding concerns over SAT testing conditions at
            St. Xavier&rsquo;s College, Nepal, during the {COMPLAINT_NOTICE.dateLabel} examination.
          </p>

          <h3 className="type-label mt-2 text-gold">What we asked for</h3>
          <ul className="flex flex-col gap-4">
            {DEMANDS.map((d) => (
              <li key={d.lead} className="flex gap-3 border-t border-gold/25 pt-4">
                <span aria-hidden="true" className="mt-1.5 text-gold">&#9670;</span>
                <p className="type-body-lg text-ink-inverse/90">
                  <strong className="font-bold text-ink-inverse">{d.lead}</strong> {d.text}
                </p>
              </li>
            ))}
          </ul>

          <p className="type-body-lg border-l-2 border-claret pl-4 text-ink-inverse">
            We have also stressed, in the strongest terms, the importance of student confidentiality and of protection
            against any repercussions. A student who raises a concern must never be made to pay for having done so.
          </p>

          <p className="type-heading font-normal leading-snug text-gold">
            Those who sit these examinations place their futures in the hands of the institutions that administer them.
            Those institutions owe them fairness, and they owe them an answer.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            IEA awaited an official response from the College Board. It has now been received, as set out above.
          </p>
        </div>
      </article>
    </details>
  );
}
