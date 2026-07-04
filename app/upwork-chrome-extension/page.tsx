import { SeoLandingPage } from "@/components/fable/SeoLandingPage";
import { CHROME_EXTENSION_PAGE } from "@/lib/fable/seo";

export const metadata = CHROME_EXTENSION_PAGE.meta;

export default function UpworkChromeExtensionPage() {
  return (
    <SeoLandingPage
      h1={CHROME_EXTENSION_PAGE.h1}
      intro={CHROME_EXTENSION_PAGE.intro}
      sections={CHROME_EXTENSION_PAGE.sections}
      path="/upwork-chrome-extension"
      breadcrumbLabel="Upwork Chrome extension"
      relatedLinks={[
        { href: "/gigradar-alternative", label: "GigRadar alternative for Upwork freelancers" },
        { href: "/u-never-sleep-alternative", label: "U Never Sleep alternative with client vetting" },
      ]}
    />
  );
}
