import { RESTRUCTURING_NOTICE } from "@/data/notices";

const RETAINED: readonly { who: string; role: string }[] = [
  { who: "T. Sharma", role: "Co-Founder & Statistical Analyst" },
  { who: "A. Poudel", role: "Lead, Online Research" },
  { who: "A. Jha", role: "Research Executive" },
  { who: "P. Thapa", role: "Research Analyst" },
  { who: "S. Timilsina", role: "Data Analyst" },
];

/** The Institute's notice on organizational restructuring and workforce reduction. */
export function RestructuringNotice() {
  return (
    <details
      id={RESTRUCTURING_NOTICE.id}
      open
      style={{ borderLeft: "6px solid var(--gold)" }}
      className="group scroll-mt-24 overflow-hidden rounded-md border border-ink-inverse/10 bg-ink text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-6 sm:px-10 sm:py-8 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/60 font-serif text-xl font-bold text-gold"
        >
          &sect;
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-label block text-gold">
            Institutional notice &middot; <time dateTime={RESTRUCTURING_NOTICE.date}>{RESTRUCTURING_NOTICE.dateLabel}</time>
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">{RESTRUCTURING_NOTICE.title}</span>
        </span>
        <span className="type-caption hidden shrink-0 text-gold sm:block">
          Read notice{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">+</span>
        </span>
      </summary>

      <article className="border-t border-gold/30 px-6 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
          <header>
            <p className="type-label text-gold">Institutional notice</p>
            <h2 className="type-title mt-4 text-ink-inverse">{RESTRUCTURING_NOTICE.title}</h2>
          </header>

          <p className="type-heading font-normal leading-snug text-ink-inverse">
            The Institute for Educational Accountability (IEA) hereby announces a substantial organizational
            restructuring, involving a significant reduction in its workforce and a corresponding consolidation of its
            operational structure.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            Following an internal strategic review, IEA has decided to move away from pursuing multiple broad,
            macro-level institutional causes and large-scale initiatives simultaneously. Instead, the Institute will
            adopt a more focused and selective approach, prioritizing targeted research, investigations, and
            initiatives where its resources can produce tangible outcomes.
          </p>

          <p className="type-body-lg text-ink-inverse/90">
            As part of this transition, IEA will discontinue a substantial number of existing organizational positions
            and operate under a significantly reduced structure. Moving forward, the Institute&rsquo;s core operations
            will be maintained by a team of fewer than ten individuals, including its Founder and President.
          </p>

          <section aria-label="Retained organizational personnel">
            <h3 className="type-label text-gold">Retained Organizational Personnel</h3>
            <p className="type-body mt-3 text-ink-inverse/90">
              The following individuals will continue serving in their respective capacities:
            </p>
            <table className="mt-4 w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gold/40">
                  <th scope="col" className="type-label py-2 pr-4 text-gold">Personnel</th>
                  <th scope="col" className="type-label py-2 text-gold">Designation</th>
                </tr>
              </thead>
              <tbody>
                {RETAINED.map((r) => (
                  <tr key={r.who} className="border-b border-ink-inverse/10">
                    <td className="type-body py-2.5 pr-4 text-ink-inverse">{r.who}</td>
                    <td className="type-body py-2.5 text-ink-inverse/85">{r.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="type-body mt-4 text-ink-inverse/90">
              The Founder and President will continue overseeing the Institute&rsquo;s strategic direction and
              institutional operations.
            </p>
          </section>

          <section aria-label="Going forward">
            <h3 className="type-label text-gold">Going Forward</h3>
            <p className="type-body-lg mt-3 text-ink-inverse/90">
              This restructuring represents a change in institutional priorities, not an abandonment of IEA&rsquo;s
              founding objectives. The Institute intends to concentrate its efforts on a smaller number of carefully
              selected initiatives, with an emphasis on research quality, institutional accountability, and
              evidence-based advocacy.
            </p>
          </section>

          <p className="type-body-lg border-l-2 border-gold/70 pl-4 text-ink-inverse">
            IEA acknowledges and appreciates the contributions of all individuals who have been part of its work. We
            recognize their efforts in helping establish and develop the Institute.
          </p>

          <p className="type-body-lg text-ink-inverse/90">The revised organizational structure takes effect immediately.</p>

          <footer className="mt-4 border-t border-gold/30 pt-6">
            <p className="type-body text-ink-inverse/85">Institute for Educational Accountability (IEA)</p>
            <p className="type-label mt-4 text-ink-inverse/70">Evidence. Transparency. Accountability.</p>
          </footer>
        </div>
      </article>
    </details>
  );
}
