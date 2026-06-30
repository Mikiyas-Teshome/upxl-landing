"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { WAITLIST } from "@/lib/constants";

type WaitlistContextValue = {
  count: number;
  onSignup: () => void;
};

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState<number>(WAITLIST.count);

  const onSignup = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const value = useMemo(() => ({ count, onSignup }), [count, onSignup]);

  return <WaitlistContext.Provider value={value}>{children}</WaitlistContext.Provider>;
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error("useWaitlist must be used within WaitlistProvider");
  return ctx;
}
