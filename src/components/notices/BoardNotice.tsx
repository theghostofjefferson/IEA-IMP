import { hidesAllNames, hidesLeadership, shownName } from "@/config/restrictions";
import { Reveal } from "@/components/site/Reveal";
import { BOARD_NOTICE } from "@/data/notices";

const IMAGE = "/notices/board-notice-2026-12-02.jpg";

const PRINCIPLES: { lead: string; text: string }[] = [
  {
    lead: "Commitment to IEA’s founding values",
    text: "A demonstrated commitment to liberty, institutional accountability, individual responsibility, and the importance of institutional restraint.",
  },
  {
    lead: "Long-term ambition",
    text: "Individuals who seek to build lasting institutions rather than pursue short-term positions or recognition.",
  },
  {
    lead: "Independence of judgment",
    text: "Members capable of exercising independent judgment, questioning leadership decisions, and disagreeing constructively when necessary.",
  },
  {
    lead: "Integrity and responsibility",
    text: "Individuals who demonstrate sound judgment, professionalism, and a commitment to the organisation’s mission.",
  },
  {
    lead: "Institutional vision",
    text: "People interested in developing IEA into a durable, credible, and accountable institution.",
  },
];

/**
 * The notice establishing the Board of Directors. Opens with the line from
 * Madison that the reform rests on, set as a pull quote, then the notice in full.
 * The image of the notice as issued carries signatures and names, so it follows the
 * same rule as the other notices and is hidden while those names are restricted.
 */
