import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { Rule } from "@/components/site/Rule";
import { TeamCard } from "@/components/site/TeamCard";
import { inline } from "@/components/site/MessageModal";
import { Monogram } from "@/components/data-display/Monogram";
import {
  getProfileMember,
  isFormer,
  memberContact,
  memberPhoto,
  profileMembers,
  profilePath,
  profiles,
  type MemberProfile,
} from "@/data/profiles";
import { abbreviateName, photoBlurClass, isHiddenPerson, redactNames } from "@/config/restrictions";
import { applySeo, memberSeo } from "@/lib/seo";
import type { Contributor } from "@/lib/types";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { cn } from "@/lib/utils";
import { useCardSpotlight } from "@/hooks/useCardSpotlight";

/**
 * One member of the Institute.
 *
 * Same split as `SchoolPage`: the outer component resolves the id so a bad URL
 * renders the 404 in place, and the inner one owns the hooks.
 *
 * One quiet layout for everyone. What appears on a page is driven by
 * `data/profiles.ts` - sections with no content are simply omitted.
 */
export function TeamMemberPage() {
  const { id } = useParams<{ id: string }>();
  if (id && isHiddenPerson(id)) return <Navigate to="/about" replace />;
  const member = getProfileMember(id);
  if (!member) return <NotFoundPage />;
  return <MemberDetail member={member} />;
}

function MemberDetail({ member }: { member: Contributor }) {
  const profile = profiles[member.id] ?? {};

  useEffect(() => applySeo(memberSeo(member, profile.summary)), [member, profile.summary]);

  const all = profileMembers();
  const idx = all.findIndex((m) => m.id === member.id);
  const others = all.filter((m) => m.id !== member.id);
  const gridRef = useCardSpotlight<HTMLDivElement>();

  return (
    <Container>
      <div className="animate-route-in">
        <StandardHeader member={member} profile={profile} />

        <Details member={member} profile={profile} />

        <Rule />

        <Reveal className="py-12 md:py-16" delayMs={60}>
          <h2 className="type-label text-ink-faint">More from the team</h2>
          <div ref={gridRef} className="mt-8 grid grid-cols-2 justify-items-center gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6">
            {others.map((m, i) => (
              <TeamCard key={m.id} index={i} former={isFormer(m.id)} name={m.name} role={m.role} photo={memberPhoto(m)} to={profilePath(m.id)} />
            ))}
          </div>
        </Reveal>

        <Rule />

        <nav aria-label="Profiles" className="py-8">
          <Link to="/about" className="type-caption text-bronze-ink underline underline-offset-4 hover:decoration-2">
            &larr; Back to the team
          </Link>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {idx > 0 ? (
              <Link to={profilePath(all[idx - 1]!.id)!} className="mp-pn text-left">
                <span className="type-label text-ink-faint">&larr; Previous</span>
                <span className="mt-1 block font-serif text-lg font-bold text-ink">{abbreviateName(all[idx - 1]!.name)}</span>
                <span className="type-caption text-ink-muted">{all[idx - 1]!.role}</span>
              </Link>
            ) : <span />}
            {idx < all.length - 1 ? (
              <Link to={profilePath(all[idx + 1]!.id)!} className="mp-pn text-right sm:col-start-2">
                <span className="type-label text-ink-faint">Next &rarr;</span>
                <span className="mt-1 block font-serif text-lg font-bold text-ink">{abbreviateName(all[idx + 1]!.name)}</span>
                <span className="type-caption text-ink-muted">{all[idx + 1]!.role}</span>
              </Link>
            ) : null}
          </div>
        </nav>
      </div>
    </Container>
  );
}

/* ---------------------------- standard header ------------------------------ */

