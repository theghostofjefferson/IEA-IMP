import { useEffect, useState, type CSSProperties } from "react";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Rule } from "@/components/site/Rule";
import { SectionHeader } from "@/components/data-display/SectionHeader";
import { FaqItem, Datum } from "@/components/site/FaqItem";
import { HowToRead } from "@/components/home/HowToRead";
import { useReveal } from "@/hooks/useReveal";
import { SEO, applySeo } from "@/lib/seo";
import { formatCountPlus, formatDate } from "@/lib/format";
import { meta } from "@/lib/data";

/**
 * Ranking methodology.
 *
 * This page explains how school ranking scores are calculated and interpreted.
 * The Institute's broader research methodology is private for now and will be
 * published alongside the annual report.
 *
 * The scoring steps are presented as dropdowns so readers can open the details
 * they need without starting with a wall of text.
 */
export function MethodologyPage() {
  useEffect(() => applySeo(SEO.methodology), []);

  const steps = [
    {
      title: "Who answered",
      body: `Total student outreach of ${formatCountPlus(meta.totalResponses)} students across the ${meta.location}, reached through student networks rather than schools. Respondents rated the school they or their peers attended.`,
    },
    {
      title: "What was asked",
      body: "Four scored dimensions, each rated out of 100, plus open-text questions on fees, clubs, discipline and what they would recommend.",
    },
    {
      title: "How it is weighted",
      body: "School Environment 30%, Net Benefit 30%, Infrastructure 20%, Net Cost 20%. Complaint is collected but weighted at zero, because no usable complaint data came back.",
    },
    {
      title: "How cost is read",
      body: "Cost is shown as the raw rating, where a high number means an expensive school and is marked red. In the overall score a lower cost burden counts for more (100 − cost is what is weighted), so expensive schools do not rank higher for being expensive.",
    },
    {
      title: "How a rank is assigned",
      body: "Schools are sorted by overall score, descending, and given consecutive ranks. Ties break on the published order, so the ranking is reproducible rather than dependent on sort internals.",
    },
  ];

  return (
    <Container>
      <div className="animate-route-in">
        <header className="pt-12 md:pt-20">
          <Reveal staggerMs={60}>
            <h1 tabIndex={-1} className="type-title measure-tight text-ink outline-none">
              Methodology
            </h1>
            <p className="type-body-lg measure mt-6 text-ink-muted">
              This page separates the school-ranking methodology from the broader research
              methodology for the Annual Report. The ranking methodology is explained below;
              the broader research methodology remains private for now and will be published
              alongside the Annual Report.
            </p>
          </Reveal>
        </header>

        <Rule tone="rule" className="mt-10" />

        <Reveal className="py-16 md:py-24" delayMs={60}>
          <section className="defer-paint">
            <SectionHeader eyebrow="Ranking methodology" title="How the ranking is calculated" />

            <ol className="mt-10 flex flex-col">
              {steps.map((step, i) => (
                <MethodStep key={step.title} n={i + 1} step={step} />
              ))}
            </ol>
          </section>

          <Rule className="mt-16 md:mt-24" />

          {/* FAQ — what the score means, and where the number came from.
              Both start closed, so the method never opens as a wall of text. */}
          <section className="mt-16 md:mt-24">
            <SectionHeader eyebrow="FAQ" />
            <div className="mt-8 flex flex-col gap-3">
              <FaqItem
                question="What does the score mean — and what does it not mean?"
                answer={
                  <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
                    <div className="flex flex-col gap-4">
                      <h3 className="type-label text-band-strong">What it does tell you</h3>
                      <ul className="flex flex-col gap-3">
                        {[
                          "How students at a school actually rate four things that matter.",
                          "Where a school sits relative to others rated on the same questions.",
                          "Which of the four dimensions is carrying a school, and which is holding it back.",
                        ].map((item) => (
                          <li key={item} className="type-body measure-snug text-ink-muted">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                      <h3 className="type-label text-band-weak">What it does not</h3>
                      <ul className="flex flex-col gap-3">
                        {[
                          "It is not an accreditation, and no school body has approved it.",
                          "It is self-reported, so it reflects who felt able to answer and how they felt on the day.",
                          "A single score hides tradeoffs. A school strong on benefit and weak on cost is a real school, not a bug.",
                          "It is not a fit score for your child. That depends on what they need and what you can afford.",
                        ].map((item) => (
                          <li key={item} className="type-body measure-snug text-ink-muted">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                }
              />
              <FaqItem
                question="Survey data and provenance"
                answer={
                  <dl className="flex flex-col gap-3">
                    <Datum term="Published" value={formatDate(meta.publicationDate)} iso={meta.publicationDate} />
                    <Datum term="Source" value={meta.source} />
                    <Datum term="Respondent identities" value="Known to IEA; held confidentially and not disclosed publicly." />
                    <Datum term="Scope" value="Kathmandu Valley; +2, A-level, and IB schools" />
                    <Datum term="Total student outreach" value={formatCountPlus(meta.totalResponses)} />
                  </dl>
                }
              />
            </div>
          </section>
        </Reveal>

        <Rule tone="rule" />

        <Reveal className="py-16 md:py-24" delayMs={120}>
          <HowToRead />
        </Reveal>

        <Rule tone="rule" />

        <Reveal className="py-12 md:py-16" delayMs={180}>
          <section
            className="max-w-[70ch] border-l-2 border-bronze bg-bronze-wash/30 py-6 pl-6 pr-5 md:py-8 md:pl-8"
            aria-labelledby="annual-research-methodology-title"
          >
            <p className="type-label text-bronze-ink">Annual Report methodology</p>
            <h2 id="annual-research-methodology-title" className="type-heading mt-3 text-ink">
              Broader research methodology
            </h2>
            <p className="type-body-lg mt-4 text-ink-muted">
              This methodology covers the Institute&apos;s broader investigations and research,
              separately from the school-ranking methodology above. It remains private for now
              and will be published alongside the Annual Report.
            </p>
          </section>
        </Reveal>
      </div>
    </Container>
  );
}

/**
 * One collapsible step: a `<button>` heading with the body in a region hidden
 * until it is opened. `aria-expanded` on the button and `aria-hidden` on the
 * body keep the state announced; the chevron is decorative.
 *
 * All steps start closed, so the page does not open with a wall of caveats.
 */
function MethodStep({
  n,
  step,
}: {
  n: number;
  step: { title: string; body: string };
}) {
  const [open, setOpen] = useState(false);
  const { ref, visible } = useReveal<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={`step-item relative border-b border-rule-soft last:border-b-0 ${visible ? "step-on" : ""}`}
      style={{ "--i": n - 1 } as CSSProperties}
    >
      {/* A bronze rule draws along the foot of each step as it comes into view. */}
      <span aria-hidden="true" className="step-rule pointer-events-none absolute inset-x-0 bottom-[-1px] h-px bg-bronze/60" />
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-baseline gap-4 rounded-sm py-4 text-left transition-colors duration-[120ms] hover:bg-bronze-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      >
        <span className="step-num font-serif type-numeric leading-none text-bronze-ink">
          {String(n).padStart(2, "0")}
        </span>
        <span className="type-heading flex-1 text-ink">{step.title}</span>
        <span
          aria-hidden="true"
          className={`type-caption shrink-0 text-ink-faint transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      <div
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-200 ease-brand ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="type-body measure-snug pb-4 pl-9 text-ink-muted">{step.body}</p>
        </div>
      </div>
    </li>
  );
}
