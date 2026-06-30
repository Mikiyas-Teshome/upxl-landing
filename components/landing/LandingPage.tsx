"use client";

import { CustomCursor } from "@/components/effects/CustomCursor";
import { NoiseOverlay } from "@/components/effects/NoiseOverlay";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Navbar } from "@/components/landing/Navbar";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { StatsBar } from "@/components/landing/StatsBar";
import { TestimonialsMarquee } from "@/components/landing/TestimonialsMarquee";
import { VettingScoreDemo } from "@/components/landing/VettingScoreDemo";
import { WaitlistProvider } from "@/components/landing/WaitlistProvider";

export function LandingPage() {
  return (
    <WaitlistProvider>
      <ScrollProgress />
      <NoiseOverlay />
      <CustomCursor />

      <Navbar />
      <main id="main-content">
        <Hero />
        <StatsBar />
        <ProblemSection />
        <FeaturesGrid />
        <HowItWorks />
        <TestimonialsMarquee />
        <VettingScoreDemo />
        <FinalCTA />
      </main>
      <Footer />
    </WaitlistProvider>
  );
}
