import { Link } from "react-router";
import { useEffect } from "react";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Rule, AccentRule } from "@/components/site/Rule";
import { SEO, applySeo } from "@/lib/seo";

const PRINCIPLES: { lead: string; text: string }[] = [
  { lead: "An ongoing inquiry", text: "This is a research initiative in progress. It is not a predetermined legal judgment." },
  { lead: "Evidence first", text: "Schools will be identified and assessed using documented evidence." },
  { lead: "Confidentiality", text: "Student experiences will be treated confidentially." },
  { lead: "Three kinds of statement, kept apart", text: "We will distinguish verified facts, student testimony and research conclusions." },
  { lead: "Law follows findings", text: "Any future legal action will depend on the findings and on applicable law." },
];

const PHASES: {
  numeral: string;
  title: string;
  current?: boolean;
  intro: string;
  items: string[];
  note?: string;
}[] = [
  {
    numeral: "I",
    title: "Institutional identification",
    current: true,
    intro:
      "IEA will identify schools that maintain exceptionally long mandatory attendance schedules, initially focusing on Grade 10.",
    items: [
      "Identifying schools with unusually extended daily timetables.",
      "Documenting reported attendance hours and compulsory academic activities.",
      "Establishing a preliminary institutional database.",
      "Identifying relevant policies, regulations and institutional practices.",
    ],
  },
  {
    numeral: "II",
    title: "Student experiences and impact assessment",
    intro: "IEA will collect firsthand accounts from students attending identified institutions. The research will examine:",
    items: [
      "Physical and psychological effects of extended attendance schedules.",
      "Time available for independent study and personal development.",
      "Sleep, recreation and family interaction.",
      "Academic pressure and educational experiences.",
      "Whether students feel compelled to participate in extended schedules.",
      "Differences between mandatory attendance and optional academic activities.",
    ],
    note: "All research involving students will incorporate appropriate confidentiality, informed consent, safeguarding and data-protection procedures.",
  },
  {
    numeral: "III",
    title: "Educational outcomes and comparative research",
    intro: "IEA will investigate whether exceptionally long school schedules produce measurable improvements in student outcomes. The research will consider:",
    items: [
      "Academic performance.",
      "Learning retention and comprehension.",
      "Student productivity.",
      "Attendance and engagement.",
      "Comparative outcomes between institutions with different timetable structures.",
    ],
    note: "We will distinguish correlation from causation and account for relevant differences between schools and student populations. The objective is to determine whether the additional hours produce demonstrable educational benefits proportionate to their demands on students.",
  },
  {
    numeral: "IV",
    title: "Legal review and public interest litigation",
    intro:
      "Following the completion of the preceding research phases, IEA will evaluate the legal implications of the documented institutional practices. Activities may include:",
    items: [
      "Reviewing applicable constitutional provisions and statutory protections.",
      "Examining relevant national and international human rights standards.",
      "Assessing whether documented practices violate legally protected student rights.",
      "Consulting qualified legal professionals.",
      "Considering appropriate legal remedies, including public interest litigation where sufficient evidence and legal grounds exist.",
    ],
    note: "Litigation will remain contingent upon the findings of the investigation and independent legal assessment.",
  },
];

