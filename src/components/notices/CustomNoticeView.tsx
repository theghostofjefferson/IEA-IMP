import type { CustomNotice } from "@/data/notices";

/** A notice written on the /admin page: the same navy panel as the others, with plain paragraphs. */
export function CustomNoticeView({ notice }: { notice: CustomNotice }) {
  const paragraphs = notice.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <details
      id={notice.id}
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
            {notice.kicker} &middot; {notice.dateLabel}
          </span>
          <span className="type-heading mt-1 block text-ink-inverse">{notice.title}</span>
        </span>
        <span className="type-caption hidden shrink-0 text-gold sm:block">
          Read notice{" "}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-open:rotate-45">+</span>
        </span>
      </summary>

      <article className="border-t border-gold/30 px-6 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
          <h2 className="type-title text-ink-inverse">{notice.title}</h2>
          {paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "type-heading font-normal leading-snug text-ink-inverse" : "type-body-lg text-ink-inverse/90"}>
              {p}
            </p>
          ))}
        </div>
      </article>
    </details>
  );
}
