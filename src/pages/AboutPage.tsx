import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Rule, AccentRule } from "@/components/site/Rule";
import { Button } from "@/components/ui/button";
import { TeamCard } from "@/components/site/TeamCard";
import { hidesAllNames, hidesLeadership, isHiddenName, RESTRICTIONS, shownName } from "@/config/restrictions";
import { MissionBand } from "@/components/home/MissionBand";
import { ResearchRecord } from "@/components/home/ResearchRecord";
import { InstitutionalStructure } from "@/components/home/InstitutionalStructure";
import { TierHeader } from "@/components/about/TierHeader";
import { CountUp } from "@/components/site/CountUp";
import { useReveal } from "@/hooks/useReveal";
import { useCardSpotlight } from "@/hooks/useCardSpotlight";
import { Notice } from "@/components/site/Notice";
import { FaqItem } from "@/components/site/FaqItem";
import { MessageModal } from "@/components/site/MessageModal";
import { founderMessage, presidentMessage, redactBlocks } from "@/data/messages";
import { contributors } from "@/data/contributors";
import type { Contributor } from "@/lib/types";
import { profilePathByName } from "@/data/profiles";
import { SEO, applySeo } from "@/lib/seo";
import { meta, totalSchools } from "@/lib/data";
import { formatDate } from "@/lib/format";

const FORMER_MEMBER_IDS = new Set([
  "prajjwal-dhakal",
  "aishani-rai",
  "nischal-ghimire",
  "kaustuv-rimal",
  "aaditya-jha",
  "aadarsha-pandey",
  "piyush-joshi",
  "pratyush-neupane",
  "sambriddhi-bhattarai",
  "kashyap-shrestha",
]);

const TEAM_TIERS = [
  { label: "Leadership", ids: ["aarohan-baral", "s-lamichhane", "tikaram-sharma", "d-rijal", "prajjwal-dhakal"] },
  { label: "Editorial and research leads", ids: ["aishani-rai", "ashmit-pandey", "abhinash-poudel", "krinjal-timalsina"] },
  { label: "Research executives", ids: ["nischal-ghimire", "kaustuv-rimal", "aaditya-jha"] },
  { label: "Research analysts", ids: ["aadarsha-pandey", "piyush-joshi", "pratyush-neupane", "sambriddhi-bhattarai", "paul-thapa", "kashyap-shrestha"] },
  { label: "Other analysts", ids: ["sadbhab-timalsina"] },
] as const;

const ROSTER_MEMBERS: Contributor[] = [
  ...contributors,
  { id: "sadbhab-timalsina", name: "Sadbhab Timilsina", role: "Data Analyst" },
];

/**
 * The institute, the numbers, the people.
 *
 * On the live site this page is literally "Information Unavailable". It exists
 * because a ranking is a statistical claim about named institutions, and the
 * reader is entitled to know who made it, how, and how much to trust it. The
 * how — and the FAQ about what the score means — live on `/methodology`.
 */
