import { Link } from "react-router";

import { Reveal } from "@/components/site/Reveal";
import { formatDate } from "@/lib/format";
import { meta } from "@/lib/data";

type Row = { ref: string; title: string; type: string; status: string; kind: "published" | "ongoing"; to: string };

/**
 * The research record: every publication and inquiry in one register, with
 * published work marked apart from work still under way. Reference numbers are
 * the Institute's own filing labels, assigned in the order listed.
 */
export function ResearchRecord() {
  const rows: Row[] = [
    { ref: "IEA/2026/01", title: `The Ranking, Edition ${meta.edition}`, type: "Ranking", status: `Published ${formatDate(meta.publicationDate)}`, kind: "published", to: "/rankings" },
    { ref: "IEA/2026/02", title: "Annual Report 2026", type: "Report", status: "In preparation. Not yet published", kind: "ongoing", to: "/reports" },
    { ref: "IEA/2026/03", title: "Methodology", type: "Methods", status: "Published", kind: "published", to: "/methodology" },
    { ref: "IEA/2026/04", title: "Nationwide inquiry into school discrimination", type: "Inquiry", status: "Preliminary findings published; final stage", kind: "ongoing", to: "/notices#discrimination" },
    { ref: "IEA/2026/05", title: "Extended school timetables and student welfare", type: "Research initiative", status: "Ongoing: Phase I of IV. No findings published", kind: "ongoing", to: "/research/school-timetables" },
  ];

  return (
    <section aria-labelledby="record-heading" className="ih">
      <Reveal delayMs={40}>
        <div className="ih-head">
          <h2 id="record-heading" className="ih-eyebrow">Research &amp; investigations</h2>
          <p className="ih-statement">The research record.</p>
        </div>

        <ul className="ih-reg">
          <li aria-hidden="true" className="ih-reg-head">
            <span>Reference</span>
            <span>Title</span>
            <span>Type</span>
            <span>Status</span>
          </li>
          {rows.map((r) => (
            <li key={r.ref} className="ih-row">
              <Link to={r.to}>
                <span className="ih-ref">{r.ref}</span>
                <span className="ih-rtitle">{r.title}</span>
                <span className="ih-rtype">{r.type}</span>
                <span className="ih-status" data-kind={r.kind}>{r.status}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="ih-note">
          A solid mark is published work; an open mark is research still under way. Ongoing research is not a finding.
        </p>
      </Reveal>
    </section>
  );
}
