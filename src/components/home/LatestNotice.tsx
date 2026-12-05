import { Link } from "react-router";

import { hidesLeadership } from "@/config/restrictions";
import { BOARD_NOTICE, COMPLAINT_NOTICE, DISCRIMINATION_NOTICE, PERSONNEL_NOTICE, RESTRICTIONS_NOTICE } from "@/data/notices";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/data-display/SectionHeader";

/**
 * The newest public notice, surfaced on the front page so a returning reader
 * sees what has changed without having to look for it. The text lives on the
 * Notices & Publications page; this is a doorway to it, and it reads its
 * headline from the same constant as that page so the two cannot drift. Older
 * notices stay on /notices.
 */
export function LatestNotice() {
  return (
    <section aria-label="Latest from the Institute" className="mt-16 md:mt-24">
      <Reveal delayMs={60}>
        <SectionHeader
          eyebrow="Latest from the Institute"
          title="Notices & publications"
          action={
            <Link
              to="/notices"
              className="type-caption text-bronze-ink underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              All notices &amp; publications &rarr;
            </Link>
          }
        />

        <Link
          to={`/notices#${COMPLAINT_NOTICE.id}`}
          className="group mt-8 block rounded-md border border-ink-inverse/10 border-l-[6px] border-l-claret bg-ink p-6 text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)] transition-[transform,box-shadow] duration-500 ease-brand hover:-translate-y-0.5 sm:p-9"
        >
          <span className="type-label block text-gold">
            Formal complaint &middot; <time dateTime={COMPLAINT_NOTICE.date}>{COMPLAINT_NOTICE.dateLabel}</time>
          </span>
          <span className="type-title mt-3 block max-w-[46rem] text-ink-inverse">{COMPLAINT_NOTICE.title}</span>
          <span className="mt-4 block max-w-[46rem] font-serif text-lg italic leading-snug text-gold">
            An examination is only as credible as the conditions under which it is taken.
          </span>
          <span className="type-caption mt-5 inline-block text-gold">
            Read the notice{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </span>
        </Link>

        <Link
          to={`/notices#${BOARD_NOTICE.id}`}
          className="group mt-5 block rounded-md border border-ink-inverse/10 border-l-[6px] border-l-gold bg-ink p-6 text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)] transition-[transform,box-shadow] duration-500 ease-brand hover:-translate-y-0.5 sm:p-9"
        >
          <span className="type-label block text-gold">
            Office of the Founder &middot; <time dateTime={BOARD_NOTICE.date}>{BOARD_NOTICE.dateLabel}</time>
          </span>
          <span className="type-title mt-3 block max-w-[46rem] text-ink-inverse">{BOARD_NOTICE.title}</span>
          <span className="mt-4 block max-w-[46rem] font-serif text-lg italic leading-snug text-gold">
            &ldquo;If men were angels, no government would be necessary.&rdquo;
          </span>
          <span className="type-caption mt-5 inline-block text-gold">
            Read the notice{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </span>
        </Link>

        <Link
          to={`/notices#${RESTRICTIONS_NOTICE.id}`}
          className="group mt-5 block rounded-md border border-ink-inverse/10 border-l-[6px] border-l-gold bg-ink p-6 text-ink-inverse shadow-[0_26px_60px_-28px_rgba(19,26,44,0.8)] transition-[transform,box-shadow] duration-500 ease-brand hover:-translate-y-0.5 sm:p-9"
        >
          <span className="type-label block text-gold">
            Official institutional notice &middot; <time dateTime={RESTRICTIONS_NOTICE.date}>{RESTRICTIONS_NOTICE.dateLabel}</time>
          </span>
          <span className="type-title mt-3 block max-w-[46rem] text-ink-inverse">{RESTRICTIONS_NOTICE.title}</span>
          <span className="type-body-lg mt-4 block max-w-[46rem] text-ink-inverse/85">
            The Office of the Founder has temporarily restricted certain institutional information to protect the Institute and
            its people as its public profile grows. The Institute remains fully operational.
          </span>
          <span className="type-caption mt-5 inline-block text-gold">
            Read the full notice{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </span>
        </Link>

        <Link
          to={`/notices#${PERSONNEL_NOTICE.id}`}
          className="group mt-5 flex items-start gap-4 rounded-md border border-ink-inverse/10 border-l-4 border-l-gold bg-ink p-5 text-ink-inverse shadow-[0_18px_40px_-28px_rgba(19,26,44,0.6)] transition-[transform,box-shadow] duration-500 ease-brand hover:-translate-y-0.5 hover:shadow-[0_26px_55px_-28px_rgba(19,26,44,0.8)] sm:items-center sm:gap-5 sm:p-7"
        >
          {hidesLeadership() ? (
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/70 font-serif text-xl font-bold text-gold"
            >
              III
            </span>
          ) : (
          <span className="relative block h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-sm border border-gold/50 sm:h-28 sm:w-20">
              <img
                src="/notices/personnel-notice-2026-11-23.jpg"
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-brand group-hover:scale-105"
              />
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="type-label block text-gold">
              Office of the Founder · <time dateTime={PERSONNEL_NOTICE.date}>{PERSONNEL_NOTICE.dateLabel}</time>
            </span>
            <span className="type-heading mt-1 block text-ink-inverse">A notice from the Office of the Founder</span>
            <span className="type-caption mt-2 block text-ink-inverse/65">
              Revisions to the About section and the reconstitution of the Institute&rsquo;s personnel
            </span>
          </span>
          <span className="type-caption hidden shrink-0 text-gold sm:block">
            Read the notice{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </span>
        </Link>

        <Link
          to={`/notices#${DISCRIMINATION_NOTICE.id}`}
          className="group mt-5 flex items-start gap-4 rounded-md border border-ink-inverse/10 border-l-4 border-l-gold bg-ink p-5 text-ink-inverse shadow-[0_18px_40px_-28px_rgba(19,26,44,0.6)] transition-[transform,box-shadow] duration-500 ease-brand hover:-translate-y-0.5 hover:shadow-[0_26px_55px_-28px_rgba(19,26,44,0.8)] sm:items-center sm:gap-5 sm:p-7"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center border border-gold/70 font-serif text-3xl leading-none text-gold"
          >
            &ldquo;
          </span>
          <span className="min-w-0 flex-1">
            <span className="type-label block text-gold">
              IEA notice · <time dateTime={DISCRIMINATION_NOTICE.date}>{DISCRIMINATION_NOTICE.dateLabel}</time>
            </span>
            <span className="type-heading mt-1 block text-ink-inverse">{DISCRIMINATION_NOTICE.title}</span>
            <span className="type-caption mt-2 block text-ink-inverse/65">{DISCRIMINATION_NOTICE.standfirst}</span>
          </span>
          <span className="type-caption hidden shrink-0 text-gold sm:block">
            Read the notice{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