export function AboutPage() {
  /** Map member name → photo path, so each TeamCard can show the portrait. */
  const photoByName = new Map(
    contributors.map((c) => [c.name, c.photo ?? undefined]),
  );
  useEffect(() => applySeo(SEO.about), []);

  // `/about#notices` (linked from the footer) scrolls to the notices section.
  const { hash } = useLocation();
  useEffect(() => {
    if (hash !== "#notices") return;
    const id = window.setTimeout(
      () => document.getElementById("notices")?.scrollIntoView({ behavior: "smooth", block: "center" }),
      200,
    );
    return () => window.clearTimeout(id);
  }, [hash]);

  const teamRef = useCardSpotlight<HTMLDivElement>();

  /** Which founder letter is open: null, "president", or "founder". */
  const [letter, setLetter] = useState<"president" | "founder" | null>(null);

  return (
    <Container>
      <div className="animate-route-in">
        <header className="pt-12 md:pt-20">
          <Reveal staggerMs={60}>
            <div className="about-hero">
              <div className="about-hero-copy">
                <div className="flex items-center gap-3">
                  <AccentRule />
                  <span className="type-label text-bronze-ink">About the Institute</span>
                </div>
                <h1 tabIndex={-1} className="type-display mt-5 max-w-[13ch] text-ink outline-none">
                  An independent examination of Nepali schools.
                </h1>
                <p className="type-body-lg mt-7 max-w-[62ch] text-ink">
                  The Institute for Educational Accountability (IEA) advances transparency and
                  accountability in education through field research, school investigations,
                  online research, student surveys, and evidence-based analysis.
                </p>
                <p className="type-body mt-4 max-w-[62ch] text-ink-muted">
                  We seek to highlight institutional shortcomings, not manufacture accusations.
                  Our conclusions remain proportionate to what the evidence establishes; where
                  necessary, we pursue appropriate institutional and legal avenues for change.
                </p>
                <blockquote className="mt-7 max-w-[62ch] border-l-2 border-bronze pl-5 text-ink">
                  <p className="type-body-lg">
                    Guided by the principle that power must be accompanied by accountability, we
                    hold our own work to the standards of fairness, evidence, and transparency we
                    expect of institutions.
                  </p>
                </blockquote>
              </div>

              <aside className="about-hero-record" aria-label="Research at a glance">
                <p className="type-label text-bronze-ink">Research at a glance</p>
                <dl className="about-hero-stats">
                  <div>
                    <dt>Institutions rated</dt>
                    <dd><CountUp to={totalSchools} /></dd>
                  </div>
                  <div>
                    <dt>Student outreach</dt>
                    <dd><CountUp to={meta.totalResponses} suffix="+" /></dd>
                  </div>
                  <div>
                    <dt>Scored dimensions</dt>
                    <dd><CountUp to={Object.values(meta.weights).filter((weight) => weight > 0).length} /></dd>
                  </div>
                </dl>
                <p className="type-caption mt-4 text-ink-muted">
                  Ranking published {formatDate(meta.publicationDate)}.
                </p>
                <p className="about-marginalia mt-6">
                  Survey respondents provide their identities to IEA. Those identities and
                  individual responses are not disclosed publicly.
                </p>
              </aside>
            </div>
          </Reveal>
        </header>

        <Rule />

        {/* --- research timeline ------------------------------------------- */}
        <Reveal className="py-12 md:py-16" delayMs={120}>
          <section className="about-timeline">
            <AboutSectionHeader label="Research and development" title="How the work has developed" />
            <Timeline />
          </section>
        </Reveal>

        {/* --- mission, research record, governance ----------------------- */}
        <div className="pb-12 md:pb-16">
          <MissionBand />
          <ResearchRecord />
          <InstitutionalStructure showMembersLink={false} />
        </div>

        <Rule />

        {/* --- people ------------------------------------------------------ */}
        <Reveal className="py-8 md:py-20" delayMs={180}>
          <div ref={teamRef}>
          <AboutSectionHeader label="People and roles" title="The team" lede="Leadership and working groups, arranged by institutional tier." />

          <TierHeader label="Founders" className="!mt-8" />
          {hidesAllNames() || hidesLeadership() ? (
            <p className="about-marginalia mb-6 mt-5 max-w-[40rem] type-caption text-ink-muted">
              Member names are withheld under the current personnel notice. Roles and former-member
              status remain visible{RESTRICTIONS.blurMemberPhotos ? ", and portraits are blurred." : "."}{" "}
              <Link to="/notices#restrictions" className="text-bronze-ink underline underline-offset-4">Read the notice</Link>.
              {" "}The Office of the Founder has also issued a notice on personnel changes{" "}
              <Link to="/notices#personnel" className="text-bronze-ink underline underline-offset-4">here</Link>.
            </p>
          ) : null}
          <section className="relative mb-6 md:mb-10">
            <div className="absolute inset-0 -z-10 bg-bronze-soft/40 rounded-2xl blur-3xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
              <div className="founder-profile-card founder-profile-card--liberte md:col-start-1">
                <TeamCard
                  name="Eron Subedi" to={profilePathByName("Eron Subedi")}
                  role="Founder, Executive Chairman & Chief of Investigations"
                  featured
                  restricted={hidesLeadership()}
                />
                <Button
                  onClick={() => setLetter("founder")}
                  className="bg-letter text-ink-inverse hover:bg-letter-deep active:bg-letter-deep"
                >
                  Message from founder
                </Button>
              </div>
              <div className="founder-profile-card founder-profile-card--president md:col-start-2">
                <TeamCard
                  name="Yogeshwor Sharma" to={profilePathByName("Yogeshwor Sharma")}
                  role="Co-Founder, President, & Head of Operations"
                  featured
                  photo={photoByName.get("Yogeshwor Sharma")}
                  restricted={hidesLeadership()}
                />
                <Button
                  onClick={() => setLetter("president")}
                  className="bg-letter text-ink-inverse hover:bg-letter-deep active:bg-letter-deep"
                >
                  Message from president
                </Button>
              </div>
            </div>
          </section>

          <MemberRoster />

          </div>
        </Reveal>

        <Rule />

        {/* --- independence ------------------------------------------------- */}
        <Reveal className="py-12 md:py-16" delayMs={220}>
          <section aria-labelledby="independence-heading">
            <AboutSectionHeader id="independence-heading" label="Institutional independence" title="Who we answer to" />
            <ul className="about-independence-list">
              <li>
                <span>Funding</span>
                <p>The Institute accepts no donations.</p>
              </li>
              <li>
                <span>Foreign organisations</span>
                <p>The Institute receives no funding from foreign organisations.</p>
              </li>
              <li>
                <span>Membership</span>
                <p>Every member of the Institute was born in Nepal.</p>
              </li>
            </ul>
          </section>
        </Reveal>

        <Rule />

        {/* --- intellectual foundations ------------------------------------
            Follows "Who we answer to": independence says who we answer to, this
            says what we answer by. Kept quiet - context, not a headline. */}
        <section className="py-10 md:py-12">
          <AboutSectionHeader label="Intellectual foundations" title="The Madisonian tradition" />
          <div className="about-madison-copy mt-6">
            <p className="type-body-lg measure text-ink">
              The founder holds that the ideas of James Madison remain central to how
              freedom is understood and protected around the world: that power must be
              checked, that those who hold it must answer to the people it affects, and
              that open information is a precondition of self-government. These principles
              inform the Institute&rsquo;s purpose and practice. The founder has stated
              that he would not have undertaken this project without them, and the
              Institute seeks to conduct its work in that spirit.
            </p>
          </div>
        </section>

        <Rule />

        {/* --- notices and legal position ----------------------------------
            One place for everything the reader should know before relying on, or
            contacting, the Institute. */}
        <Reveal className="py-12 md:py-16" delayMs={240}>
          <AboutSectionHeader
            label="Please note"
            title="Notices and our legal position"
            lede="How communications with the Institute are handled, and where we stand on legal action."
          />
          <div className="mt-8 max-w-[46rem]">
            <Notice id="notices" tone="legal" label="Notice to schools · Communications may be disclosed">
              Any school that contacts IEA, for any reason, should expect a public, accurate
              summary of its communication. Calls will be recorded only after participants have
              been informed and have consented. IEA will publish summaries only as permitted by
              applicable law.
            </Notice>
          </div>
        </Reveal>

        {/* --- institutional legal position -------------------------------- */}
        <Reveal className="py-12 md:py-16" delayMs={300}>
          <section className="institutional-legal-position" aria-labelledby="legal-position-title">
            <span className="legal-position-mark" aria-hidden="true">§</span>
            <div className="legal-position-content">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/35 pb-5">
                <div className="flex items-center gap-3">
                  <span className="accent-mark" />
                  <p className="type-label text-gold">Institutional position · Legal action</p>
                </div>
                <span className="type-caption text-ink-inverse/55">IEA / PUBLIC STATEMENT</span>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(15rem,0.75fr)_minmax(0,1.5fr)] lg:gap-16">
                <div>
                  <p className="type-label text-gold/80">Principle and remedy</p>
                  <h2 id="legal-position-title" className="type-title mt-4 max-w-[18ch] text-ink-inverse">
                    Institutional Position on Individualized Legal Action
                  </h2>
                  <div className="mt-6 h-px w-20 bg-gold" />
                </div>

                <div className="legal-position-copy flex flex-col gap-5">
                  <p className="type-body-lg text-ink-inverse/90">
                    The Institute for Educational Accountability (IEA) generally seeks to address systemic failures in educational accountability rather than single out individual schools. Our work is guided by a desire to improve institutional accountability and ensure ethical standards in the education sector.
                  </p>
                  <p className="type-body-lg text-ink-inverse/90">
                    However, this approach should not be mistaken for a relinquishment of our legal rights. Where an individual school initiates legal proceedings against IEA, engages in unlawful conduct, or seeks to suppress lawful reporting, we remain prepared to respond through appropriate legal means.
                  </p>
                  <p className="type-body-lg text-ink-inverse/90">
                    Where relevant and legally permissible, such proceedings may include the presentation of documented evidence and student accounts concerning the school&rsquo;s conduct. Evidence remains a critical tool for preserving accountability and promoting transparency.
                  </p>
                  <p className="type-body-lg text-ink-inverse/90">
                    IEA remains committed to the rule of law. Our preference for systemic reform does not preclude pursuing accountability against individual institutions when circumstances warrant it.
                  </p>
                </div>
              </div>

            </div>
          </section>
        </Reveal>

        {/* --- frequently asked questions ---------------------------------- */}
        <Rule />
        <Reveal className="py-12 md:py-16" delayMs={340}>
          <section aria-label="Frequently asked questions">
            <AboutSectionHeader
              label="Answers"
              title="Frequently asked questions"
              lede="More detail on the Institute, its research, and the people behind it."
            />
            <div className="mt-6 max-w-[52rem]">
              <FaqItem
                question="What is the Institute for Educational Accountability?"
                defaultOpen
                answer={
                  <p className="type-body measure-snug text-ink-muted">
                    The Institute for Educational Accountability (IEA) conducts research on
                    educational accountability in Nepal through student surveys, school
                    investigations, online research, field research, and evidence-based analysis.
                  </p>
                }
              />
              <FaqItem
                question="How are the school rankings calculated?"
                answer={
                  <p className="type-body measure-snug text-ink-muted">
                    Overall scores combine School Environment (30%), Net Benefit (30%),
                    Infrastructure (20%), and Net Cost (20%). Net Cost is inverted, so a lower
                    cost burden contributes a higher score. The <Link to="/methodology" className="underline underline-offset-4">methodology page</Link> explains the scoring and ranking process.
                  </p>
                }
              />
              <FaqItem
                question="What does a school's score tell me?"
                answer={
                  <p className="type-body measure-snug text-ink-muted">
                    It summarizes how student respondents rated the school across the published
                    dimensions and how it compares with other schools in the dataset. It is not
                    an accreditation, an endorsement, or an individual recommendation for a student.
                  </p>
                }
              />
              <FaqItem
                question="How are survey participants' responses handled?"
                answer={
                  <p className="type-body measure-snug text-ink-muted">
                    Survey respondents identify themselves to IEA. The Institute keeps their identities
                    confidential and does not disclose them publicly. Individual responses are
                    not published.
                  </p>
                }
              />
              <FaqItem
                question="How does IEA handle communication from schools?"
                answer={
                  <p className="type-body measure-snug text-ink-muted">
                    A school contacting IEA should expect an accurate public summary of its
                    communication, subject to applicable law. Calls are recorded only after
                    participants have been informed and have consented.
                  </p>
                }
              />
              <FaqItem
                question="Who can request underlying sources and supporting evidence?"
                answer={
                  <p className="type-body measure-snug text-ink-muted">
                    Requests are considered from government bodies, international watchdogs, and
                    human rights institutions. They may be sent to{" "}
                    <a href="mailto:request@ieainstitute.org" className="underline underline-offset-4">
                      request@ieainstitute.org
                    </a>.
                  </p>
                }
              />

            </div>
          </section>
        </Reveal>

        <Rule />

        {/* --- provenance --------------------------------------------------- */}
        <Reveal className="py-12 md:py-16" delayMs={260}>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Button asChild variant="outline">
              <Link to="/rankings">See the rankings</Link>
            </Button>
            <Button asChild variant="link">
              <Link to="/">Back to the home page</Link>
            </Button>
          </div>
        </Reveal>

        {/* --- founder letters --------------------------------------------- */}
        <MessageModal
          open={letter === "president"}
          onClose={() => setLetter(null)}
          name={shownName("Yogeshwor Sharma")}
          role="Message from the President"
          blocks={redactBlocks(presidentMessage)}
        />
        <MessageModal
          open={letter === "founder"}
          onClose={() => setLetter(null)}
          name={shownName("Eron Subedi")}
          role="Message from the Founder"
          blocks={redactBlocks(founderMessage)}
        />
      </div>
    </Container>
  );
}

