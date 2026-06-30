"use client";

import { useEffect, useState } from "react";

/** True when device has precise pointing (mouse/trackpad), not touch-only. */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFine(mq.matches);

    const handler = (event: MediaQueryListEvent) => setFine(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return fine;
}
