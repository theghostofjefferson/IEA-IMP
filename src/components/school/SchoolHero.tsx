import { Link } from "react-router";

import { Monogram } from "@/components/data-display/Monogram";
import { ScoreDial } from "@/components/school/ScoreDial";
import { BAND_LABEL, bandColor } from "@/lib/scoring";
import { meta, totalSchools } from "@/lib/data";
import type { School } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The opening record for one school, with its rank and overall score in view. */
export function SchoolHero({ school }: { school: School }) {
  return (
    <section className="school-hero-cover on-dark">
      <nav aria-label="Breadcrumb" className="type-caption text-ink-inverse/65">
        <Link to="/rankings" className="text-gold underline underline-offset-4 hover:decoration-2">
          Rankings
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">{school.name}</span>
      </nav>

      <div className="school-hero-layout mt-7">
        <div className="school-hero-identity">
          <div className="school-hero-kicker">
            <Monogram name={school.name} label={school.initials} size="xl" />
            <div className="flex flex-col gap-1">
              <span className="type-label text-gold">Institutional record · Edition {meta.edition}</span>
              <span className="type-caption text-ink-inverse/70">
                {school.type} · {school.gradeRange} · {school.location}
              </span>
            </div>
          </div>

          <p className="school-hero-rank type-label text-ink-inverse/70">
            <span className="school-hero-rank-number">{String(school.rank).padStart(2, "0")}</span>
            <span>Rank {school.rank} of {totalSchools} institutions</span>
          </p>

          <h1 tabIndex={-1} className="type-display school-hero-title text-white outline-none">
            {school.name}
          </h1>

          <dl className="school-hero-facts">
            <div><dt>Attributed survey responses</dt><dd>{school.responses}</dd></div>
            <div><dt>Scored dimensions</dt><dd>4</dd></div>
          </dl>
        </div>

        <div className="school-hero-score">
          <p className="type-label text-gold">Overall assessment</p>
          <ScoreDial value={school.overallScore} size={168} />
          <span className={cn("type-caption", bandColor(school.overallScore))}>
            {school.overallScore.toFixed(1)} / 100 · {BAND_LABEL[school.band]}
          </span>
        </div>
      </div>
    </section>
  );
}

