import { Link } from "react-router";

import { Container } from "@/components/site/Container";
import { Rule } from "@/components/site/Rule";
import { formatCount, formatCountPlus, formatDate } from "@/lib/format";
import { meta, totalSchools } from "@/lib/data";

/**
 * Full-bleed ink footer. The one place the site goes dark on purpose — it
 * closes the page like the colophon of a printed volume, and it makes the
 * provenance ("where did this number come from?") impossible to miss.
 */
export function SiteFooter() {
  return (
    <footer className="madison-foot home-editorial-footer mt-16 border-t border-gold bg-ink text-ink-inverse md:mt-24">
      <Container>
        <div className="home-footer-grid py-14 md:py-20">
          <div className="home-footer-brand">
            <img
              src="/brand/horizontal-dark.webp"
              alt="The Institute for Educational Accountability"
              width={1000}
              height={136}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[22rem]"
            />
            <p className="type-body mt-6 max-w-[26rem] text-ink-inverse/70">
              An independent examination of Nepali schools, grounded in verified student
              testimony, field inquiry, and credible public sources, undertaken to illuminate
              the institutions entrusted with educating the next generation.
            </p>
          </div>

          <nav aria-label="Organization and pages">
            <FooterHeading>Organization &amp; pages</FooterHeading>
            <ul className="mt-5 space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/methodology">Methodology</FooterLink>
              <FooterLink to="/recruits">Join the Institute</FooterLink>
            </ul>
          </nav>

          <section aria-label="Research and reports">
            <FooterHeading>Research &amp; reports</FooterHeading>
            <ul className="mt-5 space-y-3">
              <FooterLink to="/rankings">The Ranking · Edition {meta.edition}</FooterLink>
              <FooterLink to="/reports">Annual report</FooterLink>
              <FooterLink to="/notices#discrimination">Discrimination study</FooterLink>
              <FooterLink to="/rankings?view=redflags">Institutions under review</FooterLink>
              <FooterLink to="/research/school-timetables">Research initiative</FooterLink>
              <FooterLink to="/in-progress">Work in progress</FooterLink>
            </ul>
            <dl className="home-footer-data mt-6">
              <FooterDatum term="Institutions rated" value={formatCount(totalSchools)} />
              <FooterDatum term="Ranking outreach" value={formatCountPlus(meta.totalResponses)} />
              <FooterDatum term="Ranking published" value={formatDate(meta.publicationDate)} />
            </dl>
          </section>

          <section aria-labelledby="footer-contact-heading">
            <FooterHeading id="footer-contact-heading">Contact &amp; disclosures</FooterHeading>
            <address className="mt-5 space-y-4 not-italic">
              <ContactLine label="General enquiries" email="info@ieainstitute.org" />
              <ContactLine label="Founder enquiries" email="founder@ieainstitute.org" />
            </address>

            <div className="mt-5 border-t border-ink-inverse/15 pt-4">
              <p className="type-caption text-ink-inverse/75">
                Requests for underlying sources and supporting evidence are considered only from
                government bodies, international watchdogs, and human rights institutions.
              </p>
              <a
                href="mailto:request@ieainstitute.org"
                className="type-ui mt-2 inline-block text-ink-inverse/80 underline decoration-1 underline-offset-4 transition-colors hover:text-ink-inverse hover:decoration-bronze"
              >
                request@ieainstitute.org
              </a>
            </div>

            <ul className="mt-5 space-y-3 border-t border-ink-inverse/15 pt-4">
              <FooterLink to="/notices">Read the notices</FooterLink>
              <FooterLink to="/report-a-concern">Report a concern</FooterLink>
            </ul>
          </section>
        </div>

        <Rule className="bg-ink-inverse/15" />

        <div className="flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <p className="type-caption max-w-xl border-l border-gold/50 pl-4 text-ink-inverse/60">
            IEA is independent and accepts no foreign funding. Communications with the Institute
            may be disclosed.{" "}
            <Link
              to="/about#notices"
              className="text-ink-inverse/85 underline decoration-1 underline-offset-4 transition-colors hover:text-ink-inverse hover:decoration-gold"
            >
              Read the notices
            </Link>
            .
          </p>
          <p className="type-caption text-ink-inverse/45">
            &copy; {new Date().getFullYear()} Institute for Educational Accountability{" "}
            <Link
              to="/sky"
              aria-label="The night sky"
              title="The night sky"
              className="ml-1 inline-block text-ink-inverse/45 transition-[color,transform] duration-300 hover:rotate-45 hover:text-gold"
            >
              <span aria-hidden="true">&#10022;</span>
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="type-ui text-ink-inverse/80 underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-ink-inverse hover:decoration-gold"
      >
        {children}
      </Link>
    </li>
  );
}

function FooterDatum({ term, value }: { term: string; value: string }) {
  return (
    <div className="home-footer-datum">
      <dt className="type-caption text-ink-inverse/70">{term}</dt>
      <dd className="type-numeric-sm text-ink-inverse">{value}</dd>
    </div>
  );
}

function ContactLine({ label, email }: { label: string; email: string }) {
  return (
    <p>
      <span className="type-caption block text-ink-inverse/55">{label}</span>
      <a
        href={`mailto:${email}`}
        className="type-ui text-ink-inverse/80 underline decoration-1 underline-offset-4 transition-colors hover:text-ink-inverse hover:decoration-bronze"
      >
        {email}
      </a>
    </p>
  );
}

/** A column heading with a short gold rule beneath it. */
function FooterHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div>
      <h2 id={id} className="type-label text-ink-inverse/70">
        {children}
      </h2>
      <span aria-hidden="true" className="mt-2 block h-px w-8 bg-gold/70" />
    </div>
  );
}
