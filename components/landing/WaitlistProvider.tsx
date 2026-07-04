"use client";

import { createContext, useCallback, useContext, useMemo } from "react";

type WaitlistContextValue = {
  onSignup: () => void;
};

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const onSignup = useCallback(() => {
    // TODO: wire to waitlist API
  }, []);

  const value = useMemo(() => ({ onSignup }), [onSignup]);

  return <WaitlistContext.Provider value={value}>{children}</WaitlistContext.Provider>;
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error("useWaitlist must be used within WaitlistProvider");
  return ctx;
}
