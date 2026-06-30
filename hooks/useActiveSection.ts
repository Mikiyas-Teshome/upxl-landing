"use client";

import { useEffect, useState } from "react";

import { PRESENTATION_NAV } from "@/lib/presentation/content";

const SECTION_IDS = PRESENTATION_NAV.map((l) => l.href.replace("#", ""));

export function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      let current = "hero";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return active;
}
