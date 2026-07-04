import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/lib/fable/content";
import { SEO_PAGES } from "@/lib/fable/seo";

export function FableFooter() {
  return (
    <footer className="fable-footer">
      <div className="fable-wrap fable-foot">
        <Image
          src="/images/upxl-logo.png"
          alt="UPXL — Upwork Chrome extension logo"
          width={96}
          height={24}
        />
        <p>
          {SITE.tagline}. Built by freelancers, for freelancers — the smarter Upwork Chrome
          extension.
        </p>
        <nav className="fable-foot-links" aria-label="Site guides">
          {SEO_PAGES.map((page) => (
            <Link key={page.slug} href={`/${page.slug}`}>
              {page.navLabel}
            </Link>
          ))}
        </nav>
        <p className="mono">
          © 2026 {SITE.name} · {SITE.url.replace("https://", "")}
        </p>
      </div>
    </footer>
  );
}
