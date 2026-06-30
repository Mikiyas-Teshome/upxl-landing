"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS } from "@/lib/constants";
import { ctaOutlineCompact, navLink } from "@/lib/design-system/classes";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-black/70 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="relative mx-auto flex h-[60px] max-w-[1100px] items-center justify-between px-6 lg:px-10">
        <Logo size="md" />

        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 md:block"
        >
          <ul className="flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} data-interactive className={navLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="#waitlist" data-interactive className={cn(ctaOutlineCompact, "hidden sm:inline-flex")}>
          Join Waitlist
        </Link>
      </div>
    </header>
  );
}
