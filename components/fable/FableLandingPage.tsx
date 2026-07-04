import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import { getHomeAeoStructuredData } from "@/lib/fable/aeo";

import { FableAlternatives } from "./FableAlternatives";
import { FableBeforeAfter } from "./FableBeforeAfter";
import { FableCompliance } from "./FableCompliance";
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
          <FableStats />
          <FableFeatures />
          <FableProductShowcase />
          <FableHowItWorks />
          <FableBeforeAfter />
          <FableCompliance />
          <FableAlternatives />
          <FableFaq />
          <FableFinalCta />
        </main>
        <FableFooter />
      </div>
    </WaitlistProvider>
  );
}
