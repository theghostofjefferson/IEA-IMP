import { Link } from "react-router";
import { useEffect } from "react";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Rule, AccentRule } from "@/components/site/Rule";
import { STAGES, UPDATES, WORK } from "@/data/progress";
import { SEO, applySeo } from "@/lib/seo";

/** Work in progress: what the Institute is doing now, and what has happened lately. */
export function InProgressPage() {
  useEffect(() => applySeo(SEO.inProgress), []);

  return (
    <Container>
      <div className="animate-route-in">
        <header className="pt-12 md:pt-20">
          <Reveal staggerMs={60}>
            <div className="flex items-center gap-3">
              <AccentRule />
              <span className="type-label text-bronze-ink">The Institute</span>
            </div>
            <h1 tabIndex={-1} className="type-title measure mt-5 text-ink outline-none">
              Work in progress
            </h1>
            <p className="type-body-lg measure mt-6 text-ink-muted">
              What the Institute is doing right now, where each effort stands, and what has happened lately. We update
              this page as the work moves.
            </p>
          </Reveal>
        </header>

        <Rule tone="rule" className="mt-10 md:mt-12" />

        <section aria-labelledby="now" className="py-10 md:py-12">
          <h2 id="now" className="type-label text-ink-faint">
            What we are doing
          </h2>
          <Reveal className="mt-6" delayMs={60}>
            <ul className="grid gap-4 md:grid-cols-2">
              {WORK.map((w) => (
                <li
                  key={w.id}
                  className="flex flex-col rounded-md border border-rule-soft border-l-[5px] border-l-gold bg-surface/70 p-5 sm:p-6"
                >
                  <span className="type-label inline-flex w-fit items-center gap-2 text-bronze-ink">
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
                    {w.status}
                  </span>
                  <h3 className="type-heading mt-3 text-ink">{w.title}</h3>
                  <p className="type-body mt-2 text-ink-muted">{w.text}</p>

                  <div
                    role="img"
                    aria-label={`Stage: ${STAGES[w.stage]}`}
                    className="mt-5 grid grid-cols-4 gap-1.5"
                  >
                    {STAGES.map((s, i) => (
                      <div key={s} className="min-w-0">
                        <span className={`block h-1 rounded-full ${i <= w.stage ? "bg-gold" : "bg-rule-soft"}`} />
                        <span className={`type-caption mt-1.5 block truncate text-[0.68rem] ${i === w.stage ? "font-bold text-ink" : "text-ink-faint"}`}>
                          {s}
                        </span>
                      </div>
                    ))}
                  </div>

                  {w.link ? (
                    <Link
                      to={w.link.to}
                      className="type-caption mt-5 inline-block w-fit font-semibold text-bronze-ink underline underline-offset-4 hover:decoration-2"
                    >
                      {w.link.label} &rarr;
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <Rule />

        <section aria-labelledby="log" className="py-10 md:py-12">
          <h2 id="log" className="type-label text-ink-faint">
            Updates
          </h2>
          <Reveal className="mt-6" delayMs={60}>
            <ol className="relative ml-2 border-l border-gold/60">
              {UPDATES.map((u) => (
                <li key={u.date + u.text} className="relative pb-8 pl-6 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rotate-45 bg-gold" />
                  <time dateTime={u.date} className="type-label text-bronze-ink">
                    {u.dateLabel}
                  </time>
                  <p className="type-body mt-1 max-w-[46rem] text-ink">
                    {u.text}
                    {u.link ? (
                      <>
                        {" "}
                        <Link to={u.link.to} className="font-semibold text-bronze-ink underline underline-offset-4 hover:decoration-2">
                          {u.link.label} &rarr;
                        </Link>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>
      </div>
    </Container>
  );
}
