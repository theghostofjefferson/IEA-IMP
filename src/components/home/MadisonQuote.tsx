import { Fragment, type CSSProperties } from "react";

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

/** James Madison, The Federalist No. 51 (1788). Preserve the source wording. */
const LEAD = "“If men were angels,";
const EMPHASIS = "no government would be necessary.";
const TAIL = "”";
const LEAD_WORDS = LEAD.split(" ");
const EMPHASIS_WORDS = EMPHASIS.split(" ");
const TOTAL = LEAD_WORDS.length + EMPHASIS_WORDS.length;

function Words({ words, offset, className }: { words: string[]; offset: number; className?: string }) {
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span
            aria-hidden="true"
            className={`quote-word ${className ?? ""}`}
            style={{ "--i": offset + index } as CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** A quiet editorial pause closing the home page, using the Institute's existing Madison engraving. */
export function MadisonQuote() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section
      aria-label="James Madison, Federalist No. 51"
      className="home-madison-quote relative mt-16 overflow-hidden border-y border-rule-soft bg-bronze-wash md:mt-24"
    >
      <img
        src="/images/madison/engraving.webp"
        alt=""
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[42%] object-contain object-right opacity-[0.08]"
      />
      <div
        ref={ref}
        className={cn("relative mx-auto max-w-[62rem] px-6 py-14 md:px-10 md:py-20", visible && "quote-on")}
      >
        <figure className="m-0">
          <div aria-hidden="true" className="mb-7 flex items-center gap-4">
            <span className="quote-line quote-line-l h-px w-12 bg-bronze/50 md:w-20" />
            <span className="quote-diamond size-1.5 rotate-45 border border-bronze" />
            <span className="quote-line quote-line-r h-px w-12 bg-bronze/50 md:w-20" />
          </div>

          <blockquote
            className="home-madison-blockquote m-0 border-l-4 border-bronze pl-5 font-serif text-ink md:pl-8"
            style={{ fontSize: "clamp(1.65rem, 1.1rem + 1.9vw, 2.6rem)", lineHeight: 1.3 }}
          >
              <p className="m-0 text-balance">
              <span className="sr-only">{LEAD} {EMPHASIS}{TAIL}</span>
              <Words words={LEAD_WORDS} offset={0} />{" "}
              <Words
                words={EMPHASIS_WORDS.map((word, index) =>
                  index === EMPHASIS_WORDS.length - 1 ? word + TAIL : word,
                )}
                offset={LEAD_WORDS.length}
                className="text-bronze-ink"
              />
            </p>
          </blockquote>

          <figcaption
            className="quote-cite mt-7 text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted md:mt-8"
            style={{ "--n": TOTAL } as CSSProperties}
          >
            James Madison <span aria-hidden="true">·</span> Federalist No. 51
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
