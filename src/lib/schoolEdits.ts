import { band } from "@/lib/scoring";
import type { Dataset, Metric, School } from "@/lib/types";

/** A school whose four scores were changed from the admin page. */
export type SchoolEdit = { id: number; metrics: Metric };

const round1 = (n: number) => Math.round(n * 10) / 10;

/** The four scores that make up a school, in the order the admin page shows them. */
export const METRIC_KEYS: { key: keyof Metric; label: string }[] = [
  { key: "schoolEnvironment", label: "School Env." },
  { key: "infrastructure", label: "Infrastructure" },
  { key: "cost", label: "Cost (low = better)" },
  { key: "netBenefit", label: "Net Benefit" },
];

/** Weighted overall score. Cost counts as `100 - cost`: a cheaper school scores higher. */
export function overallFrom(m: Metric, weights: Dataset["meta"]["weights"]): number {
  return round1(
    weights.schoolEnvironment * m.schoolEnvironment +
      weights.infrastructure * m.infrastructure +
      weights.netCost * (100 - m.cost) +
      weights.netBenefit * m.netBenefit,
  );
}

const sameMetrics = (a: Metric, b: Metric) =>
  a.schoolEnvironment === b.schoolEnvironment &&
  a.infrastructure === b.infrastructure &&
  a.cost === b.cost &&
  a.netBenefit === b.netBenefit;

/**
 * Apply edits to the bundled dataset: recompute the edited schools' category
 * scores, overall score and band, then re-rank every school (best first; a tie
 * keeps the order it already had). With no edits the dataset is returned as is.
 */
export function applySchoolEdits(data: Dataset, edits: SchoolEdit[] | undefined): Dataset {
  if (!edits || edits.length === 0) return data;
  const byId = new Map(edits.map((e) => [e.id, e.metrics]));
  let changed = false;

  const updated: School[] = data.schools.map((s) => {
    const m = byId.get(s.id);
    if (!m || sameMetrics(m, s.metrics)) return s;
    changed = true;
    const overall = overallFrom(m, data.meta.weights);
    return {
      ...s,
      metrics: m,
      categories: {
        environment: m.schoolEnvironment,
        infrastructure: m.infrastructure,
        cost: round1(100 - m.cost),
        benefit: m.netBenefit,
        complaint: s.categories.complaint,
      },
      overallScore: overall,
      band: band(overall),
    };
  });
  if (!changed) return data;

  const ranked = updated
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s.overallScore - a.s.overallScore || a.i - b.i)
    .map(({ s }, k) => ({ ...s, rank: k + 1 }));
  return { ...data, schools: ranked };
}
