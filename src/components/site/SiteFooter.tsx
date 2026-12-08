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
    <footer className="madison-foot mt-16 border-t-4 border-double border-gold bg-ink text-ink-inverse md:mt-24">
      <Container>
        <div className="grid gap-x-12 gap-y-12 py-14 md:grid-cols-2 md:py-20 xl:grid-cols-[1.35fr_0.8fr_0.85fr_1.2fr] xl:gap-x-14">
          <div className="md:col-span-2 xl:col-span-1">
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

          <nav aria-label="Footer">
            <FooterHeading>Pages</FooterHeading>
            <ul className="mt-5 space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/rankings">Ranking</FooterLink>
              <FooterLink to="/methodology">Methodology</FooterLink>
              <FooterLink to="/reports">Annual report</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/notices">Notices &amp; Publications</FooterLink>
              <FooterLink to="/in-progress">Work in Progress</FooterLink>
              <FooterLink to="/research/school-timetables">Research initiative</FooterLink>
              <FooterLink to="/report-a-concern">Report a Violation</FooterLink>
            </ul>
          </nav>

          <div>
            <FooterHeading>Data</FooterHeading>
            <dl className="mt-5 divide-y divide-ink-inverse/10 border-y border-ink-inverse/10">
              <Datum term="Schools" value={formatCount(totalSchools)} />
              <Datum term="Responses" value={formatCountPlus(meta.totalResponses)} />
              <Datum term="Published" value={formatDate(meta.publicationDate)} />
            </dl>
          </div>

          <section aria-labelledby="footer-contact-heading">
            <FooterHeading id="footer-contact-heading">Contact us</FooterHeading>
            <address className="mt-5 space-y-4 not-italic">
              <ContactLine label="General enquiries" email="info@ieainstitute.org" />
              <ContactLine label="Founder enquiries" email="founder@ieainstitute.org" />
            </address>

            <div className="mt-5 border-t border-ink-inverse/15 pt-4">
              <p className="type-caption text-ink-inverse/65">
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

            <div className="mt-5 border-t border-ink-inverse/15 pt-4">
              <p className="type-caption text-ink-inverse/65">
                Interested in joining IEA? Find the membership form on our Instagram page.
              </p>
              <a
                href="https://www.instagram.com/theinstituteforea?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the Institute for Educational Accountability on Instagram"
                title="Instagram"
                className="mt-3 inline-flex size-10 items-center justify-center border border-ink-inverse/30 text-ink-inverse/80 transition-colors hover:border-gold hover:text-gold"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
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

function Datum({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="type-caption text-ink-inverse/50">{term}</dt>
      <dd className="type-numeric-sm text-ink-inverse/80">{value}</dd>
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
