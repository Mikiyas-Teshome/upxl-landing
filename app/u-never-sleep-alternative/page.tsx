import { SeoLandingPage } from "@/components/fable/SeoLandingPage";
import { U_NEVER_SLEEP_ALTERNATIVE_PAGE } from "@/lib/fable/seo";

export const metadata = U_NEVER_SLEEP_ALTERNATIVE_PAGE.meta;

export default function UNeverSleepAlternativePage() {
  return (
    <SeoLandingPage
      h1={U_NEVER_SLEEP_ALTERNATIVE_PAGE.h1}
      intro={U_NEVER_SLEEP_ALTERNATIVE_PAGE.intro}
      sections={U_NEVER_SLEEP_ALTERNATIVE_PAGE.sections}
      path="/u-never-sleep-alternative"
      breadcrumbLabel="U Never Sleep alternative"
      relatedLinks={[
        { href: "/upwork-chrome-extension", label: "Upwork Chrome extension overview" },
        { href: "/gigradar-alternative", label: "GigRadar alternative for freelancers" },
      ]}
    />
  );
}
