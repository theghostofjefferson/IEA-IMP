import { useEffect } from "react";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Rule, AccentRule } from "@/components/site/Rule";
import { TallyEmbed } from "@/components/site/TallyEmbed";
import { SEO, applySeo } from "@/lib/seo";

const SRC = "https://tally.so/embed/WJNKbj?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

/** The student concern report form: a concern about a student's own school. */
export function StudentConcernPage() {
  useEffect(() => applySeo(SEO.studentConcern), []);

  return (
    <Container>
      <div className="animate-route-in">
        <header className="pt-12 md:pt-20">
          <Reveal staggerMs={60}>
            <div className="flex items-center gap-3">
              <AccentRule />
              <span className="type-label text-bronze-ink">Students</span>
            </div>
            <h1 tabIndex={-1} className="type-title measure mt-5 text-ink outline-none">
              Student concern report
            </h1>
            <p className="type-body-lg measure mt-6 text-ink-muted">
              Share a concern about your school. Tell us only what you are comfortable sharing. Our team will review
              your report and contact you if follow-up is needed.
            </p>
          </Reveal>
        </header>

        <Rule tone="rule" className="mt-10 md:mt-12" />

        <section aria-label="Concern report form" className="py-10 md:py-12">
          <TallyEmbed src={SRC} title="IEA Student Concern Report" reservedHeight={420} />
        </section>
      </div>
    </Container>
  );
}
