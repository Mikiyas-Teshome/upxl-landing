"use client";

import Link from "next/link";

import { useActiveSection } from "@/hooks/useActiveSection";
import { PRESENTATION_NAV } from "@/lib/presentation/content";

export function PresentationNav() {
  const active = useActiveSection();

  return (
    <nav>
      <div className="nav-logo">
        UP<span>XL</span>
      </div>
      <div className="nav-links">
        {PRESENTATION_NAV.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={active === link.href.replace("#", "") ? "active" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <button type="button" className="nav-cta">
        Build This →
      </button>
    </nav>
  );
}

export function DotNav() {
  const active = useActiveSection();

  return (
    <div className="nav-dot" aria-label="Section navigation">
      {PRESENTATION_NAV.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          title={link.label}
          className={active === link.href.replace("#", "") ? "active" : undefined}
          aria-label={link.label}
        />
      ))}
    </div>
  );
}
