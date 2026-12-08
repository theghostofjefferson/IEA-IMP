import { useEffect } from "react";

import { Container } from "@/components/site/Container";
import { RestrictedPhasePanel } from "@/components/home/RestrictedPhasePanel";
import { Hero } from "@/components/home/Hero";
import { MissionBand } from "@/components/home/MissionBand";
import { ResearchRecord } from "@/components/home/ResearchRecord";
import { InstitutionalStructure } from "@/components/home/InstitutionalStructure";
import { LatestNotice } from "@/components/home/LatestNotice";
import { ReportBanner } from "@/components/home/ReportBanner";
import { DissolveQuote } from "@/components/home/DissolveQuote";
import { SEO, applySeo } from "@/lib/seo";

/**
 * The landing page.
 *
 * Hero carries the preliminary discrimination findings, the stats, red-flag spotlight and top of the table. Below it, the
 * latest public statement and a way to report a violation. The Madison quotation
 * closes the page: a figure that dissolves into words, or a static band for
 * reduced motion.
 */
export function HomePage() {
  useEffect(() => applySeo(SEO.home), []);

  return (
    <>
      <Container>
        <Hero />
        <RestrictedPhasePanel />
        <MissionBand />
        <ResearchRecord />
        <LatestNotice />
        <InstitutionalStructure />
        <ReportBanner />
      </Container>
      <DissolveQuote />
    </>
  );
}