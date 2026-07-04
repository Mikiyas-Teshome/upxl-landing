"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { WaitlistSource } from "@/lib/waitlist/options";

import { WaitlistModal } from "./WaitlistModal";

type ModalState =
  | { step: "email"; source: WaitlistSource }
  | { step: "profile"; profileToken: string };

type WaitlistContextValue = {
  openWaitlist: (source: WaitlistSource) => void;
  openProfileModal: (profileToken: string) => void;
  closeModal: () => void;
};

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

function getUtmParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
  };
}

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState | null>(null);

  const openWaitlist = useCallback((source: WaitlistSource) => {
    setModal({ step: "email", source });
  }, []);

  const openProfileModal = useCallback((profileToken: string) => {
    setModal({ step: "profile", profileToken });
  }, []);

  const closeModal = useCallback(() => setModal(null), []);

  const submitEmail = useCallback(
    async (email: string, source: WaitlistSource) => {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source,
          website: "",
          ...getUtmParams(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to join waitlist.");
      }

      if (data.profileToken) {
        setModal({ step: "profile", profileToken: data.profileToken });
      }

      return data as { duplicate?: boolean; message?: string };
    },
    [],
  );

  const value = useMemo(
    () => ({ openWaitlist, openProfileModal, closeModal }),
    [openWaitlist, openProfileModal, closeModal],
  );

  return (
    <WaitlistContext.Provider value={value}>
      {children}
      {modal && (
        <WaitlistModal
          modal={modal}
          onClose={closeModal}
          onSubmitEmail={submitEmail}
        />
      )}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error("useWaitlist must be used within WaitlistProvider");
  return ctx;
}

export { getUtmParams };
