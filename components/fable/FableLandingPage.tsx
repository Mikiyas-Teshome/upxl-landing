import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import { getHomeAeoStructuredData } from "@/lib/fable/aeo";

import { FableAlternatives } from "./FableAlternatives";
import { FableAnswerSummary } from "./FableAnswerSummary";
import { FableBeforeAfter } from "./FableBeforeAfter";
import { FableEntityFacts } from "./FableEntityFacts";
import { FableFaq } from "./FableFaq";
import { FableFeatures } from "./FableFeatures";
import { FableFinalCta } from "./FableFinalCta";
import { FableFooter } from "./FableFooter";
import { FableHero } from "./FableHero";
import { FableHowItWorks } from "./FableHowItWorks";
import { FableNav } from "./FableNav";
import { FableProductShowcase } from "./FableProductShowcase";
import { FableStats } from "./FableStats";

export function FableLandingPage() {
  return (
    <WaitlistProvider>
      <div className="fable-page">
        <StructuredData data={getHomeAeoStructuredData()} />
        <div className="fable-noise" aria-hidden />
        <FableNav />
        <main>
          <FableHero />
          <FableAnswerSummary />
          <FableStats />
          <FableFeatures />
          <FableProductShowcase />
          <FableHowItWorks />
          <FableBeforeAfter />
          <FableAlternatives />
          <FableEntityFacts />
          <FableFaq />
          <FableFinalCta />
        </main>
        <FableFooter />
      </div>
    </WaitlistProvider>
  );
}
