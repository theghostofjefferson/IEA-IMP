import { useState } from "react";
import { Link } from "react-router";

import { NOTICE_TICKER } from "@/data/notices";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/data-display/SectionHeader";

/**
 * The notices on the front page, shown one at a time: the newest first, then
 * the next, and so on. Each holds for a few seconds (the gold segment fills as
 * the timer; when it ends the next notice comes in). Hovering or focusing
 * pauses it, and with reduced motion it stays put and the segments or arrows
 * move it on. The text lives on /notices; this is a doorway to it.
 */
export function LatestNotice() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = NOTICE_TICKER.length;
  const go = (i: number) => setIndex(((i % count) + count) % count);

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

        <div
          aria-roledescription="carousel"
          aria-label="Notices"
          data-paused={paused}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="ln mt-8"
        >
          <div className="ln-stage">
            {NOTICE_TICKER.map((n, i) => {
              const state = i === index ? "active" : i < index ? "past" : "next";
              return (
                <Link
                  key={n.id}
                  to={`/notices#${n.id}`}
                  data-state={state}
                  inert={state !== "active"}
                  aria-hidden={state !== "active"}
                  tabIndex={state === "active" ? 0 : -1}
                  className="ln-card"
                >
                  <span className="type-label block text-gold">
                    {n.kicker} &middot; {n.dateLabel}
                  </span>
                  <span className="type-title mt-3 block max-w-[46rem] text-ink-inverse">{n.title}</span>
                  <span className="mt-4 block max-w-[46rem] font-serif text-lg italic leading-snug text-gold">{n.line}</span>
                  <span className="type-caption mt-5 inline-block text-gold">
                    Read the notice <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="ln-nav">
            <div className="nt-segs">
              {NOTICE_TICKER.map((n, i) => (
                <button
                  key={n.id}
                  type="button"
                  className="nt-seg nt-seg-lg"
                  aria-label={`Notice ${i + 1} of ${count}: ${n.title}`}
                  aria-current={i === index}
                  data-active={i === index}
                  data-done={i < index}
                  onClick={() => go(i)}
                >
                  <i onAnimationEnd={i === index ? () => go(index + 1) : undefined} />
                </button>
              ))}
            </div>
            <span className="type-caption text-ink-faint" aria-hidden="true">{index + 1} / {count}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
