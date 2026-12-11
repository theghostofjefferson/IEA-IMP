import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { FindingsBand } from "@/components/home/FindingsBand";
import { CountUp } from "@/components/site/CountUp";
import { Reveal } from "@/components/site/Reveal";
import { ScoreBar } from "@/components/data-display/ScoreBar";
import { StatBlock } from "@/components/data-display/StatBlock";
import { bandColor } from "@/lib/scoring";
import { formatCountPlus, formatDate } from "@/lib/format";
import { hidesUnderReview, UNDER_REVIEW_NOTE } from "@/config/restrictions";
import { meta, redFlags, schools, totalSchools } from "@/lib/data";

/**
 * The landing masthead.
 *
 * An editorial landing page: institutional statement, concise proposition,
 * research module scopes, ranking figures, then two distinct research indexes.
 *
 * The top five ranking rows and the under-review register are kept visually
 * distinct so readers do not confuse their purposes or evidence bases.
 */
export function Hero() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  // The statement now lives on the Notices & Publications page. Old
  // `/#statement` links are sent there.
  useEffect(() => {
    if (hash === "#statement") navigate("/notices#statement", { replace: true });
  }, [hash, navigate]);

  const top5 = schools.slice(0, 5);
  const flaggedIds = new Set([
    "ace-higher-secondary-school",
    "vs-niketan-secondary-school",
    "st-marys-school",
    "kathmandu-model-college",
  ]);
  const flaggedPreview = redFlags.filter((r) => flaggedIds.has(r.id));

  return (
    <section>
      <div className="madison-hero on-dark">
        <div className="animate-[page-settle_420ms_cubic-bezier(0.16,1,0.3,1)_both]">
          <div className="home-cover-grid">
            <div className="home-cover-copy min-w-0">
              <div className="home-cover-kicker mb-5 flex max-w-full flex-wrap items-center gap-3">
                <span className="accent-mark shrink-0" aria-hidden="true" />
                <p className="type-label max-w-full text-[0.7rem] leading-snug tracking-[0.04em] text-gold sm:text-sm sm:tracking-[0.14em]">
                  Institute for Educational Accountability
                </p>
              </div>
              <span className="type-label text-bronze-ink">Edition {meta.edition}</span>

              <h1
                tabIndex={-1}
                className="type-display home-hero-title measure mt-5 text-white outline-none"
                style={{ animationDelay: "var(--intro-reveal-delay)" }}
              >
                The worst and the best
                <br />
                of top high schools.
              </h1>

              <span aria-hidden="true" className="hero-rule home-cover-rule mt-6 block h-px w-28 bg-gold md:w-40" />

              <p className="type-body measure-snug mt-5 text-ink-muted">
                An independent examination of Nepali schools, grounded in student testimony, field inquiry, and credible public sources.
              </p>
              <div className="home-cover-actions mt-7 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="home-primary-cta w-full sm:w-auto">
                  <Link to="/rankings">View the rankings <span aria-hidden="true">&rarr;</span></Link>
                </Button>
                <Link to="/methodology" className="home-cover-method type-ui text-ink-inverse/85 underline decoration-gold/70 underline-offset-4 hover:text-white">
                  How the ranking works <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <aside className="home-cover-register" aria-label="The ranking edition at a glance">
              <div className="home-cover-register-head">
                <span className="type-label">Research record</span>
                <span aria-hidden="true">IEA / {meta.edition}</span>
              </div>
              <dl className="home-cover-stats">
                <div>
                  <dt>Institutions rated</dt>
                  <dd>{totalSchools}</dd>
                </div>
                <div>
                  <dt>Ranking outreach</dt>
                  <dd>{formatCountPlus(meta.totalResponses)}</dd>
                </div>
              </dl>
              <p>Student experience, examined through an independent research record.</p>
            </aside>
          </div>
        </div>
      </div>

      {/* The headline findings of the discrimination research, directly under the masthead. */}
      <Reveal className="min-w-0" delayMs={40}>
        <FindingsBand />
      </Reveal>

      {/* Stats as a ruled row. */}
      <Reveal className="min-w-0" delayMs={60}>
        <div className="home-ranking-heading mt-12">
          <div>
            <p className="type-label text-bronze-ink">The Ranking · Edition {meta.edition}</p>
            <h2 className="type-heading mt-2 text-ink">The ranking, in brief</h2>
          </div>
          <p className="home-scope-note">A separate study of discrimination is reported above; its 120 submissions are not part of this ranking’s outreach total.</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-0 border-y border-rule-soft md:grid-cols-4">
          <StatCell value={<CountUp to={totalSchools} />} label="schools rated" />
          <StatCell value={<CountUp to={meta.totalResponses} suffix="+" delayMs={120} />} label="ranking research outreach" border />
          <StatCell value={<CountUp to={redFlags.length} delayMs={240} />} label="under review" border />
          <StatCell value={formatDate(meta.publicationDate)} label="ranking published" border />
        </div>
        <p className="type-caption measure mt-3 text-ink-faint">
          The ranking is not a verdict on which school is academically best. It is one part of our method for showing
          what students say these schools are really like.{" "}
          <Link
            to="/rankings?view=all"
            className="text-bronze-ink underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            What the ranking is for
          </Link>
          .
        </p>
      </Reveal>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
        <Reveal className="order-2 min-w-0" delayMs={120}>
          <div className="home-review-callout min-w-0 px-5 py-6 md:px-7">
            <p className="type-label text-bronze-ink">Separate research register</p>
            <h2 className="type-heading mt-2 text-ink">Institutions under review</h2>
            {hidesUnderReview() ? (
              <p className="type-body mt-4 text-ink-muted">{UNDER_REVIEW_NOTE}</p>
            ) : (
              <div className="mt-4 grid gap-3">
                {flaggedPreview.map((redFlag) => (
                  <Link
                    key={redFlag.id}
                    to={`/red-flag/${redFlag.id}`}
                    className="group flex min-w-0 items-stretch gap-3 border border-rule-soft bg-white/70 p-3 transition-colors duration-[120ms] hover:border-band-weak"
                  >
                    <span aria-hidden="true" className="w-1 shrink-0 bg-band-weak/70" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-[0.9375rem] font-bold text-ink group-hover:underline">
                        {redFlag.name}
                      </p>
                      <p className="type-caption mt-1 text-ink-muted">
                        {redFlag.reasons[0] ?? "Review items pending."}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 self-center text-bronze-ink transition-transform duration-[120ms] group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            )}
            <Link
              to="/rankings?view=redflags"
              className="type-ui mt-5 inline-flex border border-ink/25 px-4 py-3 font-semibold text-ink underline decoration-1 underline-offset-4 hover:border-ink"
            >
              See all {redFlags.length} institutions under review
            </Link>
          </div>
        </Reveal>

        <Reveal className="order-1 min-w-0" delayMs={180}>
          <aside className="top-table-panel min-w-0">
            <div className="home-ranking-heading home-ranking-heading--table">
              <div>
                <p className="type-label text-bronze-ink">The Ranking · Edition {meta.edition}</p>
                <h2 className="type-heading mt-2 font-bold text-ink">
                  <Link
                    to="/rankings?view=all"
                    className="rounded-sm text-ink underline decoration-1 underline-offset-4 transition-colors duration-[120ms] hover:text-bronze-ink"
                  >
                    Top of the table <span aria-hidden="true">→</span>
                  </Link>
                </h2>
              </div>
              <span className="type-caption text-ink-muted">Rank · Institution · Score</span>
            </div>
            <ol className="mt-4 flex flex-col">
              {top5.map((school, i) => (
                <li
                  key={school.id}
                  className="home-top-row border-b border-rule-soft py-3 last:border-b-0"
                >
                  <div className="home-top-main">
                    <span className="home-rank-number">{school.rank}</span>
                    <Link to={`/school/${school.id}`} className="home-school-name rounded-sm">
                      {school.name}
                    </Link>
                    <span className={`type-numeric-sm home-school-score ${bandColor(school.overallScore)}`}>
                      {school.overallScore.toFixed(1)}
                    </span>
                    {/* ScoreBar remains below each institution as a visual summary. */}
                    <span className="sr-only">rank {school.rank}</span>
                  </div>
                  <div className="mt-2 pl-0 sm:pl-11">
                    <ScoreBar
                      value={school.overallScore}
                      size="sm"
                      delayMs={2160 + i * 60}
                      label={`${school.name}, overall ${school.overallScore.toFixed(1)}`}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </Reveal>
      </div>

    </section>
  );
}

function StatCell({
  value,
  label,
  border = false,
}: {
  value: React.ReactNode;
  label: string;
  border?: boolean;
}) {
  return (
    <div
      className={
        border
          ? "border-t border-rule-soft px-4 py-5 md:border-l md:border-t-0"
          : "px-4 py-5 md:border-t-0"
      }
    >
      <StatBlock value={value} label={label} />
    </div>
  );
}

