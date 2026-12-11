import { useState } from "react";
import { Link, useLocation } from "react-router";

import { Container } from "@/components/site/Container";
import { NOTICE_TICKER } from "@/data/notices";

/**
 * A slim strip under the masthead that turns through the Institute's notices,
 * one row at a time. Fixed height so nothing shifts; not sticky, so it scrolls
 * away with the page.
 *
 * The timer is the CSS fill on the active segment: when it finishes
 * (`animationend`) the strip advances. Hovering or focusing pauses it, and with
 * reduced motion the animation is off, so it never advances on its own; the
 * arrows and segments still work.
 */
export function NoticeTicker() {
  const { pathname } = useLocation();
  const [index, setIndex] = useState(() => {
    if (pathname !== "/") return 0;
    const statementIndex = NOTICE_TICKER.findIndex((notice) => notice.id === "statement");
    return Math.max(0, statementIndex);
  });
  const [paused, setPaused] = useState(false);
  const count = NOTICE_TICKER.length;
  const go = (i: number) => setIndex(((i % count) + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Latest notices"
      data-paused={paused}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={pathname === "/" ? "nt nt--home" : "nt"}
    >
      <Container>
        <div className="nt-bar">
          <span className="nt-mark">
            <span aria-hidden="true" className="nt-gem" />
            <span className="nt-label">Notices</span>
          </span>
          <span aria-hidden="true" className="nt-rule" />

          <div className="nt-stage">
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
                  className="nt-row"
                >
                  <span className="nt-meta">
                    {n.kicker}
                    <i>&middot;</i>
                    {n.dateLabel}
                  </span>
                  <span aria-hidden="true" className="nt-dot" />
                  <span className="nt-title">{n.title}</span>
                  <span className="nt-action">
                    <span className="nt-read">Read notice</span>
                    <span aria-hidden="true" className="nt-arrow">&rarr;</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="nt-nav">
            <button type="button" className="nt-step" aria-label="Previous notice" onClick={() => go(index - 1)}>
              <span aria-hidden="true">&lsaquo;</span>
            </button>
            <div className="nt-segs">
              {NOTICE_TICKER.map((n, i) => (
                <button
                  key={n.id}
                  type="button"
                  className="nt-seg"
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
            <button type="button" className="nt-step" aria-label="Next notice" onClick={() => go(index + 1)}>
              <span aria-hidden="true">&rsaquo;</span>
            </button>
            <span className="nt-count" aria-hidden="true">{index + 1}/{count}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