export function BoardNotice() {
  const showImage = !(hidesLeadership() || hidesAllNames());
  return (
    <details
      id={BOARD_NOTICE.id}
      open
      style={{ borderLeft: "6px solid var(--gold)" }}
      className="group scroll-mt-24 overflow-hidden rounded-md border border-ink-inverse/10 bg-ink text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-6 sm:px-10 sm:py-8 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/60 font-serif text-xl font-bold text-gold"
        >
          III
        </span>
        <span className="min-w-0 flex-1">
          <span className="type-label block text-gold">
            Office of the Founder &middot; <time dateTime={BOARD_NOTICE.date}>{BOARD_NOTICE.dateLabel}</time>
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">Notice: {BOARD_NOTICE.title}</span>
        </span>
        <span className="type-caption hidden shrink-0 text-gold sm:block">
          Read notice{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">+</span>
        </span>
      </summary>

      <article className="border-t border-gold/30">
        {/* The line the reform rests on. */}
        <Reveal>
          <figure className="relative mx-auto max-w-[52rem] px-6 py-14 text-center sm:px-10 sm:py-20">
            <span aria-hidden="true" className="block font-serif text-8xl leading-none text-gold/40">&ldquo;</span>
            <blockquote className="-mt-8">
              <p className="font-serif text-[clamp(1.5rem,4.2vw,2.5rem)] font-bold italic leading-[1.25] text-ink-inverse">
                If men were angels, no government would be necessary.
              </p>
              <p className="mt-5 font-serif text-[clamp(1.25rem,3.4vw,2rem)] italic leading-[1.35] text-gold">
                If angels were to govern men, neither external nor internal controls on government would be necessary.
              </p>
            </blockquote>
            <div aria-hidden="true" className="mx-auto mt-8 flex items-center justify-center gap-3 text-gold">
              <span className="h-px w-12 bg-gold/60" />
              <span>&#9670;</span>
              <span className="h-px w-12 bg-gold/60" />
            </div>
            <figcaption className="type-label mt-5 text-gold">James Madison &middot; The Federalist No. 51</figcaption>
          </figure>
        </Reveal>

        <div className="border-t border-gold/30 px-6 py-8 sm:px-10 sm:py-12">
          <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
            {showImage ? (
              <>
                <a
                  href={IMAGE}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open the notice as issued, full size"
                  className="mx-auto block w-full max-w-[40rem] overflow-hidden rounded-sm border border-gold/40 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.7)]"
                >
                  <img
                    src={IMAGE}
                    alt="The notice as issued: Notice: Establishment of the Board of Directors and Institutional Governance Reform, dated 2 December 2026. The full text is reproduced below."
                    width={1200}
                    height={1789}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </a>
                <p className="type-caption text-center text-ink-inverse/60">The notice as issued. The text follows.</p>
              </>
            ) : null}

            <h2 className="type-title text-ink-inverse">{BOARD_NOTICE.title}</h2>

            <p className="type-heading font-normal leading-snug text-ink-inverse">
              The Institute for Educational Accountability hereby announces the initiation of a major institutional
              governance reform, including the establishment of a Board of Directors.
            </p>
            <p className="type-body-lg text-ink-inverse/90">
              As IEA continues to grow, it is important that its governance structures develop alongside its ambitions.
              No institution should depend excessively on the discretion of a single individual, regardless of their
              position, intentions, or contribution to its founding. Concentrated authority without meaningful oversight
              creates institutional vulnerabilities and undermines the very principles of accountability that IEA seeks to
              advance.
            </p>
            <p className="type-body-lg text-ink-inverse/90">
              Recognising this, the Founder and Executive Chairman, with the approval of the President, has directed the
              initiation of a process to establish a Board of Directors that will introduce meaningful institutional
              oversight, deliberation, and accountability within IEA.
            </p>
            <p className="type-body-lg text-ink-inverse/90">
              The Board is intended to serve as an independent institutional body, helping ensure that significant decisions
              are subject to appropriate scrutiny and that the organisation&rsquo;s leadership operates within clearly
              defined responsibilities and limitations.
            </p>

            <h3 className="type-label mt-4 text-gold">Our principles</h3>
            <p className="type-body-lg text-ink-inverse/90">
              The selection of Board members will be guided by the following principles:
            </p>
            <ul className="flex flex-col gap-4">
              {PRINCIPLES.map((p) => (
                <li key={p.lead} className="flex gap-3 border-t border-gold/25 pt-4">
                  <span aria-hidden="true" className="mt-1.5 text-gold">&#9670;</span>
                  <p className="type-body-lg text-ink-inverse/90">
                    <strong className="font-bold text-ink-inverse">{p.lead}:</strong> {p.text}
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="type-label mt-4 text-gold">A commitment to institutional restraint</h3>
            <p className="type-body-lg text-ink-inverse/90">
              This reform reflects a principle that must apply to every level of IEA&rsquo;s leadership: no individual
              should be beyond institutional accountability.
            </p>
            <p className="type-body-lg text-ink-inverse/90">
              This includes the Founder and Executive Chairman. The purpose of establishing a Board is not merely to expand
              the organisation&rsquo;s leadership, but to ensure that authority is accompanied by responsibility and that
              institutional decisions are not dependent solely on the discretion of one person.
            </p>
            <p className="type-body-lg text-ink-inverse/90">
              IEA&rsquo;s long-term credibility must rest on its institutions, principles, and governance structures, not on
              the continued presence or goodwill of any particular individual.
            </p>
            <p className="type-body-lg text-ink-inverse/90">
              Further details concerning the Board&rsquo;s composition, responsibilities, appointment procedures, and
              governance framework will be communicated as the process develops.
            </p>
            <p className="type-heading font-normal leading-snug text-gold">
              The objective is not simply to build a larger organisation. It is to build an institution capable of
              governing itself responsibly, preserving its founding principles, and outlasting its founders.
            </p>

            <div className="mt-2 grid gap-8 border-t border-gold/30 pt-6 sm:grid-cols-2">
              <div>
                <p className="type-caption text-ink-inverse/70">By Order of the Founder,</p>
                <p className="mt-3 font-serif text-lg font-bold uppercase tracking-wide text-ink-inverse">{shownName("Eron Subedi")}</p>
                <p className="type-caption italic text-ink-inverse/75">Founder, Executive Chairman &amp; Chief of Investigations</p>
                <p className="type-caption italic text-ink-inverse/75">Office of the Founder and Executive Chairman</p>
                <p className="type-caption italic text-ink-inverse/75">Institute for Educational Accountability (IEA)</p>
              </div>
              <div>
                <p className="type-caption italic text-ink-inverse/70">In coordination with the Office of the President</p>
                <p className="mt-3 font-serif text-lg font-bold text-ink-inverse">{shownName("Yogeshwor Sharma")}</p>
                <p className="type-caption italic text-ink-inverse/75">President</p>
                <p className="type-caption italic text-ink-inverse/75">Institute for Educational Accountability (IEA)</p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </details>
  );
}