function MemberRoster() {
  return (
    <div className="mt-8">
      {TEAM_TIERS.map((tier) => {
        const members = tier.ids
          .map((id) => ROSTER_MEMBERS.find((member) => member.id === id))
          .filter((member): member is Contributor => Boolean(member));
        if (members.length === 0) return null;

        return (
          <section key={tier.label} className="roster-tier" aria-label={tier.label}>
            <h3 className="type-label text-bronze-ink">{tier.label}</h3>
            <ul className="roster-list">
              {members.map((member) => {
                const hidden = hidesAllNames() || isHiddenName(member.name);
                const former = FORMER_MEMBER_IDS.has(member.id);
                const hasProfile = contributors.some((contributor) => contributor.id === member.id);
                const profilePath = hasProfile ? profilePathByName(member.name) : undefined;
                return (
                  <li key={member.id} className="roster-row">
                    <span className="roster-person">
                      {hidden ? (
                        <span aria-label="Name withheld" className="roster-redaction" />
                      ) : profilePath ? (
                        <Link to={profilePath}>{member.name}</Link>
                      ) : member.name}
                    </span>
                    <span className="roster-role">{member.role}</span>
                    <span className={"roster-status " + (former ? "roster-status--former" : "")}>
                      <i aria-hidden="true" />{former ? "Former" : "Serving"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <p className="about-marginalia mt-7 max-w-[42rem] type-caption text-ink-muted">
        We thank the students who took part in the surveys. Respondent identities and individual responses are not
        published publicly.
      </p>
    </div>
  );
}

function AboutSectionHeader({
  id,
  label,
  title,
  lede,
}: {
  id?: string;
  label: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="about-section-head">
      <p className="about-section-label">{label}</p>
      <div>
        <h2 id={id} className="about-section-title">{title}</h2>
        {lede ? <p className="about-section-lede">{lede}</p> : null}
      </div>
    </div>
  );
}

/* ------------------------------ research timeline ------------------------- */

const TIMELINE: { when: string; what: string; next?: boolean }[] = [
  { when: "2025", what: "Survey design and methodology development began." },
  { when: "Early 2026", what: "Online research and literature review began." },
  { when: "Mid 2026", what: "The first batch of surveys was completed." },
  { when: "Third quarter of 2026", what: "Field research began." },
  { when: "September 2026", what: "The litigation process began." },
  {
    when: "First quarter of 2027 \u00b7 expected",
    what: "The Institute expects to publish its research, field findings, and reporting on litigation-related work.",
    next: true,
  },
];

/** A vertical line that draws down the page, each milestone's dot popping as it is reached. */
function Timeline() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`tl-wrap mt-8 max-w-[46rem] pl-5 md:pl-7 ${visible ? "tl-on" : ""}`}>
      <span aria-hidden="true" className="tl-line" />
      {TIMELINE.map((t) => (
        <TimelineItem key={t.when} {...t} />
      ))}
    </div>
  );
}

function TimelineItem({ when, what, next }: { when: string; what: string; next?: boolean }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`tl-item ${next ? "tl-item--next" : ""} ${visible ? "tl-on" : ""}`}>
      <span aria-hidden="true" className="tl-dot" />
      <p className="type-label text-bronze-ink">{when}</p>
      <p className="type-body mt-1 text-ink-muted">{what}</p>
    </div>
  );
}
