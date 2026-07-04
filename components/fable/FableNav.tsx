"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useWaitlist } from "@/components/waitlist/WaitlistProvider";
import { NAV_LINKS } from "@/lib/fable/content";

import { ThemeToggle } from "./ThemeToggle";

export function FableNav() {
  const [scrolled, setScrolled] = useState(false);
  const { openWaitlist } = useWaitlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fable-nav${scrolled ? " scrolled" : ""}`} id="nav">
      <div className="fable-nav-inner">
        <Link href="/" className="fable-nav-logo">
          <Image src="/images/upxl-logo.png" alt="UPXL" width={120} height={30} priority />
        </Link>
        <div className="fable-nav-links">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="fable-nav-link">
              {link.label}
            </Link>
          ))}
          <div className="fable-nav-actions">
            <ThemeToggle />
            <button type="button" className="fable-nav-cta" onClick={() => openWaitlist("nav")}>
              <span>Join waitlist</span>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
