import { SeoLandingPage } from "@/components/fable/SeoLandingPage";
import { GIGRADAR_ALTERNATIVE_PAGE } from "@/lib/fable/seo";

export const metadata = GIGRADAR_ALTERNATIVE_PAGE.meta;

export default function GigRadarAlternativePage() {
  return (
    <SeoLandingPage
      h1={GIGRADAR_ALTERNATIVE_PAGE.h1}
      intro={GIGRADAR_ALTERNATIVE_PAGE.intro}
      sections={GIGRADAR_ALTERNATIVE_PAGE.sections}
      path="/gigradar-alternative"
      breadcrumbLabel="GigRadar alternative"
      relatedLinks={[
        { href: "/upwork-chrome-extension", label: "Upwork Chrome extension — full feature guide" },
        { href: "/u-never-sleep-alternative", label: "U Never Sleep alternative comparison" },
      ]}
    />
  );
}