function StandardHeader({ member, profile }: { member: Contributor; profile: MemberProfile }) {
  const photo = memberPhoto(member);
  const words = abbreviateName(member.name).split(" ");
  const initials = words.map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <header className="mp-stage relative isolate overflow-hidden pt-10 md:pt-16">
      <div aria-hidden="true" className="ab-aurora" />
      <span aria-hidden="true" className="mp-ghost">{initials}</span>
      <Link to="/about" className="mp-fade type-caption text-bronze-ink underline underline-offset-4 hover:decoration-2">
        &larr; The team
      </Link>
      <div className="mt-10 grid items-center gap-10 pb-6 sm:grid-cols-[auto_1fr] sm:gap-14">
        <div className="mp-arch mx-auto sm:mx-0">
          <div className={cn("tc-frame tc-frame--lg", isFormer(member.id) && "tc-frame--former")} style={{ ["--size" as string]: "clamp(11rem, 30vw, 17rem)" }}>
            <div className={cn("tc-inner", photo ? "bg-canvas" : "bg-sunken")}>
              {photo ? (
                <img src={photo} alt={abbreviateName(member.name)} className={cn("tc-img", photoBlurClass())} />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <Monogram name={member.name} size="xl" tone="neutral" />
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <p className="mp-fade type-label text-bronze-ink" style={{ ["--d" as string]: ".15s" }}>
            {isFormer(member.id) ? "Former " : ""}{member.role}
          </p>
          {isFormer(member.id) ? <p className="mp-fade tc-former mt-3" style={{ ["--d" as string]: ".3s" }}>No longer with the Institute</p> : null}
          <h1 tabIndex={-1} className="type-title mt-3 text-ink outline-none">
            {words.map((w, i) => (
              <span key={i} className="mp-word" style={{ ["--w" as string]: i }}>
                {w}
                {i < words.length - 1 ? "\u00a0" : ""}
              </span>
            ))}
          </h1>
          <div aria-hidden="true" className="mp-rule mt-5 h-px w-24 bg-bronze/70" />
          {profile.summary ? (
            <p className="mp-fade type-body-lg measure mt-5 text-ink-muted" style={{ ["--d" as string]: ".7s" }}>
              {profile.summary}
            </p>
          ) : null}
          {profile.quote ? (
            <blockquote className="mp-fade mt-6 max-w-xl border-l-2 border-bronze pl-4" style={{ ["--d" as string]: ".9s" }}>
              <p className="font-serif text-lg italic text-ink">&ldquo;{profile.quote.text}&rdquo;</p>
              {profile.quote.source ? <footer className="type-caption mt-1 text-ink-faint">{profile.quote.source}</footer> : null}
            </blockquote>
          ) : null}
        </div>
      </div>
    </header>
  );
}

/* -------------------------------- sections --------------------------------- */

function Details({ member, profile }: { member: Contributor; profile: MemberProfile }) {
  const hasBio = !!profile.bio?.length;
  const hasFocus = !!profile.focus?.length;
  const contact = memberContact(member);
  const hasContact = contact.length > 0;
  const empty = !hasBio && !hasFocus;

  return (
    <>
      <Rule className="mt-12 md:mt-16" />
      <Reveal className="py-12 md:py-16" delayMs={80}>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-16">
          <div className="min-w-0">
            {hasBio ? (
              <>
                <h2 className="type-label text-bronze-ink">About {abbreviateName(member.name)}</h2>
                <div className="mt-5 max-w-[42rem] border-l-2 border-bronze/60 pl-5 md:pl-6">
                  {profile.bio!.map((para, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "font-serif text-xl font-semibold leading-snug text-ink md:text-[1.375rem]"
                          : "type-body-lg mt-4 text-ink-muted"
                      }
                    >
                      {inline(redactNames(para))}
                    </p>
                  ))}
                </div>
              </>
            ) : null}
            {empty ? (
              <div className="max-w-[42rem] border border-dashed border-rule-soft px-5 py-6">
                <p className="type-label text-ink-faint">Profile in preparation</p>
                <p className="type-body mt-2 text-ink-muted">
                  A fuller profile for {abbreviateName(member.name)} will be published here.
                </p>
              </div>
            ) : null}
            {hasFocus && !hasBio && !empty ? (
              <FocusList items={profile.focus!} />
            ) : null}
          </div>

          <aside className="flex min-w-0 flex-col gap-8">
            <div>
              <h2 className="type-label text-ink-faint">Role</h2>
              <p className="type-body mt-2 font-semibold text-ink">{member.role}</p>
              <p className="type-caption mt-1 text-ink-muted">Institute for Educational Accountability</p>
            </div>
            {hasFocus && hasBio ? <FocusList items={profile.focus!} compact /> : null}
            {hasContact ? (
              <div>
                <h2 className="type-label text-ink-faint">Contact</h2>
                <ul className="mt-2 flex flex-col gap-2">
                  {contact.map((c) => (
                    <li key={c.value}>
                      <span className="type-caption block text-ink-faint">{c.label}</span>
                      {c.href ? (
                        <a href={c.href} className="type-body break-all text-bronze-ink underline underline-offset-4 hover:decoration-2">
                          {c.value}
                        </a>
                      ) : (
                        <span className="type-body text-ink">{c.value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </Reveal>
    </>
  );
}

function FocusList({ items, compact = false }: { items: string[]; compact?: boolean }) {
  return (
    <div>
      <h2 className={cn("type-label", compact ? "text-ink-faint" : "text-bronze-ink")}>Areas of work</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((f) => (
          <li key={f} className="type-body flex gap-3 text-ink">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-bronze" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