/** The announcement of the research initiative on extended school timetables. */
export function TimetableResearchPage() {
  useEffect(() => applySeo(SEO.timetableResearch), []);

  return (
    <Container>
      <article className="animate-route-in">
        <header className="pt-12 md:pt-20">
          <Reveal staggerMs={60}>
            <div className="flex items-center gap-3">
              <AccentRule />
              <span className="type-label text-bronze-ink">Research initiative</span>
            </div>
            <h1 tabIndex={-1} className="type-title mt-5 max-w-[44rem] text-ink outline-none">
              Beyond the Classroom: An Investigation into Extended School Timetables and Student Welfare
            </h1>
            <p className="type-body-lg mt-6 max-w-[40rem] text-ink-muted">
              An institutional research initiative examining the implications of prolonged mandatory school attendance,
              its effects on students, and the educational outcomes it produces.
            </p>
            <dl className="mt-8 grid max-w-[44rem] grid-cols-2 gap-x-6 gap-y-4 border-y border-ink py-4 sm:grid-cols-4">
              {[
                ["Reference", "IEA/2026/05"],
                ["Type", "Research initiative"],
                ["Status", "Ongoing: Phase I of IV"],
                ["Findings", "None published"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="type-label text-[0.66rem] text-ink-faint">{k}</dt>
                  <dd className="type-caption mt-1 font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </header>

        <section aria-labelledby="context" className="py-10 md:py-14">
          <Reveal delayMs={60} className="grid gap-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
            <h2 id="context" className="type-label text-bronze-ink">Why we are asking</h2>
            <div className="flex max-w-[44rem] flex-col gap-5">
              <p className="type-body-lg text-ink">
                IEA is an independent educational accountability organisation concerned with institutional
                responsibility, student welfare, educational standards and the protection of students&rsquo; rights.
              </p>
              <p className="type-body-lg text-ink">
                Some schools are reported to impose exceptionally demanding daily attendance schedules. In some reported
                cases, Grade 10 students are required to attend from approximately 6:00 AM until 6:00 PM.
              </p>
              <p className="type-body-lg text-ink">
                This initiative will investigate whether such practices adversely affect students&rsquo; welfare,
                educational development, personal autonomy and other rights protected under applicable legal frameworks.
                We do not presume that every extended timetable constitutes a legal violation. The research must
                establish the relevant facts and assess them against applicable legal standards.
              </p>
            </div>
          </Reveal>
        </section>

        <Rule tone="rule" />

        <section aria-labelledby="commitments" className="py-10 md:py-14">
          <Reveal delayMs={60} className="grid gap-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
            <h2 id="commitments" className="type-label text-bronze-ink">Our commitments</h2>
            <ol className="max-w-[44rem]">
              {PRINCIPLES.map((p, i) => (
                <li key={p.lead} className="flex gap-4 border-t border-rule-soft py-4 first:border-t-0 first:pt-0">
                  <span aria-hidden="true" className="w-6 shrink-0 font-serif text-lg text-bronze-ink">{i + 1}.</span>
                  <p className="type-body text-ink">
                    <strong className="font-bold">{p.lead}.</strong> {p.text}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <Rule tone="rule" />

        <section aria-labelledby="method" className="py-10 md:py-14">
          <h2 id="method" className="type-label text-bronze-ink">Research method: four phases</h2>
          <div className="mt-8 flex flex-col">
            {PHASES.map((ph) => (
              <Reveal key={ph.numeral} delayMs={40}>
                <section
                  aria-labelledby={`phase-${ph.numeral}`}
                  className="grid gap-4 border-t border-rule-soft py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12 md:py-10"
                >
                  <div>
                    <p className="font-serif text-5xl font-bold leading-none text-bronze md:text-6xl">{ph.numeral}</p>
                    <p className="type-label mt-3 text-ink-faint">Phase</p>
                    {ph.current ? (
                      <p className="type-label mt-3 inline-flex w-fit items-center gap-2 border border-gold/70 bg-bronze-wash px-2.5 py-1 text-bronze-ink">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
                        Current phase
                      </p>
                    ) : null}
                  </div>
                  <div className="max-w-[44rem]">
                    <h3 id={`phase-${ph.numeral}`} className="type-heading text-ink">{ph.title}</h3>
                    <p className="type-body mt-3 text-ink-muted">{ph.intro}</p>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {ph.items.map((it) => (
                        <li key={it} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-bronze" />
                          <span className="type-body text-ink">{it}</span>
                        </li>
                      ))}
                    </ul>
                    {ph.note ? (
                      <p className="type-body mt-5 border-l-2 border-gold/70 pl-4 text-ink-muted">{ph.note}</p>
                    ) : null}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </section>

        <Rule tone="rule" />

        <section aria-labelledby="after" className="py-10 md:py-14">
          <Reveal delayMs={60} className="grid gap-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
            <h2 id="after" className="type-label text-bronze-ink">Following the work</h2>
            <div className="flex max-w-[44rem] flex-col gap-4">
              <p className="type-body text-ink">
                We will publish what we establish, and how we established it, as each phase concludes. Students with
                concerns about their own school may write to{" "}
                <a href="mailto:help@ieainstitute.org" className="font-semibold text-bronze-ink underline underline-offset-4">
                  help@ieainstitute.org
                </a>
                .
              </p>
              <p className="type-caption">
                <Link to="/in-progress" className="font-semibold text-bronze-ink underline underline-offset-4 hover:decoration-2">
                  See all work in progress &rarr;
                </Link>
              </p>
            </div>
          </Reveal>
        </section>
      </article>
    </Container>
  );
}
