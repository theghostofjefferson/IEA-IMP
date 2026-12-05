import { useEffect, useState } from "react";
import { Link } from "react-router";

import { Container } from "@/components/site/Container";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { NOTICE_TICKER } from "@/data/notices";

const INTERVAL_MS = 5200;

/**
 * A slim strip just under the masthead that turns through the Institute's
 * notices one row at a time. Fixed height so nothing shifts; it is not sticky,
 * so it scrolls away with the page. It pauses while hovered or focused, and
 * with reduced motion it does not advance on its own (the arrows still work).
 */
export function NoticeTicker() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = NOTICE_TICKER.length;

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduced, count]);

  const step = (d: number) => setIndex((i) => (i + d + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Latest notices"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="border-b border-gold/30 bg-ink text-ink-inverse"
    >
      <Container>
        <div className="flex h-10 items-center gap-3 sm:gap-4">
          <span className="type-label flex shrink-0 items-center gap-2 text-gold">
            <span aria-hidden="true" className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold/60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-gold" />
            </span>
            Notices
          </span>
          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-gold/40" />

          <div className="relative h-full min-w-0 flex-1 overflow-hidden">
            {NOTICE_TICKER.map((n, i) => {
              const active = i === index;
              return (
                <Link
                  key={n.id}
                  to={`/notices#${n.id}`}
                  inert={!active}
                  aria-hidden={!active}
                  tabIndex={active ? 0 : -1}
                  className={`group absolute inset-0 flex items-center gap-2 transition-[opacity,transform] duration-700 ease-brand ${
                    active ? "translate-y-0 opacity-100" : i < index || (index === 0 && i === count - 1) ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
                  }`}
                >
                  <span className="type-caption hidden shrink-0 text-gold sm:inline">
                    {n.kicker} &middot; {n.dateLabel}
                  </span>
                  <span aria-hidden="true" className="hidden shrink-0 text-gold/60 sm:inline">&#9670;</span>
                  <span className="type-caption min-w-0 truncate text-ink-inverse group-hover:underline group-hover:underline-offset-4">
                    {n.title}
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1 text-gold">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous notice"
              className="inline-flex size-6 items-center justify-center rounded-sm hover:bg-gold/15"
            >
              <span aria-hidden="true">&lsaquo;</span>
            </button>
            <span className="type-caption w-9 text-center tabular-nums text-ink-inverse/70" aria-live={paused || reduced ? "polite" : "off"}>
              {index + 1}/{count}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next notice"
              className="inline-flex size-6 items-center justify-center rounded-sm hover:bg-gold/15"
            >
              <span aria-hidden="true">&rsaquo;</span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
