"use client";

import { useEffect, useRef, useState } from "react";

import { WAITLIST } from "@/lib/fable/content";
import {
  EARNINGS_OPTIONS,
  NICHE_OPTIONS,
  PAIN_OPTIONS,
  REFERRAL_OPTIONS,
  type WaitlistSource,
} from "@/lib/waitlist/options";

type ModalState =
  | { step: "email"; source: WaitlistSource }
  | { step: "profile"; profileToken: string };

type WaitlistModalProps = {
  modal: ModalState;
  onClose: () => void;
  onSubmitEmail: (
    email: string,
    source: WaitlistSource,
  ) => Promise<{ duplicate?: boolean; message?: string }>;
};

export function WaitlistModal({ modal, onClose, onSubmitEmail }: WaitlistModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fable-modal-backdrop" onClick={onClose} role="presentation">
      <div
        ref={dialogRef}
        className="fable-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {modal.step === "email" ? (
          <EmailStep source={modal.source} onClose={onClose} onSubmitEmail={onSubmitEmail} />
        ) : (
          <ProfileStep profileToken={modal.profileToken} onClose={onClose} />
        )}
      </div>
    </div>
  );
}

function EmailStep({
  source,
  onClose,
  onSubmitEmail,
}: {
  source: WaitlistSource;
  onClose: () => void;
  onSubmitEmail: WaitlistModalProps["onSubmitEmail"];
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmitEmail(email, source);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button type="button" className="fable-modal-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <p className="fable-kicker center">Closed beta</p>
      <h2 id="waitlist-modal-title" className="fable-modal-title">
        Join the waitlist
      </h2>
      <p className="fable-modal-sub">
        <b>{WAITLIST.offer}</b>
      </p>
      <form onSubmit={handleSubmit} className="fable-wl-form">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          autoComplete="email"
          required
          aria-label="Email address"
        />
        <button type="submit" className="fable-btn" disabled={loading}>
          {loading ? "Joining…" : "Get early access"}
        </button>
      </form>
      {error && <p className="fable-modal-error">{error}</p>}
    </>
  );
}

function ModalSelect({
  name,
  placeholder,
  options,
}: {
  name: string;
  placeholder: string;
  options: readonly string[];
}) {
  return (
    <span className="fable-modal-select">
      <select name={name} defaultValue="">
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </span>
  );
}

function ProfileStep({
  profileToken,
  onClose,
}: {
  profileToken: string;
  onClose: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const finish = async (body: Record<string, unknown>) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/waitlist/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileToken, ...body }),
      });
      if (!res.ok) throw new Error("Failed to save profile.");
      setDone(true);
      setTimeout(onClose, 1200);
    } catch {
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = () => finish({ skipped: true });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    finish({
      name: String(fd.get("name") || "").trim() || undefined,
      niche: String(fd.get("niche") || "") || undefined,
      earningsBand: String(fd.get("earningsBand") || "") || undefined,
      painPoint: String(fd.get("painPoint") || "") || undefined,
      referralSource: String(fd.get("referralSource") || "") || undefined,
      upworkUrl: String(fd.get("upworkUrl") || "").trim() || undefined,
    });
  };

  if (done) {
    return (
      <div className="fable-wl-success show" role="status">
        <span className="check">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M4 12.5l5.5 5.5L20 6.5" />
          </svg>
        </span>
        Saved. You&apos;re all set.
      </div>
    );
  }

  return (
    <>
      <button type="button" className="fable-modal-close" onClick={handleSkip} aria-label="Close">
        ×
      </button>
      <p className="fable-kicker center">You&apos;re on the list</p>
      <h2 id="waitlist-modal-title" className="fable-modal-title">
        Help us build UPXL for you
      </h2>
      <p className="fable-modal-sub">Optional — takes 30 seconds. {WAITLIST.noteSuffix}</p>

      <form onSubmit={handleSubmit} className="fable-modal-form">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" autoComplete="name" />
        </label>
        <label>
          Upwork niche
          <ModalSelect name="niche" placeholder="Select…" options={NICHE_OPTIONS} />
        </label>
        <label>
          Monthly Upwork earnings
          <ModalSelect name="earningsBand" placeholder="Select…" options={EARNINGS_OPTIONS} />
        </label>
        <label>
          Biggest pain today
          <ModalSelect name="painPoint" placeholder="Select…" options={PAIN_OPTIONS} />
        </label>
        <label>
          How did you hear about us?
          <ModalSelect name="referralSource" placeholder="Select…" options={REFERRAL_OPTIONS} />
        </label>
        <label>
          Upwork profile URL
          <input type="url" name="upworkUrl" placeholder="https://www.upwork.com/freelancers/…" />
        </label>

        <div className="fable-modal-actions">
          <button type="button" className="fable-btn-ghost" onClick={handleSkip} disabled={submitting}>
            Skip
          </button>
          <button type="submit" className="fable-btn" disabled={submitting}>
            {submitting ? "Saving…" : "Save & finish"}
          </button>
        </div>
      </form>
    </>
  );
}
