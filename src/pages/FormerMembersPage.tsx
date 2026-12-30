import { useEffect } from "react";
import { Link } from "react-router";

import { Container } from "@/components/site/Container";
import { abbreviateName } from "@/config/restrictions";
import { PAUSED_IDS, isFormer, profilePathByName } from "@/data/profiles";
import { contributors } from "@/data/contributors";
import { ROSTER_MEMBERS } from "@/pages/AboutPage";
import { SEO, applySeo } from "@/lib/seo";

/** Everyone who is no longer serving: those who have left, and those whose employment is paused. */
export function FormerMembersPage() {
  useEffect(() => applySeo(SEO.formerMembers), []);

  const members = ROSTER_MEMBERS.filter((m) => isFormer(m.id) && m.id !== "aishani-rai");

  return (
    <Container>
      <div className="animate-route-in py-12 md:py-16">
        <p className="type-label text-bronze-ink">The Institute</p>
        <h1 className="type-title mt-2">Former members</h1>
        <p className="type-body-lg mt-4 max-w-[40rem] text-ink-muted">
          People who have been part of the Institute&rsquo;s work and no longer serve in it, and those whose employment
          at IEA is paused. We recognise their contributions.
        </p>

        <ul className="roster-list mt-8 max-w-[46rem]">
          {members.map((m) => {
            const paused = PAUSED_IDS.has(m.id);
            const path = contributors.some((c) => c.id === m.id) ? profilePathByName(m.name) : undefined;
            return (
              <li key={m.id} className="roster-row">
                <span className="roster-person">
                  {path ? <Link to={path}>{abbreviateName(m.name)}</Link> : abbreviateName(m.name)}
                </span>
                <span className="roster-role">{m.role}</span>
                <span className="roster-status roster-status--former">
                  <i aria-hidden="true" />{paused ? "Employment paused" : "Former"}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="mt-8">
          <Link to="/about" className="type-caption underline">&larr; Back to About</Link>
        </p>
      </div>
    </Container>
  );
}
