import Link from "next/link";

import { FableFooter } from "@/components/fable/FableFooter";
import { FableNav } from "@/components/fable/FableNav";
import { WaitlistForm } from "@/components/fable/WaitlistForm";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import { WAITLIST } from "@/lib/fable/content";
import { getSeoPageAeoStructuredData } from "@/lib/fable/aeo";

import { FableAnswerSummary } from "./FableAnswerSummary";
import { Reveal } from "./Reveal";

type SeoSection = {
  title: string;
  body: string;
};

type SeoLandingPageProps = {
  h1: string;
  intro: string;
  sections: readonly SeoSection[];
  path: string;
  breadcrumbLabel: string;
  relatedLinks: readonly { href: string; label: string }[];
};

export function SeoLandingPage({
  h1,
  intro,
  sections,
  path,
  breadcrumbLabel,
  relatedLinks,
}: SeoLandingPageProps) {
  return (
    <WaitlistProvider>
      <div className="fable-page">
      <div className="fable-noise" aria-hidden />
      <StructuredData data={getSeoPageAeoStructuredData(path, h1, breadcrumbLabel)} />
      <FableNav />
      <main>
        <header className="fable-hero fable-seo-hero">
          <div className="fable-wrap">
            <Reveal>
              <p className="fable-kicker">UPXL</p>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="fable-h2">{h1}</h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="fable-sec-sub">{intro}</p>
            </Reveal>
            <Reveal delay={3}>
              <WaitlistForm
                id="waitlist-seo"
                note={
                  <>
                    <b>{WAITLIST.offer}</b> · {WAITLIST.noteSuffix}
                  </>
                }
              />
            </Reveal>
          </div>
        </header>

        <FableAnswerSummary compact />

        <section className="fable-section fable-seo-body">
          <div className="fable-wrap fable-seo-prose">
            {sections.map((section, i) => (
              <Reveal key={section.title} delay={(i % 3) as 0 | 1 | 2}>
                <article className="fable-seo-block">
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="fable-section fable-seo-related">
          <div className="fable-wrap">
            <Reveal>
              <h2 className="fable-h2 fable-h2-sm">Related guides</h2>
            </Reveal>
            <nav className="fable-seo-links" aria-label="Related SEO guides">
              <Link href="/" className="fable-seo-link">
                UPXL home — Upwork operating system
              </Link>
              {relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="fable-seo-link">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <FableFooter />
    </div>
    </WaitlistProvider>
  );
}
