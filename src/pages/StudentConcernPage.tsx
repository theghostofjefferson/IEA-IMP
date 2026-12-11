import { useEffect } from "react";

import { Container } from "@/components/site/Container";
import { Notice } from "@/components/site/Notice";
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
              Share a concern about your school. Include only information you are comfortable providing. IEA may review
              your report and, if you choose to provide contact details, may contact you for follow-up.
            </p>
          </Reveal>
        </header>

        <Rule tone="rule" className="mt-10 md:mt-12" />

        <Reveal className="py-8 md:py-10" delayMs={40}>
          <section aria-labelledby="student-report-notes">
            <h2 id="student-report-notes" className="type-label text-ink-faint">
              Before you submit
            </h2>
            <dl className="mt-5 grid gap-4 md:grid-cols-2 md:gap-5">
              <div className="border-l-2 border-bronze/60 pl-4 py-1">
                <dt className="type-label text-bronze-ink">Your identity</dt>
                <dd className="type-body mt-2 text-ink">
                  Providing your name or contact information is optional. If you do not provide a way to reach you,
                  IEA may be unable to ask follow-up questions.
                </dd>
              </div>
              <div className="border-l-2 border-bronze/60 pl-4 py-1">
                <dt className="type-label text-bronze-ink">Review and outcomes</dt>
                <dd className="type-body mt-2 text-ink">
                  Submissions may be reviewed and assessed for possible follow-up. IEA cannot promise that every report
                  will lead to an investigation or a particular outcome.
                </dd>
              </div>
              <div className="border-l-2 border-bronze/60 pl-4 py-1">
                <dt className="type-label text-bronze-ink">Privacy limits</dt>
                <dd className="type-body mt-2 text-ink">
                  IEA cannot guarantee absolute anonymity or confidentiality. Please do not include passwords,
                  unnecessary personal details, or sensitive information about other people.
                </dd>
              </div>
              <div className="border-l-2 border-bronze/60 pl-4 py-1">
                <dt className="type-label text-bronze-ink">Form provider</dt>
                <dd className="type-body mt-2 text-ink">
                  This form is embedded from Tally. Information entered into it is submitted through that service.
                </dd>
              </div>
            </dl>
            <Notice tone="info" label="Please take care" className="mt-5">
              Share only information relevant to your concern, and avoid identifying other students unless it is
              necessary and you have considered their privacy.
            </Notice>
          </section>
        </Reveal>

        <section aria-label="Concern report form" className="py-10 md:py-12">
          <TallyEmbed src={SRC} title="IEA Student Concern Report" reservedHeight={420} />
        </section>
      </div>
    </Container>
  );
}
