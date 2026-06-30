import { CompetitiveLandscape } from "@/components/presentation/CompetitiveLandscape";
import { ExtensionSection } from "@/components/presentation/ExtensionSection";
import {
  PresentationHero,
  SectionDivider,
} from "@/components/presentation/PresentationHero";
import { DotNav, PresentationNav } from "@/components/presentation/PresentationNav";
import { PricingSection } from "@/components/presentation/PricingSection";
import { ProductModules } from "@/components/presentation/ProductModules";
import {
  PresentationFooter,
  RoadmapSection,
} from "@/components/presentation/RoadmapSection";
import { TechStackSection } from "@/components/presentation/TechStackSection";

export function PresentationPage() {
  return (
    <div className="presentation">
      <PresentationNav />
      <DotNav />

      <PresentationHero />
      <SectionDivider />

      <CompetitiveLandscape />
      <SectionDivider />

      <ProductModules />
      <SectionDivider />

      <ExtensionSection />
      <SectionDivider />

      <TechStackSection />
      <SectionDivider />

      <PricingSection />
      <SectionDivider />

      <RoadmapSection />
      <PresentationFooter />
    </div>
  );
}
