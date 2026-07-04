import Link from "next/link";

import { ALTERNATIVE_ROWS, SEO_PAGES } from "@/lib/fable/seo";

import { Reveal } from "./Reveal";

export function FableAlternatives() {
  return (
    <section id="compare" className="fable-section fable-compare">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">Compare</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">
            UPXL vs GigRadar, U Never Sleep & other Upwork tools
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="fable-sec-sub">
            UPXL is an Upwork Chrome extension built for freelancers who want vetting,
            voice-matched proposals, and pipeline visibility — not blind auto-bidding.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="fable-compare-table-wrap">
            <table className="fable-compare-table">
              <thead>
                <tr>
                  <th scope="col">Tool</th>
                  <th scope="col">Type</th>
                  <th scope="col">Focus</th>
                  <th scope="col">Best for</th>
                </tr>
              </thead>
              <tbody>
                {ALTERNATIVE_ROWS.map((row) => (
                  <tr key={row.name} className={row.highlight ? "highlight" : undefined}>
                    <th scope="row">{row.name}</th>
                    <td>{row.type}</td>
                    <td>{row.focus}</td>
                    <td>{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal delay={4}>
          <nav className="fable-seo-links" aria-label="Related guides">
            {SEO_PAGES.map((page) => (
              <Link key={page.slug} href={`/${page.slug}`} className="fable-seo-link">
                {page.shortTitle}
              </Link>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
