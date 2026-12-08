import { Link } from "react-router";

import { Reveal } from "@/components/site/Reveal";

const VERBS: { n: string; name: string; text: string; to: string }[] = [
  { n: "I", name: "Investigate", text: "Student testimony and field inquiry into the conduct of schools.", to: "/in-progress" },
  { n: "II", name: "Document", text: "Methods, sources and limitations, stated openly.", to: "/methodology" },
  { n: "III", name: "Evaluate", text: "Schools rated against documented evidence.", to: "/rankings" },
  { n: "IV", name: "Publish", text: "A ranking and public notices. The annual report is still in preparation.", to: "/reports" },
  { n: "V", name: "Pursue accountability", text: "Through lawful institutional mechanisms.", to: "/report-a-concern" },
];

/** The Institute's mission in its own words, and the five things it does. */
export function MissionBand() {
  return (
    <section aria-labelledby="mission-heading" className="ih">
      <Reveal delayMs={40}>
        <div className="ih-head">
          <h2 id="mission-heading" className="ih-eyebrow">The Institute</h2>
          <div>
            <p className="ih-statement">
              An independent examination of Nepali schools, grounded in verified student testimony, field inquiry and
              credible public sources &mdash; <em>undertaken to illuminate the institutions entrusted with educating the
              next generation.</em>
            </p>
            <p className="ih-sub">
              We keep a research record, publish our methods, and separate what is verified from what is still being
              examined.
            </p>
          </div>
        </div>

        <ol className="ih-verbs" aria-label="What the Institute does">
          {VERBS.map((v) => (
            <li key={v.name} className="ih-verb">
              <Link to={v.to}>
                <span className="ih-num">{v.n}</span>
                <span className="ih-vname">{v.name}</span>
                <span className="ih-vtext">{v.text}</span>
                <span aria-hidden="true" className="ih-vgo">&rarr;</span>
              </Link>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
