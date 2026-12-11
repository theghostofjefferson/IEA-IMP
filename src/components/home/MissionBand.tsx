import { Reveal } from "@/components/site/Reveal";

/** The Institute's mission, in its own words. */
export function MissionBand() {
  return (
    <section aria-labelledby="mission-heading" className="ih">
      <Reveal delayMs={40}>
        <div className="ih-head">
          <h2 id="mission-heading" className="ih-eyebrow">The Institute</h2>
          <div>
            <p className="ih-statement">
              A public research record, grounded in student testimony, field inquiry and credible public sources.
            </p>
            <p className="ih-sub">
              We publish our methods and distinguish established evidence from material that remains under examination.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
