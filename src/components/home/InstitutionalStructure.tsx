import { Link } from "react-router";

import { Reveal } from "@/components/site/Reveal";

const OFFICES: { name: string; text: string; to: string; stamp?: string }[] = [
  {
    name: "Office of the Founder and Executive Chairman",
    text: "Leads the Institute and its investigations, and issues its official notices.",
    to: "/notices",
  },
  {
    name: "Office of the President",
    text: "Works in coordination with the Founder, and verifies the Institute’s official communications.",
    to: "/notices#restrictions",
  },
  {
    name: "Board of Directors",
    text: "An independent body to bring oversight, deliberation and accountability to the Institute’s own decisions.",
    to: "/notices#board",
    stamp: "Being established",
  },
];

/** How the Institute is organised: its offices, as announced. */
export function InstitutionalStructure({ showMembersLink = true }: { showMembersLink?: boolean }) {
  return (
    <section aria-labelledby="structure-heading" className="ih">
      <Reveal delayMs={40}>
        <div className="ih-head">
          <h2 id="structure-heading" className="ih-eyebrow">Governance</h2>
          <p className="ih-statement">
            No institution should depend on the discretion of a single individual. <em>The Institute is organised
            accordingly.</em>
          </p>
        </div>

        <ul className="ih-offices">
          {OFFICES.map((o) => (
            <li key={o.name} className="ih-office">
              <h3 className="ih-oname">{o.name}</h3>
              <p className="ih-otext">{o.text}</p>
              {o.stamp ? <span className="ih-stamp">{o.stamp}</span> : null}
              <br />
              <Link to={o.to} className="ih-olink">Read the notice &rarr;</Link>
            </li>
          ))}
        </ul>
        {showMembersLink ? (
          <p className="ih-more">
            <Link to="/about">Members and the history of the Institute &rarr;</Link>
          </p>
        ) : null}
      </Reveal>
    </section>
  );
}
