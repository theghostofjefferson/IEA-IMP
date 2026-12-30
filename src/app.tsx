import { Suspense, lazy, useEffect, type ReactNode } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";

import { ErrorBoundary } from "@/components/site/ErrorBoundary";
import { IntroGate } from "@/components/intro/IntroGate";
import { Masthead } from "@/components/site/Masthead";
import { BackToTop } from "@/components/site/BackToTop";
import { ScrollManager } from "@/components/site/ScrollManager";
import { NoticeTicker } from "@/components/site/NoticeTicker";
import { PhaseBanner } from "@/components/site/PhaseBanner";
import { SiteFooter } from "@/components/site/SiteFooter";

import { isAttackModeBlocking } from "@/config/restrictions";
import { AttackPage } from "@/pages/AttackPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

/**
 * Route-level code splitting.
 *
 * `/` is eager because it is the entry point. Everything else is lazy, which
 * keeps the table, the toolbar, the Radix sheet and the filter menus off the
 * landing page's critical path — they are only fetched when a reader asks for
 * them. Measured effect is in docs/06-PERFORMANCE.md.
 *
 * The fallback reserves height so nothing shifts when the chunk lands. A
 * spinner or a skeleton that changes the page height is a CLS regression, and
 * CLS is one of the four metrics we are held to.
 */
const RankingsPage = lazy(() =>
  import("@/pages/RankingsPage").then((m) => ({ default: m.RankingsPage })),
);

const SchoolPage = lazy(() => import("@/pages/SchoolPage").then((m) => ({ default: m.SchoolPage })));
const AboutPage = lazy(() => import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const TeamMemberPage = lazy(() => import("@/pages/TeamMemberPage").then((m) => ({ default: m.TeamMemberPage })));
const MethodologyPage = lazy(() => import("@/pages/MethodologyPage").then((m) => ({ default: m.MethodologyPage })));
const AnnualReportPage = lazy(() => import("@/pages/AnnualReportPage").then((m) => ({ default: m.AnnualReportPage })));
const ReportConcernPage = lazy(() => import("@/pages/ReportConcernPage").then((m) => ({ default: m.ReportConcernPage })));
const FormerMembersPage = lazy(() => import("@/pages/FormerMembersPage").then((m) => ({ default: m.FormerMembersPage })));
const NoticesPage = lazy(() => import("@/pages/NoticesPage").then((m) => ({ default: m.NoticesPage })));
const StudentConcernPage = lazy(() => import("@/pages/StudentConcernPage").then((m) => ({ default: m.StudentConcernPage })));
const InProgressPage = lazy(() => import("@/pages/InProgressPage").then((m) => ({ default: m.InProgressPage })));
const TimetableResearchPage = lazy(() => import("@/pages/TimetableResearchPage").then((m) => ({ default: m.TimetableResearchPage })));
const SkyPage = lazy(() => import("@/pages/SkyPage").then((m) => ({ default: m.SkyPage })));
const FormsPage = lazy(() => import("@/pages/FormsPage").then((m) => ({ default: m.FormsPage })));
const RecruitsPage = lazy(() => import("@/pages/RecruitsPage").then((m) => ({ default: m.RecruitsPage })));
const RedFlagPage = lazy(() => import("@/pages/RedFlagPage").then((m) => ({ default: m.RedFlagPage })));

/**
 * The app shell.
 *
 * React Router in DECLARATIVE mode on purpose: there are no loaders, actions or
 * server state here, so the data-router machinery would be dead weight. We use
 * the router for exactly three things — `:id` matching, scroll restoration and
 * `NavLink` active state.
 *
 * There is deliberately NO animation library and NO TooltipProvider: no
 * component currently needs a tooltip, and wiring the provider in for a
 * possibly-unused feature is exactly what the add-a-dependency checklist
 * exists to prevent. See docs/01-STACK.md § motion.
 *
 * `prefers-reduced-motion` is honoured by the global CSS rule in
 * `src/styles/index.css` plus the `useReducedMotion()` hook, with no library in
 * the path.
 */
export function App() {
  return (
    <BrowserRouter>
      <AttackGate />
    </BrowserRouter>
  );
}

/** With attack mode on, every path except the open ones shows the attack page. */
function AttackGate() {
  const { pathname } = useLocation();
  return isAttackModeBlocking(pathname) ? <AttackPage /> : <Shell />;
}

function Shell() {
  return (
    <SiteChrome>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rankings" element={<RankingsPage />} />
          <Route path="/school/:id" element={<SchoolPage />} />
          <Route path="/red-flag/:id" element={<RedFlagPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="/reports" element={<AnnualReportPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team/:id" element={<TeamMemberPage />} />
          <Route path="/former-members" element={<FormerMembersPage />} />
          <Route path="/notices" element={<NoticesPage />} />
          <Route path="/in-progress" element={<InProgressPage />} />
          <Route path="/student-concern" element={<StudentConcernPage />} />
          <Route path="/research/school-timetables" element={<TimetableResearchPage />} />
          <Route path="/sky" element={<SkyPage />} />
          <Route path="/forms" element={<FormsPage />} />
          <Route path="/recruits" element={<RecruitsPage />} />
          <Route path="/report-a-concern" element={<ReportConcernPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </SiteChrome>
  );
}

/**
 * Everything around the routed page: the splash gate, scroll and focus
 * management, the skip link, the masthead, the `<main>` landmark and the footer.
 *
 * Extracted from `Shell` and exported so the test harnesses render the real
 * chrome rather than a hand-copied version of it. When the harnesses built
 * their own route tree they silently omitted this, and `check-a11y.mjs`
 * correctly reported "no main landmark" — against a page that does not exist.
 * A harness that renders less than production will eventually be believed about
 * something it never saw.
 *
 * The routed content arrives as `children` rather than being imported here,
 * because the app passes lazy routes and the harnesses pass eager ones. Both
 * render identical markup; only the chunking differs.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <IntroGate>
      <ScrollManager />
      <ScrollReset pathname={pathname} />

      {/* First tab stop. A table-heavy site needs this. */}
      <a
        href="#main"
        className="type-ui sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-ink-inverse"
      >
        Skip to content
      </a>

      <div className="flex min-h-dvh flex-col">
        <PhaseBanner />
        <Masthead />
        <NoticeTicker />
        <main id="main" className="flex-1">
          {/* `resetKey` clears a previous route's render error on navigation. */}
          <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>
        </main>
        <SiteFooter />
      </div>
      <BackToTop />
    </IntroGate>
  );
}

/**
 * Lazy-route placeholder.
 *
 * Reserves roughly a viewport of height and nothing else. A spinner would be an
 * animated element for a split that resolves in a few tens of milliseconds on
 * any reasonable connection, and a skeleton would have to guess the real
 * layout — both cost more than they communicate. `defer-paint` keeps the
 * browser from spending effort on an off-screen placeholder.
 */
function PageFallback() {
  return <div aria-hidden="true" className="defer-paint min-h-[60dvh]" />;
}

/**
 * Focus management for route changes. (Scroll position is owned by
 * `ScrollManager`.)
 *
 * Move focus to the new page's `<h1>` so a screen-reader user is told the page
 * changed. Without it, focus stays on the link they clicked and the next Tab
 * lands somewhere mid-page. Every `<h1>` therefore carries `tabIndex={-1}`.
 */
function ScrollReset({ pathname }: { pathname: string }) {
  useEffect(() => {
    // Wait a frame so the new page's heading is in the DOM.
    const id = requestAnimationFrame(() => {
      const h1 = document.querySelector<HTMLElement>("main h1");
      // `preventScroll` so focusing does not fight the scroll reset above.
      h1?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
