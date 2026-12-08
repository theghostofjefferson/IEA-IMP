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
      </Reveal>
    </section>
  );
}
