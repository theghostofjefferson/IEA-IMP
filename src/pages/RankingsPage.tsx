import { useCallback, useEffect } from "react";
import { Link, useNavigate } from "react-router";

import { Container } from "@/components/site/Container";
import { Notice } from "@/components/site/Notice";
import { hidesSchoolNames, SCHOOL_NAMES_NOTE } from "@/config/restrictions";
import { Reveal } from "@/components/site/Reveal";
import { Rule } from "@/components/site/Rule";
import { BandBar } from "@/components/rankings/BandBar";
import { Podium } from "@/components/rankings/Podium";
import { RankingsTable } from "@/components/rankings/RankingsTable";
import { RankingsToolbar } from "@/components/rankings/RankingsToolbar";
import { SchoolListRow } from "@/components/rankings/SchoolListRow";
import { EmptyState } from "@/components/rankings/EmptyState";
import { RedFlagList } from "@/components/red-flags/RedFlagList";
import { RedFlagLegalNotice } from "@/components/red-flags/RedFlagLegalNotice";
import { useRankings } from "@/hooks/useRankings";
import { meta, totalSchools } from "@/lib/data";
import { SEO, applySeo } from "@/lib/seo";
import { formatCountPlus, formatDate } from "@/lib/format";

/**
 * The full ranking. The most important page in the product.
 *
 * Sorting, searching and filtering all live in the URL, so any view of this
 * table is shareable, bookmarkable, and survives a refresh.
 */
export function RankingsPage() {
  useEffect(() => applySeo(SEO.rankings), []);

  const state = useRankings();
  const navigate = useNavigate();
  const onNavigate = useCallback((id: number) => void navigate(`/school/${id}`), [navigate]);

  const { rows, filters, sort, columns, view, setSort, setView, toggleColumn, reset, shown, total, isFiltered } = state;

  // "Top three" is only honest while nothing narrows the list. (`isFiltered` also
  // trips on a changed sort or column set, which do not change who is top.)
  const narrowed = filters.q !== "" || filters.type !== "all" || filters.band !== "all";

  return (
    <Container>
      <div className={view === "redflags" ? "animate-route-in red-flag-collection-page" : "animate-route-in"}>
        <header className={view === "redflags" ? "red-flag-index-header" : "rk-hero"}>
          <Reveal staggerMs={60}>
            <p className="rk-eyebrow">{view === "redflags" ? "Under review" : `Edition ${meta.edition}`}</p>
            <h1 tabIndex={-1} className="rk-title">
              {view === "redflags" ? "Institutions under review" : "Rankings"}
            </h1>

            <dl className="rk-tiles">
              <div className="rk-tile">
                <dt>Published</dt>
                <dd>
                  <time dateTime={meta.publicationDate}>{formatDate(meta.publicationDate)}</time>
                </dd>
              </div>
              <div className="rk-tile">
                <dt>Schools rated</dt>
                <dd>{totalSchools}</dd>
              </div>
              <div className="rk-tile">
                <dt>Total student outreach</dt>
                <dd>{formatCountPlus(meta.totalResponses)}</dd>
              </div>
              <div className="rk-tile">
                <dt>Source</dt>
                <dd>
                  <small style={{ marginTop: 0, fontSize: "0.8rem" }}>
                    {view === "redflags" ? "Student submissions and public-source feedback" : meta.source}
                  </small>
                </dd>
              </div>
            </dl>
          </Reveal>
        </header>

        <Rule tone="rule" className="mt-8 md:mt-10" />

        {/* What the ranking is for. Shown in both views, above everything else. */}
        <Reveal className="pt-4" delayMs={20}>
          {hidesSchoolNames() ? (
            <Notice tone="info" label="Temporarily restricted" className="mb-4">
              {SCHOOL_NAMES_NOTE}
            </Notice>
          ) : null}
          <details className="rk-about">
            <summary>
              <b>About this ranking</b>
              <span>What it is, and what it is not</span>
            </summary>
            <div>
              <p>
              This is not a guide to which school is academically best, and it does not weigh test scores or
              reputation the way a general league table does. The Institute exists to show what students say these
              schools are really like, including practices institutions would rather not advertise. The ranking is
              one part of our method, and a way of reaching students and gathering the responses behind our wider
              research.{" "}
              <Link to="/methodology" className="text-bronze-ink underline decoration-1 underline-offset-4 hover:decoration-2">
                How we work
              </Link>
              .
            </p>
            </div>
          </details>
        </Reveal>

        {view === "redflags" ? (
          <Reveal className="pt-4" delayMs={30}>
            <RedFlagLegalNotice />
          </Reveal>
        ) : null}

        {view !== "redflags" ? (
          <>
            {/* Hidden while a search or filter is active: "top three" would mislead. */}
            {!narrowed ? <Podium /> : null}
            <BandBar band={filters.band} onBand={state.setBand} />
          </>
        ) : null}

        <Reveal className="py-8 md:py-10" delayMs={60}>
          <RankingsToolbar
            filters={filters}
            sort={sort}
            columns={columns}
            view={view}
            shown={shown}
            total={total}
            isFiltered={isFiltered}
            onQuery={state.setQuery}
            onType={state.setType}
            onBand={state.setBand}
            onSort={setSort}
            onView={setView}
            onToggleColumn={toggleColumn}
            onReset={reset}
          />
        </Reveal>

        <Rule />

        <Reveal delayMs={120}>
          {view === "redflags" ? (
            /* The curated red-flag list. No rank, no score, shuffled on load —
               see RedFlagList for why it is not a filtered table. */
            <RedFlagList />
          ) : rows.length === 0 ? (
            <EmptyState query={filters.q || undefined} onReset={reset} />
          ) : (
            <>
              {/* Desktop: the real table. Shown only on large screens so the
                  eight columns never force a horizontal scroll on a tablet. */}
              <div className="rk-table-wrap hidden lg:block">
                <RankingsTable
                  rows={rows}
                  columns={columns}
                  sort={sort}
                  onSort={setSort}
                  onNavigate={onNavigate}
                />
              </div>

              {/* Stacked list below `lg`: a 9-column table on a narrow screen
                  is unusable, so the metrics move into a compact grid. */}
              <ul className="rk-list lg:hidden">
                {rows.map((school) => (
                  <SchoolListRow key={school.id} school={school} />
                ))}
              </ul>

              <p className="type-caption measure mt-10 border-t border-rule-soft pt-6 text-ink-faint">
                Net Cost is shown as the raw cost rating, so a high number means a more
                expensive school and is marked red; a low number is green. In the overall score,
                a school that costs less to attend counts for more. Overall score is a weighted blend of School
                Environment (30%), Net Benefit (30%), Infrastructure (20%) and Net Cost (20%).
              </p>
            </>
          )}
        </Reveal>
      </div>
    </Container>
  );
}
